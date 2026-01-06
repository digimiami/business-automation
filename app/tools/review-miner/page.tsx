'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Star, Sparkles } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/Button'
import Input from '@/components/Input'
import Textarea from '@/components/Textarea'
import GlassCard from '@/components/GlassCard'
import LeadCard from '@/components/LeadCard'
import { generateReviewLeads, Lead } from '@/lib/ai'
import toast from 'react-hot-toast'

export default function ReviewMinerPage() {
  const [serviceType, setServiceType] = useState('')
  const [location, setLocation] = useState('')
  const [competitors, setCompetitors] = useState('')
  const [loading, setLoading] = useState(false)
  const [leads, setLeads] = useState<Lead[]>([])

  const handleGenerate = async () => {
    if (!serviceType.trim() || !location.trim()) {
      toast.error('Please enter service type and location')
      return
    }

    setLoading(true)
    try {
      const competitorList = competitors.split(',').map(c => c.trim()).filter(Boolean)
      const generatedLeads = await generateReviewLeads(
        serviceType,
        location,
        competitorList.length > 0 ? competitorList : undefined
      )
      setLeads(generatedLeads)
      toast.success(`Mined ${generatedLeads.length} leads from reviews!`)
    } catch (error) {
      toast.error('Failed to mine reviews. Please try again.')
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

    const headers = ['Name', 'Phone', 'Email', 'Location', 'Pain Point', 'Personalized Message', 'Service Opportunity', 'Estimated Value']
    const rows = leads.map(lead => [
      lead.name,
      lead.phone || '',
      lead.email || '',
      lead.location || '',
      lead.painPoint || '',
      lead.personalizedMessage || '',
      lead.metadata?.serviceOpportunity || '',
      lead.metadata?.estimatedValue || '',
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `review-leads-${Date.now()}.csv`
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
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 p-3 flex items-center justify-center">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Review Pain Point Miner</h1>
              <p className="text-white/60">Extract leads from competitor reviews and target customers with active pain points</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <GlassCard>
              <div className="flex items-center space-x-2 mb-6">
                <Sparkles className="w-5 h-5 text-pink-400" />
                <h2 className="text-xl font-bold text-white">Mine Reviews</h2>
              </div>

              <div className="space-y-4">
                <Input
                  label="Service Type *"
                  placeholder="e.g., Plumbing, HVAC, Landscaping"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                />

                <Input
                  label="Service Area *"
                  placeholder="e.g., Los Angeles, CA or 90210"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />

                <Textarea
                  label="Competitor Names (Optional)"
                  placeholder="Enter competitor names separated by commas&#10;e.g., ABC Plumbing, XYZ Services"
                  rows={3}
                  value={competitors}
                  onChange={(e) => setCompetitors(e.target.value)}
                />

                <Button
                  onClick={handleGenerate}
                  loading={loading}
                  className="w-full"
                  disabled={!serviceType.trim() || !location.trim()}
                >
                  Mine Reviews for Leads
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
                  <li>• $3-6 per qualified lead</li>
                  <li>• $29/month (20 leads)</li>
                  <li>• $79/month (100 leads)</li>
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
                    Leads Mined from Reviews ({leads.length})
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
                  <Star className="w-16 h-16 text-white/20 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Ready to Mine Review Pain Points?</h3>
                  <p className="text-white/60">
                    Enter your service type and location above, and we'll analyze competitor reviews,<br />
                    extract specific pain points, and generate personalized outreach messages.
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

