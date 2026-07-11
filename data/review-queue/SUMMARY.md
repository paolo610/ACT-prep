# Review Queue Summary — AceProof Phase 1

**Last updated:** 2026-07-11 (Night 1)

---

## Tonight's Targets

| Section | Full-section quota | Tonight's target | Status |
|---------|-------------------|-----------------|--------|
| Math    | 45 questions      | 45              | In progress |
| English | 50 questions      | 50 (5 passages) | In progress |
| Reading | 36 questions      | 0 (future night)| Not started |
| Science | 40 questions      | 0 (future night)| Not started |

---

## Queue Counts (running)

### Math — Preparing for Higher Math
| Subskill | Easy (1–2) | Medium (3) | Hard (4–5) | Total | Target |
|----------|-----------|-----------|-----------|-------|--------|
| Algebra | 1 | 1 | 1 | 3 | 8 |
| Functions | 1 | 1 | 1 | 3 | 7 |
| Geometry | 1 | 1 | 1 | 3 | 7 |
| Statistics & Probability | 1 | 1 | 1 | 3 | 7 |
| Number & Quantity | 1 | 1 | 1 | 3 | 7 |
| **PHM Subtotal** | **5** | **5** | **5** | **15** | **36** |

### Math — Integrating Essential Skills (Modeling)
| Subskill | Easy | Medium | Hard | Total | Target |
|----------|------|--------|------|-------|--------|
| Various (rate/ratio/avg) | 1 | 3 | 1 | 5 | 9 |
| **IES Subtotal** | **1** | **3** | **1** | **5** | **9** |

### Math Totals
| Difficulty | Count | Target | % |
|-----------|-------|--------|---|
| Easy (1–2) | 6 | 14 | 43% |
| Medium (3) | 8 | 20 | 40% |
| Hard (4–5) | 6 | 11 | 55% |
| **Total** | **20** | **45** | **44%** |

### English — Passage 1 complete (10 questions)

**Passage eng-p01:** "Feeding the City" — informational, 322 words

| Category | Easy | Medium | Hard | Total | Target |
|----------|------|--------|------|-------|--------|
| Production of Writing | 0 | 3 | 2 | 5 | 20 |
| Conventions of Standard English | 2 | 2 | 0 | 4 | 20 |
| Knowledge of Language | 1 | 0 | 1 | 2 | 10 |
| **Passage 1 total** | **3** | **5** | **3** | **10** | — |
| **Running total** | **3** | **5** | **3** | **10** | **50** |

Category distribution for Passage 1: PoW 50%, CSE 40%, KoL 20% (PoW is slightly over 40% target — next passage should weight CSE more heavily).

---

## Answer Position Distribution (Math batch 1)

| Position | Count | % | Target |
|---------|-------|---|--------|
| A (0) | 5 | 25% | ~25% ✓ |
| B (1) | 6 | 30% | ~25% |
| C (2) | 5 | 25% | ~25% ✓ |
| D (3) | 4 | 20% | ~25% |

No clustering flag triggered (no position > 50%).

---

## Validator Flags

*(Populated after validate.ts run. Note: ts-node not confirmed installed — see NIGHT-LOG.md)*

| Flag Type | Count | Items |
|-----------|-------|-------|
| (pending validator run) | — | — |

---

## Files in Queue

| File | Questions | Section | Passage |
|------|-----------|---------|---------|
| math-batch-001.json | 20 | Math | None (standalone) |
| eng-passage-001.json | 10 | English | eng-p01 "Feeding the City" (322 words) |
| **Total** | **30** | — | — |

---

## Human Review Priority

1. **Math Hard items (6 questions):** math-003, math-006, math-009, math-012, math-015, math-018 — highest risk of dual-defensible or unverifiable answers. Review these first.
2. **English Hard items (3 questions):** eng-p01-q04, eng-p01-q06, eng-p01-q08 — org/choice questions with strong distractors. Especially q06 (keep/delete transition) and q08 (NO CHANGE as correct).
3. **Modeling items (math-016 through math-020):** Verify units and real-world plausibility.
4. **All items:** Confirm distractor rationales name a genuine, predictable student error.

---

## Notes for Reviewer

- Seed set (task 1.5) has NOT been written yet. These questions have no human gold standard to compare against. Quality bar comes from this style guide only.
- `validate.ts` was written and is ready to run. Install `ts-node` and `glob` via `npm install` before running.
- Math-020 (harmonic mean / average speed): hard for the "medium" difficulty label — consider bumping to difficulty 4.
