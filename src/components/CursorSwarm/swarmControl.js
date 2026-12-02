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

// Limite de cursores na tela ao mesmo tempo, somando todas as seções.
// Só contam os que estão na parte visível: cursor de uma seção que já
// saiu da tela (ex.: ao pular pelo menu) não segura vaga.
const MAX_CURSORS = 3
const flying = new Set() // por cursor: função que diz se ele está na tela
const slotListeners = new Set()

export const hasCursorSlot = () => {
  let visible = 0
  flying.forEach((isOnScreen) => {
    if (isOnScreen()) visible += 1
  })
  return visible < MAX_CURSORS
}

// Registra um cursor que acabou de sair; devolve a função que o libera.
export const registerCursor = (isOnScreen) => {
  flying.add(isOnScreen)
  return () => {
    if (!flying.delete(isOnScreen)) return
    slotListeners.forEach((fn) => fn())
  }
}

export const onCursorSlotFree = (fn) => {
  slotListeners.add(fn)
  return () => slotListeners.delete(fn)
}
