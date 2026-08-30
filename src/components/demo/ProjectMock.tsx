import { AnimatePresence, motion } from 'motion/react'

import { LENS_COLOR } from '../../data/principles'
import { EASE, MORPH } from '../../lib/motion'
import type { Principle } from '../../types/presentation'
import { DemoSurface } from './DemoSurface'

export interface ProjectMockProps {
  /** Principles already repaired. Empty set = the original mess. */
  fixed: Set<Principle>
  /** Highlights every element that still breaks this principle. */
  lens?: Principle | null
}

/** Dashed marker that points at an offending element without moving it. */
function Mark({
  on,
  principle,
  label,
  className,
  children,
}: {
  on: boolean
  principle: Principle
  label?: string
  className?: string
  children: React.ReactNode
}) {
  const tone = LENS_COLOR[principle]

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        outline: `2px dashed ${on ? tone : 'transparent'}`,
        outlineOffset: 4,
        borderRadius: 6,
        transition: 'outline-color 240ms ease',
      }}
    >
      <AnimatePresence>
        {on && label && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="absolute -top-2.5 right-0 z-20 translate-x-2 rounded px-1.5 py-[3px] font-mono text-[9px] tracking-[0.1em] whitespace-nowrap text-white uppercase"
            style={{ backgroundColor: tone }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
      {children}
    </div>
  )
}

const FIELDS = [
  { label: 'Project name', value: 'Aurora Redesign' },
  { label: 'Project owner', value: 'Mara Ellison' },
  { label: 'Visibility', value: 'Private — invited members only' },
]

/** Only the middle label shouts, and only until repetition is fixed. */
const BAD_LABEL_CASE = ['none', 'uppercase', 'none'] as const

const BAD_INPUT = [
  { height: 34, borderRadius: 2, fontSize: 13 },
  { height: 46, borderRadius: 14, fontSize: 17 },
  { height: 38, borderRadius: 999, fontSize: 15 },
]

const GOOD_INPUT = { height: 40, borderRadius: 8, fontSize: 15 }

const BAD_LABEL = [
  { fontSize: 16, fontWeight: 500, color: '#334155', letterSpacing: '0px' },
  { fontSize: 11, fontWeight: 700, color: '#94a3b8', letterSpacing: '1.4px' },
  { fontSize: 14, fontWeight: 400, color: '#334155', letterSpacing: '0px' },
]

const GOOD_LABEL = { fontSize: 13, fontWeight: 600, color: '#64748b', letterSpacing: '0px' }

const BAD_X = [18, 0, 30]
const BAD_WIDTH = ['78%', '93%', '66%']

const NEUTRAL_ACTION = {
  backgroundColor: '#e2e8f0',
  color: '#334155',
  borderColor: '#cbd5e1',
  fontWeight: 500,
  fontSize: 15,
  boxShadow: '0px 0px 0px 0px rgba(15,23,42,0)',
}

/**
 * One deliberately broken "Create New Project" screen, shared by the spot-the-problem
 * slide and the step-by-step repair slide. Each principle owns a distinct set of
 * defects so the four fixes compose without fighting each other.
 */
