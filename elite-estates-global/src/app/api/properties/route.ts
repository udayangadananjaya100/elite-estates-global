import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    // Mock featured properties data
    const featuredProperties = [
      {
        id: '1',
        title: 'Monaco Seaside Luxury Hotel',
        description: 'Opulent 5-star hotel with 120 rooms overlooking the Mediterranean.',
        type: 'HOTEL',
        status: 'AVAILABLE',
        location: { country: 'Monaco', city: 'Monte Carlo' },
        priceRange: 'OVER_25M',
        size: 25000,
        bedrooms: 120,
        amenities: ['Private Beach', 'Spa', 'Restaurant'],
        roiEstimate: 8.2,
        images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'],
        featured: true,
        createdAt: '2024-01-01T00:00:00.000Z'
      }
    ]

    return NextResponse.json({ properties: featuredProperties })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch properties' }, { status: 500 })
  }
}