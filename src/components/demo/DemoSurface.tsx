import { motion } from 'motion/react'

import { cn } from '../../lib/cn'
import { riseIn } from '../../lib/motion'

interface DemoSurfaceProps {
  /** Fake window-chrome title, e.g. "acme.app/projects/new". */
  chrome: string
  children: React.ReactNode
  className?: string
  /** Applied to the content area only, so the chrome stays sharp. */
  contentStyle?: React.CSSProperties
}

/**
 * A light "screenshot" of a product UI, floating on the dark stage. Keeping the
 * mocks light makes them read as real product surfaces rather than slide art.
 */
export function DemoSurface({ chrome, children, className, contentStyle }: DemoSurfaceProps) {
  return (
    <motion.div
      variants={riseIn}
      className={cn(
        'flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]',
        className,
      )}
    >
      <div className="flex h-[45px] shrink-0 items-center gap-3 border-b border-slate-200 bg-slate-50 px-5">
        <span className="flex shrink-0 gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-slate-300" />
          <span className="size-2.5 rounded-full bg-slate-300" />
          <span className="size-2.5 rounded-full bg-slate-300" />
        </span>
        <span className="font-mono text-[13px] text-slate-400">{chrome}</span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden" style={contentStyle}>
        {children}
      </div>
    </motion.div>
  )
}
