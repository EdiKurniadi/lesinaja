import test from "node:test";
import assert from "node:assert/strict";
import {
  BENCHMARK_FRACTIONS,
  generateAlgebraQuestion,
  generateComparisonQuestion,
  generateConversionQuestion,
  generateOperationQuestion,
  generatePowerQuestion,
  generateQuestionSet,
  getSurvivalTimeLimit,
} from "../lib/game-engine";

test("benchmark fractions memenuhi aturan: desimal maksimal 3 angka di belakang koma", () => {
  assert.ok(BENCHMARK_FRACTIONS.length >= 20, "Harus ada minimal 20 pecahan benchmark");

  for (const item of BENCHMARK_FRACTIONS) {
    const parts = item.decimalStr.split(",");
    if (parts.length > 1) {
      assert.ok(
        parts[1].length <= 3,
        `Pecahan ${item.fractionStr} memiliki ${parts[1].length} digit di belakang koma (${item.decimalStr})`
      );
    }

    assert.ok(item.num > 0 && item.den > 0, "Pembilang dan penyebut harus positif");
    assert.ok(item.fractionStr.includes("/"), "Format pecahan harus a/b");
    assert.ok(item.percentStr.endsWith("%"), "Format persen harus berakhiran %");
    assert.ok(item.tip.length > 5, "Harus menyertakan trik/pembahasan");
  }
});

test("generateConversionQuestion menghasilkan 4 opsi unik dan jawaban benar ada di dalam opsi", () => {
  for (let i = 0; i < 200; i++) {
    const q = generateConversionQuestion();
    assert.equal(q.kind, "conversion");
    assert.ok(q.prompt.length > 5);
    assert.equal(q.options.length, 4, `Harus ada 4 opsi pilihan jawaban: ${JSON.stringify(q)}`);
    const uniqueOptions = new Set(q.options);
    assert.equal(uniqueOptions.size, 4, `Opsi tidak boleh duplikat: ${JSON.stringify(q.options)}`);
    assert.ok(q.options.includes(q.correctAnswer), "Jawaban benar harus terdapat dalam opsi");
    assert.ok(q.tip.length > 0, "Harus ada tips");
  }
});

test("generateOperationQuestion menghasilkan 4 opsi unik dan hasil bilangan bulat/desimal rapi", () => {
  for (let i = 0; i < 200; i++) {
    const q = generateOperationQuestion();
    assert.equal(q.kind, "operation");
    assert.ok(q.prompt.length > 3);
    assert.equal(q.options.length, 4, `Harus ada 4 opsi pilihan jawaban: ${JSON.stringify(q)}`);
    const uniqueOptions = new Set(q.options);
    assert.equal(uniqueOptions.size, 4, `Opsi tidak boleh duplikat: ${JSON.stringify(q.options)}`);
    assert.ok(q.options.includes(q.correctAnswer), "Jawaban benar harus terdapat dalam opsi");
  }
});

test("generateQuestionSet menghasilkan jumlah soal yang diminta", () => {
  const set5 = generateQuestionSet("mixed", 5);
  assert.equal(set5.length, 5);

  const set10 = generateQuestionSet("conversion", 10);
  assert.equal(set10.length, 10);

  const set20 = generateQuestionSet("operation", 20);
  assert.equal(set20.length, 20);
});

test("getSurvivalTimeLimit berkurang dari 45 detik hingga minimal 5 detik", () => {
  assert.equal(getSurvivalTimeLimit(1), 45, "Soal 1 harus 45 detik");
  assert.ok(getSurvivalTimeLimit(5) < 45, "Soal 5 harus berkurang");
  assert.ok(getSurvivalTimeLimit(10) < getSurvivalTimeLimit(5), "Soal 10 harus lebih cepat dari soal 5");
  assert.ok(getSurvivalTimeLimit(25) >= 5, "Tidak boleh kurang dari 5 detik");
  assert.equal(getSurvivalTimeLimit(30), 5, "Harus mentok di 5 detik pada level tinggi");
  assert.equal(getSurvivalTimeLimit(100), 5, "Harus tetap 5 detik");
});

test("generateConversionQuestion memunculkan pecahan non-unit (3/4, 2/5, 3/8, dll.) secara seimbang", () => {
  let nonUnitCount = 0;
  const sampleSize = 200;
  for (let i = 0; i < sampleSize; i++) {
    const q = generateConversionQuestion();
    const hasNonUnit = ["3/4", "2/5", "3/5", "4/5", "3/8", "5/8", "7/8", "2/3", "5/6", "3/10", "7/10", "9/10", "0,75", "0,4", "0,6", "0,8", "0,375", "0,625", "0,875", "0,667", "0,833"].some((val) => q.prompt.includes(val) || q.correctAnswer === val);
    if (hasNonUnit) nonUnitCount++;
  }
  assert.ok(nonUnitCount >= 45, `Pecahan non-unit harus sering muncul (ditemukan: ${nonUnitCount}/${sampleSize})`);
});

