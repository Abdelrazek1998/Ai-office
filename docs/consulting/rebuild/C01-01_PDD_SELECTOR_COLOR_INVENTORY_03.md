# PDD-01 — Selector-Level Hex Color Inventory C01-01 / DES-06

**Date:** 2026-12-19  
**Status:** AUTOMATED SOURCE INVENTORY — FINAL SEMANTIC TOKEN MAPPING OPEN  
**Source:** docs/consulting/app.css at blob 506cc44a606808da09c823a7cc326700aa40e482

## Inventory summary

- Hex occurrences: 248
- Distinct hex strings: 152
- Declarations containing hex values: 244
- Selectors represented: 106
- Two :root blocks exist; later block at lines 248–258 overrides earlier duplicate variables.
- This inventory includes literal hex values in shadows and alpha effects; not all values are foreground/background colors.

## Selector/property inventory

| Line | Selector | Property | Literal value(s) | Initial purpose classification | Final semantic token |
|---:|---|---|---|---|---|
| 5 | :root | --bg | #f4f6f8 | NEEDS SEMANTIC REVIEW | TBD |
| 6 | :root | --paper | #fff | NEEDS SEMANTIC REVIEW | TBD |
| 6 | :root | --surface | #f8fafc | NEEDS SEMANTIC REVIEW | TBD |
| 6 | :root | --surface-2 | #edf1f5 | NEEDS SEMANTIC REVIEW | TBD |
| 6 | :root | --ink | #172b3a | NEEDS SEMANTIC REVIEW | TBD |
| 7 | :root | --ink-2 | #405465 | NEEDS SEMANTIC REVIEW | TBD |
| 7 | :root | --muted | #687b89 | NEEDS SEMANTIC REVIEW | TBD |
| 7 | :root | --muted-2 | #596d7b | NEEDS SEMANTIC REVIEW | TBD |
| 7 | :root | --line | #dce4ea | NEEDS SEMANTIC REVIEW | TBD |
| 8 | :root | --line-strong | #c5d1da | NEEDS SEMANTIC REVIEW | TBD |
| 8 | :root | --brand | #2456d7 | NEEDS SEMANTIC REVIEW | TBD |
| 9 | :root | --brand-hover | #1946bd | NEEDS SEMANTIC REVIEW | TBD |
| 9 | :root | --brand-ink | #fff | NEEDS SEMANTIC REVIEW | TBD |
| 9 | :root | --brand-soft | #e9efff | NEEDS SEMANTIC REVIEW | TBD |
| 9 | :root | --nav | #fff | NEEDS SEMANTIC REVIEW | TBD |
| 10 | :root | --nav-2 | #f4f7fb | NEEDS SEMANTIC REVIEW | TBD |
| 10 | :root | --nav-text | #344b5c | NEEDS SEMANTIC REVIEW | TBD |
| 10 | :root | --success | #18794e | NEEDS SEMANTIC REVIEW | TBD |
| 11 | :root | --success-bg | #e5f5ec | NEEDS SEMANTIC REVIEW | TBD |
| 11 | :root | --warning | #98610b | NEEDS SEMANTIC REVIEW | TBD |
| 11 | :root | --warning-bg | #fff3d9 | NEEDS SEMANTIC REVIEW | TBD |
| 11 | :root | --danger | #bd3d36 | NEEDS SEMANTIC REVIEW | TBD |
| 12 | :root | --danger-bg | #fff0ed | NEEDS SEMANTIC REVIEW | TBD |
| 12 | :root | --info | #176b91 | NEEDS SEMANTIC REVIEW | TBD |
| 12 | :root | --info-bg | #e7f4fa | NEEDS SEMANTIC REVIEW | TBD |
| 12 | :root | --focus | #e46a3b | NEEDS SEMANTIC REVIEW | TBD |
| 13 | :root | --brass | #e46a3b | NEEDS SEMANTIC REVIEW | TBD |
| 13 | :root | --brass-soft | #fff0e9 | NEEDS SEMANTIC REVIEW | TBD |
| 13 | :root | --shadow-sm | 0 1px 3px #172b3a0b | NEEDS SEMANTIC REVIEW | TBD |
| 14 | :root | --shadow | 0 8px 24px #172b3a0c | NEEDS SEMANTIC REVIEW | TBD |
| 14 | :root | --shadow-lg | 0 18px 48px #172b3a16 | NEEDS SEMANTIC REVIEW | TBD |
| 23 | .topbar | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 23 | .topbar | box-shadow | 0 2px 10px #172b3a06 | SHADOW / ALPHA EFFECT | TBD |
| 25 | .brandmark | color | #fff | TEXT / ICON FOREGROUND | TBD |
| 25 | .brandmark | box-shadow | 0 5px 12px #2456d72b | SHADOW / ALPHA EFFECT | TBD |
| 30 | .save-state,.pill | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 31 | .save-state:before | background | #22a06b | SURFACE / COMPONENT BACKGROUND | TBD |
| 32 | .pill:before | background | #22a06b | SURFACE / COMPONENT BACKGROUND | TBD |
| 33 | .icon-btn | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 36 | .sidebar | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 40 | .nav:hover | background | #f3f6fa | SURFACE / COMPONENT BACKGROUND | TBD |
| 40 | .nav.active | background | #edf2ff | STATUS / SELECTED SURFACE | TBD |
| 46 | .hero | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 54 | .hero-proof i,.team-status i | background | #22a06b | STATUS / SELECTED SURFACE | TBD |
| 57 | .primary | color | #fff | TEXT / ICON FOREGROUND | TBD |
| 57 | .primary | box-shadow | 0 4px 10px #2456d724 | SHADOW / ALPHA EFFECT | TBD |
| 59 | .secondary | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 62 | .text-btn:hover | border-color | #d5e0ff | BORDER / DIVIDER / STATUS EDGE | TBD |
| 63 | .command-center | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 76 | .avatar | background | #e2eaff | SURFACE / COMPONENT BACKGROUND | TBD |
| 78 | .avatar-secretary | background | #e8f4f0 | SURFACE / COMPONENT BACKGROUND | TBD |
| 78 | .avatar-secretary:after | border-color | #18794e | BORDER / DIVIDER / STATUS EDGE | TBD |
| 79 | .avatar-auditor | background | #fff0e9 | SURFACE / COMPONENT BACKGROUND | TBD |
| 79 | .avatar-auditor:after | border-color | #d85e36 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 80 | .avatar-food | background | #eaf2fb | SURFACE / COMPONENT BACKGROUND | TBD |
| 80 | .avatar-food:after | border-color | #176b91 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 81 | .avatar-analyst | background | #f2edff | SURFACE / COMPONENT BACKGROUND | TBD |
| 81 | .avatar-analyst:after | border-color | #7450bd | BORDER / DIVIDER / STATUS EDGE | TBD |
| 84 | .stat | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 86 | .stat:nth-child(2):before | background | #18794e | SURFACE / COMPONENT BACKGROUND | TBD |
| 86 | .stat:nth-child(3):before | background | #d85e36 | SURFACE / COMPONENT BACKGROUND | TBD |
| 86 | .stat:nth-child(4):before | background | #7450bd | SURFACE / COMPONENT BACKGROUND | TBD |
| 90 | .insight-dashboard | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 97 | .coverage-track,.insight-mini-track | background | #e4eaf0 | SURFACE / COMPONENT BACKGROUND | TBD |
| 103 | .insight-mini-track .status-yes,.insight-mini-track .stage-3 | background | #229b69 | STATUS / SELECTED SURFACE | TBD |
| 104 | .insight-mini-track .status-no,.insight-mini-track .stage-0 | background | #d85e36 | STATUS / SELECTED SURFACE | TBD |
| 105 | .insight-mini-track .status-na,.insight-mini-track .stage-2 | background | #8b9aa5 | STATUS / SELECTED SURFACE | TBD |
| 106 | .insight-mini-track .status-pending,.insight-mini-track .stage-1 | background | #d69a2e | STATUS / SELECTED SURFACE | TBD |
| 111 | .audit-list>*,.nc-list>* | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 112 | .notice | border | 1px solid #f1d6b9 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 112 | .notice | border-right | 4px solid #d88b3e | BORDER / DIVIDER / STATUS EDGE | TBD |
| 112 | .notice | background | #fff9ef | STATUS / SELECTED SURFACE | TBD |
| 112 | .notice | color | #72552b | TEXT / ICON FOREGROUND | TBD |
| 116 | .panel | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 119 | .form-grid input:not([type=checkbox]),.form-grid select,.form-grid textarea,.form-field input,.form-field select,.form-field textarea,.toolbar input,.toolbar select | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 121 | .form-grid input::placeholder,.form-field input::placeholder,.form-grid textarea::placeholder | color | #9aa8b2 | TEXT / ICON FOREGROUND | TBD |
| 122 | .form-grid input:focus,.form-grid select:focus,.form-grid textarea:focus,.form-field input:focus,.form-field select:focus,.form-field textarea:focus | outline | 3px solid #2456d71a | FOCUS INDICATOR | TBD |
| 133 | .picker-option | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 134 | .picker-option:has(input:checked) | border-color | #9db5fa | BORDER / DIVIDER / STATUS EDGE | TBD |
| 134 | .picker-option:has(input:checked) | background | #f0f4ff | SURFACE / COMPONENT BACKGROUND | TBD |
| 134 | .picker-option:has(input:checked) | color | #214ab0 | TEXT / ICON FOREGROUND | TBD |
| 141 | .module-option | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 142 | .module-option:has(input:checked) | border-color | #9db5fa | BORDER / DIVIDER / STATUS EDGE | TBD |
| 142 | .module-option:has(input:checked) | background | #f5f7ff | SURFACE / COMPONENT BACKGROUND | TBD |
| 147 | .empty-state | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 148 | .score-panel | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 153 | .section-tabs button | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 156 | .question-list>* | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 163 | .doc-grid>* | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 164 | .doc-workspace | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 170 | .doc-preview | background | #fbfcfd | SURFACE / COMPONENT BACKGROUND | TBD |
| 175 | .file-label | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 177 | .import-preview | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 178 | .report-preview | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 179 | .toast | background | #172b3a | SURFACE / COMPONENT BACKGROUND | TBD |
| 179 | .toast | color | #fff | TEXT / ICON FOREGROUND | TBD |
| 181 | [aria-invalid=true] | box-shadow | 0 0 0 3px #bd3d3618 | SHADOW / ALPHA EFFECT | TBD |
| 191 | .sidebar | box-shadow | 0 3px 12px #172b3a08 | SHADOW / ALPHA EFFECT | TBD |
| 193 | .nav.active | border | 1px solid #d6e1ff | BORDER / DIVIDER / STATUS EDGE | TBD |
| 213 | body | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 213 | body | color | #000 | TEXT / ICON FOREGROUND | TBD |
| 215 | .panel,.report-preview,.doc-preview | border | 1px solid #bbb | BORDER / DIVIDER / STATUS EDGE | TBD |
| 222 | .reference-catalogue | border | 1px solid var(--line,#d9e0e8) | BORDER / DIVIDER / STATUS EDGE | TBD |
| 222 | .reference-catalogue | background | var(--surface-soft,#f7f9fc) | SURFACE / COMPONENT BACKGROUND | TBD |
| 223 | .reference-catalogue small | color | var(--muted,#667085) | TEXT / ICON FOREGROUND | TBD |
| 224 | .reference-chip | background | #eef3fb | SURFACE / COMPONENT BACKGROUND | TBD |
| 224 | .reference-chip | color | #284c7c | TEXT / ICON FOREGROUND | TBD |
| 227 | .global-filter | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 227 | .global-filter | border | 1px solid #dce4ea | BORDER / DIVIDER / STATUS EDGE | TBD |
| 227 | .global-filter | box-shadow | 0 8px 24px #172b3a0a | SHADOW / ALPHA EFFECT | TBD |
| 229 | .global-filter-head h2 | color | #172b3a | TEXT / ICON FOREGROUND | TBD |
| 230 | .global-filter-head p | color | #687b89 | TEXT / ICON FOREGROUND | TBD |
| 231 | .filter-live-count | background | #e9efff | SURFACE / COMPONENT BACKGROUND | TBD |
| 231 | .filter-live-count | color | #2456d7 | TEXT / ICON FOREGROUND | TBD |
| 233 | .global-filter-grid label | color | #405465 | TEXT / ICON FOREGROUND | TBD |
| 234 | .global-filter-grid input,.global-filter-grid select | border | 1px solid #dce4ea | BORDER / DIVIDER / STATUS EDGE | TBD |
| 234 | .global-filter-grid input,.global-filter-grid select | background | #fbfcfd | SURFACE / COMPONENT BACKGROUND | TBD |
| 234 | .global-filter-grid input,.global-filter-grid select | color | #172b3a | TEXT / ICON FOREGROUND | TBD |
| 237 | #gf-feedback | color | #18794e | TEXT / ICON FOREGROUND | TBD |
| 240 | .question | border | 1px solid #dce4ea | BORDER / DIVIDER / STATUS EDGE | TBD |
| 240 | .question | border-right | 4px solid #2456d7 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 240 | .question | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 240 | .question | box-shadow | 0 4px 16px #172b3a08 | SHADOW / ALPHA EFFECT | TBD |
| 248 | :root | --bg | #f2f6f4 | NEEDS SEMANTIC REVIEW | TBD |
| 249 | :root | --paper | #ffffff | NEEDS SEMANTIC REVIEW | TBD |
| 249 | :root | --surface | #f8fbfa | NEEDS SEMANTIC REVIEW | TBD |
| 249 | :root | --surface-2 | #eaf1ee | NEEDS SEMANTIC REVIEW | TBD |
| 249 | :root | --ink | #172d2a | NEEDS SEMANTIC REVIEW | TBD |
| 250 | :root | --ink-2 | #3c5650 | NEEDS SEMANTIC REVIEW | TBD |
| 250 | :root | --muted | #536a62 | NEEDS SEMANTIC REVIEW | TBD |
| 250 | :root | --muted-2 | #425a51 | NEEDS SEMANTIC REVIEW | TBD |
| 250 | :root | --line | #d9e5e0 | NEEDS SEMANTIC REVIEW | TBD |
| 251 | :root | --line-strong | #bdcec6 | NEEDS SEMANTIC REVIEW | TBD |
| 251 | :root | --brand | #14665f | NEEDS SEMANTIC REVIEW | TBD |
| 252 | :root | --brand-hover | #10544e | NEEDS SEMANTIC REVIEW | TBD |
| 252 | :root | --brand-ink | #ffffff | NEEDS SEMANTIC REVIEW | TBD |
| 252 | :root | --brand-soft | #e6f3ef | NEEDS SEMANTIC REVIEW | TBD |
| 252 | :root | --nav | #ffffff | NEEDS SEMANTIC REVIEW | TBD |
| 253 | :root | --nav-2 | #f2f7f4 | NEEDS SEMANTIC REVIEW | TBD |
| 253 | :root | --nav-text | #36534b | NEEDS SEMANTIC REVIEW | TBD |
| 253 | :root | --success | #176b48 | NEEDS SEMANTIC REVIEW | TBD |
| 254 | :root | --success-bg | #e5f4eb | NEEDS SEMANTIC REVIEW | TBD |
| 254 | :root | --warning | #87590a | NEEDS SEMANTIC REVIEW | TBD |
| 254 | :root | --warning-bg | #fff4dc | NEEDS SEMANTIC REVIEW | TBD |
| 254 | :root | --danger | #b33b36 | NEEDS SEMANTIC REVIEW | TBD |
| 255 | :root | --danger-bg | #fff0ee | NEEDS SEMANTIC REVIEW | TBD |
| 255 | :root | --info | #176b80 | NEEDS SEMANTIC REVIEW | TBD |
| 255 | :root | --info-bg | #e8f4f7 | NEEDS SEMANTIC REVIEW | TBD |
| 255 | :root | --focus | #c36a32 | NEEDS SEMANTIC REVIEW | TBD |
| 256 | :root | --brass | #85531b | NEEDS SEMANTIC REVIEW | TBD |
| 256 | :root | --brass-soft | #fbf1e6 | NEEDS SEMANTIC REVIEW | TBD |
| 256 | :root | --shadow-sm | 0 1px 3px #173b3010 | NEEDS SEMANTIC REVIEW | TBD |
| 257 | :root | --shadow | 0 8px 24px #173b3010 | NEEDS SEMANTIC REVIEW | TBD |
| 257 | :root | --shadow-lg | 0 18px 48px #173b3018 | NEEDS SEMANTIC REVIEW | TBD |
| 259 | .topbar | border-bottom-color | #d5e2dc | BORDER / DIVIDER / STATUS EDGE | TBD |
| 260 | .brandmark | background | linear-gradient(145deg,#14665f,#0b4944) | SURFACE / COMPONENT BACKGROUND | TBD |
| 260 | .brandmark | box-shadow | 0 6px 16px #14665f30 | SHADOW / ALPHA EFFECT | TBD |
| 261 | .sidebar | background | #fbfdfc | SURFACE / COMPONENT BACKGROUND | TBD |
| 261 | .sidebar | border-left-color | #d8e4de | BORDER / DIVIDER / STATUS EDGE | TBD |
| 263 | .nav.active | background | #e5f2ed | STATUS / SELECTED SURFACE | TBD |
| 263 | .nav.active | border-right-color | #14665f | BORDER / DIVIDER / STATUS EDGE | TBD |
| 263 | .nav.active | color | #10584f | TEXT / ICON FOREGROUND | TBD |
| 267 | .page-title p | color | #60766e | TEXT / ICON FOREGROUND | TBD |
| 268 | .hero | background | linear-gradient(120deg,#fff 0%,#f6faf8 100%) | SURFACE / COMPONENT BACKGROUND | TBD |
| 268 | .hero | border-color | #dce7e2 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 268 | .hero | box-shadow | 0 10px 30px #153b2d0a | SHADOW / ALPHA EFFECT | TBD |
| 269 | .hero:after | background | linear-gradient(180deg,#14665f,#73a99a) | SURFACE / COMPONENT BACKGROUND | TBD |
| 271 | .primary | background | #14665f | SURFACE / COMPONENT BACKGROUND | TBD |
| 271 | .primary | border-color | #14665f | BORDER / DIVIDER / STATUS EDGE | TBD |
| 271 | .primary | box-shadow | 0 5px 14px #14665f22 | SHADOW / ALPHA EFFECT | TBD |
| 272 | .primary:hover | background | #10544e | SURFACE / COMPONENT BACKGROUND | TBD |
| 273 | .panel,.stat,.insight-panel,.command-center,.doc-card,.nc-card | border-color | #dce7e2 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 273 | .panel,.stat,.insight-panel,.command-center,.doc-card,.nc-card | box-shadow | 0 5px 18px #183d3009 | SHADOW / ALPHA EFFECT | TBD |
| 275 | .stat strong | color | #14665f | TEXT / ICON FOREGROUND | TBD |
| 278 | .audit-row | border | 1px solid #dce7e2 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 278 | .audit-row | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 279 | .audit-row:hover,.audit-row:focus-visible | border-color | #8fb7a8 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 279 | .audit-row:hover,.audit-row:focus-visible | box-shadow | 0 6px 18px #173b3010 | SHADOW / ALPHA EFFECT | TBD |
| 280 | .question | border | 1px solid #dce7e2 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 280 | .question | border-right | 4px solid #14665f | BORDER / DIVIDER / STATUS EDGE | TBD |
| 280 | .question | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 280 | .question | box-shadow | 0 5px 16px #173b3009 | SHADOW / ALPHA EFFECT | TBD |
| 282 | .reference-catalogue | background | #f2f8f5 | SURFACE / COMPONENT BACKGROUND | TBD |
| 282 | .reference-catalogue | border-color | #dcebe4 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 283 | .reference-chip | background | #e2f1eb | SURFACE / COMPONENT BACKGROUND | TBD |
| 283 | .reference-chip | color | #175b4d | TEXT / ICON FOREGROUND | TBD |
| 284 | .global-filter | border-color | #d7e5de | BORDER / DIVIDER / STATUS EDGE | TBD |
| 284 | .global-filter | box-shadow | 0 8px 24px #173b300b | SHADOW / ALPHA EFFECT | TBD |
| 285 | .filter-live-count | background | #e3f1eb | SURFACE / COMPONENT BACKGROUND | TBD |
| 285 | .filter-live-count | color | #145d51 | TEXT / ICON FOREGROUND | TBD |
| 286 | .global-filter-grid input:focus,.global-filter-grid select:focus | border-color | #559889 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 286 | .global-filter-grid input:focus,.global-filter-grid select:focus | box-shadow | 0 0 0 3px #14665f18 | SHADOW / ALPHA EFFECT | TBD |
| 287 | .secondary | border-color | #d2e0d9 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 287 | .secondary | background | #f9fcfa | SURFACE / COMPONENT BACKGROUND | TBD |
| 287 | .secondary | color | #27564b | TEXT / ICON FOREGROUND | TBD |
| 288 | .secondary:hover | background | #eaf4ef | SURFACE / COMPONENT BACKGROUND | TBD |
| 288 | .secondary:hover | border-color | #a9c8ba | BORDER / DIVIDER / STATUS EDGE | TBD |
| 289 | .tag | background | #e9f3ee | SURFACE / COMPONENT BACKGROUND | TBD |
| 289 | .tag | color | #205e4e | TEXT / ICON FOREGROUND | TBD |
| 293 | .fssc-v7-index | border | 1px solid #cddfd7 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 293 | .fssc-v7-index | background | linear-gradient(145deg,#fff,#f7fbf9) | SURFACE / COMPONENT BACKGROUND | TBD |
| 295 | .fssc-index-head h3 | color | #173d36 | TEXT / ICON FOREGROUND | TBD |
| 296 | .fssc-index-head p | color | #536a62 | TEXT / ICON FOREGROUND | TBD |
| 297 | .fssc-index-head a | color | #14665f | TEXT / ICON FOREGROUND | TBD |
| 298 | .fssc-bos-alert | border | 1px solid #e6d6a9 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 298 | .fssc-bos-alert | border-inline-start | 4px solid #bd8b27 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 298 | .fssc-bos-alert | background | #fffaf0 | STATUS / SELECTED SURFACE | TBD |
| 298 | .fssc-bos-alert | color | #654d20 | TEXT / ICON FOREGROUND | TBD |
| 299 | .industry-scope-note | border | 1px solid #d8e4df | BORDER / DIVIDER / STATUS EDGE | TBD |
| 299 | .industry-scope-note | border-inline-start | 3px solid #4e8176 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 299 | .industry-scope-note | background | #f6faf8 | SURFACE / COMPONENT BACKGROUND | TBD |
| 299 | .industry-scope-note | color | #35564e | TEXT / ICON FOREGROUND | TBD |
| 300 | .fssc-index-search | color | #36534b | TEXT / ICON FOREGROUND | TBD |
| 301 | .fssc-index-search input | border | 1px solid #d6e3dd | BORDER / DIVIDER / STATUS EDGE | TBD |
| 301 | .fssc-index-search input | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 301 | .fssc-index-search input | color | #172d2a | TEXT / ICON FOREGROUND | TBD |
| 303 | .fssc-clause | border | 1px solid #dce7e2 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 303 | .fssc-clause | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 305 | .fssc-clause-top strong | color | #14665f | TEXT / ICON FOREGROUND | TBD |
| 306 | .fssc-clause-top span | color | #637a73 | TEXT / ICON FOREGROUND | TBD |
| 307 | .fssc-clause h4 | color | #172d2a | TEXT / ICON FOREGROUND | TBD |
| 308 | .fssc-clause p | color | #425a51 | TEXT / ICON FOREGROUND | TBD |
| 309 | .fssc-crossrefs | border-top | 1px solid #e5eee9 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 309 | .fssc-crossrefs | color | #536a62 | TEXT / ICON FOREGROUND | TBD |
| 312 | .fssc-paragraphs | border-top | 1px dashed #dce7e2 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 312 | .fssc-paragraphs | color | #36534b | TEXT / ICON FOREGROUND | TBD |
| 313 | .fssc-question-reference | border | 1px solid #cfe0d8 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 313 | .fssc-question-reference | background | #f7fbf9 | SURFACE / COMPONENT BACKGROUND | TBD |
| 314 | .fssc-question-reference label | color | #36534b | TEXT / ICON FOREGROUND | TBD |
| 315 | .fssc-question-reference select | border | 1px solid #d4e1da | BORDER / DIVIDER / STATUS EDGE | TBD |
| 315 | .fssc-question-reference select | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 315 | .fssc-question-reference select | color | #1e3731 | TEXT / ICON FOREGROUND | TBD |
| 316 | .fssc-question-reference small | color | #5b716a | TEXT / ICON FOREGROUND | TBD |
| 331 | .doc-editor-grid input:not([type=checkbox]),.doc-editor-grid select,.doc-editor-grid textarea | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 336 | .capa-advisor-panel | border | 1px solid #cbded5 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 336 | .capa-advisor-panel | background | #f6faf8 | SURFACE / COMPONENT BACKGROUND | TBD |
| 342 | .capa-advisor-result-head | background | #eaf3ef | SURFACE / COMPONENT BACKGROUND | TBD |
| 343 | .capa-advisor-result-head b | color | #24483c | TEXT / ICON FOREGROUND | TBD |
| 344 | .capa-advisor-result-head p | color | #48645a | TEXT / ICON FOREGROUND | TBD |
| 345 | .capa-advice-item | background | #fff | SURFACE / COMPONENT BACKGROUND | TBD |
| 348 | .capa-advisor-warning | border-right | 3px solid #b57b31 | BORDER / DIVIDER / STATUS EDGE | TBD |
| 348 | .capa-advisor-warning | background | #fff8eb | STATUS / SELECTED SURFACE | TBD |
| 348 | .capa-advisor-warning | color | #6d4b1c | TEXT / ICON FOREGROUND | TBD |
| 354 | .brandmark | color | #fff | TEXT / ICON FOREGROUND | TBD |

## Required final mapping

DS-ENG-01 and UI-DS-01 must replace TBD only after confirming actual component meaning and state. Each final mapping must name the semantic token, foreground/background pair, contrast result where applicable and exception rationale for any literal that remains. Do not replace values solely because their hex values are similar.

## Source-review limits

This is a lexical declaration inventory generated from the exact CSS blob. It does not render the page, resolve every cascade interaction, calculate all contrast pairs, or prove the accessibility of the current UI. PDD-01 must compare this inventory with HTML selectors, inline styles, browser-computed styles and screenshots before final design acceptance.
