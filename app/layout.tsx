import type { Metadata, Viewport } from 'next';
import { Sora, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';
import LoadingScreen from '@/components/LoadingScreen';
import { siteContent } from '@/content/site';

const { meta, footer, contact } = siteContent;

const fontDisplay = Sora({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const fontBody = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#030305',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(meta.siteUrl),
  title: {
    default: meta.title,
    template: '%s | Orenty',
  },
  description: meta.description,
  // './' resolves to the current page, so every route gets its own canonical address
  alternates: { canonical: './' },
  authors: [{ name: 'Orenty' }],
  creator: 'Orenty',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: './',
    siteName: 'Orenty',
    images: [{ url: '/share-preview.jpg', width: 1200, height: 630, alt: 'Orenty' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/share-preview.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png' }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Orenty',
  url: meta.siteUrl,
  logo: `${meta.siteUrl}/brand/orenty-logo-black.png`,
  description: meta.description,
  email: contact.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
  sameAs: footer.socials.map((s) => s.href),
};

// Runs before first paint: plays the logo intro on the first home page visit of a session.
const introScript = `try{if(location.pathname==='/'&&!sessionStorage.getItem('orenty_intro_played')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.intro='';sessionStorage.setItem('orenty_intro_played','true')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-bg font-body text-text selection:bg-white selection:text-black">
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <LoadingScreen />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to main content
        </a>
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main id="main-content" className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
