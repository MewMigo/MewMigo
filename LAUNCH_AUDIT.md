# MewMigo Launch Audit

Audit baseline: 2026-12-07
Branch reviewed: `ai-development`
Repository: `MewMigo/MewMigo`

## Current state

The repository is an existing static HTML/CSS/JavaScript website. It contains a home page, shop, category filtering, text search, a product finder quiz, about page, affiliate disclosure, ten guide pages, shared styles/scripts, and two brand image assets.

The `ai-development` branch was created from `main`. Safe frontend fixes have since been committed to this branch only; `main` remains untouched.

## Launch blockers

- [ ] Replace generic starter product records with the owner-approved 12-product launch selection. (Blocked pending verified product sources and owner confirmation.)
- [ ] Verify product names, retailer destinations, product details, prices, and image permissions against current authoritative sources. (Not started; no product substitutions made.)
- [ ] Replace every placeholder `url:"#"` with the exact approved affiliate destination. Test redirects and final landing pages; some previously used affiliate links returned 404. (Blocked pending exact approved affiliate URLs.)
- [ ] Confirm affiliate-network requirements and add any required disclosures in the appropriate locations.
- [ ] Add a privacy policy appropriate to the site's actual analytics, cookies, affiliate links, and any other data collection. Do not invent practices.
- [ ] Add a real contact method supplied by the owner.
- [ ] Review site-wide claims and guide content for accuracy; the guides page currently describes the articles as starter content needing research/update.
- [ ] Confirm hosting path/domain and test asset paths in that environment.

## Completed safe fixes on `ai-development`\n\n- [x] Home-page search now passes the entered term to `shop.html?q=...`; the shop reads the query parameter and applies it to product filtering.\n- [x] Home-page logo paths now use the same relative asset path as the other pages.\n- [x] Shared mobile navigation now exposes `aria-expanded`/`aria-controls`, updates its accessible label, closes after navigation or Escape, and is enabled on the About, Guides, and Disclosure pages as well as Home, Shop, and Quiz.\n- [x] Mobile navigation is positioned relative to its header container.\n- [x] Product finder now uses the shared product-card renderer and announces result updates with a polite live region.\n- [ ] Browser/device interaction testing remains outstanding; these changes have been inspected in source but not tested in a live browser.\n\n## Functional and technical findings

- [x] Home-page search query handoff fixed on `ai-development`.
- [x] Home-page logo now uses relative `images/mewmigo-logo.png`, consistent with other pages.
- Shop filtering/search is implemented in `app.js`; verify it after any product-data changes.
- Quiz renders results after the button is clicked and now reuses the shared product-card renderer.
- [x] Shared mobile menu now has expanded-state and Escape/navigation close behavior; live browser testing remains outstanding.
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
