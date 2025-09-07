'use client'

import { useState } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  TrendingUp,
  Calendar,
  Phone,
  Mail,
  ExternalLink
} from 'lucide-react'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { formatPriceRange, formatPropertyType } from '@/lib/utils'

// Mock property data - would come from API based on slug
const mockProperty = {
  id: '1',
  title: 'Monaco Seaside Luxury Hotel',
  description: 'An opulent 5-star hotel featuring 120 elegantly appointed rooms with breathtaking Mediterranean views. This exceptional property is strategically positioned in the heart of Monte Carlo, offering direct private beach access and world-class amenities. The hotel has established itself as a premier destination for discerning travelers, consistently achieving high occupancy rates and commanding premium pricing.\n\nThe property features two Michelin-starred restaurants, a comprehensive spa and wellness center, state-of-the-art conference facilities, and exclusive private beach club. With its prime location and exceptional service standards, this investment represents a rare opportunity to acquire a trophy asset in one of the world\'s most prestigious destinations.',
  type: 'HOTEL' as const,
  status: 'AVAILABLE' as const,
  location: {
    country: 'Monaco',
    city: 'Monte Carlo',
    state: '',
    address: 'Boulevard des Moulins, Monte Carlo, Monaco',
    coordinates: { lat: 43.7396, lng: 7.4266 }
  },
  priceRange: 'OVER_25M',
  size: 25000,
  bedrooms: 120,
  bathrooms: 140,
  specs: {
    floors: 8,
    parkingSpaces: 50,
    conferenceRooms: 3,
    restaurants: 2,
    spa: true,
    pool: true,
    privateBeach: true,
    yearBuilt: 1995,
    lastRenovated: 2020
  },
  amenities: [
    'Private Beach Access',
    'Spa & Wellness Center', 
    'Michelin Restaurant',
    'Valet Parking',
    'Concierge Services',
    'Business Center',
    'Fitness Center',
    'Swimming Pool',
    'Conference Facilities',
    'Airport Transfer'
  ],
  roiEstimate: 8.2,
  images: [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80'
  ],
  videoUrl: 'https://youtube.com/embed/sample',
  virtualTourUrl: 'https://matterport.com/sample',
  featured: true,
  createdAt: '2024-01-01T00:00:00.000Z'
}

interface PropertyDetailPageProps {
  params: { slug: string }
}

