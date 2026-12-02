import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { cx } from '../../lib/cx'

interface TextLinkProps {
  to: string
  children: ReactNode
  className?: string
}

/** Inline navigational link with a small arrow that nudges on hover. */
export function TextLink({ to, children, className }: TextLinkProps) {
  return (
    <Link
      to={to}
      className={cx(
        'group/link inline-flex items-center gap-2 border-b border-ink/30 pb-0.5 text-ui font-medium text-ink',
        'transition-colors duration-300 hover:border-crimson hover:text-crimson',
        className,
      )}
    >
      {children}
      <ArrowRight
        size={14}
        strokeWidth={1.75}
        aria-hidden="true"
        className="transition-transform duration-300 ease-editorial group-hover/link:translate-x-1"
      />
    </Link>
  )
}

/** Solid primary call-to-action. Square corners to match the editorial tone. */
export function ButtonLink({ to, children, className }: TextLinkProps) {
  return (
    <Link
      to={to}
      className={cx(
        'group/button inline-flex items-center gap-3 bg-ink px-4 py-2.5 text-ui font-medium text-ivory',
        'transition-colors duration-300 hover:bg-crimson',
        className,
      )}
    >
      {children}
      <ArrowRight
        size={14}
        strokeWidth={1.75}
        aria-hidden="true"
        className="transition-transform duration-300 ease-editorial group-hover/button:translate-x-1"
      />
    </Link>
  )
}
