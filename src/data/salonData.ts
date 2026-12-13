export type ServiceAudience = 'women' | 'men';

export interface ServiceCategory {
  id: string;
  name: string;
  subtitle?: string;
  items: string[];
}

export interface OpeningHourRow {
  day: string;
  hours: string;
  isClosed?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  shapeClass: string;
  aspectClass: string;
}

export interface ExperiencePillar {
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  targetSection: string;
  targetAudience?: ServiceAudience;
  targetCategoryId?: string;
}

export const SALON_INFO = {
  name: 'Hair & Glow Salon & Spa',
  shortName: 'Hair & Glow',
  tagline: 'Feel Beautiful. Look Confident. Glow Always.',
  location: 'Belagavi, Karnataka, India',
  phoneDisplay: '95900 22222',
  phoneRaw: '9590022222',
  telHref: 'tel:+919590022222',
  whatsappBase: 'https://wa.me/919590022222',
  instagramUrl: 'https://www.instagram.com/hair_glow_bgm/',
  instagramHandle: '@hair_glow_bgm',
  googleMapsUrl: 'https://maps.app.goo.gl/5w7F4TU8vDmkXKKN7',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.3!2d74.5020849!3d15.8375186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf673c62734e5f%3A0xa02d9ffd1ee298b0!2sHair%20%26%20Glow!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  googleRating: '4.8',
  googleReviewCount: 519,
  logoSrc: '/assets/aistudio/HAIR___GLOW_A__1__b429db51.png',
  heroImageSrc: '/src/assets/images/hero_luxury_hair_campaign_1797142481005.jpg',
  aboutImageSrc: '/assets/aistudio/11_e9bbd9a7.webp',
} as const;

/**
 * Editable salon opening hours.
 * Update any day's timing here and it updates everywhere on the site.
 */
export const OPENING_HOURS: OpeningHourRow[] = [
  {day: 'Sunday', hours: '10:30 AM – 8:30 PM'},
  {day: 'Monday', hours: 'Closed', isClosed: true},
  {day: 'Tuesday', hours: '10:30 AM – 8:30 PM'},
  {day: 'Wednesday', hours: '10:30 AM – 8:30 PM'},
  {day: 'Thursday', hours: '10:30 AM – 8:30 PM'},
  {day: 'Friday', hours: '10:30 AM – 8:30 PM'},
  {day: 'Saturday', hours: '10:30 AM – 8:30 PM'},
];

export const ABOUT_HIGHLIGHTS: string[] = [
  'Expert Hair Styling',
  'Advanced Hair Treatments',
  'Hydra Facial',
  'Premium Beauty Services',
  'Professional Care',
  'Relaxing Spa Experience',
];

export const WOMENS_SERVICES: ServiceCategory[] = [
  {
    id: 'w-threading',
    name: 'Threading',
    items: ['Eyebrows', 'Upper Lips', 'Chin', 'Forehead', 'Sidelocks', 'Full Face'],
  },
  {
    id: 'w-haircut',
    name: 'Haircut',
    items: ['Flick Cut', 'Basic Haircut', 'Advanced Haircut', 'Creative Haircut', 'Kids Haircut'],
  },
  {
    id: 'w-styling',
    name: 'Styling',
    items: ['Hair Wash & Blow Dry', 'Curls', 'Ironing', 'Tongs'],
  },
  {
    id: 'w-hair-spa',
    name: 'Hair Spa',
    items: ['Hair Spa', 'Deluxe Hair Spa', 'Morocco Hair Spa', 'Shea Butter Hair Spa'],
  },
  {
    id: 'w-scalp-treatment',
    name: 'Scalp Treatment',
    items: ['Dandruff Treatment', 'Hairfall Treatment', 'Olaplex Treatment'],
  },
  {
    id: 'w-hair-colour',
    name: 'Hair Colour',
    items: ['Root Touchup', 'Global Hair Colour', 'Ombre', 'Balayage', 'Highlights'],
  },
  {
    id: 'w-head-massage',
    name: 'Head Massage — 20 Minutes',
    items: ['Coconut Oil', 'Almond Oil', 'Argan Oil'],
  },
  {
    id: 'w-permanent-hair-treatment',
    name: 'Permanent Hair Treatment',
    items: ['Smoothening', 'Keratin', 'Botox', 'Nano Plastia'],
  },
  {
    id: 'w-relaxing-oil-massage',
    name: 'Relaxing Oil Massage',
    items: ['Face Massage', 'Foot Massage', 'Back Massage'],
  },
  {
    id: 'w-body-therapy',
    name: 'Body Therapy',
    items: ['Body Massage', 'Body Polishing'],
  },
  {
    id: 'w-manicure',
    name: 'Manicure',
    items: ['Manicure', 'Deluxe Manicure', 'Lotus Manicure', 'O3+ Manicure', 'Crystal Manicure'],
  },
  {
    id: 'w-pedicure',
    name: 'Pedicure',
    items: [
      'Pedicure',
      'Deluxe Pedicure',
      'Lotus Pedicure',
      'O3+ Pedicure',
      'Crystal Pedicure',
      'Raaga Pedicure',
    ],
  },
  {
    id: 'w-dtan',
    name: 'D-Tan',
    items: ['D-Tan', 'O3+ D-Tan', 'Hand D-Tan', 'Full Body D-Tan'],
  },
  {
    id: 'w-cleanup',
    name: 'Cleanup',
    items: ['Fruit Cleanup', 'Wine Cleanup', 'O3+ Cleanup', 'Lotus Cleanup'],
  },
  {
    id: 'w-facials',
    name: 'Facials',
    items: [
      'Fruit Facial',
      'Dragon Fruit Facial',
      'Wine Facial',
      'Brightening Facial',
      'Acne Facial',
      'Gold Facial',
      'Diamond Facial',
      'O3 Facial',
    ],
  },
  {
    id: 'w-hydra-facial',
    name: 'Hydra Facial',
    items: ['Hydra Facial', 'Korean Facial'],
  },
  {
    id: 'w-bridal-luxury-package',
    name: 'Bridal Luxury Package',
    items: ['Gold', 'Diamond', 'Platinum'],
  },
  {
    id: 'w-bridal-makeup',
    name: 'Bridal Makeup',
    items: [
      'Party Makeup',
      'Engagement Makeup',
      'Reception Makeup',
      'Bridal Makeup',
      'Airbrush Makeup',
      'HD Makeup',
    ],
  },
  {
    id: 'w-normal-wax',
    name: 'Normal Wax',
    items: [
      'Full Arms',
      'Half Arms',
      'Full Legs',
      'Half Legs',
      'Under Arms',
      'Upper Lips',
      'Chin',
      'Full Face',
    ],
  },
  {
    id: 'w-cartridge-wax',
    name: 'Cartridge / O3+ Wax',
    items: ['Full Arms', 'Half Arms', 'Full Legs', 'Half Legs', 'Under Arms'],
  },
  {
    id: 'w-rica-wax',
    name: 'Rica Wax',
    items: [
      'Full Arms',
      'Half Arms',
      'Full Legs',
      'Half Legs',
      'Under Arms',
      'Upper Lips',
      'Chin',
      'Full Face',
    ],
  },
  {
    id: 'w-nail-art',
    name: 'Nail Art',
    items: ['Normal', 'Gel Polish', 'Nail Extensions', 'Acrylic Gel Polish'],
  },
];