test("generateOperationQuestion memuat operasi antar pecahan, desimal, dan persen (bukan hanya pengali bulat)", () => {
  let fractionOrDecimalSecondOperand = 0;
  const sampleSize = 100;
  for (let i = 0; i < sampleSize; i++) {
    const q = generateOperationQuestion();
    const isNonPureIntMultiplier = q.prompt.includes("+") || q.prompt.includes("-") || q.prompt.includes("÷") || q.prompt.includes("0,") || q.prompt.includes("%") || q.prompt.includes("/");
    if (isNonPureIntMultiplier) fractionOrDecimalSecondOperand++;
  }
  assert.ok(fractionOrDecimalSecondOperand >= 50, `Operasi antar pecahan/desimal/persen harus dominan (ditemukan: ${fractionOrDecimalSecondOperand}/${sampleSize})`);
});

test("generateAlgebraQuestion menghasilkan 4 opsi unik dengan pembahasan dan subtext", () => {
  for (let i = 0; i < 200; i++) {
    const q = generateAlgebraQuestion();
    assert.equal(q.kind, "algebra");
    assert.ok(q.prompt.length > 5);
    assert.ok(q.subtext && q.subtext.length > 0);
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4, `Opsi aljabar duplikat: ${JSON.stringify(q.options)}`);
    assert.ok(q.options.includes(q.correctAnswer), `Kunci aljabar hilang: ${JSON.stringify(q)}`);
    assert.ok(!q.correctAnswer.includes("NaN") && !q.correctAnswer.includes("Infinity"));
    assert.ok(q.tip.length > 5);
  }
});

test("generatePowerQuestion menghasilkan 4 opsi unik dan nilai terdefinisi", () => {
  for (let i = 0; i < 200; i++) {
    const q = generatePowerQuestion();
    assert.equal(q.kind, "power");
    assert.ok(q.prompt.length > 5);
    assert.ok(q.subtext && q.subtext.length > 0);
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4, `Opsi pangkat/akar duplikat: ${JSON.stringify(q.options)}`);
    assert.ok(q.options.includes(q.correctAnswer), `Kunci pangkat/akar hilang: ${JSON.stringify(q)}`);
    assert.ok(!q.correctAnswer.includes("NaN") && !q.correctAnswer.includes("Infinity"));
    assert.ok(q.tip.length > 5);
  }
});

test("generateComparisonQuestion menghasilkan 4 opsi unik tanpa ambiguitas", () => {
  for (let i = 0; i < 200; i++) {
    const q = generateComparisonQuestion();
    assert.equal(q.kind, "comparison");
    assert.ok(q.prompt.length > 5);
    assert.ok(q.subtext && q.subtext.length > 0);
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4, `Opsi taksiran/perbandingan duplikat: ${JSON.stringify(q.options)}`);
    assert.ok(q.options.includes(q.correctAnswer), `Kunci taksiran hilang: ${JSON.stringify(q)}`);
    assert.ok(q.tip.length > 5);
  }
});

test("generateQuestionSet mendukung seluruh kategori baru dan mode mixed menyebar merata ke semua tipe", () => {
  const algSet = generateQuestionSet("algebra", 10);
  assert.equal(algSet.length, 10);
  assert.ok(algSet.every((q) => q.kind === "algebra"));

  const powSet = generateQuestionSet("power", 10);
  assert.equal(powSet.length, 10);
  assert.ok(powSet.every((q) => q.kind === "power"));

  const cmpSet = generateQuestionSet("comparison", 10);
  assert.equal(cmpSet.length, 10);
  assert.ok(cmpSet.every((q) => q.kind === "comparison"));

  const mixedSet = generateQuestionSet("mixed", 20);
  assert.equal(mixedSet.length, 20);
  const distinctKinds = new Set(mixedSet.map((q) => q.kind));
  assert.equal(distinctKinds.size, 5, `Mode mixed 20 soal harus mencakup semua 5 tipe (ditemukan: ${[...distinctKinds].join(", ")})`);
  const uniquePrompts = new Set(mixedSet.map((q) => q.prompt));
  assert.ok(uniquePrompts.size >= 18, `Mode mixed harus minim duplikasi prompt (unik: ${uniquePrompts.size}/20)`);
});
