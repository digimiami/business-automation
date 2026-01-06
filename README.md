# LeadGen AI - Premium Lead Generation Tools

A premium AI-powered lead generation platform with three specialized tools for B2B SaaS founders, real estate agents, and local service businesses.

## Features

- **Competitor Customer Hunter**: Find companies using your competitors and turn them into qualified leads
- **Expired Listing Reactivator**: Discover expired listings and reconnect with motivated sellers
- **Review Pain Point Miner**: Extract leads from competitor reviews and target customers with active pain points

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling with custom glassmorphism effects
- **Framer Motion** - Smooth animations
- **React Hot Toast** - Beautiful notifications
- **Lucide React** - Modern icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Business-automation
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles with glassmorphism
│   └── tools/
│       ├── competitor-hunter/    # Tool 1
│       ├── expired-reactivator/  # Tool 2
│       └── review-miner/         # Tool 3
├── components/
│   ├── Button.tsx          # Reusable button component
│   ├── Input.tsx           # Reusable input component
│   ├── Textarea.tsx        # Reusable textarea component
│   ├── GlassCard.tsx       # Glassmorphism card component
│   └── LeadCard.tsx        # Lead display card
└── lib/
    └── ai.ts               # AI service (mock implementation)
```

## Customization

### AI Integration

The current implementation uses mock data. To integrate with real AI services:

1. Update `lib/ai.ts` with actual API calls to:
   - OpenAI GPT-4 for personalization
   - Web scraping services (Apify, ScraperAPI)
   - Contact enrichment (Apollo, ZoomInfo, Hunter.io)

2. Add environment variables:
```env
OPENAI_API_KEY=your_key_here
SCRAPER_API_KEY=your_key_here
```

### Payment Integration

To add Stripe payments:

1. Install Stripe:
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js stripe
```

2. Add Stripe keys to `.env.local`:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_key
STRIPE_SECRET_KEY=your_key
```

3. Create payment pages in `app/payment/`

## Design System

### Colors
- **Dark Background**: `#0a0a0a` to `#333333`
- **Accent Blue**: `#3b82f6`
- **Accent Purple**: `#8b5cf6`
- **Accent Pink**: `#ec4899`

### Glassmorphism
- `.glass` - Standard glass effect
- `.glass-strong` - Stronger blur and opacity
- `.glass-light` - Light glass effect

## License

MIT

