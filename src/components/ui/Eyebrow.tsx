import { motion } from 'motion/react'

import { cn } from '../../lib/cn'
import { riseIn } from '../../lib/motion'

interface EyebrowProps {
  children: React.ReactNode
  /** Small square marker colour; defaults to the deck accent. */
  tone?: string
  className?: string
}

/** Mono, uppercase, wide-tracked label that opens most slides. */
export function Eyebrow({ children, tone, className }: EyebrowProps) {
  return (
    <motion.div
      variants={riseIn}
      className={cn('flex items-center gap-3 font-mono text-[15px] tracking-[0.28em] text-mute uppercase', className)}
    >
      <span
        className="size-2 rounded-[1px]"
        style={{ backgroundColor: tone ?? 'var(--color-accent)' }}
        aria-hidden
      />
      {children}
    </motion.div>
  )
}
