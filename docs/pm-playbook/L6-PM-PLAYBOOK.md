# L6 Principal IC PM Playbook & Training System

This playbook is your permanent reference and forcing function for building products at the **Google L6 (Staff) / Meta IC6** Product Manager bar.

---

## 1. What Separates an L6 IC PM from an Average (L4/L5) PM

| Dimension | Average PM (L4/L5) | Elite IC PM (L6 / Principal) |
| :--- | :--- | :--- |
| **Problem Framing** | Jumps to features/UI ("let's build a library app with barcode scanning"). | Proves an acute, recurring user pain, names the exact segment, and explains why current workarounds fail. |
| **Scope & Strategy** | Adds "nice-to-have" features to satisfy everyone. | Ruthlessly cuts 80% of good ideas and defends **Explicit Non-Goals** from first principles. |
| **Cross-Functional Risk** | Waits for Legal, Security, or Eng to flag blockers right before launch. | Surfaces legal, privacy, security, abuse, and unit-economics landmines *before* code is written. |
| **Metrics** | Tracks vanity numbers (signups, page views). | Defines a North Star, leading input metrics, **Counter-Metrics (Guardrails)**, and an explicit **Kill/Pivot threshold**. |
| **Technical Depth** | Treats engineering as a black box ("just add AI/sync"). | Understands data models, auth boundaries, latency, failure modes, and build-vs-buy trade-offs. |
| **Written Leverage** | Long, vague docs full of buzzwords. | Crisp 1-pagers where every sentence forces a decision. |

---

## 2. The Operating Contract (How You Force Yourself to Improve)

1. **Hard Gate Rule (No Code Before Gate 4 Passes):**
   No application code is written or committed until Gates 1–4 each have `STATUS: PASSED (L6 BAR)`. Enforced both by your AI coach (`l6-pm-coach` skill) and mechanically by `scripts/check-gates.sh` + git pre-commit hook.
2. **You Write First—Always:**
   Never ask AI to invent your problem statement, strategy, non-goals, or trade-offs. Draft your own raw bullets first. AI's job is to **interrogate, grade, and expose blind spots**, not think for you.
3. **4-Hat Adversarial Review:**
   Every gate artifact is reviewed from four adversarial perspectives before sign-off. All four hats must reach **L6 Bar** to advance.
4. **Everything Lives in GitHub:**
   Every passed gate, decision record (ADR), and post-launch teardown lives in `docs/`. Your repo becomes proof of *judgment*, not just code.

---

## 3. The 5 Mandatory Gates

| Gate | File | What Must Be Proven |
| :--- | :--- | :--- |
| **Gate 1** | `docs/gates/01-opportunity-brief.md` | Specific persona, hair-on-fire pain, status quo failure, structural wedge, falsifiable hypothesis + kill criteria. |
| **Gate 2** | `docs/gates/02-v1-prd.md` | End-to-end happy path + top unhappy/edge paths, ruthless Non-Goals, North Star + guardrail metrics. |
| **Gate 3** | `docs/gates/03-xfn-premortem.md` | Legal/Privacy/COPPA/IP, Security/Auth/Abuse, Infra/Unit Economics/Cost Caps, failure modes & incident plan. |
| **Gate 4** | `docs/gates/04-tech-spec-and-slices.md` | Core data model, build-vs-buy ADRs (`docs/decisions/`), vertical slices mapped to GitHub Issues. *(Code starts only after this.)* |
| **Gate 5** | `docs/gates/05-launch-and-teardown.md` | Live deployment, real instrumentation, feedback from real users, brutal post-mortem → evidence-backed v2 plan. |

---

## 4. The 4-Hat Adversarial Review Rubric

Every gate submission is graded on each hat as **`Below Bar`**, **`L4/L5`**, or **`L6 Bar`**.

### Hat 1: VP of Product (Strategy & Scope)
- **Passes L6 if:** Problem is razor-sharp, user segment is narrow enough to win, Non-Goals are painful but disciplined, and the wedge is structural (not "better UI").
- **Auto-Fail Red Flags:** "Everyone / all families / all readers"; solution disguised as a problem; no explanation of why existing tools (Goodreads, Libby, Libib, Notion, a spreadsheet) fail; no kill criteria.

### Hat 2: Staff Engineer (Architecture, Edge Cases & Economics)
- **Passes L6 if:** Unhappy paths (offline, failed API, duplicate/missing data, slow network) are handled, data model fits the core job cleanly, build-vs-buy choices avoid reinventing wheels, and cost per user has a hard ceiling.
- **Auto-Fail Red Flags:** Hand-waving complex infra ("real-time sync", "AI recommendations") in v1 without cost/latency analysis; unbounded third-party API usage with no rate limit or spending cap.

### Hat 3: Legal, Privacy & Trust/Safety Counsel
- **Passes L6 if:** Data minimization is applied, user deletion/export is designed in, minors/family rules are explicitly addressed (**COPPA** if under 13), third-party metadata/image licensing (e.g., book covers, ISBN APIs) is checked, and authorization boundaries prevent cross-account data leaks.
- **Auto-Fail Red Flags:** Storing children's personal data without a COPPA plan; scraping copyrighted data/images without checking ToS; committing secrets/keys; ignoring multi-user permission boundaries (IDOR).

