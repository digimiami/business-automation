'use client'

import { XCircle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/Button'
import GlassCard from '@/components/GlassCard'

export default function CancelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 via-dark-100 to-dark-200 flex items-center justify-center p-6">
      <GlassCard className="max-w-md w-full text-center">
        <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-10 h-10 text-red-400" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">Payment Cancelled</h1>
        <p className="text-white/70 mb-8">
          Your payment was cancelled. No charges were made.
        </p>
        <Link href="/">
          <Button className="w-full">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </GlassCard>
    </div>
  )
}

