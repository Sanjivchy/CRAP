import { motion } from 'motion/react'

import { cn } from '../../lib/cn'
import { SNAPPY } from '../../lib/motion'

export type DemoMode = 'bad' | 'good'

interface BeforeAfterToggleProps {
  value: DemoMode
  onChange: (mode: DemoMode) => void
  badLabel: string
  goodLabel: string
  /** Unique per demo so multiple toggles can share the page without fighting. */
  layoutId: string
}

/** The single most-used control of the talk: flip a mock between bad and good. */
export function BeforeAfterToggle({
  value,
  onChange,
  badLabel,
  goodLabel,
  layoutId,
}: BeforeAfterToggleProps) {
  const options: Array<{ mode: DemoMode; label: string }> = [
    { mode: 'bad', label: badLabel },
    { mode: 'good', label: goodLabel },
  ]

  return (
    <div
      role="group"
      aria-label="Toggle between the bad and improved version"
      className="inline-flex items-center gap-1 rounded-full border border-ink-700 bg-ink-850 p-1.5"
    >
      {options.map(({ mode, label }) => {
        const active = value === mode
        return (
          <button
            key={mode}
            type="button"
            onClick={() => onChange(mode)}
            aria-pressed={active}
            className={cn(
              'relative rounded-full px-7 py-3 font-mono text-[15px] tracking-[0.12em] whitespace-nowrap uppercase transition-colors duration-200',
              active ? 'text-ink-950' : 'text-mute hover:text-chalk',
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={SNAPPY}
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: mode === 'good' ? 'var(--color-good)' : 'var(--color-chalk)' }}
              />
            )}
            <span className="relative">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
