import { useState, useRef, useEffect, useSyncExternalStore } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../data/translations'
import { portfolioData } from '../../data/portfolioData'
import ProjectCard from './ProjectCard'
import { FaTimes, FaExternalLinkAlt, FaGithub, FaChevronDown, FaChevronUp } from 'react-icons/fa'
import { useCursorSwarm } from '../CursorSwarm/useCursorSwarm'
import './Projects.css'

// 2 fileiras de 3 no desktop; no celular (uma coluna) só 3, para a seção não
// virar uma rolagem enorme. O resto aparece no botão "Ver mais".
const INITIAL_COUNT = 6
const INITIAL_COUNT_MOBILE = 3
const MOBILE_QUERY = '(max-width: 768px)'

const subscribeMobile = (onChange) => {
  const mql = window.matchMedia(MOBILE_QUERY)
  mql.addEventListener('change', onChange)
  return () => mql.removeEventListener('change', onChange)
}
const getIsMobile = () => window.matchMedia(MOBILE_QUERY).matches

const Projects = () => {
  const { language } = useLanguage()
  const t = translations[language]
  const ref = useRef(null)
  const swarm = useCursorSwarm(ref)
  // Guarda só o id: o projeto (e seus textos) vem da lista já traduzida,
  // então trocar o idioma com o modal aberto atualiza o conteúdo sozinho.
  const [selectedId, setSelectedId] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useSyncExternalStore(subscribeMobile, getIsMobile, () => false)
  const initialCount = isMobile ? INITIAL_COUNT_MOBILE : INITIAL_COUNT
  const toggleRef = useRef(null)
  const triggerRef = useRef(null) // card que abriu o modal, para devolver o foco
  const modalRef = useRef(null)
  const closeButtonRef = useRef(null)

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

  const selectedProject = projects.find((p) => p.id === selectedId) || null
  const visibleProjects = showAll ? projects : projects.slice(0, initialCount)
  const hiddenCount = projects.length - initialCount

  const toggleShowAll = () => {
    const collapsing = showAll
    setShowAll(!showAll)
    // Ao recolher, a lista encolhe: mantém o botão à vista em vez de deixar
    // o visitante perdido mais abaixo na página.
    if (collapsing) {
      requestAnimationFrame(() =>
        toggleRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      )
    }
  }

  const openModal = (project, trigger) => {
    triggerRef.current = trigger
    setSelectedId(project.id)
  }

  const closeModal = () => setSelectedId(null)

  // Modal acessível: foco vai para o botão fechar, Esc fecha, Tab fica preso
  // dentro do modal, a página atrás não rola e o foco volta ao card ao fechar.
  useEffect(() => {
    if (selectedId === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = requestAnimationFrame(() => closeButtonRef.current?.focus())

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setSelectedId(null)
        return
      }
      if (e.key !== 'Tab' || !modalRef.current) return
      const focusables = modalRef.current.querySelectorAll('a[href], button:not([disabled])')
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      cancelAnimationFrame(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      triggerRef.current?.focus()
    }
  }, [selectedId])

  return (
    <section id="projects" ref={ref} className="projects" {...swarm.scopeProps}>
      {swarm.overlay}
      <div className="projects-content">
        <h2 className="section-title" data-swarm data-swarm-group="projects-head">
          {t.projects.title}
        </h2>
        <p className="section-subtitle" data-swarm data-swarm-group="projects-head">
          {t.projects.subtitle}
        </p>

        <div className="projects-grid" id="projects-grid">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenModal={openModal}
              labels={t.projects}
              entering={index >= initialCount}
            />
          ))}
        </div>

        {hiddenCount > 0 && (
          <div className="projects-toggle-wrapper">
            <button
              ref={toggleRef}
              type="button"
              className="projects-toggle"
              onClick={toggleShowAll}
              aria-expanded={showAll}
              aria-controls="projects-grid"
            >
              {showAll ? (
                <>
                  {t.projects.showLess} <FaChevronUp aria-hidden="true" />
                </>
              ) : (
                <>
                  {t.projects.showMore} (+{hiddenCount}) <FaChevronDown aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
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
              ref={modalRef}
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeButtonRef}
                type="button"
                className="modal-close"
                onClick={closeModal}
                aria-label={t.projects.closeModal}
              >
                <FaTimes />
              </button>

              <div className="modal-image">
                {selectedProject.image ? (
                  <img
                    src={
                      selectedProject.preview && !prefersReducedMotion
                        ? selectedProject.preview
                        : selectedProject.image
                    }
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
                {selectedProject.featured && (
                  <span className="modal-featured-badge">{t.projects.featured}</span>
                )}
                <h3 id="project-modal-title" className="modal-title">
                  {selectedProject.title}
                </h3>
                <p className="modal-description">
                  {selectedProject.description}
                </p>

                <div className="modal-technologies">
                  <h4>{t.projects.technologies}:</h4>
                  <div className="modal-tech-tags">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className="modal-tech-tag">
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
