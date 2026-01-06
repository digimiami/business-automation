'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, TrendingUp, Users, Home as HomeIcon, Star } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const tools = [
    {
      id: 'competitor-hunter',
      title: 'Competitor Customer Hunter',
      subtitle: 'B2B SaaS Founders',
      description: 'Find companies using your competitors and turn them into qualified leads',
      icon: TrendingUp,
      color: 'from-blue-500 to-cyan-500',
      href: '/tools/competitor-hunter',
    },
    {
      id: 'expired-reactivator',
      title: 'Expired Listing Reactivator',
      subtitle: 'Real Estate Agents',
      description: 'Discover expired listings and reconnect with motivated sellers',
      icon: HomeIcon,
      color: 'from-purple-500 to-pink-500',
      href: '/tools/expired-reactivator',
    },
    {
      id: 'review-miner',
      title: 'Review Pain Point Miner',
      subtitle: 'Local Service Businesses',
      description: 'Extract leads from competitor reviews and target customers with active pain points',
      icon: Star,
      color: 'from-pink-500 to-rose-500',
      href: '/tools/review-miner',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 via-dark-100 to-dark-200">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="glass-strong border-b border-white/10">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-8 h-8 text-accent-blue" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  LeadGen AI
                </h1>
              </div>
              <nav className="hidden md:flex items-center space-x-6">
                <a href="#tools" className="text-white/70 hover:text-white transition-colors">
                  Tools
                </a>
                <a href="#pricing" className="text-white/70 hover:text-white transition-colors">
                  Pricing
                </a>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
              AI-Powered Lead Generation
            </h2>
            <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto">
              Generate qualified leads in 5 minutes. Three powerful tools for B2B SaaS, Real Estate, and Local Services.
            </p>
          </motion.div>
        </section>

        {/* Tools Grid */}
        <section id="tools" className="container mx-auto px-6 pb-20">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {tools.map((tool, index) => {
              const Icon = tool.icon
              return (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link href={tool.href}>
                    <div className="glass-strong rounded-2xl p-8 h-full hover:scale-105 transition-all duration-300 cursor-pointer group border border-white/10 hover:border-white/20">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${tool.color} p-4 mb-6 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-sm font-semibold text-white/60 mb-2 uppercase tracking-wider">
                        {tool.subtitle}
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-white">
                        {tool.title}
                      </h3>
                      <p className="text-white/70 mb-6 leading-relaxed">
                        {tool.description}
                      </p>
                      <div className="flex items-center text-accent-blue group-hover:translate-x-2 transition-transform">
                        <span className="font-semibold">Get Started</span>
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-6 pb-20">
          <div className="glass-strong rounded-2xl p-12 max-w-4xl mx-auto border border-white/10">
            <h3 className="text-3xl font-bold text-center mb-12 text-white">
              Why Choose LeadGen AI?
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6 text-blue-400" />
                </div>
                <h4 className="font-bold mb-2 text-white">AI-Powered</h4>
                <p className="text-white/70 text-sm">Advanced AI research and personalization</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-purple-400" />
                </div>
                <h4 className="font-bold mb-2 text-white">5-Minute Results</h4>
                <p className="text-white/70 text-sm">See qualified leads in minutes, not hours</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-pink-400" />
                </div>
                <h4 className="font-bold mb-2 text-white">Instant Monetization</h4>
                <p className="text-white/70 text-sm">Pay-per-lead or subscription options</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="glass border-t border-white/10 py-8">
          <div className="container mx-auto px-6 text-center text-white/60">
            <p>&copy; 2024 LeadGen AI. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  )
}

