## Project: UV Candles — Homepage + Full Website

Build a production-quality Next.js website for "UV Candles" — a handcrafted scented soy wax decorative candle brand.

## Tech Stack
- Next.js 14+ (App Router)
- Tailwind CSS
- Framer Motion for animations
- Supabase for backend (setup later)
- Razorpay for payments (setup later)
- Deploy on Netlify

## Brand System (FOLLOW EXACTLY)

### Colors (use as Tailwind config)
Primary:
- blush-pink: #F2C4CE
- rose-petal: #E8A0B4
- deep-rose: #C46B84
- soft-mauve: #D4A0B8

Neutrals:
- cream: #FFF8F3
- warm-beige: #F5E6D8
- soft-peach: #FADCD0
- golden-honey: #E8C890
- charcoal: #3D3535
- warm-gray: #8A7E7E

Accents:
- candy-coral: #F08080
- lavender: #D8C8E8
- mint: #B8D8C8
- butter: #F5E0A0

### Fonts (Google Fonts)
- Headlines: DM Serif Display (weight 400, italic for emphasis)
- Body: Plus Jakarta Sans (weights 300, 400, 500, 600)
- Handwritten accents: Caveat (weights 400, 500, 600)

### Brand Info
- Brand: UV Candles
- Founders: Urvashi & Vani
- Primary Tagline: "Little Joys, Handcrafted"
- Supporting Tagline: "Scent Your Space, Style Your Moments"
- Descriptive: "Handcrafted Scented Soy Wax Candles"
- Voice: Elegant first, playful second. Premium boutique with personal warmth.

### Logo (Create as SVG component)
Create three logo variants as reusable React SVG components:

1. Primary — "Heart Flame": Letters "U" and "V" in DM Serif Display with generous letter-spacing. A small heart shape centered above the letters acting as a candle flame. Below the letters: "LITTLE JOYS, HANDCRAFTED" in Plus Jakarta Sans, weight 500, small caps, letter-spacing 4px. Colors: charcoal text, deep-rose heart with gradient from deep-rose to blush-pink. Small decorative dots on either side.

2. Secondary — "Love Seal": Circular design. Outer circle with thin border in blush-pink. Inner dashed circle. "UV" centered in DM Serif Display. Small heart above UV. "HANDCRAFTED WITH LOVE" curved along top arc. "SOY WAX CANDLES" curved along bottom arc. Small decorative dots at 3 o'clock and 9 o'clock positions. For stickers and labels.

3. Tertiary — "Handwritten": "UV Candles" in Caveat cursive font weight 600. Subtle wavy underline in deep-rose. "SCENT YOUR SPACE, STYLE YOUR MOMENTS" below in Plus Jakarta Sans. Small hearts on either side. For social media.

4. Favicon/Icon: Just the "UV" letters with heart above, minimal, works at 32x32px.

## Products (hardcoded for now, Supabase later)
```js
const products = [
  {
    id: 1,
    name: "Twin Heart Jar",
    description: "Scented soy wax jar candle topped with pink & white hearts. Perfect for gifting & home decor.",
    price: 599,
    category: "jar",
    scent: "French Vanilla",
    weight: "220g",
    burnTime: "30+ hours"
  },
  {
    id: 2,
    name: "Bloom Jar",
    description: "Soy wax jar with a delicate flower design on top. Elegantly scented. A beautiful decorative piece.",
    price: 599,
    category: "jar",
    scent: "Rose Garden",
    weight: "220g",
    burnTime: "30+ hours"
  },
  {
    id: 3,
    name: "Rose Teddy",
    description: "Rose-textured teddy bear holding a heart. Available in blush pink & ivory white. Handcrafted soy wax.",
    price: 549,
    category: "figurine",
    scent: "Lavender",
    weight: "180g",
    burnTime: "Decorative"
  },
  {
    id: 4,
    name: "Bubble Bliss",
    description: "Smooth bubble ball candle. Modern, minimal, statement decor piece. Pure soy wax.",
    price: 499,
    category: "figurine",
    scent: "Ocean Breeze",
    weight: "160g",
    burnTime: "Decorative"
  }
]
```

## Pages to Build

### 1. HOMEPAGE (/)
Sections in order:

**Navigation (fixed, transparent → glass on scroll)**
- Logo (Heart Flame SVG) on left
- Links: Shop, About, Contact (center or right)
- "Shop Now" CTA button (deep-rose, pill shape)
- Mobile: hamburger menu
- Glass morphism effect on scroll

**Hero Section**
- Full viewport height
- Background: soft gradient using cream → peach → blush with floating decorative circles (blush, lavender, butter, mint) at low opacity, animated with subtle float
- Small floating heart shapes at very low opacity scattered around
- Center aligned content:
  - UV Candles logo (small, above heading)
  - "Little Joys, Handcrafted" as main heading in DM Serif Display, large
  - "Scent Your Space, Style Your Moments" as subtitle
  - Two buttons: "Shop Collection" (primary filled) + "Our Story" (outline)
  - Trust badges below: "100% Soy Wax" • "Handcrafted" • "Eco-Friendly" • "Scented"
- Staggered fade-up animations on load

**Scrolling Marquee**
- Thin strip below hero
- Repeating text: "Handcrafted • Soy Wax • Scented • Eco-Friendly • Made with Love • Premium • Elegant • Decorative"
- DM Serif Display, small size, muted color
- Infinite smooth scroll animation

