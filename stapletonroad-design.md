# Stapleton Road Gallery - Design Specifications

## Design Philosophy
**Radical restraint with one bold gesture.** The site should feel like walking into a curated gallery space—clean, spacious, with art as the undisputed focal point.

---

## Visual Identity

### The Bold Gesture
**Choose ONE from these options:**
1. **Vertical stacked logo** (like Skowhegan) - "STAPLETON ROAD GALLERY" stacked vertically
2. **Animated headline text** (like Project Row Houses) - Mission statement with kinetic typography
3. **Signature accent color** - One vibrant color used sparingly but memorably
4. **Distinctive grid** - Asymmetric artist grid that breaks the standard rows

**Recommendation**: Vertical stacked logo + one signature accent color (warm terracotta or deep teal)

### Color Palette

#### Primary Colors
```css
--color-black: #000000;
--color-white: #FFFFFF;
--color-off-white: #FAFAFA;
--color-charcoal: #1A1A1A;
--color-gray: #6B6B6B;
```

#### Accent Color (Choose One)
```css
/* Option 1: Warm & Welcoming */
--color-accent: #D4704C; /* Terracotta */

/* Option 2: Creative & Bold */
--color-accent: #2D8B8B; /* Deep Teal */

/* Option 3: Artistic & Vibrant */
--color-accent: #E85D4F; /* Coral Red */
```

#### Usage Rules
- **Black**: Text, borders, navigation
- **Off-white**: Page backgrounds
- **Charcoal**: Secondary text
- **Gray**: Captions, metadata
- **Accent**: CTAs, hover states, key highlights ONLY
- **Artwork provides all other color**

---

## Typography

### Font Pairing

#### Option 1: Modern Clean
```css
--font-heading: 'Inter', sans-serif;
--font-body: 'Inter', sans-serif;
```

#### Option 2: Editorial Sophistication
```css
--font-heading: 'Archivo', sans-serif;
--font-body: 'Inter', sans-serif;
```

#### Option 3: Gallery Classic
```css
--font-heading: 'Space Grotesk', sans-serif;
--font-body: 'Inter', sans-serif;
```

**Recommendation**: Option 2 (Archivo + Inter)

### Type Scale

```css
/* Mobile First */
--text-xs: 0.75rem;    /* 12px - Captions */
--text-sm: 0.875rem;   /* 14px - Metadata */
--text-base: 1rem;     /* 16px - Body */
--text-lg: 1.125rem;   /* 18px - Large body */
--text-xl: 1.25rem;    /* 20px - Artist names */
--text-2xl: 1.5rem;    /* 24px - Section headings */
--text-3xl: 1.875rem;  /* 30px - Page titles */
--text-4xl: 2.25rem;   /* 36px - Hero */

/* Desktop (md+) */
--text-4xl-desktop: 3rem;     /* 48px */
--text-5xl-desktop: 3.75rem;  /* 60px */
--text-6xl-desktop: 4.5rem;   /* 72px */
```

### Typography Usage

**Navigation**: 
- Font: Heading font, all caps
- Size: 14px (mobile), 16px (desktop)
- Letter spacing: 0.1em
- Weight: 500

**Artist Names**: 
- Font: Heading font
- Size: 20px (mobile), 24px (desktop)
- Weight: 600
- Line height: 1.2

**Body Text**: 
- Font: Body font
- Size: 16px (mobile), 18px (desktop)
- Line height: 1.6
- Max width: 65ch

**Section Headings**: 
- Font: Heading font
- Size: 24px (mobile), 36px (desktop)
- Weight: 700
- Letter spacing: -0.02em

---

## Layout & Spacing

### Container Widths
```css
--container-sm: 640px;   /* Single column content */
--container-md: 768px;   /* Forms */
--container-lg: 1024px;  /* Standard pages */
--container-xl: 1280px;  /* Artist grid */
--container-2xl: 1536px; /* Full width sections */
```

### Spacing Scale
```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-24: 6rem;     /* 96px */
--space-32: 8rem;     /* 128px */
```

### Section Spacing
- **Mobile**: 48px between sections
- **Desktop**: 96px between sections
- **Page margins**: 16px (mobile), 32px (tablet), 64px (desktop)

---

## Component Specifications

### Navigation

#### Desktop Navigation
```
Logo (left) | About | Artists | Exhibitions | Events | Support | Contact | [Donate Button]
```

