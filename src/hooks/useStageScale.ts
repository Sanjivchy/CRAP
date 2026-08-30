import { useLayoutEffect, useState } from 'react'

/**
 * The deck is authored on a fixed 1600x900 canvas and scaled to fit the window.
 * That keeps every font size, spacing step and demo mock identical whether the
 * talk runs on a laptop or a projector.
 */
export const STAGE_WIDTH = 1600
export const STAGE_HEIGHT = 900

export function useStageScale(): number {
  const [scale, setScale] = useState(() =>
    typeof window === 'undefined'
      ? 1
      : Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT),
  )

  useLayoutEffect(() => {
    const measure = () =>
      setScale(Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT))

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return scale
}
