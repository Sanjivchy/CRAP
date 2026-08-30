import { motion } from 'motion/react'

import { EASE } from '../../lib/motion'
import { PrincipleSlide } from './PrincipleSlide'

/** Six instances of one card. The point is that nothing here varies. */
function RepetitionVisual() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 6 }, (_, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE, delay: 0.35 + index * 0.07 }}
            className="flex items-center gap-3.5 rounded-xl border border-ink-800 bg-ink-900 p-4"
          >
            <span className="size-9 shrink-0 rounded-full bg-ink-700" aria-hidden />
            <span className="flex-1 space-y-2">
              <span className="block h-2 w-full rounded-full bg-ink-700" />
              <span className="block h-2 w-2/3 rounded-full bg-ink-800" />
            </span>
            <span className="h-7 w-16 shrink-0 rounded-md bg-ink-700" aria-hidden />
          </motion.div>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.9 }}
        className="mt-5 text-center font-mono text-[14px] tracking-[0.14em] text-faint"
      >
        MemberRow.tsx — one component, six instances
      </motion.p>
    </div>
  )
}

export function RepetitionSlide() {
  return (
    <PrincipleSlide
      principle="repetition"
      index={2}
      lead="Repetition turns an interface into a language. Once a user learns what a pattern means, every other screen becomes free to read."
      bulletsLabel="Repeat these"
      bullets={[
        'Button styles',
        'Spacing scale',
        'Typography scale',
        'Card styles',
        'Form patterns',
        'Icon behaviour',
      ]}
      quote="Users should learn a pattern once, not repeatedly."
      visual={<RepetitionVisual />}
    />
  )
}
