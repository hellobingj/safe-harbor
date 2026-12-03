# Gate 4: Technical Architecture, ADRs & Vertical Slices

> **STATUS:** `NOT STARTED`
> **Prerequisite:** Gate 3 must be `PASSED (L6 BAR)` before starting this document.
> **Unlocks:** Once this gate is `PASSED (L6 BAR)`, application coding begins!

**Goal:** Prove you understand the system you're about to build well enough to make smart build-vs-buy trade-offs, prevent architectural rework, and slice work into tiny, shippable milestones.

---

## 1. System Overview & Stack Choices
*Keep v1 boring and reliable. Every major choice needs a short Architecture Decision Record in `docs/decisions/`.*

- **Frontend:** 
- **Backend / API:** 
- **Database & Storage:** 
- **Auth:** 
- **Hosting / Deployment:** 
- **Analytics & Error Tracking:** 
- **External APIs:** 

### Linked Decision Records (ADRs)
- [ ] `docs/decisions/001-...md` *(e.g., Stack & hosting choice)*
- [ ] `docs/decisions/002-...md` *(e.g., Book metadata API choice)*
- [ ] `docs/decisions/003-...md` *(e.g., Auth / data isolation model)*

## 2. Core Data Model
*List only the entities/tables needed for v1, their key fields, ownership/auth foreign keys, and constraints (e.g., uniqueness, cascade delete).*

```text
Entity: ...
- id
- owner_id (enforces authorization boundary)
- ...
```

## 3. API / Interface Contracts
*List the key operations the frontend performs and what happens on error.*

| Action | Auth Required? | Inputs | Outputs / Side Effects | Failure Handling |
| :--- | :--- | :--- | :--- | :--- |
| | | | | |

## 4. Vertical Slices (Shippable GitHub Issues)
*Never build "all backend first, then all frontend." Slice end-to-end user value so you have a working, deployable app after Slice 1.*

- [ ] **Slice 1 (Walking Skeleton):** Deployable app live on public URL + health check + basic shell.
- [ ] **Slice 2 (Core Loop):** 
- [ ] **Slice 3 (Unhappy Paths + Security/Rate Limits):** 
- [ ] **Slice 4 (Instrumentation + Polish + Launch Readiness):** 

---

## Pre-Submission Self-Check
- [ ] Did I write at least 2 real ADRs in `docs/decisions/` comparing real alternatives?
- [ ] Does every table/entity enforce ownership/authorization and clean account deletion?
- [ ] Is Slice 1 deployable to a live URL from day one?
- [ ] Did I avoid over-engineering (no microservices, no premature optimization)?

---

## 4-Hat Review Sign-Off Log

| Review Round | Date | VP Product | Staff Eng | Legal/Privacy/T&S | Data Science | Blockers / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Round 1 | — | — | — | — | — | Blocked on Gate 3 |
