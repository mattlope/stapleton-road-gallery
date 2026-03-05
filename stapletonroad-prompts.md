# Claude Code Prompts for Stapleton Road Gallery

## Getting Started

### Initial Setup Prompt
```
I'm building stapletonroadgallery.org, a non-profit art gallery website. 

Please create a new Next.js 14 project with:
- TypeScript
- Tailwind CSS
- App Router
- src directory structure

Then install these dependencies:
- gsap
- framer-motion  
- @radix-ui/react-dialog
- @radix-ui/react-select
- react-hook-form
- zod
- @hookform/resolvers

Set up the project structure following this layout:
src/
├── app/
├── components/
│   └── ui/
├── lib/
└── styles/

Reference files: claude.md and design.md for specifications.
```

---

## Phase 1: Navigation Component

### Desktop & Mobile Navigation Prompt
```
Build the Navigation component for stapletonroadgallery.org following these specs from design.md:

Desktop Nav:
- Height: 80px
- Logo on left
- Links: About, Artists, Exhibitions, Events, Support, Contact
- Donate button on right (accent color background)
- White background with subtle bottom border

Mobile Nav:
- Hamburger menu icon (left)
- Logo center
- Full-screen overlay when open
- Black background with backdrop blur
- Left-aligned white text links (32px)
- Slide animation from left

Create:
1. src/components/Navigation.tsx with both desktop and mobile versions
2. Use Framer Motion for mobile overlay animation
3. Make it responsive (switch at 768px breakpoint)
4. Add active link highlighting

Use Tailwind CSS for styling. Export as default component.
```

---

## Phase 2: Homepage Components

### Hero Section Prompt
```
Create the homepage hero section for stapletonroadgallery.org:

Visual specs from design.md:
- Background: off-white (#FAFAFA)
- Height: 60vh mobile, 70vh desktop
- Centered content with max-width 800px
- Large heading: "STAPLETON ROAD GALLERY" (bold, 36px mobile, 60px desktop)
- Subtitle: "Supporting Underrepresented Artists" (18px mobile, 24px desktop)
- Two buttons side-by-side on desktop, stacked on mobile:
  - "Explore Artists" (primary button, accent color)
  - "About Our Mission" (secondary button, outlined)

Create src/components/HeroSection.tsx with:
- Responsive text sizing
- Button component imports (create src/components/ui/Button.tsx first if needed)
- Framer Motion fade-in animation on load
- Links to /artists and /about

Use typography and spacing from design.md.
```

### Artist Card Prompt
```
Build the ArtistCard component following the design specs:

Component should display:
- Square image (1:1 aspect ratio)
- Artist name (20px, bold, below image)
- Medium (14px, gray, below name)
- Hover effect: scale(1.02) with shadow
- Click: Link to /artists/[slug]

Create src/components/ArtistCard.tsx with:
- TypeScript interface for Artist props (name, medium, image, slug)
- Next/Image for optimized images
- Tailwind classes for styling
- Smooth transitions (200ms)
- 8px border radius
- 16px gap between image and text

Export as default component.
```

### Artist Gallery Prompt
```
Create the main artist gallery component that displays a grid of artists:

Requirements from claude.md:
- Responsive grid: 1 column (mobile), 2 (tablet), 3 (desktop), 4 (large desktop)
- Grid gap: 24px (mobile/tablet), 32px (desktop)
- Import and use ArtistCard component
- For now, use dummy data (array of 12 artists)
- Loading state with skeleton cards
- Empty state message

Create src/components/ArtistGallery.tsx with:
- TypeScript interfaces
- Dummy artist data array
- Map over artists to render ArtistCard
- Responsive grid with Tailwind
- Props for loading and empty states

Later we'll connect this to Airtable, but start with static data.
```

---

## Phase 3: Homepage Assembly

