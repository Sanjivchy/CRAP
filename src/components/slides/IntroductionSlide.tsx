import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { LENS_COLOR, PRINCIPLES } from '../../data/principles'
import { EASE, riseIn } from '../../lib/motion'
import type { Principle } from '../../types/presentation'
import { SlideFrame } from '../presentation/SlideFrame'
import { Eyebrow } from '../ui/Eyebrow'
import { Quote } from '../ui/Quote'

export function IntroductionSlide() {
  const [active, setActive] = useState<Principle | null>(null)

  return (
    <SlideFrame>
      <Eyebrow>The four principles</Eyebrow>

      <motion.h2
        variants={riseIn}
        className="mt-7 text-[58px] leading-none font-semibold tracking-[-0.035em] text-chalk"
      >
        Four rules. Every interface.
      </motion.h2>
      <motion.p variants={riseIn} className="mt-4 text-[22px] text-mute">
        Hover or click a card to open it.
      </motion.p>

      <motion.div variants={riseIn} className="mt-11 flex min-h-0 flex-1 items-center gap-5">
        {PRINCIPLES.map((principle) => {
          const isActive = active === principle.key
          const tone = LENS_COLOR[principle.key]

          return (
            <motion.button
              key={principle.key}
              type="button"
              layout
              onHoverStart={() => setActive(principle.key)}
              onFocus={() => setActive(principle.key)}
              onClick={() => setActive((current) => (current === principle.key ? null : principle.key))}
              transition={{ duration: 0.5, ease: EASE }}
              style={{
                flex: isActive ? 2.1 : 1,
                borderColor: isActive ? tone : 'var(--color-ink-800)',
                backgroundColor: isActive ? 'rgba(255,255,255,0.03)' : 'var(--color-ink-900)',
              }}
              className="flex h-[350px] min-w-0 flex-col items-start rounded-2xl border p-8 text-left"
            >
              <motion.span
                layout="position"
                className="flex w-full items-start justify-between text-[86px] leading-[0.85] font-black tracking-[-0.05em] transition-colors duration-300"
                style={{
                  color: isActive ? tone : `color-mix(in srgb, ${tone} 34%, var(--color-ink-800))`,
                }}
              >
                {principle.letter}
                <motion.span
                  animate={{ rotate: isActive ? 45 : 0, opacity: isActive ? 1 : 0.5 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="mt-2 text-[26px] font-light text-mute"
                  aria-hidden
                >
                  +
                </motion.span>
              </motion.span>

              <motion.span
                layout="position"
                className="mt-6 text-[30px] leading-none font-medium tracking-[-0.02em] text-chalk"
              >
                {principle.name}
              </motion.span>

              <div className="mt-auto w-full">
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      key="detail"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.35, ease: EASE, delay: 0.12 }}
                      className="space-y-3 pt-8"
                    >
                      <p className="text-[26px] leading-snug font-medium text-chalk text-balance">
                        {principle.tagline}
                      </p>
                      <p className="text-[19px] leading-snug text-mute text-balance">
                        {principle.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                <motion.span
                  layout
                  className="mt-6 block h-[3px] rounded-full"
                  style={{ backgroundColor: isActive ? tone : 'var(--color-ink-700)' }}
                  animate={{ opacity: isActive ? 1 : 0.6 }}
                />
              </div>
            </motion.button>
          )
        })}
      </motion.div>

      <Quote className="mt-10 shrink-0" size="lg">
        These four simple principles can dramatically improve almost any interface.
      </Quote>
    </SlideFrame>
  )
}
