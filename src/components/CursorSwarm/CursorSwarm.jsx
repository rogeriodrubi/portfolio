import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { skipAllSwarms } from './swarmControl'
import './CursorSwarm.css'

// Cores literais (hex) porque o fundo da caixa de seleção usa a cor + alfa.
// Tons da marca que aparecem bem nos temas claro e escuro.
const COLORS = ['#27b46e', '#c59503', '#e03232', '#0e9f9a', '#31ce80', '#d97706', '#04686b']

const EASE_OUT = [0.22, 1, 0.36, 1]
const STAGGER_MS = 140 // intervalo entre cursores que saem juntos
const FIRST_DELAY_MS = 150

/**
 * Um cursor: voa até o canto do elemento, arrasta uma caixa de seleção
 * até o canto oposto, revela o elemento e sai da tela.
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

/**
 * Sobreposição de uma seção (containerRef). Cada elemento [data-swarm]
 * ganha um cursor quando entra na tela; quando todos foram montados,
 * chama onFinish.
 */
const CursorSwarm = ({ containerRef, onFinish, skipLabel }) => {
  const [jobs, setJobs] = useState([])
  const [inFlight, setInFlight] = useState(0)
  const inFlightRef = useRef(0)
  const nextSlotRef = useRef(0)
  const counterRef = useRef(0)
  const checkDoneRef = useRef(() => {})

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Termina quando não há cursor voando e nenhum alvo ainda escondido.
    // Consultar o DOM (em vez de contar) cobre elementos que o React troque.
    checkDoneRef.current = () => {
      if (inFlightRef.current > 0) return
      if (!container.querySelector('[data-swarm]:not([data-swarm-revealed])')) onFinish()
    }
    if (!container.querySelector('[data-swarm]')) {
      onFinish()
      return
    }

    const dispatch = (els) => {
      const box = container.getBoundingClientRect()
      // a área visível da janela, em coordenadas da seção
      const vp = { x: -box.left, y: -box.top, w: window.innerWidth, h: window.innerHeight }
      const now = performance.now()

      const newJobs = els.map((el) => {
        const r = el.getBoundingClientRect()
        const slot = Math.max(now + FIRST_DELAY_MS, nextSlotRef.current)
        nextSlotRef.current = slot + STAGGER_MS
        const n = counterRef.current++
        return {
          id: n,
          el,
          label: el.dataset.swarmLabel || `<${el.tagName.toLowerCase()}>`,
          rect: { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height },
          start: edgePoint(n, vp, 0),
          exit: edgePoint(n, vp, 2),
          color: COLORS[n % COLORS.length],
          delay: (slot - now) / 1000,
        }
      })
      inFlightRef.current += newJobs.length
      setInFlight(inFlightRef.current)
      setJobs((list) => [...list, ...newJobs])
    }

    let cancelled = false
    let observer
    let mutations
    const tracked = new WeakSet()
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
          dispatch(visible.sort(byDocumentOrder))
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
      observer?.disconnect()
      mutations?.disconnect()
    }
  }, [containerRef, onFinish])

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

  const handleReveal = (job) => job.el.setAttribute('data-swarm-revealed', '')

  const handleDone = () => {
    inFlightRef.current -= 1
    setInFlight(inFlightRef.current)
    checkDoneRef.current()
  }

  return (
    <>
      <div className="swarm-layer" aria-hidden="true">
        {jobs.map((job) => (
          <SwarmCursor key={job.id} job={job} onReveal={handleReveal} onDone={handleDone} />
        ))}
      </div>
      {inFlight > 0 && (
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
