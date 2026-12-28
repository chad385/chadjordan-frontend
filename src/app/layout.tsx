import type { Metadata } from 'next';
import { Barlow_Condensed, IBM_Plex_Mono, Inter } from 'next/font/google';
import NavBar from '@/components/layout/NavBar';
import Footer from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { getTokens, buildRootCssVariables } from '@/lib/theme/tokens';
import { absoluteUrl, configuredSiteUrl } from '@/lib/site-url';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
  variable: '--font-display',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
});

const SITE = configuredSiteUrl();
const TITLE = `${SITE_NAME} — Creative direction, applied AI, and repeatable systems.`;
const OG_IMAGE = absoluteUrl('/media/nordlys/nordlys-03-hero-landscape-fog.webp', SITE);

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: TITLE,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    type: 'website',
    url: SITE,
    images: [{ url: OG_IMAGE, alt: 'NORDLYS campaign still, a figure walking into fog' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: SITE_DESCRIPTION, images: [OG_IMAGE] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const tokens = getTokens();

  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <head>
        <style
          id="theme-tokens"
          dangerouslySetInnerHTML={{ __html: `:root{${buildRootCssVariables(tokens)}}` }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            url: SITE,
            description: SITE_DESCRIPTION,
            publisher: {
              '@type': 'Person',
              name: 'Chad Jordan',
              url: SITE,
            },
          }}
        />
        <NavBar />
        <div id="content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
