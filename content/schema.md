# AceProof Content Schema

## Question Object

```typescript
interface Question {
  id: string;                        // e.g., "math-001", "eng-passage-02-q3"
  section: "english" | "math" | "reading" | "science";
  reporting_category: string;        // see blueprint.json for valid values per section
  subskill: string;                  // fine-grained skill tag
  difficulty: 1 | 2 | 3 | 4 | 5;   // 1–2=easy, 3=medium, 4–5=hard
  passage_id: string | null;         // null for standalone math questions
  stem: string;                      // the question text; may reference a passage
  choices: [string, string, string, string]; // exactly 4, labeled A–D at render time
  answer_index: 0 | 1 | 2 | 3;      // 0=A, 1=B, 2=C, 3=D
  explanation: string;               // full worked solution
  distractor_rationales: [string, string, string]; // one per wrong choice, names the specific error
  calculator_allowed: boolean | null; // null for non-math sections
  modeling: boolean;                 // true if this item uses a real-world setup (math only)
  source: "original";               // always "original" — never a real test item
  status: "draft" | "needs_review" | "approved" | "rejected";
  review_notes: string;              // human reviewer notes; empty string until reviewed
  validator_flags: string[];         // auto-populated by validate.ts; empty = clean
  author_model: string;              // e.g., "claude-sonnet-4-6"
  created_at: string;                // ISO 8601
}
```

## Passage Object

```typescript
interface Passage {
  id: string;                        // e.g., "eng-p01", "reading-p03"
  section: "english" | "reading" | "science";
  genre:
    | "literary_narrative"           // reading
    | "social_science"               // reading
    | "humanities"                   // reading
    | "natural_science"              // reading
    | "data_representation"          // science
    | "research_summary"             // science
    | "conflicting_viewpoints"       // science
    | "informational"                // english
    | "narrative"                    // english
    | "argumentative";               // english
  text: string;                      // full passage text
  word_count: number;
  graphics: string | null;           // description of any figure/table (science); null otherwise
  question_ids: string[];            // IDs of attached questions
  source: "original";
  created_at: string;
}
```

## File Layout

- `/data/review-queue/<id>.json` — one file per passage-set or standalone question, `status: needs_review`
- `/data/approved/<id>.json` — approved items
- `/data/rejected/<id>.json` — rejected items with `review_notes` explaining why
- `/data/passages/<id>.json` — passage objects (referenced by questions via `passage_id`)

## Distractor Rationale Requirement

Every wrong choice **must** have a named error in `distractor_rationales`. Acceptable error types:
- Sign error (e.g., "student subtracts instead of adds")
- Order-of-operations error
- Misread word (e.g., "student reads 'decreased by' as 'decreased to'")
- Formula confusion (e.g., "student uses perimeter formula instead of area")
- Off-by-one error
- Partial simplification (stopped too early)
- Conceptual confusion (e.g., "student confuses median with mean")
- Comma splice (english)
- Pronoun–antecedent mismatch
- Verb tense shift
- Redundancy (says the same thing twice)
- Register / tone mismatch
- Incorrect transition logic

A distractor that does not map to a real student mistake is invalid and must be regenerated.
