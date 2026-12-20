"use client";

import { useState } from 'react'
import ImageModal from '@/app/components/ImageModal'
import { GALLERY as GURGAON, NOIDA_GALLERY, srcSetOf } from '@/lib/photos'

const GALLERY = [...GURGAON, ...NOIDA_GALLERY]

// Photo grid for the /Gallery page. Clicking a photo opens the same
// full-screen viewer used on the property page.
export default function PropertyGallery() {
  const [index, setIndex] = useState<number | null>(null)
  const total = GALLERY.length

  return (
    <section
      id="gallery"
      style={{
        padding: '4rem 1.5rem',
        background: '#ffffff',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {total === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '1.05rem', margin: '2rem auto' }}>
          Photos coming soon.
        </p>
      )}
      <div
        style={{
          display: 'grid',
          gap: '1rem',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          maxWidth: '1400px',
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {GALLERY.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Open photo ${i + 1} of ${total}`}
            style={{
              padding: 0,
              border: 'none',
              background: 'var(--color-cream-warm)',
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'zoom-in',
              aspectRatio: '4 / 3',
              display: 'block',
            }}
          >
            <img
              src={src}
              srcSet={srcSetOf(src)}
              sizes="(max-width: 600px) 100vw, 33vw"
              alt={`Aravali Farm photo ${i + 1}`}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.4s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            />
          </button>
        ))}
      </div>

      {index !== null && (
        <ImageModal
          imageSrc={GALLERY[index]}
          onClose={() => setIndex(null)}
          onNext={() => setIndex((index + 1) % total)}
          onPrev={() => setIndex((index - 1 + total) % total)}
          currentIndex={index}
          totalImages={total}
        />
      )}
    </section>
  )
}
