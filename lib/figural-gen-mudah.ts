import type {
  FiguralShapeCode,
  FiguralTemplateDef,
  FiguralTileSpec,
  FiguralTone,
  LineCode,
} from "./figural-types";
import { buildOptions, mod, pick, pickDistinct, randInt, shuffle } from "./figural-utils";

const ASYM_SHAPES: FiguralShapeCode[] = ["L", "arrow", "flag", "T", "crescent", "F"];
const BASIC_POLYS: ("C" | "S" | "T" | "D" | "P" | "H")[] = ["C", "S", "T", "D", "P", "H"];
const MIRROR_SHAPES: ("L" | "F" | "flag" | "arrow" | "stair")[] = ["L", "F", "flag", "arrow", "stair"];
const TONES: FiguralTone[] = ["white", "gray", "black"];

function toneLabel(t: FiguralTone): string {
  return t === "black" ? "Hitam" : t === "gray" ? "Abu-abu" : "Putih";
}

function degLabel(d: number): string {
  const n = mod(d, 360);
  if (n === 0) return "0° (Atas)";
  if (n === 45) return "45° (Kanan-Atas)";
  if (n === 90) return "90° (Kanan)";
  if (n === 135) return "135° (Kanan-Bawah)";
  if (n === 180) return "180° (Bawah)";
  if (n === 225) return "225° (Kiri-Bawah)";
  if (n === 270) return "270° (Kiri)";
  return "315° (Kiri-Atas)";
}

