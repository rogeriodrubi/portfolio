// Estado global da intro de cursores, compartilhado entre as seções.
// Vive só na memória: um F5 recarrega o módulo e a animação volta.

let skipped = false
const listeners = new Set()

export const isSwarmSkipped = () => skipped

// Pular (botão, Esc ou mudança de largura) encerra todas as seções
// e impede que as próximas comecem até o próximo carregamento.
export const skipAllSwarms = () => {
  if (skipped) return
  skipped = true
  listeners.forEach((fn) => fn())
}

export const onSwarmSkip = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
