import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { ProjectMock } from '../demo/ProjectMock'
import { DemoSlideLayout } from '../demo/DemoSlideLayout'
import { LENS_COLOR, PRINCIPLES } from '../../data/principles'
import { cn } from '../../lib/cn'
import { EASE } from '../../lib/motion'
import type { Principle } from '../../types/presentation'

const NO_FIXES = new Set<Principle>()

const FINDINGS: Record<Principle, { count: number; verdict: string }> = {
  contrast: {
    count: 3,
    verdict:
      'The heading is the same size as the body text, the description is almost invisible, and all three actions look equally safe to press.',
  },
  repetition: {
    count: 4,
    verdict:
      'Four border radii, three input heights, three label styles and two competing button systems — on one screen.',
  },
  alignment: {
    count: 5,
    verdict:
      'These elements don’t share a common alignment line. Every row starts and ends somewhere slightly different.',
  },
  proximity: {
    count: 4,
    verdict:
      'Labels drift away from their own inputs while the checkbox is glued to the buttons. The gaps describe the wrong relationships.',
  },
}

export function ChallengeSlide() {
  const [lens, setLens] = useState<Principle | null>(null)

  return (
    <DemoSlideLayout
      eyebrow="Your turn"
      title="Can you spot the problems?"
      controls={
        <AnimatePresence>
          {lens && (
            <motion.button
              type="button"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              onClick={() => setLens(null)}
              className="rounded-full border border-ink-700 px-6 py-3 font-mono text-[14px] tracking-[0.12em] text-mute uppercase transition-colors hover:text-chalk"
            >
              Clear
            </motion.button>
          )}
        </AnimatePresence>
      }
      aside={
        <>
          <p className="font-mono text-[13px] tracking-[0.22em] text-faint uppercase">
            Run a lens over the screen
          </p>

          <div className="space-y-2.5">
            {PRINCIPLES.map((principle) => {
              const active = lens === principle.key
              const tone = LENS_COLOR[principle.key]
              return (
                <button
                  key={principle.key}
                  type="button"
                  onClick={() => setLens((current) => (current === principle.key ? null : principle.key))}
                  className={cn(
                    'flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left transition-colors duration-200',
                    active ? 'bg-white/[0.04]' : 'border-ink-800 bg-ink-900 hover:border-ink-600',
                  )}
                  style={active ? { borderColor: tone } : undefined}
                >
                  <span
                    className="text-[26px] leading-none font-black transition-colors duration-200"
                    style={{ color: active ? tone : 'var(--color-ink-500)' }}
                  >
                    {principle.letter}
                  </span>
                  <span className="flex-1 text-[20px] text-chalk">
                    Find {principle.name.toLowerCase()} issues
                  </span>
                  <AnimatePresence>
                    {active && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2, ease: EASE }}
                        className="rounded-full px-2.5 py-1 font-mono text-[13px] text-ink-950"
                        style={{ backgroundColor: tone }}
                      >
                        {FINDINGS[principle.key].count}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              )
            })}
          </div>

          <div className="mt-auto min-h-[132px]">
            <AnimatePresence mode="wait">
              {lens ? (
                <motion.p
                  key={lens}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="border-l-2 pl-5 text-[20px] leading-snug text-chalk"
                  style={{ borderColor: LENS_COLOR[lens] }}
                >
                  {FINDINGS[lens].verdict}
                </motion.p>
              ) : (
                <motion.p
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border-l-2 border-ink-700 pl-5 text-[20px] leading-snug text-mute"
                >
                  Nothing here is broken enough to file a bug. That is exactly why interfaces ship
                  looking like this.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </>
      }
    >
      <ProjectMock fixed={NO_FIXES} lens={lens} />
    </DemoSlideLayout>
  )
}
