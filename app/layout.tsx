import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'Thendralarasu S - Full Stack & AI Developer',
  description:
    'Full Stack & AI Developer from Chennai. I build and ship AI-powered web apps with Next.js, TypeScript, Python, Supabase and LLMs like Gemini and OpenAI.',
  keywords: [
    'Thendralarasu',
    'Full Stack Developer',
    'AI Developer',
    'Next.js',
    'React',
    'TypeScript',
    'Python',
    'Supabase',
    'Gemini',
    'QA',
    'Chennai',
  ],
  authors: [{ name: 'Thendralarasu S' }],
  openGraph: {
    title: 'Thendralarasu S - Full Stack & AI Developer',
    description: 'I build and ship AI-powered web apps end to end. See my live projects.',
    url: 'https://thendralarasu-portfolio.vercel.app',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thendralarasu S - Full Stack & AI Developer',
    description: 'I build and ship AI-powered web apps end to end. See my live projects.',
  },
}

export const viewport: Viewport = {
  themeColor: '#020617',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-white antialiased`}>{children}</body>
    </html>
  )
}
