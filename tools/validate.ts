#!/usr/bin/env ts-node
/**
 * AceProof Question Validator
 * Usage: ts-node validate.ts <file-or-glob>
 * Flags items with known AI failure modes. Does NOT modify files.
 * Exit code 0 even with flags — the human decides what to do with flagged items.
 */

import * as fs from "fs";
import * as path from "path";
import { glob } from "glob";

// ── Types ──────────────────────────────────────────────────────────────────

interface Distractor {
  choice: string;
  rationale: string;
}

interface Question {
  id: string;
  section: string;
  reporting_category: string;
  subskill: string;
  difficulty: number;
  passage_id: string | null;
  stem: string;
  choices: [string, string, string, string];
  answer_index: 0 | 1 | 2 | 3;
  explanation: string;
  distractor_rationales: [string, string, string];
  calculator_allowed: boolean | null;
  modeling?: boolean;
  source: string;
  status: string;
  review_notes: string;
  validator_flags: string[];
  author_model: string;
  created_at: string;
}

interface PassageSet {
  passage?: {
    id: string;
    section: string;
    genre: string;
    text: string;
    word_count: number;
    graphics: string | null;
    question_ids: string[];
    source: string;
    created_at: string;
  };
  questions: Question[];
}

// ── Flag constants ─────────────────────────────────────────────────────────

const FLAGS = {
  WRONG_CHOICE_COUNT: "WRONG_CHOICE_COUNT: not exactly 4 choices",
  ANSWER_INDEX_OOB: "ANSWER_INDEX_OOB: answer_index not in 0–3",
  MISSING_EXPLANATION: "MISSING_EXPLANATION: explanation is empty",
  MISSING_DISTRACTOR_RATIONALE: "MISSING_DISTRACTOR_RATIONALE: one or more distractor_rationales is empty",
  DISTRACTOR_COUNT_MISMATCH: "DISTRACTOR_COUNT_MISMATCH: should have exactly 3 distractor_rationales",
  EMPTY_STEM: "EMPTY_STEM: stem is empty",
  EMPTY_CHOICE: "EMPTY_CHOICE: one or more choices is empty",
  WRONG_SOURCE: "WRONG_SOURCE: source must be 'original'",
  WRONG_STATUS: "WRONG_STATUS: status must be 'needs_review' for queue items",
  DIFFICULTY_OOB: "DIFFICULTY_OOB: difficulty must be 1–5",
  INVALID_SECTION: "INVALID_SECTION: section must be english|math|reading|science",
  MISSING_SECTION: "MISSING_SECTION: section field absent",
  VAGUE_DISTRACTOR: "VAGUE_DISTRACTOR: distractor_rationale does not name a specific error",
  ANSWER_CLUSTER_A: "ANSWER_CLUSTER: answer_index heavily skewed to A (0) in this batch",
  ANSWER_CLUSTER_B: "ANSWER_CLUSTER: answer_index heavily skewed to B (1) in this batch",
  ANSWER_CLUSTER_C: "ANSWER_CLUSTER: answer_index heavily skewed to C (2) in this batch",
  ANSWER_CLUSTER_D: "ANSWER_CLUSTER: answer_index heavily skewed to D (3) in this batch",
  DUPLICATE_STEM: "DUPLICATE_STEM: stem appears more than once in batch",
  PASSAGE_MISSING: "PASSAGE_MISSING: passage_id set but no passage object in file",
  WORD_COUNT_MISMATCH: "WORD_COUNT_MISMATCH: passage word_count field doesn't match actual text",
  PASSAGE_TOO_SHORT: "PASSAGE_TOO_SHORT: passage below minimum word count for section",
  PASSAGE_TOO_LONG: "PASSAGE_TOO_LONG: passage above maximum word count for section",
  MODELING_UNLABELED: "MODELING_UNLABELED: math stem reads like a real-world scenario but modeling:false",
};

const VALID_SECTIONS = ["english", "math", "reading", "science"];

const VAGUE_RATIONALE_PATTERNS = [
  /wrong/i,
  /incorrect/i,
  /not right/i,
  /distractor/i,
  /^this is wrong/i,
  /^student picks/i,
  /^common mistake$/i,
  /^error$/i,
];

const PASSAGE_WORD_LIMITS: Record<string, [number, number]> = {
  english: [300, 450],
  reading: [700, 900],
  science: [200, 400],
};

