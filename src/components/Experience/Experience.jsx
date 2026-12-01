import { useRef } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../data/translations'
import { portfolioData } from '../../data/portfolioData'
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa'
import { useCursorSwarm } from '../CursorSwarm/useCursorSwarm'
import './Experience.css'

const ExperienceCard = ({ experience, labels }) => (
  <article className="experience-card" data-swarm data-swarm-label="<article>">
    <div className="experience-header" data-swarm>
      <div className="experience-icon">
        <FaBriefcase />
      </div>
      <div className="experience-header-text">
        <h3 className="experience-position">{experience.position}</h3>
        <h4 className="experience-company">{experience.company}</h4>
      </div>
    </div>

    <div className="experience-details">
      <div className="experience-meta" data-swarm>
        <div className="meta-item">
          <FaCalendarAlt className="meta-icon" />
          <span>{experience.period}</span>
        </div>
        {experience.current && <span className="experience-badge">{labels.current}</span>}
      </div>

      <p className="experience-description" data-swarm>
        {experience.description}
      </p>

      {experience.responsibilities?.length > 0 && (
        <div className="experience-responsibilities">
          <h5 className="responsibilities-title">{labels.responsibilities}:</h5>
          <ul className="responsibilities-list">
            {experience.responsibilities.map((responsibility, index) => (
              <li key={index} className="responsibility-item" data-swarm>
                <span className="responsibility-bullet"></span>
                {responsibility}
              </li>
            ))}
          </ul>
        </div>
      )}

      {experience.technologies?.length > 0 && (
        <div className="experience-technologies" data-swarm>
          <h5 className="technologies-title">{labels.technologies}:</h5>
          <div className="technologies-tags">
            {experience.technologies.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  </article>
)

const Experience = () => {
  const { language } = useLanguage()
  const t = translations[language]
  const ref = useRef(null)
  const swarm = useCursorSwarm(ref)

  // Textos vêm da tradução; tecnologias e "atual" dos dados. Casados pelo id.
  const experiences = portfolioData.experience.map((item) => ({
    ...item,
    ...(t.portfolio.experience.find((e) => e.id === item.id) || {}),
  }))

  return (
    <section id="experience" ref={ref} className="experience" {...swarm.scopeProps}>
      {swarm.overlay}
      <div className="experience-content">
        <h2 className="section-title" data-swarm>
          {t.experience.title}
        </h2>

        <div className="experience-list">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} labels={t.experience} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
