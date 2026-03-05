# Stapleton Road Gallery - Claude Code Instructions

## Project Overview
Build stapletonroadgallery.org - a non-profit art gallery website supporting underrepresented artists using Next.js, TypeScript, and modern web technologies.

## Core Principles (From Research)
1. **Artist-centric design** - Artists and their work are the homepage, not organizational messaging
2. **Radical restraint** - Black, white, and artwork provide all color; generous whitespace
3. **One bold design gesture** - Pick ONE signature visual element, keep everything else minimal
4. **Mobile-first** - Design for mobile, enhance for desktop
5. **Accessibility first** - Include reduce-motion toggle, WCAG AA compliance

## Tech Stack

### Framework & Core
- **Next.js 14+** (App Router) - TypeScript required
- **Tailwind CSS** - Utility-first styling
- **GSAP** - Animations (subtle, elegant)
- **Framer Motion** - Page transitions

### Key Integrations
- **Airtable** or **Supabase** - Artist database (easier than WordPress for this stack)
- **Resend** or **SendGrid** - Contact forms & artist submissions
- **Stripe** - Donation processing
- **Next/Image** - Image optimization

### Optional But Recommended
- **React Hook Form** - Form handling
- **Zod** - Form validation
- **Radix UI** - Accessible component primitives

## Project Structure

```
stapletonroadgallery/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Homepage (artist gallery)
│   │   ├── artists/
│   │   │   ├── page.tsx            # All artists archive
│   │   │   └── [slug]/
│   │   │       └── page.tsx        # Individual artist
│   │   ├── exhibitions/
│   │   │   ├── page.tsx            # Current & upcoming
│   │   │   └── [slug]/page.tsx    # Individual exhibition
│   │   ├── about/
│   │   │   └── page.tsx            # Mission, team, history
│   │   ├── support/
│   │   │   └── page.tsx            # Donate page
│   │   ├── submit/
│   │   │   └── page.tsx            # Artist submission form
│   │   ├── events/
│   │   │   └── page.tsx            # Calendar
│   │   └── contact/
│   │       └── page.tsx            # Contact form
│   ├── components/
│   │   ├── Navigation.tsx          # Main nav
│   │   ├── Footer.tsx
│   │   ├── ArtistCard.tsx          # Artist grid item
│   │   ├── ArtistGallery.tsx       # Masonry/grid layout
│   │   ├── DonationForm.tsx        # Stripe integration
│   │   ├── SubmissionForm.tsx      # Artist application
│   │   ├── ReduceMotionToggle.tsx  # Accessibility feature
│   │   └── ui/                     # Reusable components
│   ├── lib/
│   │   ├── airtable.ts            # Artist data fetching
│   │   ├── stripe.ts              # Donation logic
│   │   └── sendgrid.ts            # Email sending
│   └── styles/
│       └── globals.css
├── public/
│   └── images/
├── .env.local                      # API keys
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Navigation Architecture
Based on SPACE Gallery's model, adapt to:

**Arts** → Exhibitions, Events  
**Artists** → Featured Artists, All Artists, Submit Your Work  
**About** → Mission, Team, History, Visit Us  
**Support** → Donate, Volunteer, Partner  
**Contact**

## Homepage Design (Critical)
Follow **Artadia's model** - the homepage IS the artist gallery:

1. **Hero Section**: Single powerful statement + "Supporting Underrepresented Artists"
2. **Artist Grid**: Immediately below - 12-20 artist cards showing:
   - Artist name
   - Medium/discipline
   - High-quality artwork image
   - Link to full profile
3. **No stock photos, no mission statement above the fold**
4. Art provides ALL the color

## Artist Card Component Specs
```tsx
interface Artist {
  id: string;
  name: string;
  medium: string;
  image: string;
  bio: string;
  portfolio: string[];
  website?: string;
  instagram?: string;
}

