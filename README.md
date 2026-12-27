# Goel Associates — Website Frontend

Premium, restrained legal-firm website concept for Goel Associates, based in Dehradun, Uttarakhand, serving clients pan-India. Built as a lightweight static frontend.

## Experience
- Single-page homepage: firm overview, practice areas, team preview, neutral firm-particulars section (client testimonials/endorsements removed), contact enquiry and careers callout.
- Dedicated Our Team and Careers pages, with entry disclaimer, Terms of Use, Privacy Notice, Cookie/Storage Notice, Data Rights & Grievance and Accessibility pages.
- Forest green, warm ivory and muted brass visual system; editorial serif typography; responsive layouts.
- Accessible navigation with Escape/outside-click closure, keyboard focus states, reduced-motion support, and graceful progressive enhancement.
- Dual horizontal marquees move in opposing directions; pause on hover/focus and mark duplicated content as hidden from assistive technology.
- Starter SEO: unique titles/descriptions and LegalService structured data. Canonical URLs and sitemap entries are intentionally withheld until the production domain is verified.

## Run locally
No build tooling is needed for the static prototype. Serve the repository root with any local static server, e.g.:

```bash
python3 -m http.server 8080
```
Then open http://localhost:8080.

## DevOps baseline
- GitHub Actions CI checks HTML validity and whitespace errors.
- Static GitHub Pages deployment workflow is included; deployment depends on the repository's Pages settings and successful Actions runs.
- Branch protection, pull request reviews, environment restrictions and secret scanning should be enabled before production.
- This prototype intentionally contains no API keys or server secrets.

## Before production
1. Add the verified production domain, canonical URLs, complete sitemap entries and site-specific structured data.
2. Replace profile placeholders with firm-approved names, portraits, biographies and credentials.
3. Replace marquee sample copy with authentic client reviews / endorsements only after approval and appropriate consent. The current quote copy is clearly prototype content.
4. Confirm every practice area against the firm's actual scope and review website copy for applicable professional conduct / legal advertising requirements.
5. Configure the verified firm contact and careers mailboxes. The online enquiry form has been removed in this compliance-oriented pass to avoid collecting personal data before the firm's process and contact route are verified.
6. Review and finalize the disclaimer and privacy notice against the firm's actual legal, hosting, analytics and data-processing practices.
7. Confirm Pages is enabled in repository Settings → Pages → Build and deployment → GitHub Actions; check the latest workflow results before launch.
