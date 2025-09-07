'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { LoadingSpinner } from '@/components/ui/loading'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  image: string
  author: string
  publishedAt: string
  readTime: string
  category: string
  slug: string
  featured: boolean
}

export default function MarketInsights() {
  const [insights, setInsights] = useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [featuredInsight, setFeaturedInsight] = useState<BlogPost | undefined>()
  const [otherInsights, setOtherInsights] = useState<BlogPost[]>([])

  useEffect(() => {
    fetchInsights()
  }, [])

  const fetchInsights = async () => {
    try {
      const response = await fetch('/api/blog?limit=4')
      if (response.ok) {
        const posts = await response.json()
        setInsights(posts)
        const featured = posts.find((post: BlogPost) => post.featured)
        setFeaturedInsight(featured)
        setOtherInsights(posts.filter((post: BlogPost) => !post.featured))
      }
    } catch (error) {
      console.error('Error fetching insights:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (isLoading) {
    return (
      <section className="py-24 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <LoadingSpinner size="lg" text="Loading insights..." />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-neutral-900 mb-6">
            Market Insights & Intelligence
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Stay ahead with our expert analysis, market trends, and investment insights 
            from leading financial capitals worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Article */}
          {featuredInsight && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <Card className="overflow-hidden border-0 shadow-luxury h-full">
                <div className="relative h-64 md:h-80">
                  <Image
                    src={featuredInsight.image}
                    alt={featuredInsight.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-500 text-white">
                      Featured
                    </span>
                  </div>
                </div>
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 text-sm text-neutral-500 mb-4">
                    <span className="bg-neutral-100 px-2 py-1 rounded-full">
                      {featuredInsight.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(featuredInsight.publishedAt)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{featuredInsight.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-playfair font-semibold text-neutral-900 mb-4">
                    {featuredInsight.title}
                  </h3>
                  <p className="text-neutral-600 mb-6 text-lg leading-relaxed">
                    {featuredInsight.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">
                      By {featuredInsight.author}
                    </span>
                    <Link href={`/blog/${featuredInsight.slug}`}>
                      <Button variant="luxury">
                        Read Full Article
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Other Articles */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {otherInsights.map((insight, index) => (
              <Card key={insight.id} className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex">
                  <div className="relative w-24 h-24 flex-shrink-0">
                    <Image
                      src={insight.image}
                      alt={insight.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-4 flex-1">
                    <div className="flex items-center space-x-2 text-xs text-neutral-500 mb-2">
                      <span className="bg-neutral-100 px-2 py-1 rounded-full">
                        {insight.category}
                      </span>
                      <span>{insight.readTime}</span>
                    </div>
                    <h4 className="font-semibold text-neutral-900 mb-2 line-clamp-2">
                      {insight.title}
                    </h4>
                    <p className="text-sm text-neutral-600 mb-2 line-clamp-2">
                      {insight.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-neutral-500">
                        {formatDate(insight.publishedAt)}
                      </span>
                      <Link 
                        href={`/blog/${insight.slug}`}
                        className="text-primary-500 hover:text-primary-600 text-sm font-medium"
                      >
                        Read More
                      </Link>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}

            {/* View All Button */}
            <Link href="/blog">
              <Button variant="outline" className="w-full">
                View All Insights
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}