import { assetUrl, media, site } from '@/content/site'

export const aboutPage = {
  hero: {
    title: 'About ARTISTIC ENGINEERS',
    description: 'Engineering Smart Spaces. Creating Better Living.',
  },
  story: {
    title: 'Our story',
    body: [
      'ARTISTIC ENGINEERS is a Nashik-based Smart Furniture and Interior Solutions company specializing in innovative space-saving furniture, interior design, exterior solutions and renovation.',
      'We believe that every space has greater potential when designed intelligently.',
      'Our approach combines creative design, practical engineering and functional furniture solutions to transform ordinary spaces into beautiful, organized and efficient environments.',
      'From a single smart furniture product to complete interior transformations, we focus on delivering solutions that add real value to everyday living.',
    ],
  },
  vision: {
    title: 'Our Vision',
    body: "To become India's Premier Smart Furniture Powerhouse by 12th October 2040.",
  },
  mission: {
    title: 'Our Mission',
    body: 'To create innovative, functional and accessible furniture solutions that maximize space utilization and improve the quality of everyday living.',
  },
  philosophy: {
    title: 'Our Philosophy',
    body: 'Beautiful Designs. Smart Functionality. Maximum Utility.',
  },
  values: [
    { title: 'Innovation' },
    { title: 'Quality' },
    { title: 'Customer Satisfaction' },
    { title: 'Commitment' },
    { title: 'Transparency' },
    { title: 'Continuous Improvement' },
  ],
  image: media.about,
} as const

export const productsPage = {
  hero: {
    title: 'Explore Our Smart Furniture Collection',
    subtitle: 'More Utility. Less Space. Smarter Living.',
    description:
      'Discover innovative furniture designed to make your spaces more functional, organized and beautiful. Our collection features space-saving, folding and multifunctional furniture solutions with intelligent storage options. Every product is thoughtfully designed to offer maximum utility without compromising on style.',
  },
} as const

export const servicesPage = {
  hero: {
    title: 'Our Services',
    subtitle: 'Complete Solutions for Every Space.',
    description:
      'At ARTISTIC ENGINEERS, we offer thoughtfully designed solutions for residential and commercial spaces.',
  },
  items: [
    {
      title: 'Interior Solutions',
      body: 'We design and execute beautiful, functional and personalized interiors that reflect your lifestyle and maximize the potential of your space.',
      list: [
        'Living Room Interiors',
        'Bedroom Interiors',
        'Modular Kitchen',
        'Wardrobes',
        'TV Units',
        'Office Interiors',
        'Customized Furniture',
      ],
      image: assetUrl('images/brief/interior.jpg'),
    },
    {
      title: 'Exterior Solutions',
      body: "Enhance the appearance, functionality and overall appeal of your property's exterior with practical and aesthetically designed solutions.",
      list: [],
      image: assetUrl('images/brief/exterior.jpg'),
    },
    {
      title: 'Renovation Solutions',
      body: 'Give your existing space a fresh identity through intelligent planning, modern designs and functional upgrades. Our renovation solutions focus on improving usability, appearance and comfort.',
      list: [],
      image: assetUrl('images/brief/renovation.jpg'),
    },
    {
      title: 'Smart Furniture Solutions',
      body: 'We design innovative folding, multifunctional and space-saving furniture that helps you make the most of every square foot.',
      list: [],
      image: assetUrl('images/brief/smart-furniture.jpg'),
    },
  ],
  cta: {
    title: "Let's Discuss Your Requirements and Create the Right Solution.",
    label: 'Get Free Consultation',
    href: '/contact?intent=enquiry',
  },
} as const

