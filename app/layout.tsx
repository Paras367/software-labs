import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { SITE } from "@/lib/site";

/* -------------------------------------------------------------------------- */
/*                                 FONTS                                      */
/* -------------------------------------------------------------------------- */

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  preload: true,
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
  preload: true,
});

/* -------------------------------------------------------------------------- */
/*                                VIEWPORT                                    */
/* -------------------------------------------------------------------------- */

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0B2545" },
  ],
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  interactiveWidget: "resizes-visual",
};

/* -------------------------------------------------------------------------- */
/*                                METADATA                                    */
/* -------------------------------------------------------------------------- */

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.authorName, url: SITE.github }],
  creator: SITE.authorName,
  publisher: SITE.name,
  referrer: "origin-when-cross-origin",
  category: "technology",
  classification: "Software Development",
  // robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  keywords: [
    "software development company",
    "source code marketplace",
    "developer tools",
    "Next.js starter kits",
    "AI applications",
    "custom software engineering",
    "TypeScript",
    "React",
    "SaaS boilerplates",
    "SoftwareLabs",
    SITE.authorName,
  ],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#6366f1" },
    ],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: SITE.name,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: SITE.title,
        type: "image/svg+xml",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    creator: `@${SITE.authorHandle}`,
    site: `@${SITE.authorHandle}`,
    images: ["/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "Coy8EDe0asgJ53OPW8SuXW6RcZOTxjx33E-QiWITZYA",
  },
  alternates: {
    canonical: SITE.url,
  },
  other: {
    // Security & performance hints
    "X-UA-Compatible": "IE=edge",
    // Additional structured hints
    "geo.region": "IN-PB",
    "geo.placename": "Chandigarh",
    "geo.position": "30.7333;76.7794",
    "ICBM": "30.7333, 76.7794",
    // Copyright
    copyright: `© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.`,
  },
};

