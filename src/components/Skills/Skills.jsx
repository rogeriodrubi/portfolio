import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../data/translations'
import { portfolioData } from '../../data/portfolioData'
import * as Icons from 'react-icons/fa'
import { FaCode, FaTerminal, FaProjectDiagram } from 'react-icons/fa'
import { useCursorSwarm } from '../CursorSwarm/useCursorSwarm'
import './Skills.css'

// Mapeamento de ícones
const iconMap = {
  // Frontend
  FaHtml5: Icons.FaHtml5,
  FaCss3Alt: Icons.FaCss3Alt,
  FaJs: Icons.FaJs,
  FaReact: Icons.FaReact,
  FaWordpress: Icons.FaWordpress,
  // Backend & Database
  FaPhp: Icons.FaPhp,
  FaNode: Icons.FaNode,
  FaPython: Icons.FaPython,
  // Tools & Others
  FaGitAlt: Icons.FaGitAlt,
  FaLinux: Icons.FaLinux,
  FaTerminal: FaTerminal,
  FaProjectDiagram: FaProjectDiagram,
  // Fallback para todos os outros
  FaCode: FaCode,
}

// Fora de Skills para não ser recriado a cada render.
const SkillCard = ({ skill }) => {
  const IconComponent = iconMap[skill.icon] || FaCode

  return (
    <motion.div
      className="skill-card"
      data-swarm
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

  // Mapeamento de categorias
  const categoryMap = {
    'Frontend': t.skills.categories.frontend,
    'Backend & Database': t.skills.categories.backend,
    'IA & Automação': t.skills.categories.ai,
    'Tools & Others': t.skills.categories.tools,
  }

  return (
    <section id="skills" ref={ref} className="skills" {...swarm.scopeProps}>
      {swarm.overlay}
      <div className="skills-content">
        <h2 className="section-title" data-swarm>
          {t.skills.title}
        </h2>
        <p className="section-subtitle" data-swarm>
          {t.skills.subtitle}
        </p>

        {portfolioData.skills.map((category, categoryIndex) => (
          <div key={categoryIndex} className="skills-category">
            <h3 className="category-title" data-swarm>{categoryMap[category.category] || category.category}</h3>
            <div className="skills-grid">
              {category.items.map((skill, index) => (
                <SkillCard key={index} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
