import emailjs from '@emailjs/browser'
import { portfolioData } from '../data/portfolioData'

// Credenciais do EmailJS (https://www.emailjs.com/), lidas de variáveis de
// ambiente. Em desenvolvimento ficam em .env.local (veja .env.example); no
// deploy, configure as mesmas variáveis no painel da hospedagem.
// A public key do EmailJS é pública por natureza (vai para o navegador),
// mas mantê-la fora do código permite trocar de conta sem novo commit.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export const isEmailServiceConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

export const contactEmail = portfolioData.personal.email

// Link mailto: com a mensagem pronta, usado quando o EmailJS não está configurado.
export const buildMailtoLink = ({ name, email, message }) => {
  const subject = `Contato pelo portfólio - ${name}`
  const body = `${message}\n\n${name} (${email})`
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Envia a mensagem do formulário.
 * Retorna { success: true } ou { success: false, reason: 'not-configured' | 'send-failed' }.
 */
export const sendEmail = async (formData) => {
  if (!isEmailServiceConfigured) {
    return { success: false, reason: 'not-configured' }
  }

  try {
    // Variáveis disponíveis no template do EmailJS. Mandamos os dois padrões:
    // {{name}}, {{email}}, {{time}} (template "Contact Us" padrão do EmailJS)
    // e {{from_name}}, {{from_email}}, {{reply_to}}; {{message}} em ambos.
    const time = new Date().toLocaleString('pt-BR', {
      timeZone: 'America/Bahia',
      dateStyle: 'short',
      timeStyle: 'short',
    })
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        name: formData.name,
        email: formData.email,
        time,
        from_name: formData.name,
        from_email: formData.email,
        reply_to: formData.email,
        message: formData.message,
      },
      { publicKey: PUBLIC_KEY }
    )
    return { success: true }
  } catch (error) {
    console.error('EmailJS Error:', error)
    return { success: false, reason: 'send-failed' }
  }
}
