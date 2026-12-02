import { Container } from '../components/ui/Container'
import { Reveal } from '../components/ui/Reveal'
import { TextLink } from '../components/ui/TextLink'

interface PlaceholderPageProps {
  title: string
  description: string
}

/** Minimal stand-in used until each full page is built. */
export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <>
      <title>{`${title} — Vincent Grassi`}</title>
      <Container className="py-section md:py-section-lg">
        <Reveal immediate>
          <h1 className="text-page text-ink">{title}</h1>
          <p className="mt-4 max-w-md text-body text-ink/80">{description}</p>
          <p className="annotation mt-2">This page is coming soon.</p>
          <TextLink to="/" className="mt-6">
            Back home
          </TextLink>
        </Reveal>
      </Container>
    </>
  )
}
