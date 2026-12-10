# Purvanchal Teleradiology Services — Website

A premium, responsive B2B marketing website for **Purvanchal Teleradiology Services Pvt. Ltd.** — a teleradiology partner for hospitals, diagnostic centres, clinics and healthcare institutions.

Built with **React + TypeScript + Vite + Tailwind CSS + Reactstrap**.

## Features

- Single-page marketing site with all key sections:
  AI-assisted Hero, Network Statistics, AI Benefits, Key Highlights, *What is Teleradiology?*, About, Services & Specialties, Why Choose Us, How It Works, Imaging Modalities, 24×7 Coverage, Subspecialty Expertise, Contact + B2B enquiry form.
- Original CSS/SVG radiology-network animation in the hero; no third-party video asset, and motion is disabled for `prefers-reduced-motion`.
- Sticky, scroll-compacting navbar (Reactstrap `Navbar`/`Collapse`) with mobile menu, saved light/dark theme preference, and a dedicated Request a Demo action.
- Partnership enquiry modal (Reactstrap `Modal`) with service pre-selection from service cards.
- Frontend-validated partnership enquiry form (Reactstrap `Form`/`Input`/`FormFeedback`) and a separate validated demo-request modal.
- Demo requests use a typed service adapter. Until a backend is connected, valid submissions receive an explicit unavailable message and direct contact options—never a success confirmation.
- Scroll-reveal animations that respect `prefers-reduced-motion`.
- SEO meta tags, Open Graph / Twitter cards, favicon and JSON-LD structured data.
- Fully responsive (320px → wide desktop), keyboard-accessible, semantic HTML.

## Tech Stack

| Purpose        | Choice                                        |
| -------------- | --------------------------------------------- |
| Framework      | React 18 + TypeScript                         |
| Build tool     | Vite 5                                        |
| Styling        | Tailwind CSS 3 (primary), custom `index.css`  |
| Components     | Reactstrap 9 (Navbar, Collapse, Modal, Forms) |
| Icons          | Bootstrap Icons                               |
| Routing        | React Router 6 (single route, ready for more) |

## Getting Started

Requirements: Node 18+, npm 9+.

```bash
npm install
npm run dev        # start dev server (prints local URL)
npm run build      # typecheck + production build to dist/
npm run preview    # preview the production build
npm run typecheck  # TypeScript check only
```

## Project Structure

```text
src/
  components/        Reusable UI: SiteNavbar, Hero, SectionHeading, cards, ContactForm,
                     RequestDemoForm/Modal, EnquiryModal, Footer, Logo, Reveal, Icon
  sections/          Page sections, including NetworkStats and AI benefits
  data/              All business content lives here (single source of truth)
    services.ts       6 specialties
    highlights.ts     10 key highlights
    imaging.ts        MRI / CT / X-Ray modalities
    differentiators.ts  Why Choose Us
    process.ts        How It Works steps
    subspecialties.ts Neurology / Oncology / London, UK opinion
    contact.ts        Phones, email, address, enquiry service options
    navigation.ts     Nav links
    images.ts         Centralised image registry with alt text
    config.ts         Site name, tagline, link anchors
    network.ts        Approved network statistics and AI benefit content
  services/          enquiry.ts — submission abstraction (swap backend here)
  pages/             Home.tsx
  utils/             cn.ts class-name helper
public/images/       Local healthcare imagery
```

## Styling Strategy

Tailwind CSS is the **primary** styling/layout system. Reactstrap components are used for behaviour and structure (mobile menu collapse, modal, form controls) and are styled with Tailwind classes. A small compatibility layer in `src/index.css` provides the necessary structural styles (modal positioning, collapse transition) **without** importing the full Bootstrap stylesheet, so the two systems never fight.

Brand palette (in `tailwind.config.js` under `brand`): blue `#2D73D5` and its tints, dark navy `#121D30`, light background `#F4F7FC`, and restrained green/teal accents in existing brand assets.

## Content Rules

All content is derived from the company's own material (the "Purvanchal Teleradiology" PDF). To keep the site trustworthy and compliant:

- **No** invented doctors, photos, qualifications, statistics, hospitals partnerships, accreditations, or testimonials.
- The network figures are the values explicitly approved by the site owner for display; re-confirm them against current business records before changing or republishing them.
- AI benefit copy describes assistive use cases and keeps clinical decisions with qualified professionals; it does not claim that Purvanchal has deployed a specific AI product.
- The fee table in the source is blank — the site shows **"Professional fees available on request"** and only an enquiry CTA.
- The **99.5% accuracy** claim from the source cover is shown only with the note *"as stated in the company's own material."*
- To change anything (services, phones, addresses, images), edit the corresponding file in `src/data/` — no component changes required.

## Enquiry Form / Backend

`src/services/enquiry.ts` currently simulates a successful submission so the form works end-to-end. To go live, replace the internals of `submitEnquiry(payload)` with a real API/email/CRM request, keeping the same return type:

```ts
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult>
```

The separate demo-request flow is in `src/services/demoRequest.ts`. It currently returns an explicit “not connected” result rather than simulating a successful submission. Replace that adapter with a real backend request before enabling successful demo confirmations.

## Images

Radiology/MRI imagery is stored locally in `public/images/` (royalty-free stock photography). URLs and alt text are centralised in `src/data/images.ts`, so images can be swapped by editing one file.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. The site is served at **https://ptservices.in**; the custom domain is set under **Settings → Pages → Custom domain** and its DNS records are managed at GoDaddy. `public/CNAME` is kept as a record of the domain for non-Actions deployments.