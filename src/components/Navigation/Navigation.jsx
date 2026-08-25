import { useState, useEffect } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../../context/ThemeContext'
import { translations } from '../../data/translations'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import LanguageToggle from '../LanguageToggle/LanguageToggle'
import SpecularButton from '../SpecularButton/SpecularButton'
import { FaBars, FaTimes } from 'react-icons/fa'
import './Navigation.css'

// O brilho é desenhado em WebGL, então precisa de cores literais (nada de
// var(--...)): no tema claro o traço escurece para aparecer sobre o branco.
const SPECULAR_THEME = {
  dark: { lineColor: '#31ce80', baseColor: '#3d3d3d', intensity: 1.1 },
  light: { lineColor: '#0f8f57', baseColor: '#c3cad1', intensity: 1.3 },
}

const Navigation = () => {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const t = translations[language]
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Detect active section
      const sections = ['hero', 'about', 'experience', 'skills', 'projects', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  const navItems = [
    { id: 'hero', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'experience', label: t.nav.experience },
    { id: 'skills', label: t.nav.skills },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact },
  ]

  return (
    <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo" onClick={() => scrollToSection('hero')}>
          <span className="logo-text">Portfolio</span>
        </div>

        <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <li key={item.id}>
                <SpecularButton
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  className={`nav-link${isActive ? ' active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  size="sm"
                  radius={8}
                  textColor="var(--text-primary)"
                  tint="#31ce80"
                  tintOpacity={isActive ? 0.16 : 0}
                  proximity={170}
                  shineSize={16}
                  shineFade={45}
                  thickness={1.2}
                  speed={0.5}
                  autoAnimate={isActive}
                  {...(SPECULAR_THEME[theme] ?? SPECULAR_THEME.dark)}
                >
                  {item.label}
                </SpecularButton>
              </li>
            )
          })}
        </ul>

        <div className="nav-controls">
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <button
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  )
}

export default Navigation
