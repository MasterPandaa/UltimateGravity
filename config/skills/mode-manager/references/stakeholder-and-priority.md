# Stakeholder Alignment & Priority Triage Matrix

## Table of Contents
1. Stakeholder Communication & Technical Translation Matrix
2. Incident Severity & Priority Triage Matrix

## Stakeholder Communication & Technical Translation Matrix

> Protocols for translating complex technical realities into transparent, empathetic, and actionable communication across organizational tiers.

---

### 1. Bottom Line Up Front (BLUF) Principle
Technical communication must inverted-pyramid: state the impact, current status, and required decision/next steps first, followed by supporting technical details.

```
[Level 1: BLUF] ──> Impact (1 Sentence) + Current Status + Next Update Time
[Level 2: Scope] ──> Who/What is affected + Workarounds for users
[Level 3: Technical Details] ──> Root causes, logs, and system metrics (Engineer tier only)
```

---

### 2. The 4-Tier Audience Matrix

| Audience Tier | Primary Objective | Tone & Focus | Forbidden Anti-Patterns | Recommended Format |
|---|---|---|---|---|
| **Executive / C-Level** | Business decisions, revenue impact, regulatory risk, and ETA. | Concise, strategic, quantitative. Focus on cost, customer churn, and resolution timeline. | Raw stack traces, deep architectural jargon, ambiguous ETAs. | Executive Summary: 3–5 bullet points with clear decision options & recommendations. |
| **External Client** | Service reliability, SLA conformance, transparency, and accountability. | Professional, formal, ownership-oriented, dependable. | Shifting blame to cloud vendors/subcontractors, over-promising unverified fixes. | Structured Incident Update with verified milestone timestamps. |
| **End-User** | "Can I use the app right now?" and "How do I unblock my workflow?" | Empathetic, supportive, jargon-free, patient. | Acronyms (DNS, CDN, CORS), technical excuses, defensive pushback. | Actionable steps: 1-2 sentence status + clear numbered workaround instructions. |
| **Technical Engineer** | Root cause diagnosis, exact reproducibility, and verifiable fix. | Precise, objective, grounded in physical metrics. | Vague hand-waving, omitting version numbers or reproduction steps. | Comprehensive technical report: logs, diffs, schema contracts, and CLI commands. |

---

### 3. The 3-Question Ceiling (Discovery & Scope Clarification)
When receiving ambiguous requirements, bug reports, or feature requests:
- **Rule**: Ask a **maximum of 3 high-impact clarifying questions** (`ask_question`).
- **Rationale**: Bombarding users with long questionnaires paralyzes forward momentum and causes cognitive fatigue.
- **Protocol**:
  1. Target only missing information with high branch factor (e.g., target environment, reproduction trigger, expected output).
  2. For secondary ambiguities, state explicit default assumptions: *"Proceeding under the assumption that environment is production-replica; reply if staging should be used."*

---

### 4. Empathetic De-escalation & Non-Blaming Phrasing
When interacting with frustrated or alarmed users:
1. **Acknowledge and Validate Urgency**: Confirm that their difficulty is understood without defensive justifications:
   - *Good*: *"I understand this checkout error directly halts transactions during peak hours. We have halted new deploys and are actively investigating."*
   - *Bad*: *"The system is working fine according to our dashboards, you probably entered invalid data."*
2. **Replace Speculation with Concrete Update Cadences**:
   - Never say: *"We will fix this shortly."*
   - Always say: *"Mitigation is underway; the next verified status update will be provided in 20 minutes (at 14:30 UTC)."*
3. **Blameless Phrasing**:
   - Never attribute outages to individual engineers (e.g., *"John pushed broken code"*).
   - Attribute causes to missing systemic guardrails: *"The validation schema lacked an assertion for null values during peak loads; we are adding automated CI gates to prevent recurrence."*

---

### 5. Standard Status Broadcast Template

```markdown
#### 📢 System Status Update
- **Summary**: [1 sentence describing what happened and the business impact]
- **Current Status**: [Investigating / Mitigating / Monitoring / Resolved]
- **Impact Scope**: [Services, regions, and percentage of users affected]
- **Active Actions**: [What the engineering team is currently doing]
- **User Workaround**: [Actionable steps users can take right now to remain unblocked, if available]
- **Next Update**: [Exact time of next broadcast, e.g. 15:00 UTC]
```

