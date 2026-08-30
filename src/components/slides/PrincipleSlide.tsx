import { motion } from 'motion/react'

import { LENS_COLOR, PRINCIPLE_BY_KEY } from '../../data/principles'
import { riseIn } from '../../lib/motion'
import type { Principle } from '../../types/presentation'
import { SlideFrame } from '../presentation/SlideFrame'
import { Eyebrow } from '../ui/Eyebrow'
import { Quote } from '../ui/Quote'

interface PrincipleSlideProps {
  principle: Principle
  /** 1-based position in C.R.A.P. */
  index: number
  lead: string
  bulletsLabel: string
  bullets: string[]
  quote: string
  visual: React.ReactNode
}

/**
 * One template, four principles — the deck's own act of repetition. Each slide
 * varies only its content and its illustration.
 */
export function PrincipleSlide({
  principle,
  index,
  lead,
  bulletsLabel,
  bullets,
  quote,
  visual,
}: PrincipleSlideProps) {
  const meta = PRINCIPLE_BY_KEY[principle]
  const tone = LENS_COLOR[principle]

  return (
    <SlideFrame>
      <Eyebrow tone={tone}>
        Principle {index} of 4
      </Eyebrow>

      <div className="mt-9 grid min-h-0 flex-1 grid-cols-[1fr_560px] items-center gap-20">
        <div className="flex min-h-0 flex-col">
          <motion.div variants={riseIn} className="flex items-center gap-7">
            <span
              className="text-[128px] leading-[0.8] font-black tracking-[-0.06em]"
              style={{ color: tone }}
            >
              {meta.letter}
            </span>
            <span className="h-[92px] w-px bg-ink-700" aria-hidden />
            <span>
              <span className="block text-[68px] leading-none font-semibold tracking-[-0.04em] text-chalk">
                {meta.name}
              </span>
              <span className="mt-3 block text-[26px] leading-tight text-mute">{meta.tagline}</span>
            </span>
          </motion.div>

          <motion.p
            variants={riseIn}
            className="mt-11 max-w-[46ch] text-[25px] leading-relaxed text-chalk/85 text-balance"
          >
            {lead}
          </motion.p>

          <motion.div variants={riseIn} className="mt-10">
            <p className="font-mono text-[14px] tracking-[0.22em] text-faint uppercase">
              {bulletsLabel}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-10 gap-y-3.5">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-baseline gap-3 text-[22px] text-mute">
                  <span
                    className="mt-[13px] h-0.5 w-4 shrink-0 self-start rounded-full"
                    style={{ backgroundColor: tone }}
                    aria-hidden
                  />
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div variants={riseIn} className="flex min-h-0 items-center">
          {visual}
        </motion.div>
      </div>

      <Quote className="mt-10 shrink-0" size="lg">
        {quote}
      </Quote>
    </SlideFrame>
  )
}
