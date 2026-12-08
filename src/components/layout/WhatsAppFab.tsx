import { MessageCircle } from 'lucide-react'
import { site } from '@/content/site'

const WHATSAPP_URL =
  `https://wa.me/${site.whatsapp}?text=` +
  encodeURIComponent('Hi Artistic Engineers, I would like to enquire about smart furniture / interiors.')

export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 z-[60] inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-on-maroon shadow-md transition hover:brightness-105 focus-visible:outline-focus md:bottom-6"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  )
}
