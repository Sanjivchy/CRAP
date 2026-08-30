import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { AnnotationList, Callout } from '../ui/Annotation'
import { BeforeAfterToggle, type DemoMode } from '../ui/BeforeAfterToggle'
import { DemoButton } from '../ui/DemoButton'
import { DemoSlideLayout } from './DemoSlideLayout'
import { DemoSurface } from './DemoSurface'
import { AlignmentFormMock } from './mocks/AlignmentFormMock'

const GUIDE = '#38bdf8'

export function AlignmentDemo() {
  const [mode, setMode] = useState<DemoMode>('bad')
  const [grid, setGrid] = useState(false)
  const good = mode === 'good'

  return (
    <DemoSlideLayout
      eyebrow="Live demo · Alignment"
      title="Same fields, two levels of care"
      tone={GUIDE}
      controls={
        <>
          <DemoButton active={grid} tone={GUIDE} onClick={() => setGrid((g) => !g)}>
            {grid ? 'Hide' : 'Show'} alignment grid
          </DemoButton>
          <BeforeAfterToggle
            layoutId="alignment-form-toggle"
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
              'One left edge for every element',
              'One right edge, buttons included',
              'The eye scans down a single line',
              'The layout looks decided, not dropped',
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
                Nothing here is badly broken. Every element is just a few pixels off — and the whole
                form feels careless.
              </motion.p>
            )}
          </AnimatePresence>
          <div className="mt-auto">
            <Callout tone={GUIDE}>
              Turn the grid on before you flip the toggle. The misses are much louder than the
              alignment.
            </Callout>
          </div>
        </>
      }
    >
      <DemoSurface chrome="acme.app/settings/profile">
        <AlignmentFormMock mode={mode} grid={grid} />
      </DemoSurface>
    </DemoSlideLayout>
  )
}