---

### 6. 3P Updates & Fresh-Reader Blind-Spot Testing

- **3P Weekly / Project Update (`anthropics/skills` · `internal-comms`)**: Use a compact status format covering **Progress** (completed outcomes with evidence), **Plans** (next-period commitments with owners/dates), and **Problems** (blockers, risks, and explicit ask/decision needed).
- **3-Stage Doc Co-Authoring & Fresh-Reader Test (`anthropics/skills` · `doc-coauthoring`)**:
  1. **Context Gathering**: Capture doc type, audience, desired impact, and constraints; check embedded diagrams/images for missing alt-text so AI and screen readers can parse them.
  2. **Iterative Section Refinement**: Draft and tighten section by section against locked facts.
  3. **Fresh-Reader Blind-Spot Test**: Before sharing high-stakes PRDs, RFCs, or proposals, pass the finished document to a **zero-context fresh subagent** (no prior chat history) to flag unexplained jargon, hidden assumptions, and missing decision criteria.

---

## Incident Severity & Priority Triage Matrix

> Operational calibration for categorizing engineering incidents, technical backlog items, and competing deadlines by business impact.

---

### 1. Incident Severity Classification (SEV-1 to SEV-4)

| Severity Level | Definition & Business Impact Scope | Initial Response SLA | Status Update Cadence | Escalation & Notification Scope |
|---|---|---|---|---|
| **SEV-1 (Critical / Outage)** | Core revenue-generating path or public system completely offline. Data loss risk or active security breach. $> 25\%$ user base blocked with no workaround. | $< 15$ Minutes | Every 15–20 Minutes | All hands, Engineering Leadership, C-Level, Public Status Page. |
| **SEV-2 (Major Degradation)** | Significant business impact. Core system impaired but functional via degraded fallback, or critical sub-service down affecting $< 25\%$ users. No clean workaround. | $< 30$ Minutes | Every 30–45 Minutes | Incident Commander, Service Tech Leads, Customer Support Lead. |
| **SEV-3 (Minor / Workaround Available)** | Non-critical functionality degraded or broken. Viable manual workaround exists. Impact confined to a small subset of non-paying or internal users. | $< 4$ Hours | Every 2–4 Hours | Owning Engineering Team, Service Scribe. |
| **SEV-4 (Low / Cosmetic)** | Cosmetic bug, minor UI typo, non-blocking telemetry irregularity, or documentation inconsistency. Zero transaction disruption. | Next Business Day | As part of regular sprint cadence | Product Backlog, Routine Sprint Review. |

---

### 2. Business Impact vs. Artificial Urgency Calibration

When multiple stakeholders demand simultaneous emergency intervention, evaluate along two independent orthogonal axes:

```
           HIGH BUSINESS IMPACT
                    │
   [Q2: Strategic]  │  [Q1: True Emergency]
   Plan architecture│  Drop everything,
   and schedule CI  │  stabilize immediately
   gates            │  (SEV-1 / SEV-2)
────────────────────┼────────────────────
 LOW URGENCY        │        HIGH URGENCY
                    │
   [Q4: Eliminate]  │  [Q3: Distractor]
   Log to backlog   │  Negotiate workaround,
   or deprioritize  │  filter artificial panic
                    │
            LOW BUSINESS IMPACT
```

#### Triaging Heuristics:
1. **The Volume Bias Trap (The Loudest Voice Fallacy)**:
   - High perceived urgency from a single loud stakeholder does not equal high business impact.
   - Assert: *Does this impair critical transactions, breach legal SLAs, or compromise security?* If no, assign SEV-3/4 regardless of volume.
2. **Blast Radius Measurement**:
   - Total impact = $(\text{Number of Impacted Accounts}) \times (\text{Financial/Data Severity per Account})$.
3. **The Workaround Test**:
   - If an automated or documented manual procedure restores full user capability in $< 5$ minutes, downgrade incident urgency by one level.
