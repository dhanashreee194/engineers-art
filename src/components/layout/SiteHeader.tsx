import { NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { cn } from '@/lib/cn'
import { site } from '@/content/site'

const nav = [
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Our Services' },
  { to: '/projects', label: 'Our Projects' },
  { to: '/why-choose-us', label: 'Why Choose Us' },
  { to: '/contact', label: 'Contact Us' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 bg-white/95 backdrop-blur-[12px] transition-shadow duration-300',
        scrolled ? 'shadow-md' : 'border-b border-border',
      )}
    >
      <Container className="flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <NavLink
          to="/"
          className="inline-flex shrink-0 items-center focus-visible:outline-focus"
          aria-label={site.name}
        >
          <img
            src={site.logoHeader}
            alt={site.name}
            width={325}
            height={102}
            className="h-12 w-auto object-contain md:h-14"
            decoding="async"
          />
        </NavLink>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-2.5 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-ink' : 'text-secondary hover:text-ink',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={`tel:${site.phones[0].tel}`}
            className="inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium text-ink hover:bg-muted focus-visible:outline-focus"
          >
            <Phone className="size-4" aria-hidden />
            Call Now
          </a>
          <ButtonLink to="/contact?intent=enquiry" size="sm">
            Get Free Consultation
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md border border-border text-ink xl:hidden focus-visible:outline-focus"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open ? (
        <div id="mobile-nav" className="border-t border-border bg-white xl:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="rounded-md px-3 py-3 text-base font-medium text-ink hover:bg-muted"
              >
                {item.label}
              </NavLink>
            ))}
            <ButtonLink to="/contact?intent=enquiry" className="mt-2">
              Get Free Consultation
            </ButtonLink>
          </Container>
        </div>
      ) : null}
    </header>
  )
}
