# CA Rashmi Kathpal — Personal Brand Website

Production-ready, mobile-first Next.js (App Router, static export) personal-brand website for **CA Rashmi Kathpal** (CA, US CPA, CPA Australia) and **Rashmi Kathpal Commerce Institute** in Krishna Nagar, Jalandhar.

Built in `personal-brand/` so the existing FinCraft marketplace repository at the workspace root remains untouched.

---

## 1. Tech Stack & Architecture

- **Framework**: Next.js 15 App Router + TypeScript (`output: 'export'`, `trailingSlash: true`)
- **Typography**: `Fraunces` (editorial display), `Plus Jakarta Sans` (body/UI), and `Noto Sans Devanagari` (Devanagari fallback), self-hosted via `next/font/google`
- **Brand Palette (`src/styles/tokens.css`)**: Derived directly from Rashmi’s SVG emblem (`public/images/ca-rashmi-logo.svg`):
  - Cobalt/Steel Blue `#125680`–`#2980B5` + Deep Navy `#0B2545`
  - Saffron Gold `#FF9E12` (with WCAG AA darkened text amber `#945600` on light surfaces)
  - Warm Editorial Ivory `#FAF7F0`
  - Accessible Teal `#126B61` / `#1B998B`
  - Charcoal Ink `#1B1A1F`
- **SEO & Structured Data**:
  - Unique `<title>`, `<meta name="description">`, canonical URLs, and Open Graph tags per page
  - JSON-LD schemas for `Person`, `EducationalOrganization`, `LocalBusiness`, `Course`, `FAQPage`, and `Article`
  - Static `sitemap.xml` (`src/app/sitemap.ts`) and `robots.txt` (`src/app/robots.ts`)
- **Conversion & Accessibility**:
  - Sticky mobile bottom bar (`Call`, `WhatsApp`, `Free Demo`)
  - Accessible `<dialog>` modal demo booking + `<dialog>` mobile drawer
  - Course-specific enquiry form, Lead Magnet download gate, Student Waitlist form, and Expert Teacher Application form with `:user-invalid` + JS `aria-invalid` / polite live-region announcements
  - `/thank-you/` confirmation summary with pre-filled WhatsApp message handoff and downloadable printable guides (`public/resources/`)

---

## 2. Where to Edit Content

All business facts, courses, placeholders, and copy live in four typed files under `src/data/`:

| File | What it controls |
| :--- | :--- |
| `src/data/siteConfig.ts` | Phone, WhatsApp, email, Jalandhar address, office hours, announcement bar date/text, social links, form endpoints, compliance notices |
| `src/data/courses.ts` | Course cards, target audience, modes, batch status/dates, fees, faculty, outcomes, ICAI/CBSE syllabi, course FAQs |
| `src/data/socialProof.ts` | Trust strip numbers, credentials timeline, 5-pillar teaching method, verified results slots, testimonials (Text/Video/Google), free guides, YouTube slots, blog articles |
| `src/data/faqs.ts` | General Home Page FAQs |

---

## 3. Placeholders Flagged `[CONFIRM WITH RASHMI]` or `[VERIFY ON ICAI SITE]`

Search the codebase for `CONFIRM` or `VERIFY` before launching:

1. **Qualification Years** (`src/data/socialProof.ts`): Confirm the exact year CA, US CPA, and CPA Australia were earned, and confirm `2013` teaching start year.
2. **Trust Strip Counts** (`src/data/socialProof.ts`): Replace `[CONFIRM COUNT]` (students mentored) and `[CONFIRM VERIFIED PASSES]` with verifiable numbers only.
3. **Contact & Batch Operations** (`src/data/siteConfig.ts`):
   - Confirm active WhatsApp/Call number (`+91 96462 00266` pulled from existing WordPress site)
   - Confirm street/building address in Krishna Nagar, Jalandhar + Google Maps Business Profile pin link
   - Confirm daily counselling/class hours
   - Confirm whether to switch `carashmikathpal@gmail.com` to a domain email (e.g., `hello@carashmikathpal.com`)
   - Confirm YouTube channel URL and Instagram handle
   - Update announcement bar date, batch start dates, mode details, and fee notes in `src/data/courses.ts`
4. **Verified Results & Testimonials** (`src/data/socialProof.ts`):
   - Never publish student marks/ranks without written student/parent consent.
   - Replace `[CONFIRM STUDENT NAME...]` slots with real exam, year, attempt, verified score/exemption, and signed consent.
   - Replace testimonial slots with real Text, Video, and Google Review quotes.
5. **Syllabus Verification**:
   - Cross-check ICAI New Scheme Foundation (4 papers incl. Quantitative Aptitude), Intermediate (6 papers in 2 groups), and Final (6 papers in 2 groups incl. Integrated Business Solutions) at `icai.org` (`[VERIFY ON ICAI SITE]`).
   - Confirm whether CA Final batches are active or advisory/1-to-1 only.
