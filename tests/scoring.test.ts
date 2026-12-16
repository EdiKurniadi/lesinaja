import test from "node:test";
import assert from "node:assert/strict";
import { DRILL_PACKAGES, EXAM_PACKAGES, MINI_TRYOUT_PACKAGES, getDrillPackage, getQuestion, validateContent } from "../lib/content";
import { EXAM_RULES } from "../lib/exam-rules";
import { scoreAttempt, updateDrillStat } from "../lib/scoring";

function answerWithScore(question: (typeof EXAM_PACKAGES)[number]["questions"][number], score: number) {
  return question.choices.find((choice) => choice.score === score)?.id;
}

test("seluruh bank soal memenuhi kontrak konten", () => {
  assert.deepEqual(validateContent(), []);
  for (const examPackage of EXAM_PACKAGES) {
    assert.equal(examPackage.questions.length, 110);
    assert.equal(examPackage.questions.filter((question) => question.category === "TWK").length, 30);
    assert.equal(examPackage.questions.filter((question) => question.category === "TIU").length, 35);
    assert.equal(examPackage.questions.filter((question) => question.category === "TKP").length, 45);
  }
});

test("topik drill lama memiliki dua paket sementara topik khusus memiliki jumlah paket terspesifikasi", () => {
  assert.equal(DRILL_PACKAGES.length, 97);
  const groups = new Map<string, typeof DRILL_PACKAGES>();
  for (const drillPackage of DRILL_PACKAGES) {
    assert.equal(drillPackage.questions.length, drillPackage.topic === "Campuran" ? 25 : 10);
    assert.ok(drillPackage.questions.every((question) => question.category === drillPackage.category && question.topic === drillPackage.topic));
    const key = `${drillPackage.category}:${drillPackage.topic}`;
    groups.set(key, [...(groups.get(key) ?? []), drillPackage]);
  }
  assert.equal(groups.size, 24);
  for (const legacyTiuTopic of ["TIU:Kemampuan Verbal", "TIU:Kemampuan Numerik", "TIU:Deret & Pola", "TIU:Logika Analitis"]) {
    assert.equal(groups.has(legacyTiuTopic), false);
  }
  assert.equal(groups.get("TWK:Pilar Negara")?.length, 4);
  assert.equal(groups.get("TWK:Bahasa Indonesia")?.length, 4);
  assert.equal(groups.get("TWK:Nasionalisme")?.length, 5);
  assert.equal(groups.get("TWK:Integritas")?.length, 5);
  assert.equal(groups.get("TWK:Bela Negara")?.length, 5);
  assert.equal(groups.get("TIU:Aritmatika Sosial")?.length, 5);
  assert.equal(groups.get("TIU:Perbandingan")?.length, 5);
  assert.equal(groups.get("TIU:Pemodelan Matematika")?.length, 6);
  assert.equal(groups.get("TIU:Statistika")?.length, 2);
  assert.equal(groups.get("TIU:Geometri")?.length, 2);
  assert.equal(groups.get("TIU:Kombinatorika & Peluang")?.length, 2);
  assert.equal(groups.get("TIU:Pecahan, Desimal & Persen")?.length, 5);
  assert.equal(groups.get("TIU:Pola Angka")?.length, 5);
  assert.equal(groups.get("TIU:Silogisme")?.length, 5);
  assert.equal(groups.get("TIU:Penalaran Analitis")?.length, 5);
  assert.equal(groups.get("TIU:Campuran")?.length, 1);
  assert.equal(groups.get("TKP:Pelayanan Publik")?.length, 5);
  assert.equal(groups.get("TKP:Profesionalisme")?.length, 5);
  assert.equal(groups.get("TKP:Jejaring Kerja")?.length, 5);
  assert.equal(groups.get("TKP:Teknologi Informasi")?.length, 5);
  assert.equal(groups.get("TKP:Sosial Budaya")?.length, 5);
  assert.ok([...groups.entries()].every(([topic, packages]) => {
    if (["TIU:Campuran"].includes(topic)) return packages.length === 1;
    if (["TWK:Pilar Negara", "TWK:Bahasa Indonesia"].includes(topic)) return packages.length === 4;
    if (["TIU:Pemodelan Matematika"].includes(topic)) return packages.length === 6;
    if (["TWK:Nasionalisme", "TWK:Integritas", "TWK:Bela Negara", "TIU:Aritmatika Sosial", "TIU:Perbandingan", "TIU:Pecahan, Desimal & Persen", "TIU:Pola Angka", "TIU:Silogisme", "TIU:Penalaran Analitis", "TKP:Pelayanan Publik", "TKP:Profesionalisme", "TKP:Jejaring Kerja", "TKP:Teknologi Informasi", "TKP:Sosial Budaya"].includes(topic)) return packages.length === 5;
    return packages.length === 2;
  }));
  assert.equal(new Set(DRILL_PACKAGES.flatMap((item) => item.questions.map((question) => question.id))).size, 985);
});

