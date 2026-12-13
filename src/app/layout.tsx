import './globals.css';
import { cx } from '../utils';
import { Barlow_Condensed, Inter, JetBrains_Mono } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import siteMetadata from '../utils/siteMetaData';
import GoogleAnalytics from '../components/Analytics/GoogleAnalytics';
import SchemaMarkup from '../components/SEO/SchemaMarkup';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ReactNode } from 'react';
import ClientOnlyComponents from './ClientOnlyComponents';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
  variable: '--font-display',
  preload: true,
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-in',
  preload: true,
  adjustFontFallback: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-mono',
  preload: true,
});

export const metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    template: `%s | ${siteMetadata.author}`,
    default: siteMetadata.title,
  },
  description: siteMetadata.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMetadata.title,
    images: [siteMetadata.socialBanner],
  },
  other: {
    'dns-prefetch': 'https://fonts.googleapis.com https://fonts.gstatic.com',
    'google-adsense-account': 'ca-pub-8640955536193345',
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang='en' className='dark' suppressHydrationWarning>
      <head>
        <script
          async
          crossOrigin='anonymous'
          src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8640955536193345'
        />
      </head>
      <body
        className={cx(
          barlowCondensed.variable,
          inter.variable,
          jetbrainsMono.variable,
          'font-in bg-[#07080B] text-[#F4F5F7] antialiased selection:bg-[#F5B800] selection:text-[#07080B]'
        )}
        suppressHydrationWarning
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `(function() {
  try {
    document.documentElement.classList.add('dark');
  } catch (e) {}
})();`,
          }}
        />
        <GoogleAnalytics GA_TRACKING_ID={process.env.NEXT_PUBLIC_GA_ID} />
        <SchemaMarkup
          type='Person'
          name={siteMetadata.author}
          description={siteMetadata.description}
          url={siteMetadata.siteUrl}
          image={siteMetadata.socialBanner}
          author={siteMetadata.author}
          datePublished={new Date().toISOString()}
          dateModified={new Date().toISOString()}
          articleBody={siteMetadata.description}
        />
        <Header />
        {children}
        <Footer />
        <ClientOnlyComponents />
        <SpeedInsights />
      </body>
    </html>
  );
}
