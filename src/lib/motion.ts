import type { Transition, Variants } from 'motion/react'

/** One easing curve for the whole deck — repetition, applied to motion. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const SOFT: Transition = { duration: 0.55, ease: EASE }
export const SNAPPY: Transition = { duration: 0.32, ease: EASE }
export const MORPH: Transition = { duration: 0.7, ease: EASE }

/** Parent that reveals its children one after another. */
export function stagger(each = 0.07, delay = 0.12): Variants {
  return {
    hidden: {},
    show: { transition: { staggerChildren: each, delayChildren: delay } },
  }
}

/** Child of a `stagger` parent: fades up a short distance. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: SOFT },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: SOFT },
}
