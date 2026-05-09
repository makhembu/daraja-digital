# DARAJA DIGITAL — MARKETPLACE LAUNCH ROADMAP
> Complete step-by-step guide from account creation to live sales

---

## PHASE 1: ACCOUNT SETUP

### 1.1 — Create Lemon Squeezy Account
- [ ] Go to https://lemonsqueezy.com
- [ ] Sign up with your email (Google OAuth recommended)
- [ ] Complete account verification
- [ ] Set up your profile with:
  - Store name: "Daraja Digital"
  - Business address (required for tax)
  - Upload logo/branding
- [ ] Get your API key:
  - Click API → View API Keys
  - Copy the key (starts with `ls_`)
  - Save to password manager

### 1.2 — Create Gumroad Account
- [ ] Go to https://gumroad.com
- [ ] Sign up with your email
- [ ] Set up your profile:
  - Permalinks: `darajadigital`
  - Bio: "Software studio building production-ready tools"
  - Profile picture/logo
- [ ] Enable 2-factor authentication (important for payouts)

### 1.3 — Prepare CodeCanyon Account (Optional)
- [ ] Go to https://codecanyon.net
- [ ] Apply to become an author:
  - Click "Sell" → "Start Selling"
  - Fill in your details
  - Wait for approval (1-3 days typically)
- [ ] OR skip if selling exclusively on Gumroad/Lemon Squeezy

### 1.4 — Create Domain & Hosting
- [ ] Buy domain: `darajadigital.com` (or your choice)
- [ ] Set up Vercel account if not already:
  - Connect GitHub repository
  - Configure project settings
- [ ] Deploy demo site:
  - Create new Vercel project
  - Set `NEXT_PUBLIC_DEMO_MODE=true` in env vars
  - Deploy and note the URL

---

## PHASE 2: CREATE PRODUCTS

### 2.1 — Lemon Squeezy Product Setup
- [ ] Create new store (if separate from default)
- [ ] Add Product: "Daraja Digital Boilerplate"
- [ ] Add variants:
  - **Variant 1:** Regular License — $49
  - **Variant 2:** Extended License — $249
  - **Variant 3:** Agency License — $499
- [ ] Enable "License Keys" on each variant
- [ ] Set activation limit:
  - Regular: 1
  - Extended: 5
  - Agency: Unlimited
- [ ] Upload your ZIP file as the delivery file
- [ ] Add product description (use MARKETPLACE_SUBMISSION.md)
- [ ] Add screenshots (see Phase 4)
- [ ] Get the "Buy now" URL for each variant

### 2.2 — Gumroad Product Setup
- [ ] Click "Products" → "New Product"
- [ ] Product name: "Daraja Digital Boilerplate"
- [ ] Upload ZIP file
- [ ] Set pricing:
  - Regular: $49 (enable "pay what you more" optional)
  - Extended: $249
  - Agency: $499
- [ ] Add product description
- [ ] Add cover image (1280×720px)
- [ ] Add product screenshots
- [ ] Enable discount codes:
  - `LAUNCH25` = 25% off
  - `EARLYBIRD` = 30% off
- [ ] Publish product
- [ ] Copy the product URL for each license tier

### 2.3 — LinkLemon Squeezy to Custom Domain (Optional)
- [ ] Go to your Lemon Squeezy store settings
- [ ] Add custom domain: `store.darajadigital.com`
- [ ] Configure DNS records:
  - CNAME: store → your-store.lemonsqueezy.com
  - Or use NS records provided by Lemon Squeezy
- [ ] Wait for SSL to provision (up to 24 hours)

---

## PHASE 3: SCREENSHOTS & ASSETS

### 3.1 — Capture Required Images
| Image | Size | Description |
|-------|------|-------------|
| `preview-main.png` | 1200×800 | Homepage hero screenshot |
| `preview-dashboard.png` | 1200×800 | Dashboard overview |
| `preview-products.png` | 1200×800 | Products marketplace |
| `preview-mobile.png` | 600×1000 | Mobile responsive view |
| `preview-dark.png` | 1200×800 | Dark mode enabled |
| `cover.png` | 1280×720 | Gumroad/LS cover image |
| `codecanyon-preview.jpg` | 590×300 | CodeCanyon thumbnail |

