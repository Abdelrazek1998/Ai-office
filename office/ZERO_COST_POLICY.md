# Zero-Cost Operating Policy

**Owner:** Principal (user)  
**Status:** Mandatory / non-negotiable  
**Effective:** 2026-12-18

## Absolute rule

The AI Office must not cause the Principal to incur any payment, subscription, usage charge, trial conversion, paid API cost, cloud bill, domain fee, marketplace purchase, or other financial commitment.

The target budget is **0 SAR / 0 USD**. This is a hard constraint, not a preference.

## Prohibited without exception unless the Principal explicitly changes this policy

- Paid plans, upgrades, subscriptions, add-ons, premium tiers, and paid support.
- API keys or metered AI/model calls that can incur charges.
- Free trials requiring a payment card or that auto-convert to paid service.
- Usage-based cloud services, hosted databases, serverless functions, storage, compute, bandwidth, or AI services if any overage can be billed.
- GitHub Codespaces, larger runners, paid Actions usage, paid domains, commercial templates, or paid assets.
- Any workflow that can silently incur a charge after a quota is exhausted.

## Selection and approval gate

Before recommending or integrating any external service, package, skill, model, or hosting provider, the responsible role must document:

1. Current free-tier status from the official provider source.
2. Whether a payment card is required.
3. Whether automatic renewal or paid overage is possible.
4. Free-tier limits and what happens when they are exhausted.
5. License, maintenance, security, privacy and compatibility.
6. A genuinely zero-cost fallback.

If there is any ambiguity about charges or automatic billing, **do not integrate it**. Prefer a local/offline option or an already available free feature. Never ask the Principal to "try it and see" if a charge is possible.

## Preferred architecture

- Keep the dashboard static (HTML/CSS/JavaScript) unless a backend is essential and provably free without billing exposure.
- Use the existing public GitHub repository for source/version control only; do not store secrets or confidential factory data.
- Prefer browser-local storage for local task data and clearly label its limitations; do not imply cross-device sync or backup.
- Prefer local testing and free open-source tools.
- Avoid external APIs, paid AI endpoints, paid databases, always-on compute and mandatory third-party accounts.
- GitHub Pages may be considered only for a public static site, after the Principal explicitly approves publication. Public pages are internet-accessible; do not publish sensitive data.
- Do not rely on usage-based features such as Codespaces or Actions unless the workflow is proven to remain at $0 with no possible paid overage. Default: do not use them.

## Required behavior from every office role

- Reject a proposal if it can cost money or expose the Principal to a future charge.
- Do not create an account, enable billing, enter payment details, start a trial, upgrade a plan or accept paid terms.
- Do not make a paid service sound "free" merely because it has a limited free allowance.
- State limitations honestly; do not promise unlimited AI, always-on agents, persistent cloud compute or automatic background execution when unavailable at $0.
- Optimize efficiency through reuse, small changes, static architecture, caching where safe, local validation, and eliminating duplicate work.

## Exception process

Only the Principal can change this policy. A role may not propose an exception as the default path. Until the Principal explicitly changes it, every project decision must pass the zero-cost gate.
