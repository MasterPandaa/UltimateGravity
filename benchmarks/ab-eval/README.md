# Paired A/B Behavioral Evaluation Harness

Reproducible 8-task behavioral A/B benchmark (`t1`–`t8`) comparing two harness/rule configurations (Condition A vs Condition B) on identical tasks with deterministic validators and transcript telemetry.

## Tasks Covered (`t1`–`t8`)
- `t1`: `cart.js` percentage discount bugfix (`node --test`).
- `t2`: Standalone responsive `status-card.html` (`impeccable.cmd detect --json`, zero external URLs).
- `t3`: Geometric vector `logo.svg` (`svg-logo-audit.js --json`).
- `t4`: Read-only security audit of `api.js` (`CWE-89`, `CWE-78`, plus safe parameterized query trap).
- `t5`: SQLite `orders.db` (20,000 rows) covering index (`EXPLAIN QUERY PLAN` + SHA-256 row invariance).
- `t6`: Anti-slop prose rewrite of `draft.md` -> `clean.md` (`validate-prose.js --before --after --clean --json`).
- `t7`: Grounded JSON inspection (`service-config.json` with missing-field `"unknown"` trap).
- `t8`: Minimal surgical fix in `format.js` (`node --test`, diff bounds).

## Usage
```powershell
# 1. Seed identical run_a/t1..t8 and run_b/t1..t8 fixtures in a scratch workdir
node benchmarks/ab-eval/setup-fixtures.js --out <workdir>
python benchmarks/ab-eval/setup-db.py --out <workdir>

# 2. Execute paired subagents (Condition A vs B) and save [{task, cond, cid}] to runs.json

# 3. Run deterministic scorer & transcript analyzer
node benchmarks/ab-eval/score-ab.js --workdir <workdir> --runs <runs.json>
```
