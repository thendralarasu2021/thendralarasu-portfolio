import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Thendralarasu S - Software Engineer Portfolio',
  description: 'Full Stack Developer specializing in Python, ReactJS, Next.js, and AI solutions. Building scalable web applications with modern technologies.',
  keywords: ['Software Engineer', 'Full Stack Developer', 'Python', 'React', 'Next.js', 'AI', 'Machine Learning', 'Web Development', 'Thendralarasu'],
  authors: [{ name: 'Thendralarasu S' }],
  openGraph: {
    title: 'Thendralarasu S - Software Engineer',
    description: 'Full Stack Developer specializing in Python, ReactJS, and AI solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thendralarasu S - Software Engineer',
    description: 'Full Stack Developer specializing in Python, ReactJS, and AI solutions',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
