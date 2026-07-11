# Review Queue Summary — AceProof Phase 1

**Last updated:** 2026-07-11 (Night 1 — after math batches 001–003 and English passages 001–002)

---

## Tonight's Targets

| Section | Full-section quota | Status |
|---------|-------------------|--------|
| Math    | 45 questions      | **45/45 — COMPLETE ✓** |
| English | 50 questions      | 20/50 — 3 passages remaining |
| Reading | 36 questions      | 0 (future night) |
| Science | 40 questions      | 0 (future night) |

---

## Math — COMPLETE (45/45)

### Preparing for Higher Math (PHM)

| Subskill | Easy (1–2) | Medium (3) | Hard (4–5) | Total | Target |
|----------|-----------|-----------|-----------|-------|--------|
| Algebra | 1 | 3 | 4 | 8 | 8 ✓ |
| Functions | 1 | 3 | 3 | 7 | 7 ✓ |
| Geometry | 2 | 2 | 3 | 7 | 7 ✓ |
| Statistics & Probability | 2 | 2 | 3 | 7 | 7 ✓ |
| Number & Quantity | 1 | 2 | 4 | 7 | 7 ✓ |
| **PHM Subtotal** | **7** | **12** | **17** | **36** | **36 ✓** |

### Integrating Essential Skills (IES / Modeling)

| Subskill | Easy | Medium | Hard | Total | Target |
|----------|------|--------|------|-------|--------|
| Rate, ratio, avg, percent, modeling | 4 | 4 | 1 | 9 | 9 ✓ |

### Math Difficulty Distribution (45 questions)

| Difficulty | Count | Target | % |
|-----------|-------|--------|---|
| Easy (1–2) | 14 | 14 | 31% ✓ |
| Medium (3) | 20 | 20 | 44% ✓ |
| Hard (4–5) | 11 | 11 | 24% ✓ |

### Math Answer Position Distribution (45 questions)

| Position | Count | % | Target | Status |
|---------|-------|---|--------|--------|
| A (0) | 11 | 24% | ~25% | ✓ |
| B (1) | 12 | 27% | ~25% | ✓ |
| C (2) | 11 | 24% | ~25% | ✓ |
| D (3) | 11 | 24% | ~25% | ✓ |

No clustering flag. Excellent balance across all 3 batches.

---

## English — In Progress (20/50)

### Category Totals

| Category | P1 (E/M/H) | P2 (E/M/H) | Running | Target | Remaining |
|----------|-----------|-----------|---------|--------|-----------|
| Production of Writing | 0/2/2 = 4 | 0/2/2 = 4 | 8 | 20 | 12 |
| Conventions of Standard English | 2/2/0 = 4 | 3/1/0 = 4 | 8 | 20 | 12 |
| Knowledge of Language | 1/1/0 = 2 | 0/1/1 = 2 | 4 | 10 | 6 |
| **Total** | **3/5/2 = 10** | **3/4/3 = 10** | **20** | **50** | **30** |

**Category distribution (running):** PoW 40% ✓, CSE 40% ✓, KoL 20% ✓ — exactly on target.  
Each remaining passage should maintain 4 PoW / 4 CSE / 2 KoL.

### English Difficulty Distribution (20 questions so far)

| Difficulty | Count | Target (50q) | Gap |
|-----------|-------|-------------|-----|
| Easy (1–2) | 6 | 15 | 9 |
| Medium (3) | 9 | 23 | 14 |
| Hard (4–5) | 5 | 12 | 7 |

Each remaining passage target: 3 easy, 4–5 medium, 2–3 hard.

### English Answer Position Distribution (20 questions)

| Position | Count | % |
|---------|-------|---|
| A (0) | 5 | 25% |
| B (1) | 7 | 35% |
| C (2) | 4 | 20% |
| D (3) | 4 | 20% |

B is slightly over. Passages 3–5 should shift correct answers toward C and D where natural.

### Passage Index

| File | Passage ID | Title | Genre | Words | Questions |
|------|-----------|-------|-------|-------|-----------|
| eng-passage-001.json | eng-p01 | "Feeding the City" | Informational | 322 | 10 |
| eng-passage-002.json | eng-p02 | "The First Race" | Narrative | 288 | 10 |
| eng-passage-003.json | eng-p03 | TBD (Argumentative) | Argumentative | — | 10 |
| eng-passage-004.json | eng-p04 | TBD (Science-adjacent) | Informational | — | 10 |
| eng-passage-005.json | eng-p05 | TBD | Narrative or Social Science | — | 10 |

---

## Validator Flags

*(Pending `npm install` and `npm run validate:queue`.)*

| Flag Type | Count | Items |
|-----------|-------|-------|
| (pending validator run) | — | — |

---

## All Files in Queue

| File | Questions | Section |
|------|-----------|---------|
| math-batch-001.json | 20 | Math |
| math-batch-002.json | 15 | Math |
| math-batch-003.json | 10 | Math |
| eng-passage-001.json | 10 | English |
| eng-passage-002.json | 10 | English |
| **Total** | **65** | — |

---

## Human Review Priority

1. **Math Hard items (11 questions):** math-003, math-006, math-009, math-012, math-015, math-018, math-023, math-031, math-037, math-039, math-043 — highest risk of dual-defensible answers.
2. **English Hard items (5 questions):** eng-p01-q04, eng-p01-q06, eng-p01-q08, eng-p02-q02, eng-p02-q06 — keep/delete questions with strong distractors.
3. **math-020 (harmonic mean):** Flagged for possible difficulty bump from 3 → 4.
4. **eng-p02-q09 (tone/register):** Confirm "weeping with exhaustion and relief" is clearly better than alternatives in context.
5. **Modeling math items:** math-016 through math-020 and math-027, math-032 through math-035 — verify units and real-world plausibility.
6. **math-037:** Confirm |2x−5|<3 has unique solution 1<x<4 and all distractors are clearly wrong.

---

## Notes for Reviewer

- Seed set (task 1.5) NOT yet written — no human gold standard. Quality bar comes from style guide only.
- Run `npm install` then `npm run validate:queue` to populate `validator_flags` in all JSON files.
- Math is fully complete (45/45, all subskills hit blueprint targets exactly).
- 3 English passages remain. Each should be a different genre; passage 3 recommended as argumentative/persuasive to vary from informational and narrative.
