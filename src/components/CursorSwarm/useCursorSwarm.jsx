import { useCallback, useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../data/translations'
import CursorSwarm from './CursorSwarm'
import { isSwarmSkipped, onSwarmSkip } from './swarmControl'

/**
 * Transforma uma seção numa área de montagem por cursores.
 *
 *   const swarm = useCursorSwarm(ref)
 *   <section ref={ref} {...swarm.scopeProps}>
 *     {swarm.overlay}
 *     <h2 data-swarm>...</h2>
 *   </section>
 *
 * Cada elemento com `data-swarm` fica invisível até um cursor montá-lo,
 * o que acontece quando ele entra na tela. `data-swarm-label` troca a
 * etiqueta do cursor (padrão: a tag do elemento, ex. "<h2>").
 * Com "reduzir movimento" ativado no sistema, tudo aparece direto.
 */
export const useCursorSwarm = (ref) => {
  const prefersReducedMotion = useReducedMotion()
  const { language } = useLanguage()
  const [active, setActive] = useState(() => !prefersReducedMotion && !isSwarmSkipped())

  const finish = useCallback(() => setActive(false), [])
  useEffect(() => onSwarmSkip(finish), [finish])

  return {
    scopeProps: { 'data-swarm-scope': active ? 'running' : 'done' },
    overlay: active ? (
      <CursorSwarm
        containerRef={ref}
        onFinish={finish}
        skipLabel={translations[language].hero.skipIntro}
      />
    ) : null,
  }
}
