// Home page SEO sections: "Why guests choose Aravali Farm" and FAQ (with FAQPage structured data).
// Facts here come from the property data and the Contact page FAQ: keep them in step when those change.
import { PHONE } from '@/app/data/properties'

const REASONS = [
  {
    icon: '🏊',
    title: 'Private farmhouse with private pool',
    text: 'Book the entire farmhouse for your group, with a private swimming pool that only your guests use. No shared spaces, no strangers.',
  },
  {
    icon: '🎵',
    title: 'Music allowed till late night',
    text: 'One of the few party farmhouses in Gurgaon with no music restrictions: enjoy your music system until 4 AM.',
  },
  {
    icon: '🎉',
    title: 'Perfect party venue in Gurgaon',
    text: 'Ideal for birthday parties, anniversaries, pool parties, family get-togethers and corporate outings near Delhi NCR.',
  },
  {
    icon: '🏡',
    title: '3 BHK in Gurgaon, 2 BHK in Noida',
    text: 'Two private farmhouses in Delhi NCR with comfortable rooms, a living room, kitchen and clean bathrooms for overnight stays.',
  },
  {
    icon: '🌿',
    title: 'Gazebo, lawn and bonfire area',
    text: 'Spacious green lawns, a relaxing gazebo, bonfire and outdoor seating, plus cricket, football and indoor games.',
  },
  {
    icon: '🚗',
    title: 'Free private parking',
    text: 'Free parking inside the farmhouse for up to 6 vehicles, with more arranged on request for larger groups.',
  },
]

