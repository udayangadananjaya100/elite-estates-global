import { Suspense } from 'react'
import HeroSection from '@/components/home/HeroSection'
import FeaturedProperties from '@/components/home/FeaturedProperties'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import MarketInsights from '@/components/home/MarketInsights'
import CTASection from '@/components/home/CTASection'
import Layout from '@/components/layout/Layout'
import { LoadingSpinner } from '@/components/ui/loading'

export default function Home() {
  return (
    <Layout>
      <div className="pt-20"> {/* Account for fixed header */}
        <Suspense fallback={<LoadingSpinner size="lg" text="Loading..." />}>
          <HeroSection />
        </Suspense>
        
        <Suspense fallback={<LoadingSpinner size="lg" text="Loading featured properties..." />}>
          <FeaturedProperties />
        </Suspense>
        
        <WhyChooseUs />
        
        <Suspense fallback={<LoadingSpinner size="lg" text="Loading insights..." />}>
          <MarketInsights />
        </Suspense>
        
        <CTASection />
      </div>
    </Layout>
  )
}
