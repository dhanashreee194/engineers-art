export const SITE_URL = 'https://dhanashreee194.github.io/engineers-art'

export type PageSeo = {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article' | 'product'
  noindex?: boolean
}

export const defaultOgImage = `${SITE_URL}/images/hero-bedroom.jpg`

/**
 * Per-page SEO. Keywords follow the brief: Smart Furniture Manufacturer in Nashik,
 * Space Saving Furniture in Nashik, Folding Furniture, Multipurpose Furniture,
 * Interior Designer in Nashik, Home Interior Solutions Nashik, Modular Kitchen Nashik,
 * Home Renovation Nashik, Customized Furniture Nashik.
 */
export const pageSeo: Record<string, PageSeo> = {
  '/': {
    title: 'Smart Furniture Manufacturer in Nashik | Artistic Engineers',
    description:
      'Artistic Engineers creates smart interiors for smart people — space-saving and folding furniture, interior design, exterior solutions and home renovation in Nashik. Get a free consultation.',
    path: '/',
  },
  '/about': {
    title: 'About Us | Smart Furniture & Interior Solutions, Nashik',
    description:
      'Artistic Engineers is a Nashik-based smart furniture and interior solutions company combining creative design, practical engineering and functional furniture.',
    path: '/about',
  },
  '/products': {
    title: 'Smart Furniture Collection | Space Saving Furniture in Nashik',
    description:
      'Explore folding, multifunctional and space-saving furniture with hidden storage — study tables, centre-cum-dining tables, wall desks and more from Artistic Engineers, Nashik.',
    path: '/products',
  },
  '/services': {
    title: 'Interior Designer in Nashik | Interior, Exterior & Renovation',
    description:
      'Home interior solutions in Nashik: living rooms, modular kitchens, wardrobes, TV units, office interiors, exterior solutions and home renovation by Artistic Engineers.',
    path: '/services',
  },
  '/projects': {
    title: 'Our Projects | Interiors, Kitchens & Renovation in Nashik',
    description:
      'Real spaces, real transformations. Explore completed home interiors, modular kitchens, wardrobes, office interiors and renovation projects by Artistic Engineers.',
    path: '/projects',
  },
  '/why-choose-us': {
    title: 'Why Choose Us | Smart, Customized Furniture & Interiors',
    description:
      'Smart space utilization, multifunctional furniture, hidden storage and customized solutions — see why customers choose Artistic Engineers in Nashik.',
    path: '/why-choose-us',
  },
  '/contact': {
    title: 'Contact Us | Free Consultation, Nashik | Artistic Engineers',
    description:
      'Get in touch for smart furniture, interiors, exterior solutions or home renovation in Nashik. Call, WhatsApp or send an enquiry to Artistic Engineers.',
    path: '/contact',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Artistic Engineers',
    description: 'How Artistic Engineers handles enquiry and contact information.',
    path: '/privacy-policy',
  },
  '/disclaimer': {
    title: 'Disclaimer | Artistic Engineers',
    description: 'Website content and service representation disclaimer.',
    path: '/disclaimer',
  },
  '/design-system': {
    title: 'Design System | Artistic Engineers',
    description: 'Internal design system gallery for the Artistic Engineers website.',
    path: '/design-system',
    noindex: true,
  },
}

export function resolvePageSeo(pathname: string): PageSeo {
  if (pageSeo[pathname]) return pageSeo[pathname]

  if (pathname.startsWith('/products/')) {
    return {
      title: 'Smart Furniture Product | Artistic Engineers, Nashik',
      description:
        'Smart, space-saving furniture from Artistic Engineers. Enquire for price, sizes, finish and colour options.',
      path: pathname,
      type: 'product',
    }
  }

  return {
    title: 'Artistic Engineers',
    description: pageSeo['/'].description,
    path: pathname,
  }
}