export const MUDAH_TEMPLATES: FiguralTemplateDef[] = [
  // 1. Analogi: Rotasi 90 + Balik Warna
  {
    id: "mudah-ana-rot-color",
    category: "analogi",
    level: "mudah",
    generate() {
      const [s1, s2] = pickDistinct(ASYM_SHAPES, 2);
      const delta = pick([90, -90]);
      const dirText = delta > 0 ? "90° searah jarum jam (CW)" : "90° berlawanan jarum jam (CCW)";
      const r1 = pick([0, 90, 180, 270]);
      const r2 = pick([0, 90, 180, 270]);
      const t1 = pick(["white", "black"] as const);
      const t2 = pick(["white", "black"] as const);

      const p: FiguralTileSpec = { kind: "basic-shape", shape: s1, rot: r1, tone: t1 };
      const q: FiguralTileSpec = { kind: "basic-shape", shape: s1, rot: mod(r1 + delta, 360), tone: t1 === "white" ? "black" : "white" };
      const r: FiguralTileSpec = { kind: "basic-shape", shape: s2, rot: r2, tone: t2 };
      const ansRot = mod(r2 + delta, 360);
      const ansTone: FiguralTone = t2 === "white" ? "black" : "white";
      const correct: FiguralTileSpec = { kind: "basic-shape", shape: s2, rot: ansRot, tone: ansTone };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "basic-shape", shape: s2, rot: ansRot, tone: t2 },
          { kind: "basic-shape", shape: s2, rot: mod(r2 - delta, 360), tone: ansTone },
          { kind: "basic-shape", shape: s2, rot: mod(r2 + 180, 360), tone: ansTone },
          { kind: "basic-shape", shape: s2, rot: r2, tone: ansTone },
        ],
        () => ({ kind: "basic-shape", shape: pick(ASYM_SHAPES), rot: pick([0, 90, 180, 270]), tone: pick(["white", "black"] as const) })
      );

      return {
        templateId: "mudah-ana-rot-color",
        category: "analogi",
        level: "mudah",
        title: "Rotasi & Perubahan Warna",
        prompt: "Amati perubahan orientasi dan warna dari P ke Q, lalu tentukan gambar hasil transformasi R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Perhatikan dua hal sekaligus: arah putaran bangun 90° dan pergantian warna (Putih ↔ Hitam).",
        explanation: `Dari P → Q bangun berputar ${dirText} dan warnanya berbalik (${toneLabel(t1)} → ${toneLabel(t1 === "white" ? "black" : "white")}). Pada R, setelah diputar ${dirText} dan warnanya dibalik menjadi ${toneLabel(ansTone)}, diperoleh kunci ${answer}.`,
        animation: {
          title: "Rotasi 90° & Balik Warna",
          frames: [
            { caption: `Langkah 1: Gambar awal R berwarna ${toneLabel(t2)}`, tiles: [r], labels: ["R (Awal)"] },
            { caption: `Langkah 2: Putar bangun ${dirText}`, tiles: [{ kind: "basic-shape", shape: s2, rot: ansRot, tone: t2, highlight: "blue" }], labels: ["Putar 90°"] },
            { caption: `Langkah 3: Balik warna menjadi ${toneLabel(ansTone)} (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 2. Analogi: Pencerminan Horizontal / Vertikal
  {
    id: "mudah-ana-mirror",
    category: "analogi",
    level: "mudah",
    generate() {
      const [sh1, sh2] = pickDistinct(MIRROR_SHAPES, 2);
      const axis = pick(["H", "V"] as const);
      const sx1 = pick([1, -1] as const);
      const sy1 = pick([1, -1] as const);
      const sx2 = pick([1, -1] as const);
      const sy2 = pick([1, -1] as const);
      const dots1 = randInt(1, 2);
      const dots2 = randInt(1, 3);

      const flip = (sx: 1 | -1, sy: 1 | -1): [1 | -1, 1 | -1] =>
        axis === "H" ? [(-sx) as 1 | -1, sy] : [sx, (-sy) as 1 | -1];

      const [qsx, qsy] = flip(sx1, sy1);
      const [asx, asy] = flip(sx2, sy2);

      const p: FiguralTileSpec = { kind: "mirror-shape", shape: sh1, sx: sx1, sy: sy1, dots: dots1 };
      const q: FiguralTileSpec = { kind: "mirror-shape", shape: sh1, sx: qsx, sy: qsy, dots: dots1 };
      const r: FiguralTileSpec = { kind: "mirror-shape", shape: sh2, sx: sx2, sy: sy2, dots: dots2 };
      const correct: FiguralTileSpec = { kind: "mirror-shape", shape: sh2, sx: asx, sy: asy, dots: dots2 };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "mirror-shape", shape: sh2, sx: (-asx) as 1 | -1, sy: (-asy) as 1 | -1, dots: dots2 },
          { kind: "mirror-shape", shape: sh2, sx: sx2, sy: (-sy2) as 1 | -1, dots: dots2 },
          { kind: "mirror-shape", shape: sh2, sx: (-sx2) as 1 | -1, sy: sy2, dots: dots2 },
          { kind: "mirror-shape", shape: sh2, sx: asx, sy: asy, dots: (dots2 % 3) + 1 },
          { kind: "mirror-shape", shape: sh2, sx: sx2, sy: sy2, dots: dots2 },
        ],
        () => ({ kind: "mirror-shape", shape: sh2, sx: pick([1, -1]), sy: pick([1, -1]), dots: randInt(0, 3) })
      );

      const axisName = axis === "H" ? "cermin vertikal (kiri ↔ kanan)" : "cermin horizontal (atas ↔ bawah)";
      return {
        templateId: "mudah-ana-mirror",
        category: "analogi",
        level: "mudah",
        title: "Pencerminan Bidang",
        prompt: "Perhatikan pencerminan Gambar P terhadap sumbu hingga menjadi Gambar Q. Terapkan cermin yang sama pada Gambar R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: `Perhatikan apakah Gambar Q dibalik kiri ↔ kanan atau atas ↔ bawah dari P.`,
        explanation: `P → Q adalah refleksi ${axisName}. Menerapkan refleksi yang sama pada R tanpa mengubah jumlah titik menghasilkan kunci ${answer}.`,
        animation: {
          title: `Refleksi ${axis === "H" ? "Kiri ↔ Kanan" : "Atas ↔ Bawah"}`,
          frames: [
            { caption: "Langkah 1: Bentuk awal R sebelum dicerminkan", tiles: [r], labels: ["R (Awal)"] },
            { caption: `Langkah 2: Balik sepanjang ${axisName} (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil Cermin"] },
          ],
        },
      };
    },
  },

  // 3. Analogi: Tukar Bangun Luar & Dalam + Warna
  {
    id: "mudah-ana-nested-swap",
    category: "analogi",
    level: "mudah",
    generate() {
      const shapes = pickDistinct(BASIC_POLYS, 4);
      const [o1, i1, o2, i2] = shapes;
      const ot1 = pick(["white", "black"] as const);
      const it1: FiguralTone = ot1 === "white" ? "black" : "white";
      const ot2 = pick(["white", "black"] as const);
      const it2: FiguralTone = ot2 === "white" ? "black" : "white";

      const p: FiguralTileSpec = { kind: "nested-swap", outer: o1, inner: i1, outerTone: ot1, innerTone: it1 };
      const q: FiguralTileSpec = { kind: "nested-swap", outer: i1, inner: o1, outerTone: it1, innerTone: ot1 };
      const r: FiguralTileSpec = { kind: "nested-swap", outer: o2, inner: i2, outerTone: ot2, innerTone: it2 };
      const correct: FiguralTileSpec = { kind: "nested-swap", outer: i2, inner: o2, outerTone: it2, innerTone: ot2 };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "nested-swap", outer: i2, inner: o2, outerTone: ot2, innerTone: it2 },
          { kind: "nested-swap", outer: o2, inner: i2, outerTone: it2, innerTone: ot2 },
          { kind: "nested-swap", outer: i2, inner: o2, outerTone: ot2, innerTone: ot2 },
          { kind: "nested-swap", outer: i2, inner: i1, outerTone: it2, innerTone: ot2 },
        ],
        () => ({
          kind: "nested-swap",
          outer: pick(BASIC_POLYS),
          inner: pick(BASIC_POLYS),
          outerTone: pick(TONES),
          innerTone: pick(TONES),
        })
      );

      return {
        templateId: "mudah-ana-nested-swap",
        category: "analogi",
        level: "mudah",
        title: "Tukar Posisi Luar & Dalam",
        prompt: "Perhatikan bagaimana bangun luar dan bangun dalam bertukar tempat dari P ke Q. Tentukan pasangan tepat untuk R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Bangun dalam membesar menjadi bangun luar, dan bangun luar mengecil masuk ke dalam sambil membawa warnanya masing-masing.",
        explanation: `Dari P → Q bangun luar dan dalam saling bertukar posisi sekaligus mempertahankan warnanya (luar ${toneLabel(ot2)} masuk ke dalam, dalam ${toneLabel(it2)} keluar menjadi bingkai). Jadi jawabannya ${answer}.`,
        animation: {
          title: "Pertukaran Lapisan Luar ↔ Dalam",
          frames: [
            { caption: "Langkah 1: Kondisi awal Gambar R", tiles: [r], labels: ["R"] },
            { caption: "Langkah 2: Bangun dalam bersiap keluar & bangun luar mengecil", tiles: [{ ...r, highlight: "blue" }], labels: ["Proses Tukar"] },
            { caption: `Langkah 3: Posisi terbalik dengan warna asli terjaga (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 4. Analogi: Penambahan / Pengurangan Elemen Internal
  {
    id: "mudah-ana-count-step",
    category: "analogi",
    level: "mudah",
    generate() {
      const [s1, s2] = pickDistinct([3, 4, 5, 6], 2);
      const delta = pick([2, 3, -2]);
      const base1 = delta > 0 ? randInt(1, 2) : randInt(4, 5);
      const base2 = delta > 0 ? randInt(1, 3) : randInt(4, 6);
      const elem = pick(["dot", "S", "T"] as const);
      const tP = pick(["white", "black"] as const);
      const tQ: FiguralTone = tP === "white" ? "black" : "white";

      const p: FiguralTileSpec = { kind: "poly-elements", sides: s1, elemShape: elem, elemCount: base1, elemTone: tP };
      const q: FiguralTileSpec = { kind: "poly-elements", sides: s1, elemShape: elem, elemCount: base1 + delta, elemTone: tQ };
      const r: FiguralTileSpec = { kind: "poly-elements", sides: s2, elemShape: elem, elemCount: base2, elemTone: tP };
      const ansCount = base2 + delta;
      const correct: FiguralTileSpec = { kind: "poly-elements", sides: s2, elemShape: elem, elemCount: ansCount, elemTone: tQ };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "poly-elements", sides: s2, elemShape: elem, elemCount: ansCount, elemTone: tP },
          { kind: "poly-elements", sides: s2, elemShape: elem, elemCount: Math.max(1, ansCount - 1), elemTone: tQ },
          { kind: "poly-elements", sides: s2, elemShape: elem, elemCount: ansCount + 1, elemTone: tQ },
          { kind: "poly-elements", sides: s1, elemShape: elem, elemCount: ansCount, elemTone: tQ },
        ],
        () => ({ kind: "poly-elements", sides: s2, elemShape: elem, elemCount: randInt(1, 7), elemTone: pick(["white", "black"] as const) })
      );

      const deltaText = delta > 0 ? `bertambah ${delta}` : `berkurang ${Math.abs(delta)}`;
      return {
        templateId: "mudah-ana-count-step",
        category: "analogi",
        level: "mudah",
        title: "Perubahan Jumlah Elemen & Warna",
        prompt: "Hitung banyak elemen di dalam bangun pada P dan Q, lalu terapkan perubahan yang sama pada R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Hitung selisih jumlah titik/elemen di dalam bangun dari P ke Q, dan perhatikan warna elemennya.",
        explanation: `Dari P ke Q, bangun luar tetap tetapi jumlah elemen di dalam ${deltaText} (${base1} → ${base1 + delta}) dan warnanya berbalik menjadi ${toneLabel(tQ)}. Maka pada R: ${base2} menjadi ${ansCount} elemen ${toneLabel(tQ)} (Kunci: ${answer}).`,
        animation: {
          title: `Jumlah Elemen ${delta > 0 ? `+${delta}` : delta} & Balik Warna`,
          frames: [
            { caption: `Langkah 1: Gambar R berisi ${base2} elemen ${toneLabel(tP)}`, tiles: [r], labels: ["R"] },
            { caption: `Langkah 2: Ubah jumlah elemen (${base2} → ${ansCount})`, tiles: [{ ...r, elemCount: ansCount, highlight: "blue" }], labels: [`${ansCount} Elemen`] },
            { caption: `Langkah 3: Balik warna elemen jadi ${toneLabel(tQ)} (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 5. Analogi: Penambahan Jumlah Sisi Poligon
  {
    id: "mudah-ana-poly-sides",
    category: "analogi",
    level: "mudah",
    generate() {
      const addSides = pick([1, 2]);
      const pSides = pick([3, 4]);
      const rSides = pSides === 3 ? pick([4, 5]) : pick([5, 6]);
      const qSides = pSides + addSides;
      const aSides = rSides + addSides;
      const invert = pick([true, false]);
      const pTone = pick(["white", "black"] as const);
      const qTone: FiguralTone = invert ? (pTone === "white" ? "black" : "white") : pTone;
      const rTone = pick(["white", "black"] as const);
      const aTone: FiguralTone = invert ? (rTone === "white" ? "black" : "white") : rTone;

      const p: FiguralTileSpec = { kind: "poly-elements", sides: pSides, outerTone: pTone };
      const q: FiguralTileSpec = { kind: "poly-elements", sides: qSides, outerTone: qTone };
      const r: FiguralTileSpec = { kind: "poly-elements", sides: rSides, outerTone: rTone };
      const correct: FiguralTileSpec = { kind: "poly-elements", sides: aSides, outerTone: aTone };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "poly-elements", sides: aSides + 1, outerTone: aTone },
          { kind: "poly-elements", sides: Math.max(3, aSides - 1), outerTone: aTone },
          { kind: "poly-elements", sides: aSides, outerTone: aTone === "white" ? "black" : "gray" },
          { kind: "poly-elements", sides: aSides + 2, outerTone: aTone },
        ],
        () => ({ kind: "poly-elements", sides: pick([3, 4, 5, 6, 8, 9, 10]), outerTone: pick(TONES) })
      );

      return {
        templateId: "mudah-ana-poly-sides",
        category: "analogi",
        level: "mudah",
        title: "Pertambahan Sisi Segi Banyak",
        prompt: "Amati perubahan jumlah sisi bangun dari P ke Q, lalu terapkan pada R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Hitung jumlah sisi bangun P dan Q (misalnya segitiga = 3, persegi = 4). Selisih sisinya sama untuk R.",
        explanation: `P (segi-${pSides}) menjadi Q (segi-${qSides}), bertambah +${addSides} sisi${invert ? " disertai perubahan warna" : ""}. Maka R (segi-${rSides}) berubah menjadi segi-${aSides} berwarna ${toneLabel(aTone)} (Kunci: ${answer}).`,
        animation: {
          title: `Tambah +${addSides} Sisi Poligon`,
          frames: [
            { caption: `Langkah 1: R adalah bangun segi-${rSides} (${toneLabel(rTone)})`, tiles: [r], labels: [`Segi-${rSides}`] },
            { caption: `Langkah 2: Tambah +${addSides} sisi → segi-${aSides} (${toneLabel(aTone)}) (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: [`Segi-${aSides}`] },
          ],
        },
      };
    },
  },

  // 6. Serial: Jarum Jam Berputar Konstan
  {
    id: "mudah-ser-clock-arrow",
    category: "serial",
    level: "mudah",
    generate() {
      const step = pick([45, 90, -45, -90]);
      const startDeg = pick([0, 45, 90, 180, 270]);
      const centerAlt = pick([true, false]);
      const baseTone = pick(["white", "black"] as const);

      const makeFrame = (i: number, hl?: FiguralTileSpec["highlight"]): FiguralTileSpec => ({
        kind: "clock-arrow",
        deg: mod(startDeg + i * step, 360),
        centerTone: centerAlt ? ((i % 2 === 0 ? baseTone : baseTone === "white" ? "black" : "white")) : "black",
        highlight: hl,
      });

      const frames = [0, 1, 2, 3].map((i) => makeFrame(i));
      const correct = makeFrame(4);
      const ansDeg = mod(startDeg + 4 * step, 360);

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "clock-arrow", deg: mod(ansDeg + 45, 360), centerTone: correct.kind === "clock-arrow" ? correct.centerTone : "black" },
          { kind: "clock-arrow", deg: mod(ansDeg - 45, 360), centerTone: correct.kind === "clock-arrow" ? correct.centerTone : "black" },
          { kind: "clock-arrow", deg: mod(ansDeg + 180, 360), centerTone: correct.kind === "clock-arrow" ? correct.centerTone : "black" },
          { kind: "clock-arrow", deg: ansDeg, centerTone: correct.kind === "clock-arrow" && correct.centerTone === "white" ? "black" : "white" },
        ],
        () => ({ kind: "clock-arrow", deg: pick([0, 45, 90, 135, 180, 225, 270, 315]), centerTone: pick(["white", "black"] as const) })
      );

      const dirTxt = step > 0 ? `+${step}° CW` : `${step}° CCW`;
      return {
        templateId: "mudah-ser-clock-arrow",
        category: "serial",
        level: "mudah",
        title: "Putaran Jarum Konstan",
        prompt: "Amati sudut putar jarum pada langkah 1 hingga 4, lalu tentukan posisi jarum pada langkah ke-5.",
        stimulus: { layout: "serial", frames, askLabel: "5" },
        options,
        answer,
        hint: "Hitung besar sudut putaran jarum antar langkah berurutan (45° = 1/8 putaran, 90° = 1/4 putaran).",
        explanation: `Jarum berputar tetap sebesar ${dirTxt} tiap langkah (${[0, 1, 2, 3].map((i) => degLabel(startDeg + i * step)).join(" → ")}). Langkah ke-5 menunjuk ke ${degLabel(ansDeg)} (Kunci: ${answer}).`,
        animation: {
          title: `Rotasi Jarum ${dirTxt}`,
          frames: [0, 1, 2, 3, 4].map((i) => ({
            caption: `Langkah ${i + 1}: Sudut ${degLabel(startDeg + i * step)}${i === 4 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [makeFrame(i, i === 4 ? "emerald" : "blue")],
            labels: [`Langkah ${i + 1}`],
          })),
        },
      };
    },
  },

  // 7. Serial: Titik Berjalan di 4 Sudut
  {
    id: "mudah-ser-corner-dot",
    category: "serial",
    level: "mudah",
    generate() {
      const startCorner = randInt(0, 3);
      const step = pick([1, -1]);
      const shape = pick(["C", "S", "T"] as const);
      const cornerNames = ["Kiri-Atas", "Kanan-Atas", "Kanan-Bawah", "Kiri-Bawah"];

      const makeFrame = (i: number, hl?: FiguralTileSpec["highlight"]): FiguralTileSpec => ({
        kind: "corner-dot",
        corners: [mod(startCorner + i * step, 4)],
        centerShape: shape,
        centerTone: i % 2 === 0 ? "white" : "black",
        highlight: hl,
      });

      const frames = [0, 1, 2, 3].map((i) => makeFrame(i));
      const ansCorner = mod(startCorner + 4 * step, 4);
      const correct = makeFrame(4);

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "corner-dot", corners: [mod(ansCorner + 1, 4)], centerShape: shape, centerTone: "white" },
          { kind: "corner-dot", corners: [mod(ansCorner + 2, 4)], centerShape: shape, centerTone: "white" },
          { kind: "corner-dot", corners: [ansCorner], centerShape: shape, centerTone: "black" },
          { kind: "corner-dot", corners: [mod(ansCorner + 3, 4)], centerShape: shape, centerTone: "white" },
        ],
        () => ({ kind: "corner-dot", corners: [randInt(0, 3)], centerShape: shape, centerTone: pick(["white", "black"] as const) })
      );

      const dirTxt = step > 0 ? "searah jarum jam (CW)" : "berlawanan jarum jam (CCW)";
      return {
        templateId: "mudah-ser-corner-dot",
        category: "serial",
        level: "mudah",
        title: "Titik Keliling Sudut & Warna Inti",
        prompt: "Lacak pergerakan titik sudut dan perubahan warna bangun tengah untuk menentukan gambar ke-5.",
        stimulus: { layout: "serial", frames, askLabel: "5" },
        options,
        answer,
        hint: "Titik hitam berpindah satu sudut per langkah sementara warna bangun tengah bergantian Putih ↔ Hitam.",
        explanation: `Titik sudut bergerak 1 langkah ${dirTxt} sehingga kembali/tiba di sudut ${cornerNames[ansCorner]}. Warna tengah selang-seling (Putih → Hitam → Putih → Hitam → Putih). Jawabannya ${answer}.`,
        animation: {
          title: "Gerak Sudut + Warna Selang-Seling",
          frames: [0, 1, 2, 3, 4].map((i) => ({
            caption: `Langkah ${i + 1}: Sudut ${cornerNames[mod(startCorner + i * step, 4)]}, tengah ${i % 2 === 0 ? "Putih" : "Hitam"}${i === 4 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [makeFrame(i, i === 4 ? "emerald" : "blue")],
            labels: [`Langkah ${i + 1}`],
          })),
        },
      };
    },
  },

  // 8. Serial: Pertumbuhan Sisi Poligon Beraturan
  {
    id: "mudah-ser-poly-grow",
    category: "serial",
    level: "mudah",
    generate() {
      const ascending = pick([true, false]);
      const sidesSeq = ascending ? [3, 4, 5, 6, 7] : [8, 7, 6, 5, 4];
      const alternateTone = pick([true, false]);
      const startTone = pick(["white", "black"] as const);

      const makeFrame = (i: number, hl?: FiguralTileSpec["highlight"]): FiguralTileSpec => ({
        kind: "poly-elements",
        sides: sidesSeq[i],
        outerTone: alternateTone ? (i % 2 === 0 ? startTone : startTone === "white" ? "black" : "white") : startTone,
        highlight: hl,
      });

      const frames = [0, 1, 2, 3].map((i) => makeFrame(i));
      const correct = makeFrame(4);
      const ansTone = correct.kind === "poly-elements" ? correct.outerTone : startTone;

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "poly-elements", sides: sidesSeq[4] + 1, outerTone: ansTone },
          { kind: "poly-elements", sides: Math.max(3, sidesSeq[4] - 1), outerTone: ansTone },
          { kind: "poly-elements", sides: sidesSeq[4], outerTone: ansTone === "white" ? "black" : "gray" },
          { kind: "poly-elements", sides: sidesSeq[4] + 2, outerTone: ansTone },
        ],
        () => ({ kind: "poly-elements", sides: randInt(3, 10), outerTone: pick(TONES) })
      );

      return {
        templateId: "mudah-ser-poly-grow",
        category: "serial",
        level: "mudah",
        title: "Deret Sisi Segi Beraturan",
        prompt: "Tentukan bangun ke-5 yang melanjutkan barisan segi banyak berikut.",
        stimulus: { layout: "serial", frames, askLabel: "5" },
        options,
        answer,
        hint: "Hitung jumlah sisi bangun ke-1 sampai ke-4 secara berurutan.",
        explanation: `Jumlah sisi berubah berurutan (${sidesSeq.slice(0, 4).join(" → ")} → ${sidesSeq[4]})${alternateTone ? " dengan warna selang-seling" : ""}. Jadi gambar ke-5 adalah segi-${sidesSeq[4]} (${toneLabel(ansTone ?? "white")}) yaitu kunci ${answer}.`,
        animation: {
          title: "Deret Penambahan/Pengurangan Sisi",
          frames: [0, 1, 2, 3, 4].map((i) => ({
            caption: `Langkah ${i + 1}: Segi-${sidesSeq[i]}${i === 4 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [makeFrame(i, i === 4 ? "emerald" : "blue")],
            labels: [`Langkah ${i + 1}`],
          })),
        },
      };
    },
  },

  // 9. Serial: Deret Jumlah Titik / Garis
  {
    id: "mudah-ser-dot-arith",
    category: "serial",
    level: "mudah",
    generate() {
      const ascending = pick([true, false]);
      const start = ascending ? randInt(1, 2) : randInt(6, 8);
      const step = ascending ? 1 : -1;
      const shape = pick(["dot", "S", "T"] as const);
      const sides = pick([4, 6]);

      const makeFrame = (i: number, hl?: FiguralTileSpec["highlight"]): FiguralTileSpec => ({
        kind: "poly-elements",
        sides,
        elemShape: shape,
        elemCount: start + i * step,
        elemTone: "black",
        highlight: hl,
      });

      const frames = [0, 1, 2, 3].map((i) => makeFrame(i));
      const ansCount = start + 4 * step;
      const correct = makeFrame(4);

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "poly-elements", sides, elemShape: shape, elemCount: Math.max(0, ansCount - 1), elemTone: "black" },
          { kind: "poly-elements", sides, elemShape: shape, elemCount: ansCount + 1, elemTone: "black" },
          { kind: "poly-elements", sides, elemShape: shape, elemCount: ansCount + 2, elemTone: "black" },
          { kind: "poly-elements", sides, elemShape: shape, elemCount: ansCount, elemTone: "white" },
        ],
        () => ({ kind: "poly-elements", sides, elemShape: shape, elemCount: randInt(1, 8), elemTone: pick(["white", "black"] as const) })
      );

      return {
        templateId: "mudah-ser-dot-arith",
        category: "serial",
        level: "mudah",
        title: "Deret Aritmetika Elemen",
        prompt: "Perhatikan jumlah elemen di dalam bingkai pada tiap langkah. Tentukan gambar ke-5.",
        stimulus: { layout: "serial", frames, askLabel: "5" },
        options,
        answer,
        hint: "Hitung banyak titik/simbol pada setiap gambar dari kiri ke kanan.",
        explanation: `Jumlah elemen berubah konstan ${step > 0 ? "+1" : "−1"} per langkah (${[0, 1, 2, 3].map((i) => start + i * step).join(" → ")} → ${ansCount}). Pilihan yang tepat adalah ${answer}.`,
        animation: {
          title: `Perubahan Jumlah (${step > 0 ? "+1" : "−1"})`,
          frames: [0, 1, 2, 3, 4].map((i) => ({
            caption: `Langkah ${i + 1}: Terdapat ${start + i * step} elemen${i === 4 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [makeFrame(i, i === 4 ? "emerald" : "blue")],
            labels: [`Langkah ${i + 1}`],
          })),
        },
      };
    },
  },

  // 10. Serial: Pengisian Juring Lingkaran Bertahap
  {
    id: "mudah-ser-pie-fill",
    category: "serial",
    level: "mudah",
    generate() {
      const denom = pick([6, 8]);
      const start = randInt(1, denom - 5);
      const rotStep = pick([1, -1]);
      const offset = randInt(0, denom - 1);

      const makeShaded = (i: number): number[] => {
        const count = start + i;
        const arr: number[] = [];
        for (let k = 0; k < count; k++) {
          arr.push(mod(offset + k * rotStep, denom));
        }
        return arr;
      };

      const makeFrame = (i: number, hl?: FiguralTileSpec["highlight"]): FiguralTileSpec => ({
        kind: "pie",
        denom,
        shaded: makeShaded(i),
        highlight: hl,
      });

      const frames = [0, 1, 2, 3].map((i) => makeFrame(i));
      const correct = makeFrame(4);
      const targetCount = start + 4;

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "pie", denom, shaded: makeShaded(3) },
          { kind: "pie", denom, shaded: Array.from({ length: Math.min(denom, targetCount + 1) }, (_, k) => mod(offset + k * rotStep, denom)) },
          { kind: "pie", denom, shaded: Array.from({ length: targetCount }, (_, k) => mod(offset + 2 + k * rotStep, denom)) },
          { kind: "pie", denom, shaded: Array.from({ length: targetCount }, (_, k) => mod(offset - k * rotStep, denom)) },
        ],
        () => ({
          kind: "pie",
          denom,
          shaded: pickDistinct(Array.from({ length: denom }, (_, k) => k), randInt(1, denom - 1)),
        })
      );

      return {
        templateId: "mudah-ser-pie-fill",
        category: "serial",
        level: "mudah",
        title: "Akumulasi Juring Lingkaran",
        prompt: "Lingkaran dibagi menjadi beberapa juring yang terisi bertahap. Tentukan gambar ke-5.",
        stimulus: { layout: "serial", frames, askLabel: "5" },
        options,
        answer,
        hint: "Hitung berapa juring hitam bertambah tiap langkah dan ke arah mana pengisiannya berputar.",
        explanation: `Setiap langkah bertambah 1 juring hitam ke arah ${rotStep > 0 ? "searah jarum jam" : "berlawanan jarum jam"} (${start}/${denom} → ... → ${targetCount}/${denom}). Jawaban tepat: ${answer}.`,
        animation: {
          title: "Pengisian Juring +1 per Langkah",
          frames: [0, 1, 2, 3, 4].map((i) => ({
            caption: `Langkah ${i + 1}: ${start + i}/${denom} bagian terisi${i === 4 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [makeFrame(i, i === 4 ? "emerald" : "blue")],
            labels: [`Langkah ${i + 1}`],
          })),
        },
      };
    },
  },

  // 11. Matriks 3x3: Latin Square 3 Bentuk x 3 Corak
  {
    id: "mudah-mat-latin-shape-tone",
    category: "matriks",
    level: "mudah",
    generate() {
      const shapes = pickDistinct(["C", "S", "T", "D", "H", "P"] as const, 3);
      const tones = shuffle(TONES);
      const shiftS = pick([1, 2]);
      const shiftT = pick([1, 2]);

      const cellsSpec: FiguralTileSpec[] = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const sIdx = mod(c + r * shiftS, 3);
          const tIdx = mod(c + r * shiftT + 1, 3);
          cellsSpec.push({
            kind: "basic-shape",
            shape: shapes[sIdx],
            rot: 0,
            tone: tones[tIdx],
          });
        }
      }

      const correct = cellsSpec[8];
      const cShape = shapes[mod(2 + 2 * shiftS, 3)];
      const cTone = tones[mod(2 + 2 * shiftT + 1, 3)];
      const otherTones = tones.filter((t) => t !== cTone);
      const otherShapes = shapes.filter((s) => s !== cShape);

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "basic-shape", shape: cShape, rot: 0, tone: otherTones[0] },
          { kind: "basic-shape", shape: cShape, rot: 0, tone: otherTones[1] },
          { kind: "basic-shape", shape: otherShapes[0], rot: 0, tone: cTone },
          { kind: "basic-shape", shape: otherShapes[1], rot: 0, tone: otherTones[0] },
        ],
        () => ({ kind: "basic-shape", shape: pick(shapes), rot: 0, tone: pick(tones) })
      );

      return {
        templateId: "mudah-mat-latin-shape-tone",
        category: "matriks",
        level: "mudah",
        title: "Latin Square Bentuk & Warna",
        prompt: "Setiap baris dan kolom memuat tepat 1 variasi dari setiap bentuk dan warna. Lengkapi sel ke-9.",
        stimulus: { layout: "matrix", cells: [...cellsSpec.slice(0, 8), null] },
        options,
        answer,
        hint: "Periksa Baris 3: bentuk apa dan warna apa (Putih / Abu-abu / Hitam) yang belum muncul?",
        explanation: `Pada Baris 3 sudah terdapat 2 bentuk dan 2 warna lainnya. Agar lengkap 3 variasi per baris & kolom, sel ke-9 harus berwarna ${toneLabel(cTone)} dengan bentuk yang belum ada (Kunci: ${answer}).`,
        animation: {
          title: "Eliminasi Baris 3 (Latin Square)",
          frames: [
            {
              caption: "Langkah 1: Amati 2 kotak pertama di Baris 3",
              tiles: [cellsSpec[6], cellsSpec[7], { kind: "basic-shape", shape: "C", rot: 0, tone: "white", scale: 0.01 }],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
            {
              caption: `Langkah 2: Bentuk & warna yang belum muncul → ${toneLabel(cTone)} (Kunci: ${answer})`,
              tiles: [cellsSpec[6], cellsSpec[7], { ...correct, highlight: "emerald" }],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Hasil"],
            },
          ],
        },
      };
    },
  },

  // 12. Matriks 3x3: Gabungan Garis (Kol 1 ∪ Kol 2 = Kol 3)
  {
    id: "mudah-mat-line-union",
    category: "matriks",
    level: "mudah",
    generate() {
      const pool: LineCode[] = ["V", "H", "D1", "D2"];
      const frame = pick(["square", "circle"] as const);
      const makeRow = (): [LineCode[], LineCode[], LineCode[]] => {
        const l1 = pickDistinct(pool, randInt(1, 2));
        const remaining = pool.filter((x) => !l1.includes(x));
        const l2 = pickDistinct([...remaining, pick(l1)], randInt(1, 2));
        const l3 = Array.from(new Set([...l1, ...l2]));
        return [l1, l2, l3];
      };

      const rows = [makeRow(), makeRow(), makeRow()];
      // Ensure row 3 actually has union distinct from inputs when possible
      if (rows[2][2].length === rows[2][0].length && rows[2][2].length === rows[2][1].length) {
        rows[2] = [["V"], ["H"], ["V", "H"]];
      }

      const cells: FiguralTileSpec[] = rows.flatMap((row) =>
        row.map((lines) => ({ kind: "line-combo" as const, lines, frame }))
      );
      const r3 = rows[2];
      const correct = cells[8];

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "line-combo", lines: pool.filter((l) => !r3[2].includes(l)), frame },
          { kind: "line-combo", lines: r3[0].filter((l) => r3[1].includes(l)), frame },
          { kind: "line-combo", lines: r3[2].filter((l) => !(r3[0].includes(l) && r3[1].includes(l))), frame },
          { kind: "line-combo", lines: pool, frame },
        ],
        () => ({ kind: "line-combo", lines: pickDistinct(pool, randInt(1, 3)), frame })
      );

      return {
        templateId: "mudah-mat-line-union",
        category: "matriks",
        level: "mudah",
        title: "Gabungan Garis (Kol 1 ∪ Kol 2)",
        prompt: "Perhatikan bagaimana garis di Kolom 1 dan Kolom 2 membentuk Kolom 3. Lengkapi sel ke-9.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Tumpukkan seluruh garis dari Kolom 1 dan Kolom 2 secara bersamaan (operasi gabungan).",
        explanation: `Setiap baris menggabungkan (menumpuk) garis pada Kolom 1 dan Kolom 2 menjadi Kolom 3. Menggabungkan garis Baris 3 menghasilkan kunci ${answer}.`,
        animation: {
          title: "Penumpukan Garis (Kol 1 ∪ Kol 2)",
          frames: [
            {
              caption: "Langkah 1: Siapkan garis Kolom 1 (biru) dan Kolom 2 (merah)",
              tiles: [
                { kind: "line-combo", lines: r3[0], frame, lineColors: Object.fromEntries(r3[0].map((l) => [l, "blue"])) },
                { kind: "line-combo", lines: r3[1], frame, lineColors: Object.fromEntries(r3[1].map((l) => [l, "rose"])) },
                { kind: "line-combo", lines: [], frame },
              ],
              operators: ["∪", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
            {
              caption: `Langkah 2: Gabungkan semua garis ke Kolom 3 (Kunci: ${answer})`,
              tiles: [
                cells[6],
                cells[7],
                { ...correct, highlight: "emerald" },
              ],
              operators: ["∪", "="],
              labels: ["Kol 1", "Kol 2", "Hasil"],
            },
          ],
        },
      };
    },
  },

  // 13. Matriks 3x3: Penjumlahan Titik per Baris
  {
    id: "mudah-mat-dot-sum",
    category: "matriks",
    level: "mudah",
    generate() {
      const rowSides = pickDistinct([3, 4, 5, 6], 3);
      const genPair = (): [number, number, number] => {
        const a = randInt(1, 3);
        const b = randInt(1, 5 - a);
        return [a, b, a + b];
      };
      const counts = [genPair(), genPair(), genPair()];
      const cells: FiguralTileSpec[] = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          cells.push({ kind: "poly-elements", sides: rowSides[r], elemShape: "dot", elemCount: counts[r][c], elemTone: "black" });
        }
      }

      const [a3, b3, c3] = counts[2];
      const s3 = rowSides[2];
      const correct = cells[8];

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "poly-elements", sides: s3, elemShape: "dot", elemCount: Math.max(1, c3 - 1), elemTone: "black" },
          { kind: "poly-elements", sides: s3, elemShape: "dot", elemCount: c3 + 1, elemTone: "black" },
          { kind: "poly-elements", sides: s3, elemShape: "dot", elemCount: Math.abs(a3 - b3) || 1, elemTone: "black" },
          { kind: "poly-elements", sides: rowSides[0], elemShape: "dot", elemCount: c3, elemTone: "black" },
        ],
        () => ({ kind: "poly-elements", sides: s3, elemShape: "dot", elemCount: randInt(1, 7), elemTone: "black" })
      );

      return {
        templateId: "mudah-mat-dot-sum",
        category: "matriks",
        level: "mudah",
        title: "Penjumlahan Titik dalam Poligon",
        prompt: "Perhatikan jumlah titik di dalam bangun pada setiap baris. Tentukan gambar untuk kotak ke-9.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Setiap baris memakai poligon yang sama, dan jumlah titik Kolom 3 = Kolom 1 + Kolom 2.",
        explanation: `Pada Baris 3 (segi-${s3}), Kolom 1 punya ${a3} titik dan Kolom 2 punya ${b3} titik. Jumlahnya adalah ${a3} + ${b3} = ${c3} titik (Kunci: ${answer}).`,
        animation: {
          title: `Penjumlahan Titik (${a3} + ${b3} = ${c3})`,
          frames: [
            {
              caption: `Langkah 1: Baris 3 memiliki ${a3} titik + ${b3} titik`,
              tiles: [cells[6], cells[7], { kind: "poly-elements", sides: s3, elemShape: "dot", elemCount: 0 }],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
            {
              caption: `Langkah 2: Gabungkan menjadi ${c3} titik di segi-${s3} (Kunci: ${answer})`,
              tiles: [cells[6], cells[7], { ...correct, highlight: "emerald" }],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Hasil"],
            },
          ],
        },
      };
    },
  },

  // 14. Matriks 3x3: Rotasi Konstan per Kolom (+90 CW atau -90 CCW)
  {
    id: "mudah-mat-row-rot",
    category: "matriks",
    level: "mudah",
    generate() {
      const shapes = pickDistinct(ASYM_SHAPES, 3);
      const step = pick([90, -90]);
      const baseRots = [pick([0, 90, 180, 270]), pick([0, 90, 180, 270]), pick([0, 90, 180, 270])];
      const cells: FiguralTileSpec[] = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          cells.push({
            kind: "basic-shape",
            shape: shapes[r],
            rot: mod(baseRots[r] + c * step, 360),
            tone: c % 2 === 0 ? "black" : "white",
          });
        }
      }

      const ansRot = mod(baseRots[2] + 2 * step, 360);
      const correct = cells[8];
      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "basic-shape", shape: shapes[2], rot: mod(ansRot + 90, 360), tone: "black" },
          { kind: "basic-shape", shape: shapes[2], rot: mod(ansRot + 180, 360), tone: "black" },
          { kind: "basic-shape", shape: shapes[2], rot: mod(ansRot + 270, 360), tone: "black" },
          { kind: "basic-shape", shape: shapes[2], rot: ansRot, tone: "white" },
        ],
        () => ({ kind: "basic-shape", shape: shapes[2], rot: pick([0, 90, 180, 270]), tone: pick(["white", "black"] as const) })
      );

      const dirTxt = step > 0 ? "90° searah jarum jam" : "90° berlawanan jarum jam";
      return {
        templateId: "mudah-mat-row-rot",
        category: "matriks",
        level: "mudah",
        title: "Rotasi Teratur per Baris",
        prompt: "Amati perubahan arah dan warna bangun dari kiri ke kanan pada setiap baris. Lengkapi kotak ke-9.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Bangun berputar 90° setiap bergeser ke kanan sambil berganti warna Hitam ↔ Putih.",
        explanation: `Dari kiri ke kanan, bangun selalu berputar ${dirTxt} dan warnanya bergantian (Hitam → Putih → Hitam). Jadi kotak ke-9 mengarah ${degLabel(ansRot)} berwarna Hitam (Kunci: ${answer}).`,
        animation: {
          title: `Putar ${step > 0 ? "+90° CW" : "−90° CCW"} ke Kanan`,
          frames: [
            { caption: "Kolom 1 (Hitam)", tiles: [cells[6]], labels: ["Kol 1"] },
            { caption: `Kolom 2: Putar ${dirTxt}, warna Putih`, tiles: [cells[7]], labels: ["Kol 2"] },
            { caption: `Kolom 3: Putar ${dirTxt} lagi, warna Hitam (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Kol 3"] },
          ],
        },
      };
    },
  },

  // 15. Matriks 3x3: Gabungan Kisi 3x3 (Kol 1 ∪ Kol 2)
  {
    id: "mudah-mat-grid-union",
    category: "matriks",
    level: "mudah",
    generate() {
      const randGrid = (): number[][] => {
        const g = [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 0],
        ];
        const slots = pickDistinct([0, 1, 2, 3, 4, 5, 6, 7, 8], randInt(2, 3));
        slots.forEach((s) => {
          g[Math.floor(s / 3)][s % 3] = 1;
        });
        return g;
      };

      const rows = [0, 1, 2].map(() => {
        const g1 = randGrid();
        const g2 = randGrid();
        const g3 = g1.map((row, r) => row.map((v, c) => (v === 1 || g2[r][c] === 1 ? 1 : 0)));
        return [g1, g2, g3];
      });

      const cells: FiguralTileSpec[] = rows.flatMap((row) =>
        row.map((g) => ({ kind: "grid-3x3" as const, cells: g }))
      );
      const r3 = rows[2];
      const correct = cells[8];

      const flipCell = (g: number[][], r: number, c: number) =>
        g.map((row, rr) => row.map((v, cc) => (rr === r && cc === c ? (v ? 0 : 1) : v)));

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "grid-3x3", cells: r3[2].map((row, r) => row.map((v, c) => (r3[0][r][c] && r3[1][r][c] ? 1 : 0))) },
          { kind: "grid-3x3", cells: flipCell(r3[2], 0, 0) },
          { kind: "grid-3x3", cells: flipCell(r3[2], 1, 1) },
          { kind: "grid-3x3", cells: flipCell(r3[2], 2, 2) },
          { kind: "grid-3x3", cells: r3[2].map((row) => row.map((v) => (v ? 0 : 1))) },
        ],
        () => ({ kind: "grid-3x3", cells: randGrid() })
      );

      return {
        templateId: "mudah-mat-grid-union",
        category: "matriks",
        level: "mudah",
        title: "Gabungan Petak Kisi 3×3",
        prompt: "Amati bagaimana petak hitam pada Kolom 1 dan Kolom 2 bergabung menjadi Kolom 3.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Petak di Kolom 3 menjadi hitam jika posisi tersebut hitam di Kolom 1 ATAU di Kolom 2 (gabungan).",
        explanation: `Aturan per baris adalah gabungan (OR): setiap petak yang hitam pada Kolom 1 atau Kolom 2 tetap berwarna hitam di Kolom 3 (Kunci: ${answer}).`,
        animation: {
          title: "Gabungan Kisi (OR / ∪)",
          frames: [
            {
              caption: "Langkah 1: Tandai petak Kolom 1 (biru) dan Kolom 2 (merah)",
              tiles: [
                { kind: "grid-3x3", cells: r3[0].map((row) => row.map((v) => (v ? 2 : 0))) },
                { kind: "grid-3x3", cells: r3[1].map((row) => row.map((v) => (v ? 4 : 0))) },
                { kind: "grid-3x3", cells: [[0, 0, 0], [0, 0, 0], [0, 0, 0]] },
              ],
              operators: ["∪", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
            {
              caption: `Langkah 2: Gabungkan seluruh petak aktif ke Kolom 3 (Kunci: ${answer})`,
              tiles: [cells[6], cells[7], { ...correct, highlight: "emerald" }],
              operators: ["∪", "="],
              labels: ["Kol 1", "Kol 2", "Hasil"],
            },
          ],
        },
      };
    },
  },
];
