import type { Metadata } from 'next'
import { Noto_Serif, IBM_Plex_Sans } from 'next/font/google'
import './globals.css'
import NavigationWrapper from '@/components/NavigationWrapper'
import Footer from '@/components/Footer'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import MetaPixel from '@/components/MetaPixel'
import ScrollTracker from '@/components/ScrollTracker'
import ExitIntentPopup from '@/components/ExitIntentPopup'
import ChromeGate from '@/components/ChromeGate'
import Script from 'next/script'
import { OG_IMAGE } from '@/lib/seo'

// Emily chat widget on/off switch. Off since 2026-10-28; flip to true to restore.
const EMILY_CHAT_ENABLED = false

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-noto-serif',
  display: 'swap',
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Massage Chair Finder, Find the Right Chair for Your Body',
    template: '%s | Massage Chair Finder',
  },
  description:
    'Find the massage chair that fits your body, your space, and your budget.',
  metadataBase: new URL('https://www.massagechairfinder.com'),
  openGraph: {
    type: 'website',
    siteName: 'Massage Chair Finder',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    images: [OG_IMAGE.url],
  },
  other: {
    'p:domain_verify': '73bf3c39201c0d9252eb77e95e611435',
    // FlexOffers publisher site verification (2026-12-17). Keep: removing it can un-verify the site.
    'fo-verify': '4f89c544-18d4-4e13-80a6-a477b65a8cd6',
  },
}

const siteSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.massagechairfinder.com/#website',
      url: 'https://www.massagechairfinder.com',
      name: 'Massage Chair Finder',
      description:
        'Find the massage chair that fits your body, your space, and your budget.',
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.massagechairfinder.com/#organization',
      name: 'Massage Chair Finder',
      url: 'https://www.massagechairfinder.com',
    },
  ],
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${ibmPlexSans.variable}`}>
      <body className="bg-background text-charcoal min-h-screen flex flex-col">
        {/* Impact.com website verification (edit-content method): crawlable text kept in page source, visually hidden */}
        <p style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap' }}>Impact-Site-Verification: f2d064d1-4f6f-44dc-957f-73d0cce73f3c</p>
        <GoogleAnalytics />
        <MetaPixel />
        <ScrollTracker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: siteSchema }}
        />
        <ChromeGate>
          <NavigationWrapper />
        </ChromeGate>
        <main className="flex-1">{children}</main>
        <ChromeGate>
          <Footer />
        </ChromeGate>
        <ChromeGate>
          <ExitIntentPopup />
        </ChromeGate>
        {/* Cloudflare Turnstile (invisible bot protection on forms) */}
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          async
          defer
        />
        {/* Emily AI Chair Advisor: switched off 2026-10-28 to stop API spend
            (Sonnet + full knowledge base on every message). Backend
            emily-chat-backend.vercel.app is still deployed; set
            EMILY_CHAT_ENABLED to true below to bring the widget back. */}
        {EMILY_CHAT_ENABLED && (
          <>
            <Script id="emily-chat-config" strategy="beforeInteractive">
              {`window.MCFChatConfig = { backendUrl: 'https://emily-chat-backend.vercel.app' };`}
            </Script>
            <Script
              src="https://emily-chat-backend.vercel.app/widget.js"
              strategy="afterInteractive"
            />
          </>
        )}
      </body>
    </html>
  )
}