const FAQS = [
  {
    q: 'Is Aravali Farm a private farmhouse in Gurgaon?',
    a: 'Yes. Aravali Farm is a private 3 BHK farmhouse in Gurgaon, nestled in the Aravalis. You book the entire property, including the private swimming pool, gazebo and lawn. We also have a private 2 BHK farmhouse in Noida.',
  },
  {
    q: 'Does the farmhouse have a private swimming pool?',
    a: 'Yes. Both our farmhouses in Gurgaon and Noida have a private swimming pool for your group only.',
  },
  {
    q: 'Can we play loud music at night?',
    a: 'Yes. There are no music restrictions at our property, and you can play music until 4 AM. This makes Aravali Farm a popular farmhouse for night parties in Gurgaon.',
  },
  {
    q: 'Is Aravali Farm good for a birthday party or pool party in Gurgaon?',
    a: 'Yes. Guests book Aravali Farm for birthday parties, anniversaries, pool parties, family get-togethers, corporate outings and weekend getaways near Delhi.',
  },
  {
    q: 'What are the check-in and check-out times?',
    a: 'Check-in is at 1:00 PM and check-out is at 10:00 AM. Early check-in or late check-out may be possible when there is no booking the day before or after.',
  },
  {
    q: 'What amenities are included?',
    a: 'A private swimming pool, gazebo, bonfire area, barbecue, fully equipped kitchen, air-conditioned rooms, Wi-Fi, music system, garden with outdoor seating, indoor and outdoor games, and free parking.',
  },
  {
    q: 'Is parking available at the farmhouse?',
    a: 'Yes. Free parking for up to 6 vehicles is available inside the farmhouse. More parking can be arranged on request for larger groups.',
  },
  {
    q: 'Is the farmhouse pet friendly?',
    a: 'Yes, well-behaved pets are welcome. Please let us know in advance.',
  },
  {
    q: 'Can you arrange food or catering for our event?',
    a: 'Yes, we can arrange catering for your celebration. Share your requirements in advance and we will help you plan the menu.',
  },
  {
    q: 'How do I book Aravali Farm?',
    a: `Call or WhatsApp us on ${PHONE}, or send an enquiry from the website. We will confirm availability and price for your dates.`,
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export function WhyChooseUs() {
  return (
    <section className="hi-why" aria-labelledby="why-title">
      <div className="hi-wrap">
        <p className="hi-eyebrow">Private farmhouse in Gurgaon &amp; Noida</p>
        <h2 id="why-title">Why guests choose Aravali Farm</h2>
        <p className="hi-lead">
          A private farmhouse with a pool for parties, celebrations and weekend stays in Delhi NCR,
          with the whole property to yourselves.
        </p>
        <div className="hi-grid">
          {REASONS.map((r) => (
            <article key={r.title} className="hi-card">
              <span className="hi-icon" aria-hidden="true">{r.icon}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
      </div>
      <style>{CSS}</style>
    </section>
  )
}

export function HomeFAQ() {
  return (
    <section className="hi-faq" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="hi-wrap hi-narrow">
        <p className="hi-eyebrow">FAQ</p>
        <h2 id="faq-title">Frequently asked questions</h2>
        <div className="hi-faq-list">
          {FAQS.map((f, i) => (
            <details key={f.q} className="hi-faq-item" open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <style>{CSS}</style>
    </section>
  )
}

const CSS = `
  .hi-why, .hi-faq { padding: 4.5rem 1.25rem; font-family: var(--font-body); }
  .hi-why { background: #fff; }
  .hi-faq { background: var(--color-cream-warm); }
  .hi-wrap { max-width: 1150px; margin: 0 auto; text-align: center; }
  .hi-narrow { max-width: 820px; }
  .hi-eyebrow { font-size: 0.75rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--color-accent); font-weight: 600; margin: 0 0 0.6rem; }
  .hi-why h2, .hi-faq h2 { font-size: clamp(1.8rem, 4vw, 2.6rem); margin: 0 0 0.8rem; color: var(--color-text); font-weight: 600; text-transform: none; }
  .hi-lead { color: var(--color-text-muted); line-height: 1.7; max-width: 640px; margin: 0 auto 2.5rem; text-transform: none; }
  .hi-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.25rem; text-align: left; }
  .hi-card { background: var(--color-cream-section, #faf8f4); border: 1px solid var(--color-border); border-radius: 16px; padding: 1.5rem; transition: transform 0.2s, box-shadow 0.2s; }
  .hi-card:hover { transform: translateY(-3px); box-shadow: 0 14px 30px -18px rgba(0, 0, 0, 0.3); }
  .hi-icon { width: 46px; height: 46px; border-radius: 12px; background: #fff; border: 1px solid var(--color-border); display: flex; align-items: center; justify-content: center; font-size: 1.35rem; margin-bottom: 0.9rem; }
  .hi-card h3 { font-size: 1.05rem; margin: 0 0 0.45rem; color: var(--color-text); font-weight: 600; text-transform: none; font-family: var(--font-body); }
  .hi-card p { margin: 0; color: var(--color-text-muted); line-height: 1.6; font-size: 0.93rem; text-transform: none; }
  .hi-faq-list { display: grid; gap: 0.75rem; text-align: left; margin-top: 2rem; }
  .hi-faq-item { background: #fff; border: 1px solid var(--color-border); border-radius: 12px; padding: 0 1.25rem; }
  .hi-faq-item summary { cursor: pointer; list-style: none; padding: 1.1rem 2rem 1.1rem 0; position: relative; font-weight: 500; color: var(--color-text); text-transform: none; }
  .hi-faq-item summary::-webkit-details-marker { display: none; }
  .hi-faq-item summary::after { content: '+'; position: absolute; right: 0; top: 50%; transform: translateY(-50%); font-size: 1.4rem; color: var(--color-sage); transition: transform 0.2s; }
  .hi-faq-item[open] summary::after { content: '–'; }
  .hi-faq-item p { margin: 0 0 1.1rem; color: var(--color-text-muted); line-height: 1.7; font-size: 0.95rem; text-transform: none; }
  @media (max-width: 600px) {
    .hi-why, .hi-faq { padding: 3.25rem 1rem; }
    .hi-grid { grid-template-columns: minmax(0, 1fr); }
  }
`
