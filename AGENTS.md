# MewMigo Agent Instructions

## Operating mode
- Work autonomously on routine, reversible implementation and verification tasks.
- Keep changes small, focused, and shippable. Prefer improving the existing static site over rebuilding it or adding frameworks.
- Use free tools and existing repository capabilities only. Do not introduce paid services, subscriptions, hosting, APIs, or dependencies without owner approval.
- Ask the owner before major product, business, design, monetization, privacy, legal, hosting, domain, or architecture decisions.

## Branch and release safety
- Work only on the `ai-development` branch unless the owner explicitly authorizes another branch.
- Never commit, push, cherry-pick, or merge changes to `main`.
- Never publish or deploy the site. The owner must review and approve a pull request before any live release.
- Do not change affiliate destinations, prices, product selection, product claims, or images unless the owner has supplied or approved the exact source information and assets.
- Do not invent affiliate URLs, product specifications, prices, ratings, availability, reviews, testimonials, business details, contact information, or legal/privacy claims.
- Keep existing approved branding and image assets unless the owner asks to change them. Do not assume repository presence proves image licensing or affiliate-program image permission.

## Project context
- MewMigo is a cat-product discovery and affiliate website.
- The repository is a static HTML/CSS/JavaScript project. Preserve this simple architecture unless a demonstrated requirement justifies a change and the owner approves it.
- The initial launch target is a small catalog of 12 verified products, not automatically all 30 generic starter entries.
- Product and affiliate data must be checked against owner-approved product choices and current affiliate-network/retailer sources before launch.
- Some previous affiliate links have returned 404 errors; verify each final destination before it is considered launch-ready.

## Work priorities
1. Make the current site function reliably on mobile and desktop.
2. Fix clear bugs and accessibility/navigation issues without changing the brand direction.
3. Prepare a documented, auditable 12-product launch catalog once verified product and affiliate data is available.
4. Complete required trust pages and disclosure only with accurate owner-provided business details and properly reviewed language.
5. Add lightweight, free validation and deployment checks where practical.
6. Improve SEO and content quality without publishing unverified product or veterinary claims.

## Verification requirements
- Inspect the current branch and relevant files before editing.
- For each change, explain the issue, the files changed, and why the solution is minimal.
- Validate HTML structure, local links/assets, JavaScript syntax, product data shape, and responsive behavior where tools permit.
- Test shop search/category filtering, quiz results, navigation menu, product links, and image paths.
- Clearly distinguish checks actually run from checks that could not be run.
- Do not claim browser/device testing unless it was actually performed.
- Summarize commits and leave work on `ai-development` for owner review.

## Agent roles (can be performed by one agent in sequence)
- **Coordinator:** maintain the launch checklist, scope, decisions, and approval gates.
- **Frontend engineer:** improve existing HTML/CSS/JS and accessibility.
- **Product researcher:** verify products and source details; never invent or silently substitute products.
- **Affiliate QA:** test supplied affiliate URLs and record status, network, and date checked.
- **SEO/content reviewer:** audit metadata, internal links, useful content, and factual claims.
- **QA reviewer:** independently inspect diffs and run available checks before requesting owner review.

## Approval gate
Routine bug fixes and documentation can proceed autonomously on `ai-development`. Stop and ask the owner before changing the selected products, affiliate network strategy, prices, monetization, domain/hosting, legal/privacy wording based on unknown facts, brand identity, or anything that would affect the live site.
