# ORENTY (orenty.in) — V2 Website

> **We build software for ambitious businesses — and products of our own.**  
> Top-tier agency site and platform for Orenty, featuring client engineering solutions, proprietary software products, and the Startup Lab equity incubation platform.

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- **Node.js**: `v20+` (tested and verified on Node `v24.20.0`)
- **Package Manager**: `npm` (v10+)

### 2. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 3. Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
*(Supabase credentials are optional for local development. If not configured, form submissions safely log server-side and return successful mock confirmations).*

### 4. Run Development Server
```bash
npm run dev
```
Visit `http://localhost:3000` to view the application.

### 5. Production Build & Verification
```bash
npm run build
npm start
```
Runs a production build with strict TypeScript. All pages are pre-rendered. ESLint is not installed in this project, so linting is not part of the build.

---

## 🗺️ Site Architecture & Routes

| Route | Purpose | Audience | Primary CTA |
|---|---|---|---|
| `/` | Agency overview, client services preview, products, Startup Lab teaser | Everyone | Start a project |
| `/services` (`/software` redirects here) | Detailed breakdown of client software engineering, AI, web, and growth services | Clients | Start a project |
| `/products` | Proprietary software suite index (SyncedIn, Fanbase, Job Pilot, Pujari.ai, G1 Mart) | Users, Partners | Join waitlist / Early access |
| `/products/[slug]` | Deep-dive product pages with features, audience fit, and waitlist email capture | Users, Partners | Join waitlist |
| `/lab` | **Startup Lab**: Live open challenges, 4-step co-builder model, ownership terms | Builders | Explore challenges |
| `/lab/[slug]` (`/careers/[slug]` redirects here) | Dedicated challenge brief: problem, submission criteria, submit form | Builders | Submit solution |
| `/apply` | Dedicated intake form for builders, challenge submissions, and custom venture ideas | Builders | Submit application |
| `/work` | Case studies and delivered client solutions | Clients | Start a project |
| `/careers` | How to work with Orenty; currently no open roles | Builders | See open challenges |
| `/about` | Company mission, values, and founder story | Everyone | Start a project |
| `/contact` | Project inquiry intake form with budget & timeline selection | Clients | Send enquiry |
| `/privacy`, `/terms` | Privacy policy and terms of service | Everyone | — |

*Primary global actions: "Start a project" for clients on software services, and "Apply" for builders and engineers joining the Startup Lab.*

---

## 🛠️ How to Edit Content & Add New Items

