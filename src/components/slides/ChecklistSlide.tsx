import { motion } from 'motion/react'

import { LENS_COLOR, PRINCIPLES } from '../../data/principles'
import { EASE, riseIn } from '../../lib/motion'
import type { Principle } from '../../types/presentation'
import { SlideFrame } from '../presentation/SlideFrame'
import { Eyebrow } from '../ui/Eyebrow'

const QUESTIONS: Array<{ principle: Principle; question: string }> = [
  { principle: 'contrast', question: 'What should the user notice first?' },
  { principle: 'repetition', question: 'Are similar elements visually consistent?' },
  { principle: 'alignment', question: 'Does everything align intentionally?' },
  { principle: 'proximity', question: 'Are related elements grouped together?' },
]

export function ChecklistSlide() {
  return (
    <SlideFrame>
      <Eyebrow>Before you ship UI</Eyebrow>

      <motion.h2
        variants={riseIn}
        className="mt-7 text-[58px] leading-none font-semibold tracking-[-0.035em] text-chalk"
      >
        Four questions. Thirty seconds.
      </motion.h2>

      <div className="mt-14 flex min-h-0 flex-1 flex-col justify-center gap-6">
        {QUESTIONS.map(({ principle, question }, index) => {
          const meta = PRINCIPLES.find((p) => p.key === principle)!
          const tone = LENS_COLOR[principle]

          return (
            <motion.div
              key={principle}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.3 + index * 0.11 }}
              className="group flex items-center gap-9"
            >
              <span className="w-[54px] shrink-0 font-mono text-[26px] text-ink-600 tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>

              <span className="flex-1 text-[38px] leading-tight tracking-[-0.025em] text-chalk">
                {question}
              </span>

              <span className="flex shrink-0 items-center gap-4">
                <span className="h-px w-16 bg-ink-700" aria-hidden />
                <span
                  className="flex w-[230px] items-center gap-4 rounded-full border px-6 py-3"
                  style={{ borderColor: tone }}
                >
                  <span
                    className="w-[22px] shrink-0 text-[24px] leading-none font-black"
                    style={{ color: tone }}
                  >
                    {meta.letter}
                  </span>
                  <span className="text-[22px] text-chalk">{meta.name}</span>
                </span>
              </span>
            </motion.div>
          )
        })}
      </div>

      <motion.p
        variants={riseIn}
        className="mt-10 shrink-0 text-[24px] text-mute"
      >
        If you can answer all four, the interface is already better than most.
      </motion.p>
    </SlideFrame>
  )
}
