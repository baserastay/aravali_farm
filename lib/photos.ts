// Property photos: web-sized WebP copies in public/photos, made by `npm run photos`
// from the originals in the S3 bucket "aravali". Each photo exists in WIDTHS sizes.
import { GALLERY_KEYS, NOIDA_KEYS, WIDTHS, slug } from './photoKeys.mjs'

const BASE = '/photos/'

/** URL of one size of a photo, e.g. photo('POOL.png', 1280) */
export const photo = (key: string, width = 1280) => `${BASE}${slug(key)}-${width}.webp`

/** srcSet for a photo URL made by photo(); the browser picks the right size */
export const srcSetOf = (url: string) =>
  url.startsWith(BASE) ? WIDTHS.map((w: number) => `${url.replace(/-\d+\.webp$/, `-${w}.webp`)} ${w}w`).join(', ') : undefined

export const GALLERY = GALLERY_KEYS.map((k: string) => photo(k))
export const NOIDA_GALLERY = NOIDA_KEYS.map((k: string) => photo(k))
export const HERO = photo('gurgaon-01.jpg')
export const NOIDA_HERO = photo('noida-01.jpg')
