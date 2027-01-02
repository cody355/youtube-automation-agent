# Design decision log

Write one entry for each design choice you make. Keep it dated. This log is your proof of who made which decisions.

Add new entries at the top. Do not edit old entries. If a decision changes, add a new entry that says so.

## Entry template

### YYYY-MM-DD: short title

- **Decision:** what was chosen.
- **Why:** the reason, in one or two sentences.
- **Alternatives considered:** what else was on the table.
- **Who made it:** you, or the AI tool, or a freelancer (name).
- **Files touched:** paths.

## Entries

### 2027-01-01: Ownership and license checks added

- **Decision:** Add a license checker (`npm run ownership:licenses`), a design log, and an ownership checklist.
- **Why:** To see which outside code the app uses, and which parts of it can be proven as yours.
- **Alternatives considered:** Paid license-scanning service (not chosen: adds cost and a new account).
- **Who made it:** you, with AI help.
- **Files touched:** `scripts/ownership/license-audit.js`, `tests/ownership.test.js`, `docs/ownership/`, `package.json`.
