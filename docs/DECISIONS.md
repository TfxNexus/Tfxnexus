# Decision log

Add an entry for every meaningful choice. Don't delete entries; mark them *Superseded by D-xxx*.

D-001 onward were **reconstructed from the code and README** on 2026-12-22. The choices are real, but the stated reasons may be inferred. Owner: correct anything wrong.

## D-001: Separate client and API
- **Decision:** Static client on Vercel, Express on Render.
- **Consequences:** Client must tolerate a slow or sleeping API.

## D-002: JSON files as content
- **Decision:** No database or CMS.
- **Consequences:** Edits are commits; duplicates need care.

## D-003: Markdown devlog built at build time
- **Decision:** Raw HTML is escaped.
- **Consequences:** Generated files are committed.

## D-004: Strict security headers
- **Decision:** CSP in `client/vercel.json`.
- **Consequences:** New origins must be listed.

## D-005: Own i18n
- **Decision:** Small translate helper for `en` and `vi`.
- **Consequences:** Missing keys fall back to English.

## D-006: No-cookie analytics events
- **Decision:** Allow-listed events, no IPs stored in logs; Vercel Analytics also used.
- **Consequences:** Counts reset on restart.
