import interiorWide from '../assets/photos/interior-wide.png';
import tealSofaAlcove from '../assets/photos/teal-sofa-alcove.png';
import woodPlantersMirror from '../assets/photos/wood-planters-mirror.png';
import billiardsLounge from '../assets/photos/billiards-lounge.png';

export const BUSINESS_INFO = {
  name: 'CAFE BREWTOPIA STA',
  shortName: 'BREWTOPIA',
  tagline: 'YOUR LITTLE ESCAPE IN SATARA',
  address:
    'Yashodhan Complex, near YC College Road, Kamathipura, Guruwar Peth, Satara, Maharashtra 415001, India.',
  shortAddress: 'Yashodhan Complex, near YC College Rd, Guruwar Peth, Satara',
  phoneDisplay: '+91 97636 72293',
  phoneHref: 'tel:+919763672293',
  whatsappUrl: 'https://wa.me/919763672293',
  instagramHandle: '@cafe_brewtopia',
  instagramUrl: 'https://www.instagram.com/cafe_brewtopia/',
  googleRating: '4.8',
  googleReviewCount: 97,
  googleBusinessUrl: 'https://www.google.com/search?q=CAFE+BREWTOPIA+STA',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=CAFE+BREWTOPIA+STA+Yashodhan+Complex+Guruwar+Peth+Satara+415001',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=CAFE+BREWTOPIA+STA,+Yashodhan+Complex,+Guruwar+Peth,+Satara,+Maharashtra+415001&output=embed',
  // Clearly labelled for owner confirmation before final launch
  hoursNote: 'Hours to confirm with owner',
  sampleHours: [
    { day: 'Monday – Friday', time: '11:00 AM – 10:30 PM (Sample — confirm with owner)' },
    { day: 'Saturday – Sunday', time: '11:00 AM – 11:00 PM (Sample — confirm with owner)' },
  ],
};

export const CAFE_PHOTOS = {
  interiorWide,
  tealSofaAlcove,
  woodPlantersMirror,
  billiardsLounge,
};

export const GALLERY_ITEMS = [
  {
    id: 'main-dining',
    src: interiorWide,
    alt: 'Main dining area at CAFE BREWTOPIA STA with terracotta walls, backlit circular mirrors, warm pendant lights, and cream tables',
    title: 'Main Dining & Backlit Mirror Wall',
    tag: 'Interior Ambience',
    caption:
      'Terracotta walls lined with warm LED-haloed circular mirrors, cream tabletops, and golden glass pendant lights.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'teal-sofa',
    src: tealSofaAlcove,
    alt: 'Deep teal vertical-channeled sofa seating beneath a terracotta spotlight alcove wall with framed artwork',
    title: 'Deep Teal Sofa Lounge',
    tag: 'Signature Seating',
    caption:
      'Plush vertically channeled deep teal upholstery set inside a spotlighted terracotta nook for unhurried conversations.',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'wood-planters',
    src: woodPlantersMirror,
    alt: 'Walnut fluted wood wall panels, white chevron accent slats, raised indoor planters, and arched LED mirror',
    title: 'Fluted Walnut Panels & Planters',
    tag: 'Crafted Details',
    caption:
      'Rich vertical wooden panelling paired with crisp chevron textures, indoor greenery, and a warm backlit mirror arch.',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'billiards-lounge',
    src: billiardsLounge,
    alt: 'Billiards and pool table lounge room inside CAFE BREWTOPIA STA with three-shade overhead lamp',
    title: 'The Pool & Hangout Room',
    tag: 'Social Space',
    caption:
      'A dedicated billiards zone under a classic three-shade lamp—built for long evenings and friendly matches.',
    aspectClass: 'aspect-[4/5]',
  },
];

export const WHY_VISIT_FEATURES = [
  {
    number: '01',
    title: 'Aesthetic Ambience',
    description:
      'A comfortable and thoughtfully designed café atmosphere featuring warm terracotta walls, glowing mirrors, and fluted wood.',
    iconName: 'Sparkles',
  },
  {
    number: '02',
    title: 'Delicious Food',
    description:
      'A variety of freshly prepared food and beverages crafted for casual catch-ups, coffee breaks, and satisfying meals.',
    iconName: 'UtensilsCrossed',
  },
  {
    number: '03',
    title: 'Perfect Hangout',
    description:
      'A welcoming place to spend quality time with friends—from cozy dining tables to the dedicated pool lounge.',
    iconName: 'Users',
  },
  {
    number: '04',
    title: 'Relax & Enjoy',
    description:
      'Comfortable deep-teal sofa seating, soft warm lighting, and an easygoing environment that invites you to linger.',
    iconName: 'Armchair',
  },
];

/**
 * Sample testimonial card placeholders for the proposal prototype.
 * Replace each entry with verified Google review excerpts & real reviewer initials/names
 * approved by the café owner.
 */
export const SAMPLE_REVIEW_PREVIEWS = [
  {
    id: 'sample-1',
    label: 'Sample Review Preview 01',
    reviewerPlaceholder: 'Verified Guest Excerpt Placeholder',
    visitType: 'Placeholder — Ambience & Coffee',
    quote:
      'Reserved space for a verified Google review highlighting the warm terracotta aesthetic, backlit mirrors, and relaxing café vibe.',
  },
  {
    id: 'sample-2',
    label: 'Sample Review Preview 02',
    reviewerPlaceholder: 'Verified Guest Excerpt Placeholder',
    visitType: 'Placeholder — Hangout & Food',
    quote:
      'Reserved space for a verified Google review highlighting favourite snacks, refreshing drinks, and time spent with friends.',
  },
  {
    id: 'sample-3',
    label: 'Sample Review Preview 03',
    reviewerPlaceholder: 'Verified Guest Excerpt Placeholder',
    visitType: 'Placeholder — Seating & Service',
    quote:
      'Reserved space for a verified Google review highlighting comfortable teal sofa seating, attentive hospitality, and Satara’s hangout spot.',
  },
];
