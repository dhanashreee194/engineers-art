import { ButtonLink } from '@/components/ui/ButtonLink'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Heading } from '@/components/ui/Heading'
import { Media } from '@/components/ui/Media'
import { Section } from '@/components/ui/Section'
import { Text } from '@/components/ui/Text'
import { ContactBand } from '@/components/sections/ContactBand'
import { FadeIn, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { projectsPage } from '@/content/pages'

export function ProjectsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />
      <Section tone="navy" className="blueprint-grid">
        <FadeIn className="max-w-3xl">
          <Heading level={1} inverse eyebrow="Projects">
            {projectsPage.hero.title}
          </Heading>
          <Text variant="inverse" className="mt-3 text-subhead font-medium">
            {projectsPage.hero.subtitle}
          </Text>
          <Text variant="inverse" className="mt-4">
            {projectsPage.hero.description}
          </Text>
          <ButtonLink to="/contact?intent=enquiry" className="mt-8">
            Discuss Your Project
          </ButtonLink>
        </FadeIn>
      </Section>

      <Section>
        <Heading level={2} eyebrow="Project gallery">
          Explore by category
        </Heading>
        <Stagger className="mt-10 grid grid-cols-1 items-start gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {projectsPage.categories.map((cat) => (
            <StaggerItem key={cat.title} className="min-w-0">
              <Media src={cat.image} alt={cat.title} aspect="4/3" className="w-full" />
              <h3 className="mt-3 font-display text-lg font-semibold text-balance text-primary">
                {cat.title}
              </h3>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="muted">
        <div className="grid gap-8 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <Heading level={2}>Every project, documented</Heading>
            <Text className="mt-4">
              Each project in the gallery will show the following, with a
              before &amp; after slider so the transformation is clear at a glance.
            </Text>
          </FadeIn>
          <FadeIn className="lg:col-span-7" delay={0.06}>
            <ul className="grid gap-3 text-secondary sm:grid-cols-2">
              {projectsPage.detailsShown.map((item) => (
                <li key={item} className="border-t border-border pt-3">
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </Section>
      <ContactBand />
    </>
  )
}
