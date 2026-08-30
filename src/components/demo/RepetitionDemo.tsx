import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { EASE } from '../../lib/motion'
import { Callout } from '../ui/Annotation'
import { BeforeAfterToggle, type DemoMode } from '../ui/BeforeAfterToggle'
import { DemoSlideLayout } from './DemoSlideLayout'
import { DemoSurface } from './DemoSurface'
import { TokenPanel } from './TokenPanel'
import { RepetitionSettingsMock } from './mocks/RepetitionSettingsMock'

const TOKENS = [
  { name: 'Spacing', bad: '10 · 18 · 22 · 30 · 34', good: '8 · 16 · 24 · 32' },
  { name: 'Border radius', bad: '2 · 6 · 14 · 18 · 999', good: '8px' },
  { name: 'Control height', bad: '28 · 34 · 46 · 48', good: '40px' },
  { name: 'Font sizes', bad: '12 · 13 · 17 · 21 · 26', good: '13 · 15 · 20' },
  { name: 'Primary button', bad: 'blue · green · text link', good: 'one style' },
]

export function RepetitionDemo() {
  const [mode, setMode] = useState<DemoMode>('bad')
  const good = mode === 'good'

  return (
    <DemoSlideLayout
      eyebrow="Live demo · Repetition"
      title="Settings, with and without a system"
      tone="#f5b21c"
      controls={
        <BeforeAfterToggle
          layoutId="repetition-settings-toggle"
          value={mode}
          onChange={setMode}
          badLabel="Inconsistent UI"
          goodLabel="Consistent UI"
        />
      }
      aside={
        <>
          <TokenPanel mode={mode} tokens={TOKENS} />
          <AnimatePresence mode="wait">
            <motion.p
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="text-[21px] leading-snug text-chalk"
            >
              {good
                ? 'Three sections, one vocabulary. Nothing here needs to be learned twice.'
                : 'Every section was built by a different person on a different day — and it shows.'}
            </motion.p>
          </AnimatePresence>
          <div className="mt-auto">
            <Callout tone="#f5b21c">
              Repetition is the visual foundation of a design system.
            </Callout>
          </div>
        </>
      }
    >
      <DemoSurface chrome="acme.app/settings/workspace">
        <RepetitionSettingsMock mode={mode} />
      </DemoSurface>
    </DemoSlideLayout>
  )
}
