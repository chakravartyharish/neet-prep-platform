import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'NEET Prep AI Platform',
  description: 'Comprehensive NEET preparation with 50,000+ questions and AI-powered learning',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
