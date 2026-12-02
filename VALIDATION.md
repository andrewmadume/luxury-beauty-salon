# Validation — 2 December 2026

Published entry: https://andrewmadume.github.io/luxury-beauty-salon/

- TypeScript and Vite production build passed locally and in GitHub Actions.
- Dependency audit after updating pinned React, React Router and Vite packages: zero vulnerabilities.
- GitHub Actions run 46805798169, attempt 2: successful build and deployment. Attempt 1 failed at Pages configuration because Pages was initially disabled; setting the source to GitHub Actions resolved this.
- Published entry returned HTTP 200 and rendered successfully in the browser.
- All 11 public navigation destinations rendered their expected headings with no horizontal overflow at the tested narrow viewport. An internal page refresh returned the application successfully.
- Checked desktop presentation at 1440 px and phone presentation using a 390 px browser viewport (375 px content width, accounting for the scrollbar). The tested phone treatment page had matching document/client widths and no horizontal overflow.
- Local and live service category filtering and text search worked: Nails showed two services; searching “pedicure” reduced this to one.
- Gallery category filtering and image lightbox opened and closed correctly. Keyboard previous/next and Escape are implemented.
- Mobile navigation opened and closed on navigation.
- Contact fields used native required/email validation; a valid demonstration submission displayed the truthful unavailable-address feedback and did not send a message.
- Browser error log was empty during the checked local and published journeys.

## Remaining inputs and unverified external operations

MfaroBooking was discovered at https://mfarobooking-business.the-tasseoma-1204.chatgpt.site. Its Sites access policy is currently owner-only. It is used only as the administration destination; a public salon-specific booking URL is still required. No appointment was created, cancelled or modified in the existing system. Its live availability and confirmation flow have not been tested from this website.

Actual salon identity, address, contact details, hours, approved services/pricing, real staff, portfolio and customer reviews remain pending. Website-content CMS, delivered contact messages, live newsletter subscriptions, reminder delivery and local-business structured data are not active. These limitations are also stated in the README and relevant website sections.