export function ProjectMock({ fixed, lens = null }: ProjectMockProps) {
  const c = fixed.has('contrast')
  const r = fixed.has('repetition')
  const a = fixed.has('alignment')
  const p = fixed.has('proximity')

  /** A lens only marks defects that are still present. */
  const marks = (principle: Principle) => lens === principle && !fixed.has(principle)

  const labelGap = p ? 6 : 22
  const fieldGap = p ? 16 : 20

  return (
    <DemoSurface chrome="acme.app/projects/new">
      <div className="h-full bg-white px-7 py-5">
        {/* Header ------------------------------------------------------- */}
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0 flex-1">
            <Mark on={marks('contrast')} principle="contrast" label="no hierarchy">
              <motion.h3
                initial={false}
                animate={{
                  fontSize: c ? 28 : 17,
                  fontWeight: c ? 700 : 600,
                  color: c ? '#0f172a' : '#475569',
                  letterSpacing: c ? '-0.8px' : '0px',
                  x: a ? 0 : 16,
                }}
                transition={MORPH}
              >
                Create New Project
              </motion.h3>
            </Mark>
            <motion.div
              initial={false}
              animate={{ height: p ? 8 : 24 }}
              transition={MORPH}
              aria-hidden
            />
            <Mark on={marks('alignment')} principle="alignment">
              <Mark on={marks('contrast')} principle="contrast" label="unreadable">
                <motion.p
                initial={false}
                animate={{
                  color: c ? '#64748b' : '#cbd5e1',
                  fontSize: c ? 15 : 17,
                  x: a ? 0 : 34,
                }}
                transition={MORPH}
              >
                  Projects hold your boards, docs and releases.
                </motion.p>
              </Mark>
            </Mark>
          </div>

          <Mark on={marks('repetition')} principle="repetition" label="two systems">
            <div className="flex shrink-0 items-center gap-2">
              <motion.button
                type="button"
                initial={false}
                animate={
                  r
                    ? { height: 32, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0)', color: '#475569', borderColor: '#cbd5e1', fontSize: 13 }
                    : { height: 26, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0)', color: '#16a34a', borderColor: '#16a34a', fontSize: 12 }
                }
                transition={MORPH}
                style={{ borderWidth: 1, borderStyle: 'solid', paddingInline: 12 }}
                className="cursor-pointer whitespace-nowrap"
              >
                Use template
              </motion.button>
              <motion.button
                type="button"
                initial={false}
                animate={
                  r
                    ? { height: 32, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0)', color: '#475569', borderColor: '#cbd5e1', fontSize: 13 }
                    : { height: 34, borderRadius: 3, backgroundColor: '#2563eb', color: '#ffffff', borderColor: '#2563eb', fontSize: 14 }
                }
                transition={MORPH}
                style={{ borderWidth: 1, borderStyle: 'solid', paddingInline: 12 }}
                className="cursor-pointer whitespace-nowrap"
              >
                Import
              </motion.button>
            </div>
          </Mark>
        </div>

        {/* Fields ------------------------------------------------------- */}
        {FIELDS.map((field, index) => (
          <div key={field.label}>
            <motion.div
              initial={false}
              animate={{ height: index === 0 ? (p ? 20 : 22) : fieldGap }}
              transition={MORPH}
              aria-hidden
            />
            <Mark
              on={marks('alignment')}
              principle="alignment"
              label={index === 0 ? 'off the grid' : undefined}
            >
              <motion.div
                initial={false}
                animate={{ x: a ? 0 : BAD_X[index], width: a ? '100%' : BAD_WIDTH[index] }}
                transition={MORPH}
              >
                <Mark
                  on={marks('proximity')}
                  principle="proximity"
                  label={index === 0 ? 'orphaned label' : undefined}
                >
                  <motion.p
                    initial={false}
                    animate={r ? GOOD_LABEL : BAD_LABEL[index]}
                    transition={MORPH}
                    style={{ textTransform: r ? 'none' : BAD_LABEL_CASE[index] }}
                  >
                    {field.label}
                  </motion.p>
                  <motion.div
                    initial={false}
                    animate={{ height: labelGap }}
                    transition={MORPH}
                    aria-hidden
                  />
                  <Mark on={marks('repetition')} principle="repetition">
                    <motion.input
                      initial={false}
                      animate={r ? GOOD_INPUT : BAD_INPUT[index]}
                      transition={MORPH}
                      style={{
                        borderWidth: 1,
                        borderStyle: 'solid',
                        borderColor: '#cbd5e1',
                        width: '100%',
                      }}
                      className="px-3 text-slate-800 outline-none focus:border-slate-500"
                      defaultValue={field.value}
                    />
                  </Mark>
                </Mark>
              </motion.div>
            </Mark>
          </div>
        ))}

        {/* Helper + option --------------------------------------------- */}
        <motion.div initial={false} animate={{ height: p ? 6 : 24 }} transition={MORPH} aria-hidden />
        <motion.p
          initial={false}
          animate={{ x: a ? 0 : 44, color: c ? '#94a3b8' : '#cbd5e1' }}
          transition={MORPH}
          className="text-[13px]"
        >
          Visibility can be changed at any time.
        </motion.p>

        <motion.div initial={false} animate={{ height: p ? 22 : 8 }} transition={MORPH} aria-hidden />
        <Mark on={marks('proximity')} principle="proximity" label="wrong neighbours">
          <motion.label
            initial={false}
            animate={{ x: a ? 0 : 26 }}
            transition={MORPH}
            className="flex w-fit items-center gap-2.5 text-[14px] text-slate-600"
          >
            <input type="checkbox" defaultChecked className="size-4 accent-slate-900" />
            Add sample data to this project
          </motion.label>
        </Mark>

        {/* Footer ------------------------------------------------------- */}
        <motion.div initial={false} animate={{ height: p ? 22 : 8 }} transition={MORPH} aria-hidden />
        <motion.div
          initial={false}
          animate={{ borderTopColor: p ? '#e2e8f0' : 'rgba(226,232,240,0)', paddingTop: p ? 16 : 0 }}
          transition={MORPH}
          style={{ borderTopWidth: 1, borderTopStyle: 'solid' }}
        >
          <Mark on={marks('alignment')} principle="alignment">
            <Mark on={marks('contrast')} principle="contrast" label="no primary action">
              <motion.div
              initial={false}
              animate={{ x: a ? 0 : 26 }}
              transition={MORPH}
              className="flex items-center gap-3"
              style={{ justifyContent: a ? 'flex-end' : 'flex-start' }}
            >
              <motion.button
                type="button"
                layout
                initial={false}
                animate={
                  c
                    ? { ...NEUTRAL_ACTION, backgroundColor: 'rgba(226,232,240,0)', color: '#dc2626', borderColor: 'rgba(203,213,225,0)', fontSize: 14 }
                    : NEUTRAL_ACTION
                }
                transition={MORPH}
                style={{
                  order: c ? 0 : 1,
                  marginRight: c ? 'auto' : 0,
                  height: 40,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderStyle: 'solid',
                  paddingInline: 18,
                }}
                className="cursor-pointer"
              >
                Delete draft
              </motion.button>
              <motion.button
                type="button"
                layout
                initial={false}
                animate={
                  c
                    ? { ...NEUTRAL_ACTION, backgroundColor: 'rgba(226,232,240,0)', color: '#475569', borderColor: 'rgba(203,213,225,0)' }
                    : NEUTRAL_ACTION
                }
                transition={MORPH}
                style={{ order: 2, height: 40, borderRadius: 8, borderWidth: 1, borderStyle: 'solid', paddingInline: 18 }}
                className="cursor-pointer"
              >
                Cancel
              </motion.button>
              <motion.button
                type="button"
                layout
                initial={false}
                animate={
                  c
                    ? {
                        backgroundColor: '#0f172a',
                        color: '#ffffff',
                        borderColor: '#0f172a',
                        fontWeight: 600,
                        fontSize: 15,
                        boxShadow: '0px 10px 22px -8px rgba(15,23,42,0.7)',
                      }
                    : NEUTRAL_ACTION
                }
                transition={MORPH}
                style={{ order: 3, height: 40, borderRadius: 8, borderWidth: 1, borderStyle: 'solid', paddingInline: 22 }}
                className="cursor-pointer whitespace-nowrap"
              >
                <motion.span
                  key={c ? 'create' : 'save'}
                  initial={{ opacity: 0.3 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {c ? 'Create Project' : 'Save'}
                </motion.span>
              </motion.button>
              </motion.div>
            </Mark>
          </Mark>
        </motion.div>
      </div>
    </DemoSurface>
  )
}
