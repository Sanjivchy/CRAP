import { AnimatePresence, motion } from 'motion/react'

import { EASE } from '../../lib/motion'
import type { DemoMode } from '../ui/BeforeAfterToggle'

export interface Token {
  name: string
  bad: string
  good: string
}

/**
 * The inventory of accidental values on the screen beside it. Shared by both
 * repetition demos, because "count your values" is the same move either way.
 */
export function TokenPanel({ mode, tokens }: { mode: DemoMode; tokens: Token[] }) {
  const good = mode === 'good'

  return (
    <div className="rounded-xl border border-ink-800 bg-ink-900 p-6">
      <p className="font-mono text-[13px] tracking-[0.22em] text-faint uppercase">Design tokens</p>
      <dl className="mt-5 space-y-4">
        {tokens.map((token) => (
          <div key={token.name} className="flex items-baseline justify-between gap-4">
            <dt className="shrink-0 text-[17px] text-mute">{token.name}</dt>
            <dd className="min-w-0 text-right">
              <AnimatePresence mode="wait">
                <motion.span
                  key={mode}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="block font-mono text-[15px]"
                  style={{ color: good ? 'var(--color-good)' : 'var(--color-bad)' }}
                >
                  {good ? token.good : token.bad}
                </motion.span>
              </AnimatePresence>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
