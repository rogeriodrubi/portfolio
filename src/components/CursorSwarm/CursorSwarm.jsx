import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './CursorSwarm.css'

// Cores literais (hex) porque o fundo da caixa de seleção usa a cor + alfa.
// Tons da marca que aparecem bem nos temas claro e escuro.
const COLORS = ['#27b46e', '#c59503', '#e03232', '#0e9f9a', '#31ce80', '#d97706', '#04686b']

const EASE_OUT = [0.22, 1, 0.36, 1]
const STAGGER = 0.18 // segundos entre a saída de cada cursor

/**
 * Um cursor: voa até o canto do elemento, arrasta uma caixa de seleção
 * até o canto oposto, "solta" o elemento (onReveal) e sai da tela.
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
      onReveal(job.id)
      setPhase('leave')
    } else onDone(job.id)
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

// Ponto fora da área visível, distribuído pelas bordas conforme o índice.
const edgePoint = (i, w, h, salt) => {
  const side = (i + salt) % 4
  const t = ((i * 37 + salt * 53) % 100) / 100
  const m = 60
  if (side === 0) return { x: t * w, y: -m }
  if (side === 1) return { x: w + m, y: t * h }
  if (side === 2) return { x: t * w, y: h + m }
  return { x: -m, y: t * h }
}

/**
 * Sobreposição com vários cursores que "montam" os elementos marcados com
 * data-swarm="<id>" dentro de containerRef.
 *  - onReveal(id): o elemento pode aparecer
 *  - onFinish(): todos os cursores terminaram (ou a animação foi pulada)
 */
const CursorSwarm = ({ containerRef, onReveal, onFinish, skipLabel }) => {
  const [jobs, setJobs] = useState(null)
  const pendingRef = useRef(0)

  // Mede os alvos depois que as fontes carregaram, para as caixas baterem.
  useEffect(() => {
    let cancelled = false
    const fontsReady = document.fonts?.ready ?? Promise.resolve()

    fontsReady.then(() => {
      if (cancelled || !containerRef.current) return
      const container = containerRef.current
      const box = container.getBoundingClientRect()
      const targets = [...container.querySelectorAll('[data-swarm]')]

      if (targets.length === 0) {
        onFinish()
        return
      }

      const list = targets.map((el, i) => {
        const r = el.getBoundingClientRect()
        return {
          id: el.dataset.swarm,
          label: el.dataset.swarmLabel || el.tagName.toLowerCase(),
          rect: { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height },
          start: edgePoint(i, box.width, box.height, 0),
          exit: edgePoint(i, box.width, box.height, 2),
          color: COLORS[i % COLORS.length],
          delay: 0.15 + i * STAGGER,
        }
      })
      pendingRef.current = list.length
      setJobs(list)
    })

    return () => {
      cancelled = true
    }
  }, [containerRef, onFinish])

  // Esc pula a animação; redimensionar no meio também (as medidas ficariam erradas).
  useEffect(() => {
    const startWidth = window.innerWidth
    const onKey = (e) => e.key === 'Escape' && onFinish()
    // Só a largura importa: no celular a barra de endereço muda a altura.
    const onResize = () => window.innerWidth !== startWidth && onFinish()
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [onFinish])

  const handleDone = () => {
    pendingRef.current -= 1
    if (pendingRef.current === 0) onFinish()
  }

  return (
    <>
      <div className="swarm-layer" aria-hidden="true">
        {jobs?.map((job) => (
          <SwarmCursor key={job.id} job={job} onReveal={onReveal} onDone={handleDone} />
        ))}
      </div>
      <motion.button
        type="button"
        className="swarm-skip"
        onClick={onFinish}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {skipLabel} <kbd>Esc</kbd>
      </motion.button>
    </>
  )
}

export default CursorSwarm
