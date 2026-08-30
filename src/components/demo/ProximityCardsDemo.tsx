import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { AnnotationList, Callout } from '../ui/Annotation'
import { BeforeAfterToggle, type DemoMode } from '../ui/BeforeAfterToggle'
import { DemoButton } from '../ui/DemoButton'
import { DemoSlideLayout } from './DemoSlideLayout'
import { DemoSurface } from './DemoSurface'
import { ProximityCardsMock } from './mocks/ProximityCardsMock'

const TONE = '#a78bfa'

/**
 * Proximity again, one level up: the failure here is between components rather
 * than inside one, which is the case the checkout form cannot make.
 */
export function ProximityCardsDemo() {
  const [mode, setMode] = useState<DemoMode>('bad')
  const [brackets, setBrackets] = useState(false)
  const good = mode === 'good'

  return (
    <DemoSlideLayout
      eyebrow="Live demo 2 · Proximity"
      title="Three cards or one grey block?"
      tone={TONE}
      controls={
        <>
          <DemoButton active={brackets} tone={TONE} onClick={() => setBrackets((b) => !b)}>
            Show groups
          </DemoButton>
          <BeforeAfterToggle
            layoutId="proximity-cards-toggle"
            value={mode}
            onChange={setMode}
            badLabel="Poor grouping"
            goodLabel="Good grouping"
          />
        </>
      }
      aside={
        <>
          <AnnotationList
            show={good}
            items={[
              'Cards read as three separate objects',
              'Name and role sit together as one label',
              'A divider separates the footer from the facts',
              'Space between cards beats space inside them',
            ]}
            tone={TONE}
          />
          <AnimatePresence>
            {!good && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[21px] leading-snug text-chalk"
              >
                The gap between the cards is smaller than the padding inside them. So the eye stops
                seeing three cards and starts seeing one wide block with lines in it.
              </motion.p>
            )}
          </AnimatePresence>
          <div className="mt-auto">
            <Callout tone={TONE}>
              Proximity applies between components, not just inside them. Your grid gap should always
              beat your card padding.
            </Callout>
          </div>
        </>
      }
    >
      <DemoSurface chrome="acme.app/team">
        <ProximityCardsMock mode={mode} brackets={brackets} />
      </DemoSurface>
    </DemoSlideLayout>
  )
}
