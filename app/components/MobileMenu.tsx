import Link from 'next/link'
import './Navigation.css'

type Item = { name: string; href: string }

const PHONE_TEL = 'tel:+919211255393'

// Mobile dropdown shared by both navbars: link rows with icons, call as a button.
export default function MobileMenu({ items, onClose }: { items: Item[]; onClose: () => void }) {
  const links = items.filter((it) => !it.name.startsWith('Call'))
  const call = items.find((it) => it.name.startsWith('Call'))
  if (call) links.push({ name: 'Contact us', href: call.href })
  return (
    <div className="nav-mobile-dropdown">
      {links.map((it) => {
        const external = it.href.startsWith('http')
        const icon = it.href === '/farmhouse' ? '🏡' : it.href === '/contact' ? '✉️' : external ? '🌐' : '•'
        const inner = (
          <>
            <span className="nm-icon" aria-hidden="true">{icon}</span>
            <span className="nm-label">{it.name}</span>
            <span className="nm-arrow" aria-hidden="true">{external ? '↗' : '›'}</span>
          </>
        )
        return external ? (
          <a key={it.name} href={it.href} target="_blank" rel="noopener noreferrer" className="nav-mobile-dropdown-link" onClick={onClose}>{inner}</a>
        ) : (
          <Link key={it.name} href={it.href} className="nav-mobile-dropdown-link" onClick={onClose}>{inner}</Link>
        )
      })}
      {call && (
        <a href={PHONE_TEL} className="nav-mobile-call" onClick={onClose}>
          <span aria-hidden="true">📞</span> {call.name.replace(/^Call us\s*-\s*/, 'Call ')}
        </a>
      )}
    </div>
  )
}
