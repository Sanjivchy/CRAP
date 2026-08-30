import { AnimatePresence, motion } from 'motion/react'

import { EASE } from '../../lib/motion'
import type { Direction, SlideDefinition } from '../../types/presentation'

interface SlideContainerProps {
  slide: SlideDefinition
  direction: Direction
}

const variants = {
  enter: (direction: Direction) => ({ opacity: 0, x: direction * 56 }),
  center: { opacity: 1, x: 0, pointerEvents: 'auto' as const },
  exit: (direction: Direction) => ({
    opacity: 0,
    x: direction * -56,
    pointerEvents: 'none' as const,
    transition: { duration: 0.3, ease: EASE },
  }),
}

/** Cross-fades one slide out while the next slides in from the travel direction. */
export function SlideContainer({ slide, direction }: SlideContainerProps) {
  const { Component } = slide

  return (
    <div className="relative flex-1 overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={slide.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: EASE }}
          className="absolute inset-0"
        >
          <Component />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
