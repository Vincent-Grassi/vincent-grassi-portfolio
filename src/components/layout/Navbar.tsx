import { useEffect, useId, useState } from 'react'
import { NavLink } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { navItems } from '../../data/site'
import { duration, ease } from '../../lib/motion'
import { cx } from '../../lib/cx'
import { Container } from '../ui/Container'
import { SocialLinks } from '../ui/SocialLinks'
import { Wordmark } from './Wordmark'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-ivory">
      <Container className="flex h-(--header-height) items-center justify-between">
        <Wordmark onClick={close} />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  // The link fills the header height so its underline sits on the header rule.
                  // Keyboard focus shows the same crimson underline (no rectangular outline).
                  className={({ isActive }) =>
                    cx(
                      'relative flex h-(--header-height) items-center text-ui outline-none transition-colors duration-300 hover:text-crimson focus-visible:text-crimson',
                      'after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-crimson after:opacity-0 after:content-[""] focus-visible:after:opacity-100',
                      isActive ? 'text-ink' : 'text-muted-deep',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-indicator"
                          className="absolute inset-x-0 -bottom-px h-0.5 bg-crimson"
                          transition={{ duration: duration.base, ease }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <SocialLinks className="hidden md:flex" />
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center text-ink transition-colors duration-300 hover:text-crimson md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            key="mobile-menu"
            className="absolute inset-x-0 top-full border-b border-rule bg-ivory md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: duration.fast, ease }}
          >
            <Container className="pt-2 pb-6">
              <nav aria-label="Mobile">
                <ul className="divide-y divide-rule">
                  {navItems.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        onClick={close}
                        className={({ isActive }) =>
                          cx(
                            'flex items-baseline justify-between py-3 font-serif text-2xl leading-none transition-colors duration-300 hover:text-crimson',
                            isActive ? 'text-crimson' : 'text-ink',
                          )
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
              <SocialLinks variant="labeled" className="mt-4" />
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
