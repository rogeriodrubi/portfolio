import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { hasCursorSlot, onCursorSlotFree, registerCursor, skipAllSwarms } from './swarmControl'
import './CursorSwarm.css'

// Cores literais (hex) porque o fundo da caixa de seleção usa a cor + alfa.
// Tons da marca que aparecem bem nos temas claro e escuro.
const COLORS = ['#27b46e', '#c59503', '#e03232', '#0e9f9a', '#31ce80', '#d97706', '#04686b']

const EASE_OUT = [0.22, 1, 0.36, 1]
const STAGGER_MS = 140 // intervalo entre cursores que saem juntos
const FIRST_DELAY_MS = 150

/**
 * Um cursor: voa até o canto da área, arrasta uma caixa de seleção
 * até o canto oposto, revela os elementos e sai da tela.
 * As fases são declarativas para funcionar bem com o StrictMode.
 */
const SwarmCursor = ({ job, onReveal, onDone }) => {
  const [phase, setPhase] = useState('enter')
  const { rect, start, exit, color, label, delay } = job

  const cursorTarget = {
    enter: { x: rect.x, y: rect.y, opacity: 1 },
    drag: { x: rect.x + rect.w, y: rect.y + rect.h, opacity: 1 },
    leave: { x: exit.x, y: exit.y, opacity: 0 },
  }[phase]

  const cursorTransition = {
    enter: { delay, duration: 0.7, ease: EASE_OUT },
    drag: { duration: 0.55, ease: 'easeInOut' },
    leave: { duration: 0.6, ease: 'easeIn' },
  }[phase]

  const boxTarget = {
    enter: { width: 0, height: 0, opacity: 0 },
    drag: { width: rect.w, height: rect.h, opacity: 1 },
    leave: { width: rect.w, height: rect.h, opacity: 0 },
  }[phase]

  const handleComplete = () => {
    if (phase === 'enter') setPhase('drag')
    else if (phase === 'drag') {
      onReveal(job)
      setPhase('leave')
    } else onDone(job)
  }

  return (
    <>
      <motion.div
        className="swarm-box"
        style={{ left: rect.x, top: rect.y, borderColor: color, backgroundColor: `${color}14` }}
        initial={{ width: 0, height: 0, opacity: 0 }}
        animate={boxTarget}
        transition={phase === 'drag' ? { duration: 0.55, ease: 'easeInOut' } : { duration: 0.3 }}
      />
      <motion.div
        className="swarm-cursor"
        initial={{ x: start.x, y: start.y, opacity: 0 }}
        animate={cursorTarget}
        transition={cursorTransition}
        onAnimationComplete={handleComplete}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M4 2.5 L4 19 L8.6 14.8 L11.6 21.5 L14.4 20.3 L11.4 13.7 L17.5 13.7 Z"
            fill={color}
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <span className="swarm-label" style={{ backgroundColor: color }}>
          {label}
        </span>
      </motion.div>
    </>
  )
}

// Ponto logo fora da tela visível (vp, em coordenadas da seção),
// distribuído pelas quatro bordas conforme o índice.
const edgePoint = (i, vp, salt) => {
  const side = (i + salt) % 4
  const t = 0.1 + (((i * 37 + salt * 53) % 100) / 100) * 0.8
  const m = 40
  if (side === 0) return { x: vp.x + t * vp.w, y: vp.y - m }
  if (side === 1) return { x: vp.x + vp.w + m, y: vp.y + t * vp.h }
  if (side === 2) return { x: vp.x + t * vp.w, y: vp.y + vp.h + m }
  return { x: vp.x - m, y: vp.y + t * vp.h }
}

const byDocumentOrder = (a, b) =>
  a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1

const isOnScreen = (el) => {
  const r = el.getBoundingClientRect()
  return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight
}

