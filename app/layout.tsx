import './globals.css'
import ScrollAnimations from './components/ScrollAnimations'
import localFont from 'next/font/local'

const inter = localFont({
  src: '../public/fonts/customfont.ttf',
  variable: '--font-custom'
})

export const metadata = {
  // Share previews (WhatsApp, Facebook…) need a full image URL on the address the site is served from
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')),
  title: 'Private Farmhouse in Gurgaon | Private Pool & Party Venue | Aravali Farm',
  description: 'Book private farmhouses in Gurgaon, Delhi NCR for pool parties, weddings, and weekend stays. Private, green and spacious, with a private pool, perfect for any occasion. Farmhouse for party in Gurgaon, farmhouse with pool, farmhouse for rent in Gurgaon.',
  keywords: 'farmhouse in gurgaon, farmhouse in delhi, farmhouse in delhi ncr, farmhouse for party in gurgaon, farmhouse for rent in gurgaon, farmhouse for wedding in gurgaon, farmhouse for birthday party in gurgaon, farmhouse with pool in gurgaon, private farmhouse in gurgaon, farmhouse near sohna road gurgaon, farmhouse near delhi for weekend stay, private farmhouse near delhi ncr, farmhouse for day outing in gurgaon, farmhouse for corporate party in gurgaon, farmhouse for family get-together in gurgaon, best farmhouse near gurgaon, affordable farmhouse in delhi ncr, farmhouse booking in gurgaon, pool party farmhouse near delhi, farmhouse for couples near delhi, weekend getaway farmhouse gurgaon, farmhouse with bbq setup, farmhouse with music system, private stays near gurgaon, farmhouse for photoshoot in gurgaon, farmhouse for picnic near delhi ncr, farmhouse on rent for one day, farmhouse with indoor games, private pool farmhouse in delhi ncr',
  icons: {
    icon: "/favicon.ico",   
  },
  openGraph: {
    title: 'Private Farmhouse in Gurgaon | Private Pool & Party Venue | Aravali Farm',
    description: 'Book private farmhouses in Gurgaon, Delhi NCR for pool parties, weddings, and weekend stays. Private, green and spacious, with a private pool, perfect for any occasion.',
    type: 'website',
    url: 'https://aravalifarm.com',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Aravali Farm – Private Farmhouse with Private Pool in Gurgaon' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.jpg'],
    title: 'Private Farmhouse in Gurgaon | Private Pool & Party Venue',
    description: 'Book private farmhouses in Gurgaon, Delhi NCR for pool parties, weddings, and weekend stays.',
  },
  alternates: {
    canonical: 'https://aravalifarm.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['LodgingBusiness', 'EventVenue', 'Hotel'],
    name: 'Aravali Farm - Private Farmhouse in Gurgaon',
    image: 'https://aravalifarm.com/photos/gurgaon-01-1280.webp',
    description: 'Private farmhouse in Gurgaon, Delhi NCR with private pool, lush lawns, and modern amenities. Perfect for farmhouse for party in Gurgaon, farmhouse for wedding in Gurgaon, farmhouse for birthday party in Gurgaon, and weekend stays near Delhi.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Aravali Farm',
      addressLocality: 'Gurgaon',
      addressRegion: 'Haryana',
      postalCode: '122001',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '28.2918',
      longitude: '76.9234'
    },
    url: 'https://aravalifarm.com',
    telephone: '+91-9211255393',
    priceRange: '₹₹',
    starRating: {
      '@type': 'Rating',
      ratingValue: '4.5',
      bestRating: '5'
    },
    amenityFeature: [
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Swimming Pool',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Air Conditioning',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'WiFi',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Parking',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'BBQ Area',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Bonfire',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Sound System',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Garden',
        value: true
      }
    ],
    servesCuisine: 'Indian',
    acceptsReservations: 'https://aravalifarm.com/contact',
    areaServed: {
      '@type': 'City',
      name: 'Gurgaon'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.5',
      reviewCount: '50'
    }
  }

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;900&family=Poppins:wght@200;300;400;500;600;700&display=swap" rel="stylesheet" />
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-1NZK6KW20J"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-1NZK6KW20J');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}><ScrollAnimations />{children}</body>
    </html>
  )
}
