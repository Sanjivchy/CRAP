import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { AnnotationList, Callout } from '../ui/Annotation'
import { BeforeAfterToggle, type DemoMode } from '../ui/BeforeAfterToggle'
import { DemoButton } from '../ui/DemoButton'
import { DemoSlideLayout } from './DemoSlideLayout'
import { DemoSurface } from './DemoSurface'
import { AlignmentCardsMock } from './mocks/AlignmentCardsMock'

const GUIDE = '#38bdf8'

/**
 * Alignment again, on the axis the form demo cannot show: cards align vertically
 * to each other, and a call to action that moves with the copy is the giveaway.
 */
export function AlignmentCardsDemo() {
  const [mode, setMode] = useState<DemoMode>('bad')
  const [grid, setGrid] = useState(false)
  const good = mode === 'good'

  return (
    <DemoSlideLayout
      eyebrow="Live demo 2 · Alignment"
      title="Three cards, three baselines"
      tone={GUIDE}
      controls={
        <>
          <DemoButton active={grid} tone={GUIDE} onClick={() => setGrid((g) => !g)}>
            {grid ? 'Hide' : 'Show'} alignment grid
          </DemoButton>
          <BeforeAfterToggle
            layoutId="alignment-cards-toggle"
            value={mode}
            onChange={setMode}
            badLabel="Misaligned"
            goodLabel="Aligned"
          />
        </>
      }
      aside={
        <>
          <AnnotationList
            show={good}
            items={[
              'Equal heights, so every card ends together',
              'Every action on one horizontal line',
              'One left edge inside every card',
              'Longer copy no longer moves the button',
            ]}
            tone={GUIDE}
          />
          <AnimatePresence>
            {!good && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[21px] leading-snug text-chalk"
              >
                The cards start at the same height, so nobody checks the bottom. But the buttons land
                wherever the text stops — and that is the part people actually click.
              </motion.p>
            )}
          </AnimatePresence>
          <div className="mt-auto">
            <Callout tone={GUIDE}>
              This is the most common alignment bug in real products: a card grid where the call to
              action moves with the copy length.
            </Callout>
          </div>
        </>
      }
    >
      <DemoSurface chrome="acme.app/pricing">
        <AlignmentCardsMock mode={mode} grid={grid} />
      </DemoSurface>
    </DemoSlideLayout>
  )
}
