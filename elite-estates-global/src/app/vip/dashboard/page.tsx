'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  User, 
  Heart, 
  Bell, 
  TrendingUp, 
  DollarSign,
  Eye,
  Download,
  Calendar,
  Settings
} from 'lucide-react'
import Layout from '@/components/layout/Layout'
import PropertyCard from '@/components/properties/PropertyCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/ui/loading'

export default function VIPDashboard() {
  const { data: session, status } = useSession()
  const [savedProperties, setSavedProperties] = useState([])
  const [recentViews, setRecentViews] = useState([])
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      redirect('/auth/signin')
    }
  }, [status])

  useEffect(() => {
    // Simulate loading user data
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  if (status === 'loading' || loading) {
    return (
      <Layout>
        <div className="pt-20 min-h-screen flex items-center justify-center">
          <LoadingSpinner size="lg" text="Loading your dashboard..." />
        </div>
      </Layout>
    )
  }

  const stats = [
    {
      title: 'Saved Properties',
      value: '12',
      icon: Heart,
      color: 'text-red-500',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Total Views',
      value: '89',
      icon: Eye,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Alerts',
      value: '5',
      icon: Bell,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Portfolio Value',
      value: '$25M+',
      icon: DollarSign,
      color: 'text-green-500',
      bgColor: 'bg-green-50'
    }
  ]

  const quickActions = [
    {
      title: 'Schedule Consultation',
      description: 'Book a meeting with our investment experts',
      icon: Calendar,
      action: () => console.log('Schedule consultation')
    },
    {
      title: 'Download Reports',
      description: 'Access your personalized market reports',
      icon: Download,
      action: () => console.log('Download reports')
    },
    {
      title: 'Account Settings',
      description: 'Manage your preferences and profile',
      icon: Settings,
      action: () => console.log('Account settings')
    }
  ]

  const recentActivities = [
    {
      id: 1,
      type: 'view',
      title: 'Viewed Monaco Seaside Luxury Hotel',
      time: '2 hours ago',
      icon: Eye
    },
    {
      id: 2,
      type: 'save',
      title: 'Saved Tuscany Wine Estate Villa',
      time: '1 day ago',
      icon: Heart
    },
    {
      id: 3,
      type: 'alert',
      title: 'New property matching your criteria',
      time: '2 days ago',
      icon: Bell
    }
  ]

  return (
    <Layout>
      <div className="pt-20 min-h-screen bg-neutral-50">
        {/* Header */}
        <div className="bg-white border-b border-neutral-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-playfair font-bold text-neutral-900">
                  Welcome back, {session?.user?.firstName || 'Valued Client'}
                </h1>
                <p className="text-neutral-600 mt-2">
                  Your exclusive portal to luxury real estate investments
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Button variant="luxury" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-neutral-600">
                          {stat.title}
                        </p>
                        <p className="text-2xl font-bold text-neutral-900">
                          {stat.value}
                        </p>
                      </div>
                      <div className={`w-12 h-12 ${stat.bgColor} rounded-full flex items-center justify-center`}>
                        <stat.icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {quickActions.map((action, index) => (
                      <button
                        key={index}
                        onClick={action.action}
                        className="p-4 border border-neutral-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors text-left"
                      >
                        <action.icon className="h-8 w-8 text-primary-500 mb-3" />
                        <h3 className="font-semibold text-neutral-900 mb-1">
                          {action.title}
                        </h3>
                        <p className="text-sm text-neutral-600">
                          {action.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recommended Properties */}
              <Card>
                <CardHeader>
                  <CardTitle>Recommended for You</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Mock recommended properties would go here */}
                    <div className="p-8 text-center text-neutral-500">
                      <TrendingUp className="h-12 w-12 mx-auto mb-4 text-neutral-300" />
                      <p>Personalized recommendations coming soon</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Investment Portfolio */}
              <Card>
                <CardHeader>
                  <CardTitle>Investment Portfolio</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-neutral-500">
                    <DollarSign className="h-12 w-12 mx-auto mb-4 text-neutral-300" />
                    <p>Your investment portfolio will appear here</p>
                    <Button variant="outline" className="mt-4">
                      Add Investment
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center flex-shrink-0">
                          <activity.icon className="h-4 w-4 text-primary-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-neutral-900">
                            {activity.title}
                          </p>
                          <p className="text-xs text-neutral-500">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full mt-4">
                    View All Activity
                  </Button>
                </CardContent>
              </Card>

              {/* Market Updates */}
              <Card>
                <CardHeader>
                  <CardTitle>Market Updates</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-1">
                        Monaco Market Rising
                      </h4>
                      <p className="text-sm text-green-700">
                        Luxury hotel prices up 12% this quarter
                      </p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-1">
                        New Opportunities
                      </h4>
                      <p className="text-sm text-blue-700">
                        3 new properties matching your criteria
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" className="w-full mt-4">
                    View All Updates
                  </Button>
                </CardContent>
              </Card>

              {/* VIP Benefits */}
              <Card className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
                <CardHeader>
                  <CardTitle className="text-white">VIP Benefits</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>• Priority access to new listings</li>
                    <li>• Dedicated relationship manager</li>
                    <li>• Exclusive market reports</li>
                    <li>• Private property viewings</li>
                    <li>• Investment advisory services</li>
                  </ul>
                  <Button variant="glass" className="w-full mt-4">
                    Upgrade to Premium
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