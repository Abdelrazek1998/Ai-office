# Build and Test Cost Review — Public Repository

**Owner:** IA-01  
**Technical reviewer:** DSA-01  
**Date:** 2026-12-19  
**Repository visibility:** Public (verified through GitHub repository metadata)  
**Status:** Standard runner usage approved with restrictions; artifact/storage path requires cleanup before use.

## Verified facts

- GitHub repository `Abdelrazek1998/Ai-office` is public.
- GitHub's official Actions documentation states standard GitHub-hosted runners are free and unlimited for public repositories.
- Larger runners are not covered by that rule and may be charged.
- GitHub's billing documentation lists separate artifact/cache storage allowances and describes billing for eligible usage beyond included quotas.
- GitHub Pages is available for public repositories on GitHub Free.
- Vite's GitHub Pages guidance requires a build output and a configured base path for a project site.

## Approved zero-cost approach

1. Use only standard public-repository GitHub-hosted runners such as `ubuntu-latest` if a CI run is needed.
2. Never select larger runners, paid hosted services, Codespaces or metered third-party services.
3. Do not upload screenshots, build bundles or test artifacts to Actions by default; retain test outputs locally or in reviewed commits only when necessary.
4. Do not configure Actions cache unless its storage and cleanup behavior is proven safe.
5. Keep workflow permissions minimal and use read-only repository access for quality checks.
6. Separate validation workflow from deployment workflow; no deployment until explicit Principal approval.
7. Keep Vite build reproducible from lockfile; local build is the first validation route.
8. If Actions settings or repository visibility change, re-evaluate cost before running.

## Existing workflow concern

The existing `.github/workflows/consulting-quality.yml` uploads browser screenshots as workflow artifacts. Before relying on it, remove or explicitly control that artifact upload so storage cannot accumulate. Do not use a larger runner or third-party paid service.

## Official sources reviewed

- GitHub Actions billing and usage: https://docs.github.com/en/actions/concepts/billing-and-usage
- GitHub-hosted runners reference: https://docs.github.com/en/actions/reference/runners/github-hosted-runners
- GitHub Pages availability: https://docs.github.com/en/pages/getting-started-with-github-pages
- Vite static deployment: https://vite.dev/guide/static-deploy

## Decision

Standard GitHub-hosted runners on this public repository are approved as a zero-cost CI option, subject to the restrictions above. Artifact uploads and larger runners are not approved. Public deployment remains a separate approval gate.
