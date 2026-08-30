import { motion } from 'motion/react'

import { riseIn } from '../../lib/motion'
import { Eyebrow } from '../ui/Eyebrow'
import { SlideFrame } from '../presentation/SlideFrame'

interface DemoSlideLayoutProps {
  eyebrow: string
  title: string
  tone?: string
  /** Toggle + any extra demo controls, right-aligned in the header. */
  controls: React.ReactNode
  /** The mock UI. */
  children: React.ReactNode
  /** Narrow column beside the mock: annotations, tokens, takeaways. */
  aside: React.ReactNode
}

/** Shared skeleton for all five live-demo slides. */
export function DemoSlideLayout({
  eyebrow,
  title,
  tone,
  controls,
  children,
  aside,
}: DemoSlideLayoutProps) {
  return (
    <SlideFrame density="tight">
      <header className="mb-6 flex shrink-0 items-end justify-between gap-10">
        <div className="space-y-3">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          <motion.h2
            variants={riseIn}
            className="text-[46px] leading-none font-semibold tracking-[-0.03em] text-balance text-chalk"
          >
            {title}
          </motion.h2>
        </div>
        <motion.div variants={riseIn} className="flex items-center gap-3 pb-1">
          {controls}
        </motion.div>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_400px] gap-10">
        <div className="min-h-0">{children}</div>
        <motion.aside variants={riseIn} className="flex min-h-0 flex-col gap-6 overflow-hidden">
          {aside}
        </motion.aside>
      </div>
    </SlideFrame>
  )
}
