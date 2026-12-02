import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../data/translations'
import { portfolioData } from '../../data/portfolioData'
import {
  FaCode,
  FaExchangeAlt,
  FaGitAlt,
  FaLayerGroup,
  FaNetworkWired,
  FaPlug,
  FaRobot,
  FaServer,
  FaTheaterMasks,
  FaUserCheck,
} from 'react-icons/fa'
import {
  SiClaude,
  SiDocker,
  SiFastapi,
  SiFigma,
  SiGithub,
  SiMysql,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si'
import { useCursorSwarm } from '../CursorSwarm/useCursorSwarm'
import './Skills.css'

// Nome usado em portfolioData.skills[].items[].icon -> componente.
// Import nomeado: só os ícones usados entram no bundle.
const iconMap = {
  FaExchangeAlt,
  FaGitAlt,
  FaLayerGroup,
  FaNetworkWired,
  FaPlug,
  FaRobot,
  FaServer,
  FaTheaterMasks,
  FaUserCheck,
  SiClaude,
  SiDocker,
  SiFastapi,
  SiFigma,
  SiGithub,
  SiMysql,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
}

// Fora de Skills para não ser recriado a cada render.
const SkillCard = ({ skill, group }) => {
  const IconComponent = iconMap[skill.icon] || FaCode

  return (
    <motion.div
      className="skill-card"
      data-swarm
      data-swarm-group={group}
      whileHover={{ scale: 1.05, y: -5 }}
    >
      <div className="skill-icon-wrapper">
        <IconComponent className="skill-icon" />
      </div>
      <h4 className="skill-name">{skill.name}</h4>
    </motion.div>
  )
}

const Skills = () => {
  const { language } = useLanguage()
  const t = translations[language]
  const ref = useRef(null)
  const swarm = useCursorSwarm(ref)

  return (
    <section id="skills" ref={ref} className="skills" {...swarm.scopeProps}>
      {swarm.overlay}
      <div className="skills-content">
        <h2 className="section-title" data-swarm data-swarm-group="skills-head">
          {t.skills.title}
        </h2>
        <p className="section-subtitle" data-swarm data-swarm-group="skills-head">
          {t.skills.subtitle}
        </p>

        {portfolioData.skills.map((category, categoryIndex) => (
          <div key={categoryIndex} className="skills-category">
            <h3 className="category-title" data-swarm data-swarm-group={`skills-${categoryIndex}`} data-swarm-label="<section>">{t.skills.categories[category.category] || category.category}</h3>
            <div className="skills-grid">
              {category.items.map((skill, index) => (
                <SkillCard key={index} skill={skill} group={`skills-${categoryIndex}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
