'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { properties, PHONE, WHATSAPP } from '@/app/data/properties'
import { NO_PHOTO } from '@/lib/stay'
import { srcSetOf } from '@/lib/photos'


function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0)
  const startX = useRef(0)
  const [open, setOpen] = useState(false)
  const go = (d: number) => setI((p) => (p + d + images.length) % images.length)
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => (startX.current = e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX.current
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
    },
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <div className="fh-gallery">
      <div className="fh-main" {...swipe} onClick={() => setOpen(true)}>
        {images.map((src, idx) => {
          // Only the current photo and its neighbours are in the page, so the other photos are not downloaded until needed
          const d = Math.abs(idx - i), near = d <= 1 || d === images.length - 1
          return near ? (
            <img key={src} src={src} srcSet={srcSetOf(src)} sizes="(max-width: 900px) 100vw, 50vw" alt={`${name} photo ${idx + 1}`} className={(idx === i ? 'on' : '') + (src === NO_PHOTO ? ' nophoto' : '')} loading={idx === i ? 'eager' : 'lazy'} decoding="async" />
          ) : null
        })}
        <button className="fh-arrow l" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1) }}>‹</button>
        <button className="fh-arrow r" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1) }}>›</button>
        <span className="fh-zoom" aria-hidden>⤢</span>
        <span className="fh-count">{i + 1} / {images.length}</span>
      </div>
      <div className="fh-thumbs">
        {images.map((src, idx) => (
          <button key={src} className={idx === i ? 'on' : ''} onClick={() => setI(idx)} ref={idx === i ? (el) => { const row = el?.parentElement; if (el && row) { const a = el.getBoundingClientRect(), b = row.getBoundingClientRect(); if (a.left < b.left || a.right > b.right) row.scrollLeft += a.left - b.left } } : undefined} aria-label={`Show photo ${idx + 1}`}>
            <img src={src.replace(/-\d+\.webp$/, '-640.webp')} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>

      {open && (
        <div className="fh-lb" role="dialog" aria-modal="true" aria-label={`${name} photos`} onClick={() => setOpen(false)} {...swipe}>
          <button className="fh-lb-close" aria-label="Close" onClick={() => setOpen(false)}>✕</button>
          <img src={images[i]} srcSet={srcSetOf(images[i])} sizes="100vw" alt={`${name} photo ${i + 1}`} onClick={(e) => e.stopPropagation()} />
          <button className="fh-arrow l" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1) }}>‹</button>
          <button className="fh-arrow r" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1) }}>›</button>
          <span className="fh-lb-count">{i + 1} / {images.length}</span>
        </div>
      )}
    </div>
  )
}