**Single Source of Truth**: All website copy, service details, product pitches, case studies, and lab challenges live in [`content/site.ts`](file:///content/site.ts).

### Adding a New Product
Open [`content/site.ts`](content/site.ts) and add an item to `siteContent.products`:
```typescript
{
  slug: 'my-new-product',
  name: 'Product Name',
  kind: 'own', // 'own' = our product (gets a waitlist), 'client' = built for a client
  outcome: 'One short sentence on what it does for people.',
  description: 'What it is and which problem it solves.',
  features: [
    { title: 'First feature', detail: 'What it does.' },
    { title: 'Second feature', detail: 'What it does.' },
    { title: 'Third feature', detail: 'What it does.' },
  ],
  audience: { forWho: '...', problemSolved: '...', keyBenefit: '...' },
  accentColor: '#8b5cf6',
  status: 'building', // 'live' | 'client' | 'beta' | 'building' | 'idea'
  category: 'Infrastructure',
  previewImage: '/products/my-new-product.webp', // 16:10 screenshot saved in /public/products
  websiteUrl: 'https://example.com', // the "Visit" button appears only while status is 'live'
}
```
The page `/products/my-new-product` is created at the next build. Add its logo in `components/ProductLogo.tsx`.

### Adding a New Startup Lab Challenge
Open [`content/site.ts`](content/site.ts) and add an item to `challengesList`:
```typescript
{
  id: 'chal-07',
  slug: 'real-time-collaboration-crdt',
  code: 'CH-07',
  title: 'Real-Time State Synchronization',
  problem: 'One or two sentences describing the problem.',
  brief: 'The same text, or a longer brief.',
  track: 'Engineering', // 'Engineering' | 'Design' | 'Growth' | 'AI'
  difficulty: 'Advanced', // 'Core' | 'Advanced' | 'Pioneer'
  reward: 'Project Equity',
  rewardPool: 'Project Equity',
  deadline: 'Rolling Intake',
}
```
It appears on `/lab`, gets its own page at `/lab/<slug>`, and is counted on the home page.

### Showing a Case Study
Client projects live in `siteContent.caseStudies`. Only items with `published: true` are shown on `/work`.

---

## 🎨 Design System & Tokens

Defined in `app/globals.css` and `tailwind.config.ts`:
- **Backgrounds**: `--bg` (near black), `--surface-2`, `--surface-3`
- **Text**: `--text` (white), `--text-2`, `--text-3`. All pass WCAG AA contrast on the background.
- **Lines**: `--border` and `--border-top` hairlines
- **Colour**: the interface is black and white. Colour comes only from product logos, screenshots, and the status dots (`--live` green, `--warm` amber).
- **Typography**: `Sora` for headings, `DM Sans` for body text
- **Shared classes**: `.h1-hero`, `.h2-section`, `.h3-card`, `.sub-paragraph`, `.btn-primary`, `.btn-secondary`, `.btn-tertiary`, `.field`

---

## 🔐 Forms & Database (Supabase)

Forms post to Next.js API Routes:
- `/api/contact` → Client inquiries and product waitlists (supports name, email, phone, need, budget, message, honeypot)
- `/api/apply` → Challenge submissions & builder applications (supports name, email, portfolio, challenge, solution URL, notes, honeypot)

### Security & Spam Defense
1. **Sliding-Window IP Rate Limiting**: Max 5 submissions per minute per IP address.
2. **Hidden Honeypot Field**: Form bots filling the hidden `website` field are silently trapped with a fake 200 response and discarded.
3. **Supabase Integration**: When `SUPABASE_URL` and `SUPABASE_ANON_KEY` are configured, entries are saved to `contacts` and `applications` tables. If omitted, entries log server-side for zero-friction local development.

---

## 🚢 Deploying to Vercel (`orenty.in`)

1. Push your branch to GitHub (`git push origin <branch>`).
2. Import the repository in [Vercel](https://vercel.com).
3. Framework Preset: **Next.js**.
4. Configure Environment Variables from `.env.example`:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
5. In **Domains**, add `orenty.in` and configure DNS:
   - `A` record pointing to Vercel IP: `76.76.21.21`
   - `CNAME` for `www.orenty.in` pointing to `cname.vercel-dns.com`

---

## 📊 Measured Benchmarks vs. Target

Production build, 31 December 2026. The phone figures are the middle of three runs in Chrome with a 4× slower processor and slow 4G (1.6 Mbit/s).

| Benchmark | Target | Measured |
| :--- | :--- | :--- |
| Largest picture or text shown (LCP), phone | `< 2.5 s` | 0.8 to 1.0 s on `/`, `/services`, `/products`, `/products/syncedin`, `/lab` and `/contact` |
| Layout shift (CLS), phone | `< 0.1` | 0 on the same pages |
| Blocking time (TBT), phone | `< 200 ms` | 25 to 167 ms. Single runs varied from 0 to 280 ms |
| First-load JavaScript per route | `< 200 KB` gzipped | 170 KB on `/`, 103 to 124 KB elsewhere |
| 3D files, loaded after the page and only on computers | `< 600 KB` gzipped | about 240 KB |
| Hero scene | `< 100` draw calls, `< 200,000` triangles | 1 draw call, 10,788 triangles |
| Hero frame rate, computer | `>= 55 fps` | 60 fps |
| Hero on phones and tablets | Static fallback | Still picture (`hero-mark.webp`, 11 KB), no 3D code |
| Reduced motion | Respected | Still picture, no intro, no pinned scrolling |
| Off screen or hidden tab | 3D paused | 0 draw calls |
| Lighthouse scores | Performance `>= 85`, others `>= 95` | Not measured yet |
| Build | No errors | No errors, 36 static pages |

---

## 📋 Checklist for the Founders

Everything except the first two items is edited in [`content/site.ts`](content/site.ts).

1. **Domain**: `orenty.in` should have only Vercel's `A` record. Extra `A` records from a parking or forwarding service make the address fail for some visitors.
2. **Supabase**: set both environment variables in Vercel, then send a test message through each form and check that it arrives.
3. **Startup Lab**: keep the challenge list current, and agree ownership terms with legal counsel before awarding any.
4. **Case studies**: set `published: true` on an entry once the project can be named publicly.
5. **Products**: when one launches, set `status: 'live'`. The badge and the "Visit" button update on every page.
6. **Founders**: photos should be at least 600 × 600 px. Add each founder's own LinkedIn address.
7. **WhatsApp**: the option stays hidden until `contact.whatsappNumber` is set (country code and digits only, for example `9198xxxxxxxx`).
8. **Social links**: check the addresses in `footer.socials`.
