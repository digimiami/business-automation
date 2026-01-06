'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, TrendingUp, Sparkles } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/Button'
import Input from '@/components/Input'
import GlassCard from '@/components/GlassCard'
import LeadCard from '@/components/LeadCard'
import { generateCompetitorLeads, Lead } from '@/lib/ai'
import toast from 'react-hot-toast'

export default function CompetitorHunterPage() {
  const [competitorName, setCompetitorName] = useState('')
  const [keywords, setKeywords] = useState('')
  const [companySize, setCompanySize] = useState('')
  const [industry, setIndustry] = useState('')
  const [loading, setLoading] = useState(false)
  const [leads, setLeads] = useState<Lead[]>([])

  const handleGenerate = async () => {
    if (!competitorName.trim()) {
      toast.error('Please enter a competitor name')
      return
    }

    setLoading(true)
    try {
      const generatedLeads = await generateCompetitorLeads(
        competitorName,
        keywords,
        { companySize, industry }
      )
      setLeads(generatedLeads)
      toast.success(`Generated ${generatedLeads.length} qualified leads!`)
    } catch (error) {
      toast.error('Failed to generate leads. Please try again.')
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

    const headers = ['Name', 'Company', 'Email', 'Phone', 'Location', 'Pain Point', 'Personalized Message']
    const rows = leads.map(lead => [
      lead.name,
      lead.company || '',
      lead.email || '',
      lead.phone || '',
      lead.location || '',
      lead.painPoint || '',
      lead.personalizedMessage || '',
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `competitor-leads-${Date.now()}.csv`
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
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 p-3 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Competitor Customer Hunter</h1>
              <p className="text-white/60">Find companies using your competitors and turn them into qualified leads</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <GlassCard>
              <div className="flex items-center space-x-2 mb-6">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <h2 className="text-xl font-bold text-white">Generate Leads</h2>
              </div>

              <div className="space-y-4">
                <Input
                  label="Competitor Name *"
                  placeholder="e.g., HubSpot, Salesforce"
                  value={competitorName}
                  onChange={(e) => setCompetitorName(e.target.value)}
                />

                <Input
                  label="Your Product Keywords"
                  placeholder="e.g., CRM, marketing automation"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                />

                <div>
                  <label className="block text-sm font-semibold mb-2 text-white/90">
                    Company Size
                  </label>
                  <select
                    className="w-full px-4 py-3 rounded-xl glass-light border border-white/10 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-white"
                    value={companySize}
                    onChange={(e) => setCompanySize(e.target.value)}
                  >
                    <option value="">Any Size</option>
                    <option value="1-50">1-50 employees</option>
                    <option value="50-200">50-200 employees</option>
                    <option value="200-1000">200-1000 employees</option>
                    <option value="1000+">1000+ employees</option>
                  </select>
                </div>

                <Input
                  label="Industry (Optional)"
                  placeholder="e.g., SaaS, Healthcare, Finance"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                />

                <Button
                  onClick={handleGenerate}
                  loading={loading}
                  className="w-full"
                  disabled={!competitorName.trim()}
                >
                  Generate Leads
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
                  <li>• $7-12 per verified lead</li>
                  <li>• $49 starter pack (10 leads)</li>
                  <li>• $199/month (100 leads)</li>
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
                    Generated Leads ({leads.length})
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
                  <TrendingUp className="w-16 h-16 text-white/20 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Ready to Hunt Competitor Customers?</h3>
                  <p className="text-white/60">
                    Enter a competitor name above and we'll find companies using them,<br />
                    identify pain points, and generate personalized outreach messages.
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

