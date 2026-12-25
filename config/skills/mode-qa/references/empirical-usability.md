# Empirical Usability Testing Protocol

Methodologically rigorous protocol for designing, moderating, analyzing, and reporting **Empirical Usability Testing**—combining quantitative behavioral metrics (**Task Completion Rate**, **Time-on-Task**, **Misclick/Error Rate**, **SUS**, **SEQ**) with qualitative insights (**Think-Aloud**, **Cognitive Walkthrough**).

> For heuristic UI inspection (21 Laws of UX) and live WCAG/DOM audits without human participants, cross-reference [`antislop-ui/SKILL.md`](file:///C:/Users/Luthfi/.gemini/config/skills/antislop-ui/SKILL.md) and [`antislop-ui/reference/laws-of-ux.md`](file:///C:/Users/Luthfi/.gemini/config/skills/antislop-ui/reference/laws-of-ux.md).

---

## Table of Contents
- [1. Workflow & Method Selection](#1-workflow-method-selection)
- [2. 8-Point Study Design](#2-8-point-study-design)
- [3. Operational Metric Definitions](#3-operational-metric-definitions)
- [4. Task Scenario Design](#4-task-scenario-design)
- [5. Moderated Session & Think-Aloud Protocol](#5-moderated-session-think-aloud-protocol)
- [6. Cognitive Walkthrough (Expert / Participant-Free)](#6-cognitive-walkthrough-expert-participant-free)
- [7. Data Schema, Cleaning & Statistical Analysis](#7-data-schema-cleaning-statistical-analysis)
- [8. Reporting Structure & Integrity](#8-reporting-structure-integrity)
- [9. Quick Checklist](#9-quick-checklist)

## 1. Workflow & Method Selection

| Stage | Primary Goal | Sections |
| :--- | :--- | :--- |
| Planning | Scope study design, sample size, success thresholds | §2, §3, §4 |
| Preparation | Author goal-based task scenarios, moderator script, consent & questionnaires | §5, §6, §7 |
| Execution | Moderate sessions neutrally or run expert Cognitive Walkthrough | §6, §8 |
| Analysis | Clean data, compute CI/SUS/stats, code verbal observations | §9, §10 |
| Reporting | Separate observed facts from interpretations, quantify uncertainty | §11, §12 |

### Method Selection Matrix

| Objective | Primary Method | Complementary Method |
| :--- | :--- | :--- |
| Discover usability issues early | Think-Aloud, Cognitive Walkthrough | Per-task SEQ |
| Measure objective performance | Task Completion Rate, Time-on-Task, Error/Misclick Rate | SUS |
| Measure global perceived ease | SUS | SEQ, post-test interview |
| Compare two designs/versions | TCR, ToT, SUS (between- or within-subjects) | Think-Aloud |
| Evaluate without participants | Expert Cognitive Walkthrough | Heuristic Evaluation (`antislop-ui`) |

- **Formative studies (find & fix issues):** Think-Aloud with **5–8 participants** per user segment, fast iteration.
- **Summative studies (benchmark/compare):** Quantitative metrics with **≥ 20 participants** (or **≥ 30 per group** for comparisons) to keep confidence intervals narrow.
- Never extrapolate formative sample claims into summative statistics (5 users cannot prove *"90% task success"*).

---

## 2. 8-Point Study Design

1. **Research Questions & Hypotheses:** Concrete questions (e.g., *"Can first-time operators complete stock-in without assistance?"*).
2. **Participant Profile & Recruitment:** Inclusion/exclusion criteria and domain experience; exclude developers, designers, and close stakeholders.
3. **Experimental Design:** Within-subjects (requires task/condition **counterbalancing**) vs. between-subjects.
4. **Task List (§4)** with pre-registered success/failure criteria.
5. **Pre-Registered Thresholds (§3):** Define target metrics *before* viewing test data to avoid post-hoc bias.
6. **Environment & Hardware:** Moderated/unmoderated, remote/in-person, device, viewport, build version.
7. **Ethics & Informed Consent:** Voluntary withdrawal, data anonymization, screen/audio recording consent, data retention; clarify *"we test the product, not you."*
8. **Pilot Test:** Run 1–2 pilot sessions to validate task wording, timing, and recording. Exclude pilot data from final analysis.

---

## 3. Operational Metric Definitions

### 3.1 Task Completion Rate (TCR)

- **Binary scoring:** `1` if the participant reaches the verified end-state unassisted, `0` otherwise. Optionally track graded tiers separately (*unassisted success*, *assisted success*, *fail*, *give-up*, *timeout*).
- **Formula:** `TCR = (successful participants / attempting participants) × 100%`.
- **95% Confidence Interval:** Use **Adjusted Wald (Agresti-Coull)** for small samples rather than standard Wald:
  - `z = 1.96` (95% CI)
  - `p_adj = (x + z²/2) / (n + z²)`
  - `n_adj = n + z²`
  - `CI = p_adj ± z × sqrt(p_adj × (1 - p_adj) / n_adj)`
- **Context anchor:** Cross-industry average task completion is ~78%—use only as rough context, never a replacement for study-specific targets.

### 3.2 Time-on-Task (ToT)

- **Timer boundaries:** Start when the participant finishes reading the task and initiates action; stop when they declare completion or reach the target state (keep consistent across all sessions).
- Compute efficiency using **successful tasks only**; report failed-task durations separately.
- **Think-Aloud contamination rule:** Do not treat ToT from *concurrent* think-aloud sessions as pure efficiency benchmarks because verbalization slows performance. Use retrospective think-aloud or silent timing runs when speed is a primary KPI.
- **Statistics:** Time data is right-skewed—report **median** and **geometric mean** (`exp(mean(ln(t)))`) with log-scale CIs, not arithmetic mean alone. Predefine per-task timeouts and score timeouts as failures. Compare against an expert baseline when available.

### 3.3 Misclick Rate & Error Rate

Keep three distinct concepts separate:
- **Misclick:** Clicking a non-interactive element or outside the intended target (e.g., mistaking text for a button).
- **Action Error:** Deviating from a valid path in a way that delays or blocks completion (wrong menu, invalid field entry). Classify as **slip** (right intent, wrong execution) vs. **mistake** (flawed mental model).
- **Task Failure:** Failing to reach the goal (captured by TCR).

Formulas:
- `Error Rate per Task = total errors / participants`
- `Error Rate per Opportunity = total errors / (participants × error opportunities per task)`
- `Misclick Rate = misclicks / total clicks` (or misclicks per participant per task)

Define the error taxonomy before coding; for multi-coder reliability, double-code a subset and verify **Cohen's kappa ≥ 0.6**. Track behavioral friction signals: backtracking, rage clicks, repeated searches, and help button clicks.

### 3.4 System Usability Scale (SUS)

Standard 10-item 5-point Likert questionnaire (`1 = Strongly Disagree` to `5 = Strongly Agree`; odd items positively worded, even items negatively worded). Administer **after all tasks finish** and **before** post-test debriefing; require all 10 items answered.

- **Exact Per-Participant Scoring:**
  - Odd items (`1, 3, 5, 7, 9`): `contribution = score - 1`
  - Even items (`2, 4, 6, 8, 10`): `contribution = 5 - score`
  - `SUS = (sum of 10 contributions) × 2.5` → range `0–100`.
- **Study Score:** Mean SUS across participants with 95% t-distribution CI.
- **Interpretation:** Global average is **~68**. Bangor adjective anchors: `~51 = OK`, `~71–73 = Good`, `~85 = Excellent`, `≥90 = Best Imaginable`. Sauro-Lewis grade anchor: `68 ≈ 50th percentile`, `≥80.3 ≈ A`.
- **Rules:** SUS is **not a percentage** (write *"SUS score 72 on 0–100 scale"*, never *"72%"*). SUS measures global perception only—never cite SUS as root-cause diagnosis for a specific UI defect.

### 3.5 Complementary Metrics

- **SEQ (Single Ease Question, 1–7):** Administered immediately after each task (*"Overall, how easy or difficult was this task?"*; rough benchmark ~5.5).
- **Nielsen Severity Rating (0–4):** `0` not a problem, `1` cosmetic, `2` minor, `3` major (high priority), `4` catastrophic (release blocker)—combining frequency, impact, and persistence.
- **Step/Click Efficiency:** Actual steps/clicks divided by optimal path.

---

## 4. Task Scenario Design

- Write **goal-based scenarios**, never UI instructions (*Bad:* `"Click Profile then Change Password"`; *Good:* `"You suspect unauthorized account access; update your password."`).
- Avoid echoing exact UI labels that leak the answer.
- Provide realistic seed data (IDs, names, test codes) and an unambiguous, verifiable end-state.
- Target **5–8 tasks** per 45–60 minute session; start with a simple warmup task, avoid placing critical tasks dead-last (fatigue bias), and counterbalance order across participants.

```text
Task ID: T1
Scenario (read by participant): ...
Provided Seed Data: ...
Optimal Path (min steps/clicks): ...
Success Criteria: ...
Failure / Give-Up Criteria: ...
Timeout: ... minutes
Expected Friction / Error Hotspots: ...
```

---

## 5. Moderated Session & Think-Aloud Protocol

### 5.1 60-Minute Session Agenda

1. **Opening (5 min):** Welcome, emphasize product-not-user framing, confirm consent, start recording.
2. **Background (5 min):** Role, domain familiarity, primary device.
3. **Think-Aloud Warmup (3 min):** Neutral non-product practice task.
4. **Task Execution (25–30 min):** Present tasks one by one; capture SEQ after each task.
5. **SUS Questionnaire (3 min):** Completed silently before discussion.
6. **Post-Test Debrief (8 min):** Top friction points, positive highlights, desired improvements.
7. **Wrap-Up:** Thank participant, confirm anonymized quote consent.

### 5.2 Neutral Moderation Rules

- Never explain UI behavior, hint at answers, or react emotionally to success/failure.
- Replace leading questions (*"Was that button clear?"*) with open probes (*"What did you expect to happen?"*).
- If silent > ~10s during Think-Aloud, prompt neutrally: *"What are you thinking right now?"*
- If asked for help: *"Please try what you would normally do."* Terminate and score as failed upon timeout or severe frustration; log every moderator intervention with timestamp.

### 5.3 Think-Aloud Variants & Coding

- **Concurrent Think-Aloud (CTA):** Reveals real-time cognitive friction; invalidates pure speed benchmarking.
- **Retrospective Think-Aloud (RTA):** Participant narrates screen replay after silent task execution; preserves clean ToT metrics.
- Code transcripts by event (`confusion`, `unmet expectation`, `label misinterpretation`, `effortless discovery`, `emotional reaction`, `feature request`) anchored to `(task_id, screen, timestamp)`. Always separate **observed behavior**, **interpretation**, and **concrete design fix**.

---

## 6. Cognitive Walkthrough (Expert / Participant-Free)

Use when real users are unavailable or to audit first-time learnability before user testing.

1. Define target persona & baseline domain knowledge.
2. Select core tasks and document the **exact ideal action sequence** and screens.
3. Assemble 2–4 evaluators (mixed design/engineering/domain perspectives).
4. Evaluate every step against four questions (or streamlined two: *Will the user know what to do?* and *Will they know it worked?*):
   - **Q1 (Intent):** Will the user try to achieve the right effect?
   - **Q2 (Visibility):** Will the user notice the correct control is available?
   - **Q3 (Association):** Will the user associate the label/icon with the intended effect?
   - **Q4 (Feedback):** After acting, will the user perceive progress toward the goal?

Record: `| Task | Step | Q1 | Q2 | Q3 | Q4 | Failure Story | Severity (0–4) | Proposed Fix |`.
Every `"No"` **must** include a plausible **failure story**; unsupported `"No"` entries are invalid. Label all Cognitive Walkthrough outputs as **expert hypotheses** pending empirical validation.

---

## 7. Data Schema, Cleaning & Statistical Analysis

### 7.1 Raw Data Schema

Per-task table:
`participant_id, condition, task_id, success_0_1, time_sec, error_count, misclick_count, total_clicks, assisted_0_1, seq_1_7, notes`

Per-participant SUS table:
`participant_id, condition, sus_1 ... sus_10`

- **Data hygiene:** Never drop outliers without a documented procedural cause (e.g., crash, misunderstood task); report sensitivity analysis with and without outliers. Flag missing SUS items or straight-lining (`all 3s` / `all 5s`).

### 7.2 Statistical Test Selection

Always report **effect sizes** (Cohen's `d` / Hedges' `g` / proportion difference) and **95% CIs**, not p-values alone. Apply Holm/Bonferroni correction for multiple comparisons or label findings exploratory.

| Comparison | Data Type | Recommended Test |
| :--- | :--- | :--- |
| TCR vs. target threshold | Binary | Adjusted Wald CI; exact binomial test for small `n` |
| TCR between two groups | Binary | Chi-square, or Fisher's exact test (`expected < 5`) |
| TCR within-subjects | Paired binary | McNemar's test |
| ToT between two groups | Continuous (skewed) | t-test on `ln(time)`, or Mann-Whitney U |
| ToT within-subjects | Continuous (skewed) | Paired t-test on `ln(time)`, or Wilcoxon signed-rank |
| Error / misclick counts | Count | Poisson / negative binomial, or Mann-Whitney U |
| SUS vs. 68 benchmark | Continuous | One-sample t-test + 95% CI |
| SUS between two groups | Continuous | Welch's t-test or Mann-Whitney U |
| SUS correlation w/ TCR/ToT | Continuous/ordinal | Spearman rank correlation |

**Computation Rule (Windows / Local Execution):** When analyzing raw participant CSV/JSON data, compute all scores, CIs, and statistics programmatically using Python—prefer standard library (`csv`, `math`, `statistics`) as a zero-dependency baseline when `pandas`/`scipy` are not installed. Never estimate statistics manually.

---

## 8. Reporting Structure & Integrity

1. Executive Summary (key findings, ≤ 5 lines)
2. Objectives & Research Questions
3. Methodology (participants, devices, tasks, procedure, operational metrics)
4. Quantitative Results: TCR (`95% CI`), Median/Geom-Mean ToT, Error/Misclick, SEQ, SUS
5. Qualitative Results: Coded themes with anonymized quotes
6. Prioritized Issue Backlog (`Severity × Frequency`) with concrete fixes (e.g., *"Rename 'Process' to 'Pay Now' and place below order summary"*, never *"improve navigation"*)
7. Positive Findings (what worked well)
8. Study Limitations (small-`n` CI width, Hawthorne effect, CTA timing impact, prototype vs. production, Cognitive Walkthrough as non-empirical)
9. Appendix (moderator script, tasks, raw anonymized dataset)

Never fabricate participant scores, quotes, or test outputs. If empirical data has not yet been collected, output only study plans/templates and explicitly label any illustrative numbers as `[SYNTHETIC EXAMPLE]`.

---

## 9. Quick Checklist

- [ ] Goals, research questions, and target thresholds defined before data collection
- [ ] Tasks are goal-oriented, leak-free, with verifiable end-states and counterbalanced order
- [ ] Consent, recording permissions, and 1–2 excluded pilot sessions completed
- [ ] Neutral moderation maintained; all hints/timeouts logged with timestamps
- [ ] SUS computed via `(odd - 1) + (5 - even)` × `2.5` and administered before debrief
- [ ] Adjusted Wald CI (TCR) and median/log-scale stats (ToT) computed programmatically
- [ ] Facts separated from interpretations; limitations and non-empirical caveats disclosed