export const MENS_SERVICES: ServiceCategory[] = [
  {
    id: 'm-hair',
    name: 'Hair',
    items: ['Haircut', 'Beard Trim', 'Shave', 'Wash & Style'],
  },
  {
    id: 'm-hair-colour',
    name: 'Hair Colour',
    items: ['Beard Colour', 'Hair Colour', 'Ammonia Free Colour', 'Highlights'],
  },
  {
    id: 'm-hair-treatments',
    name: 'Hair Treatments',
    items: ['Smoothening', 'Keratin', 'Botox', 'Nanoplastia'],
  },
  {
    id: 'm-hair-spa-treatment',
    name: 'Hair Spa / Treatment',
    items: ['Hair Spa', 'Dandruff Treatment', 'Hairfall Treatment'],
  },
  {
    id: 'm-dtan-cleanup',
    name: 'D-Tan / Cleanup',
    items: [
      'Face Mask',
      'D-Tan',
      'Half Hands D-Tan',
      'Fruit Cleanup',
      'Wine Cleanup',
      'O3+ Face Mask',
    ],
  },
  {
    id: 'm-facials',
    name: 'Facials',
    items: [
      'Fruit Facial',
      'Wine Facial',
      'Lotus Facial',
      'Brightening Facial',
      'Pigmentation Facial',
      'Acne Facial',
      'Gold Facial',
      'Diamond Facial',
      'O3+ Facial (Oily/Dry)',
    ],
  },
  {
    id: 'm-hydra-facial',
    name: 'Hydra Facial',
    items: ['Hydra Facial', 'Korean Facial'],
  },
  {
    id: 'm-groom-package',
    name: 'Groom Package',
    items: ['Haircut', 'Beard', 'Hair Spa', 'D-Tan', 'Facial', 'Manicure', 'Pedicure'],
  },
];

export const BRIDAL_MAKEUP_SERVICES = [
  {
    name: 'Party Makeup',
    note: 'Polished, camera-ready finish tailored for celebrations and evening gatherings.',
  },
  {
    name: 'Engagement Makeup',
    note: 'Soft, luminous artistry designed to complement ceremonial attire and photography.',
  },
  {
    name: 'Reception Makeup',
    note: 'Refined evening glamour crafted for lasting elegance under reception lighting.',
  },
  {
    name: 'Bridal Makeup',
    note: 'Complete wedding-day look curated to honour your features, attire, and grace.',
  },
  {
    name: 'Airbrush Makeup',
    note: 'Weightless, smooth-finish complexion application designed for enduring comfort.',
  },
  {
    name: 'HD Makeup',
    note: 'High-definition blending for a natural, radiant glow across close-up portraits.',
  },
];

