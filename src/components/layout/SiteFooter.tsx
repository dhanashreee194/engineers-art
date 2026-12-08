import { Link } from '@/components/ui/Link'
import { Container } from '@/components/ui/Container'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { site } from '@/content/site'

const company = [
  { to: '/about', label: 'About Us' },
  { to: '/why-choose-us', label: 'Why Choose Us' },
  { to: '/projects', label: 'Our Projects' },
]

const solutions = [
  { to: '/products', label: 'Smart Furniture' },
  { to: '/services', label: 'Interior Solutions' },
  { to: '/services', label: 'Exterior Solutions' },
  { to: '/services', label: 'Renovation' },
]

const support = [
  { to: '/contact', label: 'Contact' },
  { to: '/privacy-policy', label: 'Privacy' },
  { to: '/disclaimer', label: 'Disclaimer' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-ink text-on-maroon">
      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div className="space-y-4">
          <img
            src={site.logoDark}
            alt={site.name}
            width={240}
            height={110}
            className="h-20 w-auto object-contain md:h-24"
            decoding="async"
          />
          <p className="text-sm leading-relaxed text-on-maroon/75">
            {site.descriptor} from {site.city}. {site.tagline}
          </p>
          <SocialLinks />
        </div>

        <FooterCol title="Company" links={company} />
        <FooterCol title="Solutions" links={solutions} />
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.06em] text-on-maroon/60">
            Contact
          </p>
          <ul className="space-y-2 text-sm text-on-maroon/80">
            <li>{site.address}</li>
            {site.phones.map((phone) => (
              <li key={phone.tel}>
                <a className="hover:text-on-maroon" href={`tel:${phone.tel}`}>
                  {phone.display}
                </a>
              </li>
            ))}
            <li>
              <a className="hover:text-on-maroon" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
          </ul>
          <ul className="space-y-2">
            {support.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-on-maroon/80 hover:text-on-maroon"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-on-maroon/15">
        <Container className="flex flex-col gap-2 py-4 text-sm text-on-maroon/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>
            {site.city}, India
          </p>
        </Container>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  links,
}: {
  title: string
  links: { to: string; label: string }[]
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold uppercase tracking-[0.06em] text-on-maroon/60">
        {title}
      </p>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="text-sm text-on-maroon/80 hover:text-on-maroon"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
