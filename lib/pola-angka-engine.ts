export type PolaAngkaCategory =
  | "mixed"
  | "matriks-horizontal"
  | "matriks-vertikal"
  | "suku-ke-n"
  | "deret";

export type PolaAngkaQuestionKind = Exclude<PolaAngkaCategory, "mixed">;

export type PolaAngkaGameMode = "fixed" | "survival";

export interface PolaAngkaTableData {
  headers?: string[];
  rows: string[][];
  direction?: "horizontal" | "vertical" | "suku";
}

export interface PolaAngkaQuestion {
  id: string;
  kind: PolaAngkaQuestionKind;
  patternName: string;
  prompt: string;
  table?: PolaAngkaTableData;
  sequence?: string[];
  options: string[];
  correctAnswer: string;
  formulaHint: string;
  steps: string[];
  tip: string;
  difficulty: 1 | 2 | 3;
}

const ALL_KINDS: PolaAngkaQuestionKind[] = [
  "matriks-horizontal",
  "matriks-vertikal",
  "suku-ke-n",
  "deret",
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[randInt(0, arr.length - 1)];
}

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

let idCounter = 0;
function makeId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}-${randInt(100, 999)}`;
}

/**
 * Generates 4 strictly unique integer option strings containing String(correct).
 */
function buildNumericOptions(
  correct: number,
  candidateDistractors: number[],
  allowNegative = false
): string[] {
  const chosen = new Set<number>([correct]);
  const minAllowed = allowNegative || correct < 0 ? Number.NEGATIVE_INFINITY : 0;

  for (const val of shuffle(candidateDistractors)) {
    if (chosen.size >= 4) break;
    if (!Number.isInteger(val) || !Number.isFinite(val)) continue;
    if (val === correct || val < minAllowed) continue;
    chosen.add(val);
  }

  let step = 1;
  const fallbackOffsets = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 8, -8, 10, -10];
  while (chosen.size < 4) {
    for (const delta of fallbackOffsets) {
      if (chosen.size >= 4) break;
      const cand = correct + delta * step;
      if (cand >= minAllowed && cand !== correct) {
        chosen.add(cand);
      }
    }
    step += 1;
  }

  return shuffle(Array.from(chosen).map((n) => String(n)));
}

function pickDifficulty(questionNumber: number): 1 | 2 | 3 {
  if (questionNumber <= 3) return 1;
  if (questionNumber <= 8) return pick([1, 2, 2] as const);
  return pick([2, 3, 3] as const);
}

/**
 * Generates horizontal row-wise matrix / table questions (no header row).
 */
function generateMatriksHorizontal(questionNumber: number): PolaAngkaQuestion {
  const template = randInt(1, 8);
  const difficulty = pickDifficulty(questionNumber);
  const askMiddle = questionNumber >= 5 && randInt(1, 3) === 1;

  // Template 1: c1 * c2 + c3 = c4 (3x4)
  if (template === 1) {
    const triples: [number, number, number][] = [];
    for (let r = 0; r < 3; r++) {
      const a = randInt(2, 8);
      const b = randInt(2, 9);
      const c = randInt(2, 12);
      triples.push([a, b, c]);
    }
    const vals = triples.map(([a, b, c]) => [a, b, c, a * b + c]);
    const targetRow = 2;
    const targetCol = askMiddle ? 2 : 3;
    const ans = vals[targetRow][targetCol];
    const rows = vals.map((row, ri) =>
      row.map((v, ci) => (ri === targetRow && ci === targetCol ? "?" : String(v)))
    );

    return {
      id: makeId("mh"),
      kind: "matriks-horizontal",
      patternName: "Operasi Baris: c1 × c2 + c3 = c4",
      prompt: "Amati pola antarangka pada setiap baris, lalu tentukan pengganti tanda ?.",
      table: { rows, direction: "horizontal" },
      options: buildNumericOptions(ans, [
        ans + 2,
        ans - 2,
        ans + 4,
        ans - 4,
        ans + vals[targetRow][0],
        Math.abs(vals[targetRow][0] * vals[targetRow][1] - vals[targetRow][2]),
      ]),
      correctAnswer: String(ans),
      formulaHint: "Kolom 1 × Kolom 2 + Kolom 3 = Kolom 4",
      steps: vals.map(
        ([a, b, c, d], idx) => `Baris ${idx + 1}: ${a} × ${b} + ${c} = ${a * b} + ${c} = ${d}`
      ),
      tip: "Jika bilangan di kolom paling kanan jauh lebih besar, uji perkalian dua kolom kiri lalu tambah/kurang kolom ketiga.",
      difficulty,
    };
  }

  // Template 2: c1 * c2 - c3 = c4 (3x4, c4 >= 1)
  if (template === 2) {
    const triples: [number, number, number][] = [];
    for (let r = 0; r < 3; r++) {
      const a = randInt(3, 9);
      const b = randInt(3, 9);
      const c = randInt(1, Math.min(15, a * b - 1));
      triples.push([a, b, c]);
    }
    const vals = triples.map(([a, b, c]) => [a, b, c, a * b - c]);
    const targetCol = askMiddle ? 2 : 3;
    const ans = vals[2][targetCol];
    const rows = vals.map((row, ri) =>
      row.map((v, ci) => (ri === 2 && ci === targetCol ? "?" : String(v)))
    );

    return {
      id: makeId("mh"),
      kind: "matriks-horizontal",
      patternName: "Operasi Baris: c1 × c2 − c3 = c4",
      prompt: "Temukan angka pengganti tanda ? dengan membaca pola per baris ke kanan.",
      table: { rows, direction: "horizontal" },
      options: buildNumericOptions(ans, [
        ans + 1,
        ans - 1,
        ans + 3,
        ans - 3,
        vals[2][0] * vals[2][1] + vals[2][2],
        ans + 5,
      ]),
      correctAnswer: String(ans),
      formulaHint: "Kolom 1 × Kolom 2 − Kolom 3 = Kolom 4",
      steps: vals.map(
        ([a, b, c, d], idx) => `Baris ${idx + 1}: ${a} × ${b} − ${c} = ${a * b} − ${c} = ${d}`
      ),
      tip: "Kalikan dua angka awal baris lalu lihat selisihnya dengan angka ketiga untuk menghasilkan kolom keempat.",
      difficulty,
    };
  }

  // Template 3: (c1 + c2) * c3 = c4 (3x4)
  if (template === 3) {
    const triples: [number, number, number][] = [];
    for (let r = 0; r < 3; r++) {
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      const c = randInt(2, 6);
      triples.push([a, b, c]);
    }
    const vals = triples.map(([a, b, c]) => [a, b, c, (a + b) * c]);
    const targetCol = askMiddle ? 2 : 3;
    const ans = vals[2][targetCol];
    const rows = vals.map((row, ri) =>
      row.map((v, ci) => (ri === 2 && ci === targetCol ? "?" : String(v)))
    );

    return {
      id: makeId("mh"),
      kind: "matriks-horizontal",
      patternName: "Jumlah Lalu Kali: (c1 + c2) × c3 = c4",
      prompt: "Perhatikan hubungan keempat bilangan pada tiap baris, lalu isi tanda ?.",
      table: { rows, direction: "horizontal" },
      options: buildNumericOptions(ans, [
        ans + 2,
        ans - 2,
        ans + vals[2][2],
        ans - vals[2][2],
        vals[2][0] + vals[2][1] * vals[2][2],
        ans + 6,
      ]),
      correctAnswer: String(ans),
      formulaHint: "(Kolom 1 + Kolom 2) × Kolom 3 = Kolom 4",
      steps: vals.map(
        ([a, b, c, d], idx) => `Baris ${idx + 1}: (${a} + ${b}) × ${c} = ${a + b} × ${c} = ${d}`
      ),
      tip: "Cek apakah kolom paling kanan habis dibagi oleh kolom ketiga; jika ya, bagi dulu untuk melihat hubungannya dengan dua kolom awal.",
      difficulty,
    };
  }

  // Template 4: (c1 + c2) / c3 = c4 (3x4 exact integer division)
  if (template === 4) {
    const vals: number[][] = [];
    for (let r = 0; r < 3; r++) {
      const c3 = randInt(2, 7);
      const c4 = randInt(3, 9);
      const sum = c3 * c4;
      const c1 = randInt(2, sum - 2);
      const c2 = sum - c1;
      vals.push([c1, c2, c3, c4]);
    }
    const ans = vals[2][3];
    const rows = vals.map((row, ri) =>
      row.map((v, ci) => (ri === 2 && ci === 3 ? "?" : String(v)))
    );

    return {
      id: makeId("mh"),
      kind: "matriks-horizontal",
      patternName: "Jumlah Lalu Bagi: (c1 + c2) ÷ c3 = c4",
      prompt: "Tentukan bilangan pengganti tanda ? berdasarkan pola baris berikut.",
      table: { rows, direction: "horizontal" },
      options: buildNumericOptions(ans, [ans + 1, ans - 1, ans + 2, ans - 2, ans + 3, ans * 2]),
      correctAnswer: String(ans),
      formulaHint: "(Kolom 1 + Kolom 2) ÷ Kolom 3 = Kolom 4",
      steps: vals.map(
        ([a, b, c, d], idx) => `Baris ${idx + 1}: (${a} + ${b}) ÷ ${c} = ${a + b} ÷ ${c} = ${d}`
      ),
      tip: "Jika dua angka kiri relatif besar namun angka kanan kecil, coba jumlahkan dua angka kiri lalu bagi dengan angka ketiga.",
      difficulty: Math.max(2, difficulty) as 2 | 3,
    };
  }

  // Template 5: c1 * c2 + c1 + c2 = c3 (3x3)
  if (template === 5) {
    const vals: number[][] = [];
    for (let r = 0; r < 3; r++) {
      const a = randInt(2, 8);
      const b = randInt(2, 8);
      vals.push([a, b, a * b + a + b]);
    }
    const ans = vals[2][2];
    const rows = vals.map((row, ri) =>
      row.map((v, ci) => (ri === 2 && ci === 2 ? "?" : String(v)))
    );

    return {
      id: makeId("mh"),
      kind: "matriks-horizontal",
      patternName: "Kali Tambah Jumlah: c1×c2 + c1 + c2 = c3",
      prompt: "Cari nilai ? yang tepat pada tabel matriks 3×3 berikut.",
      table: { rows, direction: "horizontal" },
      options: buildNumericOptions(ans, [
        vals[2][0] * vals[2][1],
        ans + 1,
        ans - 1,
        ans + 3,
        ans - 3,
        (vals[2][0] + 1) * (vals[2][1] + 1),
      ]),
      correctAnswer: String(ans),
      formulaHint: "c1 × c2 + (c1 + c2) = c3",
      steps: vals.map(
        ([a, b, c], idx) => `Baris ${idx + 1}: (${a} × ${b}) + ${a} + ${b} = ${a * b} + ${a + b} = ${c}`
      ),
      tip: "Nilai c3 selalu 1 kurang dari (c1 + 1) × (c2 + 1). Coba tambahkan +1 pada setiap angka kiri lalu kalikan!",
      difficulty: Math.max(2, difficulty) as 2 | 3,
    };
  }

  // Template 6: c1 * c2 = c3 * c4 (kesetaraan hasil kali, 3x4)
  if (template === 6) {
    const pairs: [number, number][] = [
      [2, 9],
      [3, 6],
      [3, 8],
      [4, 6],
      [4, 9],
      [6, 6],
      [3, 10],
      [5, 6],
      [4, 12],
      [6, 8],
    ];
    const factorOptions: Record<number, [number, number][]> = {
      18: [[2, 9], [3, 6]],
      24: [[3, 8], [4, 6], [2, 12]],
      36: [[4, 9], [6, 6], [3, 12]],
      30: [[3, 10], [5, 6], [2, 15]],
      48: [[4, 12], [6, 8]],
    };
    const products = shuffle([18, 24, 30, 36, 48]).slice(0, 3);
    void pairs;
    const vals = products.map((p) => {
      const opts = shuffle(factorOptions[p]);
      const [a, b] = opts[0];
      const [c, d] = opts[1] ?? [b, a];
      return [a, b, c, d];
    });
    const targetCol = askMiddle ? 1 : 3;
    const ans = vals[2][targetCol];
    const rows = vals.map((row, ri) =>
      row.map((v, ci) => (ri === 2 && ci === targetCol ? "?" : String(v)))
    );

    return {
      id: makeId("mh"),
      kind: "matriks-horizontal",
      patternName: "Kesetaraan Hasil Kali: c1 × c2 = c3 × c4",
      prompt: "Setiap baris memiliki kesetaraan hasil kali kiri dan kanan. Tentukan nilai ?.",
      table: { rows, direction: "horizontal" },
      options: buildNumericOptions(ans, [ans + 1, ans - 1, ans + 2, ans - 2, ans + 3, ans + 4]),
      correctAnswer: String(ans),
      formulaHint: "Kolom 1 × Kolom 2 = Kolom 3 × Kolom 4",
      steps: vals.map(
        ([a, b, c, d], idx) => `Baris ${idx + 1}: ${a} × ${b} = ${a * b} dan ${c} × ${d} = ${c * d}`
      ),
      tip: "Saat angka tidak naik drastis ke kanan, uji keseimbangan pasangan: apakah hasil kali dua angka kiri sama dengan dua angka kanan.",
      difficulty,
    };
  }

  // Template 7: c1 + c4 = c2 + c3 (kesetaraan jumlah ujung = tengah, 3x4)
  if (template === 7) {
    const vals: number[][] = [];
    for (let r = 0; r < 3; r++) {
      const total = randInt(16, 36);
      const c1 = randInt(3, total - 5);
      const c4 = total - c1;
      let c2 = randInt(3, total - 4);
      if (c2 === c1) c2 = Math.max(2, c2 - 1);
      const c3 = total - c2;
      vals.push([c1, c2, c3, c4]);
    }
    const targetCol = askMiddle ? 2 : 3;
    const ans = vals[2][targetCol];
    const rows = vals.map((row, ri) =>
      row.map((v, ci) => (ri === 2 && ci === targetCol ? "?" : String(v)))
    );

    return {
      id: makeId("mh"),
      kind: "matriks-horizontal",
      patternName: "Kesetaraan Ujung & Tengah: c1 + c4 = c2 + c3",
      prompt: "Temukan nilai pengganti ? dengan mengamati keseimbangan penjumlahan baris.",
      table: { rows, direction: "horizontal" },
      options: buildNumericOptions(ans, [
        ans + 1,
        ans - 1,
        ans + 2,
        ans - 2,
        ans + 4,
        vals[2][1] + vals[2][2],
      ]),
      correctAnswer: String(ans),
      formulaHint: "Kolom 1 + Kolom 4 = Kolom 2 + Kolom 3",
      steps: vals.map(
        ([a, b, c, d], idx) => `Baris ${idx + 1}: ${a} + ${d} = ${a + d} dan ${b} + ${c} = ${b + c}`
      ),
      tip: "Jumlah dua bilangan tepi (kiri + kanan) sama persis dengan jumlah dua bilangan di tengah.",
      difficulty,
    };
  }

  // Template 8: c1^2 - c2 = c3 or c1^2 + c2 = c3 (3x3)
  const isPlus = randInt(0, 1) === 1;
  const vals: number[][] = [];
  for (let r = 0; r < 3; r++) {
    const c1 = randInt(3, 9);
    const c2 = randInt(2, Math.min(12, c1 * c1 - 2));
    vals.push([c1, c2, isPlus ? c1 * c1 + c2 : c1 * c1 - c2]);
  }
  const ans = vals[2][2];
  const rows = vals.map((row, ri) =>
    row.map((v, ci) => (ri === 2 && ci === 2 ? "?" : String(v)))
  );

  return {
    id: makeId("mh"),
    kind: "matriks-horizontal",
    patternName: isPlus ? "Kuadrat Baris: c1² + c2 = c3" : "Kuadrat Baris: c1² − c2 = c3",
    prompt: "Perhatikan pola kuadrat pada tiap baris matriks berikut untuk mencari ?.",
    table: { rows, direction: "horizontal" },
    options: buildNumericOptions(ans, [
      ans + 2,
      ans - 2,
      ans + 4,
      ans - 4,
      isPlus ? vals[2][0] * vals[2][0] - vals[2][1] : vals[2][0] * vals[2][0] + vals[2][1],
      vals[2][0] * vals[2][1],
    ]),
    correctAnswer: String(ans),
    formulaHint: isPlus ? "c1² + c2 = c3" : "c1² − c2 = c3",
    steps: vals.map(
      ([a, b, c], idx) =>
        `Baris ${idx + 1}: ${a}² ${isPlus ? "+" : "−"} ${b} = ${a * a} ${isPlus ? "+" : "−"} ${b} = ${c}`
    ),
    tip: "Jika angka kanan mendekati kuadrat angka pertama (9, 16, 25, 36, 49, 64, 81), langsung cek c1² ± c2.",
    difficulty: Math.max(2, difficulty) as 2 | 3,
  };
}

/**
 * Generates vertical column-wise matrix / table questions (no header row).
 */
function generateMatriksVertikal(questionNumber: number): PolaAngkaQuestion {
  const template = randInt(1, 8);
  const difficulty = pickDifficulty(questionNumber);
  const askUpper = questionNumber >= 6 && randInt(1, 4) === 1;

  // Template 1: r1 * r2 + r3 = r4 (4 rows x 3 cols)
  if (template === 1) {
    const cols: number[][] = [];
    for (let c = 0; c < 3; c++) {
      const r1 = randInt(2, 7);
      const r2 = randInt(2, 8);
      const r3 = randInt(2, 12);
      cols.push([r1, r2, r3, r1 * r2 + r3]);
    }
    const targetRow = askUpper ? 2 : 3;
    const ans = cols[2][targetRow];
    const rows = [0, 1, 2, 3].map((rIdx) =>
      [0, 1, 2].map((cIdx) =>
        cIdx === 2 && rIdx === targetRow ? "?" : String(cols[cIdx][rIdx])
      )
    );

    return {
      id: makeId("mv"),
      kind: "matriks-vertikal",
      patternName: "Operasi Kolom: r1 × r2 + r3 = r4",
      prompt: "Baca pola ke bawah pada setiap kolom, lalu tentukan angka pengganti tanda ?.",
      table: { rows, direction: "vertical" },
      options: buildNumericOptions(ans, [
        ans + 2,
        ans - 2,
        ans + 4,
        ans - 4,
        cols[2][0] * cols[2][1] - cols[2][2],
        ans + 6,
      ]),
      correctAnswer: String(ans),
      formulaHint: "Baris 1 × Baris 2 + Baris 3 = Baris 4",
      steps: cols.map(
        ([r1, r2, r3, r4], idx) => `Kolom ${idx + 1}: ${r1} × ${r2} + ${r3} = ${r1 * r2} + ${r3} = ${r4}`
      ),
      tip: "Jika pola ke kanan tidak konsisten, baca secara vertikal dari baris atas ke baris bawah!",
      difficulty,
    };
  }

  // Template 2: r1 * r2 - r3 = r4 (4x3)
  if (template === 2) {
    const cols: number[][] = [];
    for (let c = 0; c < 3; c++) {
      const r1 = randInt(3, 9);
      const r2 = randInt(3, 8);
      const r3 = randInt(1, Math.min(14, r1 * r2 - 2));
      cols.push([r1, r2, r3, r1 * r2 - r3]);
    }
    const targetRow = askUpper ? 2 : 3;
    const ans = cols[2][targetRow];
    const rows = [0, 1, 2, 3].map((rIdx) =>
      [0, 1, 2].map((cIdx) =>
        cIdx === 2 && rIdx === targetRow ? "?" : String(cols[cIdx][rIdx])
      )
    );

    return {
      id: makeId("mv"),
      kind: "matriks-vertikal",
      patternName: "Operasi Kolom: r1 × r2 − r3 = r4",
      prompt: "Temukan bilangan pengganti tanda ? dengan membaca pola per kolom ke bawah.",
      table: { rows, direction: "vertical" },
      options: buildNumericOptions(ans, [
        ans + 1,
        ans - 1,
        ans + 3,
        ans - 3,
        cols[2][0] * cols[2][1] + cols[2][2],
        ans + 5,
      ]),
      correctAnswer: String(ans),
      formulaHint: "Baris 1 × Baris 2 − Baris 3 = Baris 4",
      steps: cols.map(
        ([r1, r2, r3, r4], idx) => `Kolom ${idx + 1}: ${r1} × ${r2} − ${r3} = ${r1 * r2} − ${r3} = ${r4}`
      ),
      tip: "Kalikan dua baris teratas di kolom 1 & 2, lalu lihat apakah selisihnya terhadap baris ke-3 sama dengan baris dasar.",
      difficulty,
    };
  }

  // Template 3: r2 * r3 + r1 = r4 (4x3)
  if (template === 3) {
    const cols: number[][] = [];
    for (let c = 0; c < 3; c++) {
      const r1 = randInt(2, 12);
      const r2 = randInt(2, 8);
      const r3 = randInt(2, 8);
      cols.push([r1, r2, r3, r2 * r3 + r1]);
    }
    const ans = cols[2][3];
    const rows = [0, 1, 2, 3].map((rIdx) =>
      [0, 1, 2].map((cIdx) =>
        cIdx === 2 && rIdx === 3 ? "?" : String(cols[cIdx][rIdx])
      )
    );

    return {
      id: makeId("mv"),
      kind: "matriks-vertikal",
      patternName: "Kolom Tengah-Bawah: r2 × r3 + r1 = r4",
      prompt: "Tentukan nilai ? pada baris paling bawah berdasarkan pola tiap kolom.",
      table: { rows, direction: "vertical" },
      options: buildNumericOptions(ans, [
        ans + 2,
        ans - 2,
        cols[2][0] * cols[2][1] + cols[2][2],
        ans + 4,
        ans - 4,
        cols[2][1] * cols[2][2] - cols[2][0],
      ]),
      correctAnswer: String(ans),
      formulaHint: "Baris 2 × Baris 3 + Baris 1 = Baris 4",
      steps: cols.map(
        ([r1, r2, r3, r4], idx) =>
          `Kolom ${idx + 1}: (${r2} × ${r3}) + ${r1} = ${r2 * r3} + ${r1} = ${r4}`
      ),
      tip: "Jangan terpaku pada baris 1 × baris 2 saja; kadang perkalian terjadi antara baris 2 dan baris 3.",
      difficulty: Math.max(2, difficulty) as 2 | 3,
    };
  }

  // Template 4: Fibonacci Vertikal: r3 = r1 + r2, r4 = r2 + r3 (4x3)
  if (template === 4) {
    const cols: number[][] = [];
    for (let c = 0; c < 3; c++) {
      const r1 = randInt(2, 14);
      const r2 = randInt(3, 15);
      const r3 = r1 + r2;
      const r4 = r2 + r3;
      cols.push([r1, r2, r3, r4]);
    }
    const targetRow = askUpper ? 2 : 3;
    const ans = cols[2][targetRow];
    const rows = [0, 1, 2, 3].map((rIdx) =>
      [0, 1, 2].map((cIdx) =>
        cIdx === 2 && rIdx === targetRow ? "?" : String(cols[cIdx][rIdx])
      )
    );

    return {
      id: makeId("mv"),
      kind: "matriks-vertikal",
      patternName: "Fibonacci Vertikal Berantai",
      prompt: "Setiap kolom mengikuti pola penjumlahan berantai ke bawah. Isi tanda ?.",
      table: { rows, direction: "vertical" },
      options: buildNumericOptions(ans, [ans + 2, ans - 2, ans + 4, ans - 4, ans + 1, ans - 3]),
      correctAnswer: String(ans),
      formulaHint: "r3 = r1 + r2 dan r4 = r2 + r3",
      steps: cols.map(
        ([r1, r2, r3, r4], idx) =>
          `Kolom ${idx + 1}: ${r1} + ${r2} = ${r3}, lalu ${r2} + ${r3} = ${r4}`
      ),
      tip: "Cek apakah setiap angka di kolom merupakan hasil jumlah dua angka tepat di atasnya (pola Fibonacci vertikal).",
      difficulty,
    };
  }

  // Template 5: r1^2 +/- r2 = r3 (3 rows x 4 cols)
  if (template === 5) {
    const isAdd = randInt(0, 1) === 1;
    const cols: number[][] = [];
    for (let c = 0; c < 4; c++) {
      const r1 = randInt(2, 8);
      const r2 = randInt(1, Math.min(10, r1 * r1 - 1));
      cols.push([r1, r2, isAdd ? r1 * r1 + r2 : r1 * r1 - r2]);
    }
    const ans = cols[3][2];
    const rows = [0, 1, 2].map((rIdx) =>
      [0, 1, 2, 3].map((cIdx) =>
        cIdx === 3 && rIdx === 2 ? "?" : String(cols[cIdx][rIdx])
      )
    );

    return {
      id: makeId("mv"),
      kind: "matriks-vertikal",
      patternName: isAdd ? "Kuadrat Kolom: r1² + r2 = r3" : "Kuadrat Kolom: r1² − r2 = r3",
      prompt: "Temukan angka pengganti ? dengan menganalisis pola vertikal tiap kolom.",
      table: { rows, direction: "vertical" },
      options: buildNumericOptions(ans, [
        ans + 2,
        ans - 2,
        ans + 4,
        ans - 4,
        isAdd ? cols[3][0] * cols[3][0] - cols[3][1] : cols[3][0] * cols[3][0] + cols[3][1],
      ]),
      correctAnswer: String(ans),
      formulaHint: isAdd ? "Baris 1² + Baris 2 = Baris 3" : "Baris 1² − Baris 2 = Baris 3",
      steps: cols.map(
        ([r1, r2, r3], idx) =>
          `Kolom ${idx + 1}: ${r1}² ${isAdd ? "+" : "−"} ${r2} = ${r1 * r1} ${isAdd ? "+" : "−"} ${r2} = ${r3}`
      ),
      tip: "Ketika baris dasar bernilai jauh lebih besar dari r1 × r2, kemungkinan besar melibatkan kuadrat r1²!",
      difficulty: Math.max(2, difficulty) as 2 | 3,
    };
  }

  // Template 6: (r1 + r2 + r3) / 3 = r4 (rata-rata vertikal 4x3)
  if (template === 6) {
    const cols: number[][] = [];
    for (let c = 0; c < 3; c++) {
      const avg = randInt(5, 16);
      const sum = avg * 3;
      const r1 = randInt(2, Math.max(3, Math.floor(sum / 2)));
      const r2 = randInt(2, sum - r1 - 2);
      const r3 = sum - r1 - r2;
      cols.push([r1, r2, r3, avg]);
    }
    const ans = cols[2][3];
    const rows = [0, 1, 2, 3].map((rIdx) =>
      [0, 1, 2].map((cIdx) =>
        cIdx === 2 && rIdx === 3 ? "?" : String(cols[cIdx][rIdx])
      )
    );

    return {
      id: makeId("mv"),
      kind: "matriks-vertikal",
      patternName: "Rata-Rata Kolom: (r1 + r2 + r3) ÷ 3 = r4",
      prompt: "Temukan nilai ? pada baris terakhir dengan membaca pola ke bawah.",
      table: { rows, direction: "vertical" },
      options: buildNumericOptions(ans, [ans + 1, ans - 1, ans + 2, ans - 2, ans + 3, ans * 3]),
      correctAnswer: String(ans),
      formulaHint: "(r1 + r2 + r3) ÷ 3 = r4",
      steps: cols.map(
        ([r1, r2, r3, r4], idx) =>
          `Kolom ${idx + 1}: (${r1} + ${r2} + ${r3}) ÷ 3 = ${r1 + r2 + r3} ÷ 3 = ${r4}`
      ),
      tip: "Jika jumlah 3 angka di atas selalu kelipatan 3 dari angka paling bawah, polanya adalah rata-rata!",
      difficulty: Math.max(2, difficulty) as 2 | 3,
    };
  }

  // Template 7: r1 * r4 = r2 * r3 (kesetaraan hasil kali vertikal 4x3)
  if (template === 7) {
    const buckets: Record<number, [number, number][]> = {
      24: [[2, 12], [3, 8], [4, 6]],
      36: [[3, 12], [4, 9], [6, 6]],
      48: [[4, 12], [6, 8], [3, 16]],
      60: [[4, 15], [5, 12], [6, 10]],
    };
    const chosenProds = shuffle([24, 36, 48, 60]).slice(0, 3);
    const cols = chosenProds.map((p) => {
      const pairs = shuffle(buckets[p]);
      const [r1, r4] = pairs[0];
      const [r2, r3] = pairs[1];
      return [r1, r2, r3, r4];
    });
    const ans = cols[2][3];
    const rows = [0, 1, 2, 3].map((rIdx) =>
      [0, 1, 2].map((cIdx) =>
        cIdx === 2 && rIdx === 3 ? "?" : String(cols[cIdx][rIdx])
      )
    );

    return {
      id: makeId("mv"),
      kind: "matriks-vertikal",
      patternName: "Kesetaraan Kali Kolom: r1 × r4 = r2 × r3",
      prompt: "Setiap kolom memiliki kesetaraan hasil kali pasangan luar dan dalam. Cari ?.",
      table: { rows, direction: "vertical" },
      options: buildNumericOptions(ans, [ans + 1, ans - 1, ans + 2, ans - 2, ans + 3, ans + 4]),
      correctAnswer: String(ans),
      formulaHint: "Baris 1 × Baris 4 = Baris 2 × Baris 3",
      steps: cols.map(
        ([r1, r2, r3, r4], idx) =>
          `Kolom ${idx + 1}: ${r1} × ${r4} = ${r1 * r4} dan ${r2} × ${r3} = ${r2 * r3}`
      ),
      tip: "Kalikan baris 2 dan baris 3 pada kolom target, lalu bagi dengan baris 1 untuk langsung menemukan baris 4!",
      difficulty,
    };
  }

  // Template 8: r1 + 2*r2 + r3 = r4 (kombinasi linear vertikal 4x3)
  const cols: number[][] = [];
  for (let c = 0; c < 3; c++) {
    const r1 = randInt(2, 10);
    const r2 = randInt(3, 12);
    const r3 = randInt(2, 10);
    cols.push([r1, r2, r3, r1 + 2 * r2 + r3]);
  }
  const ans = cols[2][3];
  const rows = [0, 1, 2, 3].map((rIdx) =>
    [0, 1, 2].map((cIdx) =>
      cIdx === 2 && rIdx === 3 ? "?" : String(cols[cIdx][rIdx])
    )
  );

  return {
    id: makeId("mv"),
    kind: "matriks-vertikal",
    patternName: "Kombinasi Linear Kolom: r1 + 2·r2 + r3 = r4",
    prompt: "Amati pola pembobotan tiap baris pada kolom 1 dan 2, lalu tentukan ?.",
    table: { rows, direction: "vertical" },
    options: buildNumericOptions(ans, [
      ans + cols[2][1],
      ans - cols[2][1],
      cols[2][0] + cols[2][1] + cols[2][2],
      ans + 2,
      ans - 2,
    ]),
    correctAnswer: String(ans),
    formulaHint: "Baris 1 + (2 × Baris 2) + Baris 3 = Baris 4",
    steps: cols.map(
      ([r1, r2, r3, r4], idx) =>
        `Kolom ${idx + 1}: ${r1} + 2(${r2}) + ${r3} = ${r1} + ${2 * r2} + ${r3} = ${r4}`
    ),
    tip: "Jika jumlah r1 + r2 + r3 selalu kurang sebesar nilai r2 dari r4, berarti r2 dikalikan 2.",
    difficulty: 3,
  };
}

/**
 * Generates 2-column "Suku ke-n | Nilai" questions modeled on Pola Angka PDF.
 */
function generateSukuKeN(questionNumber: number): PolaAngkaQuestion {
  const template = randInt(1, 8);
  const difficulty = pickDifficulty(questionNumber);

  // Template 1: Linear ascending U(n) = a*n + b
  if (template === 1) {
    const a = randInt(2, 6);
    const b = randInt(-4, 9);
    const ns = [2, 4, 6, randInt(9, 15)];
    const ans = a * ns[3] + b;
    const rows = ns.map((n, idx) => [String(n), idx === 3 ? "?" : String(a * n + b)]);
    const bStr = b === 0 ? "" : b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;

    return {
      id: makeId("sn"),
      kind: "suku-ke-n",
      patternName: "Fungsi Linear Naik",
      prompt: `Tentukan nilai untuk suku ke-${ns[3]} berdasarkan pola tabel berikut.`,
      table: { headers: ["Suku ke-n", "Nilai"], rows, direction: "suku" },
      options: buildNumericOptions(ans, [ans + a, ans - a, ans + 2, ans - 2, ans + 4], true),
      correctAnswer: String(ans),
      formulaHint: `U(n) = ${a}n${bStr}`,
      steps: ns.map(
        (n) => `n = ${n} → ${a}(${n})${bStr} = ${a * n}${bStr} = ${a * n + b}`
      ),
      tip: "Cari selisih Nilai dibagi selisih Suku ke-n: (U2 − U1) ÷ (n2 − n1) langsung memberi koefisien a!",
      difficulty: 1,
    };
  }

  // Template 2: Linear descending U(n) = c - a*n (including negative targets!)
  if (template === 2) {
    const a = randInt(3, 6);
    const c = randInt(14, 28);
    const ns = [1, 3, 5, randInt(8, 12)];
    const ans = c - a * ns[3];
    const rows = ns.map((n, idx) => [String(n), idx === 3 ? "?" : String(c - a * n)]);

    return {
      id: makeId("sn"),
      kind: "suku-ke-n",
      patternName: "Fungsi Linear Turun (Hingga Negatif)",
      prompt: `Perhatikan penurunan nilai setiap pertambahan n, lalu tentukan nilai pada n = ${ns[3]}.`,
      table: { headers: ["Suku ke-n", "Nilai"], rows, direction: "suku" },
      options: buildNumericOptions(ans, [ans + a, ans - a, -ans, ans + 3, ans - 3], true),
      correctAnswer: String(ans),
      formulaHint: `U(n) = ${c} − ${a}n`,
      steps: ns.map(
        (n) => `n = ${n} → ${c} − ${a}(${n}) = ${c} − ${a * n} = ${c - a * n}`
      ),
      tip: "Jika nilai turun konstan saat n naik, jangan kaget jika hasil suku besar bernilai negatif — cek tanda minus!",
      difficulty,
    };
  }

  // Template 3: Reverse lookup (find Suku ke-n given Nilai)
  if (template === 3) {
    const a = randInt(3, 7);
    const b = randInt(1, 8);
    const ns = [2, 4, 7, randInt(10, 16)];
    const ans = ns[3];
    const targetVal = a * ans + b;
    const rows = ns.map((n, idx) => [
      idx === 3 ? "?" : String(n),
      String(idx === 3 ? targetVal : a * n + b),
    ]);

    return {
      id: makeId("sn"),
      kind: "suku-ke-n",
      patternName: "Cari Balik Suku ke-n",
      prompt: `Berapa nilai Suku ke-n yang menghasilkan nilai ${targetVal}?`,
      table: { headers: ["Suku ke-n", "Nilai"], rows, direction: "suku" },
      options: buildNumericOptions(ans, [ans + 1, ans - 1, ans + 2, ans - 2, ans + 3]),
      correctAnswer: String(ans),
      formulaHint: `U(n) = ${a}n + ${b}`,
      steps: [
        `Dari 3 baris awal, setiap n naik 1 nilai naik ${a}, sehingga U(n) = ${a}n + ${b}.`,
        `Substitusi Nilai = ${targetVal}: ${a}n + ${b} = ${targetVal}`,
        `${a}n = ${targetVal - b} → n = ${ans}`,
      ],
      tip: "Setelah menemukan rumus U(n) = an + b, kurangi Nilai dengan b lalu bagi dengan a.",
      difficulty: Math.max(2, difficulty) as 2 | 3,
    };
  }

  // Template 4: Kuadrat geser U(n) = n^2 +/- k
  if (template === 4) {
    const k = pick([-5, -3, -2, -1, 1, 2, 3, 4, 5]);
    const ns = [2, 3, 5, randInt(7, 11)];
    const ans = ns[3] * ns[3] + k;
    const rows = ns.map((n, idx) => [String(n), idx === 3 ? "?" : String(n * n + k)]);
    const kStr = k > 0 ? `+ ${k}` : `− ${Math.abs(k)}`;

    return {
      id: makeId("sn"),
      kind: "suku-ke-n",
      patternName: "Pola Kuadrat Geser",
      prompt: `Tentukan nilai untuk Suku ke-${ns[3]} berdasarkan pola kuadrat pada tabel.`,
      table: { headers: ["Suku ke-n", "Nilai"], rows, direction: "suku" },
      options: buildNumericOptions(ans, [
        ns[3] * ns[3],
        ans + 2,
        ans - 2,
        ns[3] * ns[3] - k,
        ans + 5,
      ]),
      correctAnswer: String(ans),
      formulaHint: `U(n) = n² ${kStr}`,
      steps: ns.map(
        (n) => `n = ${n} → ${n}² ${kStr} = ${n * n} ${kStr} = ${n * n + k}`
      ),
      tip: "Bandingkan kolom Nilai dengan bilangan kuadrat n² (4, 9, 16, 25, 36...). Jika selisihnya konstan, itulah konstanta penggesernya!",
      difficulty,
    };
  }

  // Template 5: Kuadrat Faktor U(n) = n * (n + k)
  if (template === 5) {
    const k = randInt(1, 4);
    const ns = [2, 4, 5, randInt(7, 10)];
    const ans = ns[3] * (ns[3] + k);
    const rows = ns.map((n, idx) => [String(n), idx === 3 ? "?" : String(n * (n + k))]);

    return {
      id: makeId("sn"),
      kind: "suku-ke-n",
      patternName: "Perkalian Berfaktor n(n + k)",
      prompt: `Amati kelipatan Nilai terhadap Suku ke-n, lalu tentukan pengganti tanda ?.`,
      table: { headers: ["Suku ke-n", "Nilai"], rows, direction: "suku" },
      options: buildNumericOptions(ans, [
        ans + ns[3],
        ans - ns[3],
        ns[3] * ns[3],
        ans + 4,
        ans - 4,
      ]),
      correctAnswer: String(ans),
      formulaHint: `U(n) = n × (n + ${k})`,
      steps: ns.map(
        (n) => `n = ${n} → ${n} × (${n} + ${k}) = ${n} × ${n + k} = ${n * (n + k)}`
      ),
      tip: "Bagi kolom Nilai dengan n! Kamu akan langsung melihat hasil baginya selalu membentuk pola n + k.",
      difficulty: Math.max(2, difficulty) as 2 | 3,
    };
  }

  // Template 6: Kubik geser U(n) = n^3 +/- k atau Segitiga n(n+1)/2
  if (template === 6) {
    const useCubic = randInt(0, 1) === 1;
    if (useCubic) {
      const k = pick([-3, -2, -1, 1, 2, 3, 4]);
      const ns = [2, 3, 4, randInt(5, 7)];
      const ans = ns[3] ** 3 + k;
      const rows = ns.map((n, idx) => [String(n), idx === 3 ? "?" : String(n ** 3 + k)]);
      const kStr = k > 0 ? `+ ${k}` : `− ${Math.abs(k)}`;
      return {
        id: makeId("sn"),
        kind: "suku-ke-n",
        patternName: "Pola Kubik Geser",
        prompt: `Nilai tumbuh sangat cepat. Tentukan nilai pada Suku ke-${ns[3]}!`,
        table: { headers: ["Suku ke-n", "Nilai"], rows, direction: "suku" },
        options: buildNumericOptions(ans, [
          ns[3] ** 3,
          ans + 3,
          ans - 3,
          ns[3] ** 3 - k,
          ans + 6,
        ]),
        correctAnswer: String(ans),
        formulaHint: `U(n) = n³ ${kStr}`,
        steps: ns.map(
          (n) => `n = ${n} → ${n}³ ${kStr} = ${n ** 3} ${kStr} = ${n ** 3 + k}`
        ),
        tip: "Hafalkan pangkat tiga dasar (1, 8, 27, 64, 125, 216, 343) agar langsung mengenali lonjakan kubik.",
        difficulty: Math.max(2, difficulty) as 2 | 3,
      };
    }

    const ns = [3, 5, 7, randInt(9, 13)];
    const ans = (ns[3] * (ns[3] + 1)) / 2;
    const rows = ns.map((n, idx) => [String(n), idx === 3 ? "?" : String((n * (n + 1)) / 2)]);
    return {
      id: makeId("sn"),
      kind: "suku-ke-n",
      patternName: "Pola Bilangan Segitiga",
      prompt: `Tentukan nilai pada Suku ke-${ns[3]} berdasarkan pola tabel berikut.`,
      table: { headers: ["Suku ke-n", "Nilai"], rows, direction: "suku" },
      options: buildNumericOptions(ans, [ans + 3, ans - 3, ans + ns[3], ans - ns[3], ans + 1]),
      correctAnswer: String(ans),
      formulaHint: "U(n) = n × (n + 1) ÷ 2",
      steps: ns.map(
        (n) => `n = ${n} → ${n} × ${n + 1} ÷ 2 = ${(n * (n + 1)) / 2}`
      ),
      tip: "Setiap nilai adalah setengah dari perkalian dua bilangan berurutan n × (n + 1).",
      difficulty: 2,
    };
  }

  // Template 7: Pola 3-Digit abc (a*b+c, a*c+b, (a+b)*c, a^2+b+c)
  if (template === 7) {
    const sub = randInt(1, 4);
    const nums: [number, number, number][] = [];
    for (let i = 0; i < 4; i++) {
      nums.push([randInt(1, 7), randInt(1, 8), randInt(1, 8)]);
    }

    const evalDigit = ([a, b, c]: [number, number, number]): number => {
      if (sub === 1) return a * b + c;
      if (sub === 2) return a * c + b;
      if (sub === 3) return (a + b) * c;
      return a * a + b + c;
    };

    const ans = evalDigit(nums[3]);
    const rows = nums.map(([a, b, c], idx) => [
      `${a}${b}${c}`,
      idx === 3 ? "?" : String(evalDigit([a, b, c])),
    ]);

    const hintMap: Record<number, { name: string; formula: string; explain: (t: [number, number, number]) => string }> = {
      1: {
        name: "Pola 3-Digit: a × b + c",
        formula: "Digit 1 × Digit 2 + Digit 3",
        explain: ([a, b, c]) => `${a}${b}${c} → ${a} × ${b} + ${c} = ${a * b + c}`,
      },
      2: {
        name: "Pola 3-Digit: a × c + b",
        formula: "Digit 1 × Digit 3 + Digit 2",
        explain: ([a, b, c]) => `${a}${b}${c} → ${a} × ${c} + ${b} = ${a * c + b}`,
      },
      3: {
        name: "Pola 3-Digit: (a + b) × c",
        formula: "(Digit 1 + Digit 2) × Digit 3",
        explain: ([a, b, c]) => `${a}${b}${c} → (${a} + ${b}) × ${c} = ${(a + b) * c}`,
      },
      4: {
        name: "Pola 3-Digit: a² + b + c",
        formula: "Digit 1² + Digit 2 + Digit 3",
        explain: ([a, b, c]) => `${a}${b}${c} → ${a}² + ${b} + ${c} = ${a * a + b + c}`,
      },
    };

    const meta = hintMap[sub];
    return {
      id: makeId("sn"),
      kind: "suku-ke-n",
      patternName: meta.name,
      prompt: "Kolom kiri berisi kode 3 digit abc yang tidak berurutan. Pecahkan aturan digitnya untuk mengisi ?!",
      table: { headers: ["Suku ke-n", "Nilai"], rows, direction: "suku" },
      options: buildNumericOptions(ans, [ans + 2, ans - 2, ans + 4, ans - 4, ans + 6, ans - 6]),
      correctAnswer: String(ans),
      formulaHint: meta.formula,
      steps: nums.map(meta.explain),
      tip: "Saat 'Suku ke-n' acak dan terdiri dari 3 digit (misal 245, 314), anggap setiap digit sebagai variabel a, b, c — bukan satu bilangan utuh!",
      difficulty: 3,
    };
  }

  // Template 8: Eksponensial ringan U(n) = 2^n + k or 2^n + n
  const addN = randInt(0, 1) === 1;
  const k = addN ? 0 : randInt(1, 5);
  const ns = [2, 3, 4, randInt(5, 7)];
  const evalExp = (n: number) => 2 ** n + (addN ? n : k);
  const ans = evalExp(ns[3]);
  const rows = ns.map((n, idx) => [String(n), idx === 3 ? "?" : String(evalExp(n))]);

  return {
    id: makeId("sn"),
    kind: "suku-ke-n",
    patternName: addN ? "Eksponensial 2ⁿ + n" : `Eksponensial 2ⁿ + ${k}`,
    prompt: `Amati pertumbuhan nilai yang selalu berlipat dua. Tentukan nilai pada Suku ke-${ns[3]}.`,
    table: { headers: ["Suku ke-n", "Nilai"], rows, direction: "suku" },
    options: buildNumericOptions(ans, [2 ** ns[3], ans + 2, ans - 2, ans + 4, ans - 4]),
    correctAnswer: String(ans),
    formulaHint: addN ? "U(n) = 2ⁿ + n" : `U(n) = 2ⁿ + ${k}`,
    steps: ns.map(
      (n) => `n = ${n} → 2^${n} + ${addN ? n : k} = ${2 ** n} + ${addN ? n : k} = ${evalExp(n)}`
    ),
    tip: "Nilai yang hampir berlipat 2 setiap n bertambah 1 menandakan basis pangkat 2ⁿ.",
    difficulty: Math.max(2, difficulty) as 2 | 3,
  };
}

/**
 * Generates classic TIU number sequences ("deret").
 */
function generateDeret(questionNumber: number): PolaAngkaQuestion {
  const template = randInt(1, 6);
  const difficulty = pickDifficulty(questionNumber);

  // Template 1: Aritmatika bertingkat (+d, +(d+k), +(d+2k)...)
  if (template === 1) {
    const start = randInt(2, 15);
    const d0 = randInt(2, 6);
    const inc = randInt(2, 5);
    const seq: number[] = [start];
    const diffs: number[] = [];
    for (let i = 0; i < 5; i++) {
      const diff = d0 + i * inc;
      diffs.push(diff);
      seq.push(seq[seq.length - 1] + diff);
    }
    const ans = seq[5];
    const displaySeq = seq.map((v, idx) => (idx === 5 ? "?" : String(v)));

    return {
      id: makeId("dr"),
      kind: "deret",
      patternName: "Deret Aritmatika Bertingkat",
      prompt: "Tentukan angka berikutnya pada barisan bertingkat ini!",
      sequence: displaySeq,
      options: buildNumericOptions(ans, [ans + 1, ans - 1, ans + inc, ans - inc, ans + 2]),
      correctAnswer: String(ans),
      formulaHint: `Selisih awal +${d0}, bertambah +${inc} tiap langkah`,
      steps: [
        `Selisih antarsuku: ${diffs.map((d) => `+${d}`).join(", ")}`,
        `Karena beda tingkat dua selalu +${inc}, selisih terakhir adalah +${diffs[diffs.length - 1]}.`,
        `Hasil: ${seq[4]} + ${diffs[4]} = ${ans}`,
      ],
      tip: "Tulis selisih antarsuku bersebelahan di bawah barisan; pola tingkat kedua akan langsung kelihatan.",
      difficulty: 1,
    };
  }

  // Template 2: Selisih Geometri (+d, +2d, +4d, +8d...)
  if (template === 2) {
    const start = randInt(2, 12);
    const d0 = randInt(2, 5);
    const seq: number[] = [start];
    const diffs: number[] = [];
    for (let i = 0; i < 5; i++) {
      const diff = d0 * 2 ** i;
      diffs.push(diff);
      seq.push(seq[seq.length - 1] + diff);
    }
    const ans = seq[5];
    const displaySeq = seq.map((v, idx) => (idx === 5 ? "?" : String(v)));

    return {
      id: makeId("dr"),
      kind: "deret",
      patternName: "Deret Selisih Kelipatan Dua",
      prompt: "Carilah nilai pengganti tanda ? pada deret berikut!",
      sequence: displaySeq,
      options: buildNumericOptions(ans, [
        ans + 4,
        ans - 4,
        seq[4] + diffs[3] + d0,
        ans + 8,
        ans - 8,
      ]),
      correctAnswer: String(ans),
      formulaHint: `Selisih selalu ×2 (+${d0}, +${2 * d0}, +${4 * d0}, ...)`,
      steps: [
        `Pola beda antarsuku: ${diffs.map((d) => `+${d}`).join(", ")} (selalu dikali 2)`,
        `Langkah ke-5: ${seq[4]} + ${diffs[4]} = ${ans}`,
      ],
      tip: "Periksa perbandingan selisih! Jika 2, 4, 8, 16, 32 berarti selisih membentuk deret geometri ×2.",
      difficulty,
    };
  }

  // Template 3: Fibonacci / Fibonacci geser
  if (template === 3) {
    const shift = pick([0, 0, 1, 2, -1]);
    const a = randInt(2, 7);
    const b = randInt(3, 9);
    const seq: number[] = [a, b];
    for (let i = 2; i < 6; i++) {
      seq.push(seq[i - 1] + seq[i - 2] + shift);
    }
    const ans = seq[5];
    const displaySeq = seq.map((v, idx) => (idx === 5 ? "?" : String(v)));
    const shiftStr = shift === 0 ? "" : shift > 0 ? ` + ${shift}` : ` − ${Math.abs(shift)}`;

    return {
      id: makeId("dr"),
      kind: "deret",
      patternName: shift === 0 ? "Deret Fibonacci Murni" : "Deret Fibonacci Geser",
      prompt: "Tentukan bilangan berikutnya yang melengkapi pola penjumlahan suku sebelumnya.",
      sequence: displaySeq,
      options: buildNumericOptions(ans, [ans + 1, ans - 1, ans + 2, ans - 2, seq[3] + seq[4]]),
      correctAnswer: String(ans),
      formulaHint: `U(k) = U(k−2) + U(k−1)${shiftStr}`,
      steps: [
        `U3 = ${seq[0]} + ${seq[1]}${shiftStr} = ${seq[2]}`,
        `U4 = ${seq[1]} + ${seq[2]}${shiftStr} = ${seq[3]}`,
        `U6 = ${seq[3]} + ${seq[4]}${shiftStr} = ${ans}`,
      ],
      tip: "Jika jumlah dua suku awal menghasilkan (atau mendekati) suku ke-3, cek pola Fibonacci!",
      difficulty,
    };
  }

  // Template 4: Deret 2 Larik Loncat (7 suku, ganjil & genap terpisah)
  if (template === 4) {
    const o1 = randInt(4, 20);
    const d1 = randInt(3, 8);
    const e1 = randInt(5, 25);
    const d2 = pick([-4, -3, -2, 4, 5, 7]);
    const seq = [o1, e1, o1 + d1, e1 + d2, o1 + 2 * d1, e1 + 2 * d2, o1 + 3 * d1];
    const askSixth = randInt(0, 1) === 1;
    const targetIdx = askSixth ? 5 : 6;
    const ans = seq[targetIdx];
    const displaySeq = seq.map((v, idx) => (idx === targetIdx ? "?" : String(v)));

    return {
      id: makeId("dr"),
      kind: "deret",
      patternName: "Deret 2 Larik Loncat",
      prompt: "Perhatikan suku ganjil dan suku genap yang meloncat terpisah. Isi tanda ?!",
      sequence: displaySeq,
      options: buildNumericOptions(ans, [ans + 2, ans - 2, ans + 4, ans - 4, ans + 1], true),
      correctAnswer: String(ans),
      formulaHint: `Larik ganjil +${d1}; Larik genap ${d2 >= 0 ? `+${d2}` : d2}`,
      steps: [
        `Posisi 1, 3, 5, 7 (lompat 1): ${seq[0]}, ${seq[2]}, ${seq[4]}, ${seq[6]} (selalu +${d1})`,
        `Posisi 2, 4, 6 (lompat 1): ${seq[1]}, ${seq[3]}, ${seq[5]} (selalu ${d2 >= 0 ? `+${d2}` : d2})`,
        `Nilai ? = ${ans}`,
      ],
      tip: "Deret yang angkanya naik-turun atau jaraknya terasa melompat-lompat biasanya memakai pola 2 larik selang-seling!",
      difficulty: 2,
    };
  }

  // Template 5: Operasi bergantian (*2, +k, *2, +k...)
  if (template === 5) {
    const start = randInt(2, 6);
    const addK = randInt(2, 7);
    const seq: number[] = [start];
    seq.push(seq[0] * 2);
    seq.push(seq[1] + addK);
    seq.push(seq[2] * 2);
    seq.push(seq[3] + addK);
    seq.push(seq[4] * 2);
    const ans = seq[5];
    const displaySeq = seq.map((v, idx) => (idx === 5 ? "?" : String(v)));

    return {
      id: makeId("dr"),
      kind: "deret",
      patternName: `Operasi Bergantian (×2 lalu +${addK})`,
      prompt: "Lanjutkan pola operasi selang-seling pada barisan angka berikut!",
      sequence: displaySeq,
      options: buildNumericOptions(ans, [
        seq[4] + addK,
        ans + 2,
        ans - 2,
        ans + addK,
        ans - addK,
      ]),
      correctAnswer: String(ans),
      formulaHint: `×2, +${addK}, ×2, +${addK}, ×2`,
      steps: [
        `${seq[0]} --(×2)--> ${seq[1]} --(+${addK})--> ${seq[2]}`,
        `${seq[2]} --(×2)--> ${seq[3]} --(+${addK})--> ${seq[4]}`,
        `Berikutnya ×2: ${seq[4]} × 2 = ${ans}`,
      ],
      tip: "Cek rasio berurutan: jika satu langkah persis 2× lipat lalu langkah selanjutnya selisih kecil, itu pola bergantian ×2 dan +k.",
      difficulty: Math.max(2, difficulty) as 2 | 3,
    };
  }

  // Template 6: Pola kuadrat berurutan geser (n^2 + c)
  const offset = pick([-3, -2, -1, 1, 2, 3, 5]);
  const startN = randInt(2, 5);
  const seq: number[] = [];
  for (let i = 0; i < 6; i++) {
    const n = startN + i;
    seq.push(n * n + offset);
  }
  const ans = seq[5];
  const displaySeq = seq.map((v, idx) => (idx === 5 ? "?" : String(v)));
  const offStr = offset > 0 ? `+ ${offset}` : `− ${Math.abs(offset)}`;

  return {
    id: makeId("dr"),
    kind: "deret",
    patternName: "Deret Bilangan Kuadrat Berurutan",
    prompt: "Temukan angka berikutnya dari deret kuadrat berikut!",
    sequence: displaySeq,
    options: buildNumericOptions(ans, [
      (startN + 5) ** 2,
      ans + 2,
      ans - 2,
      ans + 4,
      ans - 4,
    ]),
    correctAnswer: String(ans),
    formulaHint: `U(i) = (${startN} + i)² ${offStr}`,
    steps: [
      ...seq.slice(0, 5).map((v, i) => `Suku ${i + 1}: ${startN + i}² ${offStr} = ${v}`),
      `Suku 6: ${startN + 5}² ${offStr} = ${(startN + 5) ** 2} ${offStr} = ${ans}`,
    ],
    tip: "Selisihnya membentuk deret bilangan ganjil berurutan (+7, +9, +11, +13...), ciri khas deret kuadrat!",
    difficulty: 2,
  };
}

/**
 * Dynamic survival time limit in seconds (starts at 45s, scales down to 14s).
 */
export function getPolaAngkaSurvivalTimeLimit(questionNumber: number): number {
  if (questionNumber <= 3) return 45;
  if (questionNumber <= 6) return 38;
  if (questionNumber <= 9) return 32;
  if (questionNumber <= 12) return 27;
  if (questionNumber <= 15) return 23;
  if (questionNumber <= 19) return 19;
  if (questionNumber <= 24) return 16;
  return 14;
}

export function generatePolaAngkaQuestion(
  category: PolaAngkaCategory,
  questionNumber = 1
): PolaAngkaQuestion {
  const chosenKind: PolaAngkaQuestionKind =
    category === "mixed" ? pick(ALL_KINDS) : category;

  switch (chosenKind) {
    case "matriks-horizontal":
      return generateMatriksHorizontal(questionNumber);
    case "matriks-vertikal":
      return generateMatriksVertikal(questionNumber);
    case "suku-ke-n":
      return generateSukuKeN(questionNumber);
    case "deret":
      return generateDeret(questionNumber);
  }
}

/**
 * Generates a balanced set of questions. In "mixed" mode, rotates through a
 * shuffled bag of all 4 question kinds so players experience every pattern type.
 */
export function generatePolaAngkaSet(
  category: PolaAngkaCategory,
  count: number
): PolaAngkaQuestion[] {
  const result: PolaAngkaQuestion[] = [];
  const seenSignatures = new Set<string>();
  let kindBag = shuffle(ALL_KINDS);

  for (let i = 0; i < count; i++) {
    let targetCategory: PolaAngkaCategory = category;
    if (category === "mixed") {
      if (kindBag.length === 0) {
        kindBag = shuffle(ALL_KINDS);
      }
      targetCategory = kindBag.pop()!;
    }

    let q = generatePolaAngkaQuestion(targetCategory, i + 1);
    let attempts = 0;
    while (attempts < 8) {
      const sig = JSON.stringify(q.table?.rows ?? q.sequence);
      if (!seenSignatures.has(sig)) {
        seenSignatures.add(sig);
        break;
      }
      q = generatePolaAngkaQuestion(targetCategory, i + 1);
      attempts += 1;
    }

    result.push(q);
  }

  return result;
}
