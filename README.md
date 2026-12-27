# Goel Associates — Website Frontend

Premium, restrained legal-firm website concept for Goel Associates, based in Dehradun, Uttarakhand, serving clients pan-India. Built as a lightweight static frontend.

## Experience
- Homepage sections: firm overview, practice areas, team introduction, testimonials, legal-ecosystem endorsements, contact enquiry and careers callout.
- Dedicated Our Team and Careers pages, connected through shared navigation.
- Responsive layout, keyboard-accessible navigation, reduced-motion support, and graceful progressive enhancement.
- Dual horizontal testimonial marquees with opposing directions; hover/focus pauses movement.
- Starter SEO: unique page titles and descriptions, canonical placeholders, Open Graph metadata and LegalService structured data.

## Run locally
No build tooling is needed for the static prototype. Serve the repository root with any local static server, e.g.:

```bash
python3 -m http.server 8080
```
Then open http://localhost:8080.

## DevOps baseline
- GitHub Actions CI checks HTML for basic validity and scans for whitespace errors.
- Static GitHub Pages deploy workflow can be enabled from repository Settings → Pages → Build and deployment → GitHub Actions.
- Branch protection, pull request reviews, environment restrictions and secret scanning should be enabled in repository settings before production.
- This prototype intentionally contains no API keys or server secrets.

## Before production
Replace placeholder copy, sample portraits, testimonial/recommendation text, actual contact details and canonical domain with firm-approved information. Verify all listed practice services against the firm’s actual scope. Confirm jurisdictional legal advertising rules and disclaimer requirements. Configure a real enquiry backend / CRM and privacy notice; current form only prepares an email on the visitor's device. Add sitemap.xml, robots.txt, analytics with consent, security headers via hosting config, image optimization, and domain-specific schema when factual details are confirmed.