### Hat 4: Data Science (Metrics & Falsifiability)
- **Passes L6 if:** Primary metric measures real user value delivered (not logins), every primary metric has a **Counter-Metric (Guardrail)**, event tracking is specified *before* launch, and success/kill thresholds are concrete numbers.
- **Auto-Fail Red Flags:** Vanity metrics (downloads, pageviews); unfalsifiable goals ("users like it"); no guardrail metric to catch regressions or gaming.

---

## 5. The "Invisible Checklist" (What Most PMs Miss)

Run through this before shipping any product or major feature:

### Legal & Compliance
- [ ] **Minors (COPPA / GDPR-K):** Are children under 13 (US) or 16 (EU) using this or having data stored about them? If yes: minimize/avoid PII, require parent-owned accounts, never run behavioral ad tracking.
- [ ] **Privacy Rights (GDPR / CCPA):** Can a user delete their entire account + data cleanly? Do you have a plain-English Privacy Policy and Terms of Service?
- [ ] **IP & Licensing:** What are the exact Terms of Service for your book metadata/cover APIs (Open Library, Google Books, ISBNdb)? What open-source license is on your repo (e.g., MIT)?

### Security & Trust
- [ ] **Authorization (Not Just Authentication):** Can User A read/modify User B's or Family B's library by guessing an ID (IDOR)? Enforce row-level / ownership checks server-side.
- [ ] **Secrets Hygiene:** Zero API keys, DB credentials, or tokens in code or git history (`.env` in `.gitignore`).
- [ ] **Abuse & Rate Limiting:** What stops bots from spamming signups, uploading huge files, or draining your API/AI quota overnight?

### Infrastructure & Unit Economics
- [ ] **Cost per Active User:** Estimate monthly infra + API cost at 100, 1,000, and 10,000 users. Set hard billing alerts / spending caps.
- [ ] **Failure Modes:** What happens when the external book API is down, returns garbage, or rate-limits you? Does the app degrade gracefully?
- [ ] **Observability & Rollback:** Error logging (e.g., Sentry), basic analytics, and a clear way to roll back a bad deploy.

### Go-to-Market & Operations
- [ ] **Time to First Value (TTFV):** Can a brand-new user experience the core value in under 60 seconds with zero tutorial?
- [ ] **Feedback Loop:** Is there a dead-simple "Report bug / Give feedback" path inside the app?

---

## 6. GitHub Portfolio & Audience Playbook (Turning Work into Evidence)

**Core Rule:** GitHub is your **receipts**, not your megaphone. People discover your *story* or *live product* elsewhere, then click GitHub to verify your depth.

### Making Your GitHub Public & Hiring-Manager Ready
1. **Audit before flipping to Public:** Confirm zero API keys, personal emails/data, or private secrets exist in files *or git history*.
2. **Deploy Live:** Use free tiers (Vercel, Netlify, Cloudflare Pages, Render). Put the live URL in the repo's **About** panel (top-right gear icon on GitHub). Hiring managers click live URLs; they rarely run `npm install`.
3. **Make `README.md` a PM Case Study:**
   - Live demo link + 20-second GIF/screenshot at the very top.
   - Problem & Target User (2–3 crisp sentences).
   - Product Decisions & Trade-offs (link directly to `docs/gates/` and `docs/decisions/`).
   - Real-World Evidence (user feedback, metrics, what changed in v2).
4. **Upgrade Your GitHub Profile:** Pin your top 3–6 repos and create a public repo matching your exact username (`<username>/<username>`) with a `README.md` bio framing you as a builder PM.

### Building an Audience & Getting Real Users ("Build in Public")
- **Don't build a custom blog first.** Publish where your audience already lives:
  - **For PM hiring managers & peers:** LinkedIn (highest leverage for PM roles) or Substack (deep case studies). Share honest teardowns of your *decisions*, not generic launch announcements:
    - *"I'm building a library app from scratch. Here are the 4 legal/privacy/cost traps I caught in my pre-mortem before writing code."*
    - *"I launched v1 to 15 real users. Nobody used my favorite feature—here's the data and how I cut it in v2."*
  - **For real users (Product Validation):** Niche communities where the pain lives (parenting/reading/homeschool subreddits, Discords, local groups, Product Hunt, *Show HN*). Lead with the **problem solved + live app**, never "check out my GitHub."
- **The Evidence Loop:** Ship tiny v1 → get 10–20 real users → talk to them & check metrics → document the *before → evidence → decision → after* in `docs/gates/05-launch-and-teardown.md` and share the lesson publicly.

---

## 7. How to Start Any Fresh Chat Without Losing Context

Whenever you start a new conversation, paste this prompt:

> Use the `l6-pm-coach` skill. Check my current gate progress in `docs/gates/` (run `./scripts/check-gates.sh`), and review my draft in `docs/gates/0X-...md` at the L6 Principal IC PM bar with all 4 hats. Do not write code or draft my answers for me.
