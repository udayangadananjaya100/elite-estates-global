'use client'

import { motion } from 'framer-motion'
import { Shield, Globe, TrendingUp, Users, Award, Lock } from 'lucide-react'

const features = [
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Exclusive access to premium properties across 25+ countries with local market expertise.'
  },
  {
    icon: Shield,
    title: 'Verified Excellence',
    description: 'Every property undergoes rigorous due diligence and quality verification processes.'
  },
  {
    icon: TrendingUp,
    title: 'Superior Returns',
    description: 'Average 8.5% annual returns with properties selected for growth potential and stability.'
  },
  {
    icon: Users,
    title: 'Expert Advisory',
    description: 'Dedicated relationship managers and investment advisors for personalized service.'
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    description: 'Over $2.5B in transactions completed with 98% client satisfaction rate.'
  },
  {
    icon: Lock,
    title: 'Complete Discretion',
    description: 'GDPR-compliant privacy protection and confidential transaction management.'
  }
]

const stats = [
  { value: '$2.5B+', label: 'Assets Under Management' },
  { value: '500+', label: 'Premium Properties' },
  { value: '25+', label: 'Global Markets' },
  { value: '98%', label: 'Client Satisfaction' }
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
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
            Why Elite Estates Global
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Trusted by high-net-worth individuals worldwide for unparalleled expertise, 
            exclusive access, and exceptional investment outcomes.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-xl hover:bg-neutral-50 transition-colors"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-neutral-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-primary-50 rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-neutral-700 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}