'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Home, Sparkles } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/Button'
import Input from '@/components/Input'
import GlassCard from '@/components/GlassCard'
import LeadCard from '@/components/LeadCard'
import { generateExpiredListingLeads, Lead } from '@/lib/ai'
import toast from 'react-hot-toast'

export default function ExpiredReactivatorPage() {
  const [zipCode, setZipCode] = useState('')
  const [propertyType, setPropertyType] = useState('residential')
  const [dateRange, setDateRange] = useState('90')
  const [loading, setLoading] = useState(false)
  const [leads, setLeads] = useState<Lead[]>([])

  const handleGenerate = async () => {
    if (!zipCode.trim()) {
      toast.error('Please enter a ZIP code')
      return
    }

    setLoading(true)
    try {
      const generatedLeads = await generateExpiredListingLeads(
        zipCode,
        propertyType,
        dateRange
      )
      setLeads(generatedLeads)
      toast.success(`Found ${generatedLeads.length} expired listings!`)
    } catch (error) {
      toast.error('Failed to find expired listings. Please try again.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const exportToCSV = () => {
    if (leads.length === 0) {
      toast.error('No leads to export')
      return
    }

    const headers = ['Name', 'Phone', 'Email', 'Location', 'Pain Point', 'Personalized Message', 'Original Price', 'Suggested Price']
    const rows = leads.map(lead => [
      lead.name,
      lead.phone || '',
      lead.email || '',
      lead.location || '',
      lead.painPoint || '',
      lead.personalizedMessage || '',
      lead.metadata?.originalPrice || '',
      lead.metadata?.suggestedPrice || '',
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `expired-listings-${Date.now()}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
    toast.success('Leads exported to CSV!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 via-dark-100 to-dark-200">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-white/70 hover:text-white transition-colors mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center space-x-4 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 p-3 flex items-center justify-center">
              <Home className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Expired Listing Reactivator</h1>
              <p className="text-white/60">Discover expired listings and reconnect with motivated sellers</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <GlassCard>
              <div className="flex items-center space-x-2 mb-6">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-bold text-white">Find Expired Listings</h2>
              </div>

              <div className="space-y-4">
                <Input
                  label="ZIP Code or City *"
                  placeholder="e.g., 90210 or Los Angeles"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                />

                <div>
                  <label className="block text-sm font-semibold mb-2 text-white/90">
                    Property Type
                  </label>
                  <select
                    className="w-full px-4 py-3 rounded-xl glass-light border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 text-white"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="land">Land</option>
                    <option value="condo">Condo</option>
                    <option value="townhouse">Townhouse</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-white/90">
                    Expired Within
                  </label>
                  <select
                    className="w-full px-4 py-3 rounded-xl glass-light border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 text-white"
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                  >
                    <option value="30">Last 30 days</option>
                    <option value="60">Last 60 days</option>
                    <option value="90">Last 90 days</option>
                    <option value="180">Last 6 months</option>
                    <option value="365">Last year</option>
                  </select>
                </div>

                <Button
                  onClick={handleGenerate}
                  loading={loading}
                  className="w-full"
                  disabled={!zipCode.trim()}
                >
                  Find Expired Listings
                </Button>

                {leads.length > 0 && (
                  <Button
                    onClick={exportToCSV}
                    variant="outline"
                    className="w-full"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export CSV
                  </Button>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs text-white/60 mb-2">Pricing:</p>
                <ul className="text-xs text-white/70 space-y-1">
                  <li>• $5-8 per expired listing</li>
                  <li>• $79/month (50 leads)</li>
                  <li>• $149/month (100 leads)</li>
                </ul>
              </div>
            </GlassCard>
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            {leads.length > 0 ? (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    Expired Listings Found ({leads.length})
                  </h2>
                  <Button onClick={exportToCSV} variant="secondary">
                    <Download className="w-4 h-4 mr-2" />
                    Export All
                  </Button>
                </div>
                <div className="space-y-4">
                  {leads.map((lead) => (
                    <LeadCard key={lead.id} lead={lead} />
                  ))}
                </div>
              </div>
            ) : (
              <GlassCard>
                <div className="text-center py-12">
                  <Home className="w-16 h-16 text-white/20 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Ready to Reactivate Expired Listings?</h3>
                  <p className="text-white/60">
                    Enter a ZIP code above and we'll find expired listings,<br />
                    research property owners, and generate personalized reactivation pitches.
                  </p>
                </div>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

