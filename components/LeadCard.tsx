import { Lead } from '@/lib/ai'
import { Copy, Mail, Phone, MapPin, MessageSquare } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

interface LeadCardProps {
  lead: Lead
}

export default function LeadCard({ lead }: LeadCardProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    toast.success(`${type} copied to clipboard!`)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="glass rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">{lead.name}</h3>
          {lead.company && (
            <p className="text-white/70 font-semibold">{lead.company}</p>
          )}
        </div>
        <div className="flex space-x-2">
          {lead.email && (
            <button
              onClick={() => copyToClipboard(lead.email!, 'Email')}
              className="p-2 glass-light rounded-lg hover:bg-white/10 transition-colors"
              title="Copy email"
            >
              <Mail className="w-4 h-4 text-blue-400" />
            </button>
          )}
          {lead.phone && (
            <button
              onClick={() => copyToClipboard(lead.phone!, 'Phone')}
              className="p-2 glass-light rounded-lg hover:bg-white/10 transition-colors"
              title="Copy phone"
            >
              <Phone className="w-4 h-4 text-green-400" />
            </button>
          )}
        </div>
      </div>

      {lead.location && (
        <div className="flex items-center text-white/60 mb-3 text-sm">
          <MapPin className="w-4 h-4 mr-2" />
          {lead.location}
        </div>
      )}

      {lead.painPoint && (
        <div className="mb-4">
          <p className="text-sm font-semibold text-white/80 mb-1">Pain Point:</p>
          <p className="text-sm text-white/70 italic">"{lead.painPoint}"</p>
        </div>
      )}

      {lead.personalizedMessage && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-white/80">Personalized Message:</p>
            <button
              onClick={() => copyToClipboard(lead.personalizedMessage!, 'Message')}
              className="p-1.5 glass-light rounded hover:bg-white/10 transition-colors"
              title="Copy message"
            >
              <Copy className="w-3.5 h-3.5 text-white/60" />
            </button>
          </div>
          <div className="glass-light rounded-lg p-3 text-sm text-white/80 leading-relaxed">
            {lead.personalizedMessage}
          </div>
        </div>
      )}

      {lead.metadata && Object.keys(lead.metadata).length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="grid grid-cols-2 gap-2 text-xs">
            {Object.entries(lead.metadata).map(([key, value]) => (
              <div key={key}>
                <span className="text-white/60 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                <span className="text-white/80 ml-1">
                  {Array.isArray(value) ? value.join(', ') : String(value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

