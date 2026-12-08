import { FadeIn } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { Text } from '@/components/ui/Text'
import {
  ContactBand,
  FeaturedProducts,
  HorizontalSpaces,
  ProjectsGrid,
  RoomTicker,
  SketchToRoom,
  Speciality,
  Testimonials,
  TrustBar,
} from '@/components/sections'
import { homeHero } from '@/content/home'

/** Opening animation and ticker from main; sections below carry the brief copy. */
export function HomePage() {
  return (
    <>
      <SketchToRoom />
      <RoomTicker />
      <Section className="!py-8 md:!py-10" aria-labelledby="expertise-heading">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2
            id="expertise-heading"
            className="font-display text-h3 font-semibold text-primary"
          >
            Folding Furniture and Multipurpose Furniture
          </h2>
          <Text className="mt-4">{homeHero.description}</Text>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.08em] text-steel">
            Our Expertise: {homeHero.expertise.join(' | ')}
          </p>
        </FadeIn>
      </Section>
      <TrustBar />
      <HorizontalSpaces />
      <Speciality />
      <FeaturedProducts />
      <ProjectsGrid />
      <Testimonials />
      <ContactBand />
    </>
  )
}
