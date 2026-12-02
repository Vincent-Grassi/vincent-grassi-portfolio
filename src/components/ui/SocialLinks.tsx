import { socialLinks } from '../../data/site'
import { cx } from '../../lib/cx'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const icons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
} as const

interface SocialLinksProps {
  /** `icon` shows icons only; `labeled` shows icon + text. */
  variant?: 'icon' | 'labeled'
  className?: string
}

export function SocialLinks({ variant = 'icon', className }: SocialLinksProps) {
  return (
    <ul className={cx('flex items-center', variant === 'icon' ? 'gap-1' : 'gap-6', className)}>
      {socialLinks.map(({ id, label, href }) => {
        const Icon = icons[id]
        return (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={variant === 'icon' ? `${label} (opens in a new tab)` : undefined}
              className={cx(
                'inline-flex items-center gap-2 text-ink transition-colors duration-300 hover:text-crimson',
                variant === 'icon' ? 'size-9 justify-center' : 'text-ui',
              )}
            >
              <Icon size={variant === 'icon' ? 18 : 16} />
              {variant === 'labeled' && <span>{label}</span>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
