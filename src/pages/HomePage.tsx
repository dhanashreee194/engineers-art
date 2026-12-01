import {
  BrandHero,
  ContactBand,
  FeaturedProducts,
  HorizontalSpaces,
  ProjectsGrid,
  Speciality,
  Testimonials,
  TrustBar,
} from '@/components/sections'

/** Order follows the Website Content Brief: hero → highlights → what we do → speciality → products → projects → why us → testimonials → CTA. */
export function HomePage() {
  return (
    <>
      <BrandHero />
      <TrustBar />
      <HorizontalSpaces />
      <Speciality />
      <FeaturedProducts />
      <ProjectsGrid />
      <Testimonials />
      <ContactBand />
    </>
  )
}