for (const { topic, slug } of [
  { topic: "Aritmatika Sosial", slug: "aritmatika-sosial" },
  { topic: "Perbandingan", slug: "perbandingan" },
  { topic: "Pecahan, Desimal & Persen", slug: "pecahan-desimal-dan-persen" },
  { topic: "Pola Angka", slug: "pola-angka" },
  { topic: "Silogisme", slug: "silogisme" },
  { topic: "Penalaran Analitis", slug: "penalaran-analitis" },
]) {
  test(`lima paket ${topic} memuat 50 soal TIU berurutan dengan kunci merata A-E`, () => {
    const packages = DRILL_PACKAGES
      .filter((item) => item.category === "TIU" && item.topic === topic)
      .sort((left, right) => left.sequence - right.sequence);
    assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4, 5]);
    assert.deepEqual(
      packages.map((item) => item.id),
      [1, 2, 3, 4, 5].map((n) => `tiu-${slug}-${n}`),
    );

    for (const pkg of packages) {
      const counts: Record<string, number> = { a: 0, b: 0, c: 0, d: 0, e: 0 };
      for (const q of pkg.questions) {
        const correctId = answerWithScore(q, 5);
        assert.ok(correctId);
        counts[correctId] = (counts[correctId] ?? 0) + 1;
      }
      assert.deepEqual(counts, { a: 2, b: 2, c: 2, d: 2, e: 2 });
    }

    const questions = packages.flatMap((item) => item.questions);
    assert.equal(questions.length, 50);
    assert.equal(new Set(questions.map((question) => question.prompt)).size, 50);
    assert.deepEqual(
      questions.map((question) => question.id),
      Array.from({ length: 50 }, (_, index) => `tiu-${slug}-${String(index + 1).padStart(3, "0")}`),
    );
    assert.ok(questions.every((question) => question.choices.length === 5));
    assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 5).length === 1));
    assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 0).length === 4));
    assert.ok(questions.every((question) => question.explanation.trim().length > 0));
  });
}

test("satu paket Campuran memuat 25 soal TIU numerik beserta 3-5 petunjuk bertahap", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TIU" && item.topic === "Campuran")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1]);
  assert.deepEqual(packages.map((item) => item.id), ["tiu-campuran-1"]);
  assert.equal(packages[0].durationMinutes, 25);

  const questions = packages[0].questions;
  assert.equal(questions.length, 25);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 25);
  assert.deepEqual(
    questions.map((question) => question.id),
    Array.from({ length: 25 }, (_, index) => `tiu-campuran-${String(index + 1).padStart(3, "0")}`),
  );
  assert.ok(questions.every((question) => question.choices.length === 5));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 5).length === 1));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 0).length === 4));
  assert.ok(questions.every((question) => question.explanation.trim().length > 0));
  assert.ok(
    questions.every(
      (question) =>
        Array.isArray(question.hints) &&
        question.hints.length >= 3 &&
        question.hints.length <= 5 &&
        question.hints.every((hint) => hint.trim().length > 0),
    ),
  );
});

test("enam paket Pemodelan Matematika memuat 60 soal TIU berurutan dengan kunci merata A-E", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TIU" && item.topic === "Pemodelan Matematika")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(
    packages.map((item) => item.id),
    [1, 2, 3, 4, 5, 6].map((n) => `tiu-pemodelan-matematika-${n}`),
  );
  assert.ok(packages.slice(0, 3).every((pkg) => pkg.title.includes("Jarak, Kecepatan & Waktu")));
  assert.ok(packages.slice(3, 6).every((pkg) => pkg.title.includes("Masalah Umur")));

  for (const pkg of packages) {
    const counts: Record<string, number> = { a: 0, b: 0, c: 0, d: 0, e: 0 };
    for (const q of pkg.questions) {
      const correctId = answerWithScore(q, 5);
      assert.ok(correctId);
      counts[correctId] = (counts[correctId] ?? 0) + 1;
    }
    assert.deepEqual(counts, { a: 2, b: 2, c: 2, d: 2, e: 2 });
  }

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 60);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 60);
  assert.deepEqual(
    questions.map((question) => question.id),
    Array.from({ length: 60 }, (_, index) => `tiu-pemodelan-matematika-${String(index + 1).padStart(3, "0")}`),
  );
  assert.ok(questions.every((question) => question.choices.length === 5));
  assert.ok(questions.every((question) => new Set(question.choices.map((c) => c.label.trim())).size === 5));
  assert.ok(questions.every((question) => question.choices.every((c) => c.label.trim().length > 0)));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 5).length === 1));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 0).length === 4));
  assert.ok(questions.every((question) => question.explanation.trim().length > 0));
});

for (const { topic, slug } of [
  { topic: "Statistika", slug: "statistika" },
  { topic: "Geometri", slug: "geometri" },
  { topic: "Kombinatorika & Peluang", slug: "kombinatorika-dan-peluang" },
]) {
  test(`dua paket ${topic} memuat 20 soal TIU berurutan dengan kunci merata A-E`, () => {
    const packages = DRILL_PACKAGES
      .filter((item) => item.category === "TIU" && item.topic === topic)
      .sort((left, right) => left.sequence - right.sequence);
    assert.deepEqual(packages.map((item) => item.sequence), [1, 2]);
    assert.deepEqual(
      packages.map((item) => item.id),
      [1, 2].map((n) => `tiu-${slug}-${n}`),
    );

    for (const pkg of packages) {
      const counts: Record<string, number> = { a: 0, b: 0, c: 0, d: 0, e: 0 };
      for (const q of pkg.questions) {
        const correctId = answerWithScore(q, 5);
        assert.ok(correctId);
        counts[correctId] = (counts[correctId] ?? 0) + 1;
      }
      assert.deepEqual(counts, { a: 2, b: 2, c: 2, d: 2, e: 2 });
    }

    const questions = packages.flatMap((item) => item.questions);
    assert.equal(questions.length, 20);
    assert.equal(new Set(questions.map((question) => question.prompt)).size, 20);
    assert.deepEqual(
      questions.map((question) => question.id),
      Array.from({ length: 20 }, (_, index) => `tiu-${slug}-${String(index + 1).padStart(3, "0")}`),
    );
    assert.ok(questions.every((question) => question.choices.length === 5));
    assert.ok(questions.every((question) => new Set(question.choices.map((c) => c.label.trim())).size === 5));
    assert.ok(questions.every((question) => question.choices.every((c) => c.label.trim().length > 0)));
    assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 5).length === 1));
    assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 0).length === 4));
    assert.ok(questions.every((question) => question.explanation.trim().length > 0));
  });
}

