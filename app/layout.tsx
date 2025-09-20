import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Diyar-e-Sakoon | Education for Underprivileged Children',
  description: 'Providing free formal education, Quran education, vocational training and healthcare to street children and underprivileged people in Pakistan.',
  keywords: 'education, charity, Pakistan, underprivileged, children, school, healthcare, vocational training',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