// Visual specs:
- Image: 400x400px minimum (square aspect ratio)
- Hover: Subtle scale (1.02) with smooth transition
- Click: Navigate to /artists/[slug]
- Loading: Skeleton state, progressive image loading
```

## Color Palette
**Primary**: Black (#000000)  
**Background**: Off-white (#FAFAFA)  
**Text**: Charcoal (#1A1A1A)  
**Accent**: Choose ONE bold color from organization branding  
**Let artwork provide all other color**

## Typography
- **Headings**: Bold, clean sans-serif (Inter, Archivo, or custom)
- **Body**: Readable sans-serif, 16px minimum
- **Artist names**: Slightly larger (18-20px)
- **Navigation**: All caps, tracked

## Key Features to Build

### 1. Artist Gallery (Priority 1)
- Masonry or grid layout (responsive: 1/2/3/4 columns)
- Filterable by medium (painting, sculpture, photography, etc.)
- Search by artist name
- Lazy loading images
- Click to full artist profile

### 2. Individual Artist Pages
- Hero image (their work)
- Artist bio
- Portfolio gallery (4-8 images)
- External links (website, Instagram)
- "Back to Artists" navigation

### 3. Donation System
- Embedded Stripe form (NOT external redirect)
- One-time and monthly options
- Impact metrics near form ("$X to Y artists in 2025")
- Transparent 501(c)(3) messaging
- Thank you page with sharing options

### 4. Artist Submission Form
- Name, email, phone
- Medium/discipline
- Artist statement (500 words max)
- Portfolio upload (3-5 images)
- Social media links
- Send to email + store in database
- Auto-response confirmation

### 5. Exhibitions
- Current exhibition (if any)
- Upcoming exhibitions
- Past exhibitions archive
- Exhibition page: title, dates, artists, images, description

### 6. Accessibility Features
**CRITICAL - Best practice from research:**
- Reduce motion toggle (like Burnaway)
- Alt text on ALL images
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast WCAG AA minimum
- Focus states visible

## Mobile-First Requirements
- Navigation: Full-screen overlay menu (clean, simple)
- Touch targets: 44px minimum
- Images: Optimized for mobile (WebP format)
- Font sizes: Scale appropriately (16px min body)
- Test on real devices before launch

## Performance Targets
- Lighthouse score: 90+ on all metrics
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s
- Time to Interactive: <3.5s
- Image optimization: WebP with fallbacks
- Lazy loading: Everything below fold

## Content Management Strategy
Use **Airtable** as CMS (simpler than WordPress for this stack):

**Artists Table:**
- Name, Medium, Bio, Portfolio Images, Website, Instagram, Featured (yes/no)

**Exhibitions Table:**
- Title, Start Date, End Date, Description, Featured Image, Artists (linked)

**Events Table:**
- Title, Date, Time, Description, Location, Link

Benefits:
- Non-technical staff can update easily
- API is simple to use
- Free tier sufficient for small gallery
- Forms can submit directly to Airtable

## Environment Variables Needed
```
NEXT_PUBLIC_AIRTABLE_API_KEY=
NEXT_PUBLIC_AIRTABLE_BASE_ID=
STRIPE_PUBLIC_KEY=
STRIPE_SECRET_KEY=
SENDGRID_API_KEY=
FROM_EMAIL=
```

## Development Phases

### Phase 1: Foundation (Week 1)
- Set up Next.js project
- Configure Tailwind
- Build navigation component
- Create basic layout

### Phase 2: Core Pages (Week 2)
- Homepage with artist grid
- Individual artist pages
- About page
- Contact page

### Phase 3: Features (Week 3)
- Artist submission form
- Donation integration (Stripe)
- Exhibitions section
- Events calendar

### Phase 4: Polish (Week 4)
- Animations (GSAP)
- Reduce motion toggle
- Mobile optimization
- Performance tuning
- Accessibility audit

### Phase 5: Content & Launch (Week 5)
- Add real artist data
- Upload images
- SEO optimization
- Analytics setup
- Deploy to Vercel

## Deployment
- **Platform**: Vercel (automatic Next.js optimization)
- **Domain**: stapletonroadgallery.org
- **Analytics**: Plausible or self-hosted (privacy-conscious)
- **Monitoring**: Vercel Analytics

## Design Principles to Follow
1. **Art dominates** - Never compete with the artwork visually
2. **Whitespace is content** - Don't fill every pixel
3. **One bold gesture** - Choose signature element, keep rest minimal
4. **Trust through restraint** - Clean design signals professionalism
5. **Accessibility is non-negotiable** - Everyone should access art

## What NOT to Do
❌ Custom cursors (bad for accessibility, mobile)  
❌ Auto-playing videos with sound  
❌ External donation redirects  
❌ Generic stock photography  
❌ Busy backgrounds behind text  
❌ Small tap targets (<44px)  
❌ Animations without reduce-motion respect  

## Success Metrics
- Easy for artists to discover and submit
- Clear donation path with low friction
- Mobile experience feels premium
- Site loads fast on slow connections
- Non-technical staff can update content
- Stands out from template gallery sites

## Notes for Claude Code
- Start with the artist gallery homepage - this is the most important page
- Use dummy data initially (JSON file of artists)
- Build components incrementally, test mobile at each step
- Prioritize accessibility from the start, not as an afterthought
- Keep animations subtle - this is a gallery, not a tech demo
- Reference research doc for specific patterns (Artadia homepage, SPACE navigation, Burnaway accessibility)

---

**Remember**: The goal is not to build the flashiest site, but the most effective platform for connecting underrepresented artists with opportunities and audiences. Every design decision should serve that mission.
