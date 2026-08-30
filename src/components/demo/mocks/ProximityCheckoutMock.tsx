import { AnimatePresence, motion } from 'motion/react'

import { EASE, MORPH } from '../../../lib/motion'
import type { DemoMode } from '../../ui/BeforeAfterToggle'

const TONE = '#a78bfa'

/**
 * Bad spacing is not "random" spacing — it is *uniform* spacing, plus a heading
 * that sits closer to the group above it than to the fields it introduces.
 */
const SPACE = {
  bad: { group: 8, heading: 16, label: 16, helper: 16, field: 16, pad: 0 },
  good: { group: 18, heading: 12, label: 6, helper: 6, field: 14, pad: 12 },
}

interface FieldSpec {
  label: string
  value: string
  helper?: string
}

const GROUPS: Array<{ title: string; fields: FieldSpec[] }> = [
  {
    title: 'Contact',
    fields: [
      { label: 'Email address', value: 'mara@aurora.dev', helper: 'Your receipt is sent here.' },
    ],
  },
  {
    title: 'Shipping address',
    fields: [
      { label: 'Full name', value: 'Mara Ellison' },
      { label: 'Postcode', value: 'EC1A 4NP' },
    ],
  },
  {
    title: 'Payment',
    fields: [{ label: 'Card number', value: '4242 4242 4242 4242' }],
  },
]

function Gap({ mode, token }: { mode: DemoMode; token: keyof typeof SPACE.bad }) {
  return (
    <motion.div
      initial={false}
      animate={{ height: SPACE[mode][token] }}
      transition={MORPH}
      style={{ height: SPACE.bad[token] }}
      aria-hidden
    />
  )
}

export function ProximityCheckoutMock({ mode, brackets }: { mode: DemoMode; brackets: boolean }) {
  const good = mode === 'good'

  return (
  <div className="h-full bg-white px-8 py-5">
    {GROUPS.map((group, groupIndex) => (
      <div key={group.title}>
        {groupIndex > 0 && <Gap mode={mode} token="group" />}

        <motion.div
          initial={false}
          animate={{
            padding: SPACE[mode].pad,
            backgroundColor: good ? '#f8fafc' : 'rgba(248,250,252,0)',
            borderColor: brackets ? TONE : good ? '#e9edf4' : 'rgba(233,237,244,0)',
            borderRadius: 10,
          }}
          transition={MORPH}
          style={{ borderWidth: 1, borderStyle: brackets ? 'dashed' : 'solid', padding: 0 }}
          className="relative"
        >
          <AnimatePresence>
            {brackets && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="absolute -top-2.5 right-3 rounded px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-white uppercase"
                style={{ backgroundColor: TONE }}
              >
                One group
              </motion.span>
            )}
          </AnimatePresence>

          <p className="text-[19px] leading-tight font-semibold tracking-[-0.01em] text-slate-900">
            {group.title}
          </p>
          <Gap mode={mode} token="heading" />

          {group.fields.map((field, fieldIndex) => (
            <div key={field.label}>
              {fieldIndex > 0 && <Gap mode={mode} token="field" />}
              <p className="text-[13px] leading-tight font-medium text-slate-500">{field.label}</p>
              <Gap mode={mode} token="label" />
              <input
                className="h-[38px] w-full rounded-lg border border-slate-300 px-3 text-[15px] text-slate-800 outline-none focus:border-slate-500"
                defaultValue={field.value}
              />
              {field.helper && (
                <>
                  <Gap mode={mode} token="helper" />
                  <p className="text-[13px] leading-tight text-slate-400">{field.helper}</p>
                </>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    ))}
  </div>
  )
}
