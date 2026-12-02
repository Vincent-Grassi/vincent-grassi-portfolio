import type { NavItem, Profile, SocialLink } from '../types/content'

export const profile: Profile = {
  name: 'Vincent Grassi',
  interests: [
    'Software Engineering',
    'Artificial Intelligence',
    'Financial Technology',
  ],
  intro:
    'I’m a Computer Science student at Worcester Polytechnic Institute with a minor in Financial Technology. My interests include software engineering, applied artificial intelligence, and data-driven systems.',
}

export const navItems: readonly NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Education', to: '/education' },
]

export const socialLinks: readonly SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Vincent-Grassi',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    // PLACEHOLDER: replace with your real LinkedIn profile URL.
    href: 'https://www.linkedin.com/in/your-linkedin-handle',
  },
]
