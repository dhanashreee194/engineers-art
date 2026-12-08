/**
 * Prefix public asset paths for GitHub Pages (`/engineers-art/`) and local (`/`).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  const normalized = path.replace(/^\//, '')
  return `${base}${normalized}`
}

export const site = {
  name: 'Artistic Engineers',
  tagline: 'We Create Smart Interiors for Smart People.',
  promise: 'Beautiful Designs. Smart Functionality. Maximum Space Utilization.',
  descriptor: 'Smart Furniture & Interior Solutions',
  expertise: [
    'Smart & Space-Saving Furniture',
    'Interior Design & Execution',
    'Exterior Solutions',
    'Home & Office Renovation',
  ],
  phoneDisplay: '+91-87665 26860',
  phoneTel: '+918766526860',
  phones: [
    { display: '+91 96075 59329', tel: '+919607559329' },
    { display: '+91 87665 26860', tel: '+918766526860' },
  ],
  email: 'sales@artisticengineers.in',
  whatsapp: '918766526860',
  address:
    '1, Kothari Plaza, Near Bali Maharaj Mandir, Mumbai Agra Highway, Panchavati, Nashik-422003, Maharashtra (India)',
  established: 2018,
  city: 'Nashik',
  /** Logo from the live main branch — light header */
  logoLight: assetUrl('images/brand/logo-light.png'),
  /** Logo from the live main branch — dark footer */
  logoDark: assetUrl('images/brand/logo-dark.png'),
  socials: [
    {
      label: 'Instagram' as const,
      href: 'https://www.instagram.com/artisticengineers/',
    },
    {
      label: 'Facebook' as const,
      href: 'https://www.facebook.com/ArtisticEngineers',
    },
    {
      label: 'YouTube' as const,
      href: 'https://www.youtube.com/@artisticengineers5659',
    },
  ],
} as const

/**
 * First-party local imagery (unique — not the shared stock TV-wall render).
 * Served from /public/images.
 */
export const media = {
  hero: assetUrl('images/hero-bedroom.jpg'),
  living: assetUrl('images/hero-living.jpg'),
  about: assetUrl('images/space-lounge.jpg'),
  plant: assetUrl('images/space-kitchen.jpg'),
  quality: assetUrl('images/space-office.jpg'),
  workshop: assetUrl('images/space-suite.jpg'),
  exterior: assetUrl('images/space-office.jpg'),
  interior: assetUrl('images/space-living.jpg'),
  bedroom: assetUrl('images/space-bedroom.jpg'),
  bath: assetUrl('images/space-bath.jpg'),
} as const
