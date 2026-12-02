import { Link } from 'react-router'
import { cx } from '../../lib/cx'
import { profile } from '../../data/site'

export function Wordmark({
  className,
  onClick,
}: {
  className?: string
  onClick?: () => void
}) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${profile.name} — home`}
      className={cx(
        'font-serif text-xl leading-none tracking-tight text-ink',
        className,
      )}
    >
      Vincent <span className="italic">Grassi</span>
      <span className="text-crimson" aria-hidden="true">
        .
      </span>
    </Link>
  )
}
