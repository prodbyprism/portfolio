import type { Metadata, Viewport } from 'next'
import { DM_Sans, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { siteConfig } from '@/config/site'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

const seo = siteConfig.seo ?? {}
const baseUrl = seo.baseUrl || process.env.NEXT_PUBLIC_BASE_URL || 'https://links.example.com'
const title = seo.title || `${siteConfig.profile.name} | Links`
const description = seo.description || siteConfig.profile.bio

export const metadata: Metadata = {
  title,
  description,
  generator: 'v0.app',
  authors: seo.author ? [{ name: seo.author }] : undefined,
  keywords: seo.keywords,
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title,
    description,
    url: baseUrl,
    siteName: siteConfig.profile.name,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: seo.ogImage || '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    creator: seo.twitterHandle,
    images: [seo.ogImage || '/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f7f9' },
    { media: '(prefers-color-scheme: dark)', color: '#181820' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const themeScript = `
  (function() {
    try {
      var stored = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var dark = stored ? stored === 'dark' : ${siteConfig.theme?.defaultMode === 'dark' ? 'true' : 'prefersDark'};
      document.documentElement.classList.toggle('dark', dark);
    } catch (e) {}
  })();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${dmSans.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
