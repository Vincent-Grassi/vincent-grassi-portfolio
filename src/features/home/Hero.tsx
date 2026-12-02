import { profile } from '../../data/site'
import { HeroFigure } from '../../components/illustrations/HeroFigure'
import { Container } from '../../components/ui/Container'
import { Reveal } from '../../components/ui/Reveal'
import { ButtonLink } from '../../components/ui/TextLink'

export function Hero() {
  const interests = profile.interests

  return (
    // From `md` up the hero fills the viewport and centres its content vertically;
    // on mobile it sizes to its content and may grow taller than the screen.
    <section
      aria-labelledby="hero-heading"
      className="py-10 md:flex md:min-h-hero md:items-center md:py-14"
    >
      <Container>
        <div className="grid items-center gap-x-gutter gap-y-12 md:grid-cols-12">
          {/* Left: one cohesive reading order — name, interests, intro, action. */}
          <div className="flex flex-col items-start md:col-span-7 lg:col-span-6">
            <Reveal immediate>
              <h1
                id="hero-heading"
                aria-label={profile.name}
                className="text-display text-ink"
              >
                <span className="block">Vincent</span>
                <span className="block italic md:pl-[1.1em]">
                  Grassi<span className="text-crimson">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.15} className="mt-8 md:mt-10">
              <p className="max-w-md font-serif text-xl leading-snug tracking-tight text-ink md:text-[1.375rem]">
                {interests.slice(0, -1).join(', ')}, and {interests.at(-1)}.
              </p>
            </Reveal>

            <Reveal immediate delay={0.25} className="mt-5">
              <p className="max-w-md text-body text-ink/80">{profile.intro}</p>
            </Reveal>

            <Reveal immediate delay={0.35} className="mt-7">
              <ButtonLink to="/projects">Explore projects</ButtonLink>
            </Reveal>
          </div>

          {/* Right: illustration, vertically centred against the whole left column. */}
          <div className="mx-auto w-full max-w-[15rem] md:col-span-5 md:mx-0 md:max-w-[16rem] md:justify-self-end lg:col-span-4 lg:col-start-9 lg:max-w-[20rem]">
            <HeroFigure className="h-auto w-full" />
          </div>
        </div>
      </Container>
    </section>
  )
}
