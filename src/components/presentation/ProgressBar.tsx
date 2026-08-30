import { motion } from 'motion/react'

import { EASE } from '../../lib/motion'

interface ProgressBarProps {
  current: number
  total: number
}

/** Hairline progress rule pinned to the bottom edge of the stage. */
export function ProgressBar({ current, total }: ProgressBarProps) {
  const progress = total <= 1 ? 1 : (current + 1) / total

  return (
    <div className="h-[3px] w-full bg-ink-800" role="presentation">
      <motion.div
        className="h-full bg-accent"
        initial={false}
        animate={{ scaleX: progress }}
        style={{ transformOrigin: 'left' }}
        transition={{ duration: 0.5, ease: EASE }}
      />
    </div>
  )
}