test("empat paket Bahasa Indonesia memuat 40 soal sumber secara berurutan", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TWK" && item.topic === "Bahasa Indonesia")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4]);
  assert.deepEqual(packages.map((item) => item.id), [
    "twk-bahasa-indonesia-1",
    "twk-bahasa-indonesia-2",
    "twk-bahasa-indonesia-3",
    "twk-bahasa-indonesia-4",
  ]);

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 40);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 40);
  assert.ok(questions.every((question) => question.choices.length === 5));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 5).length === 1));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 0).length === 4));
  assert.ok(questions.every((question) => question.explanation.trim().length > 0));
});

test("empat paket Pilar Negara memuat 40 soal sumber secara berurutan", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TWK" && item.topic === "Pilar Negara")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4]);
  assert.deepEqual(packages.map((item) => item.id), [
    "twk-pilar-negara-1",
    "twk-pilar-negara-2",
    "twk-pilar-negara-3",
    "twk-pilar-negara-4",
  ]);

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 40);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 40);
  assert.ok(questions.every((question) => question.choices.length === 5));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 5).length === 1));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 0).length === 4));
  assert.ok(questions.every((question) => question.explanation.trim().length > 0));
});

test("lima paket Nasionalisme memuat 50 soal sumber secara berurutan", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TWK" && item.topic === "Nasionalisme")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4, 5]);
  assert.deepEqual(packages.map((item) => item.id), [
    "twk-nasionalisme-1",
    "twk-nasionalisme-2",
    "twk-nasionalisme-3",
    "twk-nasionalisme-4",
    "twk-nasionalisme-5",
  ]);

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 50);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 50);
  assert.deepEqual(questions.map((question) => question.id), Array.from(
    { length: 50 },
    (_, index) => `twk-nasionalisme-${String(index + 1).padStart(3, "0")}`,
  ));
  assert.ok(questions.every((question) => question.choices.length === 5));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 5).length === 1));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 0).length === 4));
  assert.ok(questions.every((question) => question.explanation.trim().length > 0));
});

test("kunci Nasionalisme yang bertentangan dengan pembahasan mengikuti koreksi semantis", () => {
  const expectedAnswers: Record<number, string> = { 4: "c", 5: "b", 23: "e" };
  for (const [number, expected] of Object.entries(expectedAnswers)) {
    const question = getQuestion(`twk-nasionalisme-${String(number).padStart(3, "0")}`);
    assert.ok(question);
    assert.equal(answerWithScore(question, 5), expected);
    assert.match(question.explanation, new RegExp(`opsi ${expected.toUpperCase()} benar`, "i"));
  }

  const nasionalismeText = DRILL_PACKAGES
    .filter((item) => item.topic === "Nasionalisme")
    .flatMap((item) => item.questions)
    .map((item) => [item.prompt, ...item.choices.map((choice) => choice.label), item.explanation].join(" "))
    .join(" ");
  assert.doesNotMatch(
    nasionalismeText,
    /kerjasama|pemukiman|konkrit|kondusifitas|ekstrim|mengorganisir|meminimalisir|Mencekik/,
  );
});

test("lima paket Integritas memuat 50 soal sumber secara berurutan", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TWK" && item.topic === "Integritas")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4, 5]);
  assert.deepEqual(packages.map((item) => item.id), [
    "twk-integritas-1",
    "twk-integritas-2",
    "twk-integritas-3",
    "twk-integritas-4",
    "twk-integritas-5",
  ]);

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 50);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 50);
  assert.deepEqual(questions.map((question) => question.id), Array.from(
    { length: 50 },
    (_, index) => `twk-integritas-${String(index + 1).padStart(3, "0")}`,
  ));
  assert.ok(questions.every((question) => question.choices.length === 5));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 5).length === 1));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 0).length === 4));
  assert.ok(questions.every((question) => question.explanation.trim().length > 0));
});

test("soal Integritas nomor 34 memakai koreksi semantis dan ejaan yang telah dirapikan", () => {
  const question = getQuestion("twk-integritas-034");
  assert.ok(question);
  assert.equal(answerWithScore(question, 5), "c");
  assert.match(question.explanation, /Opsi C benar/);
  assert.match(question.explanation, /Opsi E salah/);

  const integritasText = DRILL_PACKAGES
    .filter((item) => item.topic === "Integritas")
    .flatMap((item) => item.questions)
    .map((item) => [item.prompt, ...item.choices.map((choice) => choice.label), item.explanation].join(" "))
    .join(" ");
  assert.doesNotMatch(integritasText, /beresiko|obyektif|ketegangan komitmen|mengembangkankan|Seorang analisis data/);
});

