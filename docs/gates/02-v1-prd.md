# Gate 2: v1 PRD & Ruthless Scope Cut

> **STATUS:** `NOT STARTED`
> **Prerequisite:** Gate 1 must be `PASSED (L6 BAR)` before starting this document.

**Rules:**
- v1 exists to test the **Gate 1 hypothesis** in the smallest possible surface area.
- Your **Non-Goals** section is the single most important signal of L6 judgment.

---

## 1. v1 Goal (One Sentence)
*Tie directly back to Gate 1's hypothesis.*

- **Goal:** 

## 2. Core User Journey (Happy Path — Max 5 Steps)
*Walk through a brand-new user arriving for the first time and reaching their "aha" moment in < 60 seconds.*

1. 
2. 
3. 
4. 
5. 

## 3. Top 5 Unhappy Paths & Edge Cases
*Average PMs skip this. L6 PMs specify what happens when reality breaks.*

| # | Failure / Edge Case | Expected User Experience |
| :--- | :--- | :--- |
| 1 | Book / ISBN not found or missing metadata | |
| 2 | User enters duplicate item or bad input | |
| 3 | External API times out or user is offline | |
| 4 | Empty state (brand-new user with 0 items) | |
| 5 | User wants to undo, edit, or delete everything | |

## 4. Ruthless Non-Goals (Explicitly OUT of v1)
*List at least 5 tempting features you are deliberately cutting, with first-principles rationale for why cutting them makes v1 stronger.*

| Cut Feature | Why It's Tempting | Why It Is Explicitly Out of v1 |
| :--- | :--- | :--- |
| 1. | | |
| 2. | | |
| 3. | | |
| 4. | | |
| 5. | | |

## 5. Success Metrics & Counter-Metrics (Guardrails)
*Every primary metric can be gamed or hide harm. Pair it with a guardrail.*

- **North Star Metric (Value Delivered):** *(Exact formula + timeframe)*
- **Activation Metric (First-Session Success):** *(What proves a new user got value?)*
- **Retention Metric:** *(e.g., % of activated users returning in Week 2 / Week 4)*
- **Counter-Metrics / Guardrails (What must NOT break):**
  1. *(e.g., error rate / API failure rate < X%)*
  2. *(e.g., onboarding drop-off or time-to-first-value)*
  3. *(e.g., infra/API cost per active user < \$X)*
- **Instrumentation Plan:** List the exact 5–8 events to log from Day 1:
  - `event_name` — trigger & properties

---

## Pre-Submission Self-Check
- [ ] Can a new user hit core value in < 60 seconds?
- [ ] Did I cut at least 5 genuinely tempting features (not strawmen)?
- [ ] Does every metric have a concrete formula and at least one guardrail?
- [ ] Are unhappy paths explicitly defined so Engineering doesn't have to guess?

---

## 4-Hat Review Sign-Off Log

| Review Round | Date | VP Product | Staff Eng | Legal/Privacy/T&S | Data Science | Blockers / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Round 1 | — | — | — | — | — | Blocked on Gate 1 |
