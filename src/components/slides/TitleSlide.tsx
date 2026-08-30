import { useState } from 'react'
import { motion } from 'motion/react'

import { LENS_COLOR, PRINCIPLES } from '../../data/principles'
import { EASE, riseIn } from '../../lib/motion'
import type { Principle } from '../../types/presentation'
import { SlideFrame } from '../presentation/SlideFrame'
import { Eyebrow } from '../ui/Eyebrow'

export function TitleSlide() {
  const [hovered, setHovered] = useState<Principle | null>(null)

  return (
    <SlideFrame className="justify-between">
      <Eyebrow>A talk for frontend developers</Eyebrow>

      <div className="grid grid-cols-[1fr_460px] items-center gap-24">
        <div>
        <h1 className="flex items-baseline text-[168px] leading-[0.85] font-black tracking-[-0.06em]">
          {PRINCIPLES.map((principle, index) => (
            <motion.span
              key={principle.key}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.1 + index * 0.08 }}
              className="transition-colors duration-300"
              style={{ color: hovered === principle.key ? LENS_COLOR[principle.key] : undefined }}
            >
              {principle.letter}
              <span className="mx-[0.045em] text-[0.68em] text-ink-500">.</span>
            </motion.span>
          ))}
        </h1>

        <motion.p
          variants={riseIn}
          className="mt-10 text-[42px] leading-tight font-light tracking-[-0.03em] text-chalk"
        >
          4 Foundational UI Design Principles
        </motion.p>
        <motion.p variants={riseIn} className="mt-5 max-w-[42ch] text-[24px] leading-relaxed text-balance text-mute">
          How small design decisions make a huge difference in user experience.
        </motion.p>
        </div>

        <motion.div variants={riseIn} className="flex flex-col gap-3">
        {PRINCIPLES.map((principle) => {
          const tone = LENS_COLOR[principle.key]
          const active = hovered === principle.key
          return (
            <motion.div
              key={principle.key}
              onHoverStart={() => setHovered(principle.key)}
              onHoverEnd={() => setHovered(null)}
              animate={{ y: active ? -6 : 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex items-center gap-6 rounded-xl border bg-ink-900 px-7 py-5 transition-colors duration-300"
              style={{ borderColor: active ? tone : 'var(--color-ink-800)' }}
            >
              <span
                className="w-[42px] shrink-0 text-[44px] leading-none font-black transition-colors duration-300"
                style={{ color: active ? tone : 'var(--color-ink-500)' }}
              >
                {principle.letter}
              </span>
              <span className="h-9 w-px bg-ink-700" aria-hidden />
              <span className="text-[26px] tracking-[-0.01em] text-chalk">{principle.name}</span>
            </motion.div>
          )
        })}
        </motion.div>
      </div>

      <motion.p
        variants={riseIn}
        className="flex items-center gap-4 font-mono text-[14px] tracking-[0.18em] text-faint uppercase"
      >
        <kbd className="rounded border border-ink-700 px-2.5 py-1 not-italic">→</kbd>
        <span>or space to advance</span>
        <span className="h-3 w-px bg-ink-700" aria-hidden />
        <kbd className="rounded border border-ink-700 px-2.5 py-1">F</kbd>
        <span>fullscreen</span>
        <span className="h-3 w-px bg-ink-700" aria-hidden />
        <kbd className="rounded border border-ink-700 px-2.5 py-1">O</kbd>
        <span>overview</span>
      </motion.p>
    </SlideFrame>
  )
}
