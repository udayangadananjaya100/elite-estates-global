'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Filter, Grid, List, SlidersHorizontal } from 'lucide-react'
import Layout from '@/components/layout/Layout'
import PropertyCard from '@/components/properties/PropertyCard'
import PropertyFilters from '@/components/properties/PropertyFilters'
import { Button } from '@/components/ui/button'
import { PropertyCardSkeleton, LoadingSpinner } from '@/components/ui/loading'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

// Mock properties data - would come from API
const mockProperties = [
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
    description: 'Magnificent 16th-century villa set in 50 acres of Chianti Classico vineyards.',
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
      'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80'
    ],
    featured: true,
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: '3',
    title: 'London Prime Commercial Tower',
    description: 'Grade A office building in the heart of the City of London. 25 floors of premium office space.',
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
      'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&q=80'
    ],
    featured: false,
    createdAt: '2024-01-01T00:00:00.000Z'
  }
]

function PropertiesContent() {
  const searchParams = useSearchParams()
  const [properties, setProperties] = useState(mockProperties)
  const [filteredProperties, setFilteredProperties] = useState(mockProperties)
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12

  // Initialize filters from URL params
  const [filters, setFilters] = useState({
    type: searchParams?.get('type') || 'all',
    location: searchParams?.get('location') || 'all',
    priceRange: searchParams?.get('priceRange') || 'all',
    search: searchParams?.get('search') || '',
    featured: searchParams?.get('featured') === 'true'
  })

  // Apply filters
  useEffect(() => {
    let filtered = [...properties]

    // Type filter
    if (filters.type !== 'all') {
      filtered = filtered.filter(p => p.type === filters.type)
    }

    // Location filter
    if (filters.location !== 'all') {
      filtered = filtered.filter(p => 
        p.location.city.toLowerCase().includes(filters.location.toLowerCase()) ||
        p.location.country.toLowerCase().includes(filters.location.toLowerCase())
      )
    }

    // Price range filter
    if (filters.priceRange !== 'all') {
      filtered = filtered.filter(p => p.priceRange === filters.priceRange)
    }

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.amenities.some(a => a.toLowerCase().includes(searchTerm))
      )
    }

    // Featured filter
    if (filters.featured) {
      filtered = filtered.filter(p => p.featured)
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-high':
          return b.roiEstimate! - a.roiEstimate!
        case 'price-low':
          return a.roiEstimate! - b.roiEstimate!
        case 'size-large':
          return b.size! - a.size!
        case 'size-small':
          return a.size! - b.size!
        case 'newest':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
    })

    setFilteredProperties(filtered)
    setCurrentPage(1)
  }, [filters, sortBy, properties])

  // Pagination
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProperties = filteredProperties.slice(startIndex, startIndex + itemsPerPage)

  return (
    <Layout>
      <div className="pt-20 min-h-screen bg-neutral-50">
        {/* Header */}
        <div className="bg-white border-b border-neutral-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-playfair font-bold text-neutral-900">
                  Luxury Properties
                </h1>
                <p className="text-neutral-600 mt-2">
                  {filteredProperties.length} exclusive investment opportunities
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* View Toggle */}
                <div className="hidden md:flex items-center space-x-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>

                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-high">Highest ROI</SelectItem>
                    <SelectItem value="price-low">Lowest ROI</SelectItem>
                    <SelectItem value="size-large">Largest First</SelectItem>
                    <SelectItem value="size-small">Smallest First</SelectItem>
                  </SelectContent>
                </Select>

                {/* Filter Toggle */}
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="md:hidden"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className={`lg:block ${showFilters ? 'block' : 'hidden'} lg:col-span-1`}>
              <PropertyFilters 
                filters={filters}
                onFiltersChange={setFilters}
                onReset={() => setFilters({
                  type: 'all',
                  location: 'all',
                  priceRange: 'all',
                  search: '',
                  featured: false
                })}
              />
            </div>

            {/* Properties Grid */}
            <div className="lg:col-span-3">
              {loading ? (
                <div className={`grid gap-6 ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                    : 'grid-cols-1'
                }`}>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <PropertyCardSkeleton key={i} />
                  ))}
                </div>
              ) : filteredProperties.length === 0 ? (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">🏢</div>
                  <h3 className="text-2xl font-playfair font-semibold text-neutral-900 mb-2">
                    No Properties Found
                  </h3>
                  <p className="text-neutral-600 mb-6">
                    Try adjusting your filters to see more results.
                  </p>
                  <Button
                    onClick={() => setFilters({
                      type: 'all',
                      location: 'all',
                      priceRange: 'all',
                      search: '',
                      featured: false
                    })}
                  >
                    Reset Filters
                  </Button>
                </div>
              ) : (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`grid gap-6 ${
                      viewMode === 'grid' 
                        ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                        : 'grid-cols-1'
                    }`}
                  >
                    {paginatedProperties.map((property, index) => (
                      <motion.div
                        key={property.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <PropertyCard property={property} />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-center space-x-2 mt-12">
                      <Button
                        variant="outline"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                      >
                        Previous
                      </Button>
                      
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <Button
                          key={i + 1}
                          variant={currentPage === i + 1 ? 'default' : 'outline'}
                          onClick={() => setCurrentPage(i + 1)}
                          className="min-w-[40px]"
                        >
                          {i + 1}
                        </Button>
                      ))}
                      
                      <Button
                        variant="outline"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<LoadingSpinner size="lg" text="Loading properties..." />}>
      <PropertiesContent />
    </Suspense>
  )
}