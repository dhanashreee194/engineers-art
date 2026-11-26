import { ButtonLink } from '@/components/ui/ButtonLink'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Heading } from '@/components/ui/Heading'
import { Section } from '@/components/ui/Section'
import { Text } from '@/components/ui/Text'
import { ContactBand } from '@/components/sections/ContactBand'
import { WhyUs } from '@/components/sections/WhyUs'
import { FadeIn } from '@/components/motion/Reveal'
import { whyChoosePage } from '@/content/pages'

export function WhyChooseUsPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Why Choose Us' }]}
      />
      <Section tone="navy" className="blueprint-grid">
        <FadeIn className="max-w-3xl">
          <Heading level={1} inverse eyebrow="Why choose us">
            {whyChoosePage.hero.title}
          </Heading>
          <Text variant="inverse" className="mt-4 text-subhead">
            {whyChoosePage.hero.subtitle}
          </Text>
          <ButtonLink to="/contact?intent=enquiry" className="mt-8">
            Get Free Consultation
          </ButtonLink>
        </FadeIn>
      </Section>

      <WhyUs />

      <Section>
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Heading level={2} eyebrow={whyChoosePage.promise.title}>
            {whyChoosePage.promise.body}
          </Heading>
        </FadeIn>
      </Section>
      <ContactBand />
    </>
  )
}
