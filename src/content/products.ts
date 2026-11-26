import { assetUrl } from '@/content/site'

/**
 * Product catalogue from the Website Content Brief.
 * Images are placeholders (stock) until real product photography is supplied.
 * Optional fields render on the detail page only when present — nothing is invented.
 */
export type Product = {
  slug: string
  name: string
  summary: string
  image: string
  gallery: readonly string[]
  highlights: readonly string[]
  uses?: readonly string[]
  dimensions?: string
  material?: string
  colours?: readonly string[]
}

export const products: readonly Product[] = [
  {
    slug: 'folding-study-table',
    name: 'Folding Study Table',
    summary:
      'A smart folding workstation designed to create a comfortable study space while saving valuable floor space.',
    image: assetUrl('images/space-office.jpg'),
    gallery: [assetUrl('images/space-office.jpg'), assetUrl('images/space-suite.jpg')],
    highlights: ['Folding design', 'Saves floor space', 'Comfortable study setup'],
    uses: ['Study table', 'Compact workstation'],
  },
  {
    slug: 'centre-table-cum-dining-table',
    name: 'Centre Table Cum Dining Table',
    summary:
      'A multifunctional table that transforms from a stylish centre table into a practical dining solution.',
    image: assetUrl('images/space-living.jpg'),
    gallery: [assetUrl('images/space-living.jpg'), assetUrl('images/hero-living.jpg')],
    highlights: ['Two tables in one', 'Multifunctional', 'Stylish design'],
    uses: ['Centre table', 'Dining table'],
  },
  {
    slug: 'side-table-cum-dressing-table-cum-study-table',
    name: 'Side Table Cum Dressing Table Cum Study Table',
    summary: 'Three useful functions combined in one compact furniture solution.',
    image: assetUrl('images/space-bedroom.jpg'),
    gallery: [assetUrl('images/space-bedroom.jpg'), assetUrl('images/hero-bedroom.jpg')],
    highlights: ['Three functions in one', 'Compact footprint'],
    uses: ['Side table', 'Dressing table', 'Study table'],
  },
  {
    slug: 'side-table-with-hidden-storage',
    name: 'Side Table With Hidden Storage',
    summary:
      'A stylish side table with smart concealed storage to keep everyday essentials organized.',
    image: assetUrl('images/space-lounge.jpg'),
    gallery: [assetUrl('images/space-lounge.jpg'), assetUrl('images/space-living.jpg')],
    highlights: ['Concealed storage', 'Keeps essentials organized', 'Stylish design'],
    uses: ['Side table', 'Hidden storage'],
  },
  {
    slug: 'wall-desk',
    name: 'Wall Desk',
    summary:
      'A compact wall-mounted workstation designed for laptops and everyday work essentials.',
    image: assetUrl('images/space-suite.jpg'),
    gallery: [assetUrl('images/space-suite.jpg'), assetUrl('images/space-office.jpg')],
    highlights: ['Wall-mounted', 'Compact workstation', 'Designed for laptops'],
    uses: ['Work from home', 'Everyday work essentials'],
  },
  {
    slug: 'designer-shoe-rack',
    name: 'Designer Shoe Rack',
    summary: 'Functional and stylish shoe storage solutions for organized entrances.',
    image: assetUrl('images/space-kitchen.jpg'),
    gallery: [assetUrl('images/space-kitchen.jpg'), assetUrl('images/space-bath.jpg')],
    highlights: ['Functional storage', 'Stylish design', 'Organized entrances'],
    uses: ['Entrance shoe storage'],
  },
] as const

export function getProduct(slug: string | undefined) {
  return products.find((p) => p.slug === slug)
}
