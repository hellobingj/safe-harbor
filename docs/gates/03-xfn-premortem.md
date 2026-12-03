# Gate 3: Cross-Functional (XFN) Pre-Mortem & Risk Register

> **STATUS:** `NOT STARTED`
> **Prerequisite:** Gate 2 must be `PASSED (L6 BAR)` before starting this document.

**Mindset:** Imagine it is 6 months after launch and this app caused a painful incident—a legal takedown, a data leak, a surprise \$5,000 cloud bill, or an angry user post. Catch every landmine *now*, before a single line of app code is written.

---

## 1. Legal, Privacy & Compliance
- **Data Inventory:** What exact user data do we store? What sensitive data do we deliberately *refuse* to collect?
- **Minors & Family Rules (COPPA / GDPR-K):** Can children under 13 (or 16 in EU) use this app or have profiles stored? What architectural rule keeps us compliant?
- **User Rights (GDPR / CCPA):** How does a user export or permanently delete all their data?
- **Third-Party IP, Licensing & ToS:** Which external APIs/data sources (e.g., Open Library, Google Books, cover images) will we use? What do their Terms of Service allow or prohibit (caching, attribution, commercial use)?
- **Repo & App Legal Basics:** Open-source license chosen? Plain-English Privacy Policy & ToS needed before public launch?

## 2. Security, Auth & Abuse Prevention
- **Authentication:** How do users sign in (or can v1 work without accounts / with magic links / OAuth)?
- **Authorization Boundaries (Preventing IDOR):** Who owns what data? How do we guarantee User/Family A can *never* read, edit, or delete User/Family B's library?
- **Secrets Management:** Where do API keys and DB secrets live? How do we guarantee zero secrets ever hit GitHub?
- **Abuse Vectors:** What happens if a malicious user or bot hits our endpoints 10,000 times, submits huge payloads, injects XSS/SQLi, or uploads inappropriate content? What concrete limits (rate limiting, input validation, max payload size) block this?

## 3. Infrastructure, Reliability & Unit Economics
- **Cost Model (Unit Economics):** Estimate monthly cost at:
  - **100 active users:** \$
  - **1,000 active users:** \$
  - **10,000 active users:** \$
- **Hard Spending Caps & Alerts:** What billing alert or hard rate-limit prevents a surprise cloud/API bill if a post goes viral?
- **Failure Modes & Degraded Experience:** If our database, auth provider, or third-party book API goes down, what breaks and what does the user see?
- **Backups & Rollback:** How do we recover if a bad deploy corrupts data or breaks login?

## 4. Risk Register (Top 5 Risks)

| # | Risk | Category (Legal / Sec / Infra / Product) | Likelihood (L/M/H) | Impact (L/M/H) | Concrete Mitigation Built Into v1 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## Pre-Submission Self-Check
- [ ] Did I explicitly address minors/COPPA (even if the answer is "adult-only accounts, no child PII collected")?
- [ ] Did I verify the actual ToS of any book/cover API I plan to use?
- [ ] Did I write concrete dollar estimates and hard spending caps?
- [ ] Is every high-impact risk paired with an actual v1 mitigation (not "we'll monitor it")?

---

## 4-Hat Review Sign-Off Log

| Review Round | Date | VP Product | Staff Eng | Legal/Privacy/T&S | Data Science | Blockers / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Round 1 | — | — | — | — | — | Blocked on Gate 2 |
