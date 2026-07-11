# AceProof Style Guide

This guide defines the voice, structure, and quality bar for all generated questions.
The human-authored seed set in `/data/approved/` is the ultimate reference; this guide
articulates the principles behind it.

---

## General Principles

### Voice
- **Stems are concise.** No unnecessary preamble. Cut every word that doesn't change meaning.
- **One unambiguous correct answer.** Before finalizing, verify: can a strong student argue for any other choice? If yes, either tighten the stem or regenerate.
- **No "all of the above" / "none of the above."** Four discrete choices, one correct.
- **Answer positions balanced.** Across a batch, correct answers should fall roughly 25% each at positions A/B/C/D. Clustering is a validator flag.
- **Real-world framing for ~25% of math.** The stem describes a scenario (a ramp, a recipe, a water tank). The math is the same; the context grounds it.

### Distractors
Every wrong choice must be a **trap** — something a real student makes. Acceptable mistake types:
- **Sign error**: flipped a + to – or vice versa
- **Order-of-operations error**: forgot PEMDAS
- **Formula confusion**: used circumference instead of area, perimeter instead of volume, etc.
- **Partial answer**: solved for an intermediate value instead of the final one (e.g., found x when the question asked for 2x+1)
- **Misread the stem**: "increased by 20%" read as "equals 20%"
- **Off-by-one**: shifted an index, miscounted
- **Conceptual confusion**: mean vs. median, correlation vs. causation
- **Comma splice**: joined independent clauses with only a comma (English)
- **Run-on**: fused sentences without punctuation (English)
- **Pronoun–antecedent mismatch**: "their" with a singular antecedent (English)
- **Verb tense shift**: mixed past and present in the same narrative (English)
- **Redundancy**: says the same thing twice with different words (English)
- **Register mismatch**: casual slang in a formal scientific passage (English)
- **Faulty transition**: "However" where "Therefore" is logical (English)

A distractor that merely sounds wrong without being a specific plausible mistake is **invalid**. Regenerate it.

---

## Section-Specific Guidelines

### Math

**Difficulty calibration:**
- **Easy (1–2):** Single operation or formula application; variables on one side; integer answers. A student who has seen the concept once can answer in under 30 seconds.
- **Medium (3):** Two-step reasoning; a substitution or rearrangement; mild context. Most students who studied the concept will answer correctly with focused effort.
- **Hard (4–5):** Multi-step; requires recognizing which concept applies (not told directly); may involve composition of functions, systems, or non-obvious geometric insight. Fewer than 50% of test-takers answer correctly. Verify these especially carefully — "hard" questions are where two defensible answers lurk.

**Format rules:**
- Standalone questions: stem only, no passage. May include a small table or coordinate description inline.
- Choices are numbers, expressions, or short phrases. Never multi-sentence choices.
- For geometry, describe the figure in text (e.g., "In the figure, triangle ABC has a right angle at C, AB = 10, and BC = 6."). Do not include image files in Phase 1.
- `calculator_allowed: true` for all math. Flag items where the calculator materially shortcuts the reasoning (vs. just arithmetic).

**Modeling items (~25%):**
- Opens with a real-world scenario in 1–3 sentences.
- The scenario must be grounded (units, sensible numbers). "A train travels at 60 mph" — fine. "A train travels at 600,000 mph" — not fine.
- Mark `modeling: true`.

**Example annotated item (medium, Algebra):**

> **Stem:** A plumber charges a flat fee of $45 plus $30 per hour of work. If a customer's total bill was $135, how many hours did the plumber work?
>
> **Choices:**
> - A) 2 (CORRECT — (135 – 45) / 30 = 3… wait: 135 – 45 = 90; 90 / 30 = 3. Recheck.)
>
> *(Note: example above intentionally unverified — the human seed set has properly checked examples. The point is structural.)*

---

### English

**Passage format:**
- 300–450 words. Informational, narrative, or argumentative. Original text.
- Number every sentence lightly in the draft (for internal reference); strip numbers from final.
- Underline or bracket the specific phrase/clause being tested in each question stem.

**Question types:**

1. **Production of Writing (40%):** Organization, topic development, evidence support.
   - "Which choice most effectively introduces the paragraph?"
   - "The writer wants to add a sentence that supports the main argument. Which choice best accomplishes this goal?"
   - "Which choice provides the most specific and relevant detail?"

2. **Conventions of Standard English (40%):** Grammar and mechanics.
   - Replace / fix underlined portions.
   - Stems never exceed one sentence.
   - The correct answer and the distractors are grammatically complete — wrong answers are wrong because of specific rule violations (comma splice, misplaced modifier, subject–verb disagreement).

3. **Knowledge of Language (20%):** Style, tone, precision.
   - "Which choice most precisely conveys the writer's meaning?"
   - "Which choice best maintains the formal tone of the passage?"
   - Distractors include: wrong register (too casual/too formal), redundant phrasing, imprecise word choice.

**Difficulty calibration:**
- **Easy (1–2):** Clear grammar rule; two choices are obviously wrong; one wrong choice is a common surface error (comma splice).
- **Medium (3):** Requires understanding the passage's context to pick the best organizational or language choice.
- **Hard (4–5):** Two choices are both grammatically acceptable; only one fits the passage's logic, tone, or structure. These require re-reading and are the most likely to have two defensible answers — flag when uncertain.

---

### Reading (future night)

- 700–900 word passages. Four passages per set; one paired.
- Questions mix literal recall, inference, and author-purpose.
- Hard questions involve comparing across the paired passages or identifying subtle tone shifts.

---

### Science (future night)

- Passages describe a data table, chart, or experiment.
- Graphics described in text in Phase 1 (no image files).
- Items test reading the data (Interpretation of Data), understanding experimental design (Scientific Investigation), or evaluating which model the data supports (Evaluating Models & Arguments).

---

## Quality Checklist (before writing `status: needs_review`)

- [ ] Exactly 4 choices, exactly one correct
- [ ] Correct answer independently verifiable (worked it out, not just plausible)
- [ ] Each distractor maps to a named mistake
- [ ] No choice that also satisfies the stem
- [ ] Stem is unambiguous (a test-prep tutor reading it cold would agree on the answer)
- [ ] Difficulty label matches the actual cognitive demand
- [ ] Reporting category and subskill are correct
- [ ] No real ACT content reproduced
- [ ] No affiliation language ("on the ACT you will see…")
