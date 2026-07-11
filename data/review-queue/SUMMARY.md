# Review Queue Summary — AceProof Phase 1

**Last updated:** 2026-07-11 (Night 1 — after math batches 001+002, English passages 001+002)

---

## Tonight's Targets

| Section | Full-section quota | Tonight's target | Status |
|---------|-------------------|-----------------|--------|
| Math    | 45 questions      | 45              | 35/45 — 10 remaining |
| English | 50 questions      | 50 (5 passages) | 20/50 — 3 passages remaining |
| Reading | 36 questions      | 0 (future night)| Not started |
| Science | 40 questions      | 0 (future night)| Not started |

---

## Queue Counts (running)

### Math — Preparing for Higher Math (PHM)

| Subskill | Easy (1–2) | Medium (3) | Hard (4–5) | Total | Target | Remaining |
|----------|-----------|-----------|-----------|-------|--------|-----------|
| Algebra | 1 | 3 | 2 | 6 | 8 | 2 |
| Functions | 1 | 3 | 1 | 5 | 7 | 2 |
| Geometry | 2 | 2 | 1 | 5 | 7 | 2 |
| Statistics & Probability | 2 | 2 | 1 | 5 | 7 | 2 |
| Number & Quantity | 1 | 2 | 2 | 5 | 7 | 2 |
| **PHM Subtotal** | **7** | **12** | **7** | **26** | **36** | **10** |

### Math — Integrating Essential Skills (IES / Modeling)

| Subskill | Easy | Medium | Hard | Total | Target | Remaining |
|----------|------|--------|------|-------|--------|-----------|
| Rate, ratio, avg, percent | 4 | 4 | 1 | 9 | 9 | 0 ✓ |
| **IES Subtotal** | **4** | **4** | **1** | **9** | **9** | **0** |

### Math Totals

| Difficulty | Count | Target | Gap |
|-----------|-------|--------|-----|
| Easy (1–2) | 10 | 14 | 4 |
| Medium (3) | 17 | 20 | 3 |
| Hard (4–5) | 8 | 11 | 3 |
| **Total** | **35** | **45** | **10** |

**Next math batch needed:** 10 questions (4 easy, 3 medium, 3 hard) — 2 per PHM subskill, IES complete.

---

### English

| Category | Passage 1 (E/M/H) | Passage 2 (E/M/H) | Running Total | Target |
|----------|-------------------|-------------------|---------------|--------|
| Production of Writing | 0/3/2 = 5 | 0/4/2 = 6 | 11 | 20 |
| Conventions of Standard English | 2/2/0 = 4 | 3/1/0 = 4 | 8 | 20 |
| Knowledge of Language | 1/0/1 = 2 | 0/1/1 = 2 | 4 | 10 |
| **Passage total** | **3/5/2 = 10** | **3/4/3 = 10** | **20** | **50** |

**Category distribution (running):** PoW 55% (11/20), CSE 40% (8/20), KoL 20% (4/20)  
⚠ PoW is running 5% over target. Passage 3 should weight CSE more: target CSE=5, PoW=3, KoL=2.

**Difficulty distribution (running English, 20 questions):**

| Difficulty | Count | Target | Gap |
|-----------|-------|--------|-----|
| Easy (1–2) | 6 | 15 | 9 |
| Medium (3) | 9 | 23 | 14 |
| Hard (4–5) | 5 | 12 | 7 |

#### Passage index

| File | Passage ID | Title | Genre | Words | Questions |
|------|-----------|-------|-------|-------|-----------|
| eng-passage-001.json | eng-p01 | "Feeding the City" | Informational | 322 | 10 |
| eng-passage-002.json | eng-p02 | "The First Race" | Narrative | 288 | 10 |

---

## Answer Position Distribution

### Math — Batches 001 + 002 (35 questions)

| Position | Count | % | Flag? |
|---------|-------|---|-------|
| A (0) | 9 | 26% | — |
| B (1) | 11 | 31% | — |
| C (2) | 9 | 26% | — |
| D (3) | 6 | 17% | — |

D is slightly under-represented (17%). Adjust in math batch 3: ensure ≥2 D-position answers.

### English — Passages 001 + 002 (20 questions)

| Position | Count | % | Flag? |
|---------|-------|---|-------|
| A (0) | 5 | 25% | — |
| B (1) | 7 | 35% | — |
| C (2) | 4 | 20% | — |
| D (3) | 4 | 20% | — |

B is slightly over. Adjust in passages 3–5.

---

## Validator Flags

*(Populated after `npm install` and `npm run validate:queue` run. Validator written; ts-node not yet confirmed installed.)*

| Flag Type | Count | Items |
|-----------|-------|-------|
| (pending validator run) | — | — |

---

## Files in Queue

| File | Questions | Section | Notes |
|------|-----------|---------|-------|
| math-batch-001.json | 20 | Math | Standalone, PHM+IES |
| math-batch-002.json | 15 | Math | Standalone, PHM+IES; IES now complete |
| eng-passage-001.json | 10 | English | eng-p01 "Feeding the City" |
| eng-passage-002.json | 10 | English | eng-p02 "The First Race" |
| **Total** | **55** | — | — |

---

## Human Review Priority

1. **Math Hard items (8 items):** math-003, math-006, math-009, math-012, math-015, math-018, math-023, math-031 — highest risk of dual-defensible answers or answers not derivable. Review first.
2. **English Hard items (5 items):** eng-p01-q04, eng-p01-q06, eng-p01-q08, eng-p02-q02, eng-p02-q06 — keep/delete questions with strong distractors.
3. **Tone/register question:** eng-p02-q09 ("bawling like a big baby") — tests register awareness; confirm D is clearly superior in context.
4. **math-020 (harmonic mean):** Flagged for possible difficulty bump from 3→4. Review in context.
5. **Modeling items math-016 through math-020, math-027, math-032 through math-035:** Verify units and real-world plausibility.

---

## Notes for Reviewer

- Seed set (task 1.5) has NOT been written yet. Questions were generated without a human gold standard; style guide is the only quality reference.
- `validate.ts` is ready. Run `npm install` then `npm run validate:queue` before morning review.
- Math IES is complete (9/9). Remaining 10 math questions are all PHM (2 per subskill).
- PoW running 5% over target in English; passage 3 should correct this.
- D position under-represented in math (17%); correct in batch 3.
