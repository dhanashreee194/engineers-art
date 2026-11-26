import { ButtonLink } from '@/components/ui/ButtonLink'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Heading } from '@/components/ui/Heading'
import { Media } from '@/components/ui/Media'
import { Section } from '@/components/ui/Section'
import { Text } from '@/components/ui/Text'
import { ContactBand } from '@/components/sections/ContactBand'
import { FadeIn } from '@/components/motion/Reveal'
import { servicesPage } from '@/content/pages'
import { cn } from '@/lib/cn'

export function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
      <Section tone="navy" className="blueprint-grid">
        <FadeIn className="max-w-3xl">
          <Heading level={1} inverse eyebrow="Services">
            {servicesPage.hero.title}
          </Heading>
          <Text variant="inverse" className="mt-3 text-subhead font-medium">
            {servicesPage.hero.subtitle}
          </Text>
          <Text variant="inverse" className="mt-4">
            {servicesPage.hero.description}
          </Text>
          <ButtonLink to={servicesPage.cta.href} className="mt-8">
            {servicesPage.cta.label}
          </ButtonLink>
        </FadeIn>
      </Section>

      {servicesPage.items.map((service, i) => (
        <Section key={service.title} tone={i % 2 === 1 ? 'muted' : undefined}>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeIn
              className={cn('lg:col-span-6', i % 2 === 1 && 'lg:order-2')}
            >
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-subtle">
                {String(i + 1).padStart(2, '0')}
              </p>
              <Heading level={2} className="mt-2">
                {service.title}
              </Heading>
              <Text className="mt-4">{service.body}</Text>
              {service.list.length ? (
                <ul className="mt-6 grid gap-2 text-secondary sm:grid-cols-2">
                  {service.list.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              ) : null}
            </FadeIn>
            <FadeIn
              className={cn('lg:col-span-6', i % 2 === 1 && 'lg:order-1')}
              delay={0.06}
            >
              <Media src={service.image} alt={service.title} aspect="4/3" />
            </FadeIn>
          </div>
        </Section>
      ))}

      <Section tone="navy" className="blueprint-grid">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Heading level={2} inverse>
            {servicesPage.cta.title}
          </Heading>
          <ButtonLink to={servicesPage.cta.href} className="mt-8">
            {servicesPage.cta.label}
          </ButtonLink>
        </FadeIn>
      </Section>
      <ContactBand />
    </>
  )
}
