import {
  ContactBand,
  FeaturedProducts,
  HorizontalSpaces,
  ProjectsGrid,
  RoomTicker,
  SketchToRoom,
  Speciality,
  Testimonials,
  TrustBar,
} from '@/components/sections'

/** Order follows the Website Content Brief: hero → highlights → what we do → speciality → products → projects → testimonials → CTA. */
export function HomePage() {
  return (
    <>
      <SketchToRoom />
      <RoomTicker />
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
