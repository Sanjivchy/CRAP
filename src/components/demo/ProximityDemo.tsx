import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { AnnotationList, Callout } from '../ui/Annotation'
import { BeforeAfterToggle, type DemoMode } from '../ui/BeforeAfterToggle'
import { DemoButton } from '../ui/DemoButton'
import { DemoSlideLayout } from './DemoSlideLayout'
import { DemoSurface } from './DemoSurface'
import { ProximityCheckoutMock } from './mocks/ProximityCheckoutMock'

const TONE = '#a78bfa'

export function ProximityDemo() {
  const [mode, setMode] = useState<DemoMode>('bad')
  const [brackets, setBrackets] = useState(false)
  const good = mode === 'good'

  return (
    <DemoSlideLayout
      eyebrow="Live demo · Proximity"
      title="Grouping a checkout form"
      tone={TONE}
      controls={
        <>
          <DemoButton active={brackets} tone={TONE} onClick={() => setBrackets((b) => !b)}>
            Show groups
          </DemoButton>
          <BeforeAfterToggle
            layoutId="proximity-checkout-toggle"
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
              'Label, input and helper read as one unit',
              'Headings belong to what follows them',
              'Space between groups, not inside them',
              'Three sections instead of one long list',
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
                Every gap is the same size, so every element looks equally related to every other
                one. &ldquo;Payment&rdquo; appears to belong to the postcode above it.
              </motion.p>
            )}
          </AnimatePresence>
          <div className="mt-auto">
            <Callout tone={TONE}>
              Whitespace is not empty space. It is the cheapest way to say &ldquo;these things
              belong together&rdquo;.
            </Callout>
          </div>
        </>
      }
    >
      <DemoSurface chrome="acme.app/checkout">
        <ProximityCheckoutMock mode={mode} brackets={brackets} />
      </DemoSurface>
    </DemoSlideLayout>
  )
}
