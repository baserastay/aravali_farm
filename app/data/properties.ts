import type { PropertyItem, SiteContent } from '@/lib/types'
import { GALLERY, HERO, NOIDA_GALLERY, NOIDA_HERO } from '@/lib/photos'

// ── Aravali Farm properties ──────────────────────────────────────────────
// One list used by the home-page cards AND the /property/[id] detail page.
// Edit facts here; both places update.

export const PHONE = '+91 9211255393'
export const WHATSAPP = '919211255393'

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
  'Guests are responsible for any damage to the property',
  'Only the number of guests confirmed at booking are allowed',
]

export const properties: FarmProperty[] = [
  {
    id: 'gurgaon',
    name: 'Aravali Farm',
    title: 'Aravali Farm Gurgaon – Private Farmhouse with Private Pool',
    location: 'Gurgaon, Delhi NCR',
    mapLink: 'https://maps.app.goo.gl/iqzzFeLnuTF2PNhP8',
    tagline: 'Private farmhouse with private pool',
    description:
      'Aravali Farm is a beautiful 3 BHK private farmhouse nestled in the serene Aravalis, offering you an entire private property for an exclusive and comfortable stay. The farmhouse features a private swimming pool, a relaxing gazebo, and a music system with no music restrictions – enjoy your favourite music until 4–6 AM!\n\nWith dedicated private parking, indoor and outdoor games, comfortable stay arrangements, and all essential farmhouse amenities, Aravali Farm is the perfect destination for weekend getaways, private celebrations, and memorable gatherings with friends and family.',
    images: GALLERY,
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
    cardTitle: 'Aravali Farm', cardLocation: 'Gurgaon, Delhi NCR', cardPrice: '', coverImage: HERO,
  },
  {
    id: 'noida',
    name: 'Aravali Farm',
    title: 'Aravali Farm Noida – Poolside Farmhouse with Lounge Seating',
    location: 'Noida, Delhi NCR',
    tagline: 'Poolside farmhouse with lounge seating',
    description:
      'Aravali Farm is a beautiful 2 BHK private farmhouse nestled in the serene Aravalis, offering you an entire private property for an exclusive and comfortable stay. The farmhouse features a private swimming pool, a relaxing gazebo, and a music system with no music restrictions – enjoy your favourite music until 4–6 AM!\n\nWith dedicated private parking, indoor and outdoor games, comfortable stay arrangements, and all essential farmhouse amenities, Aravali Farm is the perfect destination for weekend getaways, private celebrations, and memorable gatherings with friends and family.',
    images: NOIDA_GALLERY,
    bedrooms: 2,
    bathrooms: 2,
    price: '',
    propertyType: 'Farmhouse',
    showPool: true,
    poolLabel: 'Private Swimming Pool',
    highlights: [
      { icon: '🛏️', label: '2 Bedrooms' },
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
    cardTitle: 'Aravali Farm', cardLocation: 'Noida, Delhi NCR', cardPrice: '', coverImage: NOIDA_HERO,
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
