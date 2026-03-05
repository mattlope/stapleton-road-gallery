# Stapleton Road Gallery - Development Checklist

## Phase 1: Project Setup ✓

### Initial Setup
- [ ] Create Next.js 14 project with TypeScript
  ```bash
  npx create-next-app@latest stapletonroad-gallery --typescript --tailwind --app --src-dir
  ```
- [ ] Initialize Git repository
- [ ] Create `.env.local` with environment variables
- [ ] Install core dependencies
  ```bash
  npm install gsap framer-motion @radix-ui/react-dialog @radix-ui/react-select
  npm install react-hook-form zod @hookform/resolvers
  npm install stripe @stripe/stripe-js
  npm install airtable
  npm install resend
  ```
- [ ] Configure Tailwind with custom colors and fonts
- [ ] Set up project folder structure
- [ ] Create `tsconfig.json` with strict settings
- [ ] Add ESLint and Prettier configs

### Git & GitHub
- [ ] Create GitHub repository
- [ ] Push initial commit
- [ ] Set up branch protection (main branch)
- [ ] Add `.gitignore` for sensitive files

---

## Phase 2: Core Components 🎨

### Layout Components
- [ ] Create `src/components/Navigation.tsx`
  - [ ] Desktop navigation with logo
  - [ ] Mobile hamburger menu
  - [ ] Full-screen overlay for mobile
  - [ ] "Donate" button in navigation
  - [ ] Active link highlighting
- [ ] Create `src/components/Footer.tsx`
  - [ ] Navigation links
  - [ ] Social media icons
  - [ ] 501(c)(3) messaging
  - [ ] Land acknowledgment (if applicable)
  - [ ] Newsletter signup
- [ ] Create `src/app/layout.tsx` root layout
  - [ ] Import fonts (Google Fonts or local)
  - [ ] Add Navigation and Footer
  - [ ] Set up global styles
  - [ ] Add metadata for SEO

### UI Components
- [ ] Create `src/components/ui/Button.tsx`
  - [ ] Primary variant (accent color)
  - [ ] Secondary variant (outlined)
  - [ ] Disabled state
  - [ ] Loading state
- [ ] Create `src/components/ui/Card.tsx`
  - [ ] Basic card component
  - [ ] Hover effects
- [ ] Create `src/components/ui/Input.tsx`
  - [ ] Text input
  - [ ] Textarea
  - [ ] Focus states
  - [ ] Error states

### Accessibility Components
- [ ] Create `src/components/ReduceMotionToggle.tsx`
  - [ ] Toggle button in header
  - [ ] Persist preference in localStorage
  - [ ] Apply CSS class to body element
  - [ ] Test with all animations
- [ ] Create `src/components/SkipToContent.tsx`
  - [ ] "Skip to main content" link
  - [ ] Visually hidden until focused

---

## Phase 3: Homepage Development 🏠

### Hero Section
- [ ] Create `src/components/HeroSection.tsx`
  - [ ] Large heading: "STAPLETON ROAD GALLERY"
  - [ ] Subtitle: "Supporting Underrepresented Artists"
  - [ ] Two CTA buttons (Explore Artists, About)
  - [ ] Responsive text sizes
  - [ ] Mobile-optimized layout

### Artist Gallery
- [ ] Create `src/components/ArtistCard.tsx`
  - [ ] Square image with Next/Image
  - [ ] Artist name (bold)
  - [ ] Medium/discipline
  - [ ] Hover animation (scale 1.02)
  - [ ] Link to artist page
  - [ ] Loading skeleton state
- [ ] Create `src/components/ArtistGallery.tsx`
  - [ ] Responsive grid (1/2/3/4 columns)
  - [ ] Fetch artists from Airtable
  - [ ] Loading state
  - [ ] Error state
  - [ ] Empty state
- [ ] Create `src/components/FilterBar.tsx`
  - [ ] Filter by medium (All, Painting, Sculpture, etc.)
  - [ ] Active filter styling
  - [ ] Update URL params on filter change
- [ ] Build `src/app/page.tsx` (Homepage)
  - [ ] Import Hero and ArtistGallery
  - [ ] Add "Load More" button
  - [ ] Implement pagination
  - [ ] SEO metadata

---

## Phase 4: Artist Pages 👨‍🎨

### Individual Artist Page
- [ ] Create `src/app/artists/[slug]/page.tsx`
  - [ ] Fetch artist data by slug
  - [ ] Generate static params for all artists
  - [ ] Hero image (full-width artwork)
  - [ ] Artist name and info
  - [ ] Artist statement
  - [ ] Portfolio gallery (2-3 column grid)
  - [ ] External links (website, Instagram)
  - [ ] "Back to Artists" navigation
  - [ ] SEO metadata with OG image

