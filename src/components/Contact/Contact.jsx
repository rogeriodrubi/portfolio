import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../data/translations'
import { portfolioData } from '../../data/portfolioData'
import { sendEmail, buildMailtoLink, contactEmail } from '../../utils/emailService'
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa'
import { useCursorSwarm } from '../CursorSwarm/useCursorSwarm'
import './Contact.css'

const Contact = () => {
  const { language } = useLanguage()
  const t = translations[language]
  const ref = useRef(null)
  const swarm = useCursorSwarm(ref)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  // type: 'success' | 'info' | 'error'; showEmail: oferece o email como alternativa
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: '', message: '' })

    // O navegador já valida required/type=email; aqui só barra campos com espaços.
    const data = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    }
    if (!data.name || !data.email || !data.message) {
      setStatus({ type: 'error', message: t.contact.fillAll })
      return
    }

    setIsSubmitting(true)
    const result = await sendEmail(data)
    setIsSubmitting(false)

    if (result.success) {
      setStatus({ type: 'success', message: t.contact.success })
      setFormData({ name: '', email: '', message: '' })
    } else if (result.reason === 'not-configured') {
      // Sem EmailJS configurado: abre o app de email do visitante com a
      // mensagem pronta. O formulário fica preenchido caso ele desista.
      window.location.href = buildMailtoLink(data)
      setStatus({ type: 'info', message: t.contact.mailtoFallback })
    } else {
      setStatus({ type: 'error', message: t.contact.error, showEmail: true })
    }
  }

  const socialLinks = [
    {
      name: 'GitHub',
      url: portfolioData.personal.social.github,
      icon: FaGithub,
    },
    {
      name: 'LinkedIn',
      url: portfolioData.personal.social.linkedin,
      icon: FaLinkedin,
    },
  ]

  return (
    <section id="contact" ref={ref} className="contact" {...swarm.scopeProps}>
      {swarm.overlay}
      <div className="contact-content">
        <h2 className="section-title" data-swarm data-swarm-group="contact-head">
          {t.contact.title}
        </h2>
        <p className="section-subtitle" data-swarm data-swarm-group="contact-head">
          {t.contact.subtitle}
        </p>

        <div className="contact-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group" data-swarm data-swarm-group="contact-form" data-swarm-label="<form>">
              <label htmlFor="name">{t.contact.name}</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder={t.contact.name}
                aria-required="true"
              />
            </div>

            <div className="form-group" data-swarm data-swarm-group="contact-form" data-swarm-label="<form>">
              <label htmlFor="email">{t.contact.email}</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder={t.contact.email}
                aria-required="true"
              />
            </div>

            <div className="form-group" data-swarm data-swarm-group="contact-form">
              <label htmlFor="message">{t.contact.message}</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder={t.contact.message}
                aria-required="true"
              />
            </div>

            {status.message && (
              <div className={`form-status ${status.type}`} role="status">
                {status.message}
                {status.showEmail && (
                  <>
                    {' '}
                    <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                  </>
                )}
              </div>
            )}

            <motion.button
              type="submit"
              className="submit-btn"
              data-swarm
              data-swarm-group="contact-form"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? t.contact.sending : t.contact.send}
            </motion.button>
          </form>

          <div className="contact-info">
            <div className="info-card" data-swarm data-swarm-group="contact-info">
              <h3>{t.contact.socialMedia}</h3>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    {...(social.url.startsWith('mailto:') 
                      ? {} 
                      : { target: '_blank', rel: 'noopener noreferrer' }
                    )}
                    className="social-link"
                  >
                    <social.icon className="social-icon" />
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <motion.a
              href="/cv/curriculo.pdf"
              download="Curriculo-Rogerio-Drubi.pdf"
              className="download-cv-btn"
              data-swarm
              data-swarm-group="contact-info"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaDownload />
              <span>{t.contact.downloadCV}</span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
