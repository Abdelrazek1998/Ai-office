# PDD-01 — Semantic Color-Family Mapping Proposal C01-01 / DES-07

**Date:** 2026-12-19  
**Status:** PROPOSED CLASSIFICATION — NOT APPROVED FOR CSS EDIT  
**Source:** app.css blob 506cc44a606808da09c823a7cc326700aa40e482

## Summary

- 244 CSS declarations containing 248 hex literal occurrences mapped to an initial semantic family.
- 152 distinct hex strings across 106 selectors.
- This is a first-pass classification from selector/property context. It is not a final one-to-one token assignment or computed-style proof.

## Declaration-level mapping proposal

| Line | Selector | Property | Current literal value | Proposed semantic family | Review requirement |
|---:|---|---|---|---|---|
| 5 | :root | --bg | #f4f6f8 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 6 | :root | --paper | #fff | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 6 | :root | --surface | #f8fafc | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 6 | :root | --surface-2 | #edf1f5 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 6 | :root | --ink | #172b3a | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 7 | :root | --ink-2 | #405465 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 7 | :root | --muted | #687b89 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 7 | :root | --muted-2 | #596d7b | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 7 | :root | --line | #dce4ea | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 8 | :root | --line-strong | #c5d1da | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 8 | :root | --brand | #2456d7 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 9 | :root | --brand-hover | #1946bd | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 9 | :root | --brand-ink | #fff | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 9 | :root | --brand-soft | #e9efff | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 9 | :root | --nav | #fff | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 10 | :root | --nav-2 | #f4f7fb | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 10 | :root | --nav-text | #344b5c | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 10 | :root | --success | #18794e | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 11 | :root | --success-bg | #e5f5ec | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 11 | :root | --warning | #98610b | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 11 | :root | --warning-bg | #fff3d9 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 11 | :root | --danger | #bd3d36 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 12 | :root | --danger-bg | #fff0ed | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 12 | :root | --info | #176b91 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 12 | :root | --info-bg | #e7f4fa | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 12 | :root | --focus | #e46a3b | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 13 | :root | --brass | #e46a3b | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 13 | :root | --brass-soft | #fff0e9 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 13 | :root | --shadow-sm | 0 1px 3px #172b3a0b | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 14 | :root | --shadow | 0 8px 24px #172b3a0c | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 14 | :root | --shadow-lg | 0 18px 48px #172b3a16 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 23 | .topbar | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 23 | .topbar | box-shadow | 0 2px 10px #172b3a06 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 25 | .brandmark | color | #fff | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 25 | .brandmark | box-shadow | 0 5px 12px #2456d72b | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 30 | .save-state,.pill | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 31 | .save-state:before | background | #22a06b | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 32 | .pill:before | background | #22a06b | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 33 | .icon-btn | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 36 | .sidebar | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 40 | .nav:hover | background | #f3f6fa | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 40 | .nav.active | background | #edf2ff | BRAND / PRIMARY ACTION | Confirm component/state and rendered contrast |
| 46 | .hero | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 54 | .hero-proof i,.team-status i | background | #22a06b | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 57 | .primary | color | #fff | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 57 | .primary | box-shadow | 0 4px 10px #2456d724 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 59 | .secondary | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 62 | .text-btn:hover | border-color | #d5e0ff | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 63 | .command-center | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 76 | .avatar | background | #e2eaff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 78 | .avatar-secretary | background | #e8f4f0 | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 78 | .avatar-secretary:after | border-color | #18794e | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 79 | .avatar-auditor | background | #fff0e9 | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 79 | .avatar-auditor:after | border-color | #d85e36 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 80 | .avatar-food | background | #eaf2fb | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 80 | .avatar-food:after | border-color | #176b91 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 81 | .avatar-analyst | background | #f2edff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 81 | .avatar-analyst:after | border-color | #7450bd | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 84 | .stat | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 86 | .stat:nth-child(2):before | background | #18794e | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 86 | .stat:nth-child(3):before | background | #d85e36 | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 86 | .stat:nth-child(4):before | background | #7450bd | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 90 | .insight-dashboard | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 97 | .coverage-track,.insight-mini-track | background | #e4eaf0 | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 103 | .insight-mini-track .status-yes,.insight-mini-track .stage-3 | background | #229b69 | SUCCESS SURFACE | Confirm component/state and rendered contrast |
| 104 | .insight-mini-track .status-no,.insight-mini-track .stage-0 | background | #d85e36 | DANGER SURFACE | Confirm component/state and rendered contrast |
| 105 | .insight-mini-track .status-na,.insight-mini-track .stage-2 | background | #8b9aa5 | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 106 | .insight-mini-track .status-pending,.insight-mini-track .stage-1 | background | #d69a2e | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 111 | .audit-list>*,.nc-list>* | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 112 | .notice | border | 1px solid #f1d6b9 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 112 | .notice | border-right | 4px solid #d88b3e | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 112 | .notice | background | #fff9ef | WARNING SURFACE | Confirm component/state and rendered contrast |
| 112 | .notice | color | #72552b | WARNING FOREGROUND | Confirm component/state and rendered contrast |
| 116 | .panel | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 119 | .form-grid input:not([type=checkbox]),.form-grid select,.form-grid textarea,.form-field input,.form-field select,.form-field textarea,.toolbar input,.toolbar se | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 121 | .form-grid input::placeholder,.form-field input::placeholder,.form-grid textarea::placeholder | color | #9aa8b2 | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 122 | .form-grid input:focus,.form-grid select:focus,.form-grid textarea:focus,.form-field input:focus,.form-field select:focus,.form-field textarea:focus | outline | 3px solid #2456d71a | FOCUS INDICATOR | Confirm component/state and rendered contrast |
| 133 | .picker-option | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 134 | .picker-option:has(input:checked) | border-color | #9db5fa | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 134 | .picker-option:has(input:checked) | background | #f0f4ff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 134 | .picker-option:has(input:checked) | color | #214ab0 | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 141 | .module-option | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 142 | .module-option:has(input:checked) | border-color | #9db5fa | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 142 | .module-option:has(input:checked) | background | #f5f7ff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 147 | .empty-state | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 148 | .score-panel | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 153 | .section-tabs button | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 156 | .question-list>* | background | #fff | BRAND / PRIMARY ACTION | Confirm component/state and rendered contrast |
| 163 | .doc-grid>* | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 164 | .doc-workspace | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 170 | .doc-preview | background | #fbfcfd | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 175 | .file-label | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 177 | .import-preview | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 178 | .report-preview | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 179 | .toast | background | #172b3a | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 179 | .toast | color | #fff | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 181 | [aria-invalid=true] | box-shadow | 0 0 0 3px #bd3d3618 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 191 | .sidebar | box-shadow | 0 3px 12px #172b3a08 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 193 | .nav.active | border | 1px solid #d6e1ff | INTERACTION / STATUS BORDER | Confirm component/state and rendered contrast |
| 213 | body | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 213 | body | color | #000 | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 215 | .panel,.report-preview,.doc-preview | border | 1px solid #bbb | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 222 | .reference-catalogue | border | 1px solid var(--line,#d9e0e8) | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 222 | .reference-catalogue | background | var(--surface-soft,#f7f9fc) | INFO / REFERENCE SURFACE | Confirm component/state and rendered contrast |
| 223 | .reference-catalogue small | color | var(--muted,#667085) | INFO / REFERENCE FOREGROUND | Confirm component/state and rendered contrast |
| 224 | .reference-chip | background | #eef3fb | INFO / REFERENCE SURFACE | Confirm component/state and rendered contrast |
| 224 | .reference-chip | color | #284c7c | INFO / REFERENCE FOREGROUND | Confirm component/state and rendered contrast |
| 227 | .global-filter | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 227 | .global-filter | border | 1px solid #dce4ea | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 227 | .global-filter | box-shadow | 0 8px 24px #172b3a0a | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 229 | .global-filter-head h2 | color | #172b3a | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 230 | .global-filter-head p | color | #687b89 | SECONDARY TEXT | Confirm component/state and rendered contrast |
| 231 | .filter-live-count | background | #e9efff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 231 | .filter-live-count | color | #2456d7 | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 233 | .global-filter-grid label | color | #405465 | SECONDARY TEXT | Confirm component/state and rendered contrast |
| 234 | .global-filter-grid input,.global-filter-grid select | border | 1px solid #dce4ea | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 234 | .global-filter-grid input,.global-filter-grid select | background | #fbfcfd | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 234 | .global-filter-grid input,.global-filter-grid select | color | #172b3a | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 237 | #gf-feedback | color | #18794e | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 240 | .question | border | 1px solid #dce4ea | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 240 | .question | border-right | 4px solid #2456d7 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 240 | .question | background | #fff | BRAND / PRIMARY ACTION | Confirm component/state and rendered contrast |
| 240 | .question | box-shadow | 0 4px 16px #172b3a08 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 248 | :root | --bg | #f2f6f4 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 249 | :root | --paper | #ffffff | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 249 | :root | --surface | #f8fbfa | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 249 | :root | --surface-2 | #eaf1ee | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 249 | :root | --ink | #172d2a | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 250 | :root | --ink-2 | #3c5650 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 250 | :root | --muted | #536a62 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 250 | :root | --muted-2 | #425a51 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 250 | :root | --line | #d9e5e0 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 251 | :root | --line-strong | #bdcec6 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 251 | :root | --brand | #14665f | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 252 | :root | --brand-hover | #10544e | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 252 | :root | --brand-ink | #ffffff | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 252 | :root | --brand-soft | #e6f3ef | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 252 | :root | --nav | #ffffff | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 253 | :root | --nav-2 | #f2f7f4 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 253 | :root | --nav-text | #36534b | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 253 | :root | --success | #176b48 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 254 | :root | --success-bg | #e5f4eb | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 254 | :root | --warning | #87590a | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 254 | :root | --warning-bg | #fff4dc | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 254 | :root | --danger | #b33b36 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 255 | :root | --danger-bg | #fff0ee | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 255 | :root | --info | #176b80 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 255 | :root | --info-bg | #e8f4f7 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 255 | :root | --focus | #c36a32 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 256 | :root | --brass | #85531b | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 256 | :root | --brass-soft | #fbf1e6 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 256 | :root | --shadow-sm | 0 1px 3px #173b3010 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 257 | :root | --shadow | 0 8px 24px #173b3010 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 257 | :root | --shadow-lg | 0 18px 48px #173b3018 | REVIEW: semantic purpose not inferable from property alone | Confirm component/state and rendered contrast |
| 259 | .topbar | border-bottom-color | #d5e2dc | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 260 | .brandmark | background | linear-gradient(145deg,#14665f,#0b4944) | BRAND / PRIMARY ACTION | Confirm component/state and rendered contrast |
| 260 | .brandmark | box-shadow | 0 6px 16px #14665f30 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 261 | .sidebar | background | #fbfdfc | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 261 | .sidebar | border-left-color | #d8e4de | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 263 | .nav.active | background | #e5f2ed | BRAND / PRIMARY ACTION | Confirm component/state and rendered contrast |
| 263 | .nav.active | border-right-color | #14665f | INTERACTION / STATUS BORDER | Confirm component/state and rendered contrast |
| 263 | .nav.active | color | #10584f | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 267 | .page-title p | color | #60766e | SECONDARY TEXT | Confirm component/state and rendered contrast |
| 268 | .hero | background | linear-gradient(120deg,#fff 0%,#f6faf8 100%) | GRADIENT / EFFECT | Confirm component/state and rendered contrast |
| 268 | .hero | border-color | #dce7e2 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 268 | .hero | box-shadow | 0 10px 30px #153b2d0a | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 269 | .hero:after | background | linear-gradient(180deg,#14665f,#73a99a) | GRADIENT / EFFECT | Confirm component/state and rendered contrast |
| 271 | .primary | background | #14665f | BRAND / PRIMARY ACTION | Confirm component/state and rendered contrast |
| 271 | .primary | border-color | #14665f | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 271 | .primary | box-shadow | 0 5px 14px #14665f22 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 272 | .primary:hover | background | #10544e | BRAND / PRIMARY ACTION | Confirm component/state and rendered contrast |
| 273 | .panel,.stat,.insight-panel,.command-center,.doc-card,.nc-card | border-color | #dce7e2 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 273 | .panel,.stat,.insight-panel,.command-center,.doc-card,.nc-card | box-shadow | 0 5px 18px #183d3009 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 275 | .stat strong | color | #14665f | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 278 | .audit-row | border | 1px solid #dce7e2 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 278 | .audit-row | background | #fff | BRAND / PRIMARY ACTION | Confirm component/state and rendered contrast |
| 279 | .audit-row:hover,.audit-row:focus-visible | border-color | #8fb7a8 | INTERACTION / STATUS BORDER | Confirm component/state and rendered contrast |
| 279 | .audit-row:hover,.audit-row:focus-visible | box-shadow | 0 6px 18px #173b3010 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 280 | .question | border | 1px solid #dce7e2 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 280 | .question | border-right | 4px solid #14665f | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 280 | .question | background | #fff | BRAND / PRIMARY ACTION | Confirm component/state and rendered contrast |
| 280 | .question | box-shadow | 0 5px 16px #173b3009 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 282 | .reference-catalogue | background | #f2f8f5 | INFO / REFERENCE SURFACE | Confirm component/state and rendered contrast |
| 282 | .reference-catalogue | border-color | #dcebe4 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 283 | .reference-chip | background | #e2f1eb | INFO / REFERENCE SURFACE | Confirm component/state and rendered contrast |
| 283 | .reference-chip | color | #175b4d | INFO / REFERENCE FOREGROUND | Confirm component/state and rendered contrast |
| 284 | .global-filter | border-color | #d7e5de | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 284 | .global-filter | box-shadow | 0 8px 24px #173b300b | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 285 | .filter-live-count | background | #e3f1eb | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 285 | .filter-live-count | color | #145d51 | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 286 | .global-filter-grid input:focus,.global-filter-grid select:focus | border-color | #559889 | INTERACTION / STATUS BORDER | Confirm component/state and rendered contrast |
| 286 | .global-filter-grid input:focus,.global-filter-grid select:focus | box-shadow | 0 0 0 3px #14665f18 | EFFECT / SHADOW (separate from foreground/background) | Confirm component/state and rendered contrast |
| 287 | .secondary | border-color | #d2e0d9 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 287 | .secondary | background | #f9fcfa | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 287 | .secondary | color | #27564b | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 288 | .secondary:hover | background | #eaf4ef | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 288 | .secondary:hover | border-color | #a9c8ba | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 289 | .tag | background | #e9f3ee | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 289 | .tag | color | #205e4e | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 293 | .fssc-v7-index | border | 1px solid #cddfd7 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 293 | .fssc-v7-index | background | linear-gradient(145deg,#fff,#f7fbf9) | GRADIENT / EFFECT | Confirm component/state and rendered contrast |
| 295 | .fssc-index-head h3 | color | #173d36 | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 296 | .fssc-index-head p | color | #536a62 | SECONDARY TEXT | Confirm component/state and rendered contrast |
| 297 | .fssc-index-head a | color | #14665f | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 298 | .fssc-bos-alert | border | 1px solid #e6d6a9 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 298 | .fssc-bos-alert | border-inline-start | 4px solid #bd8b27 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 298 | .fssc-bos-alert | background | #fffaf0 | WARNING SURFACE | Confirm component/state and rendered contrast |
| 298 | .fssc-bos-alert | color | #654d20 | WARNING FOREGROUND | Confirm component/state and rendered contrast |
| 299 | .industry-scope-note | border | 1px solid #d8e4df | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 299 | .industry-scope-note | border-inline-start | 3px solid #4e8176 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 299 | .industry-scope-note | background | #f6faf8 | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 299 | .industry-scope-note | color | #35564e | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 300 | .fssc-index-search | color | #36534b | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 301 | .fssc-index-search input | border | 1px solid #d6e3dd | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 301 | .fssc-index-search input | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 301 | .fssc-index-search input | color | #172d2a | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 303 | .fssc-clause | border | 1px solid #dce7e2 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 303 | .fssc-clause | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 305 | .fssc-clause-top strong | color | #14665f | SECONDARY TEXT | Confirm component/state and rendered contrast |
| 306 | .fssc-clause-top span | color | #637a73 | SECONDARY TEXT | Confirm component/state and rendered contrast |
| 307 | .fssc-clause h4 | color | #172d2a | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 308 | .fssc-clause p | color | #425a51 | SECONDARY TEXT | Confirm component/state and rendered contrast |
| 309 | .fssc-crossrefs | border-top | 1px solid #e5eee9 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 309 | .fssc-crossrefs | color | #536a62 | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 312 | .fssc-paragraphs | border-top | 1px dashed #dce7e2 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 312 | .fssc-paragraphs | color | #36534b | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 313 | .fssc-question-reference | border | 1px solid #cfe0d8 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 313 | .fssc-question-reference | background | #f7fbf9 | INFO / REFERENCE SURFACE | Confirm component/state and rendered contrast |
| 314 | .fssc-question-reference label | color | #36534b | INFO / REFERENCE FOREGROUND | Confirm component/state and rendered contrast |
| 315 | .fssc-question-reference select | border | 1px solid #d4e1da | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 315 | .fssc-question-reference select | background | #fff | INFO / REFERENCE SURFACE | Confirm component/state and rendered contrast |
| 315 | .fssc-question-reference select | color | #1e3731 | INFO / REFERENCE FOREGROUND | Confirm component/state and rendered contrast |
| 316 | .fssc-question-reference small | color | #5b716a | INFO / REFERENCE FOREGROUND | Confirm component/state and rendered contrast |
| 331 | .doc-editor-grid input:not([type=checkbox]),.doc-editor-grid select,.doc-editor-grid textarea | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 336 | .capa-advisor-panel | border | 1px solid #cbded5 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 336 | .capa-advisor-panel | background | #f6faf8 | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 342 | .capa-advisor-result-head | background | #eaf3ef | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 343 | .capa-advisor-result-head b | color | #24483c | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |
| 344 | .capa-advisor-result-head p | color | #48645a | SECONDARY TEXT | Confirm component/state and rendered contrast |
| 345 | .capa-advice-item | background | #fff | PAGE / COMPONENT SURFACE | Confirm component/state and rendered contrast |
| 348 | .capa-advisor-warning | border-right | 3px solid #b57b31 | SURFACE DIVIDER | Confirm component/state and rendered contrast |
| 348 | .capa-advisor-warning | background | #fff8eb | WARNING SURFACE | Confirm component/state and rendered contrast |
| 348 | .capa-advisor-warning | color | #6d4b1c | WARNING FOREGROUND | Confirm component/state and rendered contrast |
| 354 | .brandmark | color | #fff | PRIMARY TEXT / ICON | Confirm component/state and rendered contrast |

## Mapping rules

- Consolidate both :root blocks into one semantic token contract only after implementation authorization.
- Map all foreground/background state pairs together; never choose a foreground token without its actual background.
- Keep shadow/alpha values in effect tokens or justified literals; do not treat them as status colors.
- Keep success, warning, danger, info, focus and brand states distinct and never use color as the only signal.
- Preserve MASTER target direction and do not copy a value simply because it appears in a current component.

## PDD-01 disposition

**PARTIAL — FIRST-PASS SEMANTIC FAMILY MAPPING COMPLETE.** Final token assignments, browser computed styles, rendered contrast, visual screenshots and user validation remain open. No CSS/HTML change.