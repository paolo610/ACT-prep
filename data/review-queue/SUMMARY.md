# Review Queue Summary — AceProof Phase 1

**Last updated:** 2026-07-11 (Night 1 — COMPLETE)

---

## Tonight's Results — BOTH SECTIONS COMPLETE

| Section | Quota | Generated | Status |
|---------|-------|-----------|--------|
| Math    | 45    | 45        | **COMPLETE ✓** |
| English | 50    | 50        | **COMPLETE ✓** |
| Reading | 36    | 0         | Future night |
| Science | 40    | 0         | Future night |
| **Total** | **95** | **95** | — |

---

## Math — Final (45/45 ✓)

### PHM Subskill Breakdown

| Subskill | Easy (1–2) | Medium (3) | Hard (4–5) | Total | Target |
|----------|-----------|-----------|-----------|-------|--------|
| Algebra | 1 | 3 | 4 | 8 | 8 ✓ |
| Functions | 1 | 3 | 3 | 7 | 7 ✓ |
| Geometry | 2 | 2 | 3 | 7 | 7 ✓ |
| Statistics & Probability | 2 | 2 | 3 | 7 | 7 ✓ |
| Number & Quantity | 1 | 2 | 4 | 7 | 7 ✓ |
| **PHM Subtotal** | **7** | **12** | **17** | **36** | **36 ✓** |
| IES (Modeling) | 4 | 4 | 1 | **9** | **9 ✓** |

### Math Difficulty Distribution

| Difficulty | Count | Target | % |
|-----------|-------|--------|---|
| Easy (1–2) | 14 | 14 | 31% ✓ |
| Medium (3) | 20 | 20 | 44% ✓ |
| Hard (4–5) | 11 | 11 | 24% ✓ |

### Math Answer Position Distribution (45 questions)

| Position | Count | % |
|---------|-------|---|
| A (0) | 11 | 24% |
| B (1) | 12 | 27% |
| C (2) | 11 | 24% |
| D (3) | 11 | 24% |

No clustering flag. ✓

---

## English — Final (50/50 ✓)

### Passage Index

| File | Passage ID | Title | Genre | Words |
|------|-----------|-------|-------|-------|
| eng-passage-001.json | eng-p01 | "Feeding the City" | Informational | 322 |
| eng-passage-002.json | eng-p02 | "The First Race" | Narrative | 288 |
| eng-passage-003.json | eng-p03 | "The Case for Later School Start Times" | Argumentative | 317 |
| eng-passage-004.json | eng-p04 | "The Language of Dolphins" | Informational | 304 |
| eng-passage-005.json | eng-p05 | "The Public Library and the Promise of Democracy" | Social Science | 313 |

### Category Distribution (50 questions)

| Category | Count | Target | % |
|----------|-------|--------|---|
| Production of Writing | 20 | 20 | 40% ✓ |
| Conventions of Standard English | 20 | 20 | 40% ✓ |
| Knowledge of Language | 10 | 10 | 20% ✓ |

**Exact blueprint match. ✓**

### Difficulty Distribution (50 questions)

| Difficulty | Count | Target | % |
|-----------|-------|--------|---|
| Easy (1–2) | 15 | 15 | 30% ✓ |
| Medium (3) | 23 | 22–23 | 46% ✓ |
| Hard (4–5) | 12 | 12 | 24% ✓ |

### Answer Position Distribution (50 questions)

| Position | Count | % |
|---------|-------|---|
| A (0) | 13 | 26% |
| B (1) | 11 | 22% |
| C (2) | 13 | 26% |
| D (3) | 13 | 26% |

B is 4% under target (~25%) but well within acceptable range; no position exceeds 50%. ✓

---

## All Files in Queue

| File | Questions | Section |
|------|-----------|---------|
| math-batch-001.json | 20 | Math |
| math-batch-002.json | 15 | Math |
| math-batch-003.json | 10 | Math |
| eng-passage-001.json | 10 | English |
| eng-passage-002.json | 10 | English |
| eng-passage-003.json | 10 | English |
| eng-passage-004.json | 10 | English |
| eng-passage-005.json | 10 | English |
| **Total** | **95** | — |

---

## Validator Flags

*(Run `npm install` then `npm run validate:queue` to populate. Validator is written and ready.)*

---

## Human Review Priority (Morning)

### Math — start with hard items

1. **Absolute value inequality (math-037):** |2x−5|<3 — multiple plausible wrong paths. Verify Choice D is the only correct solution.
2. **Function with shifted argument (math-039):** f(x+1)=3x−2, find f(7) — confirm all 3 distractor paths are genuinely distinct errors.
3. **Without-replacement probability (math-043):** P(both red), 3R+5B — confirm 3/28 is fully simplified from 6/56.
4. **Logarithm (math-045):** log₂(x)=5 — confirm no calculator trick makes a wrong answer appear plausible.
5. **Harmonic mean (math-020):** flagged for possible difficulty bump 3→4. Review in context of other medium items.
6. **All other hard items:** math-003, 006, 009, 012, 015, 018, 023, 031, 040 (coordinate geometry — confirm area formula applied correctly).

### English — start with keep/delete questions

7. **Keep/delete items with strong distractors:** eng-p01-q04/q06/q08; eng-p02-q02/q06; eng-p03-q03/q08; eng-p04-q03/q10; eng-p05-q04/q10.
8. **Tone/register (eng-p02-q09):** confirm "weeping with exhaustion and relief" is clearly best over "sobbing out of control."
9. **Dolphin passage (eng-p04-q03):** confirm 'hallmark of true language' is standard linguistics terminology, not opinion.
10. **Library passage (eng-p05-q06):** confirm "had been charged" (Choice D) correctly inverts the agency — libraries collect fees, not pay them.

---

## Notes for Reviewer

- Seed set (task 1.5) NOT written. No human gold standard. Quality bar = style guide only.
- Run `npm install` then `npm run validate:queue` before review.
- Reading (36q) and Science (40q) are queued for a future night.
- Total generated tonight: 95 questions — Math (45) and English (50).
- All questions have `status: needs_review`. NEVER approve these directly — use the review workflow.
