'use client'

import { useState } from 'react'
import Link from 'next/link'
import { signIn, getSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Mail, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Layout from '@/components/layout/Layout'

export default function SignInPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false
      })

      if (result?.error) {
        setError('Invalid email or password')
      } else {
        // Get session to check user role
        const session = await getSession()
        if (session?.user) {
          router.push('/vip/dashboard')
        }
      }
    } catch (error) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <Layout showHeader={false} showFooter={false}>
      <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-primary-900 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <Card className="border-0 shadow-luxury">
            <CardHeader className="text-center pb-6">
              <div className="mb-6">
                <Link href="/" className="text-2xl font-playfair font-bold text-primary-500">
                  Elite Estates Global
                </Link>
              </div>
              <CardTitle className="text-2xl font-playfair">
                Welcome Back
              </CardTitle>
              <p className="text-neutral-600 mt-2">
                Access your exclusive investment portal
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    icon={<Mail className="h-4 w-4" />}
                    required
                    className="h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Enter your password"
                      icon={<Lock className="h-4 w-4" />}
                      required
                      className="h-12 pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-700"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-primary-500 border-neutral-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-neutral-600">Remember me</span>
                  </label>
                  <Link
                    href="/auth/forgot-password"
                    className="text-sm text-primary-500 hover:text-primary-600"
                  >
                    Forgot password?
                  </Link>
                </div>

                <Button
                  type="submit"
                  variant="luxury"
                  size="lg"
                  className="w-full h-12"
                  loading={loading}
                >
                  Sign In
                </Button>

                <div className="text-center pt-4 border-t border-neutral-200">
                  <p className="text-sm text-neutral-600">
                    Don't have an account?{' '}
                    <Link
                      href="/auth/signup"
                      className="text-primary-500 hover:text-primary-600 font-medium"
                    >
                      Apply for VIP Access
                    </Link>
                  </p>
                </div>
              </form>

              {/* Demo Credentials */}
              <div className="mt-6 p-4 bg-neutral-50 rounded-lg">
                <h4 className="text-sm font-medium text-neutral-900 mb-2">Demo Access</h4>
                <p className="text-xs text-neutral-600 mb-2">
                  <strong>Email:</strong> admin@eliteestatesglobal.com<br />
                  <strong>Password:</strong> admin123
                </p>
                <Button
                  onClick={() => {
                    setFormData({
                      email: 'admin@eliteestatesglobal.com',
                      password: 'admin123'
                    })
                  }}
                  variant="ghost"
                  size="sm"
                  className="w-full"
                >
                  Use Demo Credentials
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-6">
            <Link
              href="/"
              className="text-white/80 hover:text-white text-sm flex items-center justify-center space-x-2"
            >
              <span>← Back to Homepage</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </Layout>
  )
}