test("lima paket Bela Negara memuat 50 soal sumber secara berurutan", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TWK" && item.topic === "Bela Negara")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4, 5]);
  assert.deepEqual(packages.map((item) => item.id), [
    "twk-bela-negara-1",
    "twk-bela-negara-2",
    "twk-bela-negara-3",
    "twk-bela-negara-4",
    "twk-bela-negara-5",
  ]);

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 50);
  assert.deepEqual(questions.map((question) => question.id), Array.from(
    { length: 50 },
    (_, index) => `twk-bela-negara-${String(index + 1).padStart(3, "0")}`,
  ));
  assert.ok(questions.every((question) => question.choices.length === 5));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 5).length === 1));
  assert.ok(questions.every((question) => question.choices.filter((choice) => choice.score === 0).length === 4));
  assert.ok(questions.every((question) => question.explanation.trim().length > 0));

  assert.equal(questions[8].prompt, questions[18].prompt);
  assert.equal(answerWithScore(questions[8], 5), "a");
  assert.equal(answerWithScore(questions[18], 5), "c");
});

test("kunci dan label pembahasan Bela Negara mengikuti koreksi semantis", () => {
  const expectedAnswers: Record<number, string> = { 9: "a", 20: "e", 28: "e", 39: "a", 42: "e", 46: "e" };
  for (const [number, expected] of Object.entries(expectedAnswers)) {
    const question = getQuestion(`twk-bela-negara-${String(number).padStart(3, "0")}`);
    assert.ok(question);
    assert.equal(answerWithScore(question, 5), expected);
  }

  assert.match(getQuestion("twk-bela-negara-020")!.explanation, /Jadi, opsi E benar/);
  assert.match(getQuestion("twk-bela-negara-028")!.explanation, /Opsi B salah karena menyerahkan/);
  assert.match(getQuestion("twk-bela-negara-039")!.explanation, /Jadi, opsi A benar/);
  assert.match(getQuestion("twk-bela-negara-046")!.explanation, /Opsi C salah karena fokus melapor/);
});

test("lima paket Pelayanan Publik memuat 50 soal sumber dan gradasi skor secara berurutan", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TKP" && item.topic === "Pelayanan Publik")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4, 5]);
  assert.deepEqual(packages.map((item) => item.id), [
    "tkp-pelayanan-publik-1",
    "tkp-pelayanan-publik-2",
    "tkp-pelayanan-publik-3",
    "tkp-pelayanan-publik-4",
    "tkp-pelayanan-publik-5",
  ]);

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 50);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 50);
  assert.deepEqual(questions.map((question) => question.id), Array.from(
    { length: 50 },
    (_, index) => `tkp-pelayanan-publik-${String(index + 1).padStart(3, "0")}`,
  ));

  const expectedBestChoices = "EACEDABCEDDAEDEBCDEEABCDCEBDCACDCDBDECADCBDECDBCAE".toLowerCase();
  questions.forEach((question, index) => {
    assert.equal(question.choices.length, 5);
    assert.deepEqual(question.choices.map((choice) => choice.score).sort(), [1, 2, 3, 4, 5]);
    assert.equal(answerWithScore(question, 5), expectedBestChoices[index]);
    assert.ok(question.explanation.trim().length > 0);
    question.choices.forEach((choice, choiceIndex) => {
      const label = String.fromCharCode(65 + choiceIndex);
      assert.match(question.explanation, new RegExp(`${label} \\(${choice.score}\\)`));
    });
  });

  const sourceText = questions
    .map((item) => [item.prompt, ...item.choices.map((choice) => choice.label), item.explanation].join(" "))
    .join(" ");
  assert.equal(sourceText.match(/…/g)?.length, 38);
  assert.doesNotMatch(sourceText, /seorang masyarakat|beberapa masyarakat|�/i);
  assert.match(sourceText, /Salah seorang orang tua siswa/);
  assert.equal(getQuestion("d3-tkp-01"), undefined);
});

test("lima paket Profesionalisme memuat 50 soal sumber dan gradasi skor secara berurutan", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TKP" && item.topic === "Profesionalisme")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4, 5]);
  assert.deepEqual(packages.map((item) => item.id), [
    "tkp-profesionalisme-1",
    "tkp-profesionalisme-2",
    "tkp-profesionalisme-3",
    "tkp-profesionalisme-4",
    "tkp-profesionalisme-5",
  ]);

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 50);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 50);
  assert.deepEqual(questions.map((question) => question.id), Array.from(
    { length: 50 },
    (_, index) => `tkp-profesionalisme-${String(index + 1).padStart(3, "0")}`,
  ));

  const expectedBestChoices = "ACBBCDBBCAEABBCCBCBEDDCEBBCDCDCCCCBDDCCCBBABAADEBC".toLowerCase();
  questions.forEach((question, index) => {
    assert.equal(question.choices.length, 5);
    assert.deepEqual(question.choices.map((choice) => choice.score).sort(), [1, 2, 3, 4, 5]);
    assert.equal(answerWithScore(question, 5), expectedBestChoices[index]);
    assert.ok(question.explanation.trim().length > 0);
    question.choices.forEach((choice, choiceIndex) => {
      const label = String.fromCharCode(65 + choiceIndex);
      assert.match(question.explanation, new RegExp(`${label} \\(${choice.score}\\):`));
    });
  });

  const sourceText = questions
    .map((item) => [item.prompt, ...item.choices.map((choice) => choice.label), item.explanation].join(" "))
    .join(" ");
  assert.doesNotMatch(sourceText, /konkrit|obyektif|\bijin\b|hirarki|�/i);
  assert.match(questions[2].explanation, /profesionalisme konstruktif/i);
  assert.match(questions[49].explanation, /D \(2\):[\s\S]+A \(1\):/);
  assert.equal(getQuestion("d3-tkp-11"), undefined);
});

