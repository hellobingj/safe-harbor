# Study Family — Library App (L6 PM Portfolio Project)

> **Live Demo:** *(Pending v1 deployment — Gate 5)*  
> **Project Status:** Pre-code discovery (Hard-Gated by the L6 Principal IC PM System)

*(Once v1 ships, replace this line with a 20-second GIF or screenshot of the live app.)*

---

## Why This Repo Exists

This project is built as real-world proof of **L6 / Principal IC Product Management** discipline—not just shipping code, but proving problem framing, ruthless scope cuts, cross-functional risk management (Legal/COPPA, Security, Infra, Unit Economics), architectural trade-offs, and evidence-backed iteration.

No application code is written until **Gates 1–4** pass an adversarial 4-Hat Review (**VP of Product**, **Staff Engineer**, **Legal/Privacy/Trust & Safety**, **Data Science**).

---

## Product Artifact Trail (The Receipts)

| Stage | Artifact | Focus |
| :--- | :--- | :--- |
| **Playbook** | [`docs/pm-playbook/L6-PM-PLAYBOOK.md`](docs/pm-playbook/L6-PM-PLAYBOOK.md) | L6 rubric, invisible XFN checklist, GitHub portfolio & audience playbook |
| **Gate 1** | [`docs/gates/01-opportunity-brief.md`](docs/gates/01-opportunity-brief.md) | Target user, acute pain, status quo failures, wedge, kill criteria |
| **Gate 2** | [`docs/gates/02-v1-prd.md`](docs/gates/02-v1-prd.md) | Core user journey, unhappy paths, ruthless Non-Goals, North Star + Guardrails |
| **Gate 3** | [`docs/gates/03-xfn-premortem.md`](docs/gates/03-xfn-premortem.md) | Legal/COPPA/GDPR/IP, Security/Auth/Abuse, Unit Economics & Cost Caps |
| **Gate 4** | [`docs/gates/04-tech-spec-and-slices.md`](docs/gates/04-tech-spec-and-slices.md) | Data model, stack ADRs, shippable vertical slices |
| **Gate 5** | [`docs/gates/05-launch-and-teardown.md`](docs/gates/05-launch-and-teardown.md) | Real-user metrics, qualitative evidence, brutal post-mortem → v2 |
| **Decisions** | [`docs/decisions/`](docs/decisions/000-adr-template.md) | Architecture & Product Decision Records (ADRs) |

---

## Forcing Functions Built Into This Repo

- **AI Coach Skill (`l6-pm-coach`):** Refuses to write app code before Gates 1–4 pass and runs a 4-Hat Adversarial Review on every draft.
- **Automated Gate Checker:** Run `./scripts/check-gates.sh` anytime to see live gate status.
- **Git Pre-Commit Hook:** Run `./scripts/install-hooks.sh` to mechanically block committing code files until Gates 1–4 are marked `PASSED (L6 BAR)`.
- **GitHub Issue & PR Templates:** Every issue requires acceptance criteria + non-goals; every PR requires security, unhappy-path, and rollback verification.

---

## Case Study Summary *(Filled in as Gates Pass)*

### 1. Problem & Target User
*(Populated after Gate 1 passes.)*

### 2. Key Product Decisions & Trade-Offs
*(Populated after Gates 2–4 pass.)*

### 3. Real-World Results & What Changed in v2
*(Populated after Gate 5 passes.)*
