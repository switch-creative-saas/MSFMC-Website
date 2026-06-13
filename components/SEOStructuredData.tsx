import Script from "next/script"

interface SEOStructuredDataProps {
  type: "organization" | "event" | "service" | "article"
  data: any
}

export default function SEOStructuredData({ type, data }: SEOStructuredDataProps) {
  const getStructuredData = () => {
    const baseContext = {
      "@context": "https://schema.org",
    }

    switch (type) {
      case "organization":
        return {
          ...baseContext,
          "@type": "Church",
          ...data,
        }
      case "event":
        return {
          ...baseContext,
          "@type": "Event",
          ...data,
        }
      case "service":
        return {
          ...baseContext,
          "@type": "Service",
          ...data,
        }
      case "article":
        return {
          ...baseContext,
          "@type": "Article",
          ...data,
        }
      default:
        return baseContext
    }
  }

  return (
    <Script
      id={`structured-data-${type}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(getStructuredData()),
      }}
    />
  )
}
