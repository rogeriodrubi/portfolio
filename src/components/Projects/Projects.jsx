import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../data/translations'
import { portfolioData } from '../../data/portfolioData'
import ProjectCard from './ProjectCard'
import { FaTimes, FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import { useCursorSwarm } from '../CursorSwarm/useCursorSwarm'
import './Projects.css'

const Projects = () => {
  const { language } = useLanguage()
  const t = translations[language]
  const ref = useRef(null)
  const swarm = useCursorSwarm(ref)
  const [selectedProject, setSelectedProject] = useState(null)

  // Mesclar projetos traduzidos com dados estáticos
  // A tradução é casada pelo id, então a ordem das listas pode mudar sem desalinhar.
  const projects = portfolioData.projects.map((project) => {
    const translatedProject = t.portfolio.projects.find((p) => p.id === project.id) || {}
    return {
      ...project,
      title: translatedProject.title || project.title,
      description: translatedProject.description || project.description,
    }
  })

  // Atualizar selectedProject quando o idioma mudar
  useEffect(() => {
    if (selectedProject) {
      const updatedProject = projects.find(p => p.id === selectedProject.id)
      if (updatedProject) {
        setSelectedProject(updatedProject)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language])

  const openModal = (project) => {
    setSelectedProject(project)
  }

  const closeModal = () => {
    setSelectedProject(null)
  }

  return (
    <section id="projects" ref={ref} className="projects" {...swarm.scopeProps}>
      {swarm.overlay}
      <div className="projects-content">
        <h2 className="section-title" data-swarm>
          {t.projects.title}
        </h2>
        <p className="section-subtitle" data-swarm>
          {t.projects.subtitle}
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenModal={openModal}
              featuredLabel={t.projects.featured}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="project-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={closeModal}
                aria-label={t.projects.closeModal}
              >
                <FaTimes />
              </button>

              <div className="modal-image">
                {selectedProject.image ? (
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="modal-project-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div 
                  className="project-image-placeholder-large"
                  style={{ display: selectedProject.image ? 'none' : 'flex' }}
                >
                  {selectedProject.title}
                </div>
              </div>

              <div className="modal-content">
                <h3 className="modal-title">{selectedProject.title}</h3>
                <p className="modal-description">
                  {selectedProject.description}
                </p>

                <div className="modal-technologies">
                  <h4>{t.projects.technologies}:</h4>
                  <div className="modal-tech-tags">
                    {selectedProject.technologies.map((tech, index) => (
                      <span key={index} className="modal-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="modal-actions">
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-btn modal-btn-primary"
                    >
                      <FaExternalLinkAlt />
                      {t.projects.viewDemo}
                    </a>
                  )}
                  {selectedProject.codeUrl && (
                    <a
                      href={selectedProject.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-btn modal-btn-secondary"
                    >
                      <FaGithub />
                      {t.projects.viewCode}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