### Build Homepage Prompt
```
Assemble the homepage (src/app/page.tsx) for stapletonroadgallery.org:

Structure:
1. HeroSection component
2. ArtistGallery component (immediately below, no intro text)
3. Add "Load More" button below gallery (we'll implement pagination later)

Requirements:
- Import HeroSection and ArtistGallery
- Add SEO metadata:
  - Title: "Stapleton Road Gallery | Supporting Underrepresented Artists"
  - Description: "Non-profit art gallery providing opportunities and resources for underrepresented artists"
- Set up basic page structure with proper spacing (48px mobile, 96px desktop between sections)
- Export metadata and default component

Keep it clean and minimal per design principles.
```

---

## Phase 4: Individual Artist Page

### Artist Page Prompt
```
Build the individual artist page at src/app/artists/[slug]/page.tsx:

Layout from design.md:
1. Full-width hero image (artist's featured work)
2. Artist info section:
   - Name (36px, bold)
   - Medium | Location (16px, gray)
   - Website and Instagram links (if available)
3. Artist statement (max-width 65ch, 18px line height)
4. Portfolio gallery (2 columns mobile, 3 columns desktop)
5. "← Back to Artists" link

For now use dummy data based on slug. Create:
- Dynamic route with [slug] parameter
- TypeScript interface for Artist data
- Image gallery using Next/Image
- Responsive layout
- SEO metadata with OG image

We'll connect to Airtable later, but make the structure ready for dynamic data.
```

---

## Phase 5: Donation Page

### Donation Form Prompt
```
Create the donation form component for the Support page:

Form specs from design.md:
1. Amount selection buttons: $25, $50, $100, $250, Custom
   - 48px height, rounded borders
   - Selected amount gets accent color background
2. One-time vs Monthly toggle
3. Payment form area (we'll add Stripe later)
4. Donate button (56px height, full width, accent color)

Create src/components/DonationForm.tsx with:
- React Hook Form for form handling
- Zod schema for validation
- Selected amount state management
- One-time/monthly toggle state
- Form layout matching design specs
- TypeScript types

Include 501(c)(3) messaging below the form.
Don't implement Stripe yet, just the UI structure.
```

### Support Page Prompt
```
Build the Support page (src/app/support/page.tsx):

Structure:
1. Page heading: "Support Underrepresented Artists"
2. Impact metrics section:
   - "Since 2025, we've supported X artists with $Y in funding"
   - Use large numbers, visually prominent
3. DonationForm component
4. FAQ section (accordion with common questions about donations)

Requirements:
- Max-width container (600px for form, 800px for content)
- Proper spacing between sections
- SEO metadata
- Tax-deductible messaging
- Transparent about how funds are used

Focus on building trust and making it easy to donate.
```

---

## Phase 6: Artist Submission Form

### Submission Form Prompt
```
Build the artist submission form component:

Form fields from claude.md:
1. Personal: Name (required), Email (required), Phone, Location
2. Artistic Practice: 
   - Primary Medium (dropdown)
   - Artist Statement (textarea, 500 words max)
   - Website URL
   - Instagram handle
3. Portfolio: Upload 3-5 images with drag-and-drop
4. Newsletter opt-in checkbox

Create src/components/SubmissionForm.tsx with:
- React Hook Form + Zod validation
- Two-column layout (desktop), single column (mobile)
- Input height 48px
- Textarea min 150px height
- File upload area with dashed border, drag-and-drop support
- Character counter for artist statement
- Submit button (56px height, full width)
- Success message after submission
- Error handling

Form should look professional and welcoming per design principles.
```

---

## Phase 7: Accessibility Features

### Reduce Motion Toggle Prompt
```
Create the reduce motion toggle component - this is critical for accessibility:

Requirements from research (Burnaway example):
- Toggle button in header: "Motion: ON/OFF"
- Saves preference to localStorage
- When OFF:
  - Adds 'reduce-motion' class to <body>
  - All CSS transitions set to 0ms
  - All animations disabled
- When ON:
  - Removes class
  - Normal animations

Create src/components/ReduceMotionToggle.tsx with:
- useState for toggle state
- useEffect to check localStorage on mount
- useEffect to respect prefers-reduced-motion media query
- Toggle button with clear ON/OFF state
- Persist preference across page loads

Add corresponding CSS in globals.css:
```css
.reduce-motion * {
  animation-duration: 0.01ms !important;
  transition-duration: 0.01ms !important;
}
```

This is non-negotiable for accessibility.
```

