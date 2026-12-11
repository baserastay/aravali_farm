'use client'

import Navigationforgallery from '@/app/components/Navigationforgallery'
import Footer from '@/app/components/Footer'
import FarmhouseCards from '@/app/components/FarmhouseCards'
import HeroBackdrop from '@/app/components/HeroBackdrop'

export default function FarmhousePage() {
  return (
    <main className="fh">
      {/* Hero — same look as FunStay's Farmhouse (/Gallery) page */}
      <div style={{ position: 'relative', minHeight: '42vh', width: '100%', backgroundColor: '#1f3d2b' }}>
        <HeroBackdrop />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50 }}>
          <Navigationforgallery />
        </div>
        <div style={{
          position: 'relative',
          zIndex: 10,
          padding: '140px 1rem 80px',
          textAlign: 'center',
          color: '#ffffff',
        }}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', fontWeight: 700, margin: '0 0 0.5rem', color: '#ffffff' }}>
            Find your next stay
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            fontWeight: 200,
            fontFamily: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            letterSpacing: '0.02em',
            margin: 0,
          }}>
            1 BHK · 2 BHK · 3 BHK · 4 BHK
            <br />
            ( Pool in Every Farmhouse )
          </p>
        </div>
      </div>

      <FarmhouseCards />

      <Footer />
    </main>
  )
}
