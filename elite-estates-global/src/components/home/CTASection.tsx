'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Phone, Mail, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-primary-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-transparent" />
        <div className="absolute top-0 left-0 w-full h-full opacity-50" style={{
          backgroundImage: `url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIvPjwvZz48L2c+PC9zdmc+')`
        }} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          {/* Main CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-6">
              Ready to Invest in Excellence?
            </h2>
            <p className="text-xl md:text-2xl text-neutral-300 max-w-4xl mx-auto mb-8">
              Join an exclusive network of discerning investors accessing the world&apos;s 
              most prestigious real estate opportunities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link href="/properties">
                <Button size="xl" variant="luxury" className="min-w-[200px]">
                  Explore Properties
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="xl" variant="glass" className="min-w-[200px]">
                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Contact Options */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Phone */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Speak with an Expert</h3>
              <p className="text-neutral-300 mb-4">
                Connect directly with our investment specialists
              </p>
              <a 
                href="tel:+1-800-ELITE-RE" 
                className="text-primary-400 hover:text-primary-300 font-medium"
              >
                +1 (800) ELITE-RE
              </a>
            </div>

            {/* Email */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Private Inquiries</h3>
              <p className="text-neutral-300 mb-4">
                Confidential communication for serious investors
              </p>
              <a 
                href="mailto:invest@eliteestatesglobal.com" 
                className="text-primary-400 hover:text-primary-300 font-medium"
              >
                invest@eliteestatesglobal.com
              </a>
            </div>

            {/* Calendar */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Book a Meeting</h3>
              <p className="text-neutral-300 mb-4">
                Schedule a personalized consultation
              </p>
              <Link 
                href="/calendar" 
                className="text-primary-400 hover:text-primary-300 font-medium"
              >
                View Available Times
              </Link>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 pt-8 border-t border-white/20"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-2xl font-bold text-primary-400 mb-1">$2.5B+</div>
                <div className="text-sm text-neutral-400">Assets Managed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary-400 mb-1">500+</div>
                <div className="text-sm text-neutral-400">Properties Listed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary-400 mb-1">25+</div>
                <div className="text-sm text-neutral-400">Countries</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary-400 mb-1">98%</div>
                <div className="text-sm text-neutral-400">Client Satisfaction</div>
              </div>
            </div>
            <p className="text-neutral-400 text-sm mt-6">
              Licensed & Regulated • GDPR Compliant • Fully Insured
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}