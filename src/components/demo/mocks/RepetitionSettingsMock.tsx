import { motion } from 'motion/react'

import { MORPH } from '../../../lib/motion'
import type { DemoMode } from '../../ui/BeforeAfterToggle'

/** Three cards, each drifting off in its own direction until the tokens land. */
const CARD = {
  bad: [
    { borderRadius: 6, padding: 18, marginTop: 0, borderColor: '#e2e8f0' },
    { borderRadius: 18, padding: 30, marginTop: 10, borderColor: '#cbd5e1' },
    { borderRadius: 10, padding: 22, marginTop: 34, borderColor: '#e2e8f0' },
  ],
  good: [
    { borderRadius: 8, padding: 24, marginTop: 0, borderColor: '#e2e8f0' },
    { borderRadius: 8, padding: 24, marginTop: 16, borderColor: '#e2e8f0' },
    { borderRadius: 8, padding: 24, marginTop: 16, borderColor: '#e2e8f0' },
  ],
}

const TITLE = {
  bad: [
    { fontSize: 21, fontWeight: 700, letterSpacing: '0px', color: '#0f172a' },
    { fontSize: 14, fontWeight: 600, letterSpacing: '1.6px', color: '#64748b' },
    { fontSize: 26, fontWeight: 300, letterSpacing: '0px', color: '#0f172a' },
  ],
  good: [
    { fontSize: 20, fontWeight: 600, letterSpacing: '-0.2px', color: '#0f172a' },
    { fontSize: 20, fontWeight: 600, letterSpacing: '-0.2px', color: '#0f172a' },
    { fontSize: 20, fontWeight: 600, letterSpacing: '-0.2px', color: '#0f172a' },
  ],
}

/** Only the second card shouts its heading, and only while the UI is inconsistent. */
const SHOUTS = {
  bad: [false, true, false],
  good: [false, false, false],
}

const LABEL_SHOUTS = { bad: [true, false], good: [false, false] }

const INPUT = {
  bad: [
    { height: 34, borderRadius: 2, fontSize: 13 },
    { height: 48, borderRadius: 14, fontSize: 17 },
  ],
  good: [
    { height: 40, borderRadius: 8, fontSize: 15 },
    { height: 40, borderRadius: 8, fontSize: 15 },
  ],
}

const BUTTON = {
  bad: [
    {
      height: 34,
      borderRadius: 4,
      fontSize: 13,
      fontWeight: 600,
      backgroundColor: '#2563eb',
      color: '#ffffff',
      borderColor: '#2563eb',
      paddingLeft: 14,
      paddingRight: 14,
    },
    {
      height: 48,
      borderRadius: 999,
      fontSize: 17,
      fontWeight: 500,
      backgroundColor: 'rgba(22,163,74,0)',
      color: '#16a34a',
      borderColor: '#16a34a',
      paddingLeft: 28,
      paddingRight: 28,
    },
    {
      height: 28,
      borderRadius: 0,
      fontSize: 15,
      fontWeight: 500,
      backgroundColor: 'rgba(220,38,38,0)',
      color: '#dc2626',
      borderColor: 'rgba(220,38,38,0)',
      paddingLeft: 2,
      paddingRight: 2,
    },
  ],
  good: [
    {
      height: 40,
      borderRadius: 8,
      fontSize: 15,
      fontWeight: 600,
      backgroundColor: '#0f172a',
      color: '#ffffff',
      borderColor: '#0f172a',
      paddingLeft: 20,
      paddingRight: 20,
    },
    {
      height: 40,
      borderRadius: 8,
      fontSize: 15,
      fontWeight: 600,
      backgroundColor: '#0f172a',
      color: '#ffffff',
      borderColor: '#0f172a',
      paddingLeft: 20,
      paddingRight: 20,
    },
    {
      height: 40,
      borderRadius: 8,
      fontSize: 15,
      fontWeight: 600,
      backgroundColor: 'rgba(220,38,38,0)',
      color: '#dc2626',
      borderColor: '#fecaca',
      paddingLeft: 20,
      paddingRight: 20,
    },
  ],
}