export const BRIDAL_LUXURY_PACKAGES = [
  {
    tier: '01',
    name: 'Gold Bridal Package',
    summary:
      'Essential pre-bridal beauty preparation curated to leave skin radiant and hair luminous for your celebration.',
  },
  {
    tier: '02',
    name: 'Diamond Bridal Package',
    summary:
      'Elevated pre-bridal skincare, hair nourishment, and full beauty ritual designed for a serene wedding countdown.',
  },
  {
    tier: '03',
    name: 'Platinum Bridal Package',
    summary:
      'Our most comprehensive luxury bridal care experience combining indulgence, radiance, and bespoke attention to detail.',
  },
];

export const BEAUTY_EXPERIENCES: ExperiencePillar[] = [
  {
    number: '01',
    title: 'Your Hair, Your Signature.',
    description:
      'Precision haircuts, dimensional colour, balayage, Olaplex scalp therapy, and restorative Keratin, Botox, and Nano Plastia treatments tailored to your texture.',
    ctaLabel: 'Explore Hair Services',
    targetSection: 'services',
    targetAudience: 'women',
    targetCategoryId: 'w-haircut',
  },
  {
    number: '02',
    title: 'Reveal Your Natural Glow.',
    description:
      'Advanced Hydra Facials, Korean Facials, O3+ treatments, and targeted cleanups thoughtfully performed to brighten, hydrate, and clarify your skin.',
    ctaLabel: 'Explore Hydra Facial & Skin',
    targetSection: 'services',
    targetAudience: 'women',
    targetCategoryId: 'w-hydra-facial',
  },
  {
    number: '03',
    title: 'Relax. Refresh. Rejuvenate.',
    description:
      'Unwind with aromatic 20-minute oil head massages, Morocco and Shea Butter hair spas, relaxing oil massages, body polishing, and deluxe spa pedicures.',
    ctaLabel: 'Explore Spa & Therapy',
    targetSection: 'services',
    targetAudience: 'women',
    targetCategoryId: 'w-hair-spa',
  },
  {
    number: '04',
    title: 'Beauty for Your Special Moments.',
    description:
      'From Engagement and Reception looks to Bridal, HD, and Airbrush artistry alongside our Gold, Diamond, and Platinum luxury bridal packages.',
    ctaLabel: 'Visit Bridal Studio',
    targetSection: 'bridal',
  },
];

/**
 * Genuine salon photographs supplied by Hair & Glow Salon & Spa, Belagavi.
 * Kept completely distinct from the About Us photo so no photo repeats on the page.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'salon-entrance',
    src: '/assets/aistudio/1_d1833e71.webp',
    alt: 'Hair & Glow Salon & Spa storefront entrance in Belagavi',
    title: 'Hair & Glow Salon & Spa',
    subtitle: 'Belagavi Storefront & Welcoming Entrance',
    shapeClass: 'organic-gallery-a',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'reception-lounge',
    src: '/assets/aistudio/111_619fbf40.webp',
    alt: 'Hair & Glow Salon & Spa reception lounge and haircare display in Belagavi',
    title: 'Reception & Boutique',
    subtitle: 'Warm Consultation & Professional Product Bar',
    shapeClass: 'organic-gallery-b',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'pedicure-spa-suite',
    src: '/assets/aistudio/1111_7779650d.webp',
    alt: 'Relaxing pedicure and spa lounge chairs inside Hair & Glow Salon & Spa Belagavi',
    title: 'Pedicure & Spa Suite',
    subtitle: 'Plush Loungers & Restorative Foot Care',
    shapeClass: 'organic-gallery-c',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'makeup-vanity-studio',
    src: '/assets/aistudio/11111_c73c7ddb.webp',
    alt: 'Professional Hair & Glow Salon & Spa makeup and beauty artistry vanity station',
    title: 'Artistry & Styling Vanity',
    subtitle: 'Illuminated Makeup Station & Curated Cosmetics',
    shapeClass: 'organic-gallery-d',
    aspectClass: 'aspect-square',
  },
];

export const PREFERRED_TIME_SLOTS: string[] = [
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '01:00 PM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
  '05:00 PM',
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
  '07:00 PM',
  '07:30 PM',
];

export function buildWhatsAppUrl(message: string): string {
  return `${SALON_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildServiceEnquiryMessage(
  audienceLabel: string,
  categoryName: string,
  serviceName?: string
): string {
  const lines = [
    'Hello Hair & Glow Salon & Spa, Belagavi,',
    '',
    'I would like to enquire about booking a service:',
    `• Section: ${audienceLabel}`,
    `• Category: ${categoryName}`,
  ];
  if (serviceName) {
    lines.push(`• Service: ${serviceName}`);
  }
  lines.push('', 'Please share availability and pricing details. Thank you!');
  return lines.join('\n');
}

export function buildBridalEnquiryMessage(packageOrService?: string): string {
  const lines = [
    'Hello Hair & Glow Salon & Spa, Belagavi,',
    '',
    'I would like to enquire about Bridal Studio bookings.',
  ];
  if (packageOrService) {
    lines.push(`• Interested In: ${packageOrService}`);
  }
  lines.push('', 'Please share consultation availability and details. Thank you!');
  return lines.join('\n');
}