export default function FarmhouseCards({ title }: { title?: string }) {
  return (
    <>
      {title && (
        <div className="fh-title">
          <h2>{title}</h2>
          <div />
        </div>
      )}
      <section className="fh-list">
        {properties.map((p, idx) => (
          <article key={p.id} className={`fh-card ${idx % 2 ? 'rev' : ''}`}>
            <Gallery images={p.images.length ? p.images : [NO_PHOTO]} name={`${p.name} ${p.location}`} />

            <div className="fh-info">
              <p className="fh-loc">📍 {p.location}</p>
              <h2><Link href={`/property/${p.id}`} className="fh-name">{p.name}</Link></h2>
              <p className="fh-tag">{p.tagline}</p>
              <p className="fh-desc">{p.description}</p>

              <h3>Highlights</h3>
              <ul className="fh-hl">
                {p.highlights.map((h) => (
                  <li key={h.label}><span>{h.icon}</span>{h.label}</li>
                ))}
              </ul>

              <h3>Perfect for</h3>
              <div className="fh-chips">
                {p.perfectFor.map((t) => <span key={t}>{t}</span>)}
              </div>

              <div className="fh-cta">
                <Link className="details" href={`/property/${p.id}`}>View Details →</Link>
                <a
                  className="wa"
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi, I want to enquire about ${p.name}, ${p.location}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire on WhatsApp
                </a>
                <a className="call" href={`tel:${PHONE.replace(/\s/g, '')}`}>Call {PHONE}</a>
              </div>
            </div>
          </article>
        ))}
      </section>
      <style jsx global>{`
                .fh-title { max-width: 1200px; margin: 0 auto; padding: 3rem 1.25rem 0; text-align: center; }
        .fh-title h2 { font-size: clamp(2.5rem, 6vw, 4rem); color: var(--color-text); margin: 0 0 0.5rem; letter-spacing: 0.15em; font-weight: 600; letter-spacing: 0.04em; }
        .fh-title div { height: 2px; background: var(--color-accent); }
        .fh { font-family: var(--font-body); background: radial-gradient(ellipse at 15% 0%, rgba(232,199,122,.18), transparent 50%), radial-gradient(ellipse at 90% 60%, rgba(46,133,64,.10), transparent 55%), linear-gradient(180deg, var(--color-cream-section) 0%, var(--color-cream-warm) 100%); color: var(--color-text); min-height: 100vh; }
        .fh-hero {
          background: linear-gradient(rgba(30, 36, 31, 0.6), rgba(30, 36, 31, 0.75)),
            url('/photos/living-room-1920.webp') center/cover;
          color: #fff; text-align: center; padding: 9rem 1.25rem 4.5rem;
        }
        .fh-eyebrow { letter-spacing: 0.3em; text-transform: uppercase; font-size: 0.8rem; opacity: 0.85; margin: 0 0 0.75rem; }
        .fh-hero h1 { font-size: clamp(2.4rem, 7vw, 4.2rem); font-weight: 700; margin: 0 0 1rem; letter-spacing: 0.02em; }
        .fh-sub { max-width: 36rem; margin: 0 auto; font-size: clamp(1rem, 2.5vw, 1.15rem); opacity: 0.9; line-height: 1.6; }

        .fh-list { max-width: 1200px; margin: 0 auto; padding: 3.5rem 1.25rem 4rem; display: grid; gap: 3.5rem; }
        .fh-card {
          display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 2.5rem; align-items: start;
          background: var(--color-card); border: 1px solid var(--color-border); border-radius: 20px;
          padding: 1.5rem; box-shadow: 0 10px 40px rgba(45, 42, 38, 0.06);
        }
        .fh-card.rev { grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); }
        .fh-card.rev .fh-gallery { order: 2; }

        .fh-gallery { min-width: 0; }
        .fh-main { position: relative; aspect-ratio: 4 / 3; border-radius: 14px; overflow: hidden; background: var(--color-border); touch-action: pan-y; }
        .fh-main img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.5s ease; }
        .fh-main img.on { opacity: 1; }
        .fh-main img.nophoto { object-fit: contain; padding: 12%; background: var(--color-sage-dark); }
        .fh-arrow {
          position: absolute; top: 50%; transform: translateY(-50%); width: 42px; height: 42px; border-radius: 50%;
          border: none; background: rgba(255, 255, 255, 0.9); color: var(--color-text); font-size: 1.6rem; line-height: 1;
          cursor: pointer; display: grid; place-items: center; box-shadow: 0 2px 10px rgba(0,0,0,0.15);
        }
        .fh-arrow.l { left: 12px; } .fh-arrow.r { right: 12px; }
        .fh-count { position: absolute; bottom: 12px; right: 12px; background: rgba(0,0,0,0.55); color: #fff; font-size: 0.8rem; padding: 0.25rem 0.6rem; border-radius: 999px; }
        .fh-main { cursor: zoom-in; }
        .fh-zoom { position: absolute; top: 12px; right: 12px; width: 34px; height: 34px; border-radius: 50%; background: rgba(0,0,0,0.5); color: #fff; display: grid; place-items: center; font-size: 1rem; pointer-events: none; }
        .fh-lb { position: fixed; inset: 0; z-index: 9999; background: rgba(10, 10, 10, 0.94); display: flex; align-items: center; justify-content: center; padding: 3.5rem 4.5rem; animation: fhFade 0.2s ease; }
        .fh-lb img { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 6px; user-select: none; }
        .fh-lb .fh-arrow { width: 50px; height: 50px; font-size: 2rem; }
        .fh-lb .fh-arrow.l { left: 16px; } .fh-lb .fh-arrow.r { right: 16px; }
        .fh-lb-close { position: absolute; top: 14px; right: 16px; width: 44px; height: 44px; border-radius: 50%; border: none; background: rgba(255,255,255,0.15); color: #fff; font-size: 1.2rem; cursor: pointer; }
        .fh-lb-count { position: absolute; bottom: 18px; left: 50%; transform: translateX(-50%); color: #fff; font-size: 0.9rem; opacity: 0.85; }
        @keyframes fhFade { from { opacity: 0; } to { opacity: 1; } }
        @media (max-width: 560px) {
          .fh-lb { padding: 3.5rem 0.5rem; }
          .fh-lb .fh-arrow { width: 40px; height: 40px; font-size: 1.6rem; top: auto; bottom: 10px; transform: none; }
        }
        .fh-thumbs { display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - 2.5rem) / 6); gap: 0.5rem; margin-top: 0.6rem; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: thin; padding-bottom: 4px; }
        .fh-thumbs button { scroll-snap-align: start; }
        .fh-thumbs button { padding: 0; border: 2px solid transparent; border-radius: 8px; overflow: hidden; cursor: pointer; aspect-ratio: 1; background: none; opacity: 0.65; transition: all 0.2s; }
        .fh-thumbs button.on { border-color: var(--color-accent); opacity: 1; }
        .fh-thumbs img { width: 100%; height: 100%; object-fit: cover; display: block; }

        .fh-info { padding: 0.5rem 0.5rem 0.5rem 0; }
        .fh-card.rev .fh-info { padding: 0.5rem 0 0.5rem 0.5rem; }
        .fh-loc { color: var(--color-sage); font-size: 0.9rem; font-weight: 600; margin: 0 0 0.4rem; }
        .fh-info h2 { font-size: clamp(1.7rem, 4vw, 2.2rem); margin: 0; font-weight: 600; letter-spacing: 0; }
        .fh-tag { color: var(--color-accent); font-weight: 500; margin: 0.3rem 0 1rem; }
        .fh-desc { color: var(--color-text-muted); line-height: 1.7; margin: 0 0 1.5rem; }
        .fh-info h3 { font-size: 0.78rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-text-soft); margin: 0 0 0.75rem; }
        .fh-hl { list-style: none; padding: 0; margin: 0 0 1.5rem; display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .fh-hl li { display: inline-flex; align-items: center; gap: 0.45rem; background: var(--color-cream-warm); border: 1px solid var(--color-border); border-radius: 999px; padding: 0.42rem 0.9rem 0.42rem 0.7rem; font-size: 0.86rem; color: var(--color-text); white-space: nowrap; }
        .fh-hl span { font-size: 1rem; line-height: 1; }
        .fh-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.75rem; }
        .fh-chips span { border: 1px solid var(--color-border); border-radius: 999px; padding: 0.35rem 0.85rem; font-size: 0.85rem; color: var(--color-text-muted); }
        .fh-cta { display: flex; gap: 0.75rem; flex-wrap: wrap; }
        .fh-cta a { flex: 1 1 200px; text-align: center; padding: 0.9rem 1rem; border-radius: 12px; font-weight: 600; text-decoration: none; transition: transform 0.15s, background 0.2s; }
        .fh-cta a:active { transform: scale(0.98); }
        .fh-name { color: inherit; text-decoration: none; }
        .fh-name:hover { text-decoration: underline; text-underline-offset: 4px; }
        .fh-cta .details { flex-basis: 100%; background: var(--color-text); color: #fff; }
        .fh-cta .details:hover { opacity: 0.9; }
        .fh-cta .wa { background: var(--color-whatsapp); color: #fff; }
        .fh-cta .call { border: 1.5px solid var(--color-text); color: var(--color-text); }
        .fh-cta .call:hover { background: var(--color-text); color: #fff; }

        @media (max-width: 900px) {
          .fh-card, .fh-card.rev { grid-template-columns: minmax(0, 1fr); gap: 1.25rem; padding: 0.9rem; border-radius: 16px; }
          .fh-card.rev .fh-gallery { order: 0; }
          .fh-info, .fh-card.rev .fh-info { padding: 0 0.35rem 0.4rem; }
        }
        @media (max-width: 560px) {
          .fh-hero { padding: 7.5rem 1rem 3rem; }
          .fh-list { padding: 2rem 0.75rem 3rem; gap: 2rem; }
          .fh-main { aspect-ratio: 4 / 3.2; }
          .fh-arrow { width: 36px; height: 36px; font-size: 1.4rem; }
          .fh-thumbs { gap: 0.35rem; }
          .fh-hl { grid-template-columns: repeat(2, 1fr); }
          .fh-cta { flex-direction: column; }
          .fh-cta a { flex: none; }
        }
      `}</style>
    </>
  )
}
