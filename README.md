# ASI Student Chapter — Official Website

A multi-page, responsive, accessible web portal for the **ASI Student Chapter**, built with React 18, TypeScript (strict), Vite, Tailwind CSS, React Router, Framer Motion, and Lucide React.

---

## Quick Start

```bash
npm install
npm run dev
```

To type-check and create a production build:

```bash
npm run typecheck
npm run build
```

---

## Project Structure

```text
public/
  favicon.svg               # SVG favicon
  placeholders/             # Placeholder engineering SVG visuals (replace with real photos)
src/
  components/               # Reusable UI components (Navbar, Footer, Hero, Cards, Lightbox, etc.)
  data/                     # All site content (no hard-coded copy in UI components)
    site.ts                 # Chapter identity, quick facts, highlights, about copy, partners
    events.ts               # Upcoming and past events + detailed schedules
    gallery.ts              # Gallery items & categories
    committee.ts            # Faculty coordinator, advisor, office bearers & coordinators
    membership.ts           # Membership intro, benefits, 5-step process, fee block, categories
  hooks/                    # useInView, useCountUp, useReducedMotion, useLockBodyScroll, useDocumentTitle
  layouts/                  # MainLayout (Navbar, skip link, main, Footer, scroll-to-top)
  pages/                    # Home, Events, EventDetail, About, Gallery, Committee, JoinNow, NotFound
  services/                 # registration.ts (configurable endpoint / external form adapter)
  styles/                   # tokens.css (brand colors & fonts) + index.css
  types/                    # TypeScript interfaces for all data models
```

---

## Customizing Content & Brand

### 1. Rebrand Colors & Fonts (One-File Change)
Edit `src/styles/tokens.css` to update `--color-brand-primary`, `--color-brand-accent`, surfaces, and font families.

### 2. Edit Chapter Data
All copy lives in `src/data/`:
- **`src/data/site.ts`**: Update `chapterName`, `asiFullForm`, `institutionName`, `city`, `establishedYear`, `officialEmail`, `socialLinks`, `quickFacts`, `highlights`, and `partners` (leave `partners: []` to hide the marquee).
- **`src/data/events.ts`**: Add/edit upcoming and past events. Set `registrationUrl` when an event registration link is live.
- **`src/data/committee.ts`**: Replace placeholder names, designations, departments, bios, and add `photo`, `linkedinUrl`, and `instagramUrl`.
- **`src/data/gallery.ts`**: Replace placeholder image paths with real chapter photos.
- **`src/data/membership.ts`**: Update benefits, categories, and uncomment `feeInfo` if membership fees apply.

### 3. Swap Images & Logo
- Place your official chapter logo in `public/` (e.g., `public/logo.svg` or `public/logo.png`) and set `logoSrc: '/logo.svg'` in `src/data/site.ts`.
- Place real event and gallery photos in `public/images/` and update the `bannerImage` / `src` paths in `src/data/events.ts` and `src/data/gallery.ts`.

### 4. Configure Registration
Copy `.env.example` to `.env`:
- **API endpoint**: Set `VITE_REGISTRATION_ENDPOINT` to a `POST` JSON endpoint.
- **External form**: Or set `VITE_REGISTRATION_FORM_URL` to a Google Form / Typeform URL.
- **Not yet open**: Leave both empty to display a clear *"Registration not yet open"* notice without faking submissions.
