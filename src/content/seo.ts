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
    title: 'Folding Furniture & Multipurpose Furniture in Nashik | Artistic Engineers',
    description:
      'Artistic Engineers creates smart interiors for smart people — folding furniture, multipurpose furniture, space-saving storage, interiors and home renovation in Nashik.',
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
  '/admin': {
    title: 'Admin | Artistic Engineers',
    description: 'Content management for Artistic Engineers is not public.',
    path: '/admin',
    noindex: true,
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
    const slug = pathname.replace('/products/', '')
    const label = slug
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ')
    return {
      title: `${label} | Folding & Multipurpose Furniture, Nashik`,
      description: `${label} from Artistic Engineers — folding furniture and multipurpose furniture made in Nashik. Enquire for size, finish and colour.`,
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