**Featured Products**
- Section label: "OUR COLLECTION"
- Title: "Crafted to Adorn"
- 4-column grid (2 on tablet, 1 on mobile)
- Product cards:
  - Square image area with soft gradient background (use product colors — peach, blush, rose, honey) and large emoji as placeholder (💕🌸🧸🫧)
  - Product name in DM Serif Display
  - Price in deep-rose
  - "Add to Cart" button
  - Hover: card lifts up, subtle shadow
- "View All Products" link below

**Our Story Section**
- Two column layout (text left, visual right)
- Left: Section label "OUR STORY", Title "Handcrafted with Love", description about Urvashi & Vani, link "Read Our Story →"
- Right: Large decorative card with gradient background (blush → peach → lavender), brand story quote in Caveat handwritten font, signed "— Urvashi & Vani"
- Story text: "UV Candles is the creative vision of Urvashi and Vani. Every candle is hand-poured with 100% natural soy wax and shaped into elegant designs that are as beautiful to look at as they are wonderful to experience."

**Why UV Candles (Features)**
- Section label: "WHY UV CANDLES"
- Title: "More Than Just a Candle"
- 4-column grid of feature cards:
  1. 🌿 "Pure Soy Wax" — "100% natural, eco-friendly soy wax. Clean burning, no harmful chemicals."
  2. ✋ "Handcrafted" — "Every piece is hand-poured with care. No two candles are exactly alike."
  3. 🌸 "Beautifully Scented" — "Premium fragrances that fill your space with lasting, elegant scents."
  4. 🎁 "Perfect Gifts" — "Elegant designs in premium packaging. Ready to gift, ready to adore."
- Cards: white background, rounded, icon on top, subtle border, hover lift

**Testimonials**
- Section label: "LOVE NOTES"
- Title: "What Our Customers Say"
- 3 testimonial cards with quote, name, and star rating
- Placeholder testimonials about quality, gifting, fragrance

**Instagram CTA Section**
- Full width, gradient background (blush → peach)
- "Follow Our Journey" heading
- @uvcandles.in handle
- 6-column grid of placeholder squares (representing Instagram photos)
- Link to Instagram

**Newsletter / WhatsApp CTA**
- "Stay in the Glow" heading
- "Get updates on new launches, festive collections, and exclusive offers"
- Email input + Subscribe button OR "Chat on WhatsApp" button
- Simple, clean design

**Footer**
- 4 columns:
  1. Logo + tagline + "Handcrafted Scented Soy Wax Candles"
  2. Quick Links: Shop, About, Contact, FAQ
  3. Policies: Shipping, Returns, Privacy
  4. Connect: Instagram, WhatsApp, Email
- Bottom bar: "© 2026 UV Candles. Made with ♥ by Urvashi & Vani"
- Blush pink background or charcoal dark footer

### 2. SHOP PAGE (/shop)
- Header with "Our Collection" title
- Filter pills: All, Jar Candles, Figurine Candles
- Product grid (same cards as homepage)
- Clean, minimal layout

### 3. PRODUCT DETAIL PAGE (/shop/[slug])
- Large product image area (left)
- Product info (right):
  - Product name (DM Serif Display)
  - Price (deep-rose)
  - Description
  - Scent, Weight, Burn Time details
  - Quantity selector
  - "Add to Cart" button (primary)
  - "Order on WhatsApp" button (secondary/outline with WhatsApp green)
  - Trust badges (soy wax, handcrafted, eco-friendly)
- Related products section below

### 4. ABOUT PAGE (/about)
- Hero with "Our Story" heading
- Full story of Urvashi & Vani
- Values section (handcrafted, soy wax, eco-friendly, scented)
- Process section (how candles are made — 3-4 steps)
- "Every candle is a little joy" closing section

### 5. CONTACT PAGE (/contact)
- "Get in Touch" heading
- WhatsApp CTA (prominent, green button)
- Simple contact form (name, email, message)
- Instagram link
- Business hours / location info

## Design Principles
- Elegant first, playful second
- Generous whitespace — let things breathe
- Small heart motif as recurring decorative element (in separators, bullets, hover states)
- Smooth scroll-triggered animations (fade up as sections come into view)
- Mobile-first responsive design
- Product cards should feel touchable and premium
- Hover states on everything interactive
- Page transitions if possible
- NO generic AI look — this should feel like a boutique brand website
- Background should never be flat white — always cream (#FFF8F3) with subtle gradients and floating shapes for depth
- Buttons always pill-shaped (border-radius: 50px)

## File Structure
/app
/layout.tsx (global layout with nav + footer)
/page.tsx (homepage)
/shop/page.tsx
/shop/[slug]/page.tsx
/about/page.tsx
/contact/page.tsx
/components
/Logo.tsx (all 3 logo variants as SVG)
/Navbar.tsx
/Footer.tsx
/ProductCard.tsx
/SectionHeader.tsx
/WhatsAppButton.tsx (floating WhatsApp button, bottom right)
/lib
/products.ts (product data)
/public
/fonts (if self-hosting)

## Important Notes
- Add a floating WhatsApp button (bottom right corner) on all pages
- Meta tags and SEO setup for each page
- Open Graph tags for social sharing
- Favicon using the UV heart icon
- All images are placeholders for now — use gradient backgrounds with emojis
- Make the site feel ALIVE with micro-animations but keep it elegant, not flashy