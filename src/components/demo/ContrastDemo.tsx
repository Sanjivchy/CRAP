import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { AnnotationList, Callout } from '../ui/Annotation'
import { BeforeAfterToggle, type DemoMode } from '../ui/BeforeAfterToggle'
import { DemoButton } from '../ui/DemoButton'
import { DemoSlideLayout } from './DemoSlideLayout'
import { DemoSurface } from './DemoSurface'
import { ContrastFormMock } from './mocks/ContrastFormMock'

export function ContrastDemo() {
  const [mode, setMode] = useState<DemoMode>('bad')
  const [squint, setSquint] = useState(false)
  const good = mode === 'good'

  return (
    <DemoSlideLayout
      eyebrow="Live demo · Contrast"
      title="One form, two hierarchies"
      controls={
        <>
          <DemoButton active={squint} onClick={() => setSquint((s) => !s)}>
            Squint test
          </DemoButton>
          <BeforeAfterToggle
            layoutId="contrast-form-toggle"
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
              'One obvious primary action',
              'Heading, body and labels sit at different levels',
              'Cancel steps back instead of competing',
              'Destructive action is separated, not hidden',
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
                  Three buttons. Identical weight. Which one is the safe one?
                </p>
                <Callout>
                  Title, description and every action carry the same visual weight — so the eye has
                  nowhere to land.
                </Callout>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-auto">
            <Callout tone={squint ? 'var(--color-good)' : 'var(--color-faint)'}>
              <span className="font-mono text-[15px] tracking-wide text-faint uppercase">
                Squint test
              </span>
              <br />
              Blur the screen. Whatever survives is your hierarchy.
            </Callout>
          </div>
        </>
      }
    >
      <DemoSurface
        chrome="acme.app/projects/new"
        contentStyle={{ filter: squint ? 'blur(4px)' : 'none', transition: 'filter 320ms ease' }}
      >
        <ContrastFormMock mode={mode} />
      </DemoSurface>
    </DemoSlideLayout>
  )
}
