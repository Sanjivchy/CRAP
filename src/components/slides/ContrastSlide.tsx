import { motion } from 'motion/react'

import { EASE } from '../../lib/motion'
import { PrincipleSlide } from './PrincipleSlide'

interface TechniqueProps {
  label: string
  children: React.ReactNode
  delay: number
}

function Technique({ label, children, delay }: TechniqueProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE, delay }}
      className="flex h-[126px] flex-col justify-between rounded-xl border border-ink-800 bg-ink-900 p-5"
    >
      <div className="flex flex-1 items-center">{children}</div>
      <span className="font-mono text-[13px] tracking-[0.18em] text-faint uppercase">{label}</span>
    </motion.div>
  )
}

/** Every tile demonstrates the technique it names. */
function ContrastVisual() {
  return (
    <div className="grid w-full grid-cols-3 gap-4">
      <Technique label="Color" delay={0.35}>
        <div className="flex gap-2.5">
          <span className="size-9 rounded-md bg-ink-600" />
          <span className="size-9 rounded-md bg-accent" />
        </div>
      </Technique>

      <Technique label="Size" delay={0.4}>
        <div className="flex items-end gap-3">
          <span className="text-[16px] text-mute">Aa</span>
          <span className="text-[40px] leading-none font-medium text-chalk">Aa</span>
        </div>
      </Technique>

      <Technique label="Typography" delay={0.45}>
        <div className="space-y-1">
          <p className="font-mono text-[15px] text-mute">system.log</p>
          <p className="text-[22px] font-semibold tracking-[-0.02em] text-chalk">Headline</p>
        </div>
      </Technique>

      <Technique label="Weight" delay={0.5}>
        <div className="flex items-baseline gap-3">
          <span className="text-[30px] font-light text-mute">Aa</span>
          <span className="text-[30px] font-black text-chalk">Aa</span>
        </div>
      </Technique>

      <Technique label="Spacing" delay={0.55}>
        <div className="w-full space-y-4">
          <div className="flex gap-1">
            <span className="h-1.5 w-9 rounded-full bg-ink-600" />
            <span className="h-1.5 w-9 rounded-full bg-ink-600" />
          </div>
          <div className="flex gap-6">
            <span className="h-1.5 w-9 rounded-full bg-chalk" />
            <span className="h-1.5 w-9 rounded-full bg-chalk" />
          </div>
        </div>
      </Technique>

      <Technique label="Shape" delay={0.6}>
        <div className="flex items-center gap-3">
          <span className="size-9 rounded-[3px] border border-ink-600" />
          <span className="h-9 w-16 rounded-full bg-chalk" />
        </div>
      </Technique>
    </div>
  )
}

export function ContrastSlide() {
  return (
    <PrincipleSlide
      principle="contrast"
      index={1}
      lead="Contrast is how an interface answers the questions a user asks in the first second: what matters here, what can I click, and what should I do next?"
      bulletsLabel="Contrast tells users"
      bullets={[
        'What is important',
        'What is clickable',
        'Where to focus',
        'What action to take',
      ]}
      quote="If everything stands out, nothing stands out."
      visual={<ContrastVisual />}
    />
  )
}
