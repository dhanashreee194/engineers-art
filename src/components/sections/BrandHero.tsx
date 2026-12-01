import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { homeHero } from '@/content/home'
import { site } from '@/content/site'
import { easeOutExpo } from '@/lib/motion'

/**
 * Home hero — "We Create Smart Interiors for Smart People."
 * Full-bleed video when available, otherwise the poster image (see homeHero.video).
 */
export function BrandHero() {
  const { eyebrow, title, description, expertise, promise, image, video, primaryCta, secondaryCta } =
    homeHero
  const reduced = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Respect reduced motion: keep the poster, do not autoplay.
    if (!video || reduced) return
    videoRef.current?.play().catch(() => {})
  }, [video, reduced])

  return (
    <section
      aria-label={`${site.name} — ${site.tagline}`}
      className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-ink text-on-maroon"
    >
      {video && !reduced ? (
        <video
          ref={videoRef}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          src={video}
          poster={image.src}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        />
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          fetchPriority="high"
        />
      )}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/35"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink/80 to-transparent"
        aria-hidden
      />

      <div className="container-ae w-full pb-16 pt-32 md:pb-24">
        <motion.div
          className="max-w-2xl"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {eyebrow}
          </p>
          <h1 className="mt-5 font-display text-hero font-semibold tracking-tight text-on-maroon">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-on-maroon/85">{description}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Our expertise">
            {expertise.map((item) => (
              <li
                key={item}
                className="rounded-full border border-on-maroon/30 bg-ink/40 px-3 py-1 text-xs font-medium text-on-maroon/90 backdrop-blur-sm"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to={primaryCta.href} size="lg" className="!bg-gold !text-ink hover:!bg-white">
              {primaryCta.label}
            </ButtonLink>
            <ButtonLink
              to={secondaryCta.href}
              size="lg"
              variant="secondary"
              className="!border-on-maroon/60 !text-on-maroon hover:!bg-on-maroon hover:!text-ink"
            >
              {secondaryCta.label}
            </ButtonLink>
          </div>

          <p className="mt-8 font-display text-sm tracking-[0.04em] text-on-maroon/70">
            {promise}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