### Artist Archive Page
- [ ] Create `src/app/artists/page.tsx`
  - [ ] All artists grid
  - [ ] Filter by medium
  - [ ] Search by name
  - [ ] Alphabetical sorting option
  - [ ] SEO metadata

---

## Phase 5: Support Page 💰

### Donation Form
- [ ] Create `src/components/DonationForm.tsx`
  - [ ] Amount selection buttons ($25, $50, $100, $250, Custom)
  - [ ] One-time vs Monthly toggle
  - [ ] Stripe payment element
  - [ ] Form validation (Zod schema)
  - [ ] Loading state during payment
  - [ ] Error handling
- [ ] Create `src/app/support/page.tsx`
  - [ ] Impact metrics section
  - [ ] DonationForm component
  - [ ] 501(c)(3) tax messaging
  - [ ] Thank you message after donation
  - [ ] SEO metadata
- [ ] Set up Stripe
  - [ ] Create Stripe account
  - [ ] Get API keys (test and production)
  - [ ] Set up webhook endpoint
  - [ ] Test payment flow
- [ ] Create `src/app/api/donate/route.ts`
  - [ ] Server-side Stripe payment intent creation
  - [ ] Webhook handling
  - [ ] Send confirmation emails

---

## Phase 6: Artist Submission 📝

### Submission Form
- [ ] Create `src/components/SubmissionForm.tsx`
  - [ ] Personal info fields (name, email, phone, location)
  - [ ] Artistic practice fields (medium, statement, links)
  - [ ] Portfolio upload (drag & drop, 3-5 images)
  - [ ] Image preview before upload
  - [ ] Form validation (Zod)
  - [ ] Submit to Airtable
  - [ ] Success message
  - [ ] Error handling
- [ ] Create `src/app/submit/page.tsx`
  - [ ] Submission guidelines text
  - [ ] SubmissionForm component
  - [ ] FAQ section
  - [ ] SEO metadata
- [ ] Create `src/app/api/submit/route.ts`
  - [ ] Server-side form handling
  - [ ] Upload images to storage (Vercel Blob or S3)
  - [ ] Create Airtable record
  - [ ] Send confirmation email to artist
  - [ ] Send notification email to staff

---

## Phase 7: Additional Pages 📄

### About Page
- [ ] Create `src/app/about/page.tsx`
  - [ ] Mission statement (large, bold)
  - [ ] Organization story
  - [ ] Team section (grid of team members)
  - [ ] Impact metrics
  - [ ] Visit us section (address, hours, map)
  - [ ] SEO metadata

### Exhibitions Page
- [ ] Create `src/app/exhibitions/page.tsx`
  - [ ] Current exhibition (if any)
  - [ ] Upcoming exhibitions
  - [ ] Past exhibitions archive
  - [ ] Filter/sort options
- [ ] Create `src/app/exhibitions/[slug]/page.tsx`
  - [ ] Exhibition title and dates
  - [ ] Featured artists
  - [ ] Exhibition images
  - [ ] Description
  - [ ] Related events

### Events Page
- [ ] Create `src/app/events/page.tsx`
  - [ ] Upcoming events list
  - [ ] Event cards (title, date, time, location)
  - [ ] Calendar view (optional)
  - [ ] Filter by event type
  - [ ] Past events archive

### Contact Page
- [ ] Create `src/app/contact/page.tsx`
  - [ ] Contact form (name, email, subject, message)
  - [ ] Address and hours
  - [ ] Map embed (Google Maps)
  - [ ] Social media links
  - [ ] Email addresses (general, press, booking)
- [ ] Create `src/app/api/contact/route.ts`
  - [ ] Send email via Resend
  - [ ] Form validation
  - [ ] Auto-response to sender

---

## Phase 8: Integrations 🔌

### Airtable Setup
- [ ] Create Airtable base
- [ ] Create "Artists" table with fields:
  - Name, Slug, Medium, Bio, Portfolio Images, Website, Instagram, Featured
- [ ] Create "Exhibitions" table
- [ ] Create "Events" table
- [ ] Create "Submissions" table
- [ ] Get API key and Base ID
- [ ] Create `src/lib/airtable.ts` helper functions
- [ ] Test CRUD operations

