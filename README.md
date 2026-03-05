# Stapleton Road Gallery

**[stapletonroadgallery.org](https://stapletonroadgallery.org)** — A non-profit art gallery website supporting underrepresented artists.

## Tech Stack

| Category | Technology | Version |
|----------|-----------|---------|
| Framework | Next.js (App Router) | 16.x |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 4.x |
| Animation | GSAP + Framer Motion | 3.14 / 12.x |
| UI Primitives | Radix UI | latest |
| Forms | React Hook Form + Zod | 7.x / 4.x |
| CMS | Airtable | API |
| Payments | Stripe | 20.x |
| Email | Resend | 6.x |
| Deployment | Vercel | — |

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
# Then fill in your API keys in .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Homepage (artist gallery)
│   ├── artists/            # Artist archive + individual pages
│   ├── exhibitions/        # Exhibition listings + detail pages
│   ├── about/              # Mission, team, history
│   ├── support/            # Donation page (Stripe)
│   ├── submit/             # Artist submission form
│   ├── events/             # Event calendar
│   ├── contact/            # Contact form
│   └── api/                # API routes (donate, submit, contact)
├── components/             # React components
│   ├── ui/                 # Reusable UI primitives (Button, Card, Input)
│   ├── Navigation.tsx      # Main nav (desktop + mobile)
│   ├── Footer.tsx          # Site footer
│   ├── ArtistCard.tsx      # Artist grid item
│   ├── ArtistGallery.tsx   # Artist grid layout
│   ├── DonationForm.tsx    # Stripe donation form
│   ├── SubmissionForm.tsx  # Artist application form
│   └── ReduceMotionToggle.tsx  # Accessibility toggle
├── lib/                    # Utility modules
│   ├── airtable.ts         # Airtable data fetching
│   ├── stripe.ts           # Stripe payment logic
│   └── email.ts            # Resend email helpers
└── styles/
    └── globals.css          # Tailwind v4 theme + base styles
```

## Design Principles

1. **Artist-centric** — Artists and their work are the homepage, not organizational messaging
2. **Radical restraint** — Black, white, and artwork provide all color; generous whitespace
3. **One bold gesture** — Terracotta accent color used sparingly but memorably
4. **Mobile-first** — Designed for mobile, enhanced for desktop
5. **Accessibility first** — Reduce-motion toggle, WCAG AA, keyboard navigable

## Color Palette

- **Black** `#000000` — Text, borders, navigation
- **Off-white** `#FAFAFA` — Page backgrounds
- **Charcoal** `#1A1A1A` — Secondary text
- **Gray** `#6B6B6B` — Captions, metadata
- **Accent (Terracotta)** `#D4704C` — CTAs, hover states, highlights
- **Artwork provides all other color**

## Typography

- **Headings**: Archivo (bold, clean)
- **Body**: Inter (readable, 16px minimum)
- **Navigation**: All caps, letter-spaced

## Development Phases

See [stapletonroad-checklist.md](stapletonroad-checklist.md) for the full development checklist.

1. **Foundation** — Project setup, navigation, layout (current)
2. **Core Pages** — Homepage, artist pages, about, contact
3. **Features** — Submission form, donations (Stripe), exhibitions, events
4. **Polish** — Animations (GSAP), accessibility audit, performance tuning
5. **Launch** — Content population, SEO, deploy to Vercel

## Environment Variables

See [.env.local.example](.env.local.example) for all required variables.

## License

All rights reserved. Stapleton Road Gallery is a 501(c)(3) non-profit organization.
