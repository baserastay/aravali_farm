import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Farmhouse | Aravali Farm',
  description: 'Explore our two private farmhouses in Gurgaon and Noida, Delhi NCR — private pool, lawns and more.',
}

export default function FarmhouseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}


