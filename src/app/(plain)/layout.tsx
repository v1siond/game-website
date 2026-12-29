import type { Metadata } from 'next'
import { SiteHeader } from '@/components/plain/SiteHeader'
import { SITE_ORIGIN } from '@/lib/seo'
import { themeScript } from '@/lib/plain/theme'
import '@/styles/plain.css'

// Every relative metadata URL of a plain page (canonicals, the share card) resolves against the site's address.
export const metadata: Metadata = {
  metadataBase: SITE_ORIGIN,
}

// The plain site's document: the home page, the blog index and the lessons, English, with its own header and the
// dark mode switch. It carries no world: the worlds are at /interactive. The theme script is the body's first
// child, so it sets data-theme on <html> before anything paints; the attribute then differs from the server's on
// purpose, which suppressHydrationWarning covers.
export default function PlainLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-full bg-paper font-sans text-base leading-[1.55] text-ink antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <SiteHeader />
        {children}
      </body>
    </html>
  )
}
