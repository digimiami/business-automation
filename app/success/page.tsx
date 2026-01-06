'use client'

import { Suspense } from 'react'
import { CheckCircle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/Button'
import GlassCard from '@/components/GlassCard'

function SuccessContent() {
  return (
    <GlassCard className="max-w-md w-full text-center">
      <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-green-400" />
      </div>
      <h1 className="text-3xl font-bold text-white mb-4">Payment Successful!</h1>
      <p className="text-white/70 mb-8">
        Your payment has been processed successfully. You can now access your leads.
      </p>
      <Link href="/">
        <Button className="w-full">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
      </Link>
    </GlassCard>
  )
}

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 via-dark-100 to-dark-200 flex items-center justify-center p-6">
      <Suspense fallback={<div className="text-white">Loading...</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  )
}

