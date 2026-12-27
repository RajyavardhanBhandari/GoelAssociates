# Goel Associates — Website Frontend

Premium, restrained legal-firm website concept for Goel Associates, based in Dehradun, Uttarakhand, serving clients pan-India. Built as a lightweight static frontend.

## Experience
- Single-page homepage with firm overview and practice areas, plus dedicated Team and Careers pages.
- Visitor-facing entry disclaimer overlay with a session-scoped acknowledgement, keyboard focus management, and an exit link.
- Legal/policy pages: Entry Disclaimer, Terms of Use, Privacy Notice, Cookie & Storage Notice, Data Rights & Grievance, and Accessibility Statement.
- Fabricated testimonials and the online enquiry form were removed in this compliance-oriented pass.
- Forest green, warm ivory and muted brass visual system; editorial serif typography; responsive layouts.
- Accessible navigation, visible keyboard focus, reduced-motion support and semantic page landmarks.
- Starter SEO: unique page titles/descriptions, index/follow metadata, and LegalService structured data. The entry overlay is visitor-facing and does not add a robots noindex or block crawler access to page text.
- Canonical URLs and sitemap entries are intentionally withheld until the verified production domain is provided.

## Data handling in the prototype
- No online enquiry form, analytics tags, advertising pixels, account registration or marketing subscription is enabled.
- The disclaimer acknowledgement uses browser sessionStorage only; it is not transmitted to a server and is not a marketing consent.
- Google Fonts and Unsplash image assets are currently loaded externally. The privacy/cookie notices describe this prototype configuration, but provider and host details must be validated before launch.
- Privacy and Data Rights pages clearly mark the firm's privacy/grievance contact as pending.

## Run locally
No build tooling is needed for the static prototype. Serve the repository root with any local static server, e.g.:

```bash
python3 -m http.server 8080
```
Then open http://localhost:8080.

## DevOps baseline
- GitHub Actions CI checks HTML validity and whitespace errors across all site/legal pages.
- Static GitHub Pages deployment workflow is included; deployment depends on repository Pages settings and permissions.
- Branch protection, pull request reviews, environment restrictions and secret scanning should be enabled before production.
- This prototype intentionally contains no API keys or server secrets.

## Before production
1. Confirm the precise website content permitted under BCI Rule 36/Schedule and complete any required intimation/approval by the relevant Bar Council. A disclaimer does not cure content outside the permitted scope.
2. Add the verified production domain, canonical URLs, complete sitemap entries and site-specific structured data.
3. Insert firm-approved names, enrolment/qualification particulars and photographs only as allowed by applicable professional rules and firm approval.
4. Confirm whether the separate Careers page is appropriate under the firm's applicable professional rules and approval.
5. Add verified firm telephone, email, postal address, privacy/grievance contact and careers contact particulars.
6. Confirm actual hosting, technical log retention, processors, asset-provider terms, any cross-border processing and the operational data-rights/grievance workflow.
7. Review the policy drafts against actual practices and the DPDP Act/Rules provisions applicable on launch date. DPDP implementation is phased; check current notifications.
8. Review the website for accessibility, mobile interstitial UX, and actual search engine rendering; consider self-hosting fonts/images to reduce third-party requests.
9. Confirm Pages is enabled in repository Settings → Pages → Build and deployment → GitHub Actions and verify the latest successful deployment.

**Status:** Draft frontend and policy-page content committed. Not a compliance certification; production requires firm review and actual contact/data-processing details.