### Email Setup (Resend)
- [ ] Create Resend account
- [ ] Verify domain
- [ ] Get API key
- [ ] Create `src/lib/email.ts` helper functions
- [ ] Create email templates (React Email)
  - [ ] Donation confirmation
  - [ ] Submission confirmation
  - [ ] Contact form auto-response
- [ ] Test sending emails

### Analytics
- [ ] Add Plausible Analytics script
- [ ] Or set up self-hosted analytics
- [ ] Add event tracking for:
  - [ ] Donations
  - [ ] Form submissions
  - [ ] Artist page views
  - [ ] Download press kit

---

## Phase 9: Animations & Interactions ✨

### GSAP Animations
- [ ] Install and configure GSAP
  ```bash
  npm install gsap
  ```
- [ ] Create `src/lib/gsap-config.ts`
- [ ] Add scroll-triggered fade-ins for sections
- [ ] Add page transition animations (Framer Motion)
- [ ] Test with reduce-motion toggle
- [ ] Optimize performance (avoid layout thrashing)

### Interactive Features
- [ ] Image lightbox for portfolio galleries
- [ ] Smooth scrolling (optional)
- [ ] Form field auto-save (localStorage)
- [ ] Loading states for all async operations
- [ ] Success/error toast notifications

---

## Phase 10: SEO & Meta 🔍

### SEO Optimization
- [ ] Create `src/app/metadata.ts` with defaults
- [ ] Add Open Graph images for all pages
- [ ] Create `robots.txt`
- [ ] Create `sitemap.xml` (dynamic)
- [ ] Add JSON-LD structured data for:
  - [ ] Organization schema
  - [ ] Events schema
  - [ ] Person schema (artists)
- [ ] Optimize image alt text
- [ ] Add canonical URLs
- [ ] Verify proper heading hierarchy

### Meta Tags Checklist
- [ ] Title (55-60 characters)
- [ ] Description (150-160 characters)
- [ ] OG image (1200x630px)
- [ ] OG title, description, type
- [ ] Twitter card meta tags
- [ ] Favicon (multiple sizes)
- [ ] Apple touch icon

---

## Phase 11: Performance Optimization ⚡

### Image Optimization
- [ ] Use Next/Image for all images
- [ ] Generate WebP versions
- [ ] Add blur placeholders
- [ ] Lazy load below-fold images
- [ ] Optimize upload sizes (compress before upload)
- [ ] Use responsive `srcset`

### Code Optimization
- [ ] Code splitting (dynamic imports)
- [ ] Bundle analysis (`@next/bundle-analyzer`)
- [ ] Remove unused dependencies
- [ ] Minify CSS and JS
- [ ] Enable compression (gzip/brotli)

### Performance Targets
- [ ] Lighthouse Performance: 90+
- [ ] Lighthouse Accessibility: 100
- [ ] Lighthouse Best Practices: 100
- [ ] Lighthouse SEO: 100
- [ ] First Contentful Paint: <1.5s
- [ ] Largest Contentful Paint: <2.5s
- [ ] Time to Interactive: <3.5s

---

## Phase 12: Accessibility Audit ♿

### Manual Testing
- [ ] Test keyboard navigation (tab through all elements)
- [ ] Test screen reader (NVDA or VoiceOver)
- [ ] Test color contrast (WebAIM tool)
- [ ] Test reduce-motion toggle
- [ ] Test with 200% browser zoom
- [ ] Test form error states and announcements

### Automated Testing
- [ ] Run axe DevTools
- [ ] Run Lighthouse accessibility audit
- [ ] Fix all issues found
- [ ] Document remaining considerations

### WCAG AA Checklist
- [ ] All images have alt text
- [ ] Color contrast 4.5:1 minimum (text)
- [ ] Color contrast 3:1 minimum (UI components)
- [ ] Form labels properly associated
- [ ] Focus states visible
- [ ] Heading hierarchy logical
- [ ] ARIA landmarks used correctly
- [ ] Skip to content link present

---

## Phase 13: Content Population 📸

### Gather Content
- [ ] Collect 12-20 artist profiles
- [ ] Gather high-quality artwork images (800x800px minimum)
- [ ] Write artist bios (100-200 words each)
- [ ] Collect external links (websites, Instagram)
- [ ] Write organization mission statement
- [ ] Write about page content
- [ ] Gather team photos and bios
- [ ] Create exhibition descriptions
- [ ] Add event listings

### Add to Airtable
- [ ] Import artists to Airtable
- [ ] Upload and link images
- [ ] Add exhibitions
- [ ] Add events
- [ ] Test data fetching on site

---

## Phase 14: Testing 🧪

