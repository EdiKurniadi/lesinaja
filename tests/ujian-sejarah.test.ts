import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { UJIAN_PACKAGES, ALL_TRYOUT_PACKAGES, getPackage, getPackageForReview, getQuestion } from "../lib/content";
import { extractQuestionImageUrls } from "../lib/asset-preload";
import { generateRotatingPackageCode, resolveExamPackageByStartCode, shuffleExamQuestions } from "../lib/exam-security";
import { scoreAttempt } from "../lib/scoring";

const specs = [
  { id: "ujian-sejarah-kelas-x-sas-ganjil-2026", count: 49 },
  { id: "ujian-sejarah-kelas-xi-sas-ganjil-2026", count: 50 },
];

test("kedua paket Sejarah dapat dibuka dengan kode ujian dan dinilai setelah soal serta opsi diacak", () => {
  const timestamp = 1_795_400_000_000;
  const codes = UJIAN_PACKAGES.map((pkg) => generateRotatingPackageCode(pkg.id, timestamp));
  assert.equal(new Set(codes).size, UJIAN_PACKAGES.length);

  for (const spec of specs) {
    const pkg = getPackage(spec.id)!;
    assert.ok(UJIAN_PACKAGES.includes(pkg));
    assert.equal(getPackageForReview(spec.id), pkg);
    assert.equal(ALL_TRYOUT_PACKAGES.some((item) => item.id === spec.id), false);
    assert.equal(pkg.questions.length, spec.count);
    assert.equal(pkg.durationMinutes, 90);
    assert.equal(resolveExamPackageByStartCode(UJIAN_PACKAGES, generateRotatingPackageCode(spec.id, timestamp), timestamp), pkg);

    const answers: Record<string, string> = {};
    const wrong: Record<string, string> = {};
    for (const question of shuffleExamQuestions(pkg.questions, "SEJARAH::2026", pkg.kind)) {
      assert.equal(getQuestion(question.id)?.id, question.id);
      assert.equal(question.choices.length, 5);
      assert.equal(question.choices.filter((choice) => choice.score === 5).length, 1);
      assert.equal(question.choices.filter((choice) => choice.score === 0).length, 4);
      assert.ok(question.explanation.trim());
      assert.doesNotMatch(question.prompt + question.choices.map((choice) => choice.label).join(" "), /\(Benar\)|rId\d|undefined/);
      answers[question.id] = question.choices.find((choice) => choice.score === 5)!.id;
      wrong[question.id] = question.choices.find((choice) => choice.score === 0)!.id;
    }
    const meta = { id: `test-${spec.id}`, packageId: spec.id, startedAt: timestamp, completedAt: timestamp + 60_000 };
    const perfect = scoreAttempt(pkg.questions, answers, meta);
    assert.equal(perfect.totalScore, spec.count * 5);
    assert.equal((perfect.totalScore / (spec.count * 5)) * 100, 100);
    assert.equal(scoreAttempt(pkg.questions, wrong, meta).totalScore, 0);
    assert.equal(scoreAttempt(pkg.questions, {}, meta).totalScore, 0);
  }
});

test("dua gambar kelas X tersedia untuk cache sebelum ujian offline", () => {
  const pkg = getPackage(specs[0].id)!;
  const urls = extractQuestionImageUrls(pkg.questions);
  assert.deepEqual(urls, [
    "/ujian/sejarah-sas-2026/dokumen-soal-09.png",
    "/ujian/sejarah-sas-2026/benda-soal-24.png",
  ]);
  for (const url of urls) assert.ok(existsSync(join(process.cwd(), "public", url)), url);
  assert.match(pkg.questions[8].prompt, /dokumen-soal-09\.png/);
  assert.match(pkg.questions[23].prompt, /benda-soal-24\.png/);
});
