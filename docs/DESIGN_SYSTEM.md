# AI Office — Design System

**Version:** 0.2 draft  
**Direction:** Executive Operations Room  
**Language:** Arabic-first, RTL; English technical identifiers retained  
**Implementation target:** Existing vanilla HTML, CSS and JavaScript dashboard

## Design principles

1. Operational clarity before decoration.
2. Strong visual identity without making the office look like a game.
3. Every role has a stable identity and a clear authority boundary.
4. Status is always conveyed with text and icon/shape, not color alone.
5. Mobile usability is a first-class requirement.

## Tokens

| Token | Value | Use |
|---|---|---|
| Ink | #0B1220 | Page background |
| Navy | #111D2D | Primary surfaces |
| Slate | #19283B | Secondary surfaces |
| Border | #2B3C52 | Dividers and outlines |
| Text | #F2F5F8 | Primary text |
| Muted | #A5B3C4 | Secondary text |
| Sea glass | #78B8A7 | Primary action and selected state |
| Brass | #C5A66A | Attention/priority accent only |
| Danger | #D97878 | Blocking/error state |
| Blue | #7EA8D8 | Research/technical identity |
| Violet | #A99AD6 | Governance/assurance identity |

## Role identity system

Use a compact monogram/avatar tile with a stable department color and a short glyph. These are visual identifiers, not portraits or claims about real employees.

| Role | Identity | Accent | Glyph |
|---|---|---|---|
| PCH-01 | Office Director | Brass | ◈ |
| GM-01 | General Management | Sea glass | ◆ |
| HR-01 | People & Capability | Violet | ✦ |
| KM-01 | Knowledge & Records | Blue | ▤ |
| DSA-01 | Digital Systems | Cyan | ⌘ |
| PM-01 | Project Delivery | Orange | ◷ |
| RA-01 | Research & Evidence | Blue | ⌕ |
| ES-01 | Executive Support | Slate | ▣ |
| CLA-01 | Career Development | Green | ↗ |
| FS-01 | Food Safety | Green | ◉ |
| OP-01 | Operations | Orange | ⚙ |
| IVV-01 | Validation & Verification | Violet | ✓ |
| IA-01 | Internal Audit | Red-muted | ◎ |

## Layout

- Header: office identity, current mode and last verified sync state. Never show a live/online dot unless a real service reports it.
- Command area: priorities, blockers and next decisions.
- People: searchable role directory with monogram, role, reporting line, remit and current assignment.
- Workstreams: project state, accountable owner, next milestone and evidence link.
- Task register: title, owner, priority, due date, status, evidence and reviewer.
- Evidence drawer: source, version, date checked, confidence and decision history.

## Components

- Role card: monogram, role ID, Arabic title, one-line remit, reports-to.
- Status pill: text + icon; states include Draft, In Progress, Blocked, Review, Accepted, Rejected.
- Metric tile: only values calculated from real task records; no decorative fake numbers.
- Task row: title and owner first; state and action controls remain keyboard accessible.
- Evidence row: source title, publisher, date/version and verification state.
- Empty state: explain what is missing and give one clear action.

## Accessibility and responsive behavior

- Maintain WCAG AA contrast for normal text.
- RTL layout must be tested with mixed Arabic/English identifiers.
- All controls require visible focus and accessible labels.
- Minimum comfortable touch target 44×44 CSS px.
- At narrow widths, cards collapse to one column and task actions wrap.
- Respect prefers-reduced-motion; transitions must not be required to understand state.

## Upstream design references

This system is an original project-specific direction informed by:
- UI UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- Impeccable: https://github.com/pbakaus/impeccable
- Awesome DESIGN.md: https://github.com/VoltAgent/awesome-design-md
- shadcn/ui component patterns: https://github.com/shadcn-ui/ui

No upstream brand identity or proprietary asset is copied. See ../INTEGRATION/UPSTREAM_SKILLS_REGISTER.md for source review and adoption boundaries.
