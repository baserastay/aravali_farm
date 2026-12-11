import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PropertyDetails from '@/app/components/PropertyDetails'
import Footer from '@/app/components/Footer'
import ScrollToTopButton from '@/app/components/ScrollToTopButton'
import { properties } from '@/app/data/properties'

type Props = { params: { id: string } }

// Static export: one page per property (/property/gurgaon, /property/noida)
export async function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }))
}

// Each property gets its own browser-tab / search-result title
export function generateMetadata({ params }: Props): Metadata {
  const p = properties.find((x) => x.id === params.id)
  if (!p) return { title: 'Property not found | Aravali Farm', robots: { index: false } }
  const title = `${p.title} | Aravali Farm`
  const description = p.description.replace(/\s+/g, ' ').trim().slice(0, 160)
  return { title, description, alternates: { canonical: `https://aravalifarm.com/property/${p.id}` }, openGraph: { title, description, images: [p.coverImage || p.images[0]] } }
}

export default function PropertyPage({ params }: Props) {
  if (!properties.some((p) => p.id === params.id)) notFound()
  return (
    <main style={{ background: 'white', minHeight: '100vh' }}>
      <div>
        <PropertyDetails propertyId={params.id} />
      </div>
      <Footer />
      <ScrollToTopButton />
    </main>
  )
}
