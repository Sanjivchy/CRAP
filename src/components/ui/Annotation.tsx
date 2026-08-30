import { AnimatePresence, motion } from 'motion/react'

import { EASE } from '../../lib/motion'

interface AnnotationListProps {
  items: string[]
  /** Nothing renders until this flips true — the payoff of switching the toggle. */
  show: boolean
  tone?: string
}

/** Checklist of "what changed", revealed one line at a time. */
export function AnnotationList({ items, show, tone = 'var(--color-good)' }: AnnotationListProps) {
  return (
    <ul className="space-y-4">
      <AnimatePresence>
        {show &&
          items.map((item, index) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14, transition: { duration: 0.15 } }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.12 + index * 0.09 }}
              className="flex items-start gap-3 text-[21px] leading-snug text-chalk"
            >
              <span className="mt-0.5 font-mono text-[20px]" style={{ color: tone }} aria-hidden>
                ✓
              </span>
              {item}
            </motion.li>
          ))}
      </AnimatePresence>
    </ul>
  )
}

interface CalloutProps {
  children: React.ReactNode
  tone?: string
}

/** One-line takeaway pinned under a demo. */
export function Callout({ children, tone = 'var(--color-accent)' }: CalloutProps) {
  return (
    <p
      className="border-l-2 pl-4 text-[19px] leading-snug text-mute"
      style={{ borderColor: tone }}
    >
      {children}
    </p>
  )
}
