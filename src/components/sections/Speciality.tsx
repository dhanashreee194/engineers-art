import { ButtonLink } from '@/components/ui/ButtonLink'
import { Heading } from '@/components/ui/Heading'
import { Media } from '@/components/ui/Media'
import { Section } from '@/components/ui/Section'
import { Text } from '@/components/ui/Text'
import { FadeIn, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { speciality } from '@/content/home'

export function Speciality() {
  const { eyebrow, title, body, points, image, cta } = speciality
  return (
    <Section aria-labelledby="speciality-heading">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <FadeIn className="lg:col-span-6">
          <Heading level={2} eyebrow={eyebrow} id="speciality-heading">
            {title}
          </Heading>
          <Text className="mt-4">{body}</Text>
          <Stagger className="mt-6 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <StaggerItem key={point}>
                <div className="border-t-2 border-copper-600 pt-3 font-display text-lg font-semibold text-primary">
                  {point}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <ButtonLink to={cta.href} variant="secondary" className="mt-8">
            {cta.label}
          </ButtonLink>
        </FadeIn>
        <FadeIn className="lg:col-span-6" delay={0.06}>
          <Media src={image.src} alt={image.alt} aspect="4/3" />
        </FadeIn>
      </div>
    </Section>
  )
}
