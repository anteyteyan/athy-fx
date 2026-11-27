# Athy FX Stage 9 QA report

Date: 2026-11-28

## Checks completed

- Parsed all 11 HTML documents with Python's HTML parser.
- Checked all local page links, fragment anchors, stylesheets and script references. No missing local targets remain.
- Added missing in-page anchors for the SNR and SND topic navigation and the student dashboard overview link.
- Checked that every page has exactly one H1 heading.
- Checked the shared JavaScript with `node --check`.
- Validated `sitemap.template.xml` as well-formed XML.
- Checked the CSS brace balance.

## Checks not completed

- Automated browser rendering and interaction tests could not run in this environment because Chromium navigation was blocked by the execution environment (`ERR_BLOCKED_BY_ADMINISTRATOR`).
- No physical iPhone or Android device testing has been performed.
- No deployed-site performance, accessibility or Core Web Vitals measurements are available yet.

## Manual test checklist before launch

1. Open every page on an iPhone and Android phone, plus a desktop browser.
2. Test the mobile menu, Escape-to-close, all navigation links and all in-page shortcuts.
3. Complete both knowledge checks and confirm lesson completion appears on the dashboard in the same browser.
4. Confirm the contact, login and registration forms display their demo notice and do not submit data.
5. Check keyboard focus, zoom, contrast and screen-reader labels.
6. Replace the sitemap domain placeholder and verify production canonical URLs, robots.txt and sitemap after deployment.
7. Connect secure authentication, database-backed progress, protected member content and payment only after the business, legal, privacy and age/eligibility requirements have been reviewed.

## Important limitations

This is a static educational website prototype. It does not provide brokerage access, trading functionality, live market data, real authentication, paid checkout, or secure member-content protection. The proposed membership price is illustrative and not an active offer.


Stage 12 policy-link fix: added privacy.html, terms.html and risk-disclaimer.html; footer links now point to their corresponding pages. These are starter notices requiring legal review before collecting data or selling subscriptions.


## Stage 15 checks

- Added a standalone Learning Academy page and local links from the dashboard and footer.
- Existing SNR/SND progress flags are read from browser local storage; progress remains device/browser-specific.
- Static HTML parsing, local-link checks, JavaScript syntax and CSS brace checks should be rerun before deployment. Browser/device visual testing is still required.
