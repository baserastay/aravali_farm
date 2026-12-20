// Single source of truth for the property photos (used by the site and scripts/build-photos.mjs).
// Originals live in photos-src/. Order = gallery order.
// Photos copied 2026-12-20 from the live Basera Stays listings (bucket basera-stay-media).
// Gurgaon = 'Aravali Farm – A Unit of Basera Stay's', Noida = 'Aravali Farm Noida – A Unit of Basera Stay's'. Order = gallery order (01 = cover).
export const GALLERY_KEYS = ['gurgaon-01.jpg', 'gurgaon-02.jpg', 'gurgaon-03.jpg', 'gurgaon-04.jpg', 'gurgaon-05.jpg', 'gurgaon-06.jpg', 'gurgaon-07.jpg', 'gurgaon-08.jpg', 'gurgaon-09.jpg', 'gurgaon-10.jpg', 'gurgaon-11.jpg', 'gurgaon-12.jpg', 'gurgaon-13.jpg', 'gurgaon-14.jpg', 'gurgaon-15.jpg', 'gurgaon-16.jpg', 'gurgaon-17.jpg', 'gurgaon-18.jpg', 'gurgaon-19.jpg', 'gurgaon-20.jpg', 'gurgaon-21.jpg', 'gurgaon-22.jpg', 'gurgaon-23.jpg', 'gurgaon-24.jpg', 'gurgaon-25.jpg', 'gurgaon-26.jpg', 'gurgaon-27.jpg', 'gurgaon-28.jpg', 'gurgaon-29.jpg', 'gurgaon-30.jpg', 'gurgaon-31.jpg', 'gurgaon-32.jpg']
export const NOIDA_KEYS = ['noida-01.jpg', 'noida-02.jpg', 'noida-03.jpg', 'noida-04.jpg', 'noida-05.jpg', 'noida-06.jpg', 'noida-07.jpg', 'noida-08.jpg', 'noida-09.jpg', 'noida-10.jpg', 'noida-11.jpg', 'noida-12.jpg', 'noida-13.jpg', 'noida-14.jpg', 'noida-15.jpg', 'noida-16.jpg', 'noida-17.jpg', 'noida-18.jpg', 'noida-19.jpg']
export const ALL_KEYS = [...GALLERY_KEYS, ...NOIDA_KEYS]
export const WIDTHS = [640, 1280, 1920]
export const slug = (key) => key.replace(/\.[^.]+$/, '').toLowerCase()
