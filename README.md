# Daraja Digital — SaaS Studio Boilerplate

A production-ready Next.js platform for building software studio websites. Product marketplace, admin dashboard, inquiry system — everything you need to launch your own software brand.

**What you get:**
- Marketing website with product showcase
- Admin dashboard with full CRUD
- Inquiry / lead capture system
- Authentication (NextAuth.js)
- Dark mode + mobile-first design
- License key activation (Lemon Squeezy)

---

## Requirements

| Tool | Version |
|---|---|
| Node.js | 18+ |
| npm | 9+ |
| Git | Any |

---

## 5-Step Setup

```bash
# 1. Unzip the download
cd daraja-digital

# 2. Run the setup script
bash scripts/setup.sh

# 3. Open in browser
# http://localhost:3000
```

**Manual setup (if setup.sh doesn't work):**

```bash
npm install
cp .env.example .env.local
npx prisma generate
npx prisma db push
npx prisma db seed
npm run dev
```

---

## Dashboard Login

```
URL:      http://localhost:3000/dashboard
Email:    founder@darajadigital.com
Password: daraja2024
```

---

## What's Inside

| Route | Description |
|---|---|
| `/` | Homepage with hero + featured products |
| `/products` | Product marketplace with search/filter |
| `/products/[slug]` | Individual product pages |
| `/about` | Studio story page |
| `/contact` | Inquiry form |
| `/dashboard` | Admin overview |
| `/dashboard/apps` | Manage products (CRUD) |
| `/dashboard/inquiries` | Manage leads |
| `/dashboard/settings` | Profile + license settings |

---

## Deployment

**Vercel (recommended):**

1. Push to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Set env vars in Vercel dashboard
4. Build command: `prisma generate && next build`

---

## Commands

```bash
npm run dev          # Dev server
npm run build        # Production build
npm run lint         # Lint check
npm run type-check   # TypeScript check
npm run build:zip    # Create release ZIP
```

---

## License

See [LICENSE.md](LICENSE.md) for full license terms. Three tiers available:
- **Regular** — 1 project, non-SaaS
- **Extended** — Unlimited projects, SaaS use
- **Agency** — Unlimited + priority support

---

## Support

Email: **founder@darajadigital.com**
Response time: within 48 hours on business days.

---

Built with ☕ in Nairobi by [Daraja Digital](https://darajadigital.com).
