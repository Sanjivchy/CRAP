import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { EASE } from '../../lib/motion'
import { Callout } from '../ui/Annotation'
import { BeforeAfterToggle, type DemoMode } from '../ui/BeforeAfterToggle'
import { DemoSlideLayout } from './DemoSlideLayout'
import { DemoSurface } from './DemoSurface'
import { TokenPanel } from './TokenPanel'
import { RepetitionCardsMock } from './mocks/RepetitionCardsMock'

const TOKENS = [
  { name: 'Card padding', bad: '14 · 16 · 20 · 26', good: '20px' },
  { name: 'Border radius', bad: '2 · 4 · 10 · 18', good: '12px' },
  { name: 'Icon size', bad: '28 · 34 · 40 · 46', good: '38px' },
  { name: 'Title size', bad: '13 · 15 · 17 · 21', good: '17px' },
  { name: 'Card action', bad: 'blue · green · link · grey', good: 'one style' },
]

/** Repetition again, this time across four instances of what should be one component. */
export function RepetitionCardsDemo() {
  const [mode, setMode] = useState<DemoMode>('bad')
  const good = mode === 'good'

  return (
    <DemoSlideLayout
      eyebrow="Live demo 2 · Repetition"
      title="Four cards, four inventions"
      tone="#f5b21c"
      controls={
        <BeforeAfterToggle
          layoutId="repetition-cards-toggle"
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
                ? 'One card component, four instances. The list reads as a list instead of four experiments.'
                : 'One list, four different cards. Nobody decided this — it is four reasonable Tuesdays stacked on top of each other.'}
            </motion.p>
          </AnimatePresence>
          <div className="mt-auto">
            <Callout tone="#f5b21c">
              Four cards in a row is where inconsistency is loudest, because the audience can compare
              them without moving their eyes.
            </Callout>
          </div>
        </>
      }
    >
      <DemoSurface chrome="acme.app/projects">
        <RepetitionCardsMock mode={mode} />
      </DemoSurface>
    </DemoSlideLayout>
  )
}
