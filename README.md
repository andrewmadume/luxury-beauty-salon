# Maison Belle — Luxury Beauty Salon

Responsive React + TypeScript salon website, built with Vite and Lucide icons, deployed to GitHub Pages.

## Run

Requires Node.js 22.12+ (Node 24 recommended).

```sh
npm ci
npm run dev
npm run build
```

Production output is `dist/`. The Vite base is `/luxury-beauty-salon/`. Hash-based navigation supports refreshing internal pages on GitHub Pages without server rewrites. The workflow builds and deploys `main` automatically. In repository Settings → Pages, select **GitHub Actions** as the publishing source.

## Booking integration

Per the owner's instruction, booking is delegated to the existing **Mfaro Booking** application. Set the approved salon booking URL and management URL in `src/config.ts`. Do not embed private management tokens, service keys or database credentials. Until the URL is supplied, booking buttons lead to an honest setup notice and never create or confirm appointments. Service buttons currently preserve a treatment name locally; no external query parameter contract is assumed.

## Content and launch settings

- `src/config.ts`: salon name, booking/admin links, phone, WhatsApp digits, email, address, maps and Instagram links, opening hours.
- `src/data.ts`: illustrative services, prices, staff and remote Unsplash photographs.
- `src/App.tsx`: editorial copy, example packages and labelled sample reviews.
- `src/styles.css`: responsive design, reduced-motion support and visual presentation.

All branding, team profiles, prices (ZAR), hours, packages and testimonials are demonstration content. No company history, qualifications, awards or genuine customer review is claimed. Replace or approve content before commercial launch. No genuine promotion validity dates were provided, so there are no invented countdowns, discounts or expiry dates. No local business structured data is emitted until actual business details are supplied.

## Current scope and integration limits

Working: navigation, mobile menu, treatment search and category filters, gallery filters and lightbox, keyboard image navigation, example review carousel, responsive layouts, form validation, policy pages and custom 404.

Pending owner inputs: Mfaro booking link and admin link; actual business identity/location/contact details; approved services, prices, staff, portfolio, reviews and policies. Appointment scheduling, availability, saving, reminders and operational access controls remain the responsibility of the existing Mfaro Booking application. They are not independently reimplemented or verified by this website.

The contact form validates input and prepares a `mailto:` enquiry once a real email address is configured; the visitor sends it in their email app. It is not a server-delivered contact inbox. Newsletter subscription is clearly unavailable until a mailing provider is connected; email addresses are not stored. WhatsApp, phone, Instagram and maps links appear only when configured.

The salon-management page is a link to the existing Mfaro administration, not an authenticated website CMS. Website content currently requires repository changes. A separate website content dashboard was not provisioned pending the owner's administration choice. This project contains no customer database and no application secrets.

Fonts load from Google Fonts; inspiration images load from Unsplash. No analytics, advertising cookies or optional tracking storage are set. Local SEO, full crawlable page-by-page SEO and a final privacy policy need approved business details; the current hash routes are chosen for reliable static hosting. The sitemap includes the public entry URL.
