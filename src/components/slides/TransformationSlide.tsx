import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { ProjectMock } from '../demo/ProjectMock'
import { DemoSlideLayout } from '../demo/DemoSlideLayout'
import { LENS_COLOR, PRINCIPLES } from '../../data/principles'
import { cn } from '../../lib/cn'
import { EASE } from '../../lib/motion'
import type { Principle } from '../../types/presentation'

const ORDER: Principle[] = ['contrast', 'repetition', 'alignment', 'proximity']

const WHAT_CHANGED: Record<Principle, string> = {
  contrast: 'Heading promoted, description made readable, one primary action.',
  repetition: 'One radius, one control height, one label style, one button system.',
  alignment: 'Every element on one left edge; actions on the right edge.',
  proximity: 'Spacing regrouped so each label owns its input, and actions stand apart.',
}

export function TransformationSlide() {
  const [step, setStep] = useState(0)

  const fixed = useMemo(() => new Set(ORDER.slice(0, step)), [step])
  const done = step === ORDER.length
  const current = step > 0 ? ORDER[step - 1] : null

  return (
    <DemoSlideLayout
      eyebrow="Fixing the interface"
      title="Apply C.R.A.P., one step at a time"
      controls={
        <>
          <button
            type="button"
            onClick={() => setStep(0)}
            disabled={step === 0}
            className={cn(
              'rounded-full border border-ink-700 px-6 py-3 font-mono text-[14px] tracking-[0.12em] uppercase transition-colors',
              step === 0 ? 'cursor-not-allowed text-faint opacity-40' : 'text-mute hover:text-chalk',
            )}
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(ORDER.length, s + 1))}
            disabled={done}
            className={cn(
              'rounded-full px-8 py-3 font-mono text-[14px] tracking-[0.12em] uppercase transition-colors',
              done
                ? 'cursor-not-allowed bg-ink-800 text-faint'
                : 'bg-chalk text-ink-950 hover:bg-white',
            )}
          >
            {done ? 'All fixes applied' : 'Apply next fix'}
          </button>
        </>
      }
      aside={
        <>
          <div className="space-y-2.5">
            {ORDER.map((principle, index) => {
              const applied = index < step
              const meta = PRINCIPLES.find((p) => p.key === principle)!
              const tone = LENS_COLOR[principle]

              return (
                <button
                  key={principle}
                  type="button"
                  onClick={() => setStep(index + 1)}
                  className={cn(
                    'flex w-full items-start gap-4 rounded-xl border px-5 py-4 text-left transition-colors duration-300',
                    applied ? 'bg-white/[0.04]' : 'border-ink-800 bg-ink-900 hover:border-ink-600',
                  )}
                  style={applied ? { borderColor: tone } : undefined}
                >
                  <span
                    className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-[14px] transition-colors duration-300"
                    style={{
                      backgroundColor: applied ? tone : 'var(--color-ink-800)',
                      color: applied ? '#08080b' : 'var(--color-faint)',
                    }}
                  >
                    {applied ? '✓' : index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[20px] text-chalk">Fix {meta.name.toLowerCase()}</span>
                    <AnimatePresence initial={false}>
                      {applied && (
                        <motion.span
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="block overflow-hidden text-[16px] leading-snug text-mute"
                        >
                          <span className="block pt-1.5">{WHAT_CHANGED[principle]}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-auto">
            <div className="flex items-center justify-between font-mono text-[13px] tracking-[0.18em] uppercase">
              <span className={done ? 'text-faint' : 'text-bad'}>Bad UI</span>
              <span className="text-faint">Apply C.R.A.P.</span>
              <span className={done ? 'text-good' : 'text-faint'}>Good UI</span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ink-800">
              <motion.div
                className="h-full rounded-full"
                initial={false}
                animate={{
                  scaleX: step / ORDER.length,
                  backgroundColor: done ? 'var(--color-good)' : current ? LENS_COLOR[current] : '#f43f5e',
                }}
                style={{ transformOrigin: 'left' }}
                transition={{ duration: 0.5, ease: EASE }}
              />
            </div>
          </div>
        </>
      }
    >
      <ProjectMock fixed={fixed} />
    </DemoSlideLayout>
  )
}
