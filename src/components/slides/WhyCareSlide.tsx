import { motion } from 'motion/react'

import { EASE, riseIn } from '../../lib/motion'
import { cn } from '../../lib/cn'
import { SlideFrame } from '../presentation/SlideFrame'
import { Eyebrow } from '../ui/Eyebrow'
import { Quote } from '../ui/Quote'

const MOMENTS = [
  'Adding a new feature',
  'Creating forms',
  'Designing empty states',
  'Adding error messages',
  'Creating loading states',
  'Building internal tools',
  'Implementing missing designs',
]

function FlowNode({
  children,
  highlight,
  delay,
}: {
  children: React.ReactNode
  highlight?: boolean
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE, delay }}
      className={cn(
        'rounded-lg border px-7 py-4 text-center font-mono text-[17px] tracking-[0.1em] uppercase',
        highlight
          ? 'border-accent bg-accent/10 text-accent'
          : 'border-ink-700 bg-ink-900 text-chalk',
      )}
    >
      {children}
    </motion.div>
  )
}

function Connector({ delay }: { delay: number }) {
  return (
    <motion.span
      className="my-2.5 block h-8 w-px origin-top bg-ink-600"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 0.3, ease: EASE, delay }}
      aria-hidden
    />
  )
}

export function WhyCareSlide() {
  return (
    <SlideFrame>
      <Eyebrow>Why this matters</Eyebrow>

      <motion.h2
        variants={riseIn}
        className="mt-7 max-w-[24ch] text-[62px] leading-[1.05] font-semibold tracking-[-0.035em] text-chalk"
      >
        Developers don&apos;t only implement designs.
      </motion.h2>

      <div className="mt-10 grid min-h-0 flex-1 grid-cols-[1fr_520px] items-center gap-20">
        <motion.div variants={riseIn}>
          <p className="font-mono text-[14px] tracking-[0.22em] text-faint uppercase">
            Design decisions you already make
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {MOMENTS.map((moment, index) => (
              <motion.li
                key={moment}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EASE, delay: 0.35 + index * 0.07 }}
                className="rounded-full border border-ink-700 bg-ink-900 px-6 py-3 text-[21px] text-mute"
              >
                {moment}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <div className="flex flex-col items-center">
          <FlowNode delay={0.4}>Developer</FlowNode>
          <Connector delay={0.6} />
          <div className="flex items-center gap-4">
            <FlowNode delay={0.7}>Code</FlowNode>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.8 }}
              className="text-[26px] text-faint"
              aria-hidden
            >
              +
            </motion.span>
            <FlowNode delay={0.9} highlight>
              UI decisions
            </FlowNode>
          </div>
          <Connector delay={1.05} />
          <FlowNode delay={1.15}>User experience</FlowNode>
        </div>
      </div>

      <Quote className="mt-6 shrink-0" size="lg">
        Even if you&apos;re not a designer, you are still making design decisions.
      </Quote>
    </SlideFrame>
  )
}
