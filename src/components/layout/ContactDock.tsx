import { Link } from 'react-router-dom'
import { MessageCircle, Phone } from 'lucide-react'
import { site } from '@/content/site'

const WHATSAPP_URL = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  'Hi Artistic Engineers, I would like to enquire about smart furniture / interiors.',
)}`

/**
 * Brief: WhatsApp and Call Now must be visible on every page.
 * Mobile: bottom bar. Desktop: floating dock bottom-right.
 */
export function ContactDock() {
  return (
    <>
      {/* Mobile bottom bar */}
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-border bg-white/95 backdrop-blur md:hidden"
      >
        <a
          href={`tel:${site.phones[0].tel}`}
          className="flex h-14 items-center justify-center gap-2 text-sm font-medium text-ink focus-visible:outline-focus"
        >
          <Phone className="size-4" aria-hidden />
          Call Now
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-2 bg-[#25D366] text-sm font-medium text-white focus-visible:outline-focus"
        >
          <MessageCircle className="size-4" aria-hidden />
          WhatsApp
        </a>
        <Link
          to="/contact?intent=enquiry"
          className="flex h-14 items-center justify-center bg-ink text-sm font-medium text-white focus-visible:outline-focus"
        >
          Enquire
        </Link>
      </nav>

      {/* Desktop floating dock */}
      <div className="fixed bottom-6 right-6 z-50 hidden flex-col items-end gap-3 md:flex">
        <a
          href={`tel:${site.phones[0].tel}`}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-white px-5 text-sm font-medium text-ink shadow-md transition hover:border-gold focus-visible:outline-focus"
        >
          <Phone className="size-4" aria-hidden />
          Call Now
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-medium text-white shadow-md transition hover:brightness-105 focus-visible:outline-focus"
        >
          <MessageCircle className="size-5" aria-hidden />
          WhatsApp
        </a>
      </div>
    </>
  )
}
