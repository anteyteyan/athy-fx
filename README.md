# Athy FX website project

A responsive, static multi-page website concept for Athy FX, a Forex education brand.

## Pages included

- `index.html` — homepage
- `learn.html` — learning library
- `snr.html` — Support & Resistance topic
- `snd.html` — Supply & Demand topic
- `chart-analysis.html` — educational chart studies
- `membership.html` — proposed premium membership
- `login.html` and `register.html` — account interface previews
- `student-dashboard.html` — student dashboard preview
- `contact.html` — contact page and form preview
- `404.html` — custom not-found page

## Run locally

Keep all files in this folder. Open `index.html` in a modern browser, or run a static server (for example, VS Code Live Server) from this directory.

## Stage 5 implementation

All pages share the existing Athy FX visual identity: midnight charcoal, champagne gold, ivory, Playfair Display headings and DM Sans body text. Navigation, footer, mobile menu and responsive page layouts are shared. The sign-in, registration and contact forms are front-end previews only.

## Not connected yet

Secure authentication, database storage, protected member content, paid subscriptions, form delivery, saved learning progress and live market data are not implemented. The proposed $3.99/month price is not an active offer or checkout. The email and business details must be confirmed before launch. Chart illustrations are conceptual and not live market data.

## Before launch

Connect a secure backend, implement access controls, confirm subscription pricing and terms, add a real support address, publish reviewed privacy/terms/risk disclosures, and test all flows on real devices. Because the site concerns Forex education, keep content educational and avoid guarantees or personalised trading instructions.


## Stage 6 implementation

The front end now includes a searchable learning library, interactive knowledge checks on the SNR and SND topic pages, lesson-completion toggles, and a dashboard progress summary. Completion flags are stored locally in the current browser using local storage. They are not synced between devices or accounts. The mobile navigation remains interactive.

Login, registration and contact forms remain non-submitting demonstrations. They do not send or store personal information. No password, payment or contact details are collected by the front-end demo. No checkout or real member-content protection is active.

## Stage 7 implementation

Mobile refinements include safer small-screen spacing, a more usable expanded navigation panel, larger touch targets, improved form input sizing for mobile browsers, responsive dashboard statistics, chart overflow protection, safe-area padding, visible keyboard focus, Escape-to-close navigation, and reduced-motion handling. These are CSS and front-end enhancements; verify appearance on physical iOS and Android devices before launch.


## Stage 8 implementation: SEO and performance foundations

- Added unique page titles and meta descriptions across all pages.
- Added Open Graph and Twitter summary metadata for social sharing previews (an image preview still needs a branded image and a production URL).
- Added robots directives; sign-in, registration, dashboard and 404 pages are marked noindex.
- Added basic EducationalOrganization JSON-LD to the homepage without inventing a business address or website domain.
- Added `robots.txt` and a `sitemap.template.xml`. Replace every `REPLACE-WITH-YOUR-DOMAIN.example` value with the confirmed HTTPS domain, validate the sitemap, then add its absolute URL as a Sitemap directive in `robots.txt`.
- No canonical URLs are set because the production domain is not known yet.
- The existing site already uses a shared stylesheet, a deferred-at-end-of-body script pattern, responsive CSS, and Google Fonts with `display=swap`. There are no large raster images in the current pages to compress.

## Before publishing

Confirm a real domain, configure canonical URLs, generate the final sitemap, add a branded social preview image, test Core Web Vitals on the deployed site, and connect analytics only with an appropriate privacy notice and consent approach. Search indexing and rankings are not guaranteed.


## Stage 14: account experience preview

- Login page includes a direct, clearly labelled link to preview the student dashboard.
- Dashboard includes an exit-preview route back to the homepage.
- Registration remains a non-functional preview and does not create accounts.
- Login and registration forms do not transmit or store credentials. Do not enter real passwords or personal information.
- Real authentication, password handling, user records, membership verification and server-side progress are not implemented.


## Stage 15: Learning Academy

- Added `learning-academy.html` as a separate learning destination linked from the student dashboard and footer navigation.
- Organised the academy into Forex Foundations, Support & Resistance, Supply & Demand, and educational Chart Analysis.
- Added a local progress summary that reads existing SNR/SND completion flags from this browser. It does not sync between devices or accounts.
- Preserved the existing midnight-charcoal and champagne-gold visual system and responsive layout.
- All lessons and chart concepts remain educational; no live signals, trade instructions, brokerage links or real-money functionality are included.
- Authentication, member verification and server-side progress remain unimplemented.