### Functionality Testing
- [ ] Test all forms (success and error states)
- [ ] Test donation flow (Stripe test mode)
- [ ] Test artist submission
- [ ] Test navigation on all devices
- [ ] Test search and filters
- [ ] Test pagination
- [ ] Test external links

### Cross-Browser Testing
- [ ] Chrome (desktop and mobile)
- [ ] Safari (desktop and mobile)
- [ ] Firefox
- [ ] Edge
- [ ] Verify animations work in all browsers

### Device Testing
- [ ] iPhone (Safari)
- [ ] Android phone (Chrome)
- [ ] iPad
- [ ] Desktop (1920x1080)
- [ ] Laptop (1366x768)
- [ ] Test landscape and portrait orientations

### Edge Cases
- [ ] Very long artist names
- [ ] Artists with no portfolio images
- [ ] Empty states (no exhibitions, no events)
- [ ] Slow network (throttle to 3G)
- [ ] Large images (test performance)

---

## Phase 15: Pre-Launch 🚀

### Security Review
- [ ] Environment variables secured (not in code)
- [ ] API keys not exposed to client
- [ ] HTTPS enforced
- [ ] Rate limiting on API routes
- [ ] Input sanitization on all forms
- [ ] CORS configured properly

### Final Checklist
- [ ] All Lorem ipsum text replaced
- [ ] All placeholder images replaced
- [ ] Remove console.logs
- [ ] Update README with project info
- [ ] Create deployment documentation
- [ ] Test Stripe in production mode
- [ ] Verify all emails send correctly
- [ ] Check Google Analytics/Plausible working
- [ ] Verify domain configured correctly
- [ ] SSL certificate active

### Content Review
- [ ] Proofread all copy
- [ ] Check for broken links
- [ ] Verify all CTAs work
- [ ] Test donation flow end-to-end
- [ ] Verify submission form delivers to correct email

---

## Phase 16: Deployment 🌐

### Vercel Setup
- [ ] Create Vercel account
- [ ] Connect GitHub repository
- [ ] Configure environment variables in Vercel
- [ ] Set up custom domain (stapletonroadgallery.org)
- [ ] Configure DNS records
- [ ] Enable automatic deployments
- [ ] Set up preview deployments

### Post-Deployment
- [ ] Test production site thoroughly
- [ ] Verify analytics tracking
- [ ] Test forms in production
- [ ] Verify Stripe production mode working
- [ ] Check SSL certificate
- [ ] Submit sitemap to Google Search Console
- [ ] Monitor Vercel analytics for errors

---

## Phase 17: Post-Launch 📊

### Monitoring
- [ ] Set up error tracking (Sentry or similar)
- [ ] Monitor analytics weekly
- [ ] Check Lighthouse scores monthly
- [ ] Monitor donation conversion rate
- [ ] Track submission form completion rate

### Maintenance
- [ ] Update dependencies monthly
- [ ] Review and respond to form submissions
- [ ] Add new artists as needed
- [ ] Update exhibitions and events
- [ ] Respond to contact form inquiries
- [ ] Backup Airtable data regularly

### Future Enhancements
- [ ] Add blog/news section
- [ ] Create artist newsletter
- [ ] Add virtual exhibition feature
- [ ] Build artist resource library
- [ ] Add multilingual support
- [ ] Create community forum

---

## Emergency Contacts & Documentation

### Important Links
- GitHub Repo: [URL]
- Vercel Dashboard: [URL]
- Airtable Base: [URL]
- Stripe Dashboard: [URL]
- Domain Registrar: [URL]

### Credentials Location
Document where credentials are stored (use password manager):
- [ ] Airtable API key
- [ ] Stripe keys (test and production)
- [ ] Resend API key
- [ ] Vercel account access
- [ ] Domain registrar login

### Support Resources
- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- GSAP: https://greensock.com/docs/
- Stripe: https://stripe.com/docs
- Airtable API: https://airtable.com/developers/web/api/introduction

---

## Success Criteria ✅

### Site is ready to launch when:
- [ ] All artists display correctly with images
- [ ] Donation form processes test payments successfully
- [ ] Artist submission form delivers to correct destination
- [ ] Site loads in <3 seconds on 3G
- [ ] All Lighthouse scores above 90
- [ ] No accessibility violations
- [ ] Mobile experience is flawless
- [ ] All forms work without errors
- [ ] Analytics tracking confirmed working
- [ ] Client/stakeholders approve design and content

---

**Remember**: Check off each item as you complete it. If you get stuck, refer to the research doc, claude.md, or design.md files for guidance.