6. **Policies** (`src/app/refund-policy/page.tsx`, `privacy-policy/page.tsx`, `terms/page.tsx`):
   - Confirm exact tuition refund window, batch transfer terms, and legal entity name.

---

## 4. Assets to Supply (Photos, Videos, Logos & Documents)

Place files in `public/images/` or update URLs in `src/data/`:

| Asset Type | Recommended File / Spec | Where Used |
| :--- | :--- | :--- |
| **Portrait Photo (Already Present & Converted)** | `rashmi-kathpal.webp` (480w, 800w, 1005w + JPG fallback) | Home Hero & About Hero |
| **Additional Portrait / Classroom Photos (Supply)** | 2–3 WebP photos (`1200x800`, <150 KB each): teaching at whiteboard, Krishna Nagar classroom, mentoring session | About page & classroom gallery |
| **Intro Video (Supply)** | 90–120s English/Hinglish intro video (YouTube unlisted/public embed or compressed MP4 + poster image) | Home "Meet Rashmi" & About |
| **YouTube Concept Videos (Supply)** | 3–6 YouTube video IDs & custom thumbnails (`1280x720` WebP) | Home "Free Resources" & `/learn/` |
| **Video Testimonials (Supply)** | 2–3 short vertical/landscape student/parent clips (with written consent + course tag) | Home & `/results/` |
| **Brand Logo (Already Bundled)** | `public/images/ca-rashmi-logo.svg` (copied from `carashmikathpal.com`) | Header & Footer |
| **High-Res Logo Variants (Optional Supply)** | Light/white SVG version for dark navy footer without badge container | Footer |
| **Open Graph Cover** | `public/images/og-cover.png` (`1200x630`) | Social sharing previews |
| **Downloadable Lead Magnets (Replace/Expand if desired)** | Printable HTML guides in `public/resources/` or exported PDFs | Lead Magnet & `/thank-you/` |

> **Important Compliance**: Do **not** upload or display ICAI, AICPA, CPA Australia, CPA Canada, CFA Institute, or IMA official logos unless written trademark permission is obtained.

---

## 5. Connecting Forms, GA4 & Google Search Console

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set `NEXT_PUBLIC_SITE_URL=https://carashmikathpal.com`
3. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to your GA4 ID (e.g., `G-ABC123XYZ`) and `NEXT_PUBLIC_GSC_VERIFICATION` to your Google Search Console HTML tag token.
4. Create form endpoints (e.g., Formspree, Web3Forms, Basin, or a serverless webhook) and set:
   - `NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT`
   - `NEXT_PUBLIC_PLATFORM_WAITLIST_ENDPOINT`
   - `NEXT_PUBLIC_TEACHER_APPLY_ENDPOINT`
   - `NEXT_PUBLIC_LEAD_MAGNET_ENDPOINT`

When webhook URLs are unset, forms validate cleanly, store a local preview summary, and show a one-click pre-filled WhatsApp handoff on `/thank-you/`.

---

## 6. Local Development & Deployment

### Local Commands
```bash
npm install
npm run dev      # Start local dev server at http://localhost:3000
npm run build    # Typecheck + build static export into ./out/
```

### Deploying the Static Output (`./out/`)
- **Hostinger / cPanel (replacing existing WordPress site)**:
  1. Run `npm run build`
  2. Back up the existing WordPress site & database
  3. Upload the contents of `out/` into `public_html/` (ensure `.htaccess` preserves `/route/` trailing-slash `index.html` serving)
- **Vercel / Netlify / Cloudflare Pages**:
  - Connect the repo, set root directory to `personal-brand`, build command `npm run build`, publish/output directory `out`

---

## 7. Pre-Launch Checklist

- [ ] Replace every `[CONFIRM WITH RASHMI]` and `[VERIFY ON ICAI SITE]` marker with signed-off details
- [ ] Attach written consent records for all published student results, scores, and testimonials
- [ ] Connect Formspree/Web3Forms/CRM endpoints in `.env` and test every form end-to-end
- [ ] Add live `NEXT_PUBLIC_GA_MEASUREMENT_ID` and verify `book_demo_click`, `whatsapp_click`, `enquiry_form_submit`, `waitlist_submit`, and `lead_magnet_submit` events in GA4 DebugView
- [ ] Submit `https://carashmikathpal.com/sitemap.xml` in Google Search Console
- [ ] Create/claim Google Business Profile for *Rashmi Kathpal Commerce Institute, Krishna Nagar, Jalandhar* and link the exact Google Maps pin
- [ ] Verify 301 redirects from old WordPress URLs (`/11th-class/` -> `/courses/class-11-commerce/`, `/12th-class/` -> `/courses/class-12-commerce/`, `/chartered-accountancy-ca/` -> `/courses/ca-foundation/`, `/all-courses/` -> `/courses/`)
- [ ] Confirm mobile rendering at 375px, Lighthouse Performance/Accessibility/SEO scores, and WCAG focus states
