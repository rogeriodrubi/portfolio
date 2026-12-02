import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../data/translations'
import { portfolioData } from '../../data/portfolioData'
import { useCursorSwarm } from '../CursorSwarm/useCursorSwarm'
import './About.css'

// Fora de About: declarado dentro, o React recriava o elemento a cada
// render (perdendo o estado da contagem e a marca da animação de cursores).
const Counter = ({ end, suffix, label, start }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    const duration = 2000
    const steps = 60
    const increment = end / steps
    const stepDuration = duration / steps

    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [start, end])

  return (
    <div className="stat-item" data-swarm data-swarm-group="about-stats">
      <div className="stat-number">
        {count}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

const About = () => {
  const { language } = useLanguage()
  const t = translations[language]
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const swarm = useCursorSwarm(ref)
  const [imageError, setImageError] = useState(false)

  const stats = [
    { number: 3, suffix: '+', label: t.about.statsYears },
    { number: portfolioData.projects.length, suffix: '', label: t.about.statsProjects },
    {
      number: portfolioData.skills.reduce((total, c) => total + c.items.length, 0),
      suffix: '',
      label: t.about.statsTech,
    },
  ]

  return (
    <section id="about" ref={ref} className="about" {...swarm.scopeProps}>
      {swarm.overlay}
      <div className="about-content">
        <h2 className="section-title" data-swarm>
          {t.about.title}
        </h2>

        <div className="about-wrapper">
          <div className="about-text">
            <div className="about-image-wrapper" data-swarm data-swarm-group="about-text" data-swarm-label="<img>">
              <div className="about-image">
                {portfolioData.personal.photo && !imageError ? (
                  <img 
                    src={portfolioData.personal.photo} 
                    alt={portfolioData.personal.name}
                    className="profile-image"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="image-placeholder">
                    {portfolioData.personal.name.charAt(0)}
                  </div>
                )}
                <div className="image-glow"></div>
              </div>
            </div>
            <p className="about-description" data-swarm data-swarm-group="about-text">
              {t.portfolio.personal.bio || t.about.description}
            </p>
          </div>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <Counter
                key={index}
                end={stat.number}
                suffix={stat.suffix}
                label={stat.label}
                start={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
