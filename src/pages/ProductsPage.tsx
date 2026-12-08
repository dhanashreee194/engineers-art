import { Link, useParams } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Heading } from '@/components/ui/Heading'
import { Media } from '@/components/ui/Media'
import { Section } from '@/components/ui/Section'
import { Text } from '@/components/ui/Text'
import { ContactBand } from '@/components/sections/ContactBand'
import { FadeIn, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { getProduct, products } from '@/content/products'
import { productsPage } from '@/content/pages'
import { site } from '@/content/site'

export function ProductsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Products' }]} />
      <Section tone="navy" className="blueprint-grid">
        <FadeIn className="max-w-3xl">
          <Heading level={1} inverse eyebrow="Products">
            {productsPage.hero.title}
          </Heading>
          <Text variant="inverse" className="mt-3 text-subhead font-medium">
            {productsPage.hero.subtitle}
          </Text>
          <Text variant="inverse" className="mt-4">
            {productsPage.hero.description}
          </Text>
          <ButtonLink to="/contact?intent=enquiry" className="mt-8">
            Get Free Consultation
          </ButtonLink>
        </FadeIn>
      </Section>

      <Section>
        <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <StaggerItem key={product.slug}>
              <Link
                to={`/products/${product.slug}`}
                className="group block focus-visible:outline-focus"
              >
                <Media src={product.image} alt={product.name} aspect="4/3" />
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-subtle">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold text-balance text-primary">
                  {product.name}
                </h2>
                <Text className="mt-2">{product.summary}</Text>
                <span className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 group-hover:underline">
                  View details / Enquire
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      <ContactBand />
    </>
  )
}

export function ProductDetailPage() {
  const { slug } = useParams()
  const product = getProduct(slug)

  if (!product) {
    return (
      <Section>
        <Heading level={1}>Product not found</Heading>
        <ButtonLink to="/products" className="mt-6">
          Back to products
        </ButtonLink>
      </Section>
    )
  }

  const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi Artistic Engineers, I am interested in the ${product.name}. Please share price and details.`)}`

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: product.name },
        ]}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <Media src={product.image} alt={product.name} aspect="4/3" />
            {product.gallery.length > 1 ? (
              <div className="grid grid-cols-2 gap-4">
                {product.gallery.slice(1).map((src) => (
                  <Media key={src} src={src} alt={`${product.name} — view`} aspect="4/3" />
                ))}
              </div>
            ) : null}
            <div className="flex aspect-video items-center justify-center rounded-md border border-dashed border-border bg-muted p-6 text-center">
              <p className="max-w-sm text-sm text-secondary">
                A short product video showing how this piece opens, folds and
                stores will sit here as soon as the clip is supplied.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Heading level={1} className="text-balance">
              {product.name}
            </Heading>
            <Text className="mt-4">{product.summary}</Text>

            {product.highlights.length ? (
              <>
                <h2 className="mt-8 font-display text-lg font-semibold text-primary">
                  Key features
                </h2>
                <ul className="mt-3 space-y-2 text-secondary">
                  {product.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </>
            ) : null}

            {product.uses?.length ? (
              <>
                <h2 className="mt-8 font-display text-lg font-semibold text-primary">
                  Multiple uses
                </h2>
                <ul className="mt-3 space-y-2 text-secondary">
                  {product.uses.map((u) => (
                    <li key={u}>• {u}</li>
                  ))}
                </ul>
              </>
            ) : null}

            <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="font-medium text-primary">Dimensions</dt>
                <dd className="mt-1 text-secondary">{product.dimensions}</dd>
              </div>
              <div>
                <dt className="font-medium text-primary">Material &amp; finish</dt>
                <dd className="mt-1 text-secondary">{product.material}</dd>
              </div>
              <div>
                <dt className="font-medium text-primary">Colours</dt>
                <dd className="mt-1 text-secondary">{product.colours.join(', ')}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink
                to={`/contact?intent=enquiry&category=smart-furniture&product=${product.slug}`}
              >
                Get Price / Enquiry
              </ButtonLink>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md border border-border px-5 text-body font-medium text-ink hover:bg-white focus-visible:outline-focus"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </Section>
      <ContactBand />
    </>
  )
}
