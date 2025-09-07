'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Linkedin, 
  Instagram,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const footerLinks = {
  properties: [
    { name: 'Luxury Hotels', href: '/properties?type=HOTEL' },
    { name: 'Exclusive Villas', href: '/properties?type=VILLA' },
    { name: 'Commercial Real Estate', href: '/properties?type=COMMERCIAL' },
    { name: 'Featured Properties', href: '/properties?featured=true' },
  ],
  services: [
    { name: 'Investment Advisory', href: '/services/advisory' },
    { name: 'Property Management', href: '/services/management' },
    { name: 'Market Analysis', href: '/services/analysis' },
    { name: 'Legal Services', href: '/services/legal' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Team', href: '/about/team' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/legal/privacy' },
    { name: 'Terms of Service', href: '/legal/terms' },
    { name: 'Cookie Policy', href: '/legal/cookies' },
    { name: 'GDPR Compliance', href: '/legal/gdpr' },
  ],
}

const offices = [
  {
    city: 'Monaco',
    address: 'Monte Carlo Bay, 98000 Monaco',
    phone: '+377 97 77 77 77',
    email: 'monaco@eliteestatesglobal.com',
  },
  {
    city: 'London',
    address: 'Mayfair, London W1K 6DJ, UK',
    phone: '+44 20 7123 4567',
    email: 'london@eliteestatesglobal.com',
  },
  {
    city: 'New York',
    address: '5th Avenue, New York, NY 10022',
    phone: '+1 212 123 4567',
    email: 'newyork@eliteestatesglobal.com',
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubscribed(true)
    setIsLoading(false)
    setEmail('')
    
    // Reset after 3 seconds
    setTimeout(() => setIsSubscribed(false), 3000)
  }

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-playfair font-semibold mb-4">
              Exclusive Market Insights
            </h3>
            <p className="text-neutral-400 mb-8">
              Stay informed with our curated selection of luxury real estate opportunities 
              and market intelligence reports.
            </p>
            
            {!isSubscribed ? (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-neutral-400"
                />
                <Button
                  type="submit"
                  variant="luxury"
                  loading={isLoading}
                  className="min-w-[120px]"
                >
                  Subscribe
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center space-x-2 text-green-400"
              >
                <CheckCircle className="h-5 w-5" />
                <span>Thank you for subscribing!</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <div className="text-2xl font-playfair font-bold text-primary-500">
                Elite Estates Global
              </div>
            </Link>
            <p className="text-neutral-400 mb-6 leading-relaxed">
              The world&apos;s premier destination for luxury real estate investments. 
              We specialize in exclusive properties for discerning clients seeking 
              exceptional returns and unparalleled quality.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/eliteestatesglobal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-primary-500 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/eliteestatesglobal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-primary-500 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Properties */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Properties</h4>
            <ul className="space-y-3">
              {footerLinks.properties.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Offices */}
        <div className="mt-16 pt-12 border-t border-neutral-800">
          <h4 className="text-2xl font-playfair font-semibold mb-8 text-center">
            Global Offices
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office) => (
              <div key={office.city} className="text-center">
                <h5 className="text-lg font-semibold text-primary-500 mb-4">
                  {office.city}
                </h5>
                <div className="space-y-2 text-neutral-400">
                  <div className="flex items-center justify-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{office.address}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <a 
                      href={`tel:${office.phone}`}
                      className="text-sm hover:text-primary-500 transition-colors"
                    >
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <a 
                      href={`mailto:${office.email}`}
                      className="text-sm hover:text-primary-500 transition-colors"
                    >
                      {office.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-400 text-sm">
            © 2024 Elite Estates Global. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="text-neutral-400 text-sm">
              Licensed & Regulated
            </span>
            <span className="text-neutral-400 text-sm">
              GDPR Compliant
            </span>
            <span className="text-neutral-400 text-sm">
              Fully Insured
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}