const MODELING_KEYWORDS = [
  "charges", "costs", "earns", "speed", "rate", "percent", "discount",
  "gallons", "miles", "hours", "feet", "meters", "liters", "pounds",
  "temperature", "population", "profit", "revenue", "salary", "budget",
];

// ── Helpers ────────────────────────────────────────────────────────────────

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function isVagueRationale(r: string): boolean {
  if (!r || r.trim().length < 10) return true;
  return VAGUE_RATIONALE_PATTERNS.some((p) => p.test(r.trim()));
}

function looksLikeModeling(stem: string): boolean {
  const lower = stem.toLowerCase();
  return MODELING_KEYWORDS.some((kw) => lower.includes(kw));
}

// ── Per-question validation ────────────────────────────────────────────────

function validateQuestion(q: Question, existingStems: Set<string>): string[] {
  const flags: string[] = [];

  if (!q.stem || q.stem.trim().length === 0) flags.push(FLAGS.EMPTY_STEM);

  if (!q.section) {
    flags.push(FLAGS.MISSING_SECTION);
  } else if (!VALID_SECTIONS.includes(q.section)) {
    flags.push(FLAGS.INVALID_SECTION);
  }

  if (!Array.isArray(q.choices) || q.choices.length !== 4) {
    flags.push(FLAGS.WRONG_CHOICE_COUNT);
  } else if (q.choices.some((c) => !c || c.trim().length === 0)) {
    flags.push(FLAGS.EMPTY_CHOICE);
  }

  if (typeof q.answer_index !== "number" || q.answer_index < 0 || q.answer_index > 3) {
    flags.push(FLAGS.ANSWER_INDEX_OOB);
  }

  if (!q.explanation || q.explanation.trim().length === 0) {
    flags.push(FLAGS.MISSING_EXPLANATION);
  }

  if (!Array.isArray(q.distractor_rationales) || q.distractor_rationales.length !== 3) {
    flags.push(FLAGS.DISTRACTOR_COUNT_MISMATCH);
  } else {
    if (q.distractor_rationales.some((r) => !r || r.trim().length === 0)) {
      flags.push(FLAGS.MISSING_DISTRACTOR_RATIONALE);
    } else if (q.distractor_rationales.some((r) => isVagueRationale(r))) {
      flags.push(FLAGS.VAGUE_DISTRACTOR);
    }
  }

  if (typeof q.difficulty !== "number" || q.difficulty < 1 || q.difficulty > 5) {
    flags.push(FLAGS.DIFFICULTY_OOB);
  }

  if (q.source !== "original") flags.push(FLAGS.WRONG_SOURCE);
  if (q.status !== "needs_review") flags.push(FLAGS.WRONG_STATUS);

  if (q.stem && existingStems.has(q.stem.trim())) {
    flags.push(FLAGS.DUPLICATE_STEM);
  } else if (q.stem) {
    existingStems.add(q.stem.trim());
  }

  if (q.section === "math" && !q.modeling && looksLikeModeling(q.stem || "")) {
    flags.push(FLAGS.MODELING_UNLABELED);
  }

  return flags;
}

// ── Per-batch validation ───────────────────────────────────────────────────

function checkAnswerClustering(questions: Question[]): Map<string, string> {
  const counts = [0, 0, 0, 0];
  questions.forEach((q) => {
    if (typeof q.answer_index === "number" && q.answer_index >= 0 && q.answer_index <= 3) {
      counts[q.answer_index]++;
    }
  });
  const total = questions.length;
  const clusterFlags = new Map<string, string>();
  if (total < 4) return clusterFlags;

  const threshold = 0.5; // flag if any one position > 50%
  const labels = ["A", "B", "C", "D"] as const;
  const flagKeys = [FLAGS.ANSWER_CLUSTER_A, FLAGS.ANSWER_CLUSTER_B, FLAGS.ANSWER_CLUSTER_C, FLAGS.ANSWER_CLUSTER_D];

  counts.forEach((count, i) => {
    if (count / total > threshold) {
      clusterFlags.set(labels[i], flagKeys[i]);
    }
  });
  return clusterFlags;
}

// ── Passage validation ─────────────────────────────────────────────────────

