import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { Container } from './Container'

interface SectionProps {
  id: string
  /** Visible heading text; also labels the section for assistive tech. */
  children: ReactNode
  tone?: 'ivory' | 'paper'
  className?: string
}

/** Full-bleed band with consistent vertical rhythm. Content goes in `children`. */
export function Section({
  id,
  children,
  tone = 'ivory',
  className,
}: SectionProps) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={cx(
        // Standard vertical rhythm for every homepage band (and any future ones).
        'py-section md:py-section-lg',
        tone === 'paper' ? 'bg-paper' : 'border-t border-rule',
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeading({
  id,
  children,
  className,
}: {
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <h2
      id={`${id}-heading`}
      className={cx('text-headline text-ink', className)}
    >
      {children}
    </h2>
  )
}
