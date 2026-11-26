import { ButtonLink } from '@/components/ui/ButtonLink'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Heading } from '@/components/ui/Heading'
import { Media } from '@/components/ui/Media'
import { Section } from '@/components/ui/Section'
import { Text } from '@/components/ui/Text'
import { ContactBand } from '@/components/sections/ContactBand'
import { FadeIn, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { aboutPage } from '@/content/pages'

export function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />

      <Section tone="navy" className="blueprint-grid">
        <FadeIn className="max-w-3xl">
          <Heading level={1} inverse eyebrow="About us">
            {aboutPage.hero.title}
          </Heading>
          <Text variant="inverse" className="mt-4 text-subhead">
            {aboutPage.hero.description}
          </Text>
          <ButtonLink to="/contact?intent=enquiry" className="mt-8">
            Get Free Consultation
          </ButtonLink>
        </FadeIn>
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6">
            <Heading level={2}>{aboutPage.story.title}</Heading>
            <div className="mt-4 space-y-4">
              {aboutPage.story.body.map((p) => (
                <Text key={p}>{p}</Text>
              ))}
            </div>
          </FadeIn>
          <FadeIn className="lg:col-span-6" delay={0.06}>
            <Media src={aboutPage.image} alt="Smart interior by Artistic Engineers" aspect="4/3" />
          </FadeIn>
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-8 md:grid-cols-3">
          {[aboutPage.vision, aboutPage.mission, aboutPage.philosophy].map(
            (block, i) => (
              <FadeIn key={block.title} delay={i * 0.06}>
                <Heading level={2}>{block.title}</Heading>
                <Text className="mt-4">{block.body}</Text>
              </FadeIn>
            ),
          )}
        </div>
      </Section>

      <Section>
        <Heading level={2} eyebrow="What we stand for">
          Our Core Values
        </Heading>
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aboutPage.values.map((value) => (
            <StaggerItem key={value.title}>
              <div className="border-t-2 border-copper-600 pt-4">
                <h3 className="font-display text-xl font-semibold text-primary">
                  {value.title}
                </h3>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <ButtonLink to="/services" variant="secondary" className="mt-10">
          View Our Services
        </ButtonLink>
      </Section>

      <ContactBand />
    </>
  )
}
