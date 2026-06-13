import type React from "react"
import type { Metadata, Viewport } from "next"
import "./globals.css"
import { Inter } from "next/font/google"
import Script from "next/script"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Chatbot from "@/components/Chatbot"
import { Toaster } from "@/components/ui/toaster"
import { seoConfig } from "@/lib/seo-config"

// Optimize font loading with font-display: swap
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL(seoConfig.siteUrl),
  title: {
    default: seoConfig.defaultTitle,
    template: `%s | ${seoConfig.siteName}`,
  },
  description: seoConfig.defaultDescription,
  keywords: seoConfig.keywords,
  authors: [{ name: seoConfig.author }],
  creator: seoConfig.author,
  publisher: seoConfig.author,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: seoConfig.siteUrl,
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    siteName: seoConfig.siteName,
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Mountain of Solution Faith and Miracle Centre (MSFMC) Logo",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    images: [
      {
        url: "/logo.png",
        alt: "Mountain of Solution Faith and Miracle Centre (MSFMC) Logo",
      },
    ],
    creator: seoConfig.twitterHandle,
    site: seoConfig.twitterHandle,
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
    google: "google1db0d6de3335598e",
  },
  category: "religion",
  other: {
    "msapplication-TileColor": "#C41E3A",
  },
  generator: "v0.app",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#C41E3A",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" itemScope itemType="https://schema.org/Church" className={inter.variable}>
      <head>
        {/* Preload critical resources */}
        <link rel="preload" href="/logo.png" as="image" />

        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link rel="dns-prefetch" href="//hebbkx1anhila5yf.public.blob.vercel-storage.com" />

        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Performance and Security Headers */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />

        {/* Favicon and Icons - Using MSFMC Logo */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="msapplication-TileColor" content="#C41E3A" />
        <link rel="image_src" href="/logo.png" />

        {/* Organization Structured Data */}
        <Script
          id="organization-structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              ...seoConfig.organizationSchema,
              logo: {
                "@type": "ImageObject",
                url: "https://mountainofsolution.org/logo.png",
                width: "400",
                height: "400",
              },
              image: {
                "@type": "ImageObject",
                url: "https://mountainofsolution.org/logo.png",
                width: "400",
                height: "400",
              },
            }),
          }}
        />

        {/* Website Structured Data */}
        <Script
          id="website-structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: seoConfig.siteName,
              url: seoConfig.siteUrl,
              description: seoConfig.defaultDescription,
              inLanguage: "en-US",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${seoConfig.siteUrl}/search?q={search_term_string}`,
                },
                "query-input": "required name=search_term_string",
              },
              publisher: {
                "@type": "Organization",
                name: seoConfig.siteName,
                logo: {
                  "@type": "ImageObject",
                  url: `${seoConfig.siteUrl}/logo.png`,
                },
              },
            }),
          }}
        />

        {/* Place of Worship Structured Data */}
        <Script
          id="place-of-worship-structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "PlaceOfWorship",
              name: "Mountain of Solution Faith and Miracle Centre",
              alternateName: "City of Refuge Headquarters",
              description: "A place of worship, faith, miracles, and spiritual transformation in Abuja, Nigeria",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Plot A50L, Dawaki Hill-Side Estate, Opposite Gwarimpa Bus-Stop",
                addressLocality: "Abuja",
                addressRegion: "Federal Capital Territory",
                postalCode: "900001",
                addressCountry: "NG",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "9.1255401",
                longitude: "7.406460699999999",
              },
              telephone: "+234-808-457-0486",
              email: "mosmiraclecenter@gmail.com",
              url: "https://mountainofsolution.org",
              sameAs: [
                "https://www.facebook.com/mountainofsolution",
                "https://www.youtube.com/mountainofsolution",
                "https://www.instagram.com/mountainofsolution",
              ],
              founder: [
                {
                  "@type": "Person",
                  name: "Prophet Adenuga (Twin 1)",
                  jobTitle: "Senior Pastor and Founder",
                },
                {
                  "@type": "Person",
                  name: "Prophet Adenuga (Twin 2)",
                  jobTitle: "Senior Pastor and Founder",
                },
              ],
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Sunday",
                  opens: "09:00",
                  closes: "12:00",
                  description: "Sunday Service",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Monday",
                  opens: "15:50",
                  closes: "17:00",
                  description: "Monday Double Anointing (Online)",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Wednesday",
                  opens: "09:00",
                  closes: "12:00",
                  description: "Wednesday Service",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Friday",
                  opens: "09:00",
                  closes: "12:30",
                  description: "Friday Service",
                },
              ],
              hasOfferingCatalog: {
                "@type": "OfferingCatalog",
                name: "Church Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Sunday Worship Service",
                      description: "Weekly worship service with preaching, praise, and fellowship",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Monday Double Anointing",
                      description: "Special online prayer and anointing service",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Wednesday Service",
                      description: "Mid-week service for spiritual growth and fellowship",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Friday Service",
                      description: "End of week service for thanksgiving and preparation",
                    },
                  },
                ],
              },
              amenityFeature: [
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Parking Available",
                  value: true,
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Wheelchair Accessible",
                  value: true,
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Live Streaming",
                  value: true,
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Children's Ministry",
                  value: true,
                },
              ],
            }),
          }}
        />

        {/* Local Business Structured Data */}
        <Script
          id="local-business-structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": `${seoConfig.siteUrl}#organization`,
              name: "Mountain of Solution Faith and Miracle Centre",
              image: "/logo.png",
              telephone: "+234-808-457-0486",
              email: "mosmiraclecenter@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Plot A50L, Dawaki Hill-Side Estate, Opposite Gwarimpa Bus-Stop",
                addressLocality: "Abuja",
                addressRegion: "Federal Capital Territory",
                postalCode: "900001",
                addressCountry: "NG",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "9.1255401",
                longitude: "7.406460699999999",
              },
              url: seoConfig.siteUrl,
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Sunday",
                  opens: "09:00",
                  closes: "12:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Wednesday",
                  opens: "09:00",
                  closes: "12:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Friday",
                  opens: "09:00",
                  closes: "12:30",
                },
              ],
            }),
          }}
        />
      </head>
      <body className={inter.className} itemScope itemType="https://schema.org/WebPage">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1" role="main" itemProp="mainContentOfPage">
            {children}
          </main>
          <Footer />
        </div>
        <Chatbot />
        <Toaster />

        {/* Load scripts with proper strategy */}
        <Script src="https://gtweb.gtbank.com/GTPayService/api/v1/js/gtpay.min.js" strategy="lazyOnload" />

        {/* Google Analytics - Replace with actual tracking ID */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID', {
              page_title: document.title,
              page_location: window.location.href,
            });
          `}
        </Script>
      </body>
    </html>
  )
}
