import { assetUrl, media, site } from '@/content/site'

export const homeHero = {
  eyebrow: `${site.descriptor} · ${site.city}`,
  title: site.tagline,
  promise: site.promise,
  /**
   * Hero video (10–15s interior walkthrough — folding furniture, hidden storage).
   * Drop the file at public/videos/hero.mp4 and set this to assetUrl('videos/hero.mp4').
   * Until then the poster image is shown.
   */
  video: null as string | null,
  description:
    'Transform your spaces with intelligent furniture, innovative space-saving solutions and beautiful interior designs. From smart furniture to complete interior, exterior and renovation solutions, we make every space more functional, beautiful and meaningful.',
  expertise: site.expertise,
  primaryCta: { label: 'Explore Our Products', href: '/products' },
  secondaryCta: { label: 'Get Free Consultation', href: '/contact?intent=enquiry' },
  image: {
    src: media.hero,
    alt: 'Modern bedroom interior with smart furniture and soft finishes',
  },
} as const

/**
 * Company highlights from the brief.
 * TODO(client): confirm these figures are accurate before launch.
 */
export const trustStats = [
  { value: '100+', label: 'Completed Sites' },
  { value: '1,000+', label: 'Happy Customers' },
  { value: '1 Lakh+', label: 'Sq. Ft. Transformed' },
  { value: '10,000+', label: 'Products Sold' },
] as const

export const whatWeDo = {
  eyebrow: 'What we do',
  title: 'Smart solutions for every space',
  items: [
    {
      title: 'Smart Furniture',
      body: 'Intelligent, folding, multifunctional and space-saving furniture.',
      image: assetUrl('images/brief/smart-furniture.jpg'),
      href: '/products',
      code: '01',
    },
    {
      title: 'Interior Solutions',
      body: 'Beautiful and functional interiors for homes and offices.',
      image: assetUrl('images/brief/interior.jpg'),
      href: '/services',
      code: '02',
    },
    {
      title: 'Exterior Solutions',
      body: 'Enhancing the appearance and functionality of spaces.',
      image: assetUrl('images/brief/exterior.jpg'),
      href: '/services',
      code: '03',
    },
    {
      title: 'Renovation Solutions',
      body: 'Transforming existing spaces into better living environments.',
      image: assetUrl('images/brief/renovation.jpg'),
      href: '/services',
      code: '04',
    },
  ],
} as const

export const speciality = {
  eyebrow: 'Our speciality',
  title: 'Smart Furniture. Smarter Living.',
  body: 'Why compromise on space when you can make every inch count? At ARTISTIC ENGINEERS, we specialize in innovative furniture solutions designed to maximize space, improve functionality and enhance everyday living.',
  points: [
    'Space-Saving Designs',
    'Multifunctional Utility',
    'Hidden Storage Solutions',
    'Modern Aesthetics',
    'Practical Functionality',
  ],
  image: {
    src: assetUrl('images/brief/hidden-storage.jpg'),
    alt: 'Hidden storage furniture with a fold-down panel',
  },
  cta: { label: 'View Smart Furniture', href: '/products' },
} as const

export const featuredProductsSection = {
  eyebrow: 'Folding furniture · Multipurpose furniture',
  title: 'More Utility. Less Space. Smarter Living.',
  cta: { label: 'View All Products', href: '/products' },
} as const

/** Reused by the Why Choose Us page (see WhyUs section). */
export const whyUs = {
  eyebrow: 'Why us',
  title: 'More Than Furniture. We Create Intelligent Solutions.',
  description:
    'Choosing the right furniture and interior partner makes all the difference. At ARTISTIC ENGINEERS, we focus on combining aesthetics, functionality and smart space utilization.',
  items: [
    {
      title: 'Smart Space Utilization',
      body: 'We create solutions that help you make the most of every available space.',
      image: assetUrl('images/brief/interior.jpg'),
    },
    {
      title: 'Multifunctional Furniture',
      body: 'One product. Multiple uses. More value for your space.',
      image: assetUrl('images/brief/centre-table.jpg'),
    },
    {
      title: 'Innovative Designs',
      body: 'Practical designs that combine creativity with everyday functionality.',
      image: assetUrl('images/brief/wall-desk.jpg'),
    },
    {
      title: 'Hidden Storage Solutions',
      body: 'Smart storage ideas that help maintain clean and organized spaces.',
      image: assetUrl('images/brief/hidden-storage.jpg'),
    },
    {
      title: 'Customized Solutions',
      body: 'Solutions designed around your specific space and requirements.',
      image: assetUrl('images/brief/side-table-dressing.jpg'),
    },
    {
      title: 'Quality & Commitment',
      body: 'We focus on quality workmanship, practical execution and customer satisfaction.',
      image: assetUrl('images/brief/shoe-rack.jpg'),
    },
  ],
  cta: { label: 'Get Free Consultation', href: '/contact?intent=enquiry' },
} as const

/** Project categories shown on the home page and the Projects page. */
export const featuredProjects = {
  eyebrow: 'Our projects',
  title: 'Real Spaces. Real Transformations.',
  description:
    'Every project reflects our commitment to intelligent design, quality workmanship and customer satisfaction.',
  items: [
    { slug: 'living-room', title: 'Living Room', image: assetUrl('images/brief/living.jpg') },
    { slug: 'bedroom', title: 'Bedroom', image: assetUrl('images/brief/bedroom.jpg') },
    { slug: 'modular-kitchen', title: 'Modular Kitchen', image: assetUrl('images/brief/kitchen.jpg') },
    { slug: 'wardrobe', title: 'Wardrobe', image: assetUrl('images/brief/wardrobe.jpg') },
    { slug: 'office-interior', title: 'Office Interior', image: assetUrl('images/brief/office.jpg') },
    { slug: 'renovation-projects', title: 'Renovation Projects', image: assetUrl('images/brief/renovation.jpg') },
  ],
  cta: { label: 'View All Projects', href: '/projects' },
} as const

/**
 * Testimonials carried over from the existing site.
 * TODO(client): brief says use only real, permitted testimonials — confirm these.
 */
export const testimonials = {
  eyebrow: 'Testimonials',
  title: 'What our customers say',
  items: [
    {
      name: 'Krishna Handge',
      quote:
        'I am using the product of Artistic Engineers — good quality product, great service.',
    },
    {
      name: 'Shailesh Jadhav',
      quote:
        'One of the best furniture manufacturers. Top-notch service and professional behaviour. They deliver what they promise.',
    },
    {
      name: 'Pravin Bhile',
      quote:
        'The best furniture and personalised service make Artistic Engineers unique.',
    },
  ],
  cta: { label: 'Get Free Consultation', href: '/contact?intent=enquiry' },
} as const

export const contactBand = {
  title: 'Ready to Transform Your Space?',
  description:
    "Let's create a space that is beautiful, functional and intelligently designed. Whether you need smart furniture, complete interiors or renovation solutions, ARTISTIC ENGINEERS is here to help. Let's Build Your Dream Space Together.",
  primaryCta: { label: 'Get In Touch Today', href: '/contact' },
  secondaryCta: {
    label: 'WhatsApp',
    href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Artistic Engineers, I would like to enquire about smart furniture / interiors.')}`,
  },
} as const
