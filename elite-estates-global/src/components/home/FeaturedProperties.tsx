'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import PropertyCard from '@/components/properties/PropertyCard'
import { LoadingSpinner, PropertyCardSkeleton } from '@/components/ui/loading'

// Mock data - this would come from your API
const mockFeaturedProperties = [
  {
    id: '1',
    title: 'Monaco Seaside Luxury Hotel',
    description: 'Opulent 5-star hotel with 120 rooms overlooking the Mediterranean. Prime location in Monte Carlo with private beach access.',
    type: 'HOTEL' as const,
    status: 'AVAILABLE' as const,
    location: {
      country: 'Monaco',
      city: 'Monte Carlo',
      address: 'Boulevard des Moulins, Monte Carlo',
      coordinates: { lat: 43.7396, lng: 7.4266 }
    },
    priceRange: 'OVER_25M',
    size: 25000,
    bedrooms: 120,
    bathrooms: 140,
    amenities: ['Private Beach Access', 'Spa & Wellness Center', 'Michelin Restaurant'],
    roiEstimate: 8.2,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'
    ],
    featured: true,
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: '2',
    title: 'Tuscany Wine Estate Villa',
    description: 'Magnificent 16th-century villa set in 50 acres of Chianti Classico vineyards. Completely restored luxury estate.',
    type: 'VILLA' as const,
    status: 'AVAILABLE' as const,
    location: {
      country: 'Italy',
      city: 'Florence',
      state: 'Tuscany',
      address: 'Chianti Classico Region, Tuscany',
      coordinates: { lat: 43.7798, lng: 11.2094 }
    },
    priceRange: 'RANGE_5M_10M',
    size: 15000,
    bedrooms: 12,
    bathrooms: 14,
    amenities: ['Wine Production', 'Olive Oil Production', 'Historic Chapel'],
    roiEstimate: 5.2,
    images: [
      'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80',
      'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&q=80'
    ],
    featured: true,
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: '3',
    title: 'London Prime Commercial Tower',
    description: 'Grade A office building in the heart of the City of London. 25 floors of premium office space with ground-floor retail.',
    type: 'COMMERCIAL' as const,
    status: 'AVAILABLE' as const,
    location: {
      country: 'UK',
      city: 'London',
      state: 'England',
      address: 'Bishopsgate, City of London',
      coordinates: { lat: 51.5154, lng: -0.0811 }
    },
    priceRange: 'OVER_25M',
    size: 450000,
    bedrooms: 0,
    bathrooms: 50,
    amenities: ['Prime City Location', 'Underground Parking', 'Retail Space'],
    roiEstimate: 6.5,
    images: [
      'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80'
    ],
    featured: true,
    createdAt: '2024-01-01T00:00:00.000Z'
  }
]

export default function FeaturedProperties() {
  const [properties, setProperties] = useState<typeof mockFeaturedProperties | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setProperties(mockFeaturedProperties)
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const stats = [
    { label: 'Properties Listed', value: '500+', icon: '🏢' },
    { label: 'Total Value', value: '$2.5B+', icon: '💰' },
    { label: 'Countries', value: '25+', icon: '🌍' },
    { label: 'Avg. ROI', value: '8.5%', icon: '📈' },
  ]

  return (
    <section className="py-24 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-neutral-900 mb-6">
              Featured Investment Opportunities
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto mb-8">
              Handpicked luxury properties offering exceptional returns and unmatched prestige. 
              Each investment is carefully vetted for quality, location, and growth potential.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-primary-500 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-neutral-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Properties Grid */}
        <div className="mb-12">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <PropertyCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {properties?.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-luxury max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 text-green-600 mb-4">
              <TrendingUp className="h-6 w-6" />
              <span className="text-lg font-semibold">Average 8.5% Annual Returns</span>
            </div>
            <h3 className="text-2xl font-playfair font-semibold text-neutral-900 mb-4">
              Ready to Explore Premium Investments?
            </h3>
            <p className="text-neutral-600 mb-6">
              Access our complete portfolio of luxury real estate opportunities worldwide.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
              <Link href="/properties">
                <Button variant="luxury" size="lg" className="w-full sm:w-auto">
                  View All Properties
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}