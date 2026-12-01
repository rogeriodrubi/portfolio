import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('language')
      return savedLanguage || 'pt'
    }
    return 'pt'
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', language)
    }
    // Título da aba e lang da página acompanham o idioma escolhido
    document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR'
    document.title =
      language === 'en'
        ? 'Rogerio von Czekus | Software Engineer'
        : 'Rogerio von Czekus | Engenheiro de Software'
  }, [language])

  const toggleLanguage = () => {
    setLanguage(prevLang => prevLang === 'pt' ? 'en' : 'pt')
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}
