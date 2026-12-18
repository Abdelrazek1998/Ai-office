# Technical Stack Recommendation — Specialist Review

**Owner:** DSA-01  
**Review:** GM-01, IVV-01, IA-01  
**Date checked:** 2026-12-19  
**Status:** Recommended for isolated prototype; production adoption remains gated.

## Executive recommendation

Replace the current hand-built monolithic interface with a modular component architecture using **React + TypeScript + Vite**, while retaining static deployment and browser-local/offline operation. Add **Three.js** for isolated 3D scenes. Use **D3.js selectively** for bespoke, data-driven visualizations only when a simpler native SVG/CSS chart is insufficient.

This recommendation is based on maintainability, component reuse, typed domain models, progressive enhancement and the ability to produce a polished product without a paid backend. It is not an endorsement of adding every available library.

## Candidate stack

| Layer | Recommendation | Why | Guardrail |
|---|---|---|---|
| UI framework | React 19.3 | Component composition for complex workflows and reusable interaction patterns | Confirm compatibility of all supporting libraries; do not add a server runtime |
| Language | TypeScript 7.1 stable | Stronger type checking for audit records, filters, evidence and workflow states | Strict mode; model unknown imported data as untrusted |
| Build tooling | Vite | Fast local development and optimized static build output | Build locally first; no CI workflow until zero-cost safety is proven |
| 3D rendering | Three.js 0.187 candidate | Purpose-built WebGL/WebGPU 3D scene engine | Lazy-load scenes; prefer WebGLRenderer for stable WebGL2 baseline; always offer 2D fallback |
| Bespoke charts | D3.js 7.9.2 candidate | Fine control over data-driven SVG/canvas charts, scales, layouts and interactions | Use only for actual data; avoid adding it to every screen |
| Local persistence | Browser IndexedDB API candidate | Better fit for structured local workspace data than a single large LocalStorage JSON blob | Benchmark, transaction tests, backup/restore and quota handling |
| Offline shell | Service Worker + PWA | Local application shell and offline reopening | No remote runtime dependencies; explicit cache update and recovery |
| 3D assets | Local optimized GLB/glTF or authored SVG/Canvas | Controlled, portable and cacheable assets | Asset license and size recorded; no stock asset assumed licensed |
| Styling | Custom design system with CSS variables and semantic components | Distinctive product-specific interface rather than generic template | No UI kit theme copied as the finished design |

## Current source checks

- React official versions page lists **19.3** as the latest version, with release notes dated September 9, 2026: https://react.dev/versions
- TypeScript's official announcement states **7.1** became stable on December 17, 2026: https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/
- Three.js npm metadata lists **0.187.0** and MIT license: https://www.npmjs.com/package/three
- Three.js official renderer documentation states WebGLRenderer uses WebGL 2: https://threejs.org/docs/pages/WebGLRenderer
- Three.js documentation describes WebGPURenderer as a next-generation option with WebGL2 fallback, but still labels it experimental and notes some missing features: https://threejs.org/manual/pages/webgpurenderer
- D3's official documentation describes it as a low-level toolbox of data-visualization modules rather than a ready-made chart system: https://d3js.org/what-is-d3
- npm metadata lists D3 **7.9.2**: https://www.npmjs.com/package/d3
- Vite's official static deployment guide explains the GitHub Pages base path and the build workflow required for Vite output: https://vite.dev/guide/static-deploy

Versions are point-in-time research, not a permanent pin. Verify exact package versions, licenses, peer dependencies and security advisories at implementation time.

## Technical decisions

### React + TypeScript + Vite
Recommended over continuing the current 138 KB monolithic JavaScript file. This gives the project typed data contracts, reusable components, clearer module boundaries and local build/test tooling. It does add a build step and dependency graph, so package-lock, dependency audit and reproducible build become mandatory.

### Three.js
Use for a small number of high-value scenes:
- A navigable illustrative factory/production-line overview.
- Clickable process/zone hotspots tied to the selected audit scope.
- Equipment/process context and risk overlays where spatial relationships matter.

Do not build a full game engine, a continuous animated background or a 3D version of every form. Inspection and filters remain ordinary accessible UI.

### D3.js
Use only for analytical visualizations based on actual saved data, such as audit coverage, finding trends and CAPA aging. Keep tables and numeric summaries available as accessible alternatives. D3 is not a 3D engine.

### WebGPU
Do not make WebGPU the required baseline. Three.js documentation currently identifies WebGPURenderer as experimental despite its WebGL2 fallback. Begin with the stable WebGL2 path and test WebGPU as an optional enhancement only after broad device checks.

### Local/offline
The stack remains a static frontend. React/Vite do not create a secure backend or shared multi-user authorization. Keep the zero-cost/local-only product boundary until a separate backend decision is approved.

## Rejected shortcuts

- No Next.js/server-side runtime unless a real backend/SSR need is demonstrated.
- No external image, avatar, font or 3D CDN dependency.
- No mandatory WebGPU.
- No D3 used as decoration or to render fake metrics.
- No heavy 3D loaded on the first paint.
- No component library theme accepted without a distinctive design pass.
- No unreviewed GitHub Actions build/deploy workflow.

## Prototype acceptance tests

1. React/Vite/TypeScript production build works locally and outputs static files compatible with the existing subpath.
2. No secret or private data enters the bundle.
3. Initial shell is usable before any 3D code downloads.
4. 3D scene loads only when opened and works on supported mobile devices.
5. A no-WebGL / reduced-motion fallback is usable.
6. D3 visualization uses fixture data labeled as demo until real audit data exists.
7. Keyboard, touch, RTL and screen-reader behavior remains correct.
8. Build can be reproduced from a clean dependency install.
9. Dependency licenses and package sizes are recorded.
10. No billable service or account is required.

## Decision

**Approve for prototype:** React + TypeScript + Vite, Three.js (WebGL2 baseline), and selective D3 evaluation.  
**Do not yet approve:** production migration, WebGPU dependency, cloud services, CI automation, or public deployment.

GM-01 must review the prototype evidence and zero-cost path before production adoption.
