# Phase 2 — Step 11: New Design System and Visual Experience Brief

**Owner:** Design Lead role under DSA-01  
**Product review:** OP-01 / PM-01  
**Technical review:** DSA-01  
**Quality review:** IVV-01 / IA-01  
**Status:** Design direction approved for exploration; visual implementation not yet accepted.

## 1. Product identity

**Working identity:** Food Safety Operations Studio  
**Experience:** A premium, modern operations workspace for food-safety professionals. It should feel like a carefully engineered professional application, not a generic admin template, an AI-generated dashboard or a game.

## 2. Visual direction

- Full dark interface with a controlled, layered depth system.
- Sophisticated contrast: deep charcoal/ink surfaces, restrained cool neutrals, one primary signal color and semantic risk colors.
- Strong Arabic typography hierarchy with readable long-form requirement text and aligned numeric data.
- Clear spatial rhythm, consistent spacing, deliberate density and clean alignment.
- Distinctive hero visual based on a real food-manufacturing process concept.
- Purposeful image use: real food production, hygienic zones, equipment, packaging and inspection contexts; only licensed/local/generated assets with documented rights.
- Professional role avatars with a consistent art direction; each role is visually recognizable but never implies real-time independent agents.
- No decorative gradients, meaningless glow, generic stock dashboard cards, random icon mixtures or fake KPI widgets.

## 3. 3D / immersive experience

### Core 3D scene
A stylized but technically credible food-manufacturing facility/line overview. The scene should let users understand:
- Process sequence and material flow.
- Zones and hygienic separation.
- Selected production line and equipment context.
- Inspection checkpoints and evidence locations.
- Risk hotspots connected to actual selected scope or clearly labeled demonstration data.

### Interaction language
- Tap/click a zone to open its process or inspection context.
- Hover/focus reveals concise labels; touch uses explicit selection.
- Camera movement is constrained and purposeful.
- Transitions communicate navigation or selection, not continuous decoration.
- Optional depth/immersive layers may enhance the scene, but do not present "5D" as a literal technical standard or require sensory hardware.

### Mandatory fallback
The same information must be available through a 2D process map, list and ordinary controls. No 3D scene may block core tasks.

## 4. Avatar system

- Original, consistent role portraits/avatars with clear silhouette and professional visual language.
- Role color and label provide identity; status is communicated separately.
- States: assigned, working in current session, awaiting review, blocked, completed.
- Never animate an avatar as if a virtual employee is working independently in the background.
- Use lightweight SVG/optimized raster or 3D avatar only when it adds meaning.

## 5. Motion system

- One coherent motion language across the product.
- Motion communicates state, cause, location or progress.
- Small interaction transitions; no routine bouncing or constant background animation.
- Reduced-motion preference disables nonessential motion.
- 3D camera movement must be interruptible and predictable.

## 6. Screen-level design deliverables

1. Home / operations overview — primary action, real local state, next tasks and workspace context.
2. Establishment and scope setup — guided flow, dependent filters and selected-scope summary.
3. Inspection workspace — requirement, reference, evidence, status and next/previous navigation.
4. Finding/CAPA workspace — lifecycle stage, missing proof and independent verification.
5. Document workspace — editing, revisions, preview, approval status and export.
6. Reports and data — clear metrics, definitions, source and date range.
7. Role/work queue — avatar, accountable owner, handoff and review status.

## 7. Design acceptance rubric

| Dimension | Required result |
|---|---|
| Product specificity | Visually unmistakable as a food-safety operations product |
| Craft | Strong hierarchy, typography, spacing, contrast and coherent details |
| Usability | Main tasks obvious without technical training |
| Responsive | Designed intentionally for 320– desktop widths |
| 3D value | Scene materially improves understanding or navigation |
| Performance | Core screen loads and remains usable without 3D |
| Accessibility | Keyboard, touch, contrast, labels and reduced motion |
| Authenticity | No fake data, fake activity, generic factory presented as real site |
| Asset rights | Every external asset has recorded permission/license |
| Consistency | Same visual and motion system across all workflows |

## 8. Step 11 exit

- [x] Design direction and content language defined.
- [x] 3D use cases and no-3D fallback defined.
- [x] Role avatar rules and anti-deception constraints defined.
- [x] Motion, responsive and accessibility rules defined.
- [ ] Actual screen designs and interactive prototype: pending.
- [ ] User acceptance: must be based on viewing the working interface, not this brief alone.