**Specs:**
- Height: 80px
- Background: White with subtle bottom border (1px, #E5E5E5)
- Logo: 40px height
- Links: 16px, 500 weight, hover = accent color
- Donate button: Accent color background, white text, 44px height

#### Mobile Navigation (Full-Screen Overlay)
```
[Hamburger]  [Logo]
```

**Overlay specs:**
- Background: rgba(0, 0, 0, 0.97) with backdrop blur
- Links: 32px font, left-aligned, white text
- Slide animation from left (300ms ease-out)
- Social icons at bottom
- Close X in top right

### Artist Card

#### Visual Design
```
┌────────────────┐
│                │
│  Artist Image  │  (Square aspect ratio)
│                │
└────────────────┘
Artist Name         (20px, bold)
Medium             (14px, gray)
```

**Specs:**
- Aspect ratio: 1:1 (square)
- Hover: Scale 1.02, smooth transition (200ms)
- Shadow on hover: 0 8px 24px rgba(0,0,0,0.12)
- Border radius: 8px
- Gap between image and text: 16px
- Click: Navigate to artist page

#### Grid Layout
- **Mobile**: 1 column
- **Tablet**: 2 columns, 24px gap
- **Desktop**: 3 columns, 32px gap
- **Large desktop**: 4 columns, 32px gap

### Donation Form

#### Visual Design
```
┌─────────────────────────────────┐
│  Support Underrepresented       │
│  Artists                        │
│                                 │
│  "Since 2025, we've supported   │
│  X artists with $Y in funding"  │
│                                 │
│  [Amount Buttons]               │
│  $25  $50  $100  $250  Custom   │
│                                 │
│  [One-time] [Monthly]           │
│                                 │
│  [Payment Form - Stripe]        │
│                                 │
│  [Donate Now Button]            │
│                                 │
│  501(c)(3) nonprofit            │
│  Tax deductible                 │
└─────────────────────────────────┘
```

**Specs:**
- Max width: 600px, centered
- Background: Off-white card with subtle shadow
- Padding: 48px (mobile), 64px (desktop)
- Amount buttons: 48px height, rounded borders
- Selected amount: Accent color background
- CTA button: Accent color, 56px height, full width

### Artist Submission Form

#### Fields
1. Personal Information
   - Full Name (required)
   - Email (required)
   - Phone
   - Location (City, State)

2. Artistic Practice
   - Primary Medium (dropdown: Painting, Sculpture, Photography, Mixed Media, etc.)
   - Artist Statement (500 words max, textarea)
   - Website URL
   - Instagram Handle

3. Portfolio
   - Upload 3-5 images (drag & drop or browse)
   - Image title and year for each

4. Additional
   - How did you hear about us?
   - Mailing list opt-in

**Visual specs:**
- Two-column layout on desktop
- Single column on mobile
- Input height: 48px
- Textarea: Min 150px height
- Submit button: Accent color, 56px height, full width
- Upload area: Dashed border, 200px height, accent color on hover

---

## Page-Specific Designs

### Homepage

#### Hero Section
```
┌──────────────────────────────────────────┐
│                                          │
│    STAPLETON ROAD GALLERY                │  (Large, bold)
│    Supporting Underrepresented Artists   │  (Subtitle)
│                                          │
│    [Explore Artists] [About Our Mission] │
│                                          │
└──────────────────────────────────────────┘
```

**Specs:**
- Background: Off-white OR subtle gradient
- Height: 60vh (mobile), 70vh (desktop)
- Text: Centered, max-width 800px
- Buttons: Side by side on desktop, stacked on mobile

#### Featured Artists Section
```
Immediately below hero - NO additional text/intro

[Artist Grid - 12 artists initially, "Load More" button]
```

**Filter Bar:**
```
All | Painting | Sculpture | Photography | Mixed Media
```
- Sticky on scroll (desktop only)
- Active filter: Accent color underline

### Individual Artist Page

```
┌─────────────────────────────────────┐
│  [Hero Image - Full Width]          │
│                                     │
└─────────────────────────────────────┘

Artist Name                    (36px, bold)
Medium | Location             (16px, gray)
Website | Instagram           (Links, accent color)

Artist Statement
Lorem ipsum... (Max width: 65ch, 18px line height)

Portfolio
[Image Gallery - 2 columns mobile, 3 desktop]

← Back to Artists
```

### About Page

```
Mission Statement
[Full-width quote or statement, 36-48px text]

Our Story
[Text content, max-width 65ch]

Team
[Grid of team members with photos]

Impact
[Stats: # of artists supported, $ granted, exhibitions hosted]

Visit Us
[Address, hours, map embed]
```

---

## Interactive States

### Buttons

#### Primary Button (CTA)
```css
background: var(--color-accent);
color: white;
padding: 16px 32px;
border-radius: 8px;
font-weight: 600;
transition: all 200ms ease;

hover: transform: translateY(-2px);
       box-shadow: 0 8px 16px rgba(accent, 0.3);
```

#### Secondary Button
```css
background: transparent;
color: var(--color-charcoal);
border: 2px solid var(--color-charcoal);
padding: 14px 30px;
border-radius: 8px;

hover: background: var(--color-charcoal);
       color: white;
```

### Links
```css
color: var(--color-charcoal);
text-decoration: none;
transition: color 200ms ease;

hover: color: var(--color-accent);
```

### Form Inputs
```css
border: 2px solid #E5E5E5;
padding: 12px 16px;
border-radius: 8px;
font-size: 16px;

focus: border-color: var(--color-accent);
       outline: none;
       box-shadow: 0 0 0 3px rgba(accent, 0.1);
```

---

## Animation Guidelines

### Principles
1. **Subtle is better** - This is a gallery, not a tech demo
2. **Respect reduce-motion** - Always check prefers-reduced-motion
3. **Performance first** - Use transform and opacity only
4. **Purposeful** - Every animation should have a reason

### Approved Animations

#### Page Transitions
```javascript
// Framer Motion variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};
// Duration: 300ms
```

#### Artist Card Hover
```css
transition: transform 200ms ease, box-shadow 200ms ease;
hover: transform: scale(1.02);
```

#### Scroll Reveal (GSAP)
```javascript
// Fade up on scroll
gsap.from('.reveal', {
  scrollTrigger: element,
  opacity: 0,
  y: 30,
  duration: 0.6,
  ease: 'power2.out'
});
```

#### Image Loading
```javascript
// Progressive blur-up
<Image 
  placeholder="blur"
  blurDataURL={...}
/>
```

### Prohibited Animations
❌ Auto-playing carousels  
❌ Parallax effects (overused)  
❌ Bounce/elastic easings  
❌ Rotation effects  
❌ Complex path animations  

---

## Accessibility Requirements

### Reduce Motion Toggle
```
Header right side: [Icons] | Motion: ON/OFF
```

When OFF:
- All transitions set to 0ms
- No scroll-triggered animations
- Hover states instant
- Page transitions instant

### Color Contrast
- Text on white: Minimum 4.5:1 (WCAG AA)
- Accent color on white: Test with tool, adjust if needed
- All interactive elements: 3:1 minimum

### Keyboard Navigation
- All interactive elements tabbable
- Focus states visible (2px solid accent color outline)
- Skip to main content link
- Logical tab order

### Screen Readers
- All images have descriptive alt text
- Form labels properly associated
- ARIA landmarks used
- Heading hierarchy logical (h1 → h2 → h3)

---

## Image Specifications

### Artist Images (Homepage)
- Format: WebP with JPEG fallback
- Size: 800x800px (2x for retina)
- Compression: 85% quality
- Alt text: "Artwork by [Artist Name]"

### Artist Portfolio Images
- Format: WebP with JPEG fallback
- Size: 1200px wide (variable height)
- Compression: 90% quality
- Alt text: "[Artwork Title] by [Artist Name], [Year]"

### Exhibition Images
- Format: WebP with JPEG fallback
- Size: 1600px wide
- Compression: 90% quality
- Alt text: Descriptive of exhibition

### Loading Strategy
- Above-fold images: Priority loading
- Below-fold images: Lazy loading with Intersection Observer
- Placeholder: Blur-up from low-quality placeholder

---

## Responsive Breakpoints

```css
/* Mobile first approach */
--breakpoint-sm: 640px;   /* Large phones */
--breakpoint-md: 768px;   /* Tablets */
--breakpoint-lg: 1024px;  /* Small laptops */
--breakpoint-xl: 1280px;  /* Desktops */
--breakpoint-2xl: 1536px; /* Large desktops */
```

### Grid Transformations
- **< 640px**: 1 column
- **640px - 767px**: 2 columns
- **768px - 1023px**: 2-3 columns
- **1024px+**: 3-4 columns

---

## Design Checklist

Before launch, verify:
- [ ] One bold design gesture chosen and executed
- [ ] Artwork is the dominant visual element on homepage
- [ ] Generous whitespace throughout
- [ ] All text readable on mobile (16px minimum)
- [ ] Touch targets 44px minimum
- [ ] Reduce motion toggle functional
- [ ] Color contrast WCAG AA compliant
- [ ] All images have alt text
- [ ] Focus states visible and styled
- [ ] Forms accessible and validated
- [ ] Site loads in <3 seconds on 3G
- [ ] No custom cursors
- [ ] Animations respect prefers-reduced-motion

---

**Remember**: The goal is to get out of the way of the art. Every design decision should either showcase artwork or make the site more usable. If it doesn't do one of those things, cut it.
