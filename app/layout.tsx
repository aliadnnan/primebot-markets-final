import type { Metadata, Viewport } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { AuthProvider } from '@/lib/auth-context'
import { GoogleAnalytics } from '@/lib/ga-init'

export const metadata: Metadata = {
  metadataBase: new URL('https://primebot-markets-final.vercel.app'),
  title: 'Gold (XAUUSD) Trading Bots for MT5 | PrimeBot Markets',
  description: 'Automated gold (XAUUSD) trading bots and MT5 Expert Advisors with lifetime licenses: PRIME SCALPER EA, PRIME HEDGE EA and PRIME AI ALGORITHM EA. Honest risk framing, cent-account friendly, step-by-step setup guides.',
  keywords: 'gold trading bot, XAUUSD trading bot, MT5 expert advisor, gold EA, auto trading bot, forex trading bot, automated gold trading, PRIME SCALPER EA, PRIME HEDGE EA, PRIME AI ALGORITHM EA, cent account trading bot',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: 'PrimeBot Markets',
    title: 'Gold (XAUUSD) Trading Bots for MT5 | PrimeBot Markets',
    description: 'Automated gold (XAUUSD) trading bots and MT5 Expert Advisors with lifetime licenses. Honest risk framing, cent-account friendly, step-by-step setup guides.',
    url: 'https://primebot-markets-final.vercel.app/',
    images: [{ url: '/icons/icon-512.png', width: 512, height: 512, alt: 'PrimeBot Markets' }],
  },
  twitter: {
    card: 'summary',
    title: 'Gold (XAUUSD) Trading Bots for MT5 | PrimeBot Markets',
    description: 'Automated gold (XAUUSD) trading bots and MT5 Expert Advisors with lifetime licenses: PRIME SCALPER, PRIME HEDGE and PRIME AI ALGORITHM EA.',
    images: ['/icons/icon-512.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: [
      'cPdr5VwI40GRyB-9L66rLM6D4vWq_Dd-xV17pBR6BwQ',
      'aYd30TYqoma0Lm341T1-ihTrIts5eqJ4lKyCppShmF0',
    ],
  },
  // PWA: Next auto-links app/manifest.ts; icons declared here for browsers
  // and iOS (apple-touch-icon) that read them from the document head.
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#0f172a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <GoogleAnalytics />
        <meta name="google-site-verification" content="cPdr5VwI40GRyB-9L66rLM6D4vWq_Dd-xV17pBR6BwQ" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'PrimeBot Markets',
              url: 'https://primebot-markets-final.vercel.app/',
              logo: 'https://primebot-markets-final.vercel.app/icons/icon-512.png',
              makesOffer: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'SoftwareApplication',
                    name: 'PRIME SCALPER EA',
                    applicationCategory: 'FinanceApplication',
                    operatingSystem: 'MetaTrader 5',
                    description:
                      'Automated gold (XAUUSD) scalping Expert Advisor for MT5 with a lifetime license.',
                  },
                  price: '200',
                  priceCurrency: 'USD',
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'SoftwareApplication',
                    name: 'PRIME HEDGE EA',
                    applicationCategory: 'FinanceApplication',
                    operatingSystem: 'MetaTrader 5',
                    description:
                      'Automated gold (XAUUSD) hedging Expert Advisor for MT5 with a lifetime license.',
                  },
                  price: '350',
                  priceCurrency: 'USD',
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'SoftwareApplication',
                    name: 'PRIME AI ALGORITHM EA',
                    applicationCategory: 'FinanceApplication',
                    operatingSystem: 'MetaTrader 5',
                    description:
                      'AI-driven automated gold (XAUUSD) trading Expert Advisor for MT5 with a lifetime license.',
                  },
                  price: '1000',
                  priceCurrency: 'USD',
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <AuthProvider>
          <Header />
          <main>
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </AuthProvider>
      </body>
    </html>
  )
}
