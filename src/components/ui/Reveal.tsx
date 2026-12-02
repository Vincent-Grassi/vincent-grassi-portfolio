import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { duration, ease } from '../../lib/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  /** Animate on mount (above the fold) instead of when scrolled into view. */
  immediate?: boolean
}

/**
 * Fade + small rise. Transform animations are disabled automatically for
 * users who prefer reduced motion (via `<MotionConfig reducedMotion="user">`).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: RevealProps) {
  const target = { opacity: 1, y: 0 }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      {...(immediate
        ? { animate: target }
        : {
            whileInView: target,
            viewport: { once: true, margin: '0px 0px -12% 0px' },
          })}
      transition={{ duration: duration.base, ease, delay }}
    >
      {children}
    </motion.div>
  )
}
