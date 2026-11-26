import { FadeIn, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { trustStats } from '@/content/home'

export function TrustBar() {
  return (
    <Section tone="muted" className="!py-8 md:!py-10" aria-label="Company highlights">
      <Stagger className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {trustStats.map((stat) => (
          <StaggerItem key={stat.label}>
            <FadeIn>
              <p className="font-display text-3xl font-semibold text-primary md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.06em] text-subtle">
                {stat.label}
              </p>
            </FadeIn>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