export default function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showInquiryForm, setShowInquiryForm] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  // In real app, fetch property by slug
  const property = mockProperty

  if (!property) {
    notFound()
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
    // API call to save/unsave property
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.title,
          text: `Check out this luxury property: ${property.title}`,
          url: window.location.href,
        })
      } catch (error) {
        navigator.clipboard.writeText(window.location.href)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <Layout>
      <div className="pt-20 min-h-screen bg-white">
        {/* Header */}
        <div className="bg-neutral-50 border-b border-neutral-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <Link href="/properties" className="flex items-center space-x-2 text-neutral-600 hover:text-primary-500">
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Properties</span>
              </Link>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSave}
                  className={isSaved ? 'text-red-500' : ''}
                >
                  <Heart className={`h-4 w-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'Saved' : 'Save'}
                </Button>
                <Button variant="ghost" size="sm" onClick={handleShare}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <div className="relative">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-neutral-100">
                  <Image
                    src={property.images[currentImageIndex]}
                    alt={property.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  
                  {/* Navigation */}
                  {property.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentImageIndex(prev => 
                          prev === 0 ? property.images.length - 1 : prev - 1
                        )}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                      >
                        ‹
                      </button>
                      <button
                        onClick={() => setCurrentImageIndex(prev => 
                          prev === property.images.length - 1 ? 0 : prev + 1
                        )}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnail Gallery */}
                <div className="flex space-x-2 mt-4 overflow-x-auto">
                  {property.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 ${
                        currentImageIndex === index ? 'ring-2 ring-primary-500' : ''
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${property.title} ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Details */}
              <div>
                <div className="flex items-center space-x-2 text-primary-500 mb-2">
                  <span className="bg-primary-100 px-2 py-1 rounded-full text-sm font-medium">
                    {formatPropertyType(property.type)}
                  </span>
                  {property.featured && (
                    <span className="bg-primary-500 text-white px-2 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  )}
                </div>

                <h1 className="text-3xl md:text-4xl font-playfair font-bold text-neutral-900 mb-4">
                  {property.title}
                </h1>

                <div className="flex items-center space-x-2 text-neutral-600 mb-6">
                  <MapPin className="h-5 w-5" />
                  <span>{property.location.address}</span>
                </div>

                <div className="prose max-w-none">
                  {property.description.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-neutral-600 leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Property Specifications */}
              <Card>
                <CardHeader>
                  <CardTitle>Property Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {property.bedrooms && (
                      <div className="text-center">
                        <Bed className="h-6 w-6 text-primary-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-neutral-900">{property.bedrooms}</div>
                        <div className="text-sm text-neutral-500">Rooms</div>
                      </div>
                    )}
                    {property.bathrooms && (
                      <div className="text-center">
                        <Bath className="h-6 w-6 text-primary-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-neutral-900">{property.bathrooms}</div>
                        <div className="text-sm text-neutral-500">Bathrooms</div>
                      </div>
                    )}
                    {property.size && (
                      <div className="text-center">
                        <Square className="h-6 w-6 text-primary-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-neutral-900">
                          {property.size.toLocaleString()}
                        </div>
                        <div className="text-sm text-neutral-500">Sq Ft</div>
                      </div>
                    )}
                    {property.roiEstimate && (
                      <div className="text-center">
                        <TrendingUp className="h-6 w-6 text-green-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-green-600">{property.roiEstimate}%</div>
                        <div className="text-sm text-neutral-500">Est. ROI</div>
                      </div>
                    )}
                  </div>

                  {/* Additional Specs */}
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(property.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-neutral-100">
                        <span className="text-neutral-600 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <span className="font-medium text-neutral-900">
                          {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Amenities */}
              <Card>
                <CardHeader>
                  <CardTitle>Premium Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {property.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                        <span className="text-neutral-700">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Investment Summary */}
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="text-center">Investment Opportunity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-neutral-900 mb-2">
                      {formatPriceRange(property.priceRange)}
                    </div>
                    <div className="text-neutral-500">Price on Application</div>
                  </div>

                  <div className="space-y-4">
                    <Dialog open={showInquiryForm} onOpenChange={setShowInquiryForm}>
                      <DialogTrigger asChild>
                        <Button variant="luxury" size="lg" className="w-full">
                          Request Information
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Investment Inquiry</DialogTitle>
                        </DialogHeader>
                        <form className="space-y-4">
                          <Input placeholder="Full Name" />
                          <Input type="email" placeholder="Email Address" />
                          <Input type="tel" placeholder="Phone Number" />
                          <textarea
                            placeholder="Message (optional)"
                            className="w-full p-3 border rounded-md resize-none h-24"
                          />
                          <Button type="submit" variant="luxury" className="w-full">
                            Send Inquiry
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>

                    <Button variant="outline" size="lg" className="w-full">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Viewing
                    </Button>
                  </div>

                  <div className="border-t pt-4 space-y-3">
                    <div className="flex items-center justify-center space-x-4 text-sm text-neutral-600">
                      <div className="flex items-center space-x-1">
                        <Phone className="h-4 w-4" />
                        <span>+377 97 77 77 77</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-center space-x-4 text-sm text-neutral-600">
                      <div className="flex items-center space-x-1">
                        <Mail className="h-4 w-4" />
                        <span>monaco@eliteestatesglobal.com</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-sm text-neutral-500">
                    Confidential • GDPR Compliant • Licensed
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardContent className="p-4 space-y-3">
                  {property.virtualTourUrl && (
                    <Button variant="outline" className="w-full" asChild>
                      <a href={property.virtualTourUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Virtual Tour
                      </a>
                    </Button>
                  )}
                  {property.videoUrl && (
                    <Button variant="outline" className="w-full" asChild>
                      <a href={property.videoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Video Walkthrough
                      </a>
                    </Button>
                  )}
                  <Button variant="outline" className="w-full">
                    Download Brochure
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}