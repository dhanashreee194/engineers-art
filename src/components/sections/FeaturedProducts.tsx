import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Heading } from '@/components/ui/Heading'
import { Media } from '@/components/ui/Media'
import { Section } from '@/components/ui/Section'
import { FadeIn, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { featuredProductsSection } from '@/content/home'
import { products } from '@/content/products'

export function FeaturedProducts() {
  return (
    <Section tone="muted" aria-labelledby="featured-products-heading">
      <FadeIn className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Heading
          level={2}
          eyebrow={featuredProductsSection.eyebrow}
          id="featured-products-heading"
        >
          {featuredProductsSection.title}
        </Heading>
        <ButtonLink to={featuredProductsSection.cta.href}>
          {featuredProductsSection.cta.label}
        </ButtonLink>
      </FadeIn>

      <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <StaggerItem key={product.slug}>
            <Link
              to={`/products/${product.slug}`}
              className="group block focus-visible:outline-focus"
            >
              <Media src={product.image} alt={product.name} aspect="4/3" />
              <h3 className="mt-4 font-display text-lg font-semibold text-balance text-primary">
                {product.name}
              </h3>
              <span className="mt-1 inline-block text-sm font-medium text-primary underline-offset-4 group-hover:underline">
                View details
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
