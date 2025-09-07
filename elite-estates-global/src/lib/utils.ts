import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number | null, currency: string = 'USD'): string {
  if (!price) return 'POA'
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatPriceRange(range: string): string {
  const rangeMap: Record<string, string> = {
    'UNDER_1M': 'Under $1M',
    'RANGE_1M_5M': '$1M - $5M',
    'RANGE_5M_10M': '$5M - $10M',
    'RANGE_10M_25M': '$10M - $25M',
    'OVER_25M': 'Over $25M',
  }
  return rangeMap[range] || 'POA'
}

export function formatPropertyType(type: string): string {
  const typeMap: Record<string, string> = {
    'HOTEL': 'Hotel',
    'VILLA': 'Villa',
    'COMMERCIAL': 'Commercial',
  }
  return typeMap[type] || type
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

export function generateExcerpt(content: string, wordCount: number = 30): string {
  const words = content.split(' ')
  if (words.length <= wordCount) return content
  return words.slice(0, wordCount).join(' ') + '...'
}