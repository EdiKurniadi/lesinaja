import type {
  CardinalDir,
  FiguralTemplateDef,
  FiguralTileSpec,
  FiguralTone,
} from "./figural-types";
import { buildOptions, mod, pick, pickDistinct, randInt, shuffle } from "./figural-utils";

const OUTER_SHAPES: ("C" | "S" | "T" | "D" | "P" | "H")[] = ["C", "S", "T", "D", "P", "H"];
const CARDINALS: CardinalDir[] = ["T", "R", "B", "L"];

export const SEDANG_TEMPLATES: FiguralTemplateDef[] = [
  // 1. Analogi: Poligon Luar Berubah Sisi + Bangun Dalam Berputar & Balik Warna
  {
    id: "sedang-ana-frame-rot",
    category: "analogi",
    level: "sedang",
    generate() {
      const sideDelta = pick([1, 2]);
      const pOuter = pick([3, 4]);
      const rOuter = pOuter === 3 ? pick([4, 5]) : pick([5, 6]);
      const innerShape = pick(["arrow", "flag", "L"] as const);
      const rInnerShape = pick(["arrow", "flag", "L"] as const);
      const rotStep = pick([90, -90, 180]);
      const pRot = pick([0, 90, 180, 270]);
      const rRot = pick([0, 90, 180, 270]);
      const tP = pick(["white", "black"] as const);
      const tQ: FiguralTone = tP === "white" ? "black" : "white";

      // Represented via nested-swap or basic-shape + poly-elements? Let's use basic-shape with corner dot OR poly-elements + basic-shape.
      // Actually nested-swap has outer + inner shapes cleanly; let's use poly-elements for outer sides + elemShape/rot OR basic-shape with scale & corner!
      // Wait: basic-shape supports shape & rot & tone & scale, while poly-elements supports sides + elemShape. Let's pair outer polygon sides changing with dotDir/rot!
      // Even cleaner: poly-elements has outer sides (`sides`) AND `dotDir` rotating around `T->R->B->L` AND `innerTone` changing!
      const pDotIdx = randInt(0, 3);
      const rDotIdx = randInt(0, 3);
      const dirSteps = pick([1, -1]);
      const innerSides1 = pick([3, 4, 5]);
      const innerSides2 = pick([3, 4, 5]);

      const p: FiguralTileSpec = {
        kind: "poly-elements",
        sides: pOuter,
        innerSides: innerSides1,
        innerTone: tP,
        dotDir: CARDINALS[pDotIdx],
      };
      const q: FiguralTileSpec = {
        kind: "poly-elements",
        sides: pOuter + sideDelta,
        innerSides: innerSides1,
        innerTone: tQ,
        dotDir: CARDINALS[mod(pDotIdx + dirSteps, 4)],
      };
      const r: FiguralTileSpec = {
        kind: "poly-elements",
        sides: rOuter,
        innerSides: innerSides2,
        innerTone: tP,
        dotDir: CARDINALS[rDotIdx],
      };
      const ansSides = rOuter + sideDelta;
      const ansDot = CARDINALS[mod(rDotIdx + dirSteps, 4)];
      const correct: FiguralTileSpec = {
        kind: "poly-elements",
        sides: ansSides,
        innerSides: innerSides2,
        innerTone: tQ,
        dotDir: ansDot,
      };
      void innerShape;
      void rInnerShape;
      void rotStep;
      void pRot;
      void rRot;

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "poly-elements", sides: ansSides, innerSides: innerSides2, innerTone: tP, dotDir: ansDot },
          { kind: "poly-elements", sides: ansSides, innerSides: innerSides2, innerTone: tQ, dotDir: CARDINALS[mod(rDotIdx - dirSteps, 4)] },
          { kind: "poly-elements", sides: ansSides + 1, innerSides: innerSides2, innerTone: tQ, dotDir: ansDot },
          { kind: "poly-elements", sides: rOuter, innerSides: innerSides2, innerTone: tQ, dotDir: ansDot },
        ],
        () => ({
          kind: "poly-elements",
          sides: randInt(3, 8),
          innerSides: innerSides2,
          innerTone: pick(["white", "black"] as const),
          dotDir: pick(CARDINALS),
        })
      );

      const dirTxt = dirSteps > 0 ? "90° CW" : "90° CCW";
      return {
        templateId: "sedang-ana-frame-rot",
        category: "analogi",
        level: "sedang",
        title: "Pertumbuhan Bingkai & Putar Titik",
        prompt: "Perhatikan tiga perubahan simultan dari P ke Q (sisi bingkai luar, warna inti, dan arah titik). Terapkan pada R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Amati perubahan jumlah sisi luar, pembalikan warna bangun dalam, dan pergeseran arah titik putihnya.",
        explanation: `Dari P → Q: sisi bingkai luar bertambah +${sideDelta}, warna bangun dalam berbalik, dan titik putih bergeser ${dirTxt}. Pada R, segi-${rOuter} menjadi segi-${ansSides} dengan titik di arah ${ansDot} (Kunci: ${answer}).`,
        animation: {
          title: "3 Perubahan Simultan (Sisi, Warna, Titik)",
          frames: [
            { caption: `Langkah 1: Kondisi awal R (segi-${rOuter}, titik ${CARDINALS[rDotIdx]})`, tiles: [r], labels: ["R"] },
            { caption: `Langkah 2: Bingkai luar bertambah menjadi segi-${ansSides}`, tiles: [{ ...r, sides: ansSides, highlight: "blue" }], labels: [`Segi-${ansSides}`] },
            { caption: `Langkah 3: Balik warna inti & putar titik ${dirTxt} ke ${ansDot} (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 2. Analogi: Cermin Bidang + Perubahan Titik
  {
    id: "sedang-ana-mirror-dots",
    category: "analogi",
    level: "sedang",
    generate() {
      const [sh1, sh2] = pickDistinct(["L", "F", "flag", "stair"] as const, 2);
      const axis = pick(["H", "V"] as const);
      const dotDelta = pick([1, 2]);
      const pDots = randInt(1, 2);
      const rDots = randInt(1, 2);
      const sx1 = pick([1, -1] as const);
      const sy1 = pick([1, -1] as const);
      const sx2 = pick([1, -1] as const);
      const sy2 = pick([1, -1] as const);

      const flip = (sx: 1 | -1, sy: 1 | -1): [1 | -1, 1 | -1] =>
        axis === "H" ? [(-sx) as 1 | -1, sy] : [sx, (-sy) as 1 | -1];

      const [qsx, qsy] = flip(sx1, sy1);
      const [asx, asy] = flip(sx2, sy2);
      const ansDots = rDots + dotDelta;

      const p: FiguralTileSpec = { kind: "mirror-shape", shape: sh1, sx: sx1, sy: sy1, dots: pDots, tone: "black" };
      const q: FiguralTileSpec = { kind: "mirror-shape", shape: sh1, sx: qsx, sy: qsy, dots: pDots + dotDelta, tone: "black" };
      const r: FiguralTileSpec = { kind: "mirror-shape", shape: sh2, sx: sx2, sy: sy2, dots: rDots, tone: "black" };
      const correct: FiguralTileSpec = { kind: "mirror-shape", shape: sh2, sx: asx, sy: asy, dots: ansDots, tone: "black" };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "mirror-shape", shape: sh2, sx: asx, sy: asy, dots: rDots, tone: "black" },
          { kind: "mirror-shape", shape: sh2, sx: (-asx) as 1 | -1, sy: (-asy) as 1 | -1, dots: ansDots, tone: "black" },
          { kind: "mirror-shape", shape: sh2, sx: sx2, sy: sy2, dots: ansDots, tone: "black" },
          { kind: "mirror-shape", shape: sh2, sx: asx, sy: asy, dots: ansDots + 1, tone: "black" },
        ],
        () => ({ kind: "mirror-shape", shape: sh2, sx: pick([1, -1]), sy: pick([1, -1]), dots: randInt(1, 4), tone: "black" })
      );

      const axisName = axis === "H" ? "horizontal (kiri ↔ kanan)" : "vertikal (atas ↔ bawah)";
      return {
        templateId: "sedang-ana-mirror-dots",
        category: "analogi",
        level: "sedang",
        title: "Refleksi Ganda & Penambahan Titik",
        prompt: "Perhatikan refleksi bentuk dan perubahan jumlah titik penanda dari P ke Q. Tentukan hasil untuk R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Amati sumbu pencerminan bangun sekaligus pertambahan jumlah titik di sisi kotak.",
        explanation: `P → Q mencerminkan bangun secara ${axisName} serta menambah +${dotDelta} titik. Pada R (${rDots} titik), hasilnya dicerminkan sama dengan ${ansDots} titik (Kunci: ${answer}).`,
        animation: {
          title: `Refleksi + Tambah ${dotDelta} Titik`,
          frames: [
            { caption: `Langkah 1: R dengan ${rDots} titik`, tiles: [r], labels: ["R"] },
            { caption: `Langkah 2: Cerminkan bangun secara ${axisName}`, tiles: [{ kind: "mirror-shape", shape: sh2, sx: asx, sy: asy, dots: rDots, tone: "black", highlight: "blue" }], labels: ["Cerminkan"] },
            { caption: `Langkah 3: Tambah +${dotDelta} titik menjadi ${ansDots} titik (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 3. Analogi: Tukar Luar-Dalam + Inversi Warna + Titik Sudut
  {
    id: "sedang-ana-swap-corners",
    category: "analogi",
    level: "sedang",
    generate() {
      const [o1, i1, o2, i2] = pickDistinct(OUTER_SHAPES, 4);
      const pDots = randInt(1, 2);
      const rDots = randInt(1, 2);
      const addD = pick([1, 2]);
      const p: FiguralTileSpec = { kind: "nested-swap", outer: o1, inner: i1, outerTone: "white", innerTone: "black", cornerDots: pDots };
      const q: FiguralTileSpec = { kind: "nested-swap", outer: i1, inner: o1, outerTone: "white", innerTone: "black", cornerDots: pDots + addD };
      const r: FiguralTileSpec = { kind: "nested-swap", outer: o2, inner: i2, outerTone: "black", innerTone: "white", cornerDots: rDots };
      const ansDots = rDots + addD;
      const correct: FiguralTileSpec = { kind: "nested-swap", outer: i2, inner: o2, outerTone: "black", innerTone: "white", cornerDots: ansDots };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "nested-swap", outer: i2, inner: o2, outerTone: "white", innerTone: "black", cornerDots: ansDots },
          { kind: "nested-swap", outer: i2, inner: o2, outerTone: "black", innerTone: "white", cornerDots: rDots },
          { kind: "nested-swap", outer: o2, inner: i2, outerTone: "black", innerTone: "white", cornerDots: ansDots },
          { kind: "nested-swap", outer: i2, inner: o2, outerTone: "black", innerTone: "white", cornerDots: Math.min(4, ansDots + 1) },
        ],
        () => ({ kind: "nested-swap", outer: pick(OUTER_SHAPES), inner: pick(OUTER_SHAPES), outerTone: pick(["white", "black"] as const), innerTone: pick(["white", "black"] as const), cornerDots: randInt(1, 4) })
      );

      return {
        templateId: "sedang-ana-swap-corners",
        category: "analogi",
        level: "sedang",
        title: "Tukar Struktur, Warna Lapis, & Titik Sudut",
        prompt: "Amati bagaimana lapisan bangun dan titik sudut berubah dari P ke Q, lalu terapkan pada R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Perhatikan: bentuk luar ↔ dalam bertukar, tetapi warna posisi luar & dalam tetap, sedangkan titik sudut bertambah.",
        explanation: `Dari P → Q bangun luar dan dalam bertukar tempat dengan warna lapis tetap (luar tetap hitam, dalam tetap putih untuk R) dan titik sudut bertambah +${addD} (${rDots} → ${ansDots}) (Kunci: ${answer}).`,
        animation: {
          title: "Tukar Lapisan + Tambah Titik Sudut",
          frames: [
            { caption: `Langkah 1: R awal (${rDots} titik sudut)`, tiles: [r], labels: ["R"] },
            { caption: "Langkah 2: Tukar bentuk luar ↔ dalam dengan mempertahankan warna lapis", tiles: [{ kind: "nested-swap", outer: i2, inner: o2, outerTone: "black", innerTone: "white", cornerDots: rDots, highlight: "blue" }], labels: ["Tukar Bentuk"] },
            { caption: `Langkah 3: Tambah +${addD} titik sudut → ${ansDots} titik (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 4. Analogi: Belah, Pisah, & Balik Arah
  {
    id: "sedang-ana-split-flip",
    category: "analogi",
    level: "sedang",
    generate() {
      const [s1, s2] = pickDistinct(["circle", "diamond", "square", "tri"] as const, 2);
      const qMode = pick(["flipH", "flipV"] as const);
      const pTone = pick(["black", "white"] as const);
      const invertColor = pick([true, false]);
      const qTone: FiguralTone = invertColor ? (pTone === "black" ? "white" : "black") : pTone;
      const rTone = pick(["black", "white"] as const);
      const ansTone: FiguralTone = invertColor ? (rTone === "black" ? "white" : "black") : rTone;

      const p: FiguralTileSpec = { kind: "split-flip", shape: s1, mode: "joined", tone: pTone };
      const q: FiguralTileSpec = { kind: "split-flip", shape: s1, mode: qMode, tone: qTone };
      const r: FiguralTileSpec = { kind: "split-flip", shape: s2, mode: "joined", tone: rTone };
      const correct: FiguralTileSpec = { kind: "split-flip", shape: s2, mode: qMode, tone: ansTone };

      const altMode = qMode === "flipH" ? "flipV" : "flipH";
      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "split-flip", shape: s2, mode: "sep", tone: ansTone },
          { kind: "split-flip", shape: s2, mode: altMode, tone: ansTone },
          { kind: "split-flip", shape: s2, mode: qMode, tone: ansTone === "black" ? "white" : "black" },
          { kind: "split-flip", shape: s2, mode: "joined", tone: ansTone },
        ],
        () => ({ kind: "split-flip", shape: s2, mode: pick(["joined", "sep", "flipH", "flipV"] as const), tone: pick(["black", "white", "gray"] as const) })
      );

      const modeDesc = qMode === "flipH" ? "dibalik menyamping ke luar (> <)" : "dibalik ke atas & bawah";
      return {
        templateId: "sedang-ana-split-flip",
        category: "analogi",
        level: "sedang",
        title: "Belah, Pisah, & Balik Arah",
        prompt: "Perhatikan bagaimana kedua belahan bangun di P bergeser dan berbalik pada Q. Terapkan aturan yang sama pada R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Amati sisi lengkung/lancip tiap belahan: apakah dibalik ke samping luar atau atas-bawah, dan apakah warnanya ikut berubah?",
        explanation: `Dari P → Q kedua belahan dipisah dan ${modeDesc}${invertColor ? " disertai pembalikan warna" : ""}. Hasilnya pada R adalah kunci ${answer}.`,
        animation: {
          title: "Proses Belah → Pisah → Balik",
          frames: [
            { caption: "Langkah 1: Bentuk terbelah berhadapan (R)", tiles: [r], labels: ["R (Awal)"] },
            { caption: "Langkah 2: Pisahkan kedua belahan", tiles: [{ kind: "split-flip", shape: s2, mode: "sep", tone: rTone, highlight: "blue" }], labels: ["Pisahkan"] },
            { caption: `Langkah 3: Balik kedua belahan (${modeDesc}) (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 5. Analogi: Poligon Berubah Sisi + Penggandaan Elemen Internal
  {
    id: "sedang-ana-poly-shift-shape",
    category: "analogi",
    level: "sedang",
    generate() {
      const sideAdd = pick([1, 2]);
      const pSides = pick([3, 4]);
      const rSides = pSides === 3 ? 4 : 5;
      const eShape1 = pick(["C", "S", "T"] as const);
      const eShape2 = pick(["C", "S", "T"] as const);
      const n1 = randInt(1, 2);
      const n2 = randInt(2, 3);
      const mul = pick([2, 3]);

      const p: FiguralTileSpec = { kind: "poly-elements", sides: pSides, elemShape: eShape1, elemCount: n1, elemTone: "black" };
      const q: FiguralTileSpec = { kind: "poly-elements", sides: pSides + sideAdd, elemShape: eShape1, elemCount: n1 * mul, elemTone: "white" };
      const r: FiguralTileSpec = { kind: "poly-elements", sides: rSides, elemShape: eShape2, elemCount: n2, elemTone: "black" };
      const ansSides = rSides + sideAdd;
      const ansCount = n2 * mul;
      const correct: FiguralTileSpec = { kind: "poly-elements", sides: ansSides, elemShape: eShape2, elemCount: ansCount, elemTone: "white" };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "poly-elements", sides: ansSides, elemShape: eShape2, elemCount: ansCount, elemTone: "black" },
          { kind: "poly-elements", sides: ansSides, elemShape: eShape2, elemCount: Math.max(1, ansCount - 1), elemTone: "white" },
          { kind: "poly-elements", sides: ansSides + 1, elemShape: eShape2, elemCount: ansCount, elemTone: "white" },
          { kind: "poly-elements", sides: rSides, elemShape: eShape2, elemCount: ansCount, elemTone: "white" },
        ],
        () => ({ kind: "poly-elements", sides: randInt(4, 8), elemShape: eShape2, elemCount: randInt(2, 8), elemTone: pick(["white", "black"] as const) })
      );

      return {
        templateId: "sedang-ana-poly-shift-shape",
        category: "analogi",
        level: "sedang",
        title: "Pertumbuhan Sisi & Kelipatan Isi",
        prompt: "Tentukan pasangan yang tepat untuk Gambar R berdasarkan hubungan perubahan sisi dan jumlah isi dari P ke Q.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Periksa pertambahan sisi bingkai luar dan faktor pengali jumlah bentuk kecil di dalamnya (serta perubahan warna isi).",
        explanation: `Dari P → Q: sisi bingkai bertambah +${sideAdd}, jumlah isi dikali ${mul}, dan warna isi berbalik Hitam → Putih. Pada R: segi-${rSides} (${n2} isi) → segi-${ansSides} dengan ${ansCount} isi Putih (Kunci: ${answer}).`,
        animation: {
          title: `Sisi +${sideAdd} & Isi ×${mul}`,
          frames: [
            { caption: `Langkah 1: R awal (segi-${rSides}, ${n2} isi hitam)`, tiles: [r], labels: ["R"] },
            { caption: `Langkah 2: Tambah sisi ke segi-${ansSides} & lipatgandakan isi (×${mul})`, tiles: [{ kind: "poly-elements", sides: ansSides, elemShape: eShape2, elemCount: ansCount, elemTone: "black", highlight: "blue" }], labels: [`${ansCount} Isi`] },
            { caption: `Langkah 3: Ubah warna isi menjadi Putih (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 6. Serial: Dua Jarum Berlawanan Arah & Beda Laju
  {
    id: "sedang-ser-dual-hands",
    category: "serial",
    level: "sedang",
    generate() {
      const bStart = pick([0, 45, 90, 180]);
      const rStart = pick([0, 90, 180, 270]);
      const bStep = pick([45, 90]);
      const rStep = pick([-45, -90, -135]);

      const makeFrame = (i: number, hl?: FiguralTileSpec["highlight"]): FiguralTileSpec => ({
        kind: "dual-hands",
        blackDeg: mod(bStart + i * bStep, 360),
        redDeg: mod(rStart + i * rStep, 360),
        highlight: hl,
      });

      const frames = [0, 1, 2, 3].map((i) => makeFrame(i));
      const ansB = mod(bStart + 4 * bStep, 360);
      const ansR = mod(rStart + 4 * rStep, 360);
      const correct = makeFrame(4);

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "dual-hands", blackDeg: mod(ansB + 45, 360), redDeg: ansR },
          { kind: "dual-hands", blackDeg: ansB, redDeg: mod(ansR + 45, 360) },
          { kind: "dual-hands", blackDeg: mod(ansB + 90, 360), redDeg: mod(ansR - 45, 360) },
          { kind: "dual-hands", blackDeg: ansR, redDeg: ansB },
        ],
        () => ({ kind: "dual-hands", blackDeg: pick([0, 45, 90, 135, 180, 225, 270, 315]), redDeg: pick([0, 45, 90, 135, 180, 225, 270, 315]) })
      );

      return {
        templateId: "sedang-ser-dual-hands",
        category: "serial",
        level: "sedang",
        title: "Dua Jarum Berlawanan Arah",
        prompt: "Lacak perputaran jarum hitam tebal dan jarum merah tipis pada langkah 1–4. Tentukan posisi pada langkah ke-5.",
        stimulus: { layout: "serial", frames, askLabel: "5" },
        options,
        answer,
        hint: "Ukur kecepatan putar jarum hitam (searah jarum jam) dan jarum merah (berlawanan jarum jam) secara terpisah.",
        explanation: `Jarum hitam berputar +${bStep}° CW (langkah 5 di ${ansB}°), sedangkan jarum merah berputar ${rStep}° CCW (langkah 5 di ${ansR}°). Jawaban tepat: ${answer}.`,
        animation: {
          title: `Hitam +${bStep}° CW | Merah ${rStep}° CCW`,
          frames: [0, 1, 2, 3, 4].map((i) => ({
            caption: `Langkah ${i + 1}: Hitam ${mod(bStart + i * bStep, 360)}°, Merah ${mod(rStart + i * rStep, 360)}°${i === 4 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [makeFrame(i, i === 4 ? "emerald" : "blue")],
            labels: [`Langkah ${i + 1}`],
          })),
        },
      };
    },
  },

  // 7. Serial: Orbit Tepi Kisi 3x3 + Inti Berganti Warna
  {
    id: "sedang-ser-perim-orbit",
    category: "serial",
    level: "sedang",
    generate() {
      const startPos = randInt(0, 7);
      const step = pick([1, 2, -1, -2]);
      const tones: FiguralTone[] = ["white", "gray", "black"];
      const tOffset = randInt(0, 2);

      const makeFrame = (i: number, hl?: FiguralTileSpec["highlight"]): FiguralTileSpec => ({
        kind: "perim-dot",
        pos: mod(startPos + i * step, 8),
        centerTone: tones[mod(tOffset + i, 3)],
        highlight: hl,
      });

      const frames = [0, 1, 2, 3].map((i) => makeFrame(i));
      const ansPos = mod(startPos + 4 * step, 8);
      const ansTone = tones[mod(tOffset + 4, 3)];
      const correct = makeFrame(4);

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "perim-dot", pos: mod(ansPos + 1, 8), centerTone: ansTone },
          { kind: "perim-dot", pos: mod(ansPos - 1, 8), centerTone: ansTone },
          { kind: "perim-dot", pos: ansPos, centerTone: tones[mod(tOffset + 5, 3)] },
          { kind: "perim-dot", pos: ansPos, centerTone: tones[mod(tOffset + 3, 3)] },
        ],
        () => ({ kind: "perim-dot", pos: randInt(0, 7), centerTone: pick(tones) })
      );

      const dirTxt = step > 0 ? `+${step} petak CW` : `${step} petak CCW`;
      return {
        templateId: "sedang-ser-perim-orbit",
        category: "serial",
        level: "sedang",
        title: "Orbit Keliling Kisi & Siklus Inti",
        prompt: "Amati gerak titik hitam di sepanjang 8 petak luar kisi 3×3 serta warna lingkaran tengah. Tentukan gambar ke-5.",
        stimulus: { layout: "serial", frames, askLabel: "5" },
        options,
        answer,
        hint: "Hitung loncatan titik hitam di tepi keliling 8 petak, lalu cek siklus 3 warna lingkaran tengah (Putih → Abu-abu → Hitam).",
        explanation: `Titik keliling melompat ${dirTxt} ke indeks ${ansPos}, sementara lingkaran pusat mengikuti siklus 3 warna sehingga berwarna ${ansTone === "black" ? "Hitam" : ansTone === "gray" ? "Abu-abu" : "Putih"} (Kunci: ${answer}).`,
        animation: {
          title: `Orbit Keliling (${dirTxt})`,
          frames: [0, 1, 2, 3, 4].map((i) => ({
            caption: `Langkah ${i + 1}: Posisi tepi ke-${mod(startPos + i * step, 8) + 1}${i === 4 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [makeFrame(i, i === 4 ? "emerald" : "blue")],
            labels: [`Langkah ${i + 1}`],
          })),
        },
      };
    },
  },

  // 8. Serial: Titik Sudut & Panah Tengah Independen
  {
    id: "sedang-ser-corner-arrow",
    category: "serial",
    level: "sedang",
    generate() {
      const cStart = randInt(0, 3);
      const cStep = pick([1, -1]);
      const dStart = pick([0, 45, 90, 180]);
      const dStep = pick([45, 90, 135, -90]);

      const makeFrame = (i: number, hl?: FiguralTileSpec["highlight"]): FiguralTileSpec => ({
        kind: "corner-arrow",
        corner: mod(cStart + i * cStep, 4),
        deg: mod(dStart + i * dStep, 360),
        highlight: hl,
      });

      const frames = [0, 1, 2, 3].map((i) => makeFrame(i));
      const ansC = mod(cStart + 4 * cStep, 4);
      const ansD = mod(dStart + 4 * dStep, 360);
      const correct = makeFrame(4);

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "corner-arrow", corner: mod(ansC + 1, 4), deg: ansD },
          { kind: "corner-arrow", corner: ansC, deg: mod(ansD + 45, 360) },
          { kind: "corner-arrow", corner: ansC, deg: mod(ansD + 180, 360) },
          { kind: "corner-arrow", corner: mod(ansC + 2, 4), deg: mod(ansD + 90, 360) },
        ],
        () => ({ kind: "corner-arrow", corner: randInt(0, 3), deg: pick([0, 45, 90, 135, 180, 225, 270, 315]) })
      );

      return {
        templateId: "sedang-ser-corner-arrow",
        category: "serial",
        level: "sedang",
        title: "Gerak Ganda: Sudut & Panah Tengah",
        prompt: "Perhatikan perpindahan titik sudut dan putaran panah di tengah untuk menentukan gambar ke-5.",
        stimulus: { layout: "serial", frames, askLabel: "5" },
        options,
        answer,
        hint: "Pisahkan aturan titik sudut (±1 sudut) dan rotasi panah tengah.",
        explanation: `Titik sudut bergerak ${cStep > 0 ? "1 langkah CW" : "1 langkah CCW"} sementara panah tengah berputar ${dStep > 0 ? `+${dStep}°` : `${dStep}°`} per langkah menuju sudut ${ansD}° (Kunci: ${answer}).`,
        animation: {
          title: "Titik Sudut + Rotasi Panah",
          frames: [0, 1, 2, 3, 4].map((i) => ({
            caption: `Langkah ${i + 1}: Panah ${mod(dStart + i * dStep, 360)}°${i === 4 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [makeFrame(i, i === 4 ? "emerald" : "blue")],
            labels: [`Langkah ${i + 1}`],
          })),
        },
      };
    },
  },

  // 9. Serial: Takik Luar Berputar + Titik dalam Kotak
  {
    id: "sedang-ser-notch-dots",
    category: "serial",
    level: "sedang",
    generate() {
      const startN = randInt(0, 3);
      const nStep = pick([1, -1]);
      const ascending = pick([true, false]);
      const startD = ascending ? randInt(1, 2) : randInt(5, 6);
      const dStep = ascending ? 1 : -1;

      const makeFrame = (i: number, hl?: FiguralTileSpec["highlight"]): FiguralTileSpec => ({
        kind: "notch-dots",
        notch: CARDINALS[mod(startN + i * nStep, 4)],
        dots: startD + i * dStep,
        highlight: hl,
      });

      const frames = [0, 1, 2, 3].map((i) => makeFrame(i));
      const ansN = CARDINALS[mod(startN + 4 * nStep, 4)];
      const ansD = startD + 4 * dStep;
      const correct = makeFrame(4);

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "notch-dots", notch: CARDINALS[mod(startN + 5 * nStep, 4)], dots: ansD },
          { kind: "notch-dots", notch: ansN, dots: Math.max(1, ansD - 1) },
          { kind: "notch-dots", notch: ansN, dots: Math.min(6, ansD + 1) },
          { kind: "notch-dots", notch: CARDINALS[mod(startN + 3 * nStep, 4)], dots: ansD },
        ],
        () => ({ kind: "notch-dots", notch: pick(CARDINALS), dots: randInt(1, 6) })
      );

      return {
        templateId: "sedang-ser-notch-dots",
        category: "serial",
        level: "sedang",
        title: "Rotasi Takik Tepi & Deret Titik",
        prompt: "Amati arah segitiga takik di tepi luar dan jumlah titik di dalam persegi. Tentukan gambar ke-5.",
        stimulus: { layout: "serial", frames, askLabel: "5" },
        options,
        answer,
        hint: "Takik tepi berpindah sisi tiap langkah sambil jumlah titik berubah konstan.",
        explanation: `Takik berpindah 1 sisi ${nStep > 0 ? "CW" : "CCW"} ke sisi ${ansN} dan jumlah titik berubah ${dStep > 0 ? "+1" : "−1"} menjadi ${ansD} titik (Kunci: ${answer}).`,
        animation: {
          title: "Perpindahan Takik + Hitung Titik",
          frames: [0, 1, 2, 3, 4].map((i) => ({
            caption: `Langkah ${i + 1}: Takik ${CARDINALS[mod(startN + i * nStep, 4)]}, ${startD + i * dStep} titik${i === 4 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [makeFrame(i, i === 4 ? "emerald" : "blue")],
            labels: [`Langkah ${i + 1}`],
          })),
        },
      };
    },
  },

  // 10. Serial: Poligon Bertumbuh + Garis Internal
  {
    id: "sedang-ser-poly-lines",
    category: "serial",
    level: "sedang",
    generate() {
      const startSides = pick([3, 4]);
      const linesAsc = pick([true, false]);
      const startLines = linesAsc ? 1 : 5;
      const lineDelta = linesAsc ? 1 : -1;

      const makeFrame = (i: number, hl?: FiguralTileSpec["highlight"]): FiguralTileSpec => ({
        kind: "poly-elements",
        sides: startSides + i,
        lines: startLines + i * lineDelta,
        highlight: hl,
      });

      const frames = [0, 1, 2, 3].map((i) => makeFrame(i));
      const ansSides = startSides + 4;
      const ansLines = startLines + 4 * lineDelta;
      const correct = makeFrame(4);

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "poly-elements", sides: ansSides + 1, lines: ansLines },
          { kind: "poly-elements", sides: ansSides - 1, lines: ansLines },
          { kind: "poly-elements", sides: ansSides, lines: ansLines + 1 },
          { kind: "poly-elements", sides: ansSides, lines: Math.max(1, ansLines - 1) },
        ],
        () => ({ kind: "poly-elements", sides: randInt(3, 9), lines: randInt(1, 5) })
      );

      return {
        templateId: "sedang-ser-poly-lines",
        category: "serial",
        level: "sedang",
        title: "Poligon Bertumbuh & Baris Garis",
        prompt: "Perhatikan perubahan jumlah sisi poligon dan jumlah garis mendatar di dalamnya. Tentukan gambar ke-5.",
        stimulus: { layout: "serial", frames, askLabel: "5" },
        options,
        answer,
        hint: "Sisi poligon bertambah +1 tiap langkah, sementara jumlah garis mendatarnya juga bergerak konstan.",
        explanation: `Bingkai luar tumbuh +1 sisi menjadi segi-${ansSides}, dan jumlah garis mendatar berubah ${lineDelta > 0 ? "+1" : "−1"} per langkah menjadi ${ansLines} garis (Kunci: ${answer}).`,
        animation: {
          title: "Pertumbuhan Sisi & Garis",
          frames: [0, 1, 2, 3, 4].map((i) => ({
            caption: `Langkah ${i + 1}: Segi-${startSides + i} dengan ${startLines + i * lineDelta} garis${i === 4 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [makeFrame(i, i === 4 ? "emerald" : "blue")],
            labels: [`Langkah ${i + 1}`],
          })),
        },
      };
    },
  },

  // 11. Matriks 3x3: Irisan Kisi 3x3 (Kol 1 ∩ Kol 2)
  {
    id: "sedang-mat-grid-intersect",
    category: "matriks",
    level: "sedang",
    generate() {
      const makeIntersectRow = (): [number[][], number[][], number[][]] => {
        const slots = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]);
        const shared = slots.slice(0, randInt(2, 3));
        const only1 = slots.slice(3, 5);
        const only2 = slots.slice(5, 7);
        const toGrid = (idxs: number[]) => {
          const g = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
          idxs.forEach((s) => { g[Math.floor(s / 3)][s % 3] = 1; });
          return g;
        };
        return [toGrid([...shared, ...only1]), toGrid([...shared, ...only2]), toGrid(shared)];
      };

      const rows = [makeIntersectRow(), makeIntersectRow(), makeIntersectRow()];
      const cells: FiguralTileSpec[] = rows.flatMap((r) => r.map((g) => ({ kind: "grid-3x3" as const, cells: g })));
      const r3 = rows[2];
      const correct = cells[8];

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "grid-3x3", cells: r3[0].map((row, r) => row.map((v, c) => (v || r3[1][r][c] ? 1 : 0))) },
          { kind: "grid-3x3", cells: r3[0].map((row, r) => row.map((v, c) => (v !== r3[1][r][c] ? 1 : 0))) },
          { kind: "grid-3x3", cells: r3[0] },
          { kind: "grid-3x3", cells: r3[1] },
        ],
        () => {
          const g = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
          pickDistinct([0, 1, 2, 3, 4, 5, 6, 7, 8], 3).forEach((s) => { g[Math.floor(s / 3)][s % 3] = 1; });
          return { kind: "grid-3x3", cells: g };
        }
      );

      return {
        templateId: "sedang-mat-grid-intersect",
        category: "matriks",
        level: "sedang",
        title: "Irisan Petak Aktif (Kol 1 ∩ Kol 2)",
        prompt: "Perhatikan petak mana yang tetap berwarna hitam di Kolom 3 berdasarkan Kolom 1 dan Kolom 2.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Petak pada Kolom 3 hanya hitam jika posisi tersebut sama-sama hitam di Kolom 1 DAN Kolom 2 (irisan).",
        explanation: `Aturan tiap baris adalah irisan (AND): hanya petak yang aktif bersamaan di Kolom 1 dan Kolom 2 yang dipertahankan di Kolom 3 (Kunci: ${answer}).`,
        animation: {
          title: "Irisan Petak (AND / ∩)",
          frames: [
            {
              caption: "Langkah 1: Bandingkan petak Kolom 1 (biru) dan Kolom 2 (merah)",
              tiles: [
                { kind: "grid-3x3", cells: r3[0].map((row) => row.map((v) => (v ? 2 : 0))) },
                { kind: "grid-3x3", cells: r3[1].map((row) => row.map((v) => (v ? 4 : 0))) },
                { kind: "grid-3x3", cells: [[0, 0, 0], [0, 0, 0], [0, 0, 0]] },
              ],
              operators: ["∩", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
            {
              caption: `Langkah 2: Sorot hijau petak yang sama-sama aktif → hanya petak irisan jadi hitam (Kunci: ${answer})`,
              tiles: [
                { kind: "grid-3x3", cells: r3[0].map((row, r) => row.map((v, c) => (r3[2][r][c] ? 3 : v ? 2 : 0))) },
                { kind: "grid-3x3", cells: r3[1].map((row, r) => row.map((v, c) => (r3[2][r][c] ? 3 : v ? 4 : 0))) },
                { ...correct, highlight: "emerald" },
              ],
              operators: ["∩", "="],
              labels: ["Kol 1", "Kol 2", "Hasil"],
            },
          ],
        },
      };
    },
  },

  // 12. Matriks 3x3: Beda Simetris / XOR Kisi 3x3
  {
    id: "sedang-mat-grid-xor",
    category: "matriks",
    level: "sedang",
    generate() {
      const makeXorRow = (): [number[][], number[][], number[][]] => {
        const randG = () => {
          const g = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
          pickDistinct([0, 1, 2, 3, 4, 5, 6, 7, 8], randInt(3, 4)).forEach((s) => { g[Math.floor(s / 3)][s % 3] = 1; });
          return g;
        };
        const g1 = randG();
        const g2 = randG();
        const g3 = g1.map((row, r) => row.map((v, c) => (v !== g2[r][c] ? 1 : 0)));
        return [g1, g2, g3];
      };

      const rows = [makeXorRow(), makeXorRow(), makeXorRow()];
      const cells: FiguralTileSpec[] = rows.flatMap((r) => r.map((g) => ({ kind: "grid-3x3" as const, cells: g })));
      const r3 = rows[2];
      const correct = cells[8];

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "grid-3x3", cells: r3[0].map((row, r) => row.map((v, c) => (v || r3[1][r][c] ? 1 : 0))) },
          { kind: "grid-3x3", cells: r3[0].map((row, r) => row.map((v, c) => (v && r3[1][r][c] ? 1 : 0))) },
          { kind: "grid-3x3", cells: r3[2].map((row, r) => row.map((v, c) => (r === 1 && c === 1 ? (v ? 0 : 1) : v))) },
          { kind: "grid-3x3", cells: r3[0] },
        ],
        () => {
          const g = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
          pickDistinct([0, 1, 2, 3, 4, 5, 6, 7, 8], 4).forEach((s) => { g[Math.floor(s / 3)][s % 3] = 1; });
          return { kind: "grid-3x3", cells: g };
        }
      );

      return {
        templateId: "sedang-mat-grid-xor",
        category: "matriks",
        level: "sedang",
        title: "Beda Simetris / XOR Kisi 3×3",
        prompt: "Perhatikan bagaimana petak yang berimpit di Kolom 1 dan Kolom 2 berinteraksi pada Kolom 3.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Petak yang hitam di KEDUA kolom akan saling menghapus menjadi putih; yang hanya hitam di satu kolom tetap hitam.",
        explanation: `Operasi tiap baris adalah XOR (beda simetris): petak kembar terhapus (jadi putih), sedangkan petak unik di Kolom 1 atau Kolom 2 tetap hitam (Kunci: ${answer}).`,
        animation: {
          title: "Penghapusan Berimpit (XOR / ⊕)",
          frames: [
            {
              caption: "Langkah 1: Bandingkan petak aktif Kolom 1 dan Kolom 2",
              tiles: [cells[6], cells[7], { kind: "grid-3x3", cells: [[0, 0, 0], [0, 0, 0], [0, 0, 0]] }],
              operators: ["⊕", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
            {
              caption: "Langkah 2: Petak berimpit (merah) saling menghapus; petak unik (hijau) bertahan",
              tiles: [
                { kind: "grid-3x3", cells: r3[0].map((row, r) => row.map((v, c) => (v && r3[1][r][c] ? 4 : v ? 3 : 0))) },
                { kind: "grid-3x3", cells: r3[1].map((row, r) => row.map((v, c) => (v && r3[0][r][c] ? 4 : v ? 3 : 0))) },
                { kind: "grid-3x3", cells: r3[2].map((row) => row.map((v) => (v ? 3 : 0))) },
              ],
              operators: ["⊕", "="],
              labels: ["Kol 1", "Kol 2", "Hasil"],
            },
            {
              caption: `Langkah 3: Hasil final XOR pada Kolom 3 (Kunci: ${answer})`,
              tiles: [cells[6], cells[7], { ...correct, highlight: "emerald" }],
              operators: ["⊕", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
          ],
        },
      };
    },
  },

  // 13. Matriks 3x3: Latin Square Bangun Luar, Dalam, & Papan Catur
  {
    id: "sedang-mat-nested-latin",
    category: "matriks",
    level: "sedang",
    generate() {
      const outer3 = pickDistinct(OUTER_SHAPES, 3);
      const inner3 = pickDistinct(OUTER_SHAPES, 3);
      const oShift = pick([1, 2]);
      const iShift = pick([1, 2]);
      const parityStart = pick([0, 1]);

      const cells: FiguralTileSpec[] = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const outer = outer3[mod(c + r * oShift, 3)];
          const inner = inner3[mod(c + r * iShift + 1, 3)];
          const outerBlack = (r + c + parityStart) % 2 === 1;
          cells.push({
            kind: "nested-swap",
            outer,
            inner,
            outerTone: outerBlack ? "black" : "white",
            innerTone: outerBlack ? "white" : "black",
          });
        }
      }

      const targetOuter = outer3[mod(2 + 2 * oShift, 3)];
      const targetInner = inner3[mod(2 + 2 * iShift + 1, 3)];
      const targetOB = (2 + 2 + parityStart) % 2 === 1;
      const correct = cells[8];

      const altO = outer3.filter((s) => s !== targetOuter);
      const altI = inner3.filter((s) => s !== targetInner);
      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "nested-swap", outer: targetOuter, inner: targetInner, outerTone: targetOB ? "white" : "black", innerTone: targetOB ? "black" : "white" },
          { kind: "nested-swap", outer: altO[0], inner: targetInner, outerTone: targetOB ? "black" : "white", innerTone: targetOB ? "white" : "black" },
          { kind: "nested-swap", outer: targetOuter, inner: altI[0], outerTone: targetOB ? "black" : "white", innerTone: targetOB ? "white" : "black" },
          { kind: "nested-swap", outer: targetInner, inner: targetOuter, outerTone: targetOB ? "black" : "white", innerTone: targetOB ? "white" : "black" },
        ],
        () => ({
          kind: "nested-swap",
          outer: pick(outer3),
          inner: pick(inner3),
          outerTone: pick(["white", "black"] as const),
          innerTone: pick(["white", "black"] as const),
        })
      );

      return {
        templateId: "sedang-mat-nested-latin",
        category: "matriks",
        level: "sedang",
        title: "Latin Square Ganda & Warna Catur",
        prompt: "Perhatikan distribusi bangun luar, bangun dalam, dan pola warna di tiap baris dan kolom. Lengkapi sel ke-9.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Setiap baris & kolom memuat 3 bangun luar berbeda dan 3 bangun dalam berbeda, sementara kombinasi warnanya selang-seling.",
        explanation: `Di Baris 3, bentuk luar dan dalam yang belum muncul dipasangkan bersama pola warna selang-seling (luar ${targetOB ? "Hitam" : "Putih"}, dalam ${targetOB ? "Putih" : "Hitam"}) → kunci ${answer}.`,
        animation: {
          title: "Eliminasi Latin Square + Warna Catur",
          frames: [
            { caption: "Langkah 1: Cek Baris 3 (Kolom 1 & Kolom 2)", tiles: [cells[6], cells[7]], labels: ["Kol 1", "Kol 2"] },
            {
              caption: `Langkah 2: Lengkapi bentuk tersisa & warna selang-seling (Kunci: ${answer})`,
              tiles: [cells[6], cells[7], { ...correct, highlight: "emerald" }],
              operators: ["→", "→"],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
          ],
        },
      };
    },
  },

  // 14. Matriks 3x3: Rotasi Asimetris + Akumulasi Titik
  {
    id: "sedang-mat-l-rot-dots",
    category: "matriks",
    level: "sedang",
    generate() {
      const sh = pick(["L", "F", "flag"] as const);
      const rStep = pick([90, -90]);
      const baseRots = [pick([0, 90, 180, 270]), pick([0, 90, 180, 270]), pick([0, 90, 180, 270])];
      const dotBase = randInt(0, 1);

      const cells: FiguralTileSpec[] = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          cells.push({
            kind: "mirror-shape",
            shape: sh,
            sx: 1,
            sy: 1,
            rot: mod(baseRots[r] + c * rStep, 360),
            dots: dotBase + r + c,
            tone: "black",
          });
        }
      }

      const ansRot = mod(baseRots[2] + 2 * rStep, 360);
      const ansDots = dotBase + 4;
      const correct = cells[8];

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "mirror-shape", shape: sh, sx: 1, sy: 1, rot: mod(ansRot + 90, 360), dots: ansDots, tone: "black" },
          { kind: "mirror-shape", shape: sh, sx: 1, sy: 1, rot: mod(ansRot + 180, 360), dots: ansDots, tone: "black" },
          { kind: "mirror-shape", shape: sh, sx: 1, sy: 1, rot: ansRot, dots: Math.max(0, ansDots - 1), tone: "black" },
          { kind: "mirror-shape", shape: sh, sx: -1, sy: 1, rot: ansRot, dots: ansDots, tone: "black" },
        ],
        () => ({ kind: "mirror-shape", shape: sh, sx: 1, sy: 1, rot: pick([0, 90, 180, 270]), dots: randInt(0, 5), tone: "black" })
      );

      return {
        templateId: "sedang-mat-l-rot-dots",
        category: "matriks",
        level: "sedang",
        title: "Rotasi Bentuk & Deret Titik Matriks",
        prompt: "Amati rotasi bangun dan jumlah titik pada tiap sel ke kanan dan ke bawah. Lengkapi kotak ke-9.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Bangun berputar ±90° per kolom ke kanan sementara jumlah titik bertambah +1 ke kanan dan +1 ke bawah.",
        explanation: `Pada Baris 3, bangun berputar ${rStep > 0 ? "+90° CW" : "−90° CCW"} ke kanan dan titik bertambah +1 (${dotBase + 2} → ${dotBase + 3} → ${ansDots} titik) (Kunci: ${answer}).`,
        animation: {
          title: "Rotasi + Tambah 1 Titik per Kolom",
          frames: [
            { caption: `Kolom 1 (${dotBase + 2} titik)`, tiles: [cells[6]], labels: ["Kol 1"] },
            { caption: `Kolom 2: Putar ${rStep > 0 ? "+90°" : "−90°"} (${dotBase + 3} titik)`, tiles: [cells[7]], labels: ["Kol 2"] },
            { caption: `Kolom 3: Putar lagi (${ansDots} titik) (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Kol 3"] },
          ],
        },
      };
    },
  },

  // 15. Matriks 3x3: Penjumlahan Posisi Juring (Disjoint Pie Union)
  {
    id: "sedang-mat-pie-rot-sum",
    category: "matriks",
    level: "sedang",
    generate() {
      const denom = pick([6, 8]);
      const makeRow = (): [number[], number[], number[]] => {
        const idxPool = shuffle(Array.from({ length: denom }, (_, k) => k));
        const aCount = randInt(1, 2);
        const bCount = randInt(1, Math.min(3, denom - aCount - 1));
        const s1 = idxPool.slice(0, aCount);
        const s2 = idxPool.slice(aCount, aCount + bCount);
        return [s1, s2, [...s1, ...s2]];
      };

      const rows = [makeRow(), makeRow(), makeRow()];
      const cells: FiguralTileSpec[] = rows.flatMap((row) =>
        row.map((shaded) => ({ kind: "pie" as const, denom, shaded }))
      );
      const r3 = rows[2];
      const correct = cells[8];

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "pie", denom, shaded: r3[0] },
          { kind: "pie", denom, shaded: r3[1] },
          { kind: "pie", denom, shaded: Array.from({ length: denom }, (_, k) => k).filter((k) => !r3[2].includes(k)) },
          { kind: "pie", denom, shaded: r3[2].slice(0, -1) },
          { kind: "pie", denom, shaded: r3[2].map((x) => mod(x + 1, denom)) },
        ],
        () => ({ kind: "pie", denom, shaded: pickDistinct(Array.from({ length: denom }, (_, k) => k), randInt(2, denom - 1)) })
      );

      return {
        templateId: "sedang-mat-pie-rot-sum",
        category: "matriks",
        level: "sedang",
        title: "Gabungan Posisi Juring Lingkaran",
        prompt: "Amati bagaimana juring arsir di Kolom 1 dan Kolom 2 digabungkan menjadi Kolom 3 di setiap baris.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Setiap juring pada posisi aslinya di Kolom 1 dan Kolom 2 langsung digabung (tanpa diubah posisinya) ke Kolom 3.",
        explanation: `Pada Baris 3, posisi juring dari Kolom 1 (${r3[0].length}/${denom}) dan Kolom 2 (${r3[1].length}/${denom}) digabungkan langsung pada lingkaran Kolom 3 menjadi ${r3[2].length}/${denom} di posisi tepat yang sama (Kunci: ${answer}).`,
        animation: {
          title: "Gabungan Posisi Juring (Kol 1 ∪ Kol 2)",
          frames: [
            {
              caption: "Langkah 1: Tandai juring Kolom 1 (biru) dan Kolom 2 (hijau)",
              tiles: [
                { kind: "pie", denom, shaded: [], shadedBlue: r3[0] },
                { kind: "pie", denom, shaded: [], shadedEmerald: r3[1] },
                { kind: "pie", denom, shaded: [] },
              ],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
            {
              caption: "Langkah 2: Pindahkan kedua kelompok juring ke Kolom 3",
              tiles: [
                { kind: "pie", denom, shaded: [], shadedBlue: r3[0] },
                { kind: "pie", denom, shaded: [], shadedEmerald: r3[1] },
                { kind: "pie", denom, shaded: [], shadedBlue: r3[0], shadedEmerald: r3[1] },
              ],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Gabung"],
            },
            {
              caption: `Langkah 3: Hasil final di Kolom 3 (Kunci: ${answer})`,
              tiles: [cells[6], cells[7], { ...correct, highlight: "emerald" }],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Hasil"],
            },
          ],
        },
      };
    },
  },
];
