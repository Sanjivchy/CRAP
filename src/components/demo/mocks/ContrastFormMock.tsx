import { motion } from 'motion/react'

import { MORPH } from '../../../lib/motion'
import type { DemoMode } from '../../ui/BeforeAfterToggle'

/**
 * Only the properties contrast actually governs change between the two modes.
 * Inputs stay identical on purpose, so the audience sees one variable move.
 */
const HEADING = {
  bad: { fontSize: 18, fontWeight: 600, color: '#334155', letterSpacing: '0px' },
  good: { fontSize: 32, fontWeight: 700, color: '#0f172a', letterSpacing: '-0.9px' },
}

const DESCRIPTION = {
  bad: { fontSize: 18, fontWeight: 500, color: '#334155', marginTop: 6 },
  good: { fontSize: 16, fontWeight: 400, color: '#64748b', marginTop: 12 },
}

const LABEL = {
  bad: { fontSize: 16, fontWeight: 600, color: '#334155' },
  good: { fontSize: 13, fontWeight: 600, color: '#64748b' },
}

const NEUTRAL_BUTTON = {
  backgroundColor: '#e2e8f0',
  color: '#334155',
  borderColor: '#cbd5e1',
  boxShadow: '0px 0px 0px 0px rgba(15,23,42,0)',
  fontWeight: 500,
  fontSize: 16,
  paddingLeft: 22,
  paddingRight: 22,
}

/** bad -> good flex order. Only Delete and the primary swap ends. */
const ORDER: Record<string, Record<DemoMode, number>> = {
  primary: { bad: 1, good: 3 },
  cancel: { bad: 2, good: 2 },
  destructive: { bad: 3, good: 0 },
}

const BUTTONS = {
  primary: {
    bad: NEUTRAL_BUTTON,
    good: {
      backgroundColor: '#0f172a',
      color: '#ffffff',
      borderColor: '#0f172a',
      boxShadow: '0px 10px 22px -8px rgba(15,23,42,0.7)',
      fontWeight: 600,
      fontSize: 16,
      paddingLeft: 30,
      paddingRight: 30,
    },
  },
  cancel: {
    bad: NEUTRAL_BUTTON,
    good: {
      backgroundColor: 'rgba(226,232,240,0)',
      color: '#475569',
      borderColor: 'rgba(203,213,225,0)',
      boxShadow: '0px 0px 0px 0px rgba(15,23,42,0)',
      fontWeight: 500,
      fontSize: 16,
      paddingLeft: 18,
      paddingRight: 18,
    },
  },
  destructive: {
    bad: NEUTRAL_BUTTON,
    good: {
      backgroundColor: 'rgba(226,232,240,0)',
      color: '#dc2626',
      borderColor: 'rgba(203,213,225,0)',
      boxShadow: '0px 0px 0px 0px rgba(15,23,42,0)',
      fontWeight: 500,
      fontSize: 15,
      paddingLeft: 4,
      paddingRight: 4,
    },
  },
}

function Field({ mode, label, children }: { mode: DemoMode; label: string; children: React.ReactNode }) {
  return (
    <div>
      <motion.div
        animate={LABEL[mode]}
        transition={MORPH}
        initial={false}
        className="mb-2 block"
        style={LABEL.bad}
      >
        {label}
      </motion.div>
      {children}
    </div>
  )
}

const inputClass =
  'h-11 w-full rounded-lg border border-slate-300 px-3.5 text-[15px] text-slate-800 outline-none focus:border-slate-500'

function MorphButton({
  mode,
  variant,
  label,
}: {
  mode: DemoMode
  variant: keyof typeof BUTTONS
  label: string
}) {
  return (
    <motion.button
      type="button"
      layout
      initial={false}
      animate={BUTTONS[variant][mode]}
      transition={MORPH}
      style={{
        ...BUTTONS[variant].bad,
        order: ORDER[variant][mode],
        borderWidth: 1,
        borderStyle: 'solid',
        borderRadius: 8,
      }}
      className="h-11 shrink-0 cursor-pointer whitespace-nowrap"
    >
      <motion.span key={label} initial={{ opacity: 0.25 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        {label}
      </motion.span>
    </motion.button>
  )
}

export function ContrastFormMock({ mode }: { mode: DemoMode }) {
  const good = mode === 'good'

  return (
    <div className="flex h-full flex-col p-10">
      <motion.h3 animate={HEADING[mode]} transition={MORPH} initial={false} style={HEADING.bad}>
        Create Project
      </motion.h3>
      <motion.p
        animate={DESCRIPTION[mode]}
        transition={MORPH}
        initial={false}
        style={DESCRIPTION.bad}
        className="max-w-[52ch]"
      >
        Set up a shared workspace for your team. You can change any of these details later.
      </motion.p>

      <div className="mt-9 grid grid-cols-2 gap-x-8 gap-y-6">
        <Field mode={mode} label="Project name">
          <input className={inputClass} defaultValue="Aurora Redesign" />
        </Field>
        <Field mode={mode} label="Project key">
          <input className={inputClass} defaultValue="AUR" />
        </Field>
        <div className="col-span-2">
          <Field mode={mode} label="Description">
            <input className={inputClass} defaultValue="Rebuild of the customer dashboard" />
          </Field>
        </div>
      </div>

      <div className="mt-auto flex items-center gap-3 border-t border-slate-200 pt-7">
        <div className="flex-1" style={{ order: good ? 1 : 0 }} aria-hidden />
        <MorphButton mode={mode} variant="destructive" label="Delete" />
        <MorphButton mode={mode} variant="cancel" label="Cancel" />
        <MorphButton mode={mode} variant="primary" label={good ? 'Create Project' : 'Save'} />
      </div>
    </div>
  )
}
