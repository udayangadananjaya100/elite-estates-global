'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface PropertyFiltersProps {
  filters: {
    type: string
    location: string
    priceRange: string
    search: string
    featured: boolean
  }
  onFiltersChange: (filters: any) => void
  onReset: () => void
}

const filterOptions = {
  types: [
    { value: 'all', label: 'All Properties' },
    { value: 'HOTEL', label: 'Hotels' },
    { value: 'VILLA', label: 'Villas' },
    { value: 'COMMERCIAL', label: 'Commercial' },
  ],
  locations: [
    { value: 'all', label: 'All Locations' },
    { value: 'monaco', label: 'Monaco' },
    { value: 'dubai', label: 'Dubai' },
    { value: 'london', label: 'London' },
    { value: 'new-york', label: 'New York' },
    { value: 'paris', label: 'Paris' },
    { value: 'tokyo', label: 'Tokyo' },
    { value: 'florence', label: 'Florence' },
    { value: 'malibu', label: 'Malibu' },
  ],
  priceRanges: [
    { value: 'all', label: 'Any Price' },
    { value: 'UNDER_1M', label: 'Under $1M' },
    { value: 'RANGE_1M_5M', label: '$1M - $5M' },
    { value: 'RANGE_5M_10M', label: '$5M - $10M' },
    { value: 'RANGE_10M_25M', label: '$10M - $25M' },
    { value: 'OVER_25M', label: 'Over $25M' },
  ]
}

export default function PropertyFilters({ filters, onFiltersChange, onReset }: PropertyFiltersProps) {
  const [searchInput, setSearchInput] = useState(filters.search)

  const updateFilter = (key: string, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    })
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateFilter('search', searchInput)
  }

  const clearSearch = () => {
    setSearchInput('')
    updateFilter('search', '')
  }

  const hasActiveFilters = 
    filters.type !== 'all' ||
    filters.location !== 'all' ||
    filters.priceRange !== 'all' ||
    filters.search !== '' ||
    filters.featured

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <SlidersHorizontal className="h-5 w-5 text-primary-500" />
            <span>Filters</span>
          </div>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="text-sm"
            >
              Clear All
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Search Properties
          </label>
          <form onSubmit={handleSearchSubmit} className="relative">
            <Input
              placeholder="Keywords, amenities, location..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="pr-20"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
              {searchInput && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="p-1 hover:bg-neutral-100 rounded"
                >
                  <X className="h-3 w-3 text-neutral-500" />
                </button>
              )}
              <button
                type="submit"
                className="p-1 hover:bg-primary-50 rounded text-primary-500"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Property Type
          </label>
          <Select
            value={filters.type}
            onValueChange={(value: string) => updateFilter('type', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.types.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Location
          </label>
          <Select
            value={filters.location}
            onValueChange={(value: string) => updateFilter('location', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.locations.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Investment Range
          </label>
          <Select
            value={filters.priceRange}
            onValueChange={(value: string) => updateFilter('priceRange', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.priceRanges.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Featured Properties */}
        <div>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.featured}
              onChange={(e) => updateFilter('featured', e.target.checked)}
              className="w-4 h-4 text-primary-500 border-neutral-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-neutral-700">
              Featured Properties Only
            </span>
          </label>
        </div>

        {/* Quick Filters */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-3">
            Quick Filters
          </label>
          <div className="space-y-2">
            <button
              onClick={() => onFiltersChange({
                type: 'HOTEL',
                location: 'all',
                priceRange: 'OVER_25M',
                search: '',
                featured: false
              })}
              className="w-full text-left p-2 text-sm rounded hover:bg-neutral-50 transition-colors"
            >
              🏨 Luxury Hotels ($25M+)
            </button>
            <button
              onClick={() => onFiltersChange({
                type: 'VILLA',
                location: 'all',
                priceRange: 'RANGE_5M_10M',
                search: '',
                featured: false
              })}
              className="w-full text-left p-2 text-sm rounded hover:bg-neutral-50 transition-colors"
            >
              🏖️ Exclusive Villas ($5M-$10M)
            </button>
            <button
              onClick={() => onFiltersChange({
                type: 'COMMERCIAL',
                location: 'london',
                priceRange: 'all',
                search: '',
                featured: false
              })}
              className="w-full text-left p-2 text-sm rounded hover:bg-neutral-50 transition-colors"
            >
              🏢 London Commercial
            </button>
          </div>
        </div>

        {/* Investment Info */}
        <div className="bg-primary-50 rounded-lg p-4">
          <h4 className="font-medium text-neutral-900 mb-2">Investment Advisory</h4>
          <p className="text-sm text-neutral-600 mb-3">
            Need help selecting the right investment? Our experts are here to assist.
          </p>
          <Button variant="luxury" size="sm" className="w-full">
            Schedule Consultation
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}