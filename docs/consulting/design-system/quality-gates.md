# Design and release quality gates

## Visual and interaction
- [ ] The page is recognizably about food manufacturing / food safety, not a reskinned generic CRM.
- [ ] First, second, and third attention targets are obvious.
- [ ] No unnecessary card wrappers; borders and shadows are used only to convey grouping or elevation.
- [ ] Every button has a real action and clear label.
- [ ] Every expandable control is keyboard operable and exposes its state.
- [ ] Factory annotations describe examples only and do not imply the user's actual plant layout.
- [ ] Reduced-motion preference is honored.
- [ ] No horizontal overflow at 320px, 360px, 390px, tablet, and desktop widths.
- [ ] Touch targets are at least 44×44px wherever practical.
- [ ] Visible labels, focus rings, validation feedback and empty states exist.
- [ ] Text contrast is checked; status is not communicated by color alone.

## Functional integrity
- [ ] Existing localStorage records survive the redesign.
- [ ] Create / edit / backup / restore workflows remain intact.
- [ ] The app works without network after its first successful cache load.
- [ ] No paid API, remote font, CDN, or new framework dependency was introduced.
- [ ] No browser-console errors or failed local asset requests.

## Domain integrity
- [ ] Standard clause references are never inferred without verified source mapping.
- [ ] Audit findings are linked to the most specific applicable requirement.
- [ ] Illustrative questions and factory zones are labelled as examples.
- [ ] Reports distinguish evidence, findings, conclusions and open actions.
