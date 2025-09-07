'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  Heart, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  TrendingUp,
  Eye,
  Share2,
  ExternalLink
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { cn, formatPriceRange, formatPropertyType, generateSlug, truncateText } from '@/lib/utils'

interface Property {
  id: string
  title: string
  description: string
  type: 'HOTEL' | 'VILLA' | 'COMMERCIAL'
  status: 'AVAILABLE' | 'SOLD' | 'UNDER_OFFER' | 'COMING_SOON'
  location: {
    country: string
    city: string
    state?: string
    address: string
    coordinates?: { lat: number; lng: number }
  }
  priceRange: string
  size?: number
  bedrooms?: number
  bathrooms?: number
  amenities: string[]
  roiEstimate?: number
  images: string[]
  featured: boolean
  createdAt: string
}

interface PropertyCardProps {
  property: Property
  className?: string
  showSaveButton?: boolean
  onSave?: (propertyId: string) => void
  isSaved?: boolean
}

export default function PropertyCard({ 
  property, 
  className,
  showSaveButton = true,
  onSave,
  isSaved = false
}: PropertyCardProps) {
  const [imageLoading, setImageLoading] = useState(true)
  const [imageError, setImageError] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const propertySlug = `${generateSlug(property.title)}-${property.id}`
  const propertyUrl = `/properties/${propertySlug}`

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onSave?.(property.id)
  }

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.title,
          text: truncateText(property.description, 100),
          url: window.location.origin + propertyUrl,
        })
      } catch (error) {
        // Fallback to clipboard
        navigator.clipboard.writeText(window.location.origin + propertyUrl)
      }
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.origin + propertyUrl)
    }
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    )
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn('group', className)}
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-luxury transition-all duration-300 transform hover:-translate-y-1">
        {/* Image Section */}
        <div className="relative h-64 overflow-hidden">
          {property.images.length > 0 && !imageError ? (
            <>
              <Image
                src={property.images[currentImageIndex]}
                alt={property.title}
                fill
                className={cn(
                  'object-cover transition-all duration-700 group-hover:scale-105',
                  imageLoading && 'blur-sm'
                )}
                onLoad={() => setImageLoading(false)}
                onError={() => setImageError(true)}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              {/* Image Navigation */}
              {property.images.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.preventDefault(); prevImage() }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
                  >
                    ‹
                  </button>
                  <button
                    onClick={(e) => { e.preventDefault(); nextImage() }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
                  >
                    ›
                  </button>
                  
                  {/* Image Indicators */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
                    {property.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={(e) => { e.preventDefault(); setCurrentImageIndex(index) }}
                        className={cn(
                          'w-2 h-2 rounded-full transition-all',
                          index === currentImageIndex
                            ? 'bg-white'
                            : 'bg-white/50 hover:bg-white/75'
                        )}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="w-full h-full bg-neutral-200 flex items-center justify-center">
              <div className="text-neutral-400 text-center">
                <Square className="h-12 w-12 mx-auto mb-2" />
                <p>No image available</p>
              </div>
            </div>
          )}

          {/* Overlay Actions */}
          <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {showSaveButton && (
              <button
                onClick={handleSave}
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors',
                  isSaved
                    ? 'bg-red-500 text-white'
                    : 'bg-white/80 text-neutral-700 hover:bg-white'
                )}
              >
                <Heart className={cn('h-4 w-4', isSaved && 'fill-current')} />
              </button>
            )}
            <button
              onClick={handleShare}
              className="w-8 h-8 bg-white/80 text-neutral-700 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white transition-colors"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>

          {/* Status Badge */}
          {property.status !== 'AVAILABLE' && (
            <div className="absolute top-3 left-3">
              <span className={cn(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                property.status === 'SOLD' && 'bg-red-100 text-red-800',
                property.status === 'UNDER_OFFER' && 'bg-yellow-100 text-yellow-800',
                property.status === 'COMING_SOON' && 'bg-blue-100 text-blue-800'
              )}>
                {property.status.replace('_', ' ')}
              </span>
            </div>
          )}

          {/* Featured Badge */}
          {property.featured && (
            <div className="absolute bottom-3 left-3">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-500 text-white">
                Featured
              </span>
            </div>
          )}
        </div>

        <CardContent className="p-6">
          {/* Property Type */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-primary-500">
              {formatPropertyType(property.type)}
            </span>
            {property.roiEstimate && (
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">{property.roiEstimate}% ROI</span>
              </div>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xl font-playfair font-semibold mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors">
            {property.title}
          </h3>

          {/* Location */}
          <div className="flex items-center space-x-1 text-neutral-600 mb-3">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">
              {property.location.city}, {property.location.country}
            </span>
          </div>

          {/* Description */}
          <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
            {truncateText(property.description, 120)}
          </p>

          {/* Property Details */}
          <div className="flex items-center space-x-4 text-sm text-neutral-600 mb-4">
            {property.bedrooms && (
              <div className="flex items-center space-x-1">
                <Bed className="h-4 w-4" />
                <span>{property.bedrooms}</span>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center space-x-1">
                <Bath className="h-4 w-4" />
                <span>{property.bathrooms}</span>
              </div>
            )}
            {property.size && (
              <div className="flex items-center space-x-1">
                <Square className="h-4 w-4" />
                <span>{property.size.toLocaleString()} sq ft</span>
              </div>
            )}
          </div>

          {/* Price Range */}
          <div className="text-lg font-semibold text-neutral-900 mb-4">
            {formatPriceRange(property.priceRange)}
            <span className="text-sm font-normal text-neutral-500 ml-2">POA</span>
          </div>

          {/* Top Amenities */}
          {property.amenities.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-4">
              {property.amenities.slice(0, 3).map((amenity, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-neutral-100 text-neutral-700"
                >
                  {amenity}
                </span>
              ))}
              {property.amenities.length > 3 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-neutral-100 text-neutral-700">
                  +{property.amenities.length - 3} more
                </span>
              )}
            </div>
          )}
        </CardContent>

        <CardFooter className="px-6 pb-6 pt-0">
          <div className="flex space-x-3 w-full">
            <Link href={propertyUrl} className="flex-1">
              <Button variant="outline" className="w-full group">
                <Eye className="h-4 w-4 mr-2" />
                View Details
                <ExternalLink className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Button>
            </Link>
            <Link href={`${propertyUrl}?action=inquire`}>
              <Button variant="luxury">
                Inquire
              </Button>
            </Link>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}