// Makes web-sized WebP copies of the property photos.
// Originals: downloaded once from S3 into photos-src/ (git-ignored).
// Output:    public/photos/<name>-<width>.webp  for each width in WIDTHS.
// Run: npm run photos
import sharp from 'sharp'
import { mkdir, writeFile, access } from 'node:fs/promises'
import { GALLERY_KEYS, WIDTHS, slug } from '../lib/photoKeys.mjs'

const S3 = 'https://aravali.s3.ap-southeast-2.amazonaws.com/'
const SRC = 'photos-src', OUT = 'public/photos'
await mkdir(SRC, { recursive: true }); await mkdir(OUT, { recursive: true })

const exists = (p) => access(p).then(() => true, () => false)
let before = 0, after = 0
for (const key of GALLERY_KEYS) {
  const src = `${SRC}/${key}`
  if (!(await exists(src))) {
    const res = await fetch(S3 + encodeURIComponent(key))
    if (!res.ok) throw new Error(`${key}: HTTP ${res.status}`)
    await writeFile(src, Buffer.from(await res.arrayBuffer()))
  }
  before += (await sharp(src).metadata()).size ?? 0
  for (const w of WIDTHS) {
    const info = await sharp(src).rotate().resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78 }).toFile(`${OUT}/${slug(key)}-${w}.webp`)
    after += info.size
  }
  console.log('✓', key)
}
console.log(`Done: ${GALLERY_KEYS.length} photos, ${WIDTHS.length} sizes each, ${(after / 1e6).toFixed(1)} MB total`)
