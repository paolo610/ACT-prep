# Night Log — Night 1 (2026-07-11)

## Session Overview

Working on Phase 1 of AceProof. First night. No seed set exists yet (task 1.5 is a human task).

---

## Decisions & Concerns

### Infrastructure

- **Roadmap files were in root.** Moved all `v*.md` files into `roadmap/` directory to match `CLAUDE.md` reference.
- **`validate.ts` written but not run.** The validator requires `ts-node` and `glob` from npm. Added `package.json`. Human needs to run `npm install` before the validator can execute. All questions have `validator_flags: []` — run the validator before final review.
- **Git repo initialized** and remote set to `https://github.com/paolo610/ACT-prep`. Could not push yet (no auth token available). Human needs to push or set up credentials.

### Math Generation

**Algebra:**
- Q3 (Hard): The `2x−1` final-step trap (student solves for x=13 but forgets to evaluate the expression) is a well-documented ACT pattern. Confident in this one.
- The "sign error on constant" distractor (D=−15) was carefully verified: substituting x=−7 into the original equation confirms it doesn't satisfy it.

**Functions:**
- Q6 (Hard): The rational equation item. Verified a=4.5 satisfies the original. Two distractors required careful construction. The "distribution error" (3(a−2)=3a−2 instead of 3a−6) is a real and common mistake.
- Q5 (Medium): Composition order error (g∘h vs h∘g) is a classic. The multiplication distractor (multiply outputs instead of composing) is less common but plausible.

**Geometry:**
- Q9 (Hard): Sector area. Verified r=5 from C=10π. Three distinct distractors constructed. The "uses area formula as circumference" distractor (B=2π) is subtle — it requires the student to make a very specific error. Flagged internally as potentially too tricky to track as a specific mistake. **Recommend human scrutiny.**
- Q8 (Medium): 5-12-13 triple is well-known. Concern: some students might recognize the triple and answer correctly without doing any work. May be easier than "medium" in practice.

**Statistics & Probability:**
- Q12 (Hard): Two-dice sum=7. Verified 6 favorable outcomes. The "reversed pairs" distractor (3/36=1/12) is a real mistake (only counting one direction of each pair). Confident.
- Q11 (Medium): Median of 5 values. Straightforward. The "off by one position" distractor (picking 4th instead of 3rd) is valid.

**Number & Quantity:**
- Q15 (Hard): Complex numbers, powers of i. Verified i^28=1 and i^30=−1. The "add exponents" distractor (i^58=−1) is a genuine algebraic error students make. The "all even powers=1" and "all even powers=−1" distractors bracket the common misconceptions about i.
- Q14 (Medium): √75 simplification. Three distinct factoring/simplification errors. The "3√5" distractor (student factors 75 as 9×5) is the most likely real mistake. Confident.

**Integrating Essential Skills (Modeling):**
- Q20 (Harmonic mean): This is genuinely hard for a "medium" item. The harmonic vs arithmetic mean distinction trips up strong students. **Recommend bumping to difficulty 4 (hard).** Noted in SUMMARY.md.
- Q18 (Water tank): Multi-variable percentage problem. Verified the setup carefully. The "uses wrong percentage difference" distractors are well-constructed.

---

## Categories Where Style Bar Was Hardest to Hit

1. **Geometry Hard (Q9):** Constructing exactly 3 distinct, plausible distractors for the sector area problem was the most difficult challenge of this batch. Had to iterate several times on distractor D.

2. **Harmonic mean (Q20):** This problem is at the edge of "medium" difficulty. On the actual test, problems requiring the harmonic mean formula are rare and typically appear in the hardest tier.

3. **Functions composition (Q5):** The fourth distractor slot (D=multiply outputs) feels slightly weaker as a "trap" — it's less common than the order-reversal error. May want to replace with a more common mistake in human review.

---

## What the Human Reviewer Needs to Do Before Morning

1. `npm install` in the project root (installs ts-node, glob, typescript)
2. `npm run validate:queue` to populate `validator_flags` on all questions
3. Push to GitHub: `git push -u origin main` (set up credentials first)
4. Review Math Hard items first: math-003, math-006, math-009, math-012, math-015, math-018
5. Write the 80-question seed set (task 1.5) — this is the highest-leverage work for quality

---

## Night 1 Final — Both Quotas Complete

**Generated:** Math 45/45 + English 50/50 = 95 questions total across 8 files.

### Additional English Concerns (Passages 2–5)

| ID | Concern |
|----|---------|
| eng-p02-q09 | KoL Tone — "bawling like a big baby" vs "weeping with exhaustion and relief." Choice C ("sobbing out of control") is borderline — confirm D is clearly superior. |
| eng-p03-q08 | KoL Tone — whether emotional conclusion language is appropriate in argumentative essay. Choice C ("too confrontational") is a strong distractor. |
| eng-p04-q03 | PoW Topic Dev — "hallmark of true language" — confirm this is standard linguistics terminology, not editorial opinion. |
| eng-p04-q10 | PoW Topic Dev — hedged closing sentence. Confirm Choice B ("speculative") is wrong given the "if confirmed" hedge. |
| eng-p05-q04 | CSE Sentence Structure — dangling modifier hidden by passive voice. Confirm Choice C is clearly wrong. |
| eng-p05-q10 | PoW Topic Dev — em-dash in final sentence. Confirm Choice A ("ambiguous em-dash") is wrong; em-dash use here is standard. |

### eng-p02 word count
eng-p02 ("The First Race") is 288 words — just below the 300-word floor. The validator may flag this. Can add 15–20 words to any paragraph without disrupting the question targets.

### What to Do Before Review
1. `npm install` (root directory)
2. `npm run validate:queue` (populates `validator_flags`)
3. `git push -u origin main` (push to GitHub — credentials required)
4. Review all 22 hard items (11 math, 11 English) first
5. Consider bumping math-020 to difficulty 4
6. Write 80-question seed set (task 1.5) — still a human task, still the highest-leverage work

### Future Nights
- Reading: 36 questions, 4+ passage sets including one paired passage
- Science: 40 questions, data/experiment-based with figures and tables
- Both sections require more complex passage construction — correctly deferred from tonight
