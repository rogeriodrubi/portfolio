import { motion } from 'framer-motion'
import { FaArrowRight, FaEye } from 'react-icons/fa'
import './Projects.css'

// Tags que cabem numa linha do card: até 3, somando no máximo ~26 caracteres
// (a primeira entra sempre). O resto vira "+N" e aparece inteiro no modal.
const MAX_TAGS = 3
const MAX_TAG_CHARS = 26

const pickVisibleTags = (technologies) => {
  const visible = []
  let used = 0
  for (const tech of technologies) {
    if (visible.length >= MAX_TAGS) break
    if (visible.length > 0 && used + tech.length > MAX_TAG_CHARS) break
    visible.push(tech)
    used += tech.length
  }
  return visible
}

// O card inteiro é um botão que abre o modal de detalhes. Os links (demo e
// código) ficam no modal: link dentro de botão não é HTML válido.
const ProjectCard = ({ project, onOpenModal, labels, entering = false }) => {
  const visibleTags = pickVisibleTags(project.technologies)
  const hiddenCount = project.technologies.length - visibleTags.length

  return (
    <motion.button
      type="button"
      className={`project-card${entering ? ' project-card-enter' : ''}`}
      onClick={(e) => onOpenModal(project, e.currentTarget)}
      aria-haspopup="dialog"
      data-swarm
      data-swarm-label="<card>"
      whileHover={{ y: -8 }}
    >
      <div className="project-image-wrapper">
        {project.image ? (
          <img
            src={project.image}
            alt=""
            className="project-image"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextElementSibling.style.display = 'flex'
            }}
          />
        ) : null}
        <div
          className="project-image-placeholder"
          style={{ display: project.image ? 'none' : 'flex' }}
        >
          <FaEye className="placeholder-icon" />
        </div>
        <div className="project-overlay" aria-hidden="true">
          <span className="project-overlay-label">
            <FaEye /> {labels.viewDetails}
          </span>
        </div>
        {project.featured && <span className="project-featured-badge">{labels.featured}</span>}
      </div>

      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-technologies">
          {visibleTags.map((tech) => (
            <span key={tech} className="project-tech-tag">
              {tech}
            </span>
          ))}
          {hiddenCount > 0 && <span className="project-tech-tag project-tech-more">+{hiddenCount}</span>}
        </div>
        <span className="project-details-link">
          {labels.viewDetails} <FaArrowRight aria-hidden="true" />
        </span>
      </div>
    </motion.button>
  )
}

export default ProjectCard
