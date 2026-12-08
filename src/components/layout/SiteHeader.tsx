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
  const cinematicHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const overHero = cinematicHome && !scrolled && !open

  return (
    <header
      className={cn(
        'z-50 overflow-x-clip transition-colors duration-300',
        cinematicHome ? 'fixed inset-x-0 top-0' : 'sticky top-0',
        overHero
          ? 'border-b border-border/40 bg-page/70 backdrop-blur-[12px]'
          : 'border-b border-border/80 bg-page/90 backdrop-blur-[12px]',
      )}
    >
      <Container className="flex h-16 min-w-0 items-center justify-between gap-2 lg:h-[4.5rem]">
        <NavLink
          to="/"
          className="inline-flex shrink-0 items-center focus-visible:outline-focus"
          aria-label={site.name}
        >
          <img
            src={site.logoLight}
            alt={site.name}
            width={220}
            height={100}
            className="h-11 w-auto object-contain md:h-12"
            decoding="async"
          />
        </NavLink>

        <nav aria-label="Primary" className="hidden min-w-0 items-center xl:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'whitespace-nowrap rounded-md px-1.5 py-2 text-[13px] font-medium transition-colors xl:px-2',
                  isActive ? 'text-ink' : 'text-secondary hover:text-ink',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-1.5 xl:flex">
          <a
            href={`tel:${site.phones[0].tel}`}
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-md px-2 text-[13px] font-medium text-ink hover:bg-muted focus-visible:outline-focus"
          >
            <Phone className="size-4" aria-hidden />
            Call Now
          </a>
          <ButtonLink
            to="/contact?intent=enquiry"
            size="sm"
            className="whitespace-nowrap px-3 text-[13px]"
          >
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
        <div id="mobile-nav" className="border-t border-border bg-page xl:hidden">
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