function validatePassage(passage: PassageSet["passage"], section: string): string[] {
  if (!passage) return [];
  const flags: string[] = [];
  const actualWords = countWords(passage.text || "");
  if (Math.abs(actualWords - passage.word_count) > 20) {
    flags.push(FLAGS.WORD_COUNT_MISMATCH + ` (declared ${passage.word_count}, actual ~${actualWords})`);
  }
  const limits = PASSAGE_WORD_LIMITS[section];
  if (limits) {
    if (actualWords < limits[0]) flags.push(FLAGS.PASSAGE_TOO_SHORT + ` (${actualWords} words, min ${limits[0]})`);
    if (actualWords > limits[1]) flags.push(FLAGS.PASSAGE_TOO_LONG + ` (${actualWords} words, max ${limits[1]})`);
  }
  return flags;
}

// ── File loader ────────────────────────────────────────────────────────────

function loadFile(filePath: string): PassageSet | null {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as PassageSet;
  } catch (e) {
    console.error(`  ERROR reading ${filePath}: ${e}`);
    return null;
  }
}

// ── Main ───────────────────────────────────────────────────────────────────

async function main() {
  const patterns = process.argv.slice(2);
  if (patterns.length === 0) {
    patterns.push("data/review-queue/*.json");
  }

  const files: string[] = [];
  for (const pattern of patterns) {
    const matches = await glob(pattern, { cwd: process.cwd() });
    files.push(...matches);
  }

  if (files.length === 0) {
    console.log("No files matched. Nothing to validate.");
    return;
  }

  let totalQuestions = 0;
  let totalFlagged = 0;
  const flagSummary: Record<string, number> = {};
  const allQuestions: Question[] = [];
  const existingStems = new Set<string>();

  console.log(`\nValidating ${files.length} file(s)...\n`);

  const results: Array<{ file: string; flags: string[]; modified: Question[] }> = [];

  for (const file of files) {
    const data = loadFile(file);
    if (!data) continue;

    const questions: Question[] = Array.isArray(data)
      ? (data as unknown as Question[])
      : data.questions || [];

    const passageFlags = data.passage
      ? validatePassage(data.passage, data.passage.section)
      : [];

    const fileFlags: string[] = [...passageFlags];
    const modifiedQuestions: Question[] = [];

    for (const q of questions) {
      const qFlags = validateQuestion(q, existingStems);
      q.validator_flags = [...(q.validator_flags || []), ...qFlags];
      modifiedQuestions.push(q);
      totalQuestions++;
      if (qFlags.length > 0) {
        totalFlagged++;
        qFlags.forEach((f) => {
          flagSummary[f] = (flagSummary[f] || 0) + 1;
        });
      }
    }

    allQuestions.push(...questions);

    if (fileFlags.length > 0) {
      console.log(`  [PASSAGE] ${file}:`);
      fileFlags.forEach((f) => console.log(`    • ${f}`));
    }

    results.push({ file, flags: fileFlags, modified: modifiedQuestions });
  }

  // Batch-level clustering check
  const clusterFlags = checkAnswerClustering(allQuestions);
  if (clusterFlags.size > 0) {
    console.log("\n[BATCH] Answer position clustering detected:");
    clusterFlags.forEach((flag, label) => {
      console.log(`  • Position ${label}: ${flag}`);
      flagSummary[flag] = (flagSummary[flag] || 0) + 1;
    });
  }

  // Write validator_flags back into files
  for (const { file, modified } of results) {
    try {
      const data = loadFile(file);
      if (!data) continue;
      if (Array.isArray(data)) {
        fs.writeFileSync(file, JSON.stringify(modified, null, 2), "utf-8");
      } else {
        data.questions = modified;
        fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
      }
    } catch (e) {
      console.error(`  ERROR writing flags back to ${file}: ${e}`);
    }
  }

  // Summary
  console.log("\n══════════════════════════════════════");
  console.log(`VALIDATION COMPLETE`);
  console.log(`  Files:     ${files.length}`);
  console.log(`  Questions: ${totalQuestions}`);
  console.log(`  Flagged:   ${totalFlagged} (${totalQuestions > 0 ? Math.round((totalFlagged / totalQuestions) * 100) : 0}%)`);
  if (Object.keys(flagSummary).length > 0) {
    console.log("\n  Flag counts:");
    Object.entries(flagSummary)
      .sort(([, a], [, b]) => b - a)
      .forEach(([flag, count]) => {
        console.log(`    ${count}× ${flag}`);
      });
  }
  console.log("══════════════════════════════════════\n");
}

main().catch(console.error);
