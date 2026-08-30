import { motion } from 'motion/react'

import { LENS_COLOR, PRINCIPLES } from '../../data/principles'
import { EASE, riseIn } from '../../lib/motion'
import type { Principle } from '../../types/presentation'
import { SlideFrame } from '../presentation/SlideFrame'
import { Eyebrow } from '../ui/Eyebrow'
import { Quote } from '../ui/Quote'

const IMPLEMENTATION: Record<Principle, { headline: string; code: string[] }> = {
  contrast: {
    headline: 'Colour scales, type scales, button variants',
    code: ['<Button variant="primary" />', 'text-slate-500'],
  },
  repetition: {
    headline: 'Reusable components and design tokens',
    code: ['<Card />', 'tokens/radius.ts'],
  },
  alignment: {
    headline: 'CSS Grid, Flexbox, one shared layout container',
    code: ['grid-cols-12', '<Stack />'],
  },
  proximity: {
    headline: 'A spacing scale, and components that own their group',
    code: ['gap-2 / gap-8', '<FormField />'],
  },
}

export function DeveloperSlide() {
  return (
    <SlideFrame>
      <Eyebrow>Translation layer</Eyebrow>

      <motion.h2
        variants={riseIn}
        className="mt-7 text-[58px] leading-none font-semibold tracking-[-0.035em] text-chalk"
      >
        C.R.A.P. for frontend developers
      </motion.h2>

      <motion.div variants={riseIn} className="mt-11 grid grid-cols-[320px_1fr] gap-x-16 pb-4">
        <span className="font-mono text-[14px] tracking-[0.22em] text-faint uppercase">
          Design principle
        </span>
        <span className="font-mono text-[14px] tracking-[0.22em] text-faint uppercase">
          Frontend implementation
        </span>
      </motion.div>

      <div className="flex min-h-0 flex-1 flex-col">
        {PRINCIPLES.map((principle, index) => {
          const tone = LENS_COLOR[principle.key]
          const row = IMPLEMENTATION[principle.key]

          return (
            <motion.div
              key={principle.key}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE, delay: 0.3 + index * 0.09 }}
              className="grid grid-cols-[320px_1fr] items-center gap-x-16 border-t border-ink-800 py-6"
            >
              <div className="flex items-center gap-5">
                <span
                  className="w-[38px] shrink-0 text-[40px] leading-none font-black"
                  style={{ color: tone }}
                >
                  {principle.letter}
                </span>
                <span className="text-[28px] tracking-[-0.02em] text-chalk">{principle.name}</span>
              </div>

              <div className="flex items-center justify-between gap-10">
                <span className="text-[24px] leading-snug text-mute">{row.headline}</span>
                <span className="flex shrink-0 gap-2">
                  {row.code.map((snippet) => (
                    <code
                      key={snippet}
                      className="rounded-md border border-ink-800 bg-ink-900 px-3 py-1.5 font-mono text-[15px] text-faint"
                    >
                      {snippet}
                    </code>
                  ))}
                </span>
              </div>
            </motion.div>
          )
        })}
      </div>

      <Quote className="mt-4 shrink-0">
        Good frontend architecture and good UI design want the same thing: consistency and
        intentional structure.
      </Quote>
    </SlideFrame>
  )
}