/**
 * Sobreposição de uma seção (containerRef). Os elementos [data-swarm] são
 * montados quando entram na tela; quando todos foram montados, chama onFinish.
 *
 * Elementos com o mesmo `data-swarm-group` são montados por um cursor só:
 * quando qualquer um deles aparece, o grupo inteiro entra junto e a caixa
 * cobre a parte dele que está na tela. No máximo 3 cursores voam ao mesmo
 * tempo no site inteiro (ver swarmControl); o resto espera na fila.
 */
const CursorSwarm = ({ containerRef, onFinish, skipLabel }) => {
  const [jobs, setJobs] = useState([])
  const [busy, setBusy] = useState(false)
  const flyingRef = useRef(new Set()) // cursores desta seção ainda voando
  const queueRef = useRef([]) // grupos (listas de elementos) esperando cursor
  const nextSlotRef = useRef(0)
  const counterRef = useRef(0)
  const checkDoneRef = useRef(() => {})

  const syncBusy = () => setBusy(flyingRef.current.size > 0 || queueRef.current.length > 0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Termina quando não há cursor voando e nenhum alvo ainda escondido.
    // Consultar o DOM (em vez de contar) cobre elementos que o React troque.
    checkDoneRef.current = () => {
      if (flyingRef.current.size > 0) return
      if (!container.querySelector('[data-swarm]:not([data-swarm-revealed])')) onFinish()
    }
    if (!container.querySelector('[data-swarm]')) {
      onFinish()
      return
    }

    // Monta o cursor de um grupo. A posição é medida na saída da fila,
    // não quando o grupo entrou nela.
    const makeJob = (els) => {
      const box = container.getBoundingClientRect()
      // a área visível da janela, em coordenadas da seção
      const vp = { x: -box.left, y: -box.top, w: window.innerWidth, h: window.innerHeight }
      const rs = els.map((el) => el.getBoundingClientRect())
      const left = Math.min(...rs.map((r) => r.left))
      const right = Math.max(...rs.map((r) => r.right))
      // Grupo mais alto que a tela: a caixa fica só na parte visível,
      // para o cursor não arrastar para fora da janela.
      let top = Math.max(Math.min(...rs.map((r) => r.top)), 0)
      let bottom = Math.min(Math.max(...rs.map((r) => r.bottom)), window.innerHeight * 0.95)
      if (bottom - top < 24) {
        top = Math.min(...rs.map((r) => r.top))
        bottom = Math.max(...rs.map((r) => r.bottom))
      }
      const now = performance.now()
      const slot = Math.max(now + FIRST_DELAY_MS, nextSlotRef.current)
      nextSlotRef.current = slot + STAGGER_MS
      const n = counterRef.current++
      return {
        id: n,
        els,
        label: els[0].dataset.swarmLabel || `<${els[0].tagName.toLowerCase()}>`,
        rect: { x: left - box.left, y: top - box.top, w: right - left, h: bottom - top },
        start: edgePoint(n, vp, 0),
        exit: edgePoint(n, vp, 2),
        color: COLORS[n % COLORS.length],
        delay: (slot - now) / 1000,
      }
    }

    // A área do cursor (em coordenadas da seção) ainda aparece na janela?
    const jobOnScreen = (job) => {
      const top = container.getBoundingClientRect().top + job.rect.y
      return top + job.rect.h > 0 && top < window.innerHeight
    }

    // Tira grupos da fila enquanto houver vaga de cursor.
    const pump = () => {
      const launched = []
      while (queueRef.current.length > 0) {
        const els = queueRef.current[0].filter((el) => el.isConnected)
        if (els.length === 0) {
          queueRef.current.shift() // o React tirou esses elementos da página
          continue
        }
        // Saiu da tela antes de ganhar cursor (rolagem rápida): aparece direto.
        if (!els.some(isOnScreen)) {
          queueRef.current.shift()
          els.forEach((el) => el.setAttribute('data-swarm-revealed', ''))
          continue
        }
        if (!hasCursorSlot()) break
        queueRef.current.shift()
        const job = makeJob(els)
        job.release = registerCursor(() => jobOnScreen(job))
        flyingRef.current.add(job)
        launched.push(job)
      }
      if (launched.length > 0) setJobs((list) => [...list, ...launched])
      syncBusy()
      checkDoneRef.current()
    }
    const offSlotFree = onCursorSlotFree(pump)

    // Rolar pode tirar cursores de outras seções da tela e abrir vaga.
    let scrollFrame = 0
    const onScroll = () => {
      if (scrollFrame || queueRef.current.length === 0) return
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0
        pump()
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    let cancelled = false
    let observer
    let mutations
    const tracked = new WeakSet()
    const queued = new WeakSet()

    // Agrupa os elementos que acabaram de aparecer. Um membro de grupo puxa
    // todos os outros membros ainda escondidos do mesmo grupo.
    const enqueue = (visible) => {
      const groups = new Map()
      visible.sort(byDocumentOrder).forEach((el) => {
        if (queued.has(el)) return
        const key = el.dataset.swarmGroup
        if (!key) {
          queued.add(el)
          groups.set(el, [el])
          return
        }
        const members = [...container.querySelectorAll('[data-swarm-group]')].filter(
          (m) =>
            m.dataset.swarmGroup === key &&
            !queued.has(m) &&
            !m.hasAttribute('data-swarm-revealed')
        )
        members.forEach((m) => {
          queued.add(m)
          observer.unobserve(m)
        })
        groups.set(key, [...(groups.get(key) || []), ...members])
      })
      if (groups.size === 0) return
      queueRef.current.push(...groups.values())
      pump()
    }

    const observeNewTargets = () => {
      container.querySelectorAll('[data-swarm]:not([data-swarm-revealed])').forEach((el) => {
        if (tracked.has(el)) return
        tracked.add(el)
        observer.observe(el)
      })
    }
    // Espera as fontes para as caixas baterem com o texto final.
    const fontsReady = document.fonts?.ready ?? Promise.resolve()
    fontsReady.then(() => {
      if (cancelled) return
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target)
          if (visible.length === 0) return
          visible.forEach((el) => observer.unobserve(el))
          enqueue(visible)
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      )
      observeNewTargets()
      // Alvos que aparecerem depois (re-render, troca de idioma) também entram.
      mutations = new MutationObserver(observeNewTargets)
      mutations.observe(container, { childList: true, subtree: true })
    })

    return () => {
      cancelled = true
      offSlotFree()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(scrollFrame)
      observer?.disconnect()
      mutations?.disconnect()
    }
  }, [containerRef, onFinish])

  // Ao desmontar (fim da seção ou "pular"), devolve as vagas dos cursores
  // que ainda voavam, para as outras seções não ficarem esperando.
  useEffect(() => {
    const flying = flyingRef.current
    return () => {
      queueRef.current = []
      const jobs = [...flying]
      flying.clear()
      jobs.forEach((job) => job.release())
    }
  }, [])

  // Esc pula tudo; mudar a largura também (as posições ficariam erradas).
  // Só a largura: no celular a barra de endereço muda a altura ao rolar.
  useEffect(() => {
    const startWidth = window.innerWidth
    const onKey = (e) => e.key === 'Escape' && skipAllSwarms()
    const onResize = () => window.innerWidth !== startWidth && skipAllSwarms()
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const handleReveal = (job) => job.els.forEach((el) => el.setAttribute('data-swarm-revealed', ''))

  const handleDone = (job) => {
    flyingRef.current.delete(job)
    syncBusy()
    checkDoneRef.current()
    // Libera a vaga: esta e as outras seções puxam o próximo da fila.
    job.release()
  }

  return (
    <>
      <div className="swarm-layer" aria-hidden="true">
        {jobs.map((job) => (
          <SwarmCursor key={job.id} job={job} onReveal={handleReveal} onDone={handleDone} />
        ))}
      </div>
      {busy && (
        <motion.button
          type="button"
          className="swarm-skip"
          onClick={skipAllSwarms}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {skipLabel} <kbd>Esc</kbd>
        </motion.button>
      )}
    </>
  )
}

export default CursorSwarm
