import { motion } from 'motion/react'

import { cn } from '../../lib/cn'
import { stagger } from '../../lib/motion'

interface SlideFrameProps {
  children: React.ReactNode
  className?: string
  /** Demo slides run tighter margins to give the mock UI more room. */
  density?: 'roomy' | 'tight'
}

/**
 * Every slide sits in the same frame: identical margins, identical reveal
 * choreography. The deck practises the repetition it preaches.
 */
export function SlideFrame({ children, className, density = 'roomy' }: SlideFrameProps) {
  return (
    <motion.section
      variants={stagger()}
      initial="hidden"
      animate="show"
      className={cn(
        'flex h-full w-full flex-col',
        density === 'roomy' ? 'px-[104px] py-[72px]' : 'px-[72px] py-[44px]',
        className,
      )}
    >
      {children}
    </motion.section>
  )
}
