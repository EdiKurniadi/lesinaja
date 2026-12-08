import test from "node:test";
import assert from "node:assert/strict";
import {
  generatePolaAngkaQuestion,
  generatePolaAngkaSet,
  getPolaAngkaSurvivalTimeLimit,
  type PolaAngkaQuestion,
  type PolaAngkaQuestionKind,
} from "../lib/pola-angka-engine";

function assertQuestionValid(q: PolaAngkaQuestion, expectedKind?: PolaAngkaQuestionKind) {
  if (expectedKind) {
    assert.equal(q.kind, expectedKind);
  }

  assert.equal(q.options.length, 4, `Expected 4 options, got ${q.options.length}`);
  assert.equal(new Set(q.options).size, 4, `Duplicate options found: ${q.options.join(", ")}`);
  assert.ok(
    q.options.includes(q.correctAnswer),
    `Correct answer ${q.correctAnswer} missing from options ${q.options.join(", ")}`
  );

  for (const opt of q.options) {
    assert.ok(!opt.includes("NaN") && !opt.includes("Infinity"), `Invalid option: ${opt}`);
    const parsed = Number(opt);
    assert.ok(Number.isInteger(parsed) && Number.isFinite(parsed), `Non-integer option: ${opt}`);
  }

  assert.ok(q.patternName.trim().length > 0, "patternName must be non-empty");
  assert.ok(q.formulaHint.trim().length > 0, "formulaHint must be non-empty");
  assert.ok(q.tip.trim().length > 0, "tip must be non-empty");
  assert.ok(q.steps.length >= 2, "steps must contain at least 2 entries");

  if (q.kind === "deret") {
    assert.ok(Array.isArray(q.sequence), "deret question must define sequence");
    assert.ok(q.sequence!.length >= 6, "sequence should have at least 6 items");
    const missingCount = q.sequence!.filter((item) => item === "?").length;
    assert.equal(missingCount, 1, "deret sequence must contain exactly one '?'");
  } else {
    assert.ok(q.table, `${q.kind} question must define table`);
    const flatCells = q.table!.rows.flat();
    const missingCount = flatCells.filter((cell) => cell === "?").length;
    assert.equal(missingCount, 1, `table must contain exactly one '?' in ${q.patternName}`);

    if (q.kind === "suku-ke-n") {
      assert.deepEqual(q.table!.headers, ["Suku ke-n", "Nilai"]);
    }
  }
}

test("matriks-horizontal generates valid tables across 150 iterations", () => {
  for (let i = 1; i <= 150; i++) {
    const q = generatePolaAngkaQuestion("matriks-horizontal", i);
    assertQuestionValid(q, "matriks-horizontal");
  }
});

test("matriks-vertikal generates valid tables across 150 iterations", () => {
  for (let i = 1; i <= 150; i++) {
    const q = generatePolaAngkaQuestion("matriks-vertikal", i);
    assertQuestionValid(q, "matriks-vertikal");
  }
});

test("suku-ke-n generates valid 2-column tables across 150 iterations", () => {
  for (let i = 1; i <= 150; i++) {
    const q = generatePolaAngkaQuestion("suku-ke-n", i);
    assertQuestionValid(q, "suku-ke-n");
  }
});

test("deret generates valid sequences across 150 iterations", () => {
  for (let i = 1; i <= 150; i++) {
    const q = generatePolaAngkaQuestion("deret", i);
    assertQuestionValid(q, "deret");
  }
});

test("generatePolaAngkaSet('mixed', 20) covers all 4 kinds evenly", () => {
  const questions = generatePolaAngkaSet("mixed", 20);
  assert.equal(questions.length, 20);

  const counts: Record<PolaAngkaQuestionKind, number> = {
    "matriks-horizontal": 0,
    "matriks-vertikal": 0,
    "suku-ke-n": 0,
    deret: 0,
  };

  for (const q of questions) {
    assertQuestionValid(q);
    counts[q.kind] += 1;
  }

  for (const [kind, count] of Object.entries(counts)) {
    assert.equal(count, 5, `Expected 5 questions for ${kind}, got ${count}`);
  }
});

test("getPolaAngkaSurvivalTimeLimit decreases monotonically within expected bounds", () => {
  assert.equal(getPolaAngkaSurvivalTimeLimit(1), 45);
  assert.equal(getPolaAngkaSurvivalTimeLimit(30), 14);

  let prev = getPolaAngkaSurvivalTimeLimit(1);
  for (let q = 2; q <= 30; q++) {
    const cur = getPolaAngkaSurvivalTimeLimit(q);
    assert.ok(cur > 0 && cur <= prev, `Time limit at Q${q} (${cur}) should be <= Q${q - 1} (${prev})`);
    prev = cur;
  }
});
