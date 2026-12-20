// "Basera Stays" promo block shown on /farmhouse above the footer.
const SITE = 'https://baserastay.in'

const LINKS = [
  { label: 'Farmhouses', sub: 'Private pools, parties & weekends', href: `${SITE}/farmhouses-in-gurgaon`, icon: '🏡' },
  { label: 'Hotels', sub: 'Comfortable rooms for short stays', href: `${SITE}/hotels-in-gurgaon`, icon: '🏨' },
  { label: 'Airbnb stays', sub: 'Homely apartments & rooms', href: `${SITE}/airbnb-in-gurgaon`, icon: '🛋️' },
]

const POINTS = ['Couple friendly', 'Family friendly', 'One-night bookings', 'Corporate stays']

export default function BaseraSection() {
  return (
    <section className="bs">
      <div className="bs-card">
        <div className="bs-text">
          <p className="bs-eyebrow">From the team behind Aravali Farm</p>
          <h2>Explore more stays on <span>Basera Stays</span></h2>
          <p className="bs-desc">
            Our booking site for stays across Gurgaon and Delhi NCR. Browse photos, prices and availability,
            and book directly with us.
          </p>
          <ul className="bs-points">
            {POINTS.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <a className="bs-cta" href={SITE} target="_blank" rel="noopener noreferrer">
            Visit www.baserastay.in <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="bs-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="bs-link">
              <span className="bs-link-icon" aria-hidden="true">{l.icon}</span>
              <span className="bs-link-text">
                <strong>{l.label}</strong>
                <small>{l.sub}</small>
              </span>
              <span className="bs-link-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .bs { background: var(--color-cream-warm); padding: 4.5rem 1.5rem; }
        .bs-card {
          max-width: 1100px; margin: 0 auto; background: #fff; border: 1px solid var(--color-border);
          border-radius: 24px; padding: 3rem; box-shadow: 0 20px 50px -30px rgba(0, 0, 0, 0.25);
          display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 3rem; align-items: center;
        }
        .bs-eyebrow { font-size: 0.72rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--color-accent); font-weight: 600; margin: 0 0 0.75rem; }
        .bs-text h2 { font-size: clamp(1.7rem, 3.4vw, 2.4rem); line-height: 1.2; margin: 0 0 0.9rem; color: var(--color-text); font-weight: 600; text-transform: none; }
        .bs-text h2 span { color: var(--color-sage); }
        .bs-desc { color: var(--color-text-muted); line-height: 1.7; margin: 0 0 1.25rem; font-size: 0.98rem; text-transform: none; }
        .bs-points { list-style: none; padding: 0; margin: 0 0 1.75rem; display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .bs-points li {
          padding: 0.35rem 0.8rem 0.35rem 0.7rem; border-radius: 999px; background: var(--color-cream-warm);
          color: var(--color-text); font-size: 0.82rem; font-weight: 500; text-transform: none;
        }
        .bs-points li::before { content: '✓ '; color: var(--color-sage); font-weight: 700; }
        .bs-cta {
          display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.85rem 1.5rem; border-radius: 10px;
          background: var(--color-text); color: #fff; text-decoration: none; font-weight: 500; font-size: 0.95rem;
          transition: background 0.2s, transform 0.2s;
        }
        .bs-cta:hover { background: var(--color-sage); transform: translateY(-2px); }

        .bs-links { display: grid; gap: 0.75rem; }
        .bs-link {
          display: flex; align-items: center; gap: 1rem; padding: 1rem 1.1rem; border-radius: 14px;
          border: 1px solid var(--color-border); background: #fff; color: var(--color-text); text-decoration: none;
          transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
        }
        .bs-link:hover { border-color: var(--color-sage); box-shadow: 0 10px 24px -14px rgba(0, 0, 0, 0.3); transform: translateY(-2px); }
        .bs-link-icon {
          width: 46px; height: 46px; flex-shrink: 0; border-radius: 12px; background: var(--color-cream-warm);
          display: flex; align-items: center; justify-content: center; font-size: 1.35rem;
        }
        .bs-link-text { flex: 1; display: flex; flex-direction: column; gap: 0.15rem; text-transform: none; }
        .bs-link-text strong { font-weight: 600; font-size: 1rem; }
        .bs-link-text small { color: var(--color-text-muted); font-size: 0.82rem; }
        .bs-link-arrow { color: var(--color-sage); font-size: 1.1rem; }

        @media (max-width: 900px) {
          .bs { padding: 3rem 1rem; }
          .bs-card { grid-template-columns: minmax(0, 1fr); gap: 2rem; padding: 1.75rem 1.25rem; border-radius: 18px; }
          .bs-cta { display: flex; justify-content: center; }
        }
      `}</style>
    </section>
  )
}
