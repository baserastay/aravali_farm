'use client'

import Navigationforgallery from '@/app/components/Navigationforgallery'
import Footer from '@/app/components/Footer'
import FarmhouseCards from '@/app/components/FarmhouseCards'
import BaseraSection from '@/app/components/BaseraSection'

export default function FarmhousePage() {
  return (
    <main className="fh">
      {/* Hero: real farmhouse photo under a sage overlay */}
      <div className="fhp-hero">
        <div className="fhp-bg" aria-hidden="true" />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50 }}>
          <Navigationforgallery />
        </div>
        <div className="fhp-content">
          <p className="fhp-eyebrow">Aravali Farm · Delhi NCR</p>
          <h1>Find your next stay</h1>
          <p className="fhp-sub">Private farmhouses for weekends, parties and family get-togethers.</p>
          <div className="fhp-pills">
            {['1 BHK', '2 BHK', '3 BHK', '4 BHK'].map((b) => <span key={b}>{b}</span>)}
          </div>
          <p className="fhp-badge">🏊 Private pool in every farmhouse</p>
        </div>
      </div>

      <style jsx>{`
        .fhp-hero { position: relative; min-height: 60vh; display: flex; align-items: center; justify-content: center; overflow: hidden; background: var(--color-sage-dark); }
        .fhp-bg {
          position: absolute; inset: 0; z-index: 0;
          background:
            radial-gradient(ellipse at center, rgba(20, 28, 20, 0.55) 0%, rgba(20, 28, 20, 0.25) 70%),
            linear-gradient(180deg, rgba(29, 38, 28, 0.6) 0%, rgba(29, 38, 28, 0.5) 50%, rgba(29, 38, 28, 0.9) 100%),
            url('/photos/gurgaon-01-1920.webp') center 60% / cover no-repeat;
        }
        .fhp-content { position: relative; z-index: 10; text-align: center; color: #fff; padding: 140px 1.25rem 70px; max-width: 760px; }
        .fhp-eyebrow { font-size: 0.78rem; letter-spacing: 0.32em; text-transform: uppercase; font-weight: 600; color: #fff; opacity: 0.9; margin: 0 0 1rem; text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5); }
        .fhp-content h1 { font-size: clamp(2.4rem, 6vw, 4rem); font-weight: 700; margin: 0 0 0.9rem; color: #fff; text-shadow: 0 2px 24px rgba(0, 0, 0, 0.35); }
        .fhp-sub { font-size: clamp(1rem, 2vw, 1.15rem); font-weight: 300; line-height: 1.6; opacity: 0.92; margin: 0 auto 1.75rem; max-width: 40rem; text-shadow: 0 1px 10px rgba(0, 0, 0, 0.45); }
        .fhp-pills { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.6rem; margin-bottom: 1.25rem; }
        .fhp-pills span {
          padding: 0.5rem 1.15rem; border-radius: 999px; font-size: 0.92rem; font-weight: 500;
          background: rgba(255, 255, 255, 0.12); border: 1px solid rgba(255, 255, 255, 0.35);
          backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
        }
        .fhp-badge {
          display: inline-block; margin: 0; padding: 0.45rem 1.1rem; border-radius: 999px;
          background: var(--color-accent); color: #fff; font-size: 0.88rem; font-weight: 600; letter-spacing: 0.02em;
          box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.4);
        }
        @media (max-width: 560px) {
          .fhp-hero { min-height: 56vh; }
          .fhp-content { padding: 120px 1rem 48px; }
        }
      `}</style>

      <FarmhouseCards />

      <BaseraSection />

      <Footer />
    </main>
  )
}
