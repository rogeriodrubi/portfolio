import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../data/translations'
import { portfolioData } from '../../data/portfolioData'
import CursorSwarm from '../CursorSwarm/CursorSwarm'
import './Hero.css'

// sessionStorage pode lançar erro (aba anônima, cookies bloqueados):
// nesse caso a animação simplesmente roda.
const INTRO_KEY = 'heroSwarmSeen'
const hasSeenIntro = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}
const markIntroSeen = () => {
  try {
    sessionStorage.setItem(INTRO_KEY, '1')
  } catch {
    /* sem armazenamento: ignora */
  }
}

const Hero = () => {
  const { language } = useLanguage()
  const t = translations[language]
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)

  // Intro: cursores montam a primeira tela. Com "reduzir movimento"
  // ativado no sistema, o conteúdo só aparece com um fade simples.
  const prefersReducedMotion = useReducedMotion()
  // Só roda na primeira visita da sessão (aba). Para ver de novo durante o
  // desenvolvimento: abra uma aba nova ou apague a chave no sessionStorage.
  const [swarmActive, setSwarmActive] = useState(
    () => !prefersReducedMotion && !hasSeenIntro()
  )
  const [revealed, setRevealed] = useState(() => new Set())

  useEffect(() => {
    if (swarmActive) markIntroSeen()
    // só no primeiro render: marcar no início evita repetir se recarregar no meio
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const revealItem = useCallback((id) => {
    setRevealed((prev) => new Set(prev).add(id))
  }, [])
  const finishSwarm = useCallback(() => setSwarmActive(false), [])

  // Quando a animação termina (ou é pulada), tudo fica visível.
  const show = (id) => (!swarmActive || revealed.has(id) ? 'visible' : 'hidden')

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Sem transform no estado "hidden": os cursores medem a posição final real.
  const itemVariants = {
    hidden: { opacity: 0, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.45, ease: 'easeOut' },
      // Remove o filter no fim: ele atrapalha o texto com gradiente (background-clip).
      transitionEnd: { filter: 'none' },
    },
  }

  const reveal = (id) => ({
    variants: itemVariants,
    initial: 'hidden',
    animate: show(id),
  })

  return (
    <section id="hero" ref={heroRef} className="hero">
      <div className="hero-background">
        <motion.div
          className="hero-gradient-orb"
          animate={{
            x: `${mousePosition.x}%`,
            y: `${mousePosition.y}%`,
          }}
          transition={{
            type: 'spring',
            stiffness: 50,
            damping: 30,
          }}
        />
      </div>

      {swarmActive && (
        <CursorSwarm
          containerRef={heroRef}
          onReveal={revealItem}
          onFinish={finishSwarm}
          skipLabel={t.hero.skipIntro}
        />
      )}

      <div className="hero-content">
        <h1 className="hero-title">
          <motion.span
            className="hero-greeting"
            data-swarm="greeting"
            data-swarm-label="<span>"
            {...reveal('greeting')}
          >
            {t.hero.greeting}
          </motion.span>
          <motion.span
            className="hero-name"
            data-swarm="name"
            data-swarm-label="<h1>"
            {...reveal('name')}
          >
            <span className="name-highlight">{portfolioData.personal.name}</span>
          </motion.span>
        </h1>

        <motion.div
          className="hero-subtitle-wrapper"
          data-swarm="subtitle"
          data-swarm-label="<p>"
          {...reveal('subtitle')}
        >
          <p className="hero-subtitle">
            <span className="typing-text">{t.hero.subtitle}</span>
          </p>
        </motion.div>

        <motion.p
          className="hero-description"
          data-swarm="description"
          data-swarm-label="<p>"
          {...reveal('description')}
        >
          {t.hero.description} {t.hero.usingTech}
          <span className="tech-highlight"> React</span>,
          <span className="tech-highlight"> JavaScript</span> {t.hero.andModernTech}
        </motion.p>

        <div className="hero-buttons">
        <motion.a
          href="#projects"
          className="btn btn-primary"
          data-swarm="primary"
          data-swarm-label="<a>"
          {...reveal('primary')}
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('projects')
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={t.hero.viewProjects}
        >
          <span>{t.hero.viewProjects}</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M7.5 15L12.5 10L7.5 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.a>
        <motion.a
          href="#contact"
          className="btn btn-secondary"
          data-swarm="secondary"
          data-swarm-label="<a>"
          {...reveal('secondary')}
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('contact')
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={t.hero.contactMe}
        >
          <span>{t.hero.contactMe}</span>
        </motion.a>
        </div>

        {/* O wrapper aparece; o filho mantém o balanço infinito. */}
        <motion.div
          className="hero-scroll-wrapper"
          data-swarm="scroll"
          data-swarm-label="scroll"
          {...reveal('scroll')}
        >
          <motion.div
            className="hero-scroll-indicator"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="scroll-mouse">
              <div className="scroll-wheel"></div>
            </div>
            <span className="scroll-text">{t.hero.scrollDown}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
