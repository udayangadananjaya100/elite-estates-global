import { Metadata } from 'next'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
  type?: 'website' | 'article' | 'product'
  publishedTime?: string
  modifiedTime?: string
  author?: string
  section?: string
  tags?: string[]
}

const defaultMetadata = {
  title: 'Elite Estates Global | Luxury Real Estate Investment',
  description: 'Exclusive luxury real estate investments for discerning visionaries. Hotels, villas, and commercial properties in the world\'s most prestigious locations.',
  keywords: 'luxury real estate, investment properties, hotels, villas, commercial real estate, Monaco, Dubai, London, high-end properties, HNWI, property investment',
  image: '/images/og-default.jpg',
  url: 'https://eliteestatesglobal.com',
}

export function generateMetadata({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  section,
  tags,
}: SEOProps = {}): Metadata {
  const metaTitle = title ? `${title} | Elite Estates Global` : defaultMetadata.title
  const metaDescription = description || defaultMetadata.description
  const metaKeywords = keywords || defaultMetadata.keywords
  const metaImage = image || defaultMetadata.image
  const metaUrl = url || defaultMetadata.url

  const metadata: Metadata = {
    title: metaTitle,
    description: metaDescription,
    keywords: metaKeywords,
    authors: author ? [{ name: author }] : [{ name: 'Elite Estates Global' }],
    creator: 'Elite Estates Global',
    publisher: 'Elite Estates Global',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type,
      title: metaTitle,
      description: metaDescription,
      url: metaUrl,
      siteName: 'Elite Estates Global',
      images: [
        {
          url: metaImage,
          width: 1200,
          height: 630,
          alt: title || 'Elite Estates Global - Luxury Real Estate',
        },
      ],
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [metaImage],
      creator: '@eliteestatesglobal',
      site: '@eliteestatesglobal',
    },
    alternates: {
      canonical: metaUrl,
    },
    verification: {
      google: 'your-google-site-verification',
      yandex: 'your-yandex-verification',
      yahoo: 'your-yahoo-verification',
    },
  }

  // Add article-specific metadata
  if (type === 'article' && (publishedTime || modifiedTime || section || tags)) {
    metadata.openGraph = {
      ...metadata.openGraph,
      type: 'article',
      publishedTime,
      modifiedTime,
      section,
      tags,
      authors: author ? [author] : undefined,
    }
  }

  return metadata
}

// Structured Data for Properties
export function generatePropertyStructuredData(property: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstate',
    name: property.title,
    description: property.description,
    image: property.images,
    address: {
      '@type': 'PostalAddress',
      addressCountry: property.location.country,
      addressLocality: property.location.city,
      streetAddress: property.location.address,
    },
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'USD',
        price: 'Price on Application',
      },
    },
    amenityFeature: property.amenities?.map((amenity: string) => ({
      '@type': 'LocationFeatureSpecification',
      name: amenity,
    })),
  }
}

// Structured Data for Blog Articles
export function generateArticleStructuredData(article: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Elite Estates Global',
      logo: {
        '@type': 'ImageObject',
        url: '/logo.png',
      },
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://eliteestatesglobal.com/blog/${article.slug}`,
    },
  }
}

// Breadcrumb Structured Data
export function generateBreadcrumbStructuredData(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}