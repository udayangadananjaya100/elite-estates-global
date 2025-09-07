'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80',
    title: 'Exclusive Investments for Discerning Visionaries',
    subtitle: 'Discover luxury real estate opportunities in the world\'s most prestigious locations',
    location: 'Monaco, Monte Carlo'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&q=80',
    title: 'Unparalleled Luxury Awaits',
    subtitle: 'From exclusive hotels to private villas, invest in properties that define excellence',
    location: 'Dubai Marina'
  }
]

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [searchData, setSearchData] = useState({
    type: 'all',
    location: 'all',
    priceRange: 'all'
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchData.type !== 'all') params.set('type', searchData.type)
    if (searchData.location !== 'all') params.set('location', searchData.location)
    if (searchData.priceRange !== 'all') params.set('priceRange', searchData.priceRange)
    
    window.location.href = `/properties${params.toString() ? `?${params.toString()}` : ''}`
  }

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <Image
              src={heroSlides[currentSlide].image}
              alt={heroSlides[currentSlide].location}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full text-center text-white">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto">
              {heroSlides[currentSlide].subtitle}
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-4xl mx-auto mb-12"
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-luxury">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Select value={searchData.type} onValueChange={(value: string) => setSearchData(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Property Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Properties</SelectItem>
                    <SelectItem value="HOTEL">Hotels</SelectItem>
                    <SelectItem value="VILLA">Villas</SelectItem>
                    <SelectItem value="COMMERCIAL">Commercial</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={searchData.location} onValueChange={(value: string) => setSearchData(prev => ({ ...prev, location: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="monaco">Monaco</SelectItem>
                    <SelectItem value="dubai">Dubai</SelectItem>
                    <SelectItem value="london">London</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={searchData.priceRange} onValueChange={(value: string) => setSearchData(prev => ({ ...prev, priceRange: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Price</SelectItem>
                    <SelectItem value="UNDER_1M">Under $1M</SelectItem>
                    <SelectItem value="RANGE_1M_5M">$1M - $5M</SelectItem>
                    <SelectItem value="RANGE_5M_10M">$5M - $10M</SelectItem>
                    <SelectItem value="OVER_25M">Over $25M</SelectItem>
                  </SelectContent>
                </Select>

                <Button onClick={handleSearch} variant="luxury" size="lg" className="h-10">
                  <Search className="h-5 w-5 mr-2" />
                  Search
                </Button>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/properties">
              <Button size="xl" variant="luxury" className="min-w-[200px]">
                Explore Properties
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-6 w-6" />
        </motion.div>
      </motion.div>
    </section>
  )
}