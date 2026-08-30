import { AnimatePresence, motion } from 'motion/react'

import { EASE, MORPH } from '../../../lib/motion'
import type { DemoMode } from '../../ui/BeforeAfterToggle'

const GUIDE = '#38bdf8'

/** Different body lengths are the whole point — that is what makes cards ragged. */
const CARDS = [
  {
    title: 'Starter',
    body: 'Everything you need to try the product.',
    meta: '1 project',
    padding: 20,
    titleX: 0,
    bodyX: 11,
    ctaX: 16,
  },
  {
    title: 'Team',
    body: 'Shared projects, roles and permissions, plus the reporting your leads keep asking for every single week.',
    meta: 'Up to 50 members',
    padding: 26,
    titleX: 14,
    bodyX: 0,
    ctaX: 0,
  },
  {
    title: 'Enterprise',
    body: 'Single sign-on, audit logs and a dedicated manager.',
    meta: 'Unlimited members',
    padding: 22,
    titleX: 7,
    bodyX: 19,
    ctaX: 9,
  },
]

const CONTAINER_HEIGHT = 300
/** Where the CTA sits once the cards are equal height: padding + half the button. */
const CTA_BASELINE = 20 + 18

export function AlignmentCardsMock({ mode, grid }: { mode: DemoMode; grid: boolean }) {
  const good = mode === 'good'

  return (
    <div className="flex h-full items-center bg-slate-50 px-8">
      <div className="relative w-full" style={{ height: CONTAINER_HEIGHT }}>
        {/* Guides sit above the cards so the misses are unmissable. */}
        <AnimatePresence>
          {grid && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="pointer-events-none absolute inset-0 z-10"
              aria-hidden
            >
              <span
                className="absolute right-0 left-0 border-t border-dashed"
                style={{ bottom: CTA_BASELINE, borderColor: GUIDE }}
              />
              <span
                className="absolute rounded px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-white"
                style={{ bottom: CTA_BASELINE + 7, right: 0, backgroundColor: GUIDE }}
              >
                Action line
              </span>
              {[0, 1, 2].map((index) => (
                <span
                  key={index}
                  className="absolute top-0 bottom-0 border-l border-dashed"
                  style={{
                    left: `calc(${index} * (33.3333% + 8px) + 20px)`,
                    borderColor: GUIDE,
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid h-full grid-cols-3 items-start gap-6">
          {CARDS.map((card) => (
            <motion.article
              key={card.title}
              initial={false}
              animate={{ padding: good ? 20 : card.padding, height: good ? CONTAINER_HEIGHT : 'auto' }}
              transition={MORPH}
              style={{ padding: card.padding }}
              className="flex flex-col rounded-xl border border-slate-200 bg-white"
            >
              <motion.p
                initial={false}
                animate={{ x: good ? 0 : card.titleX }}
                transition={MORPH}
                className="text-[19px] font-semibold tracking-[-0.01em] text-slate-900"
              >
                {card.title}
              </motion.p>

              <motion.p
                initial={false}
                animate={{ x: good ? 0 : card.bodyX }}
                transition={MORPH}
                className="mt-2 text-[14px] leading-relaxed text-slate-500"
              >
                {card.body}
              </motion.p>

              <motion.p
                initial={false}
                animate={{ x: good ? 0 : card.bodyX }}
                transition={MORPH}
                className="mt-3 font-mono text-[12px] tracking-wide text-slate-400 uppercase"
              >
                {card.meta}
              </motion.p>

              {/* In the good version the button is pushed to the bottom of an
                  equal-height card, which is what puts every CTA on one line. */}
              <div className={good ? 'mt-auto pt-4' : 'pt-5'}>
                <motion.button
                  type="button"
                  initial={false}
                  animate={{ x: good ? 0 : card.ctaX }}
                  transition={MORPH}
                  className="h-9 w-full cursor-pointer rounded-lg bg-slate-900 text-[14px] font-semibold text-white"
                >
                  Choose {card.title}
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  )
}