/* -------------------------------------------------------------------------- */
/*                           STRUCTURED DATA (JSON-LD)                        */
/* -------------------------------------------------------------------------- */

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/icon.svg`,
  description: SITE.description,
  founder: {
    "@type": "Person",
    name: SITE.authorName,
    url: SITE.github,
  },
  sameAs: [
    SITE.socials?.github,
    SITE.socials?.linkedin,
    SITE.socials?.twitter,
  ].filter(Boolean),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chandigarh",
    addressCountry: "IN",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  inLanguage: "en-US",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE.url}/#products?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

/* -------------------------------------------------------------------------- */
/*                              ROOT LAYOUT                                   */
/* -------------------------------------------------------------------------- */

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* ── Resource hints for performance ── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://vercel.com" crossOrigin="anonymous" />

        {/* DNS prefetch for external domains */}
        <link rel="dns-prefetch" href={SITE.url} />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />

        {/* PWA manifest & icons */}
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#6366f1" />

        {/* Theme color for browsers */}
        <meta name="theme-color" content="#0B2545" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="color-scheme" content="dark light" />

        {/* Security & permissions hints */}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta name="permissions-policy" content="camera=(), microphone=(), geolocation=()" />

        {/* Prevent FOUC */}
        <style>{`
          html { scroll-behavior: smooth; }
          @media (prefers-reduced-motion: reduce) {
            html { scroll-behavior: auto; }
            *, *::before, *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
          /* Hide content until fonts load to prevent layout shift */
          .font-loading { visibility: hidden; }
          .font-loaded { visibility: visible; }
        `}</style>

        {/* ── Structured Data (JSON-LD) ── */}
        <Script
          id="schema-organization"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Script
          id="schema-website"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>

      <body className="min-h-screen bg-lab-navy text-lab-ice selection:bg-lab-accent/30 selection:text-lab-ice">
        {/* ── Skip to main content (Accessibility) ── */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-lab-accent focus:px-4 focus:py-2 focus:text-lab-navy focus:font-bold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-lab-accent focus:ring-offset-2 focus:ring-offset-lab-navy"
        >
          Skip to main content
        </a>

        {/* ── Top loading progress bar ── */}
        <div
          id="page-loader"
          className="fixed inset-x-0 top-0 z-[200] h-[2px] bg-lab-accent/20 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-lab-accent to-rose-400 transition-all duration-300"
            style={{ width: "0%" }}
          />
        </div>

        {/* ── JS detection flag (runs before any content renders) ── */}
        <Script id="js-flag" strategy="beforeInteractive">
          {`
            document.documentElement.classList.add('js');
            document.documentElement.classList.remove('no-js');
            document.documentElement.classList.add('font-loaded');
          `}
        </Script>

        {/* ── Console branding (developer easter egg) ── */}
        <Script id="console-brand" strategy="afterInteractive">
          {`
            console.log(
              '%c SOFTWARELABS %c Built with ☕ in India ',
              'background: linear-gradient(135deg, #818cf8, #22d3ee); color: #0B2545; font-weight: bold; padding: 8px 12px; border-radius: 4px 0 0 4px; font-size: 14px;',
              'background: #0B2545; color: #818cf8; padding: 8px 12px; border-radius: 0 4px 4px 0; font-size: 14px; border: 1px solid #818cf8;'
            );
            console.log(
              '%c👋 Curious developer? Reach out at ' + '${SITE.email}',
              'color: #22d3ee; font-size: 12px; font-style: italic;'
            );
          `}
        </Script>

        {/* ── Page loader script ── */}
        <Script id="page-loader" strategy="afterInteractive">
          {`
            (function() {
              const loader = document.getElementById('page-loader');
              if (!loader) return;
              const bar = loader.querySelector('div');
              let progress = 0;
              const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress > 90) { clearInterval(interval); return; }
                bar.style.width = progress + '%';
              }, 100);
              window.addEventListener('load', () => {
                bar.style.width = '100%';
                setTimeout(() => { loader.style.opacity = '0'; }, 300);
                setTimeout(() => { loader.remove(); }, 600);
              });
            })();
          `}
        </Script>

        {/* ── Performance monitoring (dev only) ── */}
        <Script id="perf-monitor" strategy="afterInteractive">
          {`
            if (process.env.NODE_ENV === 'development' && 'performance' in window) {
              window.addEventListener('load', () => {
                setTimeout(() => {
                  const perf = performance.getEntriesByType('navigation')[0];
                  if (perf) {
                    console.log('🚀 Page Load Performance:', {
                      'DNS Lookup': Math.round(perf.domainLookupEnd - perf.domainLookupStart) + 'ms',
                      'TCP Connection': Math.round(perf.connectEnd - perf.connectStart) + 'ms',
                      'DOM Interactive': Math.round(perf.domInteractive) + 'ms',
                      'DOM Complete': Math.round(perf.domComplete) + 'ms',
                      'Load Event': Math.round(perf.loadEventEnd) + 'ms',
                    });
                  }
                }, 0);
              });
            }
          `}
        </Script>

        {/* ── Error boundary fallback ── */}
        <Script id="error-handler" strategy="afterInteractive">
          {`
            window.addEventListener('error', (e) => {
              console.error('⚠️ Runtime error:', e.message);
            });
            window.addEventListener('unhandledrejection', (e) => {
              console.error('⚠️ Unhandled promise rejection:', e.reason);
            });
          `}
        </Script>

        {/* ── Main content area ── */}
        <main id="main-content" role="main">
          {children}
        </main>

        {/* ── Live region for screen reader announcements ── */}
        <div
          id="live-region"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        />

        {/* ── Noscript fallback ── */}
        <noscript>
          <div className="fixed inset-0 z-[300] flex items-center justify-center bg-lab-navy p-8 text-center">
            <div className="max-w-md">
              <h1 className="text-2xl font-bold text-white mb-4">JavaScript Required</h1>
              <p className="text-lab-ice/70">
                {SITE.name} requires JavaScript to function properly. Please enable JavaScript in your browser settings to continue.
              </p>
            </div>
          </div>
        </noscript>
      </body>
    </html>
  );
}