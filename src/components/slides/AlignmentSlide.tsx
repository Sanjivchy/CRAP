import { motion } from 'motion/react'

import { EASE } from '../../lib/motion'
import { PrincipleSlide } from './PrincipleSlide'

const ROWS = [
  { offset: 46, width: '78%' },
  { offset: 12, width: '92%' },
  { offset: 68, width: '64%' },
  { offset: 28, width: '85%' },
  { offset: 54, width: '72%' },
]

/** Blocks drift in from scattered positions, then snap onto a shared edge. */
function AlignmentVisual() {
  return (
    <div className="w-full rounded-xl border border-ink-800 bg-ink-900 px-10 py-11">
      <div className="relative space-y-6">
        {/* The guide only spans the rows it governs. */}
        <motion.span
          className="absolute -top-2 -bottom-2 -left-3 w-px origin-top bg-sky-400"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE, delay: 1.05 }}
          aria-hidden
        />
        {ROWS.map((row, index) => (
          <motion.span
            key={index}
            className="block h-3.5 rounded-sm bg-ink-700"
            initial={{ x: row.offset, width: row.width, opacity: 0 }}
            animate={{
              x: [row.offset, row.offset, 0],
              width: [row.width, row.width, '100%'],
              opacity: [0, 1, 1],
              backgroundColor: ['#22222c', '#22222c', '#38414f'],
            }}
            transition={{
              duration: 1.7,
              ease: EASE,
              times: [0, 0.35, 1],
              delay: 0.3 + index * 0.05,
            }}
            aria-hidden
          />
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        className="mt-9 font-mono text-[14px] tracking-[0.16em] text-faint uppercase"
      >
        Every element shares an edge with another
      </motion.p>
    </div>
  )
}

export function AlignmentSlide() {
  return (
    <PrincipleSlide
      principle="alignment"
      index={3}
      lead="Alignment is the invisible skeleton of a layout. Users never notice it when it is right, and cannot stop noticing it when it is wrong."
      bulletsLabel="Alignment creates"
      bullets={['Order', 'Structure', 'Readability', 'A professional finish']}
      quote="Nothing should look accidentally placed."
      visual={<AlignmentVisual />}
    />
  )
}