export const projectsPage = {
  hero: {
    title: 'Our Projects',
    subtitle: 'Real Spaces. Real Transformations.',
    description:
      'Every project reflects our commitment to intelligent design, quality workmanship and customer satisfaction. Explore our completed residential and commercial projects and discover how ARTISTIC ENGINEERS transforms spaces into functional and beautiful environments.',
  },
  categories: [
    { title: 'Complete Home Interiors', image: assetUrl('images/brief/interior.jpg') },
    { title: 'Modular Kitchens', image: assetUrl('images/brief/kitchen.jpg') },
    { title: 'Living Room Designs', image: assetUrl('images/brief/living.jpg') },
    { title: 'Bedroom & Wardrobes', image: assetUrl('images/brief/bedroom.jpg') },
    { title: 'Office Interiors', image: assetUrl('images/brief/office.jpg') },
    { title: 'Smart Furniture Installations', image: assetUrl('images/brief/folding-study-table.jpg') },
    { title: 'Exterior Projects', image: assetUrl('images/brief/exterior-house.jpg') },
    { title: 'Renovation Projects', image: assetUrl('images/brief/renovation.jpg') },
  ],
  detailsShown: [
    'Project Name',
    'Location',
    'Type of Project',
    'Before & After Photos',
    'Completed Work Photos',
    'Short Project Description',
    'Video (if available)',
  ],
  items: [
    {
      name: 'Complete Home Interior',
      location: 'Nashik',
      type: 'Interior',
      description:
        'A full-home interior planned for daily living — living room, kitchen and bedrooms working as one organised space.',
      before: assetUrl('images/brief/renovation.jpg'),
      after: assetUrl('images/brief/interior.jpg'),
    },
    {
      name: 'Modular Kitchen',
      location: 'Nashik',
      type: 'Interior',
      description:
        'A modular kitchen laid out for storage, cooking and a clean, easy-to-maintain finish.',
      before: assetUrl('images/brief/living.jpg'),
      after: assetUrl('images/brief/kitchen.jpg'),
    },
    {
      name: 'Living Room',
      location: 'Nashik',
      type: 'Interior',
      description:
        'A living room with space-saving furniture, hidden storage and a layout that feels open.',
      before: assetUrl('images/brief/office.jpg'),
      after: assetUrl('images/brief/living.jpg'),
    },
    {
      name: 'Bedroom & Wardrobe',
      location: 'Nashik',
      type: 'Interior',
      description:
        'A calm bedroom with wardrobe storage planned around the room, not against it.',
      before: assetUrl('images/brief/side-table-dressing.jpg'),
      after: assetUrl('images/brief/bedroom.jpg'),
    },
    {
      name: 'Office Interior',
      location: 'Nashik',
      type: 'Interior',
      description:
        'A compact office interior with desks, storage and a layout that supports focused work.',
      before: assetUrl('images/brief/wall-desk.jpg'),
      after: assetUrl('images/brief/office.jpg'),
    },
    {
      name: 'Smart Furniture Installation',
      location: 'Nashik',
      type: 'Smart Furniture',
      description:
        'Folding and multifunctional furniture installed to free floor space without losing a proper work surface.',
      before: assetUrl('images/brief/folding-study-table.jpg'),
      after: assetUrl('images/brief/smart-furniture.jpg'),
    },
    {
      name: 'Exterior Project',
      location: 'Nashik',
      type: 'Exterior',
      description:
        'Exterior work that improves the look and usefulness of the property from the street and the sit-out.',
      before: assetUrl('images/brief/exterior.jpg'),
      after: assetUrl('images/brief/exterior-house.jpg'),
    },
    {
      name: 'Home Renovation',
      location: 'Nashik',
      type: 'Renovation',
      description:
        'A renovation that updates an existing kitchen and living area for better usability, light and finish.',
      before: assetUrl('images/brief/kitchen.jpg'),
      after: assetUrl('images/brief/renovation.jpg'),
    },
  ],
} as const

export const whyChoosePage = {
  hero: {
    title: 'Why Choose ARTISTIC ENGINEERS?',
    subtitle: 'More Than Furniture. We Create Intelligent Solutions.',
  },
  promise: {
    title: 'Our Promise',
    body: site.promise,
  },
} as const

export const contactPage = {
  hero: {
    title: "Let's Connect",
    subtitle: 'Your Dream Space Starts With a Conversation.',
    description:
      'Looking for smart furniture, beautiful interiors, exterior solutions or home renovation? We would love to understand your requirements and help you find the right solution.',
  },
  card: {
    name: 'ARTISTIC ENGINEERS',
    services: 'Interior | Exterior | Renovation | Smart Furniture',
    location: 'Nashik, Maharashtra, India',
  },
  form: {
    title: 'Get In Touch',
    description:
      'Have a project in mind? Share your details with us and our team will get in touch with you.',
  },
  faqs: [
    {
      title: 'What information helps you respond faster?',
      content:
        'The type of space, approximate size, your requirement (Interior / Exterior / Renovation / Smart Furniture), location and timeline.',
    },
    {
      title: 'Do you customize solutions?',
      content:
        'Yes. We design customized solutions around your specific space and requirements.',
    },
    {
      title: 'Can we visit?',
      content:
        'Yes. Contact us to schedule a discussion at our Nashik location.',
    },
  ],
} as const