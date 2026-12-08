import { cn } from '@/lib/cn'
import { site } from '@/content/site'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4V10c0-.6.4-1 1-1Z" />
    </svg>
  )
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M23 12.2s-.2-3.2-1-4.6c-.9-1.2-1.9-1.2-2.4-1.3C16.4 6 12 6 12 6s-4.4 0-7.6.3c-.5.1-1.5.1-2.4 1.3-.8 1.4-1 4.6-1 4.6S.8 16 .8 17.4c.2 1.6 1.6 2.5 2 2.8 1.5.8 6.2.8 9.2.8s7.7 0 9.2-.8c.4-.3 1.8-1.2 2-2.8.2-1.4.2-5.2.2-5.2ZM9.8 15.5v-6.6l6.3 3.3-6.3 3.3Z" />
    </svg>
  )
}

const icons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  YouTube: YoutubeIcon,
}

export function SocialLinks({
  className,
  tone = 'dark',
}: {
  className?: string
  tone?: 'dark' | 'light'
}) {
  const icon =
    tone === 'dark'
      ? 'border-on-maroon/25 text-on-maroon/80 hover:border-on-maroon hover:text-on-maroon'
      : 'border-border text-ink hover:border-ink'

  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {site.socials.map((item) => {
        const Icon = icons[item.label]
        return (
          <li key={item.label}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-full border transition',
                icon,
              )}
            >
              <Icon />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
