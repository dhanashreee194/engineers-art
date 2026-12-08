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

/** Opening animation and ticker from main; sections below carry the new brief copy. */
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
