import type {
  CardinalDir,
  CornerDir,
  FiguralTemplateDef,
  FiguralTileSpec,
} from "./figural-types";
import { buildOptions, mod, pick, pickDistinct, randInt, shuffle } from "./figural-utils";

const ALL_K5_EDGES: [number, number][] = [];
for (let i = 0; i < 5; i++) {
  for (let j = i + 1; j < 5; j++) ALL_K5_EDGES.push([i, j]);
}

function edgeKey([a, b]: [number, number]): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

export const HOTS_TEMPLATES: FiguralTemplateDef[] = [
  // 1. Analogi HOTS: Operasi XNOR Kisi 3x3 (g1 + g2 = g3)
  {
    id: "hots-ana-grid-xnor",
    category: "analogi",
    level: "hots",
    generate() {
      const randG = () =>
        [0, 1, 2].map(() => [0, 1, 2].map(() => (Math.random() < 0.5 ? 1 : 0)));
      const xnor = (a: number[][], b: number[][]) =>
        a.map((row, r) => row.map((v, c) => (v === b[r][c] ? 1 : 0)));

      const g1 = randG();
      const g2 = randG();
      const g3 = xnor(g1, g2);
      const h1 = randG();
      const h2 = randG();
      const h3 = xnor(h1, h2);

      const correct: FiguralTileSpec = { kind: "grid-3x3", cells: h3 };
      const flipAt = (g: number[][], r: number, c: number) =>
        g.map((row, rr) => row.map((v, cc) => (rr === r && cc === c ? (v ? 0 : 1) : v)));

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "grid-3x3", cells: h3.map((row) => row.map((v) => (v ? 0 : 1))) }, // XOR instead of XNOR
          { kind: "grid-3x3", cells: flipAt(h3, 0, 1) },
          { kind: "grid-3x3", cells: flipAt(h3, 1, 1) },
          { kind: "grid-3x3", cells: h1.map((row, r) => row.map((v, c) => (v && h2[r][c] ? 1 : 0))) },
          { kind: "grid-3x3", cells: flipAt(h3, 2, 0) },
        ],
        () => ({ kind: "grid-3x3", cells: randG() })
      );

      const sameHighlight = h1.map((row, r) =>
        row.map((v, c) => (v === h2[r][c] ? ("emerald" as const) : ("rose" as const)))
      );

      return {
        templateId: "hots-ana-grid-xnor",
        category: "analogi",
        level: "hots",
        title: "Operasi XNOR Kisi 3×3",
        prompt: "Perhatikan operasi penjumlahan pada baris pertama (g1 + g2 = g3). Terapkan aturan warna yang sama untuk h1 + h2.",
        stimulus: {
          layout: "analogy-stack",
          op: "+",
          g1: { kind: "grid-3x3", cells: g1 },
          g2: { kind: "grid-3x3", cells: g2 },
          g3: { kind: "grid-3x3", cells: g3 },
          h1: { kind: "grid-3x3", cells: h1 },
          h2: { kind: "grid-3x3", cells: h2 },
        },
        options,
        answer,
        hint: "Bandingkan petak di posisi sama pada g1 dan g2: jika warna SAMA (hitam+hitam atau putih+putih) hasilnya Hitam; jika BEDA warna hasilnya Putih.",
        explanation: `Operasi '+' adalah kesamaan warna (XNOR): petak seposisi berwarna sama menghasilkan Hitam, sedangkan warna berbeda menghasilkan Putih. Pada h1 + h2 hasilnya tepat pilihan ${answer}.`,
        animation: {
          title: "Kesamaan Warna (XNOR) per Petak",
          frames: [
            {
              caption: "Langkah 1: Bandingkan tiap posisi petak h1 dan h2",
              tiles: [{ kind: "grid-3x3", cells: h1 }, { kind: "grid-3x3", cells: h2 }, { kind: "grid-3x3", cells: [[0, 0, 0], [0, 0, 0], [0, 0, 0]] }],
              operators: ["+", "="],
              labels: ["h1", "h2", "?"],
            },
            {
              caption: "Langkah 2: Bingkai hijau = warna SAMA → Hitam; merah = warna BEDA → Putih",
              tiles: [
                { kind: "grid-3x3", cells: h1, cellBorders: sameHighlight },
                { kind: "grid-3x3", cells: h2, cellBorders: sameHighlight },
                { kind: "grid-3x3", cells: h3.map((row) => row.map((v) => (v ? 3 : 0))) },
              ],
              operators: ["+", "="],
              labels: ["h1", "h2", "Cocokkan"],
            },
            {
              caption: `Langkah 3: Hasil final operasi XNOR (Kunci: ${answer})`,
              tiles: [{ kind: "grid-3x3", cells: h1 }, { kind: "grid-3x3", cells: h2 }, { ...correct, highlight: "emerald" }],
              operators: ["+", "="],
              labels: ["h1", "h2", "Hasil"],
            },
          ],
        },
      };
    },
  },

  // 2. Analogi HOTS: Pertukaran Struktur & Ruang 4-Atribut
  {
    id: "hots-ana-struct-swap",
    category: "analogi",
    level: "hots",
    generate() {
      const oppCorner: Record<CornerDir, CornerDir> = { TL: "BR", BR: "TL", TR: "BL", BL: "TR" };
      const corners: CornerDir[] = ["TL", "TR", "BR", "BL"];
      const [pO, pI, rO, rI] = pickDistinct([3, 4, 5, 6, 8, 9], 4);

      const pDotCorner = pick(corners);
      const pLineCorner = oppCorner[pDotCorner];
      const rDotCorner = pick(corners);
      const rLineCorner = oppCorner[rDotCorner];

      const p: FiguralTileSpec = {
        kind: "struct-swap",
        outerSides: pO,
        outerBlack: false,
        innerSides: pI,
        innerBlack: true,
        dot: { pos: pDotCorner, inside: false },
        lines: { pos: pLineCorner, inside: true },
      };
      const q: FiguralTileSpec = {
        kind: "struct-swap",
        outerSides: pI,
        outerBlack: true,
        innerSides: pO,
        innerBlack: false,
        dot: { pos: oppCorner[pDotCorner], inside: true },
        lines: { pos: oppCorner[pLineCorner], inside: false },
      };
      const r: FiguralTileSpec = {
        kind: "struct-swap",
        outerSides: rO,
        outerBlack: false,
        innerSides: rI,
        innerBlack: true,
        dot: { pos: rDotCorner, inside: false },
        lines: { pos: rLineCorner, inside: true },
      };
      const ansDot = oppCorner[rDotCorner];
      const ansLines = oppCorner[rLineCorner];
      const correct: FiguralTileSpec = {
        kind: "struct-swap",
        outerSides: rI,
        outerBlack: true,
        innerSides: rO,
        innerBlack: false,
        dot: { pos: ansDot, inside: true },
        lines: { pos: ansLines, inside: false },
      };

      const adjCorner: Record<CornerDir, CornerDir> = { TL: "TR", TR: "BR", BR: "BL", BL: "TL" };
      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "struct-swap", outerSides: rI, outerBlack: false, innerSides: rO, innerBlack: true, dot: { pos: ansDot, inside: false }, lines: { pos: ansLines, inside: true } },
          { kind: "struct-swap", outerSides: rI, outerBlack: true, innerSides: rO, innerBlack: false, dot: { pos: adjCorner[ansDot], inside: true }, lines: { pos: adjCorner[ansLines], inside: false } },
          { kind: "struct-swap", outerSides: rO, outerBlack: true, innerSides: rI, innerBlack: false, dot: { pos: ansDot, inside: true }, lines: { pos: ansLines, inside: false } },
          { kind: "struct-swap", outerSides: rI, outerBlack: true, innerSides: rO, innerBlack: false, dot: { pos: rDotCorner, inside: false }, lines: { pos: rLineCorner, inside: true } },
        ],
        () => ({
          kind: "struct-swap",
          outerSides: rI,
          outerBlack: pick([true, false]),
          innerSides: rO,
          innerBlack: pick([true, false]),
          dot: { pos: pick(corners), inside: pick([true, false]) },
          lines: { pos: pick(corners), inside: pick([true, false]) },
        })
      );

      return {
        templateId: "hots-ana-struct-swap",
        category: "analogi",
        level: "hots",
        title: "Pertukaran Struktur dan Ruang",
        prompt: "Amati empat pertukaran simultan antara P dan Q, lalu terapkan untuk menemukan pasangan Gambar R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Bangun luar ↔ dalam bertukar sambil membawa warnanya (segi dalam hitam menjadi luar hitam), titik masuk ke sudut berseberangan diagonal, dan garis keluar ke sudut berseberangan.",
        explanation: `Dari R → hasil: segi-${rI} hitam membesar menjadi bangun luar, segi-${rO} putih masuk ke dalam; titik pindah dari luar (${rDotCorner}) ke dalam (${ansDot}); dan dua garis keluar dari dalam (${rLineCorner}) ke luar (${ansLines}) (Kunci: ${answer}).`,
        animation: {
          title: "Pertukaran Struktur & Ruang 4-Atribut",
          frames: [
            { caption: `Langkah 1 (R): Segi-${rO} putih di luar, segi-${rI} hitam di dalam, titik luar (${rDotCorner}), garis dalam (${rLineCorner})`, tiles: [r], labels: ["R (Awal)"] },
            {
              caption: "Langkah 2: Tukar lapisan & skala (bangun hitam jadi luar, bangun putih jadi dalam)",
              tiles: [{ ...r, outerSides: rI, outerBlack: true, innerSides: rO, innerBlack: false, highlight: "blue" }],
              labels: ["Tukar Bangun"],
            },
            { caption: `Langkah 3: Titik masuk ke (${ansDot}) & garis keluar ke (${ansLines}) (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 3. Analogi HOTS: Graf Komplemen 5 Titik
  {
    id: "hots-ana-graph-complement",
    category: "analogi",
    level: "hots",
    generate() {
      const pCount = randInt(4, 5);
      const rCount = randInt(4, 6);
      const pEdges = pickDistinct(ALL_K5_EDGES, pCount);
      const pSet = new Set(pEdges.map(edgeKey));
      const qEdges = ALL_K5_EDGES.filter((e) => !pSet.has(edgeKey(e)));

      const rEdges = pickDistinct(ALL_K5_EDGES, rCount);
      const rSet = new Set(rEdges.map(edgeKey));
      const ansEdges = ALL_K5_EDGES.filter((e) => !rSet.has(edgeKey(e)));

      const p: FiguralTileSpec = { kind: "graph-5", edges: pEdges };
      const q: FiguralTileSpec = { kind: "graph-5", edges: qEdges };
      const r: FiguralTileSpec = { kind: "graph-5", edges: rEdges };
      const correct: FiguralTileSpec = { kind: "graph-5", edges: ansEdges };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "graph-5", edges: ansEdges.slice(1) },
          { kind: "graph-5", edges: [...ansEdges, rEdges[0]] },
          { kind: "graph-5", edges: [...ansEdges.slice(1), rEdges[0]] },
          { kind: "graph-5", edges: rEdges },
          { kind: "graph-5", edges: [...ansEdges.slice(0, -1), rEdges[1] ?? rEdges[0]] },
        ],
        () => ({ kind: "graph-5", edges: pickDistinct(ALL_K5_EDGES, randInt(3, 6)) })
      );

      return {
        templateId: "hots-ana-graph-complement",
        category: "analogi",
        level: "hots",
        title: "Graf Komplemen 5 Titik",
        prompt: "Perhatikan hubungan antara garis penghubung antar-5 titik pada P dan Q. Tentukan graf pasangan untuk R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Setiap pasangan 2 titik yang SUDAH terhubung garis di P menjadi TIDAK terhubung di Q, dan sebaliknya (total 10 pasangan garis mungkin).",
        explanation: `Operasinya adalah komplemen graf pada 5 titik: R memiliki ${rEdges.length} sisi, sehingga jawabannya berisi tepat ${ansEdges.length} pasangan titik sisanya yang belum terhubung di R (Kunci: ${answer}).`,
        animation: {
          title: "Inversi Sisi / Graf Komplemen",
          frames: [
            { caption: `Langkah 1: Gambar R memiliki ${rEdges.length} garis penghubung`, tiles: [r], labels: ["R (Awal)"] },
            {
              caption: `Langkah 2: Munculkan ${ansEdges.length} garis pasangan kosong (putus-putus) & pudarkan garis lama R`,
              tiles: [{ kind: "graph-5", edges: [], dashedEdges: ansEdges, fadeEdges: rEdges, highlight: "blue" }],
              labels: ["Cari Komplemen"],
            },
            { caption: `Langkah 3: Hapus garis R dan pertahankan ${ansEdges.length} garis komplemen (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 4. Analogi HOTS: Proyeksi Histogram Baris & Kolom
  {
    id: "hots-ana-dual-histogram",
    category: "analogi",
    level: "hots",
    generate() {
      const makeGrid = () => {
        for (let t = 0; t < 20; t++) {
          const g = [0, 1, 2].map(() => [0, 1, 2].map(() => (Math.random() < 0.52 ? 1 : 0)));
          const rSum: [number, number, number] = [
            g[0][0] + g[0][1] + g[0][2],
            g[1][0] + g[1][1] + g[1][2],
            g[2][0] + g[2][1] + g[2][2],
          ];
          const cSum: [number, number, number] = [
            g[0][0] + g[1][0] + g[2][0],
            g[0][1] + g[1][1] + g[2][1],
            g[0][2] + g[1][2] + g[2][2],
          ];
          // Ensure rows and cols are not identical so swapping B & K is a valid distinct distractor
          if (JSON.stringify(rSum) !== JSON.stringify(cSum) && new Set(rSum).size > 1) {
            return { g, rSum, cSum };
          }
        }
        return {
          g: [[0, 1, 1], [1, 1, 1], [0, 0, 1]],
          rSum: [2, 3, 1] as [number, number, number],
          cSum: [1, 2, 3] as [number, number, number],
        };
      };

      const pData = makeGrid();
      const rData = makeGrid();
      const p: FiguralTileSpec = { kind: "grid-3x3", cells: pData.g };
      const q: FiguralTileSpec = { kind: "dual-histogram", rows: pData.rSum, cols: pData.cSum };
      const r: FiguralTileSpec = { kind: "grid-3x3", cells: rData.g };
      const correct: FiguralTileSpec = { kind: "dual-histogram", rows: rData.rSum, cols: rData.cSum };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "dual-histogram", rows: rData.cSum, cols: rData.rSum }, // swapped B & K
          { kind: "dual-histogram", rows: [...rData.rSum].reverse() as [number, number, number], cols: rData.cSum },
          { kind: "dual-histogram", rows: rData.rSum, cols: [...rData.cSum].reverse() as [number, number, number] },
          { kind: "dual-histogram", rows: rData.rSum.map((v) => 3 - v) as [number, number, number], cols: rData.cSum.map((v) => 3 - v) as [number, number, number] },
        ],
        () => ({
          kind: "dual-histogram",
          rows: [randInt(0, 3), randInt(0, 3), randInt(0, 3)],
          cols: [randInt(0, 3), randInt(0, 3), randInt(0, 3)],
        })
      );

      return {
        templateId: "hots-ana-dual-histogram",
        category: "analogi",
        level: "hots",
        title: "Proyeksi Histogram Baris & Kolom",
        prompt: "Amati bagaimana kisi 3×3 P diubah menjadi diagram batang ganda B (Baris) dan K (Kolom) pada Q. Tentukan diagram untuk R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Hitung banyak petak hitam di setiap baris (dari atas ke bawah → batang horizontal B) dan di setiap kolom (dari kiri ke kanan → batang vertikal K).",
        explanation: `Pada gambar R, jumlah petak hitam per baris adalah B = [${rData.rSum.join(", ")}] dan per kolom adalah K = [${rData.cSum.join(", ")}]. Diagram yang cocok adalah ${answer}.`,
        animation: {
          title: "Proyeksi Jumlah Baris (B) & Kolom (K)",
          frames: [
            {
              caption: `Langkah 1: Hitung jumlah hitam tiap BARIS pada R → B = [${rData.rSum.join(", ")}]`,
              tiles: [
                { kind: "grid-3x3", cells: rData.g.map((row) => row.map((v) => (v ? 2 : 0))) },
                { kind: "dual-histogram", rows: rData.rSum, cols: rData.cSum, showRows: true, showCols: false, highlightPart: "rows" },
              ],
              operators: ["→"],
              labels: ["Kisi R", "Batang Baris (B)"],
            },
            {
              caption: `Langkah 2: Hitung jumlah hitam tiap KOLOM pada R → K = [${rData.cSum.join(", ")}] (Kunci: ${answer})`,
              tiles: [
                { kind: "grid-3x3", cells: rData.g.map((row) => row.map((v) => (v ? 3 : 0))) },
                { ...correct, highlightPart: "cols", highlight: "emerald" },
              ],
              operators: ["→"],
              labels: ["Kisi R", "B + K Lengkap"],
            },
          ],
        },
      };
    },
  },

  // 5. Analogi HOTS: Sistem Orbit 2 Lapis & Inversi Polaritas
  {
    id: "hots-ana-orbital-polarity",
    category: "analogi",
    level: "hots",
    generate() {
      const satDir = pick([1, -1]); // +1 = +90 CW, -1 = -90 CCW
      const gridRot = pick([90, -90]);

      const rotate2x2 = (g: number[][], deg: number) =>
        deg === 90
          ? [[g[1][0], g[0][0]], [g[1][1], g[0][1]]]
          : [[g[0][1], g[1][1]], [g[0][0], g[1][0]]];
      const inv2x2 = (g: number[][]) => g.map((r) => r.map((v) => (v ? 0 : 1)));

      const makeSats = () => {
        const ss = shuffle(["C", "S", "T", "D"] as const);
        return ss.map((s, idx) => ({ s, b: idx % 2 === 0 }));
      };
      const shiftSats = (sats: { s: "C" | "S" | "T" | "D"; b: boolean }[], step: number) =>
        [0, 1, 2, 3].map((i) => sats[mod(i - step, 4)]);
      const makeRays = (): [number, number, number, number] => {
        const arr = shuffle([1, 1, 0, 0]);
        return [arr[0], arr[1], arr[2], arr[3]];
      };
      const invRays = (r: [number, number, number, number]): [number, number, number, number] =>
        [r[0] ? 0 : 1, r[1] ? 0 : 1, r[2] ? 0 : 1, r[3] ? 0 : 1];

      const makeAsymGrid = () => {
        const choices = [
          [[1, 1], [0, 1]],
          [[1, 0], [1, 1]],
          [[1, 0], [0, 0]],
          [[0, 1], [0, 0]],
        ];
        return pick(choices);
      };

      const pG = makeAsymGrid();
      const pS = makeSats();
      const pR = makeRays();

      const rG = makeAsymGrid();
      const rS = makeSats();
      const rR = makeRays();

      const ansG = inv2x2(rotate2x2(rG, gridRot));
      const ansS = shiftSats(rS, satDir);
      const ansR = invRays(rR);

      const p: FiguralTileSpec = { kind: "orbital-2", grid: pG, sats: pS, rays: pR };
      const q: FiguralTileSpec = { kind: "orbital-2", grid: inv2x2(rotate2x2(pG, gridRot)), sats: shiftSats(pS, satDir), rays: invRays(pR) };
      const r: FiguralTileSpec = { kind: "orbital-2", grid: rG, sats: rS, rays: rR };
      const correct: FiguralTileSpec = { kind: "orbital-2", grid: ansG, sats: ansS, rays: ansR };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "orbital-2", grid: rotate2x2(rG, gridRot), sats: ansS, rays: ansR }, // forgot color inversion
          { kind: "orbital-2", grid: ansG, sats: shiftSats(rS, -satDir), rays: ansR }, // wrong sat direction
          { kind: "orbital-2", grid: ansG, sats: ansS, rays: rR }, // forgot ray negation
          { kind: "orbital-2", grid: inv2x2(rotate2x2(rG, -gridRot)), sats: ansS, rays: ansR },
        ],
        () => ({ kind: "orbital-2", grid: makeAsymGrid(), sats: makeSats(), rays: makeRays() })
      );

      const satTxt = satDir > 0 ? "90° searah jarum jam (CW)" : "90° berlawanan jarum jam (CCW)";
      const gridTxt = gridRot > 0 ? "+90° CW" : "−90° CCW";
      return {
        templateId: "hots-ana-orbital-polarity",
        category: "analogi",
        level: "hots",
        title: "Sistem Orbit 2 Lapis & Inversi",
        prompt: "Pecah transformasi P → Q pada kisi 2×2 pusat, 4 satelit kardinal, dan 4 sinar sudut. Terapkan pada R.",
        stimulus: { layout: "analogy", p, q, r },
        options,
        answer,
        hint: "Cek 3 sistem terpisah: (1) kisi pusat diputar 90° + dibalik hitam↔putih, (2) 4 satelit bergeser mengelilingi orbit tanpa ubah warna, (3) 4 sinar sudut berbalik kondisi (ada↔hilang).",
        explanation: `Dari P → Q: kisi 2×2 diputar ${gridTxt} lalu warnanya dibalik; 4 satelit bergeser ${satTxt}; dan keempat sinar sudut dinegasikan. Gabungan ketiganya pada R memberi kunci ${answer}.`,
        animation: {
          title: "Transformasi 3 Lapis Orbit",
          frames: [
            { caption: "Langkah 1: Kondisi awal R", tiles: [r], labels: ["R"] },
            {
              caption: `Langkah 2: Putar kisi pusat ${gridTxt} & balik warna hitam↔putih`,
              tiles: [{ kind: "orbital-2", grid: ansG, sats: rS, rays: rR, highlight: "blue" }],
              labels: ["Kisi Tengah"],
            },
            {
              caption: `Langkah 3: Geser ke-4 satelit ${satTxt}`,
              tiles: [{ kind: "orbital-2", grid: ansG, sats: ansS, rays: rR, highlight: "amber" }],
              labels: ["Geser Satelit"],
            },
            { caption: `Langkah 4: Negasikan sinar sudut (ada ↔ hilang) (Kunci: ${answer})`, tiles: [{ ...correct, highlight: "emerald" }], labels: ["Hasil"] },
          ],
        },
      };
    },
  },

  // 6. Serial HOTS: Odometer Visual 3-Tingkat
  {
    id: "hots-ser-odometer",
    category: "serial",
    level: "hots",
    generate() {
      // Trigger chain: center alternates each step;
      // red hand flips when center changes from triggerFrom -> triggerTo (either 1->0 or 0->1);
      // blue corner dot moves +stepCW when red hand changes from handFrom -> handTo.
      const trigCenter = pick([1, 0] as const); // 1 means trigger on Black->White; 0 means trigger on White->Black
      const trigHand = pick([1, 0] as const); // 1 means trigger on Down->Up; 0 means trigger on Up->Down
      const bStep = pick([1, -1]);

      let c: 0 | 1 = pick([0, 1]);
      let r: 0 | 1 = pick([0, 1]);
      let b = randInt(0, 3);

      const states: { c: 0 | 1; r: 0 | 1; b: 0 | 1 | 2 | 3 }[] = [{ c, r, b: b as 0 | 1 | 2 | 3 }];
      for (let step = 1; step <= 5; step++) {
        const nextC: 0 | 1 = c === 1 ? 0 : 1;
        let nextR: 0 | 1 = r;
        if (c === trigCenter && nextC !== c) {
          nextR = r === 1 ? 0 : 1;
        }
        let nextB = b;
        if (r === trigHand && nextR !== r) {
          nextB = mod(b + bStep, 4);
        }
        c = nextC;
        r = nextR;
        b = nextB;
        states.push({ c, r, b: b as 0 | 1 | 2 | 3 });
      }

      const frames: FiguralTileSpec[] = states.slice(0, 5).map((st) => ({ kind: "odometer", ...st }));
      const ans = states[5];
      const correct: FiguralTileSpec = { kind: "odometer", ...ans };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "odometer", c: ans.c === 1 ? 0 : 1, r: ans.r, b: ans.b },
          { kind: "odometer", c: ans.c, r: ans.r === 1 ? 0 : 1, b: ans.b },
          { kind: "odometer", c: ans.c, r: ans.r, b: mod(ans.b + 1, 4) as 0 | 1 | 2 | 3 },
          { kind: "odometer", c: ans.c, r: ans.r, b: mod(ans.b + 3, 4) as 0 | 1 | 2 | 3 },
          { kind: "odometer", c: ans.c, r: ans.r === 1 ? 0 : 1, b: mod(ans.b + bStep, 4) as 0 | 1 | 2 | 3 },
        ],
        () => ({ kind: "odometer", c: pick([0, 1]), r: pick([0, 1]), b: randInt(0, 3) as 0 | 1 | 2 | 3 })
      );

      const cTrigTxt = trigCenter === 1 ? "Hitam → Putih" : "Putih → Hitam";
      const rTrigTxt = trigHand === 1 ? "Bawah → Atas" : "Atas → Bawah";
      return {
        templateId: "hots-ser-odometer",
        category: "serial",
        level: "hots",
        title: "Pemicu Berantai (Odometer Visual)",
        prompt: "Ketiga komponen (lingkaran tengah, jarum merah, titik biru sudut) bekerja seperti gigi pemicu. Tentukan gambar langkah ke-6.",
        stimulus: { layout: "serial", frames, askLabel: "6" },
        options,
        answer,
        hint: "Perubahan elemen yang lebih cepat memicu elemen berikutnya HANYA pada satu arah transisi tertentu.",
        explanation: `Lingkaran tengah selalu berganti (Hitam ↔ Putih). Jarum merah berbalik hanya saat transisi ${cTrigTxt}; titik biru geser ${bStep > 0 ? "+1 CW" : "+1 CCW"} hanya saat jarum berbalik ${rTrigTxt}. Di langkah 6 hasilnya adalah kunci ${answer}.`,
        animation: {
          title: "Rantai Pemicu 3-Tingkat",
          frames: states.map((st, idx) => ({
            caption: `Langkah ${idx + 1}: Tengah ${st.c ? "Hitam" : "Putih"}, Jarum ${st.r ? "Bawah" : "Atas"}, Titik sudut ${st.b + 1}${idx === 5 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [{ kind: "odometer", ...st, highlight: idx === 5 ? "emerald" : "blue" }],
            labels: [`Langkah ${idx + 1}`],
          })),
        },
      };
    },
  },

  // 7. Serial HOTS: Otomaton Cincin 7 Sektor XOR
  {
    id: "hots-ser-ring-xor",
    category: "serial",
    level: "hots",
    generate() {
      const nextBits = (b: number[]) =>
        b.map((_, idx) => (b[mod(idx - 1, 7)] !== b[mod(idx + 1, 7)] ? 1 : 0));

      let seed = [1, 0, 0, 0, 0, 0, 0];
      for (let t = 0; t < 25; t++) {
        const cand = Array.from({ length: 7 }, () => (Math.random() < 0.3 ? 1 : 0));
        if (cand.some((x) => x === 1)) {
          let cur = cand;
          let ok = true;
          for (let s = 0; s < 5; s++) {
            cur = nextBits(cur);
            if (!cur.some((x) => x === 1)) ok = false;
          }
          if (ok) {
            seed = cand;
            break;
          }
        }
      }

      const states: number[][] = [seed];
      for (let s = 0; s < 5; s++) states.push(nextBits(states[states.length - 1]));

      const frames: FiguralTileSpec[] = states.slice(0, 5).map((bits) => ({ kind: "ring-7", bits }));
      const ans = states[5];
      const correct: FiguralTileSpec = { kind: "ring-7", bits: ans };

      const toggleOne = (arr: number[], k: number) => arr.map((v, i) => (i === k ? (v ? 0 : 1) : v));
      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "ring-7", bits: ans.map((v) => (v ? 0 : 1)) },
          { kind: "ring-7", bits: toggleOne(ans, 0) },
          { kind: "ring-7", bits: toggleOne(ans, 3) },
          { kind: "ring-7", bits: toggleOne(ans, 5) },
          { kind: "ring-7", bits: states[4] },
        ],
        () => ({ kind: "ring-7", bits: Array.from({ length: 7 }, () => (Math.random() < 0.5 ? 1 : 0)) })
      );

      return {
        templateId: "hots-ser-ring-xor",
        category: "serial",
        level: "hots",
        title: "Otomaton Cincin 7 Sektor (XOR Tetangga)",
        prompt: "Warna tiap sektor berubah berdasarkan dua tetangga langsungnya (kiri & kanan) pada langkah sebelumnya. Tentukan langkah ke-6.",
        stimulus: { layout: "serial", frames, askLabel: "6" },
        options,
        answer,
        hint: "Suatu sektor pada langkah berikutnya menjadi HITAM jika dan hanya jika TEPAT SATU dari dua sektor tetangganya berwarna hitam.",
        explanation: `Aturan XOR tetangga kiri-kanan: jika tepat 1 tetangga hitam → jadi Hitam; jika 0 atau 2 tetangga hitam → menjadi Putih. Diterapkan pada langkah 5 menghasilkan kunci ${answer}.`,
        animation: {
          title: "Evolusi Otomaton Seluler 7-Sektor",
          frames: states.map((bits, idx) => ({
            caption: `Langkah ${idx + 1}: ${bits.filter((b) => b === 1).length} sektor hitam aktif${idx === 5 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [{ kind: "ring-7", bits, showNums: true, highlight: idx === 5 ? "emerald" : "blue" }],
            labels: [`Langkah ${idx + 1}`],
          })),
        },
      };
    },
  },

  // 8. Serial HOTS: Pantulan Biliar & Mutasi Bentuk 5x4
  {
    id: "hots-ser-billiard",
    category: "serial",
    level: "hots",
    generate() {
      const cols = 5;
      const rows = 4;
      const shapeOrder: ("circle" | "square" | "triangle")[] = ["circle", "square", "triangle"];

      const simulate = () => {
        let r = randInt(1, 2);
        let c = randInt(0, 1);
        let dr = pick([1, -1]);
        let dc = 1;
        let sIdx = randInt(0, 2);

        const seq: { r: number; c: number; shape: "circle" | "square" | "triangle"; wall: CardinalDir | null }[] = [
          { r, c, shape: shapeOrder[sIdx], wall: null },
        ];
        let bounces = 0;

        for (let step = 1; step <= 5; step++) {
          let nr = r + dr;
          let nc = c + dc;
          if (nr < 0 || nr >= rows) {
            dr = -dr;
            nr = r + dr;
          }
          if (nc < 0 || nc >= cols) {
            dc = -dc;
            nc = c + dc;
          }
          r = nr;
          c = nc;

          let hitWall: CardinalDir | null = null;
          if (r === 0) hitWall = "T";
          else if (r === rows - 1) hitWall = "B";
          else if (c === 0) hitWall = "L";
          else if (c === cols - 1) hitWall = "R";

          if (hitWall !== null) {
            sIdx = (sIdx + 1) % 3;
            bounces++;
          }
          seq.push({ r, c, shape: shapeOrder[sIdx], wall: hitWall });
        }
        return { seq, bounces };
      };

      let best = simulate();
      for (let t = 0; t < 15 && best.bounces < 2; t++) {
        best = simulate();
      }
      const seq = best.seq;
      const frames: FiguralTileSpec[] = seq.slice(0, 5).map((st) => ({ kind: "billiard", cols, rows, r: st.r, c: st.c, shape: st.shape }));
      const ans = seq[5];
      const correct: FiguralTileSpec = { kind: "billiard", cols, rows, r: ans.r, c: ans.c, shape: ans.shape };
      const wrongShapes = shapeOrder.filter((s) => s !== ans.shape);

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "billiard", cols, rows, r: ans.r, c: ans.c, shape: wrongShapes[0] },
          { kind: "billiard", cols, rows, r: ans.r, c: ans.c, shape: wrongShapes[1] },
          { kind: "billiard", cols, rows, r: mod(ans.r + 1, rows), c: ans.c, shape: ans.shape },
          { kind: "billiard", cols, rows, r: ans.r, c: mod(ans.c + 1, cols), shape: ans.shape },
        ],
        () => ({ kind: "billiard", cols, rows, r: randInt(0, rows - 1), c: randInt(0, cols - 1), shape: pick(shapeOrder) })
      );

      return {
        templateId: "hots-ser-billiard",
        category: "serial",
        level: "hots",
        title: "Pantulan Biliar & Mutasi Bentuk",
        prompt: "Objek bergerak diagonal di dalam arena 5×4 dan memantul di dinding luar. Amati kapan bentuknya bermutasi, lalu tentukan langkah ke-6.",
        stimulus: { layout: "serial", frames, askLabel: "6" },
        options,
        answer,
        hint: "Objek bergerak diagonal ±1. Bentuk hanya berubah siklus (Lingkaran → Persegi → Segitiga → Lingkaran) tepat ketika menyentuh dinding tepi!",
        explanation: `Setelah 5 langkah, objek melangkah diagonal ke petak (${ans.r}, ${ans.c})${ans.wall ? " dan menyentuh dinding sehingga bermutasi" : " (tidak menyentuh dinding)"} menjadi ${ans.shape === "circle" ? "Lingkaran" : ans.shape === "square" ? "Persegi" : "Segitiga"} (Kunci: ${answer}).`,
        animation: {
          title: "Lintasan Pantul Biliar 5×4",
          frames: seq.map((st, idx) => ({
            caption: `Langkah ${idx + 1}: Di (${st.r}, ${st.c})${st.wall ? " — Sentuh dinding → mutasi bentuk!" : " — Tanpa pantulan dinding"}${idx === 5 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [{
              kind: "billiard",
              cols,
              rows,
              r: st.r,
              c: st.c,
              shape: st.shape,
              trail: seq.slice(0, idx + 1).map((p) => [p.r, p.c] as [number, number]),
              bounceWall: idx > 0 ? st.wall : null,
              highlight: idx === 5 ? "emerald" : "blue",
            }],
            labels: [`Langkah ${idx + 1}`],
          })),
        },
      };
    },
  },

  // 9. Serial HOTS: Geseran Toroidal Bergantian (Rubik's Slide)
  {
    id: "hots-ser-toroidal-slide",
    category: "serial",
    level: "hots",
    generate() {
      const shearRow = ([r, c]: [number, number]): [number, number] => {
        if (r === 0) return [r, mod(c + 1, 3)];
        if (r === 2) return [r, mod(c - 1, 3)];
        return [r, c];
      };
      const shearCol = ([r, c]: [number, number]): [number, number] => {
        if (c === 0) return [mod(r + 1, 3), c];
        if (c === 2) return [mod(r - 1, 3), c];
        return [r, c];
      };

      const simulate = () => {
        const permCols = shuffle([0, 1, 2]);
        let circle: [number, number] = [0, permCols[0]];
        let tri: [number, number] = [1, permCols[1]];
        let sq: [number, number] = [2, permCols[2]];
        const seq = [{ circle, tri, sq }];
        for (let step = 1; step <= 5; step++) {
          const fn = step % 2 === 1 ? shearRow : shearCol;
          circle = fn(circle);
          tri = fn(tri);
          sq = fn(sq);
          seq.push({ circle, tri, sq });
        }
        return seq;
      };

      // Guarantee no overlap across all 6 frames
      let seq = simulate();
      for (let t = 0; t < 20; t++) {
        const clean = seq.every((st) => {
          const keys = new Set([st.circle.join(","), st.tri.join(","), st.sq.join(",")]);
          return keys.size === 3;
        });
        if (clean) break;
        seq = simulate();
      }

      const frames: FiguralTileSpec[] = seq.slice(0, 5).map((st) => ({ kind: "toroidal-3x3", ...st }));
      const ans = seq[5];
      const correct: FiguralTileSpec = { kind: "toroidal-3x3", ...ans };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "toroidal-3x3", circle: shearCol(seq[4].circle), tri: shearCol(seq[4].tri), sq: shearCol(seq[4].sq) }, // wrong phase
          { kind: "toroidal-3x3", circle: [ans.circle[0], mod(ans.circle[1] + 1, 3)], tri: ans.tri, sq: ans.sq },
          { kind: "toroidal-3x3", circle: ans.circle, tri: [ans.tri[0], mod(ans.tri[1] - 1, 3)], sq: ans.sq },
          { kind: "toroidal-3x3", circle: ans.tri, tri: ans.circle, sq: ans.sq },
          { kind: "toroidal-3x3", circle: ans.circle, tri: ans.tri, sq: [ans.sq[0], mod(ans.sq[1] + 1, 3)] },
        ],
        () => {
          const pts = pickDistinct([[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]] as [number, number][], 3);
          return { kind: "toroidal-3x3", circle: pts[0], tri: pts[1], sq: pts[2] };
        }
      );

      return {
        templateId: "hots-ser-toroidal-slide",
        category: "serial",
        level: "hots",
        title: "Geseran Toroidal Bergantian",
        prompt: "Tiga simbol bergeser pada kisi 3×3 menembus tepi secara bergantian antara geser baris dan geser kolom. Tentukan posisi ke-6.",
        stimulus: { layout: "serial", frames, askLabel: "6" },
        options,
        answer,
        hint: "Langkah ganjil→genap menggeser BARIS (atas +1 kanan, tengah 0, bawah −1 kiri). Langkah genap→ganjil menggeser KOLOM (kiri +1 bawah, tengah 0, kanan −1 atas).",
        explanation: `Langkah 5→6 menggunakan fase Geser Baris: simbol di baris atas bergeser +1 kanan, baris tengah tetap diam, dan baris bawah bergeser −1 kiri menembus tepi → kunci ${answer}.`,
        animation: {
          title: "Geser Baris ↔ Geser Kolom (Toroidal)",
          frames: seq.map((st, idx) => ({
            caption: idx === 0
              ? "Langkah 1: Posisi awal — siap fase Geser Baris"
              : `Langkah ${idx + 1} (${idx % 2 === 1 ? "Geser Baris" : "Geser Kolom"})${idx === 5 ? ` (Kunci: ${answer})` : ""}`,
            tiles: [{ kind: "toroidal-3x3", ...st, highlight: idx === 5 ? "emerald" : "blue" }],
            labels: [`Langkah ${idx + 1}`],
          })),
        },
      };
    },
  },

  // 10. Serial HOTS: Mekanisme 3 Cincin Konsentris & 4 Bilah Sudut
  {
    id: "hots-ser-clockwork",
    category: "serial",
    level: "hots",
    generate() {
      const c0 = randInt(0, 7);
      const t0 = randInt(0, 7);
      const s0 = randInt(0, 3);
      const q0 = randInt(0, 3);
      const b0 = randInt(0, 3);

      const cStep = pick([1, 2]);
      const tStep = pick([-2, -3]);
      const sStep = pick([1, -1]);
      const qStep = pick([-1, 1]);

      const stateAt = (i: number) => ({
        c1: mod(c0 + i * cStep, 8),
        t1: mod(t0 + i * tStep, 8),
        s1: mod(s0 + i * sStep, 4),
        q: mod(q0 + i * qStep, 4),
        bars: mod(b0 + i, 4) + 1,
      });

      const frames: FiguralTileSpec[] = [0, 1, 2, 3, 4].map((i) => ({ kind: "clockwork", ...stateAt(i) }));
      const ans = stateAt(5);
      const correct: FiguralTileSpec = { kind: "clockwork", ...ans };

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "clockwork", ...ans, t1: mod(ans.t1 + 2, 8) },
          { kind: "clockwork", ...ans, s1: mod(ans.s1 + 2, 4), q: mod(ans.q + 2, 4) },
          { kind: "clockwork", ...ans, bars: (ans.bars % 4) + 1 },
          { kind: "clockwork", ...ans, c1: mod(ans.c1 + 2, 8) },
        ],
        () => ({ kind: "clockwork", c1: randInt(0, 7), t1: randInt(0, 7), s1: randInt(0, 3), q: randInt(0, 3), bars: randInt(1, 4) })
      );

      return {
        templateId: "hots-ser-clockwork",
        category: "serial",
        level: "hots",
        title: "Mekanisme 5-Komponen Independen",
        prompt: "Lacak masing-masing dari 5 elemen (lingkaran hitam, segitiga merah, persegi biru, kuadran inti, dan siku sudut). Tentukan gambar ke-6.",
        stimulus: { layout: "serial", frames, askLabel: "6" },
        options,
        answer,
        hint: "Amati kecepatan putar tiap komponen secara terpisah pada cincin luar, tengah, inti, dan sudut bingkai.",
        explanation: `Dari langkah 1→6: lingkaran luar +${cStep} CW, segitiga merah ${tStep} CCW, persegi biru ${sStep > 0 ? "+90° CW" : "−90° CCW"}, kuadran inti ${qStep > 0 ? "+90° CW" : "−90° CCW"}, dan jumlah siku aktif bersiklus 1..4 → kunci ${answer}.`,
        animation: {
          title: "Pelacakan 5 Komponen Sekaligus",
          frames: [0, 1, 2, 3, 4, 5].map((i) => {
            const st = stateAt(i);
            return {
              caption: `Langkah ${i + 1}: ●=${st.c1}, ▲=${st.t1}, ■=${st.s1}, Inti=Q${st.q}, Siku=${st.bars}${i === 5 ? ` (Kunci: ${answer})` : ""}`,
              tiles: [{ kind: "clockwork", ...st, highlight: i === 5 ? "emerald" : "blue" }],
              labels: [`Langkah ${i + 1}`],
            };
          }),
        },
      };
    },
  },

  // 11. Matriks 3x3 HOTS: Resultan Vektor 2D (Baris & Kolom Konsisten)
  {
    id: "hots-mat-vector-sum",
    category: "matriks",
    level: "hots",
    generate() {
      type Vec = [number, number];
      const inRange = ([x, y]: Vec) => x >= -1 && x <= 1 && y >= -1 && y <= 1;
      const add = ([x1, y1]: Vec, [x2, y2]: Vec): Vec => [x1 + x2, y1 + y2];
      const unitPool: Vec[] = [
        [1, 0], [-1, 0], [0, 1], [0, -1],
        [1, 1], [1, -1], [-1, 1], [-1, -1], [0, 0],
      ];

      let grid: Vec[] = [
        [1, -1], [-1, 0], [0, -1],
        [0, 1], [1, 0], [1, 1],
        [1, 0], [0, 0], [1, 0],
      ];

      for (let t = 0; t < 80; t++) {
        const a = pick(unitPool), b = pick(unitPool);
        const d = pick(unitPool), e = pick(unitPool);
        const c = add(a, b);
        const f = add(d, e);
        const g = add(a, d);
        const h = add(b, e);
        const k = add(c, f);
        const all = [a, b, c, d, e, f, g, h, k];
        if (all.every(inRange) && !(k[0] === 0 && k[1] === 0) && new Set(all.map((v) => v.join(","))).size >= 6) {
          grid = all;
          break;
        }
      }

      const cells: FiguralTileSpec[] = grid.map(([dx, dy]) => ({ kind: "vector-2d", dx, dy }));
      const [gVec, hVec, kVec] = [grid[6], grid[7], grid[8]];
      const correct = cells[8];

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "vector-2d", dx: -kVec[0], dy: -kVec[1] },
          { kind: "vector-2d", dx: kVec[1], dy: -kVec[0] },
          { kind: "vector-2d", dx: -kVec[1], dy: kVec[0] },
          { kind: "vector-2d", dx: 0, dy: 0 },
          { kind: "vector-2d", dx: gVec[0], dy: gVec[1] },
        ],
        () => {
          const v = pick(unitPool);
          return { kind: "vector-2d", dx: v[0], dy: v[1] };
        }
      );

      return {
        templateId: "hots-mat-vector-sum",
        category: "matriks",
        level: "hots",
        title: "Resultan Vektor Spasial",
        prompt: "Setiap panah merepresentasikan vektor arah pada bidang koordinat (titik pusat = vektor nol). Lengkapi kotak ke-9.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Jumlahkan komponen koordinat (x, y) dari Kolom 1 + Kolom 2 = Kolom 3 (berlaku juga secara vertikal Baris 1 + Baris 2 = Baris 3).",
        explanation: `Pada Baris 3, (${gVec[0]}, ${gVec[1]}) + (${hVec[0]}, ${hVec[1]}) menghasilkan vektor (${kVec[0]}, ${kVec[1]}) → kunci ${answer}.`,
        animation: {
          title: "Penjumlahan Vektor Ujung-ke-Pangkal",
          frames: [
            {
              caption: `Langkah 1: Baris 3 menggabungkan vektor (${gVec[0]}, ${gVec[1]}) dan (${hVec[0]}, ${hVec[1]})`,
              tiles: [cells[6], cells[7], { kind: "vector-2d", dx: gVec[0], dy: gVec[1], vec2: hVec }],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Gabung"],
            },
            {
              caption: `Langkah 2: Resultan dari pusat ke ujung akhir = (${kVec[0]}, ${kVec[1]}) (Kunci: ${answer})`,
              tiles: [cells[6], cells[7], { ...correct, highlight: "emerald" }],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Resultan"],
            },
          ],
        },
      };
    },
  },

  // 12. Matriks 3x3 HOTS: Komposisi Permutasi Kabel S3
  {
    id: "hots-mat-braid-s3",
    category: "matriks",
    level: "hots",
    generate() {
      const ALL_S3: [number, number, number][] = [
        [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0],
      ];
      const NON_ID = ALL_S3.slice(1);
      const compose = (p1: [number, number, number], p2: [number, number, number]): [number, number, number] => [
        p2[p1[0]],
        p2[p1[1]],
        p2[p1[2]],
      ];

      const makeRow = (): [[number, number, number], [number, number, number], [number, number, number]] => {
        const p1 = pick(NON_ID);
        const p2 = pick(NON_ID);
        return [p1, p2, compose(p1, p2)];
      };

      const rows = [makeRow(), makeRow(), makeRow()];
      const cells: FiguralTileSpec[] = rows.flatMap((row) => row.map((perm) => ({ kind: "braid-s3" as const, perm })));
      const [p1, p2, p3] = rows[2];
      const correct = cells[8];

      const { options, answer } = buildOptions(
        correct,
        ALL_S3.filter((perm) => perm.join(",") !== p3.join(",")).map((perm) => ({ kind: "braid-s3" as const, perm }))
      );

      return {
        templateId: "hots-mat-braid-s3",
        category: "matriks",
        level: "hots",
        title: "Komposisi Permutasi Kabel (S₃)",
        prompt: "Setiap kotak menghubungkan 3 terminal kiri (putih) ke 3 terminal kanan (hitam). Tentukan pemetaan kabel kotak ke-9.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Sambungkan terminal kanan Kolom 1 langsung ke terminal kiri Kolom 2, lalu lacak jalur Atas(0), Tengah(1), dan Bawah(2).",
        explanation: `Menyambungkan Kolom 1 [${p1.join(",")}] dengan Kolom 2 [${p2.join(",")}] memetakan: Atas→${p3[0]}, Tengah→${p3[1]}, Bawah→${p3[2]}, yaitu [${p3.join(",")}] (Kunci: ${answer}).`,
        animation: {
          title: "Pelacakan Jalur Kabel (Kol 1 ∘ Kol 2)",
          frames: [
            {
              caption: "Langkah 1: Sambungkan kabel Kolom 1 → Kolom 2",
              tiles: [cells[6], cells[7], { kind: "braid-s3", perm: p1, chainPerm: p2, highlightWire: -1 }],
              operators: ["∘", "="],
              labels: ["Kol 1", "Kol 2", "Sambung"],
            },
            {
              caption: `Langkah 2: Lacak Kabel Atas(0) → keluar ${p1[0]} → akhir ${p3[0]}`,
              tiles: [cells[6], cells[7], { kind: "braid-s3", perm: p1, chainPerm: p2, highlightWire: 0 }],
              operators: ["∘", "="],
              labels: ["Kol 1", "Kol 2", "Jalur 0"],
            },
            {
              caption: `Langkah 3: Lacak Kabel Tengah(1)→${p3[1]} & Bawah(2)→${p3[2]}`,
              tiles: [cells[6], cells[7], { kind: "braid-s3", perm: p1, chainPerm: p2, highlightWire: 2 }],
              operators: ["∘", "="],
              labels: ["Kol 1", "Kol 2", "Jalur 1 & 2"],
            },
            {
              caption: `Langkah 4: Pemetaan langsung hasil komposisi [${p3.join(",")}] (Kunci: ${answer})`,
              tiles: [cells[6], cells[7], { ...correct, highlight: "emerald" }],
              operators: ["∘", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
          ],
        },
      };
    },
  },

  // 13. Matriks 3x3 HOTS: Penghapusan Elemen Berimpit (XOR Garis + Titik)
  {
    id: "hots-mat-xor-elements",
    category: "matriks",
    level: "hots",
    generate() {
      const rowShapes = pickDistinct(["circle", "square", "hex"] as const, 3);
      const linePool = ["V", "H", "D1", "D2"] as const;
      const dotPool = ["TL", "TR", "BR", "BL"] as const;

      const makeXorCellRow = (shape: "circle" | "square" | "hex") => {
        const lShared = pick(linePool);
        const [l1Extra, l2Extra] = pickDistinct(linePool.filter((l) => l !== lShared), 2);
        const lines1 = [lShared, l1Extra];
        const lines2 = [lShared, l2Extra];
        const lines3 = [l1Extra, l2Extra];

        const sharedPos = pick(dotPool);
        const sharedBlack = pick([true, false]);
        const otherPositions = pickDistinct(dotPool.filter((p) => p !== sharedPos), 2);
        const d1Unique = { pos: otherPositions[0], black: pick([true, false]) };
        const d2Unique = { pos: otherPositions[1], black: pick([true, false]) };

        const dots1 = [{ pos: sharedPos, black: sharedBlack }, d1Unique];
        const dots2 = [{ pos: sharedPos, black: sharedBlack }, d2Unique];
        const dots3 = [d1Unique, d2Unique];

        return {
          c1: { kind: "xor-cell" as const, shape, lines: lines1, dots: dots1 },
          c2: { kind: "xor-cell" as const, shape, lines: lines2, dots: dots2 },
          c3: { kind: "xor-cell" as const, shape, lines: lines3, dots: dots3 },
          lShared,
          l1Extra,
          l2Extra,
          sharedPos,
          sharedBlack,
          d1Unique,
          d2Unique,
        };
      };

      const rows = rowShapes.map((s) => makeXorCellRow(s));
      const cells: FiguralTileSpec[] = rows.flatMap((r) => [r.c1, r.c2, r.c3]);
      const r3 = rows[2];
      const sh3 = rowShapes[2];
      const correct = r3.c3;

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "xor-cell", shape: sh3, lines: [r3.lShared, r3.l1Extra, r3.l2Extra], dots: r3.c3.dots },
          { kind: "xor-cell", shape: sh3, lines: r3.c3.lines, dots: [{ pos: r3.sharedPos, black: r3.sharedBlack }, r3.d1Unique] },
          { kind: "xor-cell", shape: sh3, lines: r3.c3.lines, dots: [r3.d1Unique, { pos: r3.d2Unique.pos, black: !r3.d2Unique.black }] },
          { kind: "xor-cell", shape: sh3, lines: linePool.filter((l) => !r3.c3.lines.includes(l)), dots: r3.c3.dots },
        ],
        () => ({
          kind: "xor-cell",
          shape: sh3,
          lines: pickDistinct([...linePool], 2),
          dots: pickDistinct([...dotPool], 2).map((pos) => ({ pos, black: pick([true, false]) })),
        })
      );

      return {
        templateId: "hots-mat-xor-elements",
        category: "matriks",
        level: "hots",
        title: "Penghapusan Elemen Berimpit (XOR)",
        prompt: "Perhatikan bagaimana garis dan titik yang berimpit di Kolom 1 dan Kolom 2 saling meniadakan pada Kolom 3.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Garis atau titik dengan posisi & warna yang SAMA PERSIS di Kolom 1 dan Kolom 2 dihapus; elemen unik dipertahankan.",
        explanation: `Pada Baris 3, garis '${r3.lShared}' dan titik di '${r3.sharedPos}' berimpit tepat sama sehingga terhapus. Yang bertahan hanyalah garis '${r3.l1Extra}' & '${r3.l2Extra}' bersama titik unik di '${r3.d1Unique.pos}' & '${r3.d2Unique.pos}' (Kunci: ${answer}).`,
        animation: {
          title: "Eliminasi Elemen Berimpit (XOR)",
          frames: [
            {
              caption: "Langkah 1: Bandingkan isi Kolom 1 dan Kolom 2 pada Baris 3",
              tiles: [r3.c1, r3.c2, { kind: "xor-cell", shape: sh3, lines: [], dots: [] }],
              operators: ["⊕", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
            {
              caption: `Langkah 2: Elemen berimpit (${r3.lShared} & titik ${r3.sharedPos}) disorot merah & dihapus; elemen unik (hijau) dipertahankan`,
              tiles: [
                {
                  kind: "xor-cell",
                  shape: sh3,
                  lines: r3.c1.lines,
                  highlightLines: { [r3.lShared]: "rose", [r3.l1Extra]: "emerald" },
                  dots: [
                    { pos: r3.sharedPos, black: r3.sharedBlack, highlight: "rose" },
                    { ...r3.d1Unique, highlight: "emerald" },
                  ],
                },
                {
                  kind: "xor-cell",
                  shape: sh3,
                  lines: r3.c2.lines,
                  highlightLines: { [r3.lShared]: "rose", [r3.l2Extra]: "emerald" },
                  dots: [
                    { pos: r3.sharedPos, black: r3.sharedBlack, highlight: "rose" },
                    { ...r3.d2Unique, highlight: "emerald" },
                  ],
                },
                {
                  kind: "xor-cell",
                  shape: sh3,
                  lines: r3.c3.lines,
                  highlightLines: { [r3.l1Extra]: "emerald", [r3.l2Extra]: "emerald" },
                  dots: r3.c3.dots.map((d) => ({ ...d, highlight: "emerald" as const })),
                },
              ],
              operators: ["⊕", "="],
              labels: ["Kol 1", "Kol 2", "Sisa Unik"],
            },
            {
              caption: `Langkah 3: Hasil final Kolom 3 (Kunci: ${answer})`,
              tiles: [r3.c1, r3.c2, { ...correct, highlight: "emerald" }],
              operators: ["⊕", "="],
              labels: ["Kol 1", "Kol 2", "Hasil"],
            },
          ],
        },
      };
    },
  },

  // 14. Matriks 3x3 HOTS: Pengurangan Wilayah Asimetris (Kol 1 \ Kol 2)
  {
    id: "hots-mat-hex-diff",
    category: "matriks",
    level: "hots",
    generate() {
      const makeRow = (): [number[], number[], number[]] => {
        for (let t = 0; t < 20; t++) {
          const k1 = Array.from({ length: 7 }, () => (Math.random() < 0.65 ? 1 : 0));
          const k2 = Array.from({ length: 7 }, () => (Math.random() < 0.5 ? 1 : 0));
          const k3 = k1.map((v, i) => (v === 1 && k2[i] === 0 ? 1 : 0));
          const erased = k1.filter((v, i) => v === 1 && k2[i] === 1).length;
          const kept = k3.filter((v) => v === 1).length;
          if (erased >= 2 && kept >= 2) return [k1, k2, k3];
        }
        return [
          [1, 0, 1, 1, 0, 1, 1],
          [0, 1, 1, 0, 1, 1, 0],
          [1, 0, 0, 1, 0, 0, 1],
        ];
      };

      const rows = [makeRow(), makeRow(), makeRow()];
      const cells: FiguralTileSpec[] = rows.flatMap((row) =>
        row.map((bits) => ({ kind: "hex-flower" as const, bits }))
      );
      const [r1, r2, r3] = rows[2];
      const correct = cells[8];

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "hex-flower", bits: r1.map((v, i) => (v !== r2[i] ? 1 : 0)) }, // XOR instead of A \ B
          { kind: "hex-flower", bits: r1.map((v, i) => (v === 1 && r2[i] === 1 ? 1 : 0)) }, // Intersection
          { kind: "hex-flower", bits: r2.map((v, i) => (v === 1 && r1[i] === 0 ? 1 : 0)) }, // B \ A
          { kind: "hex-flower", bits: r3.map((v, idx) => (idx === 0 ? (v ? 0 : 1) : v)) },
        ],
        () => ({ kind: "hex-flower", bits: Array.from({ length: 7 }, () => (Math.random() < 0.5 ? 1 : 0)) })
      );

      return {
        templateId: "hots-mat-hex-diff",
        category: "matriks",
        level: "hots",
        title: "Pengurangan Wilayah Asimetris (Kol 1 \\ Kol 2)",
        prompt: "Perhatikan bagaimana arsiran Kolom 2 memengaruhi Kolom 1 pada roset 7-wilayah untuk menghasilkan Kolom 3.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Kolom 2 bertindak sebagai penghapus: wilayah di Kolom 3 hanya hitam jika hitam di Kolom 1 DAN putih di Kolom 2!",
        explanation: `Operasinya adalah selisih himpunan asimetris (Kol 1 \\ Kol 2): arsiran di Kolom 2 menghapus posisi sama di Kolom 1 tanpa menambah arsiran baru. Di Baris 3 hasilnya adalah kunci ${answer}.`,
        animation: {
          title: "Selisih Wilayah (Kol 1 \\ Kol 2)",
          frames: [
            {
              caption: "Langkah 1: Bandingkan 7 wilayah Kolom 1 dan Kolom 2 (penghapus)",
              tiles: [cells[6], cells[7], { kind: "hex-flower", bits: [0, 0, 0, 0, 0, 0, 0] }],
              operators: ["\\", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
            {
              caption: "Langkah 2: Wilayah hitam ganda (merah) dihapus; hitam unik di Kol 1 (hijau) bertahan",
              tiles: [
                { kind: "hex-flower", bits: r1.map((v, idx) => (v === 0 ? 0 : r2[idx] === 1 ? 3 : 2)) },
                { kind: "hex-flower", bits: r2.map((v, idx) => (v === 0 ? 0 : r1[idx] === 1 ? 3 : 1)) },
                { kind: "hex-flower", bits: r3.map((v) => (v ? 2 : 0)) },
              ],
              operators: ["\\", "="],
              labels: ["Kol 1", "Kol 2", "Bertahan"],
            },
            {
              caption: `Langkah 3: Hasil final Kolom 3 (Kunci: ${answer})`,
              tiles: [cells[6], cells[7], { ...correct, highlight: "emerald" }],
              operators: ["\\", "="],
              labels: ["Kol 1", "Kol 2", "Hasil"],
            },
          ],
        },
      };
    },
  },

  // 15. Matriks 3x3 HOTS: Sintesis Modulo-3 & Takik Sudut XOR
  {
    id: "hots-mat-mod3-notches",
    category: "matriks",
    level: "hots",
    generate() {
      const randGrid = () => [0, 1, 2].map(() => [0, 1, 2].map(() => randInt(0, 2)));
      const randNotches = () => [randInt(0, 1), randInt(0, 1), randInt(0, 1), randInt(0, 1)];

      const makeRow = (): [{ grid: number[][]; notches: number[] }, { grid: number[][]; notches: number[] }, { grid: number[][]; notches: number[] }] => {
        const g1 = randGrid();
        const g2 = randGrid();
        const g3 = g1.map((row, r) => row.map((v, c) => (v + g2[r][c]) % 3));
        const n1 = randNotches();
        const n2 = randNotches();
        const n3 = n1.map((v, i) => (v !== n2[i] ? 1 : 0));
        return [
          { grid: g1, notches: n1 },
          { grid: g2, notches: n2 },
          { grid: g3, notches: n3 },
        ];
      };

      const rows = [makeRow(), makeRow(), makeRow()];
      const cells: FiguralTileSpec[] = rows.flatMap((row) =>
        row.map((st) => ({ kind: "mod3-grid" as const, ...st }))
      );
      const [c1, c2, c3] = rows[2];
      const correct = cells[8];

      const { options, answer } = buildOptions(
        correct,
        [
          { kind: "mod3-grid", grid: c3.grid, notches: c1.notches.map((v, i) => (v || c2.notches[i] ? 1 : 0)) },
          { kind: "mod3-grid", grid: c3.grid, notches: c3.notches.map((v) => (v ? 0 : 1)) },
          { kind: "mod3-grid", grid: c3.grid.map((row) => row.map((v) => (v === 1 ? 2 : v === 2 ? 1 : 0))), notches: c3.notches },
          { kind: "mod3-grid", grid: c3.grid.map((row, r) => row.map((v, c) => (r === 1 && c === 1 ? (v + 1) % 3 : v))), notches: c3.notches },
        ],
        () => ({ kind: "mod3-grid", grid: randGrid(), notches: randNotches() })
      );

      return {
        templateId: "hots-mat-mod3-notches",
        category: "matriks",
        level: "hots",
        title: "Sintesis Modulo-3 & Takik XOR",
        prompt: "Tetapkan nilai Kosong = 0, Hitam = 1, Merah = 2. Temukan aturan penjumlahan titik dan takik sudut untuk mengisi sel ke-9.",
        stimulus: { layout: "matrix", cells: [...cells.slice(0, 8), null] },
        options,
        answer,
        hint: "Titik dihitung dengan (Kol 1 + Kol 2) mod 3 (Merah+Merah = 2+2 = 4 ≡ 1 Hitam; Hitam+Merah = 3 ≡ 0 Kosong). Takik sudut memakai aturan XOR.",
        explanation: `Setiap baris menjumlahkan warna titik modulo 3 dan menerapkan XOR pada takik ke-4 sudut. Pada Baris 3 hasilnya tepat sesuai pilihan ${answer}.`,
        animation: {
          title: "Penjumlahan Titik Mod-3 + Takik XOR",
          frames: [
            {
              caption: "Langkah 1: Baris 3 — Kosong=0, Hitam=1, Merah=2",
              tiles: [cells[6], cells[7], { kind: "mod3-grid", grid: [[0, 0, 0], [0, 0, 0], [0, 0, 0]], notches: [0, 0, 0, 0] }],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Kol 3"],
            },
            {
              caption: "Langkah 2: Hitung titik (Kol 1 + Kol 2) mod 3 ke dalam kisi Kolom 3",
              tiles: [cells[6], cells[7], { kind: "mod3-grid", grid: c3.grid, notches: [0, 0, 0, 0], highlight: "blue" }],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Titik Mod-3"],
            },
            {
              caption: `Langkah 3: Terapkan XOR pada takik sudut (merah=hapus, hijau=simpan) (Kunci: ${answer})`,
              tiles: [
                { kind: "mod3-grid", grid: c1.grid, notches: c1.notches.map((v, i) => (v === 0 ? 0 : c2.notches[i] ? 3 : 2)) },
                { kind: "mod3-grid", grid: c2.grid, notches: c2.notches.map((v, i) => (v === 0 ? 0 : c1.notches[i] ? 3 : 2)) },
                { ...correct, highlight: "emerald" },
              ],
              operators: ["+", "="],
              labels: ["Kol 1", "Kol 2", "Hasil Lengkap"],
            },
          ],
        },
      };
    },
  },
];
