# AS-01 — Security & Privacy Impact Map / C01-01

**Task:** C01-01-SEC-01  
**Status:** THREAT INVENTORY ONLY — NO SECURITY CLEARANCE  
**Owner:** AS-01  
**Manager:** DSA-01  
**Reviewers:** INSP-SEC-06, IA-01

| Journey / asset | Threat | Current control/evidence | Gap / required mitigation |
|---|---|---|---|
| LocalStorage workspace | Shared browser profile exposes site/audit data | Local-only disclosure in README/UI | User-facing warning, clear-data/export guidance; avoid sensitive data in shared device |
| JSON export | Backup file copied/shared unintentionally | User-triggered download | Warn about sensitivity; safe filename; avoid auto-upload; integrity metadata/checksum design |
| JSON import | Malicious/malformed nested data, oversized payload, prototype pollution/XSS | Source includes validation/normalization and escaped rendering in many locations | Fuzz nested data, schema validation, strict size/record limits, atomic staging, no unsafe HTML |
| CAPA reviewer field | Typed name mistaken for verified independent identity | Docs disclose no authentication | Label as attribution only; do not claim segregation is enforced |
| Offline service worker | Stale cache or outdated code/data | Local shell cache | Versioning, update notice, stale cache test and rollback behavior |
| Third-party dependencies | Unexpected network/billing/licensing risk | Current app is local static source; no CDN intended | Verify all workflows/dependencies and licenses before adding anything |
| Public repository | Site/customer data or secrets committed | Security policy and zero-cost rules | Secret scan and fixture review; no real customer/site data |
| Browser storage loss | Quota/private mode/profile deletion | LocalStorage | Explain device-specific storage; test export/restore and quota failure |
| Report generation | Unverified clauses or demo values appear authoritative | Library mapping disabled; sample items marked needs-review | UI/report/export must preserve provisional labels and exclude them from verified metrics |

## Security conclusions
- No production security clearance is claimed.
- LocalStorage is not encrypted secure evidence storage and does not provide multi-user authorization.
- No secrets, paid services, cloud storage, auth provider or external API are authorized by this task.
- Treat all imported JSON and user-entered content as untrusted.
- Run security checks only against a disposable local/test fixture; no live user data or production target.

## Exit evidence
Threat model, trust boundaries, data classification, mitigations, dependency/license review, negative import tests and independent retest. Until then: PARTIAL / NOT CLEARED.
