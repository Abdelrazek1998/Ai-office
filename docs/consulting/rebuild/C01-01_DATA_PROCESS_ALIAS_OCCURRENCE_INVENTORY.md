# C01-01 — Exact Process Alias Occurrence Inventory

**Owner:** DSA-01  
**Date:** 2026-12-19  
**Status:** READ-ONLY SOURCE INVENTORY; NO DATA CHANGE  
**Sources:** `docs/consulting/audit-library/industry-catalog.json`, `docs/consulting/audit-library/process-checklists.json`

The table records every process-label occurrence in checklist group arrays that is not an exact string match to one of the 28 canonical process options. The source group ID and 1-based array position form a stable location locator for this snapshot; no question ID is asserted because process labels are group-level metadata, not question-level fields.

**Count:** 47 occurrences across 21 distinct source labels. The source JSON remains unchanged.

| # | Checklist group ID | Process array position | Exact source label | Initial classification |
|---:|---|---:|---|---|
| 01 | bakery-biscuits | 1 | خلط وعجن | LEXICAL-CANDIDATE |
| 02 | bakery-biscuits | 4 | تبريد | UNRESOLVED |
| 03 | bakery-biscuits | 5 | تشكيل | UNRESOLVED |
| 04 | wafer | 1 | خلط وعجن | LEXICAL-CANDIDATE |
| 05 | wafer | 3 | حشو وكريمة | UNRESOLVED |
| 06 | wafer | 4 | تشكيل | UNRESOLVED |
| 07 | chocolate | 1 | خلط وعجن | LEXICAL-CANDIDATE |
| 08 | chocolate | 3 | تبريد | UNRESOLVED |
| 09 | chocolate | 4 | تعبئة | UNRESOLVED |
| 10 | confectionery-gum | 1 | خلط وعجن | LEXICAL-CANDIDATE |
| 11 | confectionery-gum | 2 | طبخ وتسخين | LEXICAL-CANDIDATE |
| 12 | confectionery-gum | 3 | تشكيل وقولبة | UNRESOLVED |
| 13 | confectionery-gum | 4 | تبريد | UNRESOLVED |
| 14 | confectionery-gum | 5 | تعبئة | UNRESOLVED |
| 15 | snacks-extrusion-frying | 2 | خلط وعجن | LEXICAL-CANDIDATE |
| 16 | snacks-extrusion-frying | 6 | تتبيل | UNRESOLVED |
| 17 | snacks-extrusion-frying | 7 | تعبئة | UNRESOLVED |
| 18 | dairy | 3 | بسترة وتعقيم | LEXICAL-CANDIDATE |
| 19 | dairy | 5 | تعبئة | UNRESOLVED |
| 20 | dairy | 6 | تبريد | UNRESOLVED |
| 21 | meat-seafood | 3 | تجهيز | UNRESOLVED |
| 22 | meat-seafood | 4 | تبريد وتجميد | LEXICAL-CANDIDATE |
| 23 | meat-seafood | 5 | تعبئة | UNRESOLVED |
| 24 | produce-juice | 4 | عصر | UNRESOLVED |
| 25 | produce-juice | 5 | بسترة وتعقيم | LEXICAL-CANDIDATE |
| 26 | produce-juice | 6 | تعبئة | UNRESOLVED |
| 27 | beverages | 1 | معالجة المياه | UNRESOLVED |
| 28 | beverages | 2 | خلط | UNRESOLVED |
| 29 | beverages | 3 | بسترة وتعقيم | LEXICAL-CANDIDATE |
| 30 | beverages | 4 | تعبئة | UNRESOLVED |
| 31 | beverages | 5 | تخزين | UNRESOLVED |
| 32 | catering | 3 | تحضير | UNRESOLVED |
| 33 | catering | 4 | طبخ وتسخين | LEXICAL-CANDIDATE |
| 34 | catering | 5 | تبريد | UNRESOLVED |
| 35 | catering | 6 | تقديم | UNRESOLVED |
| 36 | feed | 2 | طحن وغربلة | LEXICAL-CANDIDATE |
| 37 | feed | 3 | خلط | UNRESOLVED |
| 38 | feed | 4 | تحبيب | UNRESOLVED |
| 39 | feed | 5 | تعبئة | UNRESOLVED |
| 40 | feed | 6 | تخزين | UNRESOLVED |
| 41 | packaging | 2 | طباعة | UNRESOLVED |
| 42 | packaging | 3 | تشكيل | UNRESOLVED |
| 43 | packaging | 4 | قص | UNRESOLVED |
| 44 | packaging | 5 | تعبئة | UNRESOLVED |
| 45 | packaging | 6 | تخزين | UNRESOLVED |
| 46 | additives | 3 | خلط | UNRESOLVED |
| 47 | additives | 5 | تعبئة | UNRESOLVED |

## Interpretation rules
- LEXICAL-CANDIDATE means only a likely separator/conjunction spelling variant. It is not an approved mapping.
- UNRESOLVED means no automatic target may be assigned.
- The exact original label must remain preserved in the source and in any future audit/export.
- If the source group process array order changes, the locator must be regenerated; do not treat array position as a permanent record ID.
- A future schema should add stable process-entry IDs rather than rely on array position.
