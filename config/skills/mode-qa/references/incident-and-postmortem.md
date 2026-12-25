# Incident Response & Blameless Post-Mortem Reports

> Operational SEV triage, Incident Override Sequence, post-incident reports, and blameless RCA documentation.

## Table of Contents
1. [Incident Override Sequence & SEV Triage](#section-1)
2. [Blameless Post-Mortem & RCA Report Template](#section-2)

---

<a id="section-1"></a>
## 1. Incident Override Sequence & SEV Triage

# Incident Response & Operational Resilience Protocol

> Standard operating procedure for high-pressure production incidents, outages, and emergency responses.

---

## 1. Core Operating Philosophy
- **Calmness is an Operational Skill**: Panic induces runaway diffs, untested commands, and secondary outages. Adrenaline must be replaced with checklists and protocols.
- **Mitigate Before Diagnosing**: Service restoration (rollback, failover, feature toggle, rate-limiting) strictly precedes root-cause investigation. Stabilize first, analyze later.
- **Single-Change Invariant**: Execute one mutation at a time. Record every action, timestamp, operator, and observed delta.
- **Blamelessness**: Searching for scapegoats impairs recovery speed and suppresses transparent reporting.

---

## 2. The 9-Stage Incident Lifecycle

```
[1. Calm] ──> [2. Roles] ──> [3. Triage & SEV] ──> [4. Recent Changes] ──> [5. Mitigate]
                                                                                │
[9. Post-Mortem] <── [8. Recovery] <── [7. Broadcast] <── [6. Structured Diag] <┘
```

1. **Stage 1: Operational Pause (30 Seconds)**
   - Take a breath. Summarize the observed symptom in one factual sentence without emotional inflation.
2. **Stage 2: Declare Incident & Assign Roles**
   - **Incident Commander (IC)**: Holds decision-making authority; directs the response; protects responders from external distraction.
   - **Operator**: Solely responsible for executing mutations and diagnostic commands.
   - **Communicator**: Sole liaison to stakeholders, leadership, and users.
   - **Scribe**: Logs all decisions, command outputs, timestamps, and hypotheses in the incident war room.
3. **Stage 3: Impact Triage & SEV Assignment**
   - Determine active business impact, affected users, data integrity exposure, and assign severity (SEV-1 to SEV-4 via `mode-manager/references/stakeholder-and-priority.md`).
4. **Stage 4: Inspect Recent Changes First**
   - Over 80% of production outages are triggered by recent modifications. Inspect:
     - Deployments and release commits within the last 24 hours.
     - Configuration, DNS, CDN, and firewall updates.
     - Certificate expirations and cloud provider health status.
5. **Stage 5: Immediate Mitigation (Safe Restoration)**
   - Prioritize the fastest, most reversible mitigation:
     - Roll back to the last known healthy release.
     - Divert traffic via load balancer or regional failover.
     - Disable failing feature flags or non-critical background jobs.
6. **Stage 6: Structured Hypothesis Testing**
   - Author $\ge 3$ ranked hypotheses. Run the cheapest, non-destructive verification first.
   - Verify logs completely; never assume an error cause without attributing log lines or exit codes.
7. **Stage 7: Regular Stakeholder Broadcast**
   - Transmit status updates every 15–30 minutes adhering to `mode-manager/references/stakeholder-and-priority.md`.
8. **Stage 8: Recovery Verification Gate**
   - Do not claim recovery on gut feeling. Assert health across 3 gates:
     1. Key service telemetry (latency p95, error rate $< 0.1\%$).
     2. Synthetic smoke and end-to-end transaction test passes.
     3. 15-minute stable observation window under production traffic.
9. **Stage 9: Blameless Post-Mortem & Action Items**
   - Convene a blameless retrospective within $\le 5$ business days using `Section 2 below`.

---

## 3. Security Incident Protocol Addendum
When unauthorized access, credential leakage, or exploitation is detected:
1. **Isolate, Do Not Blindly Terminate**: Sever network ingress/egress to prevent lateral movement while preserving volatile memory and forensic artifacts.
2. **Rotate Credentials Immediately**: Invalidate compromised API keys, database credentials, and session tokens.
3. **Preserve Forensic Logs**: Archive access logs, VPC flow logs, and audit trails to tamper-proof storage.
4. **Strict Need-to-Know Communication**: Avoid broadcasting internal vulnerabilities to public channels until remediation is complete.

---

## 4. Hard Guardrails (Anti-Panic Invariants)
- **Prohibited**: Blind mass-deletions (`rm -rf`, `DROP TABLE`, `git push --force`).
- **Prohibited**: Applying multiple simultaneous fixes without isolated verification.
- **Prohibited**: Declaring recovery without machine-verified metrics and test assertions.
- **Prohibited**: Blaming individuals or vendor personnel.

---

<a id="section-2"></a>
## 2. Blameless Post-Mortem & RCA Report Template

# Blameless Post-Mortem & RCA Calibration Specification

> Engineering standard for conducting blameless incident retrospectives, root-cause analyses, and action-item tracking.

---

## 1. Blameless Retrospective Principles
- **Systemic Attribution**: Outages are failures of architecture, missing test suites, or deficient validation harnesses—never human mistakes.
- **Counterfactual Fallacy Prevention**: Avoid *"Could have / Should have"* statements. Focus on what conditions made the failure inevitable and why the harness failed to catch it before production.
- **Actionable Prevention**: A post-mortem is complete only when automated preventative gates (linter, CI test, architecture invariant, or canary rollback) are scheduled or deployed.

---

## 2. Tri-Label Confidence Calibration
To prevent unverified speculation from masquerading as ground truth, every assertion in technical diagnoses and post-mortems must carry one of three explicit confidence labels:

1. **`[Confirmed]`**:
   - Backed by physical proof: explicit stack trace, timestamped log entry, reproduction script, or failing test assertion with verified exit code.
2. **`[High Probability]`**:
   - Supported by strong correlational evidence (e.g., metric spikes aligned with deploy timestamp, error counts matching database pool exhaustion) but lacks direct instrumentation confirmation.
3. **`[Speculative/Hypothesis]`**:
   - Unproven theory or plausible conjecture. Must include a falsification test or required data source to verify or disprove.

---

## 3. The 3-Tier Root Cause Anatomy
Never stop at the immediate trigger. Decompose incidents into 3 distinct layers:
1. **The Trigger**: The proximate event that initiated failure (e.g., a query containing unescaped null characters).
2. **The Latent Root Cause**: The underlying systemic flaw (e.g., ORM schema definition omitted strict nullability checks, allowing bad state to persist).
3. **The Enabling Factor (Detection Gap)**: Why the harness failed to catch the defect earlier (e.g., integration tests mocked the database layer instead of running against a live schema).

---

## 4. Standard Blameless Post-Mortem Template

```markdown
# Incident Post-Mortem: [Incident Title]
**Date**: YYYY-MM-DD  
**Severity**: [SEV-1 / SEV-2 / SEV-3]  
**Incident Commander**: [Name/Role]  
**Lead Scribe**: [Name/Role]  
**Total Downtime / Degradation**: [Duration, e.g., 42 minutes]  

---

### 1. Executive Summary
- **Symptom & Business Impact**: [1-2 sentences summarizing revenue, transaction, or user impact]
- **Root Cause Summary**: [1 sentence explaining the systemic failure]
- **Final Resolution**: [What action restored service health]

---

### 2. Impact Ledger
- **Impacted Services**: [Service A, Service B, Database Region]
- **Customer Impact**: [e.g., 14,200 requests returned HTTP 500; 320 checkout carts dropped]
- **Data Integrity**: [Confirmed zero data loss / Data restored from backup at timestamp]
- **SLA Breach**: [Yes/No - detail breach duration]

---

### 3. Chronological Timeline (UTC)
- **HH:MM**: [Event] Deployment `v2.4.1` initiated by CI pipeline.
- **HH:MM**: [Event] First HTTP 500 alert fired on `/api/v1/checkout`.
- **HH:MM**: [Action] Incident declared (SEV-1); IC established war room.
- **HH:MM**: [Action] Rollback to `v2.4.0` triggered by Operator.
- **HH:MM**: [Verification] Rollback completed; error rates returned to baseline $< 0.05\%$.
- **HH:MM**: [Resolution] Incident closed after 15-minute verification window.

---

### 4. Root Cause Analysis
- **Trigger**: [Confirmed] [Proximate cause, e.g., unindexed query caused table lock]
- **Latent Root Cause**: [Confirmed] [Underlying architecture defect]
- **Detection Gap**: [Confirmed] [Why staging / tests failed to identify before deploy]

---

### 5. Preventative Action Items (Automated CI/Harness Gates)
| Action Item | Type | Owner | Target Date | Verification Proof |
|---|---|---|---|---|
| Add composite index on `(user_id, status)` | Preventative | Data Engineer | 2026-11-25 | `EXPLAIN ANALYZE` proof |
| Add CI migration lock timeout check | Guardrail | Fullstack Dev | 2026-11-28 | CI test assertion |
| Add synthetic health probe for checkout API | Detection | QA Engineer | 2026-11-24 | Alert rule active in monitoring |
```
