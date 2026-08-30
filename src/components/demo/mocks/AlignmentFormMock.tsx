import { AnimatePresence, motion } from 'motion/react'

import { EASE, MORPH } from '../../../lib/motion'
import type { DemoMode } from '../../ui/BeforeAfterToggle'

const GUIDE = '#38bdf8'

/** Each row carries the small, believable offset a rushed layout ends up with. */
interface Offset {
  x: number
  width: string
}

function Row({
  mode,
  bad,
  className,
  children,
}: {
  mode: DemoMode
  bad: Offset
  className?: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={false}
      animate={mode === 'bad' ? { x: bad.x, width: bad.width } : { x: 0, width: '100%' }}
      transition={MORPH}
      style={{ x: bad.x, width: bad.width }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function Field({
  mode,
  label,
  labelOffset,
  inputOffset,
  value,
}: {
  mode: DemoMode
  label: string
  labelOffset: Offset
  inputOffset: Offset
  value: string
}) {
  return (
    <div className="mb-[14px]">
      <Row mode={mode} bad={labelOffset} className="mb-1.5 text-[13px] font-medium text-slate-500">
        {label}
      </Row>
      <Row mode={mode} bad={inputOffset}>
        <input
          className="h-10 w-full rounded-lg border border-slate-300 px-3 text-[15px] text-slate-800 outline-none focus:border-slate-500"
          defaultValue={value}
        />
      </Row>
    </div>
  )
}

/** Dashed rules the presenter can drop over the form mid-sentence. */
function GridOverlay({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="pointer-events-none absolute inset-y-0 left-8 right-8 z-10"
          aria-hidden
        >
          {[0, 100].map((position) => (
            <span
              key={position}
              className="absolute inset-y-0 w-0 border-l border-dashed"
              style={{ left: `${position}%`, borderColor: GUIDE }}
            />
          ))}
          <span
            className="absolute top-2 left-0 -translate-x-1/2 rounded px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-white"
            style={{ backgroundColor: GUIDE }}
          >
            L
          </span>
          <span
            className="absolute top-2 right-0 translate-x-1/2 rounded px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-white"
            style={{ backgroundColor: GUIDE }}
          >
            R
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function AlignmentFormMock({ mode, grid }: { mode: DemoMode; grid: boolean }) {
  const good = mode === 'good'

  return (
  <div className="relative h-full bg-white px-8 py-7">
    <GridOverlay show={grid} />

    <Row mode={mode} bad={{ x: 14, width: '100%' }} className="text-[24px] font-semibold tracking-[-0.02em] text-slate-900">
      Profile settings
    </Row>
    <Row mode={mode} bad={{ x: 30, width: '100%' }} className="mt-1.5 mb-7 text-[15px] text-slate-500">
      This information appears on your public profile.
    </Row>

    <Field
      mode={mode}
      label="Full name"
      labelOffset={{ x: 6, width: '100%' }}
      inputOffset={{ x: 6, width: '78%' }}
      value="Mara Ellison"
    />
    <Field
      mode={mode}
      label="Email address"
      labelOffset={{ x: 26, width: '100%' }}
      inputOffset={{ x: 0, width: '93%' }}
      value="mara@aurora.dev"
    />
    <Field
      mode={mode}
      label="Job title"
      labelOffset={{ x: 12, width: '100%' }}
      inputOffset={{ x: 14, width: '66%' }}
      value="Frontend Engineer"
    />

    <Row mode={mode} bad={{ x: 4, width: '100%' }} className="mb-1.5 text-[13px] font-medium text-slate-500">
      Short bio
    </Row>
    <Row mode={mode} bad={{ x: 10, width: '85%' }}>
      <textarea
        className="h-[68px] w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-[15px] text-slate-800 outline-none focus:border-slate-500"
        defaultValue="Building design systems and arguing about spacing scales."
      />
    </Row>
    <Row mode={mode} bad={{ x: 44, width: '100%' }} className="mt-1.5 text-[13px] text-slate-400">
      Max 160 characters.
    </Row>

    {/* justify-content is discrete, so the buttons animate the move via `layout`. */}
    <div className="mt-6 flex gap-3" style={{ justifyContent: good ? 'flex-end' : 'flex-start' }}>
      <motion.button
        layout
        transition={MORPH}
        type="button"
        style={{ marginLeft: good ? 0 : 52 }}
        className="h-10 cursor-pointer rounded-lg px-5 text-[15px] font-medium text-slate-600"
      >
        Cancel
      </motion.button>
      <motion.button
        layout
        transition={MORPH}
        type="button"
        className="h-10 cursor-pointer rounded-lg bg-slate-900 px-5 text-[15px] font-semibold text-white"
      >
        Save profile
      </motion.button>
    </div>
  </div>
  )
}
