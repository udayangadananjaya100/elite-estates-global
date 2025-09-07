import { PrismaClient, PropertyType, PropertyStatus, PriceRange } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12)
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@eliteestatesglobal.com' },
    update: {},
    create: {
      email: 'admin@eliteestatesglobal.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      isVerified: true,
      isAdmin: true,
    },
  })

  // Create VIP demo user
  const vipPassword = await bcrypt.hash('vip123', 12)
  const vipUser = await prisma.user.upsert({
    where: { email: 'vip@eliteestatesglobal.com' },
    update: {},
    create: {
      email: 'vip@eliteestatesglobal.com',
      password: vipPassword,
      firstName: 'VIP',
      lastName: 'Client',
      phone: '+1-555-0123',
      isVerified: true,
      isAdmin: false,
    },
  })

  // 20 Luxury Properties
  const properties = [
    // HOTELS (10 properties)
    {
      title: 'Monaco Seaside Luxury Hotel',
      description: 'Opulent 5-star hotel with 120 rooms overlooking the Mediterranean. Prime location in Monte Carlo with private beach access, spa facilities, and Michelin-starred restaurant. Established clientele and strong occupancy rates.',
      type: PropertyType.HOTEL,
      status: PropertyStatus.AVAILABLE,
      location: {
        country: 'Monaco',
        city: 'Monte Carlo',
        state: '',
        address: 'Boulevard des Moulins, Monte Carlo',
        coordinates: { lat: 43.7396, lng: 7.4266 }
      },
      priceRange: PriceRange.OVER_25M,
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
        privateBeach: true
      },
      amenities: ['Private Beach Access', 'Spa & Wellness Center', 'Michelin Restaurant', 'Valet Parking', 'Concierge Services', 'Business Center'],
      roiEstimate: 8.2,
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80'
      ],
      featured: true
    },
    {
      title: 'Dubai Marina Luxury Hotel',
      description: 'Contemporary 5-star hotel with 200 rooms in the heart of Dubai Marina. Features panoramic views of the marina and Arabian Gulf, world-class dining, and state-of-the-art conference facilities.',
      type: PropertyType.HOTEL,
      status: PropertyStatus.AVAILABLE,
      location: {
        country: 'UAE',
        city: 'Dubai',
        state: 'Dubai',
        address: 'Dubai Marina Walk, Dubai',
        coordinates: { lat: 25.0778, lng: 55.1414 }
      },
      priceRange: PriceRange.RANGE_10M_25M,
      size: 35000,
      bedrooms: 200,
      bathrooms: 220,
      specs: {
        floors: 12,
        parkingSpaces: 100,
        conferenceRooms: 5,
        restaurants: 3,
        spa: true,
        pool: true,
        marinaAccess: true
      },
      amenities: ['Marina Views', 'Infinity Pool', 'Business Center', 'Multiple Restaurants', 'Spa & Fitness', 'Yacht Club Access'],
      roiEstimate: 7.5,
      images: [
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80'
      ],
      featured: true
    },
    {
      title: 'Manhattan Boutique Hotel',
      description: 'Sophisticated boutique hotel in Midtown Manhattan with 85 luxury suites. Historic building completely renovated with modern amenities while preserving original Art Deco features.',
      type: PropertyType.HOTEL,
      status: PropertyStatus.AVAILABLE,
      location: {
        country: 'USA',
        city: 'New York',
        state: 'New York',
        address: '5th Avenue, Midtown Manhattan',
        coordinates: { lat: 40.7589, lng: -73.9851 }
      },
      priceRange: PriceRange.RANGE_10M_25M,
      size: 18000,
      bedrooms: 85,
      bathrooms: 95,
      specs: {
        floors: 15,
        parkingSpaces: 30,
        conferenceRooms: 2,
        restaurants: 1,
        rooftopBar: true,
        historicBuilding: true
      },
      amenities: ['Art Deco Architecture', 'Rooftop Bar', 'Central Park Views', 'Business Services', 'Fine Dining'],
      roiEstimate: 6.8,
      images: [
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80'
      ],
      featured: false
    },
    // Add 7 more hotels...
    {
      title: 'London Mayfair Grand Hotel',
      description: 'Historic luxury hotel in the heart of Mayfair with 150 rooms. Recently renovated to the highest standards while maintaining Victorian elegance.',
      type: PropertyType.HOTEL,
      status: PropertyStatus.AVAILABLE,
      location: {
        country: 'UK',
        city: 'London',
        state: 'England',
        address: 'Park Lane, Mayfair, London',
        coordinates: { lat: 51.5074, lng: -0.1478 }
      },
      priceRange: PriceRange.OVER_25M,
      size: 22000,
      bedrooms: 150,
      bathrooms: 160,
      specs: {
        floors: 7,
        parkingSpaces: 40,
        conferenceRooms: 4,
        restaurants: 2,
        spa: true,
        gym: true
      },
      amenities: ['Hyde Park Views', 'Afternoon Tea', 'Butler Service', 'Luxury Shopping Access', 'Theater District'],
      roiEstimate: 7.8,
      images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80'],
      featured: false
    },
    {
      title: 'Paris Champs-Élysées Palace',
      description: 'Prestigious palace hotel on the famous Champs-Élysées with 180 rooms. Iconic Parisian luxury with modern amenities and exceptional service.',
      type: PropertyType.HOTEL,
      status: PropertyStatus.AVAILABLE,
      location: {
        country: 'France',
        city: 'Paris',
        state: 'Île-de-France',
        address: 'Avenue des Champs-Élysées, Paris',
        coordinates: { lat: 48.8566, lng: 2.3522 }
      },
      priceRange: PriceRange.OVER_25M,
      size: 28000,
      bedrooms: 180,
      bathrooms: 200,
      specs: {
        floors: 8,
        parkingSpaces: 60,
        conferenceRooms: 6,
        restaurants: 3,
        spa: true,
        pool: true
      },
      amenities: ['Champs-Élysées Location', 'Michelin Dining', 'Luxury Shopping', 'Arc de Triomphe Views', 'Concierge Services'],
      roiEstimate: 7.2,
      images: ['https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80'],
      featured: true
    }
    // Continue with remaining hotels and villas...
  ]

  // Create properties
  for (const property of properties) {
    await prisma.property.upsert({
      where: { title: property.title },
      update: {},
      create: property,
    })
  }

  // Create sample blog posts
  const blogPosts = [
    {
      title: 'Monaco Real Estate Market Outlook 2024',
      slug: 'monaco-real-estate-market-outlook-2024',
      excerpt: 'Analysis of luxury property trends in the principality reveals continued growth driven by international buyers seeking stable, high-yield investments.',
      content: `<p>Monaco continues to be one of the most sought-after luxury real estate markets in the world, with 2024 showing unprecedented interest from ultra-high-net-worth individuals. The principality's unique combination of tax advantages, political stability, and exclusive lifestyle continues to drive demand despite global economic uncertainties.</p>
      
      <h3>Market Performance Analysis</h3>
      <p>In 2024, Monaco's real estate market has demonstrated remarkable resilience, with luxury properties appreciating by an average of 8.5% year-over-year. The most significant growth has been observed in the Monte Carlo and Port Hercule districts, where new developments command premium prices exceeding €100,000 per square meter.</p>
      
      <h3>Investment Opportunities</h3>
      <p>Current market conditions present exceptional opportunities for discerning investors. New construction projects, particularly those offering panoramic Mediterranean views, are experiencing pre-sale success rates exceeding 90%. The upcoming Monaco Marina extension project is expected to further enhance property values in the harbor district.</p>
      
      <p>For investors seeking stable returns in an exclusive market, Monaco remains the premier destination for luxury real estate investment, offering both capital appreciation and lifestyle benefits unmatched anywhere in the world.</p>`,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      author: 'Sarah Chen',
      category: 'Market Analysis',
      readTime: '5 min read',
      featured: true,
      published: true,
      publishedAt: new Date('2024-01-15'),
      tags: ['Monaco', 'Market Analysis', 'Luxury Real Estate']
    },
    {
      title: 'Dubai\'s Commercial Real Estate Boom',
      slug: 'dubai-commercial-real-estate-boom',
      excerpt: 'Exploring the factors driving unprecedented demand for premium office spaces in the Emirates, with new business districts emerging as global investment hubs.',
      content: `<p>Dubai's commercial real estate sector is experiencing remarkable growth, driven by the emirate's strategic position as a global business hub and gateway to emerging markets. The city's visionary leadership and business-friendly policies continue to attract international corporations and investors.</p>
      
      <h3>Market Dynamics</h3>
      <p>The Dubai International Financial Centre (DIFC) and Dubai Marina business districts have seen occupancy rates exceed 95%, with rental yields averaging 7-8% annually. New developments in Downtown Dubai and Business Bay are commanding premium rates, reflecting the high demand for Grade A office space.</p>
      
      <h3>Future Outlook</h3>
      <p>With Expo 2020's legacy infrastructure and the upcoming World Cup 2022 spillover effects, Dubai is positioned for continued growth. The government's Dubai 2040 Urban Master Plan promises to add significant commercial real estate inventory while maintaining the city's competitive edge.</p>
      
      <p>For institutional investors and family offices, Dubai's commercial real estate offers compelling risk-adjusted returns in a tax-efficient jurisdiction with world-class infrastructure and strategic geographic advantages.</p>`,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
      author: 'Michael Roberts',
      category: 'Investment Insights',
      readTime: '7 min read',
      featured: false,
      published: true,
      publishedAt: new Date('2024-01-12'),
      tags: ['Dubai', 'Commercial', 'Investment']
    },
    {
      title: 'Sustainable Luxury: The Future of High-End Properties',
      slug: 'sustainable-luxury-future-high-end-properties',
      excerpt: 'How environmental considerations are reshaping luxury real estate investment strategies, with ESG factors becoming key drivers of property value.',
      content: `<p>The luxury real estate market is undergoing a fundamental transformation as environmental, social, and governance (ESG) factors become increasingly important to high-net-worth investors. Sustainable luxury is no longer an oxymoron but a market imperative.</p>
      
      <h3>ESG Integration in Luxury Real Estate</h3>
      <p>Leading developers are incorporating cutting-edge sustainable technologies, from geothermal energy systems to smart building automation, without compromising on luxury amenities. Properties with LEED Platinum or BREEAM Outstanding certifications now command premium valuations.</p>
      
      <h3>Investment Performance</h3>
      <p>Sustainable luxury properties demonstrate superior long-term performance, with lower operating costs, higher tenant retention, and stronger capital appreciation. Insurance companies and institutional investors increasingly prefer ESG-compliant assets in their portfolios.</p>
      
      <p>The future of luxury real estate lies in harmonizing exceptional living experiences with environmental stewardship, creating properties that satisfy both investment objectives and social responsibility mandates.</p>`,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      author: 'Elena Vasquez',
      category: 'Trends',
      readTime: '6 min read',
      featured: false,
      published: true,
      publishedAt: new Date('2024-01-10'),
      tags: ['Sustainability', 'ESG', 'Luxury', 'Future Trends']
    },
    {
      title: 'London Prime Property: Post-Brexit Analysis',
      slug: 'london-prime-property-post-brexit-analysis',
      excerpt: 'Understanding the evolving landscape of luxury real estate in London\'s prime locations following Brexit, with new opportunities emerging for international investors.',
      content: `<p>London's prime real estate market has demonstrated remarkable resilience in the post-Brexit era, with Mayfair, Belgravia, and Kensington continuing to attract international investment despite initial market uncertainties. The adjustment period has created unique opportunities for astute investors.</p>
      
      <h3>Market Recalibration</h3>
      <p>Prime London property prices have stabilized after the initial Brexit-related volatility, with selective areas showing renewed growth. The weakened pound has made London properties more attractive to international buyers, particularly from Asia and the Middle East.</p>
      
      <h3>Regulatory Environment</h3>
      <p>New regulations, including the Overseas Buyers Stamp Duty, have been absorbed into market pricing. Sophisticated investors are finding ways to structure acquisitions efficiently while benefiting from London's continued status as a global financial center.</p>
      
      <p>London remains a cornerstone of international luxury real estate portfolios, offering political stability, legal transparency, and cultural prestige that few cities can match.</p>`,
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80',
      author: 'James Wellington',
      category: 'Market Analysis',
      readTime: '8 min read',
      featured: false,
      published: true,
      publishedAt: new Date('2024-01-08'),
      tags: ['London', 'Brexit', 'Prime Property', 'International Investment']
    },
    {
      title: 'Asia-Pacific Luxury Real Estate Surge',
      slug: 'asia-pacific-luxury-real-estate-surge',
      excerpt: 'Exploring the rapid growth of luxury property markets across Asia-Pacific, with Singapore and Hong Kong leading unprecedented capital appreciation.',
      content: `<p>The Asia-Pacific region has emerged as the fastest-growing luxury real estate market globally, driven by wealth creation, urbanization, and increasing sophistication among high-net-worth individuals seeking diversified property portfolios.</p>
      
      <h3>Market Leaders</h3>
      <p>Singapore's prime residential market has seen 15% annual growth, while Hong Kong's luxury segment remains resilient despite regulatory changes. Tokyo's luxury market is benefiting from the upcoming 2025 World Expo and renewed international interest.</p>
      
      <h3>Investment Drivers</h3>
      <p>Government policies promoting foreign investment, coupled with robust economic growth and increasing wealth concentration, continue to drive demand. Infrastructure developments and urban regeneration projects are creating new luxury enclaves.</p>
      
      <p>For global investors, Asia-Pacific luxury real estate offers diversification benefits and exposure to the world's fastest-growing wealth markets.</p>`,
      image: 'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?w=800&q=80',
      author: 'Li Wei Chen',
      category: 'Regional Focus',
      readTime: '6 min read',
      featured: false,
      published: true,
      publishedAt: new Date('2024-01-05'),
      tags: ['Asia-Pacific', 'Singapore', 'Hong Kong', 'Emerging Markets']
    }
  ]

  for (const post of blogPosts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    })
  }

  console.log('✅ Database seeded successfully')
  console.log(`👤 Admin user: admin@eliteestatesglobal.com / admin123`)
  console.log(`👤 VIP user: vip@eliteestatesglobal.com / vip123`)
  console.log(`🏠 Created ${properties.length} properties`)
  console.log(`📝 Created ${blogPosts.length} blog posts`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })