import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { LENS_COLOR, PRINCIPLES } from '../../data/principles'
import { EASE } from '../../lib/motion'
import { SlideFrame } from '../presentation/SlideFrame'

const EXPANDED_DETAIL: Record<string, string> = {
  contrast: 'Make important things stand out.',
  repetition: 'Create consistency through reuse.',
  alignment: 'Create structure through intentional positioning.',
  proximity: 'Keep related things together.',
}

const MORPH = { duration: 0.7, ease: EASE }

export function FinalSlide() {
  const [expanded, setExpanded] = useState(false)

  // The title lands, the room reads it, then it unpacks itself.
  useEffect(() => {
    const timer = window.setTimeout(() => setExpanded(true), 2100)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <SlideFrame className="justify-center">
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-label={expanded ? 'Collapse back to the title' : 'Expand the principles'}
        className="w-full cursor-pointer text-left"
      >
        <motion.div layout transition={MORPH} className="flex flex-col">
          <motion.div
            layout
            transition={MORPH}
            className={expanded ? 'flex flex-col gap-5' : 'flex items-baseline'}
          >
            <AnimatePresence>
              {!expanded && (
                <motion.span
                  key="remember"
                  layout
                  exit={{ opacity: 0, width: 0, transition: { duration: 0.3 } }}
                  className="mr-8 overflow-hidden text-[104px] leading-none font-light tracking-[-0.04em] whitespace-nowrap text-mute"
                >
                  Remember
                </motion.span>
              )}
            </AnimatePresence>

            {PRINCIPLES.map((principle) => {
              const tone = LENS_COLOR[principle.key]
              return (
                <motion.div
                  key={principle.key}
                  layout
                  transition={MORPH}
                  className={expanded ? 'flex items-center gap-8' : 'flex items-baseline'}
                >
                  <motion.span
                    layout
                    initial={false}
                    animate={{
                      fontSize: expanded ? 74 : 104,
                      color: expanded ? tone : 'var(--color-chalk)',
                    }}
                    transition={MORPH}
                    className="block leading-none font-black tracking-[-0.05em]"
                    style={{ fontSize: 104, width: expanded ? 86 : 'auto' }}
                  >
                    {principle.letter}
                    {!expanded && <span className="text-ink-600">.</span>}
                  </motion.span>

                  <AnimatePresence>
                    {expanded && (
                      <motion.span
                        key="text"
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12, transition: { duration: 0.15 } }}
                        transition={{ duration: 0.45, ease: EASE, delay: 0.25 }}
                        className="flex items-baseline gap-6"
                      >
                        <span className="w-[240px] shrink-0 text-[34px] leading-none font-semibold tracking-[-0.02em] text-chalk">
                          {principle.name}
                        </span>
                        <span className="text-[26px] leading-none text-mute">
                          {EXPANDED_DETAIL[principle.key]}
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}

            <AnimatePresence>
              {!expanded && (
                <motion.span
                  key="poo"
                  layout
                  exit={{ opacity: 0, width: 0, transition: { duration: 0.3 } }}
                  className="ml-6 overflow-hidden text-[92px] leading-none"
                  aria-hidden
                >
                  💩
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.5 }}
            className="mt-16 border-l-2 border-accent pl-7"
          >
            <p className="text-[38px] leading-tight font-medium tracking-[-0.025em] text-chalk">
              Good design isn&apos;t about decoration. It&apos;s about communication.
            </p>
            <p className="mt-4 text-[24px] text-mute">
              You don&apos;t need to be a designer to build better interfaces.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideFrame>
  )
}