const LABEL = {
  bad: [
    { fontSize: 12, color: '#94a3b8', letterSpacing: '1.2px' },
    { fontSize: 16, color: '#0f172a', letterSpacing: '0px' },
  ],
  good: [
    { fontSize: 13, color: '#64748b', letterSpacing: '0px' },
    { fontSize: 13, color: '#64748b', letterSpacing: '0px' },
  ],
}

function SettingCard({
  index,
  mode,
  title,
  children,
}: {
  index: number
  mode: DemoMode
  title: string
  children: React.ReactNode
}) {
  return (
    <motion.section
      initial={false}
      animate={CARD[mode][index]}
      transition={MORPH}
      style={{ ...CARD.bad[index], borderWidth: 1, borderStyle: 'solid' }}
      className="bg-white"
    >
      <motion.h4
        initial={false}
        animate={TITLE[mode][index]}
        transition={MORPH}
        style={{
          ...TITLE.bad[index],
          // Discrete, so it flips rather than tweens — that is the point of the shout.
          textTransform: SHOUTS[mode][index] ? 'uppercase' : 'none',
        }}
        className="mb-4"
      >
        {title}
      </motion.h4>
      {children}
    </motion.section>
  )
}

function Label({ index, mode, children }: { index: number; mode: DemoMode; children: React.ReactNode }) {
  return (
    <motion.div
      initial={false}
      animate={LABEL[mode][index]}
      transition={MORPH}
      style={{
        ...LABEL.bad[index],
        textTransform: LABEL_SHOUTS[mode][index] ? 'uppercase' : 'none',
      }}
      className="mb-2 font-medium"
    >
      {children}
    </motion.div>
  )
}

function Input({ index, mode, value }: { index: number; mode: DemoMode; value: string }) {
  return (
    <motion.input
      initial={false}
      animate={INPUT[mode][index]}
      transition={MORPH}
      style={{ ...INPUT.bad[index], borderWidth: 1, borderStyle: 'solid', borderColor: '#cbd5e1' }}
      className="w-full px-3 text-slate-800 outline-none focus:border-slate-500"
      defaultValue={value}
    />
  )
}

function Button({ index, mode, children }: { index: number; mode: DemoMode; children: React.ReactNode }) {
  return (
    <motion.button
      type="button"
      initial={false}
      animate={BUTTON[mode][index]}
      transition={MORPH}
      style={{ ...BUTTON.bad[index], borderWidth: 1, borderStyle: 'solid' }}
      className="cursor-pointer whitespace-nowrap"
    >
      {children}
    </motion.button>
  )
}

export function RepetitionSettingsMock({ mode }: { mode: DemoMode }) {
  return (
  <div className="h-full overflow-hidden bg-slate-50 p-8">
    <SettingCard index={0} mode={mode} title="Profile">
      <Label index={0} mode={mode}>
        Display name
      </Label>
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <Input index={0} mode={mode} value="Aurora Team" />
        </div>
        <Button index={0} mode={mode}>
          Save changes
        </Button>
      </div>
    </SettingCard>

    <SettingCard index={1} mode={mode} title="Notifications">
      <Label index={1} mode={mode}>
        Notification email
      </Label>
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <Input index={1} mode={mode} value="team@aurora.dev" />
        </div>
        <Button index={1} mode={mode}>
          Update
        </Button>
      </div>
    </SettingCard>

    <SettingCard index={2} mode={mode} title="Danger zone">
      <div className="flex items-center justify-between gap-6">
        <p className="text-[15px] text-slate-500">
          Deleting a workspace removes every project inside it.
        </p>
        <Button index={2} mode={mode}>
          Remove workspace
        </Button>
      </div>
    </SettingCard>
    </div>
  )
}
