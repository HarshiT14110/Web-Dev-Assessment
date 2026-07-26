import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BrandStory | Digital Marketing Agency In Abu Dhabi',
  description: 'Looking for a digital marketing agency in Abu Dhabi? With 12+ years of expertise, BrandStory delivers culturally intelligent, data-driven strategies that connect your brand with high-intent UAE audiences.',
  keywords: ['Digital Marketing Agency Abu Dhabi', 'SEO Abu Dhabi', 'PPC Agency Abu Dhabi', 'Social Media Marketing Abu Dhabi', 'BrandStory'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#04040A] text-white min-h-screen antialiased selection:bg-purple-600 selection:text-white">
        {children}
      </body>
    </html>
  )
}
