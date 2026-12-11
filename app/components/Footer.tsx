'use client'

import React from 'react'
import Link from 'next/link'

const Footer = () => {
  const whatsAppBg = 'var(--color-whatsapp)'
  const contact = { whatsapp: 'https://wa.me/917903962473', tel: '+917903962473' }
  return (
    <>
      <style jsx>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding: 2rem 1rem !important;
            text-align: center !important;
          }
          .footer-links,
          .footer-actions {
            align-items: center !important;
          }
        }
      `}</style>

      <footer
        style={{
          backgroundColor: '#efe9e1',
          borderTop: '1px solid rgba(0,0,0,0.1)',
          fontFamily: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          color: '#333',
        }}
      >
        <div
          className="footer-grid"
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            padding: '2.5rem 1.5rem',
            display: 'grid',
            gridTemplateColumns: '1fr auto auto',
            gap: '2.5rem',
            alignItems: 'start',
          }}
        >
          {/* Brand */}
 <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
  <h2
    style={{
      fontSize: '2.35rem',
      fontWeight: '700',
      color: '#111',
      margin: 0,
      fontFamily: "'Playfair Display', serif",
    }}
  >
    FarmStay Booking
  </h2>

  <p
    style={{
      fontSize: '1.3rem',        // smaller text
      fontWeight: '300',         // thinner font
      letterSpacing: '0.09em',
      color: '#5a5a5a',
      lineHeight: 1.5,
      margin: 0,
    }}
  >
     1BHK · 2BHK · 3BHK · 4BHK <br />
    ( Pool in Every Farmhouse)
  </p>
</div>


          {/* Quick Links */}
          <div
            className="footer-links"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                fontSize: '0.85rem',
                fontWeight: '700',
                color: '#000000',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                marginBottom: '0.25rem',
              }}
            >
              Quick Links
            </span>
            <Link className="ft-link" href="/" style={{ fontSize: '0.9rem', color: '#333', textDecoration: 'none' }}>
              Home
            </Link>
            <Link className="ft-link" href="/farmhouse" style={{ fontSize: '0.9rem', color: '#333', textDecoration: 'none' }}>
              Farmhouse
            </Link>
            <Link className="ft-link" href="/contact" style={{ fontSize: '0.9rem', color: '#333', textDecoration: 'none' }}>
              Contact Us
            </Link>
          </div>

          {/* Contact */}
          <div
            className="footer-actions"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                fontSize: '0.85rem',
                fontWeight: '700',
                color: '#000000',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                marginBottom: '0.25rem',
              }}
            >
              Get in touch
            </span>
            <a className="ft-link"
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '0.9rem',
                color: '#333',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              WhatsApp
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"/></svg>
            </a>
            <a className="ft-link"
              href={`tel:${contact.tel}`}
              style={{
                fontSize: '0.9rem',
                color: '#333',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              Call
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>
            </a>
            <a className="ft-link"
              href="https://www.instagram.com/aravalifarms_ncr/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '0.9rem',
                color: '#333',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              Instagram
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#E1306C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="#E1306C"/></svg>
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: '1px solid rgba(0,0,0,0.06)',
            padding: '1rem 1.5rem',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: '0.8rem',
              color: '#666',
              letterSpacing: '0.02em',
            }}
          >
            © 2026 www.farmstaybooking.fun — All rights reserved · Choudhary&apos;s Family
          </p>
        </div>
        {/* Floating WhatsApp button */}
        <a
          href="https://wa.me/917903962473"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            right: '1.5rem',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            backgroundColor: whatsAppBg,
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(45, 138, 110, 0.45)',
            zIndex: 999,
            textDecoration: 'none',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.08)'
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(45, 138, 110, 0.5)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.boxShadow = '0 4px 14px rgba(45, 138, 110, 0.45)'
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </footer>
    </>
  )
}

export default Footer