---

## Phase 8: Airtable Integration

### Airtable Setup Prompt
```
Set up Airtable integration for artist data:

1. Install Airtable:
```bash
npm install airtable
```

2. Create src/lib/airtable.ts with:
- Airtable client configuration
- fetchArtists() function
- fetchArtistBySlug(slug) function
- Type definitions for Artist interface

3. Update src/components/ArtistGallery.tsx to:
- Fetch artists from Airtable using React Server Components
- Remove dummy data
- Add error handling
- Keep loading states

4. Update src/app/artists/[slug]/page.tsx to:
- Fetch individual artist by slug
- Generate static params for all artists
- Add error/not found handling

Environment variables needed:
- AIRTABLE_API_KEY
- AIRTABLE_BASE_ID

Reference claude.md for table structure.
```

---

## Phase 9: Performance Optimization

### Image Optimization Prompt
```
Optimize all images across the site:

Tasks:
1. Ensure all <img> tags are replaced with Next/Image
2. Add blur placeholders to artist images:
   - Generate low-quality placeholders
   - Add to image data
3. Configure next.config.js for image domains:
   - Airtable domains
   - Any CDN domains
4. Add lazy loading to below-fold images
5. Optimize image sizes:
   - Artist cards: 800x800px
   - Portfolio images: 1200px wide
   - Hero images: 1600px wide

Check design.md for specific image specs.
Run Lighthouse audit and aim for 90+ performance score.
```

---

## Phase 10: SEO & Metadata

### SEO Setup Prompt
```
Implement comprehensive SEO across the site:

1. Create src/app/metadata.ts with:
- Default title template
- Default description
- Default OG image
- Site name
- Twitter card type

2. Update all page.tsx files with:
- Unique titles
- Unique descriptions (150-160 characters)
- OG images
- Canonical URLs

3. Create robots.txt:
- Allow all crawlers
- Link to sitemap

4. Create dynamic sitemap.xml at src/app/sitemap.ts:
- Homepage
- All artist pages (fetch from Airtable)
- Static pages (about, support, contact)

5. Add JSON-LD structured data for:
- Organization schema (homepage)
- Person schema (artist pages)

Reference design.md for meta tag specifications.
```

---

## Phase 11: Forms & Email

### Contact Form with Resend Prompt
```
Implement the contact form with email sending:

1. Install Resend:
```bash
npm install resend
```

2. Create src/app/api/contact/route.ts:
- POST endpoint
- Validate form data with Zod
- Send email via Resend API
- Return success/error response

3. Create src/components/ContactForm.tsx:
- Fields: Name, Email, Subject, Message
- React Hook Form + Zod validation
- Submit to /api/contact
- Success message
- Error handling

4. Create src/app/contact/page.tsx:
- Contact form
- Address and hours
- Email addresses for different inquiries
- Map embed (Google Maps iframe)

Environment variable: RESEND_API_KEY

Test thoroughly before production.
```

---

## Phase 12: Testing & Deployment

### Pre-deployment Testing Prompt
```
Run through complete testing checklist:

1. Functionality testing:
- Test all forms (success and error states)
- Test navigation on all pages
- Test search/filter features
- Test all external links
- Verify images load correctly

2. Performance testing:
- Run Lighthouse audit (target 90+ all metrics)
- Test on slow 3G connection
- Check bundle size with analyzer

3. Accessibility testing:
- Run axe DevTools
- Test keyboard navigation
- Test with screen reader (NVDA or VoiceOver)
- Verify reduce motion toggle works
- Check color contrast

4. Cross-browser testing:
- Chrome, Safari, Firefox, Edge
- Mobile Safari and Chrome
- Test on real devices if possible

5. Content review:
- Remove all Lorem ipsum
- Verify all images have alt text
- Check for broken links
- Proofread all copy

Create a testing report document listing any issues found.
```

