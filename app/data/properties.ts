import type { PropertyItem, SiteContent } from '@/lib/types'

// ── Aravali Farm properties ──────────────────────────────────────────────
// One list used by the home-page cards AND the /property/[id] detail page.
// Edit facts here; both places update.

const IMG = '/Images/Aravali Farm Images/'
export const PHONE = '+91 7903962473'
export const WHATSAPP = '917903962473'

export type FarmProperty = PropertyItem & {
  name: string
  tagline: string
  highlights: { icon: string; label: string }[]
  perfectFor: string[]
}

// House rules shown on every property page. Edit to match how the farm is run.
const HOUSE_RULES = [
  'Valid government photo ID required for all guests at check-in',
  'Check-in and check-out times as confirmed at booking',
  'Children must be supervised by an adult in and around the pool',
  'No glass bottles or food in the pool area',
  'Music allowed at a moderate volume; keep it low after 10 PM',
  'No smoking inside the rooms',
  'Guests are responsible for any damage to the property',
  'Only the number of guests confirmed at booking are allowed',
]

export const properties: FarmProperty[] = [
  {
    id: 'gurgaon',
    name: 'Aravali Farm',
    title: 'Aravali Farm Gurgaon – Luxury Farmhouse with Private Pool',
    location: 'Gurgaon, Delhi NCR',
    tagline: 'Luxury farmhouse with private pool',
    description:
      'Nestled in the serene Aravalis, a private retreat that combines modern comfort with rustic charm. Spacious lawns, a sparkling pool and elegant living spaces make it ideal for weekend stays and celebrations.',
    images: ['Property-1.png', 'Pool-1.png', 'Living Room 2.jpg', 'Graden-1.png', 'property-2.jpg', 'Garden-3.jpg'].map((f) => IMG + f),
    bedrooms: 3,
    bathrooms: 2,
    price: '',
    propertyType: 'Farmhouse',
    showPool: true,
    poolLabel: 'Private Swimming Pool',
    highlights: [
      { icon: '🛏️', label: '3 Bedrooms' },
      { icon: '🛁', label: '2 Bathrooms' },
      { icon: '🏊', label: 'Private Swimming Pool' },
      { icon: '⛱️', label: 'Gazebo' },
      { icon: '⚽', label: 'Football' },
      { icon: '🏏', label: 'Cricket' },
      { icon: '🌿', label: 'Spacious lawn' },
      { icon: '🛋️', label: 'Living room' },
      { icon: '🔥', label: 'Bonfire area' },
      { icon: '🎵', label: 'Music allowed' },
      { icon: '🚗', label: 'Parking' },
    ],
    amenities: ['Private Swimming Pool', 'Gazebo', 'Football', 'Cricket', 'Spacious lawn', 'Living room', 'Bonfire area', 'Music allowed', 'Parking'],
    perfectFor: ['Birthday parties', 'Family get-togethers', 'Corporate outings', 'Weekend stays'],
    houseRules: HOUSE_RULES,
    faqs: [],
    bookedDates: [],
    cardTitle: 'Aravali Farm', cardLocation: 'Gurgaon, Delhi NCR', cardPrice: '', coverImage: IMG + 'Property-1.png',
  },
  {
    id: 'noida',
    name: 'Aravali Farm',
    title: 'Aravali Farm Noida – Poolside Farmhouse with Lounge Seating',
    location: 'Noida, Delhi NCR',
    tagline: 'Poolside farmhouse with lounge seating',
    description:
      'A calm, green escape with a poolside sitting area, separate lounge spaces and a beautifully kept garden. Perfect for intimate gatherings, day-outs and relaxed staycations.',
    images: ['Pool-2.png', 'Living Room 3.jpg', 'Serprate_Sitting_Area-1.png', 'Garden-2.jpg', 'pool_Sitting-3.jpg', 'Serprate_Sitting_Area-2.jpg'].map((f) => IMG + f),
    bedrooms: 3,
    bathrooms: 2,
    price: '',
    propertyType: 'Farmhouse',
    showPool: true,
    poolLabel: 'Private Swimming Pool',
    highlights: [
      { icon: '🛏️', label: '3 Bedrooms' },
      { icon: '🛁', label: '2 Bathrooms' },
      { icon: '🏊', label: 'Private Swimming Pool' },
      { icon: '⛱️', label: 'Gazebo' },
      { icon: '⚽', label: 'Football' },
      { icon: '🏏', label: 'Cricket' },
      { icon: '🪑', label: 'Poolside seating' },
      { icon: '🛋️', label: 'Separate lounge' },
      { icon: '🌳', label: 'Garden' },
      { icon: '🔥', label: 'Bonfire area' },
      { icon: '🚗', label: 'Parking' },
    ],
    amenities: ['Private Swimming Pool', 'Gazebo', 'Football', 'Cricket', 'Poolside seating', 'Separate lounge', 'Garden', 'Bonfire area', 'Parking'],
    perfectFor: ['Intimate parties', 'Day-outs', 'Staycations', 'Pre-wedding shoots'],
    houseRules: HOUSE_RULES,
    faqs: [],
    bookedDates: [],
    cardTitle: 'Aravali Farm', cardLocation: 'Noida, Delhi NCR', cardPrice: '', coverImage: IMG + 'Pool-2.png',
  },
]

// Static stand-in for FunStay's backend content (Aravali has no backend).
export const siteContent: SiteContent = {
  contact: {
    formTitle: 'Send Us a Message', formSubtitle: '', buttonText: 'Send Us a Message',
    successTitle: 'Message Sent Successfully!', successMessage: "Thank you for contacting us! We'll get back to you soon.",
    phones: [{ number: PHONE, whatsapp: WHATSAPP }],
  },
  hero: { title: '', buttonText: '', buttonLink: '', slides: [] },
  trustedBy: { title: '', reels: [] },
  reviews: { title: '', items: [] },
  properties,
}
