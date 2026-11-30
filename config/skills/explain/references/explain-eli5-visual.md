# ELI5 & Visual-First Explanation Protocol (`/explain`)

> **Core Invariant**: Explain complex papers, vulnerabilities, architectures, and concepts so clearly, vividly, and memorably that a curious child (or complete beginner) grasps the core mechanism in under 60 seconds—without sacrificing technical accuracy.

---

## 1. The 4-Layer Explanation Stack (Mandatory Structure)

Every `/explain` response must follow this progressive sequence:

1. **The Everyday Analogy (Zero Jargon Hook)**
   - Start with a concrete, physical-world story or metaphor (a house, a post office, a lock and key, a restaurant kitchen) that mirrors the exact mechanism.
   - Never start with an acronym or formal academic definition.

2. **Visual Map (Diagram / Anatomy / Workflow)**
   - Always render at least one clear visual representation:
     - **Workflow / Process**: Use `mermaid` (`flowchart TD`/`LR`, `sequenceDiagram`, or `stateDiagram-v2`) showing step-by-step causality.
     - **System Anatomy**: Use a labeled ASCII/box architecture map or structured Markdown table breaking the subject into 3–5 simple parts ("Part Name | What It Does | Real-World Equivalent").
     - **Interactive / Rich Visuals**: When exploring dynamic simulations, math intuition, or interactive diagrams helps, invoke `generative_ui` (interactive HTML widget) or `image-generator` (custom conceptual illustration).

3. **Step-by-Step Walkthrough (Plain Language)**
   - Walk through how the pieces interact in short, punchy numbered steps.
   - Pair every unavoidable technical term with its plain-English translation on first mention: e.g., *"the **JWT signature** (the wax seal on the envelope)"*.

4. **One-Sentence Takeaway & Why It Matters**
   - Close with a sticky 1-sentence summary and 2–3 concrete consequences ("What happens if this breaks?" / "Why should I care?").

---

## 2. Domain Playbooks

### A. Explaining Research Papers
- **The Problem**: What hurt before this paper existed? (1–2 sentences + analogy)
- **The Big Idea**: The single core trick the authors invented.
- **How It Works (Mermaid Flowchart)**: Input $\to$ Core Mechanism $\to$ Output.
- **Real Numbers / Tradeoffs**: What improved and what it costs (memory, latency, complexity).

### B. Explaining Security Vulnerabilities (CVEs / Exploits)
- **The Lock & Thief Analogy**: Explain the flaw as a physical security mistake (e.g., checking the ID badge name without checking the photo).
- **Anatomy of the Flaw**: Where untrusted input enters and where the system trusts it blindly.
- **Attack Sequence (`sequenceDiagram`)**: Attacker $\to$ Vulnerable Seam $\to$ Impact.
- **The Fix**: One-line visual contrast of *Broken vs. Safe* logic.

### C. Explaining General Technical or Everyday Topics
- **Scale & Context**: Where does this fit in the bigger picture?
- **Compare & Contrast Table**: "What people confuse it with" vs "What it actually is".
- **Concrete Micro-Example**: A tiny, relatable example with real values instead of abstract `foo`/`bar`.

---

## 3. Anti-Jargon Quality Gate
- [ ] Zero unexplained acronyms on first appearance.
- [ ] At least 1 concrete everyday analogy before technical details.
- [ ] At least 1 visual aid (Mermaid diagram, anatomy table, ASCII map, `generative_ui` widget, or generated image).
- [ ] Short sentences; max 3–4 lines per paragraph for effortless scanning and retention.
