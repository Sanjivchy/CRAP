import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { AnnotationList, Callout } from '../ui/Annotation'
import { BeforeAfterToggle, type DemoMode } from '../ui/BeforeAfterToggle'
import { DemoButton } from '../ui/DemoButton'
import { DemoSlideLayout } from './DemoSlideLayout'
import { DemoSurface } from './DemoSurface'
import { ContrastCardsMock } from './mocks/ContrastCardsMock'

/** Contrast again, this time across a set of cards rather than inside one form. */
export function ContrastCardsDemo() {
  const [mode, setMode] = useState<DemoMode>('bad')
  const [squint, setSquint] = useState(false)
  const good = mode === 'good'

  return (
    <DemoSlideLayout
      eyebrow="Live demo 2 · Contrast"
      title="Three plans, two hierarchies"
      controls={
        <>
          <DemoButton active={squint} onClick={() => setSquint((s) => !s)}>
            Squint test
          </DemoButton>
          <BeforeAfterToggle
            layoutId="contrast-cards-toggle"
            value={mode}
            onChange={setMode}
            badLabel="Bad design"
            goodLabel="Improved"
          />
        </>
      }
      aside={
        <>
          <AnnotationList
            show={good}
            items={[
              'One plan is clearly the recommended one',
              'Price is the largest thing on the card',
              'Plan name steps back to a label',
              'Two quiet buttons, one loud one',
            ]}
          />
          <AnimatePresence>
            {!good && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <p className="text-[21px] leading-snug text-chalk">
                  Three plans, three identical buttons. Which one do they want you to pick?
                </p>
                <Callout>
                  A pricing page with no recommended plan makes the visitor do the deciding — and
                  deciding is the thing they came here to avoid.
                </Callout>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-auto">
            <Callout tone="var(--color-faint)">
              Same principle, different surface. Contrast is not a property of a form — it is how any
              set of choices is ranked.
            </Callout>
          </div>
        </>
      }
    >
      <DemoSurface
        chrome="acme.app/pricing"
        contentStyle={{ filter: squint ? 'blur(4px)' : 'none', transition: 'filter 320ms ease' }}
      >
        <ContrastCardsMock mode={mode} />
      </DemoSurface>
    </DemoSlideLayout>
  )
}
