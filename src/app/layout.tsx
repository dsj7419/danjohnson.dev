import '@/styles/globals.css'

import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'

import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { defaultMetadata } from '@/config/seo'
import { siteConfig } from '@/config/site'
import { fontBody, fontHeading, fontMono } from '@/lib/fonts'

export const metadata: Metadata = defaultMetadata

const themeScript =
  `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches);document.documentElement.classList.toggle('dark',d)}catch(e){}})()` as const

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fontHeading.variable} ${fontBody.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${siteConfig.name}: Writing`}
          href="/writing/feed.xml"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-(--color-bg) text-(--color-text) antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-accent-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-(--color-on-accent)"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        {/* Cookieless page views (Vercel Web Analytics); same-origin, so the CSP needs no change. */}
        <Analytics />
      </body>
    </html>
  )
}
