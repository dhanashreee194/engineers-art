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
  uses: readonly string[]
  dimensions: string
  material: string
  colours: readonly string[]
}

export const products: readonly Product[] = [
  {
    slug: 'folding-study-table',
    name: 'Folding Study Table',
    summary:
      'A smart folding workstation designed to create a comfortable study space while saving valuable floor space.',
    image: assetUrl('images/brief/folding-study-table.jpg'),
    gallery: [
      assetUrl('images/brief/folding-study-table.jpg'),
      assetUrl('images/brief/wall-desk.jpg'),
      assetUrl('images/brief/side-table-dressing.jpg'),
      assetUrl('images/brief/smart-furniture.jpg'),
    ],
    highlights: [
      'Folding design that tucks away when not in use',
      'Saves valuable floor space in compact rooms',
      'Comfortable study and laptop setup',
      'Fits bedrooms, hostels and home offices',
    ],
    uses: [
      'Study table',
      'Laptop workstation',
      'Homework desk',
      'Guest-room writing table',
      'Folds away to free the floor',
    ],
    dimensions: 'Custom sizes to suit your wall and chair height — share measurements on enquiry',
    material: 'Engineered wood with a durable laminate or veneer finish',
    colours: ['Natural oak', 'Walnut', 'White laminate'],
  },
  {
    slug: 'centre-table-cum-dining-table',
    name: 'Centre Table Cum Dining Table',
    summary:
      'A multifunctional table that transforms from a stylish centre table into a practical dining solution.',
    image: assetUrl('images/brief/centre-table.jpg'),
    gallery: [
      assetUrl('images/brief/centre-table.jpg'),
      assetUrl('images/brief/living.jpg'),
      assetUrl('images/brief/interior.jpg'),
      assetUrl('images/brief/renovation.jpg'),
    ],
    highlights: [
      'Transforms from a centre table into a dining surface',
      'Storage for dining and living essentials',
      'Designed for compact living rooms',
    ],
    uses: [
      'Centre table',
      'Dining table',
      'Coffee table with storage',
      'Hosting a small meal',
    ],
    dimensions: 'Custom sizes to suit your living room — share measurements on enquiry',
    material: 'Engineered wood with a durable laminate or veneer finish',
    colours: ['Walnut', 'Natural oak', 'Two-tone'],
  },
  {
    slug: 'side-table-cum-dressing-table-cum-study-table',
    name: 'Side Table Cum Dressing Table Cum Study Table',
    summary: 'Three useful functions combined in one compact furniture solution.',
    image: assetUrl('images/brief/side-table-dressing.jpg'),
    gallery: [
      assetUrl('images/brief/side-table-dressing.jpg'),
      assetUrl('images/brief/bedroom.jpg'),
      assetUrl('images/brief/folding-study-table.jpg'),
      assetUrl('images/brief/wall-desk.jpg'),
    ],
    highlights: [
      'Three useful functions in one compact unit',
      'Saves the floor space of three separate pieces',
      'Fits bedrooms and studio apartments',
    ],
    uses: [
      'Side table',
      'Dressing table',
      'Study table',
      'Laptop desk',
      'Bedside storage',
    ],
    dimensions: 'Custom sizes to suit your bedroom — share measurements on enquiry',
    material: 'Engineered wood with a durable laminate or veneer finish',
    colours: ['Natural oak', 'Walnut', 'White laminate'],
  },
  {
    slug: 'side-table-with-hidden-storage',
    name: 'Side Table With Hidden Storage',
    summary:
      'A stylish side table with smart concealed storage to keep everyday essentials organized.',
    image: assetUrl('images/brief/side-table-storage.jpg'),
    gallery: [
      assetUrl('images/brief/side-table-storage.jpg'),
      assetUrl('images/brief/hidden-storage.jpg'),
      assetUrl('images/brief/shoe-rack.jpg'),
      assetUrl('images/brief/centre-table.jpg'),
    ],
    highlights: [
      'Smart concealed storage for everyday essentials',
      'Keeps the room looking clean',
      'Works as a side table in living rooms and bedrooms',
    ],
    uses: [
      'Side table',
      'Hidden storage',
      'Bedside organiser',
      'Remote and gadget hideaway',
    ],
    dimensions: 'Custom sizes to suit your sofa or bed height — share measurements on enquiry',
    material: 'Engineered wood with a durable laminate or veneer finish',
    colours: ['Natural oak', 'Walnut'],
  },
  {
    slug: 'wall-desk',
    name: 'Wall Desk',
    summary:
      'A compact wall-mounted workstation designed for laptops and everyday work essentials.',
    image: assetUrl('images/brief/wall-desk.jpg'),
    gallery: [
      assetUrl('images/brief/wall-desk.jpg'),
      assetUrl('images/brief/folding-study-table.jpg'),
      assetUrl('images/brief/office.jpg'),
      assetUrl('images/brief/smart-furniture.jpg'),
    ],
    highlights: [
      'Wall-mounted so the floor stays clear',
      'Compact workstation for laptops',
      'Everyday work essentials within reach',
    ],
    uses: [
      'Work-from-home desk',
      'Laptop station',
      'Study nook',
      'Folds or mounts to free the room',
    ],
    dimensions: 'Custom sizes to suit your wall — share measurements on enquiry',
    material: 'Engineered wood with a durable laminate or veneer finish',
    colours: ['Natural oak', 'White laminate'],
  },
  {
    slug: 'designer-shoe-rack',
    name: 'Designer Shoe Rack',
    summary: 'Functional and stylish shoe storage solutions for organized entrances.',
    image: assetUrl('images/brief/shoe-rack.jpg'),
    gallery: [
      assetUrl('images/brief/shoe-rack.jpg'),
      assetUrl('images/brief/hidden-storage.jpg'),
      assetUrl('images/brief/side-table-storage.jpg'),
      assetUrl('images/brief/living.jpg'),
    ],
    highlights: [
      'Functional shoe storage for organised entrances',
      'Stylish design that sits in the foyer',
      'Keeps footwear off the floor',
    ],
    uses: [
      'Entrance shoe storage',
      'Foyer organiser',
      'Apartment doorway rack',
      'Hidden footwear storage',
    ],
    dimensions: 'Custom sizes to suit your entrance — share measurements on enquiry',
    material: 'Engineered wood with a durable laminate or veneer finish',
    colours: ['Natural oak', 'Walnut', 'White laminate'],
  },
] as const

export function getProduct(slug: string | undefined) {
  return products.find((p) => p.slug === slug)
}
