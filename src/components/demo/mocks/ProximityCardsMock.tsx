import { AnimatePresence, motion } from 'motion/react'

import { EASE, MORPH } from '../../../lib/motion'
import type { DemoMode } from '../../ui/BeforeAfterToggle'

const TONE = '#a78bfa'

const PEOPLE = [
  { name: 'Mara Ellison', role: 'Frontend Engineer', team: 'Aurora', projects: '4 projects', since: 'Joined 2021' },
  { name: 'Dev Sharma', role: 'Backend Engineer', team: 'Platform', projects: '7 projects', since: 'Joined 2019' },
  { name: 'Ines Okafor', role: 'QA Engineer', team: 'Quality', projects: '11 projects', since: 'Joined 2022' },
]

/**
 * The failure here is between components, not inside one: when the gap between
 * cards is smaller than the padding inside them, three cards read as one block.
 */
const SPACE = {
  bad: { outer: 6, padding: 26, stack: 14, footer: 14 },
  good: { outer: 34, padding: 20, stack: 4, footer: 16 },
}

export function ProximityCardsMock({ mode, brackets }: { mode: DemoMode; brackets: boolean }) {
  const good = mode === 'good'
  const space = SPACE[mode]

  return (
    <div className="flex h-full items-center bg-slate-50 px-8">
      {/* `columnGap` is not unit-aware in Motion, so the split runs on margins. */}
      <div className="flex w-full">
        {PEOPLE.map((person, index) => (
          <motion.article
            key={person.name}
            initial={false}
            animate={{
              padding: space.padding,
              marginLeft: index === 0 ? 0 : space.outer,
              borderColor: brackets ? TONE : good ? '#e2e8f0' : '#eef2f7',
            }}
            transition={MORPH}
            style={{
              padding: SPACE.bad.padding,
              marginLeft: index === 0 ? 0 : SPACE.bad.outer,
              borderWidth: 1,
              borderStyle: brackets ? 'dashed' : 'solid',
              borderRadius: 12,
            }}
            className="relative flex-1 bg-white"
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
                  One card
                </motion.span>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-3">
              <span className="size-10 shrink-0 rounded-full bg-slate-200" aria-hidden />
              <div className="min-w-0">
                <p className="truncate text-[16px] font-semibold text-slate-900">{person.name}</p>
                {/* Name and role are one thought — this gap closes in the good version. */}
                <motion.div
                  initial={false}
                  animate={{ height: space.stack }}
                  transition={MORPH}
                  style={{ height: SPACE.bad.stack }}
                  aria-hidden
                />
                <p className="truncate text-[13px] text-slate-500">{person.role}</p>
              </div>
            </div>

            <motion.div
              initial={false}
              animate={{ height: good ? 18 : SPACE.bad.stack }}
              transition={MORPH}
              style={{ height: SPACE.bad.stack }}
              aria-hidden
            />

            <div className="flex items-center gap-2 text-[13px] text-slate-500">
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[12px] text-slate-600">
                {person.team}
              </span>
              <span>{person.projects}</span>
            </div>

            <motion.div
              initial={false}
              animate={{
                height: space.footer,
                borderTopColor: good ? '#e9edf4' : 'rgba(233,237,244,0)',
                marginTop: good ? 16 : 0,
              }}
              transition={MORPH}
              style={{ height: SPACE.bad.footer, borderTopWidth: 1, borderTopStyle: 'solid' }}
              aria-hidden
            />

            <p className="text-[12px] text-slate-400">{person.since}</p>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
