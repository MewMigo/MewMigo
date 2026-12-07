# MewMigo Launch Audit

Audit baseline: 2026-12-07
Branch reviewed: `ai-development`
Repository: `MewMigo/MewMigo`

## Current state

The repository is an existing static HTML/CSS/JavaScript website. It contains a home page, shop, category filtering, text search, a product finder quiz, about page, affiliate disclosure, ten guide pages, shared styles/scripts, and two brand image assets.

The `ai-development` branch was created from `main` and currently has the same commit/tree as `main`. No website code has been changed by this audit.

## Launch blockers

- [ ] Replace generic starter product records with the owner-approved 12-product launch selection.
- [ ] Verify product names, retailer destinations, product details, prices, and image permissions against current authoritative sources.
- [ ] Replace every placeholder `url:"#"` with the exact approved affiliate destination. Test redirects and final landing pages; some previously used affiliate links returned 404.
- [ ] Confirm affiliate-network requirements and add any required disclosures in the appropriate locations.
- [ ] Add a privacy policy appropriate to the site's actual analytics, cookies, affiliate links, and any other data collection. Do not invent practices.
- [ ] Add a real contact method supplied by the owner.
- [ ] Review site-wide claims and guide content for accuracy; the guides page currently describes the articles as starter content needing research/update.
- [ ] Confirm hosting path/domain and test asset paths in that environment.

## Functional and technical findings

- Home page has a search field, but pressing Enter only navigates to `shop.html`; the entered query is not passed to the shop.
- Home page logo uses `/MewMigo/images/mewmigo-logo.png`, while other pages use relative `images/mewmigo-logo.png`. The absolute path assumes a GitHub Pages project-site path and may fail on a custom domain or a different base path.
- Shop filtering/search is implemented in `app.js`; verify it after any product-data changes.
- Quiz renders results only after clicking its button and duplicates product-card markup inline rather than reusing the shared renderer.
- Mobile menu behavior exists in `app.js`; accessibility state/expanded attributes should be reviewed.
- Product cards currently use emoji illustrations rather than product photographs.
- No `.github/workflows` directory, package manifest, or automated test configuration was found in the repository tree.
- No privacy policy or contact page is present in the repository tree.
- `main` is reported by GitHub as unprotected. The current connector could not read the protection endpoint due to integration permissions. Owner should enable branch protection/rulesets in GitHub settings to require pull requests before merging to `main`.

## Suggested execution order

1. Fix safe functional issues (search query handoff, shared navigation accessibility, consistent image paths) on `ai-development`.
2. Establish a 12-product source-of-truth sheet/JSON structure using only the already-approved products and verified facts.
3. Verify affiliate URLs and image permissions; keep any unverified product unpublished or clearly out of the launch catalog.
4. Complete accurate privacy/contact/disclosure content after owner supplies missing facts.
5. Add free automated checks and manually verify the site on mobile and desktop.
6. Present a preview and pull request for owner approval. Never merge or deploy without explicit approval.

## Approval-required decisions

- Any change to the 12 selected products or their ordering.
- Affiliate network/program selection or switching retailers.
- Product price/claim/image substitutions where owner approval or source evidence is absent.
- New paid tools/services, analytics trackers, cookies, or collection of personal data.
- Domain, hosting, branding, site redesign, or architecture changes.
- Live deployment or merge to `main`.
