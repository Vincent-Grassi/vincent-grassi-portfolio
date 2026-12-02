import { profile } from '../../data/site'
import { Container } from '../ui/Container'
import { SocialLinks } from '../ui/SocialLinks'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <Container className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="annotation">
          © {year} {profile.name}
        </p>
        <SocialLinks variant="labeled" />
      </Container>
    </footer>
  )
}
