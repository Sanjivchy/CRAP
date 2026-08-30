import { motion } from 'motion/react'

import { MORPH } from '../../../lib/motion'
import type { DemoMode } from '../../ui/BeforeAfterToggle'

/**
 * Plan cards. The bad version is the honest default: three plans, three
 * identical buttons, and no answer to "which one should I pick?".
 */
const PLANS = [
  { name: 'Starter', price: '$0', per: 'forever', features: ['1 project', '2 team members', 'Community support'] },
  { name: 'Team', price: '$24', per: 'per user / month', features: ['Unlimited projects', 'Up to 50 members', 'Priority support'] },
  { name: 'Enterprise', price: '$79', per: 'per user / month', features: ['SSO and audit logs', 'Unlimited members', 'Dedicated manager'] },
]

/** Index 1 is the plan the business actually wants you to choose. */
const FEATURED = 1

const CARD = {
  bad: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    boxShadow: '0px 0px 0px 0px rgba(15,23,42,0)',
    y: 0,
  },
  good: {
    featured: {
      backgroundColor: '#ffffff',
      borderColor: '#0f172a',
      boxShadow: '0px 18px 40px -12px rgba(15,23,42,0.42)',
      y: -12,
    },
    rest: {
      backgroundColor: '#fbfcfd',
      borderColor: '#e6ebf1',
      boxShadow: '0px 0px 0px 0px rgba(15,23,42,0)',
      y: 0,
    },
  },
}

const NAME = {
  bad: { fontSize: 16, fontWeight: 500, color: '#334155', letterSpacing: '0px' },
  good: { fontSize: 13, fontWeight: 600, color: '#64748b', letterSpacing: '0.7px' },
}

const PRICE = {
  bad: { fontSize: 20, fontWeight: 500, color: '#334155', letterSpacing: '0px' },
  good: { fontSize: 44, fontWeight: 700, color: '#0f172a', letterSpacing: '-1.6px' },
}

const PER = {
  bad: { fontSize: 16, fontWeight: 500, color: '#334155' },
  good: { fontSize: 13, fontWeight: 400, color: '#94a3b8' },
}

const FEATURE = {
  bad: { fontSize: 15, color: '#334155' },
  good: { fontSize: 14, color: '#64748b' },
}

const NEUTRAL_BUTTON = {
  backgroundColor: '#e2e8f0',
  color: '#334155',
  borderColor: '#cbd5e1',
  fontWeight: 500,
  boxShadow: '0px 0px 0px 0px rgba(15,23,42,0)',
}

const BUTTON = {
  bad: NEUTRAL_BUTTON,
  good: {
    featured: {
      backgroundColor: '#0f172a',
      color: '#ffffff',
      borderColor: '#0f172a',
      fontWeight: 600,
      boxShadow: '0px 10px 20px -8px rgba(15,23,42,0.6)',
    },
    rest: {
      backgroundColor: 'rgba(226,232,240,0)',
      color: '#475569',
      borderColor: '#cbd5e1',
      fontWeight: 500,
      boxShadow: '0px 0px 0px 0px rgba(15,23,42,0)',
    },
  },
}

export function ContrastCardsMock({ mode }: { mode: DemoMode }) {
  const good = mode === 'good'

  return (
    <div className="flex h-full items-center bg-slate-50 px-8">
      <div className="grid w-full grid-cols-3 gap-6">
        {PLANS.map((plan, index) => {
          const featured = index === FEATURED
          const cardTarget = good ? (featured ? CARD.good.featured : CARD.good.rest) : CARD.bad
          const buttonTarget = good ? (featured ? BUTTON.good.featured : BUTTON.good.rest) : BUTTON.bad

          return (
            <motion.div
              key={plan.name}
              initial={false}
              animate={cardTarget}
              transition={MORPH}
              style={{ ...CARD.bad, borderWidth: 1, borderStyle: 'solid', borderRadius: 14 }}
              className="relative flex flex-col p-7"
            >
              {/* The badge only exists once the design admits it has a recommendation. */}
              <motion.span
                initial={false}
                animate={{ opacity: good && featured ? 1 : 0, y: good && featured ? 0 : 6 }}
                transition={MORPH}
                className="absolute -top-3 left-7 rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-white uppercase"
              >
                Most popular
              </motion.span>

              <motion.p initial={false} animate={NAME[mode]} transition={MORPH} style={NAME.bad}>
                {plan.name}
              </motion.p>

              <div className="mt-3 flex items-baseline gap-2">
                <motion.span initial={false} animate={PRICE[mode]} transition={MORPH} style={PRICE.bad}>
                  {plan.price}
                </motion.span>
                <motion.span initial={false} animate={PER[mode]} transition={MORPH} style={PER.bad}>
                  {plan.per}
                </motion.span>
              </div>

              <ul className="mt-7 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <motion.span
                      initial={false}
                      animate={{ color: good ? '#10b981' : '#94a3b8' }}
                      transition={MORPH}
                      className="mt-px text-[14px]"
                      aria-hidden
                    >
                      ✓
                    </motion.span>
                    <motion.span
                      initial={false}
                      animate={FEATURE[mode]}
                      transition={MORPH}
                      style={FEATURE.bad}
                    >
                      {feature}
                    </motion.span>
                  </li>
                ))}
              </ul>

              <motion.button
                type="button"
                initial={false}
                animate={buttonTarget}
                transition={MORPH}
                style={{ ...NEUTRAL_BUTTON, borderWidth: 1, borderStyle: 'solid' }}
                className="mt-8 h-11 cursor-pointer rounded-lg text-[15px]"
              >
                Choose {plan.name}
              </motion.button>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