test("lima paket Jejaring Kerja memuat 50 soal sumber dan gradasi skor secara berurutan", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TKP" && item.topic === "Jejaring Kerja")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4, 5]);
  assert.deepEqual(packages.map((item) => item.id), [
    "tkp-jejaring-kerja-1",
    "tkp-jejaring-kerja-2",
    "tkp-jejaring-kerja-3",
    "tkp-jejaring-kerja-4",
    "tkp-jejaring-kerja-5",
  ]);

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 50);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 50);
  assert.deepEqual(questions.map((question) => question.id), Array.from(
    { length: 50 },
    (_, index) => `tkp-jejaring-kerja-${String(index + 1).padStart(3, "0")}`,
  ));

  const expectedBestChoices = "AACBBCBBCBCBBBCCCCCBDBCDCDBBCEDCBAAEDCCADBCBADCCAB".toLowerCase();
  questions.forEach((question, index) => {
    assert.equal(question.choices.length, 5);
    assert.deepEqual(question.choices.map((choice) => choice.score).sort(), [1, 2, 3, 4, 5]);
    assert.equal(answerWithScore(question, 5), expectedBestChoices[index]);
    assert.ok(question.explanation.trim().length > 0);
    question.choices.forEach((choice, choiceIndex) => {
      const label = String.fromCharCode(65 + choiceIndex);
      assert.match(question.explanation, new RegExp(`${label} \\(${choice.score}\\):`));
    });
  });

  const sourceText = questions
    .map((item) => [item.prompt, ...item.choices.map((choice) => choice.label), item.explanation].join(" "))
    .join(" ");
  assert.doesNotMatch(sourceText, /hirarki|obyektif|\banalisa\b|batasan batasan|keharmoniskan|pembahasaan|memperpermalukan|\bmerespon\b|�|[\u200b-\u200d\ufeff]/i);
  assert.match(questions[0].prompt, /proyek\. Bagaimana/);
  assert.match(questions[20].explanation, /Opsi ini memperoleh skor 5/i);
  assert.equal(getQuestion("d3-tkp-03"), undefined);
  assert.equal(getQuestion("d3-tkp-15"), undefined);
});

test("lima paket Sosial Budaya memuat 50 soal sumber PDF dan gradasi skor secara berurutan", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TKP" && item.topic === "Sosial Budaya")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4, 5]);
  assert.deepEqual(packages.map((item) => item.id), [
    "tkp-sosial-budaya-1",
    "tkp-sosial-budaya-2",
    "tkp-sosial-budaya-3",
    "tkp-sosial-budaya-4",
    "tkp-sosial-budaya-5",
  ]);

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 50);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 50);
  assert.deepEqual(questions.map((question) => question.id), Array.from(
    { length: 50 },
    (_, index) => `tkp-sosial-budaya-${String(index + 1).padStart(3, "0")}`,
  ));

  const expectedBestChoices = "ABCDEABCDEABCDEABCDEABCDEABCDEABCDEABCDEABCDEABCDE".toLowerCase();
  questions.forEach((question, index) => {
    assert.equal(question.choices.length, 5);
    assert.deepEqual(question.choices.map((choice) => choice.score).sort(), [1, 2, 3, 4, 5]);
    assert.equal(answerWithScore(question, 5), expectedBestChoices[index]);
    assert.match(question.prompt, /\n\n/);
    assert.match(question.explanation, new RegExp(`Jawaban terbaik: ${expectedBestChoices[index]}`, "i"));
    question.choices.forEach((choice, choiceIndex) => {
      const label = String.fromCharCode(65 + choiceIndex);
      assert.match(question.explanation, new RegExp(`${label} \\(${choice.score}\\):`));
    });
  });

  const sourceText = questions
    .map((item) => [item.prompt, ...item.choices.map((choice) => choice.label), item.explanation].join(" "))
    .join(" ");
  assert.doesNotMatch(sourceText, /�|[\u200b-\u200d\ufeff]/);
  assert.match(questions[0].prompt, /Tim Anda terdiri dari pegawai yang berasal dari beberapa daerah/);
  assert.match(questions[49].prompt, /Dalam proyek akhir, anggota tim berbeda pendapat/);
  assert.equal(getQuestion("d3-tkp-07"), undefined);
  assert.equal(getQuestion("d3-tkp-08"), undefined);
});