### Vercel Deployment Prompt
```
Deploy the site to Vercel:

1. Ensure all environment variables are documented
2. Push latest code to main branch on GitHub
3. Go to vercel.com and import the repository
4. Add environment variables in Vercel dashboard:
   - AIRTABLE_API_KEY
   - AIRTABLE_BASE_ID
   - STRIPE_PUBLIC_KEY (if implemented)
   - STRIPE_SECRET_KEY (if implemented)
   - RESEND_API_KEY
5. Configure custom domain: stapletonroadgallery.org
6. Deploy and test production site
7. Set up automatic deployments for main branch

After deployment:
- Test all functionality in production
- Verify forms send emails
- Check analytics tracking
- Monitor for errors in Vercel dashboard

Document deployment process and credentials location.
```

---

## Troubleshooting Prompts

### Debug Build Errors
```
I'm getting [describe error] when running npm run build.

Please help me:
1. Identify the root cause
2. Explain why it's happening
3. Provide the fix
4. Verify the fix doesn't break other functionality

Check these common issues:
- TypeScript errors
- Missing dependencies
- Environment variables not set
- Image optimization issues
- Route conflicts
```

### Performance Issues
```
The site is loading slowly. Please help optimize:

1. Run bundle analyzer to identify large dependencies
2. Check for unnecessary re-renders
3. Verify images are properly optimized
4. Check for blocking resources
5. Identify any layout shift issues

Target metrics from claude.md:
- FCP < 1.5s
- LCP < 2.5s
- TTI < 3.5s
```

### Accessibility Fixes
```
I need to fix accessibility issues:

[Paste axe DevTools or Lighthouse accessibility report]

Please:
1. Explain each issue
2. Provide fixes
3. Test with keyboard navigation
4. Verify ARIA labels are correct
5. Ensure all interactive elements are accessible

Reference WCAG AA requirements from design.md.
```

---

## Advanced Features (Post-Launch)

### Blog/News Section
```
Add a blog/news section to the site:

Requirements:
- src/app/news/page.tsx - Blog listing page
- src/app/news/[slug]/page.tsx - Individual post
- Fetch posts from Airtable "News" table
- Card-based layout
- Filter by category
- Search functionality
- RSS feed at /news/rss.xml

Follow same design principles: clean, minimal, art-focused.
```

### Newsletter Integration
```
Add email newsletter signup:

1. Create reusable Newsletter component
2. Integrate with Mailchimp or ConvertKit
3. Add to footer sitewide
4. Create /newsletter-signup page with full form
5. Double opt-in confirmation email
6. Thank you page after signup

Keep design consistent with rest of site.
```

---

## Pro Tips for Using These Prompts

### Best Practices:
1. **Copy entire prompt** - Don't paraphrase, the details matter
2. **One feature at a time** - Don't combine multiple prompts
3. **Test before moving on** - Verify each component works
4. **Reference docs** - Point Claude Code to claude.md, design.md when needed
5. **Iterate** - If first output isn't perfect, ask for refinements

### Adding Context:
When using these prompts, always mention:
```
Reference: claude.md, design.md, and checklist.md are in the project root.
This is for stapletonroadgallery.org - a non-profit art gallery.
Follow the design principles: radical restraint, artist-centric, mobile-first.
```

### After Each Completed Phase:
```
Please update checklist.md and mark completed items with ✓.
Run `npm run dev` and verify [feature] works as expected.
Commit changes with message: "[Feature name] - [brief description]"
```

---

## Emergency Prompts

### Complete Reset (Use Carefully)
```
I need to restart this component/page from scratch.

Current issues:
[List specific problems]

Please:
1. Show me the cleanest way to rebuild this
2. Follow design.md specifications exactly
3. Use TypeScript with proper types
4. Make it mobile-first
5. Ensure accessibility

Reference files: claude.md, design.md
```

### Code Review Request
```
Please review this code for:
1. TypeScript best practices
2. Performance issues
3. Accessibility concerns
4. Design spec adherence
5. Mobile responsiveness

Code:
[Paste code]

Provide specific, actionable feedback.
```

---

**Remember**: These prompts are optimized for Claude Code. They include specific details from the research, design specs, and development plan. Use them sequentially following the checklist.md phases for best results.
