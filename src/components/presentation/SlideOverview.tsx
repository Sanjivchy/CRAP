import { AnimatePresence, motion } from 'motion/react'

import { cn } from '../../lib/cn'
import { EASE } from '../../lib/motion'
import type { SlideDefinition } from '../../types/presentation'

interface SlideOverviewProps {
  open: boolean
  slides: SlideDefinition[]
  current: number
  onSelect: (index: number) => void
  onClose: () => void
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Presenter escape hatch: jump anywhere in the deck without arrowing through it. */
export function SlideOverview({ open, slides, current, onSelect, onClose }: SlideOverviewProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="absolute inset-0 z-50 flex flex-col bg-ink-950/95 px-[104px] py-[64px] backdrop-blur-sm"
        >
          <div className="mb-10 flex items-baseline justify-between">
            <h2 className="font-mono text-[15px] tracking-[0.28em] text-mute uppercase">
              All slides
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="font-mono text-[14px] tracking-[0.18em] text-faint uppercase transition-colors hover:text-chalk"
            >
              Close · Esc
            </button>
          </div>

          <div className="grid flex-1 grid-cols-4 content-start gap-4">
            {slides.map((slide, index) => {
              const active = index === current
              return (
                <motion.button
                  key={slide.id}
                  type="button"
                  onClick={() => onSelect(index)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE, delay: index * 0.015 }}
                  className={cn(
                    'group flex h-[104px] flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-200',
                    active
                      ? 'border-accent bg-accent/10'
                      : 'border-ink-700 bg-ink-900 hover:border-ink-500 hover:bg-ink-850',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-[13px] tracking-[0.2em]',
                      active ? 'text-accent' : 'text-faint',
                    )}
                  >
                    {pad(index + 1)}
                    {slide.kind === 'demo' && <span className="ml-2 text-accent">● demo</span>}
                  </span>
                  <span
                    className={cn(
                      'text-[19px] leading-tight tracking-[-0.01em]',
                      active ? 'text-chalk' : 'text-mute group-hover:text-chalk',
                    )}
                  >
                    {slide.label}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
