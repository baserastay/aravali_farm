// Single source of truth for the property photos (used by the site and scripts/build-photos.mjs).
// Names match the originals in the S3 bucket "aravali". Order = gallery order.
export const GALLERY_KEYS = [
  'ENTRANCE.png', 'POOL.png', 'POOL1.png', 'POOL2-NIGHT.png', 'POOL3-NIGHT.png',
  'GARDEN2-PATIO.png', 'GARDEN3-NIGHT.png', 'GARDEN4-NIGHT.png', 'GARDEN.JPG', 'GARDEN1.JPG',
  'GAZEBO-ANNIVERSARY-DECOR.JPG',
  'LIVING-ROOM.png', 'LIVING-ROOM1.png', 'LIVING-ROOM2.png', 'LIVING-ROOM3.png', 'LIVING-ROOM4.png',
  'LIVING-ROOM5.png', 'LIVING-ROOM6.png', 'LIVING-ROOM7-SOFA.png', 'LIVING-ROOM8-TV.JPG', 'LIVING-ROOM9-FOYER.png',
  'LIVING-ROOM-LABELED.png',
  'ROOM-A.png', 'ROOM-A1.png', 'ROOM-A2.png',
  'ROOM-B.png', 'ROOM-B1.png', 'ROOM-B2.png', 'ROOM-B3.png', 'ROOM-B-LABELED.png', 'ROOM-B-LABELED1.png',
  'ROOM-C.png', 'ROOM-C1.png', 'ROOM-C2.png', 'ROOM-C3-SOFA.png',
  'KITCHEN.png', 'KITCHEN-LABELED.png', 'KITCHEN-LABELED1-DRAWER.png', 'KITCHEN1-MICROWAVE.JPG',
  'KITCHEN2-WATER-FILTER.JPG', 'KITCHEN3-UTENSILS.JPG', 'KITCHEN4-UTENSILS.JPG', 'KITCHEN5-CABINET.JPG',
  'BATHROOM-A.png', 'BATHROOM-A1-WASHBASIN.png', 'BATHROOM-A2-SHOWER.png', 'BATHROOM-A3-TOILET.png',
  'BATHROOM-B.png', 'BATHROOM-B1-TOILET.png',
]
export const WIDTHS = [640, 1280, 1920]
export const slug = (key) => key.replace(/\.[^.]+$/, '').toLowerCase()
