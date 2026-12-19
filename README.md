# Purvanchal Teleradiology Services — Website

A premium, responsive B2B marketing website for **Purvanchal Teleradiology Services Pvt. Ltd.** — a teleradiology partner for hospitals, diagnostic centres, clinics and healthcare institutions.

Built with **React + TypeScript + Vite + Tailwind CSS + Reactstrap**.

## Features

- Single-page marketing site with all key sections:
  AI-assisted Hero, Network Statistics, AI Benefits, Key Highlights, *What is Teleradiology?*, About, Services & Specialties, Why Choose Us, How It Works, Imaging Modalities, 24×7 Coverage, Subspecialty Expertise, Contact + B2B enquiry form.
- Original CSS/SVG radiology-network animation in the hero; no third-party video asset, and motion is disabled for `prefers-reduced-motion`.
- Sticky, scroll-compacting navbar (Reactstrap `Navbar`/`Collapse`) with mobile menu, saved light/dark theme preference, and a dedicated Request a Demo action.
- Partnership enquiry modal (Reactstrap `Modal`) with service pre-selection from service cards.
- Shared, frontend-validated partnership and demo-request forms, including required contact details and consistent phone/email rules.
- Real form delivery through Web3Forms to `admin@ptservices.in`, with reference IDs, direct reply-to addresses, and clear failure handling.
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
  services/          enquiry.ts, demoRequest.ts, web3forms.ts (shared sender)
  pages/             Home.tsx
  utils/             cn.ts class-name helper, validation.ts (shared form validators)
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

## Forms & Email Delivery (Web3Forms)

Both forms send through a shared browser-side Web3Forms sender: browser → Web3Forms API → email to `admin@ptservices.in`. The access key is public by design and is inlined at build time from `VITE_WEB3FORMS_ACCESS_KEY`.

One-time setup:

1. Create a Web3Forms access key using `admin@ptservices.in` and verify the email sent to that inbox.
2. Add a GitHub Actions repository secret named `VITE_WEB3FORMS_ACCESS_KEY` under **Settings → Secrets and variables → Actions**.
3. For local development, create `.env.local` (gitignored) with `VITE_WEB3FORMS_ACCESS_KEY=<key>`.
4. Deploy and test both forms, then check the spam folder and mark Web3Forms notifications as “Not spam” if needed.

Changing the recipient requires creating an access key for that inbox in Web3Forms; the recipient is not configured in application code. The Web3Forms free tier allows 250 submissions per month at the time of writing. Once the limit is reached, submissions stop until the next month and the forms show a direct-contact fallback.

Contact enquiries require name, organisation, phone, email, and service. Demo requests require name, email, phone, organisation, and designation. The forms share one phone and email validation module. Each submission receives a client-generated reference ID shown on screen and included in the email.

The default setup does not send an auto-reply to the submitter or send from the company domain. Honeypot filtering is enabled; hCaptcha can be added later in the Web3Forms dashboard if spam appears.

## Images

Radiology/MRI imagery is stored locally in `public/images/` (royalty-free stock photography). URLs and alt text are centralised in `src/data/images.ts`, so images can be swapped by editing one file.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. The site is served at **https://ptservices.in**; the custom domain is set under **Settings → Pages → Custom domain** and its DNS records are managed at GoDaddy. `public/CNAME` is kept as a record of the domain for non-Actions deployments.