test("lima paket Teknologi Informasi memuat 50 soal sumber PDF dan gradasi skor secara berurutan", () => {
  const packages = DRILL_PACKAGES
    .filter((item) => item.category === "TKP" && item.topic === "Teknologi Informasi")
    .sort((left, right) => left.sequence - right.sequence);
  assert.deepEqual(packages.map((item) => item.sequence), [1, 2, 3, 4, 5]);
  assert.deepEqual(packages.map((item) => item.id), [
    "tkp-teknologi-informasi-1",
    "tkp-teknologi-informasi-2",
    "tkp-teknologi-informasi-3",
    "tkp-teknologi-informasi-4",
    "tkp-teknologi-informasi-5",
  ]);

  const questions = packages.flatMap((item) => item.questions);
  assert.equal(questions.length, 50);
  assert.equal(new Set(questions.map((question) => question.prompt)).size, 50);
  assert.deepEqual(questions.map((question) => question.id), Array.from(
    { length: 50 },
    (_, index) => `tkp-teknologi-informasi-${String(index + 1).padStart(3, "0")}`,
  ));

  const expectedBestChoices = "becadcebdaecbdadbeaccaedbeadcbacdbebdaecdebcaecadb";
  questions.forEach((question, index) => {
    assert.equal(question.choices.length, 5);
    assert.deepEqual(question.choices.map((choice) => choice.score).sort(), [1, 2, 3, 4, 5]);
    assert.equal(answerWithScore(question, 5), expectedBestChoices[index]);
    assert.match(question.prompt, /\n\n/);
    assert.match(question.explanation, new RegExp(`Jawaban terbaik: ${expectedBestChoices[index]}`, "i"));
    question.choices.forEach((choice, choiceIndex) => {
      const label = String.fromCharCode(65 + choiceIndex);
      assert.match(question.explanation, new RegExp(`${label} \\(${choice.score}\\):`));
    });
  });

  const sourceText = questions
    .map((item) => [item.prompt, ...item.choices.map((choice) => choice.label), item.explanation].join(" "))
    .join(" ");
  assert.doesNotMatch(sourceText, /�|[\u200b-\u200d\ufeff]/);
  assert.match(questions[0].prompt, /Sebuah unit pelayanan mulai menerapkan sistem penyimpanan digital/);
  assert.match(questions[49].prompt, /Pegawai mengolah data masyarakat/);
  assert.equal(getQuestion("d3-tkp-05"), undefined);
  assert.equal(getQuestion("d3-tkp-06"), undefined);
});

test("paket mock gabungan tidak lagi tersedia sebagai drill", () => {
  assert.equal(getDrillPackage("twk-integritas-dan-bela-negara-1"), undefined);
  assert.equal(getQuestion("d3-twk-24"), undefined);
  assert.ok(DRILL_PACKAGES.every((item) => item.topic !== "Integritas & Bela Negara"));
});

test("jawaban sempurna menghasilkan skor maksimum 550", () => {
  const questions = EXAM_PACKAGES[0].questions;
  const answers = Object.fromEntries(questions.map((question) => [question.id, answerWithScore(question, 5)!]));
  const result = scoreAttempt(questions, answers, { id: "perfect", packageId: "paket-a", startedAt: 0, completedAt: 1000 });
  assert.equal(result.totalScore, 550);
  assert.equal(result.scores.TWK.score, EXAM_RULES.maximumScores.TWK);
  assert.equal(result.scores.TIU.score, EXAM_RULES.maximumScores.TIU);
  assert.equal(result.scores.TKP.score, EXAM_RULES.maximumScores.TKP);
  assert.equal(result.passed, true);
});

test("ambang 65/80/166 dinilai lulus dan satu poin di bawahnya tidak", () => {
  const questions = EXAM_PACKAGES[0].questions;
  const answers: Record<string, string> = {};
  const twk = questions.filter((question) => question.category === "TWK");
  const tiu = questions.filter((question) => question.category === "TIU");
  const tkp = questions.filter((question) => question.category === "TKP");
  twk.slice(0, 13).forEach((question) => { answers[question.id] = answerWithScore(question, 5)!; });
  tiu.slice(0, 16).forEach((question) => { answers[question.id] = answerWithScore(question, 5)!; });
  tkp.slice(0, 31).forEach((question) => { answers[question.id] = answerWithScore(question, 4)!; });
  tkp.slice(31).forEach((question) => { answers[question.id] = answerWithScore(question, 3)!; });
  const threshold = scoreAttempt(questions, answers, { id: "threshold", packageId: "paket-a", startedAt: 0, completedAt: 1000 });
  assert.deepEqual([threshold.scores.TWK.score, threshold.scores.TIU.score, threshold.scores.TKP.score], [65, 80, 166]);
  assert.equal(threshold.passed, true);

  answers[tkp[0].id] = answerWithScore(tkp[0], 3)!;
  const below = scoreAttempt(questions, answers, { id: "below", packageId: "paket-a", startedAt: 0, completedAt: 1000 });
  assert.equal(below.scores.TKP.score, 165);
  assert.equal(below.passed, false);
});

test("soal kosong bernilai nol", () => {
  const result = scoreAttempt(EXAM_PACKAGES[0].questions, {}, { id: "empty", packageId: "paket-a", startedAt: 0, completedAt: 1000 });
  assert.equal(result.totalScore, 0);
  assert.equal(result.passed, false);
});