### 3.2 — Screenshot Capture Instructions
1. **Clean test data:**
   - Use seed data (6 sample apps)
   - Ensure no placeholder content
   
2. **Use proper resolution:**
   - Set browser zoom to 125%
   - Mac: Use Retina display or set scaling to 200%
   - Windows: Use 200% scaling + CleanShot X or ShareX

3. **Capture each page:**
   - Homepage: Full viewport with hero, products section, footer
   - Products: Grid view with filters active
   - Dashboard: Overview with stats cards, recent activity
   - Mobile: 375px viewport width (use DevTools device mode)
   - Dark mode: Toggle on, capture same pages

### 3.3 — Create Cover Images
- **Gumroad/LS cover (1280×720):**
  - Use Canva or Figma
  - Include: Product name, tagline, tech stack icons, mockup
  - Clean minimal design matching your branding
  
- **CodeCanyon thumbnail (590×300):**
  - Similar to cover but landscape
  - Must fit properly on CodeCanson thumbnail display
  - Include product name bold and readable

### 3.4 — Organize Assets
```
assets/
├── screenshots/
│   ├── preview-main.png
│   ├── preview-dashboard.png
│   ├── preview-products.png
│   ├── preview-mobile.png
│   ├── preview-dark.png
│   ├── cover.png
│   └── codecanyon-preview.jpg
└── documentation/
    └── images/
        └── (copy of screenshots for docs)
```

---

## PHASE 4: PRE-SUBMISSION VERIFICATION

### 4.1 — Code Quality Checks
Run these commands locally before zipping:
```bash
# TypeScript check
npm run type-check
# Must return 0 errors

# ESLint check
npm run lint  
# Must return 0 warnings

# Full build
npm run build
# Must complete successfully
```

### 4.2 — License & Legal Verification
```bash
# Check all licenses are safe (MIT/Apache/ISC only)
npx license-checker --summary
# Should show only MIT, Apache 2.0, ISC licenses
```

### 4.3 — Functionality Testing
- [ ] Fresh clone + `npm run setup` works
- [ ] All 6 seed apps appear on /products
- [ ] Inquiry form submits and stores in database
- [ ] Dashboard login works with FOUNDER credentials
- [ ] App CRUD creates, updates, deletes properly
- [ ] Dark mode toggles on all pages
- [ ] Mobile layout works at 375px width

### 4.4 — ZIP Verification
```bash
# Generate the ZIP
npm run build:zip

# Test unzipping
unzip daraja-digital-boilerplate-v1.0.0.zip -d test-extract

# Check NO sensitive files in ZIP
grep -r "NEXTAUTH_SECRET\|FOUNDER_PASSWORD" test-extract/ 2>/dev/null
# Should find nothing (only .env.example with placeholder values)

# Check dev database NOT included
ls test-extract/prisma/dev.db 2>/dev/null && echo "FAIL" || echo "PASS"

# Check node_modules NOT included  
ls test-extract/node_modules 2>/dev/null && echo "FAIL" || echo "PASS"
```

### 4.5 — Test Fresh Installation
```bash
# Go to a clean directory (not your main project)
cd /tmp

# Extract and test
unzip daraja-digital-boilerplate-v1.0.0.zip
cd daraja-digital-boilerplate-v1.0.0
cp .env.example .env.local
npm install
npm run setup
npm run dev

# Verify http://localhost:3000 loads properly
```

---

## PHASE 5: SUBMIT TO PLATFORMS

### 5.1 — Submit to Lemon Squeezy (Recommended First)
- [ ] Product already created in Phase 2
- [ ] Review product page for typos
- [ ] Enable product (make it live)
- [ ] Test purchase flow (use test card: 4242 4242 4242 4242)
- [ ] Verify email with license key is sent
- [ ] Verify license key activation works

### 5.2 — Submit to Gumroad
- [ ] Product already created in Phase 2
- [ ] Review product page
- [ ] Publish product
- [ ] Test purchase flow
- [ ] Document manual license key delivery process (for small volume)

