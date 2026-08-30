import { motion } from 'motion/react'

import { MORPH } from '../../../lib/motion'
import type { DemoMode } from '../../ui/BeforeAfterToggle'

/**
 * Four project cards. In the bad version each was built by a different person,
 * so every card re-invents the radius, the padding, the icon and the button.
 */
const PROJECTS = [
  { title: 'Aurora Redesign', blurb: 'Customer dashboard rebuild', status: 'In progress', action: 'Open' },
  { title: 'Billing v2', blurb: 'Usage-based pricing migration', status: 'In review', action: 'Open' },
  { title: 'Mobile Shell', blurb: 'Native wrapper for the web app', status: 'Blocked', action: 'Open' },
  { title: 'Docs Refresh', blurb: 'New reference and guides', status: 'Shipped', action: 'Open' },
]

const CARD_BAD = [
  { borderRadius: 4, padding: 16, borderColor: '#e2e8f0' },
  { borderRadius: 18, padding: 26, borderColor: '#cbd5e1' },
  { borderRadius: 10, padding: 20, borderColor: '#e2e8f0' },
  { borderRadius: 2, padding: 14, borderColor: '#cbd5e1' },
]
const CARD_GOOD = { borderRadius: 12, padding: 20, borderColor: '#e2e8f0' }

const ICON_BAD = [
  { borderRadius: 4, width: 34, height: 34 },
  { borderRadius: 999, width: 46, height: 46 },
  { borderRadius: 8, width: 28, height: 28 },
  { borderRadius: 999, width: 40, height: 40 },
]
const ICON_GOOD = { borderRadius: 10, width: 38, height: 38 }

const TITLE_BAD = [
  { fontSize: 17, fontWeight: 700, letterSpacing: '0px', color: '#0f172a' },
  { fontSize: 13, fontWeight: 600, letterSpacing: '1.4px', color: '#475569' },
  { fontSize: 21, fontWeight: 300, letterSpacing: '0px', color: '#0f172a' },
  { fontSize: 15, fontWeight: 600, letterSpacing: '0px', color: '#334155' },
]
const TITLE_GOOD = { fontSize: 17, fontWeight: 600, letterSpacing: '-0.2px', color: '#0f172a' }

/** The middle card shouts its title until the system arrives. */
const TITLE_CASE = ['none', 'uppercase', 'none', 'none'] as const

const BLURB_BAD = [
  { fontSize: 13, color: '#94a3b8' },
  { fontSize: 15, color: '#475569' },
  { fontSize: 14, color: '#64748b' },
  { fontSize: 12, color: '#94a3b8' },
]
const BLURB_GOOD = { fontSize: 14, color: '#64748b' }

const BUTTON_BAD = [
  {
    height: 30, borderRadius: 4, fontSize: 12, fontWeight: 600,
    backgroundColor: '#2563eb', color: '#ffffff', borderColor: '#2563eb',
    paddingLeft: 12, paddingRight: 12,
  },
  {
    height: 38, borderRadius: 999, fontSize: 15, fontWeight: 500,
    backgroundColor: 'rgba(22,163,74,0)', color: '#16a34a', borderColor: '#16a34a',
    paddingLeft: 20, paddingRight: 20,
  },
  {
    height: 26, borderRadius: 0, fontSize: 14, fontWeight: 500,
    backgroundColor: 'rgba(37,99,235,0)', color: '#2563eb', borderColor: 'rgba(37,99,235,0)',
    paddingLeft: 2, paddingRight: 2,
  },
  {
    height: 34, borderRadius: 2, fontSize: 13, fontWeight: 500,
    backgroundColor: '#e2e8f0', color: '#334155', borderColor: '#cbd5e1',
    paddingLeft: 14, paddingRight: 14,
  },
]
const BUTTON_GOOD = {
  height: 34, borderRadius: 8, fontSize: 14, fontWeight: 600,
  backgroundColor: '#0f172a', color: '#ffffff', borderColor: '#0f172a',
  paddingLeft: 16, paddingRight: 16,
}

const PILL_BAD = [
  { borderRadius: 4, fontSize: 11, paddingLeft: 6, paddingRight: 6, height: 20 },
  { borderRadius: 999, fontSize: 13, paddingLeft: 12, paddingRight: 12, height: 26 },
  { borderRadius: 2, fontSize: 12, paddingLeft: 8, paddingRight: 8, height: 22 },
  { borderRadius: 999, fontSize: 10, paddingLeft: 8, paddingRight: 8, height: 18 },
]
const PILL_GOOD = { borderRadius: 999, fontSize: 12, paddingLeft: 10, paddingRight: 10, height: 22 }

export function RepetitionCardsMock({ mode }: { mode: DemoMode }) {
  const good = mode === 'good'

  return (
    <div className="flex h-full items-center bg-slate-50 px-8">
      <div className="grid w-full grid-cols-2 gap-5">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.title}
            initial={false}
            animate={good ? CARD_GOOD : CARD_BAD[index]}
            transition={MORPH}
            style={{ ...CARD_BAD[index], borderWidth: 1, borderStyle: 'solid' }}
            className="flex gap-4 bg-white"
          >
            <motion.span
              initial={false}
              animate={good ? ICON_GOOD : ICON_BAD[index]}
              transition={MORPH}
              style={ICON_BAD[index]}
              className="mt-0.5 shrink-0 bg-slate-200"
              aria-hidden
            />

            <div className="min-w-0 flex-1">
              <motion.p
                initial={false}
                animate={good ? TITLE_GOOD : TITLE_BAD[index]}
                transition={MORPH}
                style={{
                  ...TITLE_BAD[index],
                  textTransform: good ? 'none' : TITLE_CASE[index],
                }}
                className="truncate"
              >
                {project.title}
              </motion.p>
              <motion.p
                initial={false}
                animate={good ? BLURB_GOOD : BLURB_BAD[index]}
                transition={MORPH}
                style={BLURB_BAD[index]}
                className="mt-1 truncate"
              >
                {project.blurb}
              </motion.p>

              <div className="mt-4 flex items-center justify-between gap-3">
                <motion.span
                  initial={false}
                  animate={good ? PILL_GOOD : PILL_BAD[index]}
                  transition={MORPH}
                  style={PILL_BAD[index]}
                  className="inline-flex shrink-0 items-center bg-slate-100 font-medium text-slate-600"
                >
                  {project.status}
                </motion.span>

                <motion.button
                  type="button"
                  initial={false}
                  animate={good ? BUTTON_GOOD : BUTTON_BAD[index]}
                  transition={MORPH}
                  style={{ ...BUTTON_BAD[index], borderWidth: 1, borderStyle: 'solid' }}
                  className="shrink-0 cursor-pointer whitespace-nowrap"
                >
                  {project.action}
                </motion.button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
