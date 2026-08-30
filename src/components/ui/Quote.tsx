import { motion } from 'motion/react'

import { cn } from '../../lib/cn'
import { riseIn } from '../../lib/motion'

interface QuoteProps {
  children: React.ReactNode
  className?: string
  size?: 'md' | 'lg'
}

/** The one recurring "remember this" device in the deck. */
export function Quote({ children, className, size = 'md' }: QuoteProps) {
  return (
    <motion.blockquote
      variants={riseIn}
      className={cn(
        'border-l-2 border-accent pl-6 font-medium tracking-[-0.02em] text-chalk',
        size === 'lg' ? 'text-[38px] leading-[1.2]' : 'text-[28px] leading-[1.3]',
        className,
      )}
    >
      {children}
    </motion.blockquote>
  )
}
