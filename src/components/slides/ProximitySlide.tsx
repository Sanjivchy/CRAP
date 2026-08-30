import { motion } from 'motion/react'

import { EASE } from '../../lib/motion'
import { PrincipleSlide } from './PrincipleSlide'

function Dot({ bright }: { bright?: boolean }) {
  return <span className={bright ? 'size-4 rounded-full bg-violet-400' : 'size-4 rounded-full bg-ink-600'} />
}

function ProximityVisual() {
  const groups = [0, 1, 2]

  return (
    <div className="w-full space-y-4">
      <div className="rounded-xl border border-ink-800 bg-ink-900 px-8 py-9">
        <div className="flex justify-center gap-5">
          {Array.from({ length: 12 }, (_, index) => (
            <Dot key={index} />
          ))}
        </div>
        <p className="mt-8 text-center font-mono text-[13px] tracking-[0.18em] text-faint uppercase">
          Twelve things · no relationships
        </p>
      </div>

      <div className="rounded-xl border border-violet-400/30 bg-violet-400/[0.06] px-8 py-9">
        {/* `gap` is not a unit-aware motion value, so the split is driven by margins. */}
        <div className="flex justify-center">
          {groups.map((group) => (
            <motion.div
              key={group}
              className="flex gap-5"
              initial={{ marginLeft: group === 0 ? 0 : 20 }}
              animate={{ marginLeft: group === 0 ? 0 : 56 }}
              transition={{ duration: 0.75, ease: EASE, delay: 0.65 }}
            >
              {Array.from({ length: 4 }, (_, index) => (
                <Dot key={index} bright />
              ))}
            </motion.div>
          ))}
        </div>
        <p className="mt-8 text-center font-mono text-[13px] tracking-[0.18em] text-violet-300/80 uppercase">
          Same twelve things · three groups
        </p>
      </div>
    </div>
  )
}

export function ProximitySlide() {
  return (
    <PrincipleSlide
      principle="proximity"
      index={4}
      lead="Nothing changed except the spacing — and suddenly the elements have relationships. Users read distance before they read words."
      bulletsLabel="Proximity helps you"
      bullets={[
        'Group information',
        'Improve readability',
        'Reduce cognitive load',
        'Create relationships',
      ]}
      quote="Distance communicates meaning."
      visual={<ProximityVisual />}
    />
  )
}
