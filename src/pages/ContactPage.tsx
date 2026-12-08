import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Heading } from '@/components/ui/Heading'
import { Section } from '@/components/ui/Section'
import { Text } from '@/components/ui/Text'
import { Accordion } from '@/components/ui/Accordion'
import { QuoteForm } from '@/components/forms/QuoteForm'
import { FadeIn } from '@/components/motion/Reveal'
import { JsonLd } from '@/components/seo/JsonLd'
import { faqSchema } from '@/components/seo/schema'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { contactPage } from '@/content/pages'
import { site } from '@/content/site'
import { useSearchParams } from 'react-router-dom'
import { requirementSchema, type QuoteFormValues } from '@/lib/schemas/quote'

const intents: QuoteFormValues['intent'][] = [
  'quote',
  'enquiry',
  'custom',
  'support',
  'suggestion',
  'other',
]

const faqs = contactPage.faqs.map((f) => ({ ...f }))

export function ContactPage() {
  const [params] = useSearchParams()
  const raw = params.get('intent')
  const defaultIntent = intents.includes(raw as QuoteFormValues['intent'])
    ? (raw as QuoteFormValues['intent'])
    : 'enquiry'
  const parsedRequirement = requirementSchema.safeParse(params.get('category'))
  const defaultRequirement = parsedRequirement.success ? parsedRequirement.data : ''

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />

      <Section tone="navy" className="blueprint-grid">
        <FadeIn className="max-w-3xl">
          <Heading level={1} inverse eyebrow="Contact us">
            {contactPage.hero.title}
          </Heading>
          <Text variant="inverse" className="mt-3 text-subhead font-medium">
            {contactPage.hero.subtitle}
          </Text>
          <Text variant="inverse" className="mt-4">
            {contactPage.hero.description}
          </Text>
        </FadeIn>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Heading level={2}>{contactPage.form.title}</Heading>
            <Text className="mt-3">{contactPage.form.description}</Text>
            <div className="mt-6">
              <QuoteForm
                defaultIntent={defaultIntent}
                defaultRequirement={defaultRequirement}
              />
            </div>
          </div>
          <div className="space-y-6 rounded-md border border-border bg-muted p-6">
            <div>
              <p className="font-display text-xl font-semibold text-primary">
                {contactPage.card.name}
              </p>
              <p className="mt-1 text-sm text-secondary">
                {contactPage.card.services}
              </p>
            </div>
            <ul className="space-y-4 text-body text-secondary">
              <li>
                <span className="block text-xs font-medium uppercase tracking-[0.14em] text-subtle">
                  Location
                </span>
                {contactPage.card.location}
                <span className="mt-1 block text-sm">{site.address}</span>
              </li>
              {site.phones.map((phone) => (
                <li key={phone.tel}>
                  <span className="block text-xs font-medium uppercase tracking-[0.14em] text-subtle">
                    Phone
                  </span>
                  <a
                    className="font-medium text-primary hover:underline"
                    href={`tel:${phone.tel}`}
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <span className="block text-xs font-medium uppercase tracking-[0.14em] text-subtle">
                  Email
                </span>
                <a
                  className="font-medium text-primary hover:underline"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
              </li>
            </ul>
            <SocialLinks tone="light" className="pt-2" />
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Artistic Engineers, I would like to enquire about smart furniture / interiors.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md bg-action px-5 text-body font-medium text-on-action hover:bg-action-hover focus-visible:outline-focus"
              >
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${site.phones[0].tel}`}
                className="inline-flex h-11 items-center justify-center rounded-md border border-border px-5 text-body font-medium text-ink hover:bg-white focus-visible:outline-focus"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="muted" contained={false}>
        <div className="container-ae">
          <Heading level={2}>Find us in Nashik</Heading>
          <div className="mt-6 overflow-hidden rounded-md border border-border">
            <iframe
              title="Artistic Engineers location map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.719111140945!2d73.82975511536239!3d20.02030032681173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb501cde3497%3A0x8a5972cd49de00c!2sArtistic%20Engineers!5e0!3m2!1sen!2sin!4v1672319192292!5m2!1sen!2sin"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </Section>

      <Section>
        <Heading level={2}>FAQ</Heading>
        <div className="mt-6 max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </Section>
    </>
  )
}