test("mengganti jawaban drill memperbarui skor tanpa menambah percobaan", () => {
  const question = DRILL_PACKAGES[0].questions[0];
  const correct = answerWithScore(question, 5)!;
  const wrong = answerWithScore(question, 0)!;
  const first = updateDrillStat(undefined, question, correct, undefined, 1000);
  const replaced = updateDrillStat(first, question, wrong, correct, 2000);

  assert.deepEqual(first, { attempts: 1, earned: 5, possible: 5, lastAnsweredAt: 1000 });
  assert.deepEqual(replaced, { attempts: 1, earned: 0, possible: 5, lastAnsweredAt: 2000 });
});

test("paket-paket mini TO TIU, TWK, dan TKP memenuhi kontrak durasi, jumlah soal, dan target skor", () => {
  assert.equal(MINI_TRYOUT_PACKAGES.length, 12);

  const tiuPackages = MINI_TRYOUT_PACKAGES.filter((p) => p.questions.every((q) => q.category === "TIU"));
  assert.equal(tiuPackages.length, 9);
  const standardTiu = tiuPackages.filter((p) => !p.id.startsWith("mini-tiu-new-casn"));
  assert.equal(standardTiu.length, 7);
  for (const mini of standardTiu) {
    assert.equal(mini.durationMinutes, 35);
    assert.equal(mini.questions.length, 35);
    assert.ok(mini.questions.every((question) => getQuestion(question.id) !== undefined));

    const answers = Object.fromEntries(mini.questions.slice(0, 16).map((question) => [question.id, answerWithScore(question, 5)!]));
    const result = scoreAttempt(mini.questions, answers, { id: `mini-target-${mini.id}`, packageId: mini.id, startedAt: 0, completedAt: 1000 });
    assert.equal(result.scores.TIU.score, 80);
    assert.equal(result.scores.TIU.maximum, 175);
    assert.equal(result.totalScore, 80);
    assert.equal(result.passed, true);
  }

  const newTiu = tiuPackages.find((p) => p.id === "mini-tiu-new-casn");
  assert.ok(newTiu);
  assert.equal(newTiu.durationMinutes, 30);
  assert.equal(newTiu.questions.length, 35);
  assert.ok(newTiu.questions.every((question) => getQuestion(question.id) !== undefined));

  const newTiuAnswers = Object.fromEntries(newTiu.questions.slice(0, 16).map((question) => [question.id, answerWithScore(question, 5)!]));
  const newTiuResult = scoreAttempt(newTiu.questions, newTiuAnswers, { id: `mini-target-${newTiu.id}`, packageId: newTiu.id, startedAt: 0, completedAt: 1000 });
  assert.equal(newTiuResult.scores.TIU.score, 80);
  assert.equal(newTiuResult.scores.TIU.maximum, 175);
  assert.equal(newTiuResult.totalScore, 80);
  assert.equal(newTiuResult.passed, true);

  const tiu2Pkg = MINI_TRYOUT_PACKAGES.find((p) => p.id === "mini-tiu-skd-casn-2");
  assert.ok(tiu2Pkg);
  const tiu2Keys = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (const q of tiu2Pkg.questions) {
    const best = q.choices.find((c) => c.score === 5);
    assert.ok(best);
    tiu2Keys[best.id.toUpperCase() as keyof typeof tiu2Keys]++;
  }
  assert.deepEqual(tiu2Keys, { A: 8, B: 7, C: 7, D: 7, E: 6 });

  const tiu3Pkg = MINI_TRYOUT_PACKAGES.find((p) => p.id === "mini-tiu-skd-casn-3");
  assert.ok(tiu3Pkg);
  const tiu3Keys = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (const q of tiu3Pkg.questions) {
    const best = q.choices.find((c) => c.score === 5);
    assert.ok(best);
    tiu3Keys[best.id.toUpperCase() as keyof typeof tiu3Keys]++;
  }
  assert.deepEqual(tiu3Keys, { A: 8, B: 7, C: 7, D: 7, E: 6 });

  const tiu4Pkg = MINI_TRYOUT_PACKAGES.find((p) => p.id === "mini-tiu-skd-casn-4");
  assert.ok(tiu4Pkg);
  const tiu4Keys = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (const q of tiu4Pkg.questions) {
    const best = q.choices.find((c) => c.score === 5);
    assert.ok(best);
    tiu4Keys[best.id.toUpperCase() as keyof typeof tiu4Keys]++;
  }
  assert.deepEqual(tiu4Keys, { A: 8, B: 7, C: 7, D: 7, E: 6 });

  const twkPackages = MINI_TRYOUT_PACKAGES.filter((p) => p.questions.every((q) => q.category === "TWK"));
  assert.equal(twkPackages.length, 1);
  const twkMini = twkPackages[0];
  assert.equal(twkMini.id, "mini-twk-kebangsaan");
  assert.equal(twkMini.durationMinutes, 30);
  assert.equal(twkMini.questions.length, 30);
  assert.ok(twkMini.questions.every((question) => getQuestion(question.id) !== undefined));

  // Ambang batas TWK 65 (13 benar x 5 = 65)
  const twkAnswersPass = Object.fromEntries(twkMini.questions.slice(0, 13).map((question) => [question.id, answerWithScore(question, 5)!]));
  const twkResultPass = scoreAttempt(twkMini.questions, twkAnswersPass, { id: "mini-twk-pass", packageId: twkMini.id, startedAt: 0, completedAt: 1000 });
  assert.equal(twkResultPass.scores.TWK.score, 65);
  assert.equal(twkResultPass.scores.TWK.maximum, 150);
  assert.equal(twkResultPass.totalScore, 65);
  assert.equal(twkResultPass.passed, true);

  // 12 benar x 5 = 60 (gagal target TWK)
  const twkAnswersFail = Object.fromEntries(twkMini.questions.slice(0, 12).map((question) => [question.id, answerWithScore(question, 5)!]));
  const twkResultFail = scoreAttempt(twkMini.questions, twkAnswersFail, { id: "mini-twk-fail", packageId: twkMini.id, startedAt: 0, completedAt: 1000 });
  assert.equal(twkResultFail.scores.TWK.score, 60);
  assert.equal(twkResultFail.passed, false);

  const tkpPackages = MINI_TRYOUT_PACKAGES.filter((p) => p.questions.every((q) => q.category === "TKP"));
  assert.equal(tkpPackages.length, 1);
  const tkpMini = tkpPackages[0];
  assert.equal(tkpMini.id, "mini-tkp-karakteristik");
  assert.equal(tkpMini.durationMinutes, 45);
  assert.equal(tkpMini.questions.length, 45);
  assert.ok(tkpMini.questions.every((question) => getQuestion(question.id) !== undefined));

  for (const q of tkpMini.questions) {
    assert.equal(q.choices.length, 5);
    const scores = q.choices.map((c) => c.score).sort((a, b) => a - b);
    assert.deepEqual(scores, [1, 2, 3, 4, 5], `Question ${q.id} must have scores 1 through 5`);
  }

  // Ambang batas TKP 166 (34 soal x 5 = 170 -> lolos)
  const tkpAnswersPass = Object.fromEntries(tkpMini.questions.slice(0, 34).map((question) => [question.id, answerWithScore(question, 5)!]));
  const tkpResultPass = scoreAttempt(tkpMini.questions, tkpAnswersPass, { id: "mini-tkp-pass", packageId: tkpMini.id, startedAt: 0, completedAt: 1000 });
  assert.equal(tkpResultPass.scores.TKP.score, 170);
  assert.equal(tkpResultPass.scores.TKP.maximum, 225);
  assert.equal(tkpResultPass.totalScore, 170);
  assert.equal(tkpResultPass.passed, true);

  // 33 soal x 5 = 165 (gagal target TKP 166)
  const tkpAnswersFail = Object.fromEntries(tkpMini.questions.slice(0, 33).map((question) => [question.id, answerWithScore(question, 5)!]));
  const tkpResultFail = scoreAttempt(tkpMini.questions, tkpAnswersFail, { id: "mini-tkp-fail", packageId: tkpMini.id, startedAt: 0, completedAt: 1000 });
  assert.equal(tkpResultFail.scores.TKP.score, 165);
  assert.equal(tkpResultFail.passed, false);

  const twkTkpMini = MINI_TRYOUT_PACKAGES.find((p) => p.id === "mini-twk-tkp");
  assert.ok(twkTkpMini);
  assert.equal(twkTkpMini.durationMinutes, 70);
  assert.equal(twkTkpMini.questions.length, 75);
  assert.ok(twkTkpMini.questions.every((question) => getQuestion(question.id) !== undefined));

  const twkQuestions = twkTkpMini.questions.filter((q) => q.category === "TWK");
  const tkpQuestions = twkTkpMini.questions.filter((q) => q.category === "TKP");
  assert.equal(twkQuestions.length, 30);
  assert.equal(tkpQuestions.length, 45);

  for (const q of tkpQuestions) {
    assert.equal(q.choices.length, 5);
    const scores = q.choices.map((c) => c.score).sort((a, b) => a - b);
    assert.deepEqual(scores, [1, 2, 3, 4, 5]);
  }

  // Lolos kedua ambang (TWK 65, TKP 170)
  const twkTkpAnswersPass = {
    ...Object.fromEntries(twkQuestions.slice(0, 13).map((q) => [q.id, answerWithScore(q, 5)!])),
    ...Object.fromEntries(tkpQuestions.slice(0, 34).map((q) => [q.id, answerWithScore(q, 5)!])),
  };
  const twkTkpResultPass = scoreAttempt(twkTkpMini.questions, twkTkpAnswersPass, { id: "mini-twk-tkp-pass", packageId: twkTkpMini.id, startedAt: 0, completedAt: 1000 });
  assert.equal(twkTkpResultPass.scores.TWK.score, 65);
  assert.equal(twkTkpResultPass.scores.TKP.score, 170);
  assert.equal(twkTkpResultPass.passed, true);

  // Gagal jika TWK < 65 meskipun TKP lolos
  const twkTkpAnswersFail = {
    ...Object.fromEntries(twkQuestions.slice(0, 12).map((q) => [q.id, answerWithScore(q, 5)!])),
    ...Object.fromEntries(tkpQuestions.slice(0, 34).map((q) => [q.id, answerWithScore(q, 5)!])),
  };
  const twkTkpResultFail = scoreAttempt(twkTkpMini.questions, twkTkpAnswersFail, { id: "mini-twk-tkp-fail", packageId: twkTkpMini.id, startedAt: 0, completedAt: 1000 });
  assert.equal(twkTkpResultFail.scores.TWK.score, 60);
  assert.equal(twkTkpResultFail.scores.TKP.score, 170);
  assert.equal(twkTkpResultFail.passed, false);
});
