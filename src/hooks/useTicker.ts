import { useEffect, useRef } from 'react'

/** Chama `onTick(intervalMs)` a cada intervalo enquanto `active` for verdadeiro; limpa o timer ao desmontar. */
export function useTicker(active: boolean, onTick: (dtMs: number) => void, intervalMs = 100) {
  const callback = useRef(onTick)

  useEffect(() => {
    callback.current = onTick
  })

  useEffect(() => {
    if (!active) return
    const id = window.setInterval(() => callback.current(intervalMs), intervalMs)
    return () => window.clearInterval(id)
  }, [active, intervalMs])
}
