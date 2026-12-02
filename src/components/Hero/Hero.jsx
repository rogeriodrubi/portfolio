import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../data/translations'
import { portfolioData } from '../../data/portfolioData'
import { useCursorSwarm } from '../CursorSwarm/useCursorSwarm'
import './Hero.css'

const Hero = () => {
  const { language } = useLanguage()
  const t = translations[language]
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)
  // Cursores montam a primeira tela a cada carregamento da página.
  const swarm = useCursorSwarm(heroRef)
  const heroTech = portfolioData.personal.heroTech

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

  return (
    <section id="hero" ref={heroRef} className="hero" {...swarm.scopeProps}>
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

      {swarm.overlay}

      <div className="hero-content">
        <h1 className="hero-title">
          <span
            className="hero-greeting"
            data-swarm="greeting"
            data-swarm-group="hero-title"
            data-swarm-label="<h1>"
          >
            {t.hero.greeting}
          </span>
          <span
            className="hero-name"
            data-swarm="name"
            data-swarm-group="hero-title"
            data-swarm-label="<h1>"
          >
            <span className="name-highlight">{portfolioData.personal.name}</span>
          </span>
        </h1>

        <div
          className="hero-subtitle-wrapper"
          data-swarm="subtitle"
          data-swarm-group="hero-text"
          data-swarm-label="<p>"
        >
          <p className="hero-subtitle">
            <span className="typing-text">{t.hero.subtitle}</span>
          </p>
        </div>

        <p
          className="hero-description"
          data-swarm="description"
          data-swarm-group="hero-text"
          data-swarm-label="<p>"
        >
          {t.hero.description}{' '}
          {heroTech.map((tech, i) => (
            <span key={tech}>
              <span className="tech-highlight">{tech}</span>
              {i < heroTech.length - 2 ? ', ' : i === heroTech.length - 2 ? ` ${t.hero.and} ` : '.'}
            </span>
          ))}
        </p>

        <div className="hero-buttons">
        <motion.a
          href="#projects"
          className="btn btn-primary"
          data-swarm="primary"
          data-swarm-group="hero-actions"
          data-swarm-label="<a>"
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
          data-swarm-group="hero-actions"
          data-swarm-label="<a>"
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
        <div
          className="hero-scroll-wrapper"
          data-swarm="scroll"
          data-swarm-group="hero-actions"
          data-swarm-label="scroll"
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
        </div>
      </div>
    </section>
  )
}

export default Hero
