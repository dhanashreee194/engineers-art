import { ButtonLink } from '@/components/ui/ButtonLink'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Heading } from '@/components/ui/Heading'
import { Media } from '@/components/ui/Media'
import { Section } from '@/components/ui/Section'
import { Text } from '@/components/ui/Text'
import { BeforeAfter } from '@/components/ui/BeforeAfter'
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
        <Heading level={2} eyebrow="Completed work">
          Real Spaces. Real Transformations.
        </Heading>
        <Text className="mt-4 max-w-3xl">
          Drag the slider on each project to compare the existing space with the
          completed look. Client-site photography will replace these gallery
          images as it is supplied.
        </Text>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {projectsPage.items.map((project) => (
            <article key={project.name} className="min-w-0">
              <BeforeAfter
                before={project.before}
                after={project.after}
                beforeAlt={`${project.name} before`}
                afterAlt={`${project.name} after`}
              />
              <h3 className="mt-4 font-display text-xl font-semibold text-primary">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-subtle">
                {project.location} · {project.type}
              </p>
              <Text className="mt-3">{project.description}</Text>
            </article>
          ))}
        </div>
      </Section>
      <ContactBand />
    </>
  )
}