### 5.3 — Submit to CodeCanyon (If Ready)
- [ ] Ensure your author account is approved
- [ ] Create submission:
  - Category: JavaScript → React
  - Item Name: "Daraja Digital — SaaS Studio Boilerplate for Next.js"
  - Description: Use text from MARKETPLACE_SUBMISSION.md
  - Tags: nextjs, saas, boilerplate, dashboard, tailwind, typescript, prisma, software studio, admin panel, crm, marketplace, shadcn, react
- [ ] Upload ZIP (must pass all verification checks)
- [ ] Add Preview URL: https://demo.darajadigital.com
- [ ] Add screenshots (7 required images)
- [ ] Wait for review (5-10 business days)
- [ ] If rejected: Fix issues and resubmit

### 5.4 — Live Demo Site
- [ ] Deploy to Vercel with `NEXT_PUBLIC_DEMO_MODE=true`
- [ ] Verify demo banner appears at top
- [ ] Test demo credentials: `demo@darajadigital.com` / `demo1234`
- [ ] Verify dashboard works in demo mode
- [ ] Verify delete action is blocked with "Not available in demo" message
- [ ] Test all public pages load correctly

---

## PHASE 6: POST-LAUNCH

### 6.1 — Announce Launch
- [ ] **Twitter/X:**
  - Tweet about launch with screenshots
  - Include demo link
  - Use hashtags: #NextJS #SaaS #Boilerplate
- [ ] **LinkedIn:**
  - Post announcement with longer description
  - Explain why you built it
- [ ] **Indie Hackers:**
  - Share in "Showcase" category
  - Mention pricing tiers
- [ ] **Reddit:**
  - Post to r/webdev, r/SideProject
  - Be helpful, not spammy

### 6.2 — Set Up Analytics (Optional)
- [ ] Add Gumroad analytics pixel to your site
- [ ] TrackLemon Squeezy dashboard metrics
- [ ] Monitor:
  - Number of sales per day
  - Traffic sources
  - Conversion rates

### 6.3 — Customer Support Workflow
- [ ] Set up email alias: `founder@darajadigital.com`
- [ ] Create email template for:
  - Purchase confirmation
  - License key delivery (for Gumroad manual)
  - Setup assistance
  - Bug report response
- [ ] Create FAQ document for common questions

### 6.4 — Plan Updates
- [ ] Set up a GitHub repo for version tracking
- [ ] Subscribe to security advisories for dependencies:
  - Next.js security page
  - Prisma security advisories
- [ ] Schedule quarterly updates

---

## PHASE 7: CHECKLIST SUMMARY

### Pre-Launch
- [ ] Lemon Squeezy account + products created
- [ ] Gumroad account + products created
- [ ] CodeCanyon account (optional)
- [ ] All screenshots captured (7 images)
- [ ] Cover images created
- [ ] ZIP builds without errors
- [ ] Fresh install tested
- [ ] Demo site deployed and working

### Launch Day
- [ ] Products published on Lemon Squeezy
- [ ] Products published on Gumroad
- [ ] CodeCanyon submitted (if ready)
- [ ] Social media announcements sent
- [ ] Demo site URL shareable

### Post-Launch
- [ ] Monitor sales dashboard daily
- [ ] Respond to customer inquiries within 48 hours
- [ ] Test license activation with real key
- [ ] Gather feedback for updates

---

## IMPORTANT LINKS

| Resource | URL |
|----------|-----|
| Lemon Squeezy | https://lemonsqueezy.com |
| Gumroad | https://gumroad.com |
| CodeCanyon | https://codecanyon.net |
| Vercel | https://vercel.com |
| Resend (email) | https://resend.com |
| Supabase (DB) | https://supabase.com |

---

## SUPPORT CONTACTS

- **Sales Issues:** Use platform dashboard
- **Technical Support:** founder@darajadigital.com
- **License Inquiries:** founder@darajadigital.com

---

## NOTES

- Start with Lemon Squeezy + Gumroad (no approval needed)
- CodeCanyon requires 5-10 day review - submit early
- Keepprices consistent across platforms
- Always respond to buyer emails within 48 hours
- Collect reviews aggressively - they're critical for sales
- Consider launching at $29-39 for first 2 weeks (early adopter discount)

---

**Good luck with your launch!** 🚀