/**
 * Bank Angka Pecahan Istimewa & Generator Soal Prosedural Game Hitung Cepat
 * Dirancang untuk melatih refleks mental math TIU SKD CPNS / Kedinasan.
 *
 * Mencakup 5 kategori kemampuan inti + mode Campuran:
 * 1. conversion  : Pecahan <-> Desimal <-> Persen (termasuk campuran & komplemen)
 * 2. operation   : Operasi cepat pecahan, desimal, persen, trik coret, kurung & grouping
 * 3. algebra     : Trik aljabar (a^2 - b^2, distributif, kuadrat sempurna, kali cepat x25/x125/x99/x11, PLSV)
 * 4. power       : Pangkat, akar kuadrat, akar kubik, akar bersarang, eksponen pecahan & negatif
 * 5. comparison  : Urutan terbesar/terkecil, perbandingan cepat P vs Q, taksiran & rata-rata pivot
 */

export interface BenchmarkFraction {
  id: string;
  num: number;
  den: number;
  fractionStr: string;
  decimal: number;
  decimalStr: string;
  percent: number;
  percentStr: string;
  level: 1 | 2 | 3; // 1: Mudah (2,4,5,10), 2: Menengah (8,20,25,50), 3: Aproksimasi (3,6,7,9,11,12)
  tip: string;
}

export const BENCHMARK_FRACTIONS: BenchmarkFraction[] = [
  // --- LEVEL 1: Sangat Umum & Mudah (Penyebut 2, 4, 5, 10) ---
  {
    id: "1/2",
    num: 1,
    den: 2,
    fractionStr: "1/2",
    decimal: 0.5,
    decimalStr: "0,5",
    percent: 50,
    percentStr: "50%",
    level: 1,
    tip: "1/2 bernilai 0,5 atau 50%.",
  },
  {
    id: "1/4",
    num: 1,
    den: 4,
    fractionStr: "1/4",
    decimal: 0.25,
    decimalStr: "0,25",
    percent: 25,
    percentStr: "25%",
    level: 1,
    tip: "1/4 bernilai 0,25 atau 25%.",
  },
  {
    id: "3/4",
    num: 3,
    den: 4,
    fractionStr: "3/4",
    decimal: 0.75,
    decimalStr: "0,75",
    percent: 75,
    percentStr: "75%",
    level: 1,
    tip: "3/4 adalah 3 × 0,25 = 0,75 atau 75%.",
  },
  {
    id: "1/5",
    num: 1,
    den: 5,
    fractionStr: "1/5",
    decimal: 0.2,
    decimalStr: "0,2",
    percent: 20,
    percentStr: "20%",
    level: 1,
    tip: "1/5 = 2/10 = 0,2 atau 20%.",
  },
  {
    id: "2/5",
    num: 2,
    den: 5,
    fractionStr: "2/5",
    decimal: 0.4,
    decimalStr: "0,4",
    percent: 40,
    percentStr: "40%",
    level: 1,
    tip: "2/5 adalah 2 × 0,2 = 0,4 atau 40%.",
  },
  {
    id: "3/5",
    num: 3,
    den: 5,
    fractionStr: "3/5",
    decimal: 0.6,
    decimalStr: "0,6",
    percent: 60,
    percentStr: "60%",
    level: 1,
    tip: "3/5 adalah 3 × 0,2 = 0,6 atau 60%.",
  },
  {
    id: "4/5",
    num: 4,
    den: 5,
    fractionStr: "4/5",
    decimal: 0.8,
    decimalStr: "0,8",
    percent: 80,
    percentStr: "80%",
    level: 1,
    tip: "4/5 adalah 4 × 0,2 = 0,8 atau 80%.",
  },
  {
    id: "1/10",
    num: 1,
    den: 10,
    fractionStr: "1/10",
    decimal: 0.1,
    decimalStr: "0,1",
    percent: 10,
    percentStr: "10%",
    level: 1,
    tip: "1/10 = 0,1 atau 10%.",
  },
  {
    id: "3/10",
    num: 3,
    den: 10,
    fractionStr: "3/10",
    decimal: 0.3,
    decimalStr: "0,3",
    percent: 30,
    percentStr: "30%",
    level: 1,
    tip: "3/10 = 0,3 atau 30%.",
  },
  {
    id: "7/10",
    num: 7,
    den: 10,
    fractionStr: "7/10",
    decimal: 0.7,
    decimalStr: "0,7",
    percent: 70,
    percentStr: "70%",
    level: 1,
    tip: "7/10 = 0,7 atau 70%.",
  },
  {
    id: "9/10",
    num: 9,
    den: 10,
    fractionStr: "9/10",
    decimal: 0.9,
    decimalStr: "0,9",
    percent: 90,
    percentStr: "90%",
    level: 1,
    tip: "9/10 = 0,9 atau 90%.",
  },

  // --- LEVEL 2: Pecahan Per-8 dan Kelipatan 100 (Maks 3 Desimal) ---
  {
    id: "1/8",
    num: 1,
    den: 8,
    fractionStr: "1/8",
    decimal: 0.125,
    decimalStr: "0,125",
    percent: 12.5,
    percentStr: "12,5%",
    level: 2,
    tip: "1/8 adalah setengah dari 1/4 = 0,125 atau 12,5%.",
  },
  {
    id: "3/8",
    num: 3,
    den: 8,
    fractionStr: "3/8",
    decimal: 0.375,
    decimalStr: "0,375",
    percent: 37.5,
    percentStr: "37,5%",
    level: 2,
    tip: "3/8 = 3 × 0,125 = 0,375 atau 37,5%.",
  },
  {
    id: "5/8",
    num: 5,
    den: 8,
    fractionStr: "5/8",
    decimal: 0.625,
    decimalStr: "0,625",
    percent: 62.5,
    percentStr: "62,5%",
    level: 2,
    tip: "5/8 = 0,5 + 0,125 = 0,625 atau 62,5%.",
  },
  {
    id: "7/8",
    num: 7,
    den: 8,
    fractionStr: "7/8",
    decimal: 0.875,
    decimalStr: "0,875",
    percent: 87.5,
    percentStr: "87,5%",
    level: 2,
    tip: "7/8 = 1 - 0,125 = 0,875 atau 87,5%.",
  },
  {
    id: "1/20",
    num: 1,
    den: 20,
    fractionStr: "1/20",
    decimal: 0.05,
    decimalStr: "0,05",
    percent: 5,
    percentStr: "5%",
    level: 2,
    tip: "1/20 = 5/100 = 0,05 atau 5%.",
  },
  {
    id: "3/20",
    num: 3,
    den: 20,
    fractionStr: "3/20",
    decimal: 0.15,
    decimalStr: "0,15",
    percent: 15,
    percentStr: "15%",
    level: 2,
    tip: "3/20 = 15/100 = 0,15 atau 15%.",
  },
  {
    id: "7/20",
    num: 7,
    den: 20,
    fractionStr: "7/20",
    decimal: 0.35,
    decimalStr: "0,35",
    percent: 35,
    percentStr: "35%",
    level: 2,
    tip: "7/20 = 35/100 = 0,35 atau 35%.",
  },
  {
    id: "9/20",
    num: 9,
    den: 20,
    fractionStr: "9/20",
    decimal: 0.45,
    decimalStr: "0,45",
    percent: 45,
    percentStr: "45%",
    level: 2,
    tip: "9/20 = 45/100 = 0,45 atau 45%.",
  },
  {
    id: "11/20",
    num: 11,
    den: 20,
    fractionStr: "11/20",
    decimal: 0.55,
    decimalStr: "0,55",
    percent: 55,
    percentStr: "55%",
    level: 2,
    tip: "11/20 = 55/100 = 0,55 atau 55%.",
  },
  {
    id: "13/20",
    num: 13,
    den: 20,
    fractionStr: "13/20",
    decimal: 0.65,
    decimalStr: "0,65",
    percent: 65,
    percentStr: "65%",
    level: 2,
    tip: "13/20 = 65/100 = 0,65 atau 65%.",
  },
  {
    id: "17/20",
    num: 17,
    den: 20,
    fractionStr: "17/20",
    decimal: 0.85,
    decimalStr: "0,85",
    percent: 85,
    percentStr: "85%",
    level: 2,
    tip: "17/20 = 85/100 = 0,85 atau 85%.",
  },
  {
    id: "1/25",
    num: 1,
    den: 25,
    fractionStr: "1/25",
    decimal: 0.04,
    decimalStr: "0,04",
    percent: 4,
    percentStr: "4%",
    level: 2,
    tip: "1/25 = 4/100 = 0,04 atau 4%.",
  },
  {
    id: "2/25",
    num: 2,
    den: 25,
    fractionStr: "2/25",
    decimal: 0.08,
    decimalStr: "0,08",
    percent: 8,
    percentStr: "8%",
    level: 2,
    tip: "2/25 = 8/100 = 0,08 atau 8%.",
  },
  {
    id: "3/25",
    num: 3,
    den: 25,
    fractionStr: "3/25",
    decimal: 0.12,
    decimalStr: "0,12",
    percent: 12,
    percentStr: "12%",
    level: 2,
    tip: "3/25 = 12/100 = 0,12 atau 12%.",
  },
  {
    id: "4/25",
    num: 4,
    den: 25,
    fractionStr: "4/25",
    decimal: 0.16,
    decimalStr: "0,16",
    percent: 16,
    percentStr: "16%",
    level: 2,
    tip: "4/25 = 16/100 = 0,16 atau 16%.",
  },
  {
    id: "1/50",
    num: 1,
    den: 50,
    fractionStr: "1/50",
    decimal: 0.02,
    decimalStr: "0,02",
    percent: 2,
    percentStr: "2%",
    level: 2,
    tip: "1/50 = 2/100 = 0,02 atau 2%.",
  },

  // --- LEVEL 3: Pecahan Berulang / Aproksimasi TIU (Maks 3 Desimal) ---
  {
    id: "1/3",
    num: 1,
    den: 3,
    fractionStr: "1/3",
    decimal: 0.333,
    decimalStr: "0,333",
    percent: 33.33,
    percentStr: "33,33%",
    level: 3,
    tip: "1/3 bernilai ~0,333 atau 33,33%.",
  },
  {
    id: "2/3",
    num: 2,
    den: 3,
    fractionStr: "2/3",
    decimal: 0.667,
    decimalStr: "0,667",
    percent: 66.67,
    percentStr: "66,67%",
    level: 3,
    tip: "2/3 = 2 × 0,333... dibulatkan 0,667 atau 66,67%.",
  },
  {
    id: "1/6",
    num: 1,
    den: 6,
    fractionStr: "1/6",
    decimal: 0.167,
    decimalStr: "0,167",
    percent: 16.67,
    percentStr: "16,67%",
    level: 3,
    tip: "1/6 adalah setengah dari 1/3 = 0,167 atau 16,67%.",
  },
  {
    id: "5/6",
    num: 5,
    den: 6,
    fractionStr: "5/6",
    decimal: 0.833,
    decimalStr: "0,833",
    percent: 83.33,
    percentStr: "83,33%",
    level: 3,
    tip: "5/6 = 1 - 1/6 = 0,833 atau 83,33%.",
  },
  {
    id: "1/7",
    num: 1,
    den: 7,
    fractionStr: "1/7",
    decimal: 0.143,
    decimalStr: "0,143",
    percent: 14.29,
    percentStr: "14,29%",
    level: 3,
    tip: "1/7 ≈ 0,143 atau 14,29% (kelipatan 14 & 28).",
  },
  {
    id: "1/9",
    num: 1,
    den: 9,
    fractionStr: "1/9",
    decimal: 0.111,
    decimalStr: "0,111",
    percent: 11.11,
    percentStr: "11,11%",
    level: 3,
    tip: "1/9 = 0,111 atau 11,11% (digit berulang 1).",
  },
  {
    id: "2/9",
    num: 2,
    den: 9,
    fractionStr: "2/9",
    decimal: 0.222,
    decimalStr: "0,222",
    percent: 22.22,
    percentStr: "22,22%",
    level: 3,
    tip: "2/9 = 0,222 atau 22,22% (digit berulang 2).",
  },
  {
    id: "4/9",
    num: 4,
    den: 9,
    fractionStr: "4/9",
    decimal: 0.444,
    decimalStr: "0,444",
    percent: 44.44,
    percentStr: "44,44%",
    level: 3,
    tip: "4/9 = 0,444 atau 44,44% (digit berulang 4).",
  },
  {
    id: "5/9",
    num: 5,
    den: 9,
    fractionStr: "5/9",
    decimal: 0.556,
    decimalStr: "0,556",
    percent: 55.56,
    percentStr: "55,56%",
    level: 3,
    tip: "5/9 = 0,555... dibulatkan 0,556 atau 55,56%.",
  },
  {
    id: "1/11",
    num: 1,
    den: 11,
    fractionStr: "1/11",
    decimal: 0.091,
    decimalStr: "0,091",
    percent: 9.09,
    percentStr: "9,09%",
    level: 3,
    tip: "1/11 ≈ 0,091 atau 9,09% (kelipatan 9 berulang).",
  },
  {
    id: "1/12",
    num: 1,
    den: 12,
    fractionStr: "1/12",
    decimal: 0.083,
    decimalStr: "0,083",
    percent: 8.33,
    percentStr: "8,33%",
    level: 3,
    tip: "1/12 adalah setengah dari 1/6 ≈ 0,083 atau 8,33%.",
  },
  {
    id: "5/12",
    num: 5,
    den: 12,
    fractionStr: "5/12",
    decimal: 0.417,
    decimalStr: "0,417",
    percent: 41.67,
    percentStr: "41,67%",
    level: 3,
    tip: "5/12 = 1/4 + 1/6 ≈ 0,25 + 0,167 = 0,417 atau 41,67%.",
  },
  {
    id: "7/12",
    num: 7,
    den: 12,
    fractionStr: "7/12",
    decimal: 0.583,
    decimalStr: "0,583",
    percent: 58.33,
    percentStr: "58,33%",
    level: 3,
    tip: "7/12 = 1/2 + 1/12 ≈ 0,5 + 0,083 = 0,583 atau 58,33%.",
  },
];

export type GameCategory =
  | "mixed"
  | "conversion"
  | "operation"
  | "algebra"
  | "power"
  | "comparison";

export type GameModeType = "fixed" | "survival";

export interface GameQuestion {
  id: string;
  kind:
    | "conversion"
    | "operation"
    | "algebra"
    | "power"
    | "comparison"
    | "concept"
    | "nominal"
    | "complex"
    | "senilai"
    | "berbalik";
  prompt: string;
  subtext?: string;
  options: string[];
  correctAnswer: string;
  tip: string;
}

// =========================================================================
// INTERNAL UTILITIES & EXACT RATIONAL ARITHMETIC
// =========================================================================

interface Frac {
  n: number;
  d: number;
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function sample<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

function simplifyFrac(n: number, d: number): Frac {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  if (n === 0) return { n: 0, d: 1 };
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

function addFrac(a: Frac, b: Frac): Frac {
  return simplifyFrac(a.n * b.d + b.n * a.d, a.d * b.d);
}

function subFrac(a: Frac, b: Frac): Frac {
  return simplifyFrac(a.n * b.d - b.n * a.d, a.d * b.d);
}

function mulFrac(a: Frac, b: Frac): Frac {
  return simplifyFrac(a.n * b.n, a.d * b.d);
}

function divFrac(a: Frac, b: Frac): Frac {
  return simplifyFrac(a.n * b.d, a.d * b.n);
}

function formatFrac(f: Frac, allowMixed = false): string {
  const s = simplifyFrac(f.n, f.d);
  if (s.d === 1) return formatIdInt(s.n);
  if (allowMixed && Math.abs(s.n) > s.d) {
    const sign = s.n < 0 ? "-" : "";
    const absN = Math.abs(s.n);
    const whole = Math.floor(absN / s.d);
    const rem = absN % s.d;
    return rem === 0 ? `${sign}${whole}` : `${sign}${whole} ${rem}/${s.d}`;
  }
  return `${s.n}/${s.d}`;
}

function formatIdInt(n: number): string {
  const rounded = Math.round(n);
  const absStr = Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return rounded < 0 ? `-${absStr}` : absStr;
}

function formatIdDecimal(num: number, maxDigits = 3): string {
  const factor = 10 ** maxDigits;
  const rounded = Math.round((num + Number.EPSILON) * factor) / factor;
  if (Number.isInteger(rounded)) return formatIdInt(rounded);
  const fixed = rounded
    .toFixed(maxDigits)
    .replace(/\.?0+$/, "");
  const [intPart, decPart] = fixed.split(".");
  const formattedInt = formatIdInt(Number(intPart));
  return decPart ? `${formattedInt},${decPart}` : formattedInt;
}

/**
 * Menghasilkan tag kanonik untuk mencegah dua opsi yang secara matematis ekuivalen
 * (mis. "1/2" dan "2/4", atau "1.000" dan "1000", atau "0,5" dan "0,50")
 */
function optionCanonicalKey(raw: string): string {
  const s = raw.trim();

  // Persen: "50%" atau "12,5%"
  if (/^-?\d[\d.]*(?:,\d+)?%$/.test(s)) {
    const num = Number(s.slice(0, -1).replace(/\./g, "").replace(",", "."));
    if (Number.isFinite(num)) return `pct:${Math.round(num * 10000)}`;
  }

  // Pecahan campuran: "1 3/4"
  const mixedMatch = s.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
  if (mixedMatch) {
    const w = Number(mixedMatch[1]);
    const n = Number(mixedMatch[2]);
    const d = Number(mixedMatch[3]);
    if (d !== 0) {
      const sign = w < 0 ? -1 : 1;
      const val = sign * (Math.abs(w) + n / d);
      return `num:${Math.round(val * 100000)}`;
    }
  }

  // Pecahan biasa: "3/4" atau "-1/2"
  const fracMatch = s.match(/^(-?\d+)\/(\d+)$/);
  if (fracMatch) {
    const n = Number(fracMatch[1]);
    const d = Number(fracMatch[2]);
    if (d !== 0) return `num:${Math.round((n / d) * 100000)}`;
  }

  // Bilangan bulat atau desimal Indonesia: "1.250" atau "0,375"
  if (/^-?\d[\d.]*(?:,\d+)?$/.test(s)) {
    const num = Number(s.replace(/\./g, "").replace(",", "."));
    if (Number.isFinite(num)) return `num:${Math.round(num * 100000)}`;
  }

  return `str:${s.toLowerCase()}`;
}

function makeFourOptions(
  correct: string,
  candidatePool: string[],
  fallbackGenerator?: (offset: number) => string
): string[] {
  const chosen: string[] = [correct];
  const seenKeys = new Set<string>([optionCanonicalKey(correct)]);

  const tryAdd = (cand: string) => {
    const trimmed = cand.trim();
    if (!trimmed) return false;
    const key = optionCanonicalKey(trimmed);
    if (seenKeys.has(key)) return false;
    seenKeys.add(key);
    chosen.push(trimmed);
    return true;
  };

  for (const cand of candidatePool) {
    tryAdd(cand);
    if (chosen.length === 4) break;
  }

  let offset = 1;
  while (chosen.length < 4 && offset < 50) {
    if (fallbackGenerator) {
      tryAdd(fallbackGenerator(offset));
    } else if (correct.endsWith("%")) {
      const base = parseFloat(correct.slice(0, -1).replace(/\./g, "").replace(",", ".")) || 10;
      const step = offset % 2 === 0 ? offset * 5 : -offset * 5;
      const val = base + step;
      if (val > 0) tryAdd(`${formatIdDecimal(val, 2)}%`);
    } else if (correct.includes("/") && !correct.includes(" ")) {
      const [nStr, dStr] = correct.split("/");
      const n = parseInt(nStr, 10);
      const d = parseInt(dStr, 10);
      if (Number.isFinite(n) && Number.isFinite(d) && d > 0) {
        const delta = offset % 2 === 0 ? Math.ceil(offset / 2) : -Math.ceil(offset / 2);
        const newN = n + delta;
        if (newN > 0 && newN !== n) {
          tryAdd(formatFrac({ n: newN, d }));
        } else {
          tryAdd(formatFrac({ n: Math.abs(n) + offset, d: d + 1 }));
        }
      }
    } else if (correct.includes(",")) {
      const base = parseFloat(correct.replace(/\./g, "").replace(",", ".")) || 0.5;
      const step = offset % 2 === 0 ? offset * 0.1 : -offset * 0.05;
      const nextVal = base + step;
      if (nextVal > 0) tryAdd(formatIdDecimal(nextVal, 3));
    } else {
      const cleanInt = parseInt(correct.replace(/\./g, ""), 10);
      if (Number.isFinite(cleanInt)) {
        const stepSize = Math.abs(cleanInt) >= 1000 ? 50 : Math.abs(cleanInt) >= 100 ? 10 : 1;
        const delta = (offset % 2 === 0 ? 1 : -1) * Math.ceil(offset / 2) * stepSize;
        const cand = cleanInt + delta;
        if (cand >= 0 || cleanInt < 0) tryAdd(formatIdInt(cand));
      } else {
        tryAdd(`Opsi ${offset}`);
      }
    }
    offset++;
  }

  return shuffle(chosen.slice(0, 4));
}

function sampleBalancedFraction(exactOnly = false): BenchmarkFraction {
  const source = exactOnly
    ? BENCHMARK_FRACTIONS.filter((b) => [2, 4, 5, 8, 10, 20, 25, 50].includes(b.den))
    : BENCHMARK_FRACTIONS;
  const nonUnit = source.filter((b) => b.num > 1);
  const unit = source.filter((b) => b.num === 1);
  if (Math.random() < 0.62 && nonUnit.length > 0) {
    return sample(nonUnit);
  }
  return sample(unit);
}

// =========================================================================
// 1. KONVERSI & NILAI SETARA (PECAHAN <-> DESIMAL <-> PERSEN)
// =========================================================================

export function generateConversionQuestion(): GameQuestion {
  const roll = Math.random();

  // Pola A (~55%): Konversi langsung 6 arah pecahan istimewa
  if (roll < 0.55) {
    const item = sampleBalancedFraction(false);
    const direction = randInt(1, 6);

    let prompt = "";
    let correct = "";
    let pool: string[] = [];

    if (direction === 1) {
      prompt = `Bentuk desimal dari ${item.fractionStr} adalah ...`;
      correct = item.decimalStr;
      const f1 = formatIdDecimal(item.decimal * 10, 2);
      const f2 = formatIdDecimal(item.num / (item.den + 1), 3);
      pool = shuffle([f1, f2, ...BENCHMARK_FRACTIONS.filter((b) => b.id !== item.id).map((b) => b.decimalStr)]);
    } else if (direction === 2) {
      prompt = `Bentuk persen dari ${item.fractionStr} adalah ...`;
      correct = item.percentStr;
      const f1 = `${formatIdDecimal(item.percent / 10, 2)}%`;
      const f2 = `${formatIdDecimal(item.percent * 2, 2)}%`;
      pool = shuffle([f1, f2, ...BENCHMARK_FRACTIONS.filter((b) => b.id !== item.id).map((b) => b.percentStr)]);
    } else if (direction === 3) {
      prompt = `Bentuk pecahan paling sederhana dari ${item.decimalStr} adalah ...`;
      correct = item.fractionStr;
      const f1 = `${item.num}/${item.den * 2}`;
      const f2 = `${item.num + 1}/${item.den}`;
      pool = shuffle([f1, f2, ...BENCHMARK_FRACTIONS.filter((b) => b.id !== item.id).map((b) => b.fractionStr)]);
    } else if (direction === 4) {
      prompt = `Bentuk persen dari ${item.decimalStr} adalah ...`;
      correct = item.percentStr;
      const f1 = `${formatIdDecimal(item.percent / 10, 2)}%`;
      const f2 = `${formatIdDecimal(item.decimal * 10, 2)}%`;
      pool = shuffle([f1, f2, ...BENCHMARK_FRACTIONS.filter((b) => b.id !== item.id).map((b) => b.percentStr)]);
    } else if (direction === 5) {
      prompt = `Bentuk pecahan paling sederhana dari ${item.percentStr} adalah ...`;
      correct = item.fractionStr;
      const f1 = `${item.num}/${item.den + 2}`;
      pool = shuffle([f1, ...BENCHMARK_FRACTIONS.filter((b) => b.id !== item.id).map((b) => b.fractionStr)]);
    } else {
      prompt = `Bentuk desimal dari ${item.percentStr} adalah ...`;
      correct = item.decimalStr;
      pool = shuffle(BENCHMARK_FRACTIONS.filter((b) => b.id !== item.id).map((b) => b.decimalStr));
    }

    return {
      id: makeId("conv"),
      kind: "conversion",
      prompt,
      subtext: "Konversi Pecahan Istimewa",
      options: makeFourOptions(correct, pool),
      correctAnswer: correct,
      tip: item.tip,
    };
  }

  // Pola B (~20%): Pecahan Campuran <-> Desimal / Persen (> 100%)
  if (roll < 0.75) {
    const exactBase = sample(
      BENCHMARK_FRACTIONS.filter((b) => [2, 4, 5, 8].includes(b.den))
    );
    const whole = randInt(1, 3);
    const mixedStr = `${whole} ${exactBase.fractionStr}`;
    const decVal = whole + exactBase.decimal;
    const decStr = formatIdDecimal(decVal, 3);
    const pctVal = whole * 100 + exactBase.percent;
    const pctStr = `${formatIdDecimal(pctVal, 2)}%`;

    const mode = randInt(1, 3);
    if (mode === 1) {
      return {
        id: makeId("conv"),
        kind: "conversion",
        prompt: `Bentuk desimal dari ${mixedStr} adalah ...`,
        subtext: "Pecahan Campuran ke Desimal",
        options: makeFourOptions(decStr, [
          formatIdDecimal(whole + exactBase.decimal / 10, 3),
          formatIdDecimal(whole - 1 + exactBase.decimal, 3),
          formatIdDecimal(whole + 1 - exactBase.decimal, 3),
          formatIdDecimal(whole + exactBase.decimal + 0.125, 3),
        ]),
        correctAnswer: decStr,
        tip: `Pisahkan bilangan bulat dan pecahan: ${whole} + ${exactBase.fractionStr} = ${whole} + ${exactBase.decimalStr} = ${decStr}.`,
      };
    }
    if (mode === 2) {
      return {
        id: makeId("conv"),
        kind: "conversion",
        prompt: `Bentuk persen dari ${mixedStr} adalah ...`,
        subtext: "Pecahan Campuran ke Persen",
        options: makeFourOptions(pctStr, [
          `${formatIdDecimal(whole * 10 + exactBase.percent, 2)}%`,
          `${formatIdDecimal(pctVal - 25, 2)}%`,
          `${formatIdDecimal(pctVal + 50, 2)}%`,
          `${formatIdDecimal(exactBase.percent, 2)}%`,
        ]),
        correctAnswer: pctStr,
        tip: `Ingat 1 = 100%, jadi ${whole} = ${whole * 100}%. Tambahkan ${exactBase.fractionStr} (${exactBase.percentStr}) = ${pctStr}.`,
      };
    }

    return {
      id: makeId("conv"),
      kind: "conversion",
      prompt: `Bentuk pecahan campuran dari ${pctStr} adalah ...`,
      subtext: "Persen (>100%) ke Pecahan",
      options: makeFourOptions(mixedStr, [
        `${whole} ${exactBase.num}/${exactBase.den * 2}`,
        `${whole + 1} ${exactBase.fractionStr}`,
        `${whole} 1/${exactBase.den}`,
        `${whole} ${Math.max(1, exactBase.den - exactBase.num)}/${exactBase.den}`,
      ]),
      correctAnswer: mixedStr,
      tip: `Pecah ${pctStr} = ${whole * 100}% + ${exactBase.percentStr} = ${whole} + ${exactBase.fractionStr} = ${mixedStr}.`,
    };
  }

  // Pola C (~15%): Penyederhanaan pecahan besar & persen desimal kecil
  if (roll < 0.9) {
    if (Math.random() < 0.5) {
      const base = sample(
        BENCHMARK_FRACTIONS.filter((b) => b.num > 1 && [4, 5, 6, 8, 12].includes(b.den))
      );
      const scale = randInt(3, 9);
      const scaledNum = base.num * scale;
      const scaledDen = base.den * scale;
      return {
        id: makeId("conv"),
        kind: "conversion",
        prompt: `Bentuk paling sederhana dari ${scaledNum}/${scaledDen} adalah ...`,
        subtext: "Penyederhanaan Pecahan",
        options: makeFourOptions(base.fractionStr, [
          `${base.num}/${base.den + 1}`,
          `${Math.max(1, base.num - 1)}/${base.den}`,
          `${base.num + 1}/${base.den}`,
          `${base.num}/${base.den * 2}`,
        ]),
        correctAnswer: base.fractionStr,
        tip: `Bagi pembilang dan penyebut dengan FPB (${scale}): ${scaledNum}÷${scale} / ${scaledDen}÷${scale} = ${base.fractionStr}.`,
      };
    }

    const smallCases = [
      { dec: "0,025", pct: "2,5%", dist: ["25%", "0,25%", "5%"], tip: "Geser koma 2 langkah ke kanan: 0,025 = 2,5% (setara 1/40)." },
      { dec: "0,075", pct: "7,5%", dist: ["75%", "0,75%", "17,5%"], tip: "Geser koma 2 langkah ke kanan: 0,075 = 7,5% (setara 3/40)." },
      { dec: "0,045", pct: "4,5%", dist: ["45%", "0,45%", "4%"], tip: "0,045 × 100% = 4,5%." },
      { dec: "0,0125", pct: "1,25%", dist: ["12,5%", "0,125%", "2,5%"], tip: "0,0125 × 100% = 1,25% (sepersepuluh dari 12,5%)." },
      { dec: "0,0375", pct: "3,75%", dist: ["37,5%", "0,375%", "7,5%"], tip: "0,0375 × 100% = 3,75% (sepersepuluh dari 37,5%)." },
      { dec: "0,005", pct: "0,5%", dist: ["5%", "50%", "0,05%"], tip: "0,005 × 100% = 0,5% (setengah persen)." },
    ];
    const item = sample(smallCases);
    return {
      id: makeId("conv"),
      kind: "conversion",
      prompt: `Bentuk persen dari ${item.dec} adalah ...`,
      subtext: "Desimal Kecil ke Persen",
      options: makeFourOptions(item.pct, item.dist),
      correctAnswer: item.pct,
      tip: item.tip,
    };
  }

  // Pola D (~10%): Komplemen terhadap 1 / 100%
  const base = sample(
    BENCHMARK_FRACTIONS.filter((b) => [4, 5, 8, 10, 20].includes(b.den))
  );
  const compNum = base.den - base.num;
  const compDec = formatIdDecimal(compNum / base.den, 3);
  const compPct = `${formatIdDecimal((compNum / base.den) * 100, 2)}%`;

  if (Math.random() < 0.5) {
    return {
      id: makeId("conv"),
      kind: "conversion",
      prompt: `Nilai desimal dari 1 - ${base.fractionStr} adalah ...`,
      subtext: "Komplemen Pecahan ke Desimal",
      options: makeFourOptions(compDec, [
        base.decimalStr,
        formatIdDecimal(1 - base.decimal / 2, 3),
        formatIdDecimal(compNum / base.den + 0.1, 3),
        formatIdDecimal(Math.max(0.05, compNum / base.den - 0.1), 3),
      ]),
      correctAnswer: compDec,
      tip: `1 - ${base.fractionStr} = ${compNum}/${base.den} = 1 - ${base.decimalStr} = ${compDec}.`,
    };
  }

  return {
    id: makeId("conv"),
    kind: "conversion",
    prompt: `Nilai persen dari 1 - ${base.decimalStr} adalah ...`,
    subtext: "Komplemen Desimal ke Persen",
    options: makeFourOptions(compPct, [
      base.percentStr,
      `${formatIdDecimal(100 - base.percent + 10, 2)}%`,
      `${formatIdDecimal(Math.max(5, 100 - base.percent - 10), 2)}%`,
      `${formatIdDecimal(100 - base.decimal, 2)}%`,
    ]),
    correctAnswer: compPct,
    tip: `1 = 100% dan ${base.decimalStr} = ${base.percentStr}. Maka 100% - ${base.percentStr} = ${compPct}.`,
  };
}

// =========================================================================
// 2. OPERASI HITUNG CEPAT PROSEDURAL (7 SUB-POLA)
// =========================================================================

export function generateOperationQuestion(): GameQuestion {
  const mode = sample([
    "frac_add_sub",
    "frac_cancel",
    "frac_3term",
    "frac_dec",
    "pct_mix",
    "dec_fast",
    "pct_multistep",
  ] as const);

  // 1. Penjumlahan / Pengurangan Pecahan Acak Berbasis KPK Bersih
  if (mode === "frac_add_sub") {
    const denPool = [2, 3, 4, 5, 6, 8, 10, 12];
    let f1: Frac = { n: 1, d: 2 };
    let f2: Frac = { n: 1, d: 3 };
    let isAdd = Math.random() < 0.5;
    let res: Frac = { n: 1, d: 1 };

    for (let tries = 0; tries < 25; tries++) {
      const d1 = sample(denPool);
      const d2 = sample(denPool.filter((d) => d !== d1));
      if (lcm(d1, d2) > 48) continue;
      const n1 = randInt(1, d1 - 1);
      const n2 = randInt(1, d2 - 1);
      if (gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1) continue;

      f1 = { n: n1, d: d1 };
      f2 = { n: n2, d: d2 };
      isAdd = Math.random() < 0.5;
      if (!isAdd && f1.n * f2.d < f2.n * f1.d) {
        const tmp = f1;
        f1 = f2;
        f2 = tmp;
      }
      res = isAdd ? addFrac(f1, f2) : subFrac(f1, f2);
      if (res.n > 0) break;
    }

    const correct = formatFrac(res);
    const op = isAdd ? "+" : "-";
    const common = lcm(f1.d, f2.d);
    const wrongNaiveDen = isAdd ? f1.d + f2.d : Math.max(2, Math.abs(f1.d - f2.d));
    const wrongNaiveNum = isAdd ? f1.n + f2.n : Math.max(1, Math.abs(f1.n - f2.n));

    const distractors = [
      formatFrac({ n: wrongNaiveNum, d: wrongNaiveDen }),
      formatFrac({ n: res.n + 1, d: res.d }),
      formatFrac({ n: Math.max(1, res.n - 1), d: res.d }),
      formatFrac({ n: wrongNaiveNum, d: common }),
    ];

    return {
      id: makeId("op"),
      kind: "operation",
      prompt: `${f1.n}/${f1.d} ${op} ${f2.n}/${f2.d} = ...`,
      subtext: "Operasi Pecahan (KPK)",
      options: makeFourOptions(correct, distractors),
      correctAnswer: correct,
      tip: `Samakan penyebut ke KPK ${common}: (${(f1.n * common) / f1.d} ${op} ${(f2.n * common) / f2.d})/${common} = ${correct}.`,
    };
  }

  // 2. Perkalian / Pembagian & Rantai Trik Coret (2 atau 3 pecahan)
  if (mode === "frac_cancel") {
    const isTriple = Math.random() < 0.45;
    if (isTriple) {
      const candidates = [3, 4, 5, 6, 7, 8, 9, 10, 11];
      const chain = shuffle(candidates).slice(0, 4);
      const f1: Frac = { n: chain[0], d: chain[1] };
      const f2: Frac = { n: chain[1], d: chain[2] };
      const f3: Frac = { n: chain[2], d: chain[3] };
      const res = simplifyFrac(chain[0], chain[3]);
      const correct = formatFrac(res);

      return {
        id: makeId("op"),
        kind: "operation",
        prompt: `${f1.n}/${f1.d} × ${f2.n}/${f2.d} × ${f3.n}/${f3.d} = ...`,
        subtext: "Trik Coret Rantai Pecahan",
        options: makeFourOptions(correct, [
          formatFrac({ n: chain[3], d: chain[0] }),
          formatFrac({ n: res.n + 1, d: res.d }),
          formatFrac({ n: res.n, d: res.d + 1 }),
          formatFrac({ n: Math.max(1, res.n - 1), d: res.d }),
        ]),
        correctAnswer: correct,
        tip: `Coret diagonal ${chain[1]} dan ${chain[2]}, langsung menyisakan ${chain[0]}/${chain[3]} = ${correct}.`,
      };
    }

    const isDiv = Math.random() < 0.45;
    const coprimePairs: Array<[number, number]> = [
      [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5],
      [1, 6], [5, 6], [3, 8], [5, 8], [7, 8], [4, 9], [7, 10],
    ];
    const [n1, d1] = sample(coprimePairs);
    const scaleA = sample([2, 3]);
    const scaleB = sample([2, 3, 4].filter((x) => x !== scaleA));
    const f1 = { n: n1, d: d1 };

    if (isDiv) {
      const f2Base = simplifyFrac(n1 * scaleA, d1 * scaleB);
      const f2 = f2Base.n === f1.n && f2Base.d === f1.d ? { n: n1, d: d1 * 2 } : f2Base;
      const res = divFrac(f1, f2);
      const correct = formatFrac(res);
      const wrongMul = mulFrac(f1, f2);

      return {
        id: makeId("op"),
        kind: "operation",
        prompt: `${f1.n}/${f1.d} ÷ ${f2.n}/${f2.d} = ...`,
        subtext: "Pembagian Pecahan & Coret",
        options: makeFourOptions(correct, [
          formatFrac(wrongMul),
          formatFrac({ n: res.d, d: res.n }),
          formatFrac({ n: res.n + 1, d: res.d }),
          formatFrac({ n: Math.max(1, res.n - 1), d: res.d }),
        ]),
        correctAnswer: correct,
        tip: `Balik pembagi menjadi kali: ${f1.n}/${f1.d} × ${f2.d}/${f2.n}, coret lalu sederhanakan = ${correct}.`,
      };
    }

    const f2 = { n: d1, d: n1 * sample([2, 3]) + 1 };
    const res = mulFrac(f1, f2);
    const correct = formatFrac(res);
    return {
      id: makeId("op"),
      kind: "operation",
      prompt: `${f1.n}/${f1.d} × ${f2.n}/${f2.d} = ...`,
      subtext: "Perkalian Trik Coret",
      options: makeFourOptions(correct, [
        formatFrac({ n: res.n + 1, d: res.d }),
        formatFrac({ n: res.d, d: res.n }),
        formatFrac({ n: Math.max(1, res.n - 1), d: res.d }),
        formatFrac({ n: res.n, d: res.d + 2 }),
      ]),
      correctAnswer: correct,
      tip: `Coret angka ${d1} secara diagonal, tersisa ${f1.n}/${f2.d} = ${correct}.`,
    };
  }

  // 3. Operasi 3-Suku (Prioritas Kali, Kurung x Kelipatan, & Grouping Penyebut Sama)
  if (mode === "frac_3term") {
    const subType = randInt(1, 3);

    if (subType === 1) {
      // Grouping penyebut sama: a/p + b/q + c/p + d/q = integer
      const p = sample([3, 4, 5, 6, 7]);
      const q = sample([4, 5, 6, 8, 9].filter((x) => x !== p));
      const n1 = randInt(1, p - 1);
      const c1 = p * randInt(1, 2) - n1;
      const n2 = randInt(1, q - 1);
      const d2 = q * randInt(1, 2) - n2;
      const ans = (n1 + c1) / p + (n2 + d2) / q;
      const correct = formatIdInt(ans);

      return {
        id: makeId("op"),
        kind: "operation",
        prompt: `${n1}/${p} + ${n2}/${q} + ${c1}/${p} + ${d2}/${q} = ...`,
        subtext: "Trik Grouping Penyebut Sama",
        options: makeFourOptions(correct, [
          formatIdInt(ans + 1),
          formatIdInt(Math.max(1, ans - 1)),
          formatIdInt(ans + 2),
          formatIdDecimal(ans + 0.5, 1),
        ]),
        correctAnswer: correct,
        tip: `Kelompokkan yang berpenyebut sama! (${n1}+${c1})/${p} = ${(n1 + c1) / p}, dan (${n2}+${d2})/${q} = ${(n2 + d2) / q}. Jumlah = ${correct}.`,
      };
    }

    if (subType === 2) {
      // (a/b ± c/d) × k = bilangan bulat
      const d1 = sample([2, 3, 4, 5]);
      const d2 = sample([3, 4, 5, 6].filter((x) => x !== d1));
      let f1: Frac = { n: randInt(1, d1 - 1), d: d1 };
      let f2: Frac = { n: randInt(1, d2 - 1), d: d2 };
      const isAdd = Math.random() < 0.55;
      if (!isAdd && f1.n * f2.d <= f2.n * f1.d) {
        f1 = { n: d1 - 1, d: d1 };
        f2 = { n: 1, d: d2 };
      }
      const inside = isAdd ? addFrac(f1, f2) : subFrac(f1, f2);
      const k = inside.d * randInt(1, 3);
      const ans = inside.n * (k / inside.d);
      const correct = formatIdInt(ans);
      const op = isAdd ? "+" : "-";

      return {
        id: makeId("op"),
        kind: "operation",
        prompt: `(${f1.n}/${f1.d} ${op} ${f2.n}/${f2.d}) × ${k} = ...`,
        subtext: "Distributif / Kurung Pecahan",
        options: makeFourOptions(correct, [
          formatIdInt(ans + k / inside.d),
          formatIdInt(Math.max(1, ans - 2)),
          formatIdInt(ans + 3),
          formatIdInt(Math.round((f1.n * k) / f1.d)),
        ]),
        correctAnswer: correct,
        tip: `Hitung dalam kurung: ${f1.n}/${f1.d} ${op} ${f2.n}/${f2.d} = ${formatFrac(inside)}, lalu kali ${k} = ${correct}.`,
      };
    }

    // Prioritas perkalian: a/b + c/d × e/f (c/d × e/f bisa dicoret)
    const pairs = [
      { a: { n: 1, d: 2 }, b: { n: 2, d: 3 }, c: { n: 3, d: 4 } },
      { a: { n: 1, d: 4 }, b: { n: 3, d: 5 }, c: { n: 5, d: 6 } },
      { a: { n: 2, d: 5 }, b: { n: 3, d: 4 }, c: { n: 2, d: 5 } },
      { a: { n: 3, d: 4 }, b: { n: 1, d: 3 }, c: { n: 3, d: 8 } },
      { a: { n: 1, d: 3 }, b: { n: 4, d: 5 }, c: { n: 5, d: 6 } },
    ];
    const picked = sample(pairs);
    const prod = mulFrac(picked.b, picked.c);
    const res = addFrac(picked.a, prod);
    const correct = formatFrac(res);
    // Jebakan kiri-ke-kanan tanpa prioritas ×
    const trap = mulFrac(addFrac(picked.a, picked.b), picked.c);

    return {
      id: makeId("op"),
      kind: "operation",
      prompt: `${picked.a.n}/${picked.a.d} + ${picked.b.n}/${picked.b.d} × ${picked.c.n}/${picked.c.d} = ...`,
      subtext: "Prioritas Operasi (Kali Dulu)",
      options: makeFourOptions(correct, [
        formatFrac(trap),
        formatFrac({ n: res.n + 1, d: res.d }),
        formatFrac({ n: Math.max(1, res.n - 1), d: res.d }),
        formatFrac({ n: res.n, d: res.d + 1 }),
      ]),
      correctAnswer: correct,
      tip: `Kerjakan perkalian lebih dulu: ${picked.b.n}/${picked.b.d} × ${picked.c.n}/${picked.c.d} = ${formatFrac(prod)}. Lalu ${picked.a.n}/${picked.a.d} + ${formatFrac(prod)} = ${correct}.`,
    };
  }

  // 4. Pecahan [op] Desimal Prosedural
  if (mode === "frac_dec") {
    const exactPool = BENCHMARK_FRACTIONS.filter((b) =>
      [2, 4, 5, 8, 10, 20].includes(b.den)
    );
    const b1 = sample(exactPool);
    const b2 = sample(exactPool.filter((x) => x.id !== b1.id));
    const op = sample(["+", "-", "×", "÷"] as const);

    let left = b1;
    let right = b2;
    if (op === "-" && left.decimal < right.decimal) {
      left = b2;
      right = b1;
    }

    const leftIsFrac = Math.random() < 0.6;
    const leftText = leftIsFrac ? left.fractionStr : left.decimalStr;
    const rightText = leftIsFrac ? right.decimalStr : right.fractionStr;

    const fL: Frac = { n: left.num, d: left.den };
    const fR: Frac = { n: right.num, d: right.den };

    let res: Frac;
    if (op === "+") res = addFrac(fL, fR);
    else if (op === "-") res = subFrac(fL, fR);
    else if (op === "×") res = mulFrac(fL, fR);
    else res = divFrac(fL, fR);

    // Format clean decimal if finite and short, else fraction
    const exactVal = res.n / res.d;
    const decCandidate = formatIdDecimal(exactVal, 3);
    const isCleanDecimal = Math.abs(exactVal * 1000 - Math.round(exactVal * 1000)) < 1e-9;
    const correct = isCleanDecimal ? decCandidate : formatFrac(res);

    return {
      id: makeId("op"),
      kind: "operation",
      prompt: `${leftText} ${op} ${rightText} = ...`,
      subtext: "Campuran Pecahan & Desimal",
      options: makeFourOptions(correct, [
        formatIdDecimal(exactVal + 0.1, 3),
        formatIdDecimal(Math.max(0.05, exactVal - 0.1), 3),
        formatIdDecimal(exactVal + 0.25, 3),
        formatIdDecimal(Math.max(0.02, exactVal / 2), 3),
      ]),
      correctAnswer: correct,
      tip: `Samakan bentuk ke ${isCleanDecimal ? "desimal" : "pecahan"}: ${left.fractionStr} (${left.decimalStr}) ${op} ${right.fractionStr} (${right.decimalStr}) = ${correct}.`,
    };
  }

  // 5. Persen [op] Pecahan / Desimal / Bilangan Bulat (termasuk per-3, per-6, per-8)
  if (mode === "pct_mix") {
    if (Math.random() < 0.5) {
      const pool = BENCHMARK_FRACTIONS.filter(
        (b) => b.num > 1 && [3, 4, 5, 6, 8, 9].includes(b.den)
      );
      const item = sample(pool);
      const k = randInt(2, 9);
      const intOperand = item.den * k;
      const ans = item.num * k;
      const correct = formatIdInt(ans);
      const displayOp = Math.random() < 0.5 ? item.percentStr : item.fractionStr;

      return {
        id: makeId("op"),
        kind: "operation",
        prompt: `${displayOp} × ${intOperand} = ...`,
        subtext: "Persen / Pecahan Istimewa × Bulat",
        options: makeFourOptions(correct, [
          formatIdInt(ans + k),
          formatIdInt(Math.max(1, ans - k)),
          formatIdInt(ans + 2),
          formatIdInt(Math.max(1, intOperand - ans)),
        ]),
        correctAnswer: correct,
        tip: `Ubah ${displayOp} menjadi ${item.fractionStr}. Lalu (${intOperand} ÷ ${item.den}) × ${item.num} = ${k} × ${item.num} = ${correct}.`,
      };
    }

    const exactPool = BENCHMARK_FRACTIONS.filter((b) => [2, 4, 5, 8, 10, 20].includes(b.den));
    let b1 = sample(exactPool);
    let b2 = sample(exactPool.filter((b) => b.id !== b1.id));
    const op = sample(["+", "-"] as const);
    if (op === "-" && b1.percent < b2.percent) {
      const tmp = b1;
      b1 = b2;
      b2 = tmp;
    }
    const ansPct = op === "+" ? b1.percent + b2.percent : b1.percent - b2.percent;
    const correct = `${formatIdDecimal(ansPct, 2)}%`;
    const rightStr = Math.random() < 0.5 ? b2.fractionStr : b2.decimalStr;

    return {
      id: makeId("op"),
      kind: "operation",
      prompt: `${b1.percentStr} ${op} ${rightStr} = ...`,
      subtext: "Operasi Persen Campuran",
      options: makeFourOptions(correct, [
        `${formatIdDecimal(ansPct + 10, 2)}%`,
        `${formatIdDecimal(Math.max(2, ansPct - 10), 2)}%`,
        `${formatIdDecimal(ansPct + 5, 2)}%`,
        `${formatIdDecimal(Math.max(2, ansPct - 5), 2)}%`,
      ]),
      correctAnswer: correct,
      tip: `Ubah ${rightStr} ke persen (${b2.percentStr}). Maka ${b1.percentStr} ${op} ${b2.percentStr} = ${correct}.`,
    };
  }

  // 6. Perkalian & Pembagian Desimal Cepat
  if (mode === "dec_fast") {
    if (Math.random() < 0.55) {
      const multCases = [
        { dec: 0.25, frac: "1/4", den: 4 },
        { dec: 0.5, frac: "1/2", den: 2 },
        { dec: 0.75, frac: "3/4", den: 4 },
        { dec: 1.25, frac: "5/4", den: 4 },
        { dec: 0.125, frac: "1/8", den: 8 },
        { dec: 0.375, frac: "3/8", den: 8 },
        { dec: 0.2, frac: "1/5", den: 5 },
      ];
      const item = sample(multCases);
      const k = randInt(3, 15);
      const intOperand = item.den * k;
      const ans = Math.round(item.dec * intOperand);
      const correct = formatIdInt(ans);

      return {
        id: makeId("op"),
        kind: "operation",
        prompt: `${formatIdDecimal(item.dec, 3)} × ${intOperand} = ...`,
        subtext: "Perkalian Desimal Pakai Pecahan",
        options: makeFourOptions(correct, [
          formatIdInt(ans + k),
          formatIdInt(Math.max(1, ans - k)),
          formatIdInt(ans + 2),
          formatIdInt(ans * 2),
        ]),
        correctAnswer: correct,
        tip: `Ubah ${formatIdDecimal(item.dec, 3)} = ${item.frac}. Maka ${item.frac} × ${intOperand} = ${correct}.`,
      };
    }

    // Pembagian desimal rapi (geser koma): mis. 4,8 ÷ 0,12 = 40
    const divisorBase = sample([3, 4, 6, 8, 9, 12, 15, 25]);
    const quotient = sample([2, 3, 4, 5, 6, 8, 12, 15, 20, 30, 40]);
    const scaleDivisor = sample([10, 100]);
    const dividend = (divisorBase * quotient) / 10;
    const divisor = divisorBase / scaleDivisor;
    const ans = (dividend / divisor);
    const correct = formatIdInt(ans);

    return {
      id: makeId("op"),
      kind: "operation",
      prompt: `${formatIdDecimal(dividend, 2)} ÷ ${formatIdDecimal(divisor, 2)} = ...`,
      subtext: "Pembagian Desimal (Geser Koma)",
      options: makeFourOptions(correct, [
        formatIdInt(ans / 10),
        formatIdInt(ans * 10),
        formatIdInt(ans + 10),
        formatIdInt(Math.max(2, ans - 5)),
      ]),
      correctAnswer: correct,
      tip: `Kalikan kedua bilangan dengan ${scaleDivisor} untuk menghilangkan koma: ${Math.round(dividend * scaleDivisor)} ÷ ${Math.round(divisor * scaleDivisor)} = ${correct}.`,
    };
  }

  // 7. Persen Bertingkat / Penjumlahan 2 Suku Persen
  if (Math.random() < 0.5) {
    const combos = [
      { p1: 20, p2: 50, base: 10, mult: randInt(12, 48) },
      { p1: 25, p2: 40, base: 10, mult: randInt(12, 45) },
      { p1: 10, p2: 30, base: 100, mult: randInt(2, 9) },
      { p1: 50, p2: 30, base: 20, mult: randInt(5, 18) },
      { p1: 20, p2: 25, base: 20, mult: randInt(4, 19) },
    ];
    const picked = sample(combos);
    const n = picked.base * picked.mult;
    const ans = (picked.p1 * picked.p2 * n) / 10000;
    const correct = formatIdInt(ans);

    return {
      id: makeId("op"),
      kind: "operation",
      prompt: `${picked.p1}% × ${picked.p2}% × ${formatIdInt(n)} = ...`,
      subtext: "Persen Berantai",
      options: makeFourOptions(correct, [
        formatIdInt(ans + 10),
        formatIdInt(Math.max(2, ans - 5)),
        formatIdInt(ans * 2),
        formatIdInt(Math.round(((picked.p1 + picked.p2) * n) / 100)),
      ]),
      correctAnswer: correct,
      tip: `Gabungkan persentase dulu: ${picked.p1}% × ${picked.p2}% = ${(picked.p1 * picked.p2) / 100}%. Lalu hitung ${(picked.p1 * picked.p2) / 100}% × ${formatIdInt(n)} = ${correct}.`,
    };
  }

  const pA = sample([10, 20, 25, 50]);
  const pB = sample([10, 20, 25, 50].filter((x) => x !== pA));
  const aVal = randInt(2, 9) * 20;
  const bVal = randInt(2, 9) * 20;
  const ans = (pA * aVal) / 100 + (pB * bVal) / 100;
  const correct = formatIdInt(ans);

  return {
    id: makeId("op"),
    kind: "operation",
    prompt: `${pA}% × ${aVal} + ${pB}% × ${bVal} = ...`,
    subtext: "Kombinasi Persen Cepat",
    options: makeFourOptions(correct, [
      formatIdInt(ans + 5),
      formatIdInt(Math.max(1, ans - 5)),
      formatIdInt(ans + 10),
      formatIdInt(Math.round(((pA + pB) * (aVal + bVal)) / 100)),
    ]),
    correctAnswer: correct,
    tip: `${pA}% × ${aVal} = ${(pA * aVal) / 100}, dan ${pB}% × ${bVal} = ${(pB * bVal) / 100}. Jumlahnya = ${correct}.`,
  };
}

// =========================================================================
// 3. TRIK ALJABAR & KALI CEPAT (5 SUB-POLA)
// =========================================================================

export function generateAlgebraQuestion(): GameQuestion {
  const mode = sample([
    "diff_squares",
    "distributive",
    "perfect_square",
    "fast_mult",
    "linear_eq",
  ] as const);

  // 1. Selisih Kuadrat: a^2 - b^2 = (a + b)(a - b)
  if (mode === "diff_squares") {
    const variant = randInt(1, 2);
    const targetSum = sample([50, 100, 200]);
    const halfSum = targetSum / 2;
    const diffHalf = randInt(2, 9);
    const a = halfSum + diffHalf;
    const b = halfSum - diffHalf;

    if (variant === 1) {
      const ans = targetSum * (a - b);
      const correct = formatIdInt(ans);
      return {
        id: makeId("alg"),
        kind: "algebra",
        prompt: `${a}^2 - ${b}^2 = ...`,
        subtext: "Trik Selisih Kuadrat a² − b²",
        options: makeFourOptions(correct, [
          formatIdInt((a - b) ** 2),
          formatIdInt(ans + targetSum),
          formatIdInt(Math.max(10, ans - targetSum)),
          formatIdInt(targetSum + (a - b)),
        ]),
        correctAnswer: correct,
        tip: `Gunakan a² − b² = (a + b)(a − b) = (${a} + ${b})(${a} − ${b}) = ${targetSum} × ${a - b} = ${correct}.`,
      };
    }

    const divideByDiff = Math.random() < 0.5;
    const divisor = divideByDiff ? a - b : a + b;
    const ans = divideByDiff ? a + b : a - b;
    const correct = formatIdInt(ans);

    return {
      id: makeId("alg"),
      kind: "algebra",
      prompt: `(${a}^2 - ${b}^2) ÷ ${divisor} = ...`,
      subtext: "Penyederhanaan (a² − b²)",
      options: makeFourOptions(correct, [
        formatIdInt(divideByDiff ? a - b : a + b),
        formatIdInt(ans + 10),
        formatIdInt(Math.max(1, ans - 4)),
        formatIdInt(ans + 2),
      ]),
      correctAnswer: correct,
      tip: `Ingat (${a}² − ${b}²) = (${a} + ${b})(${a} − ${b}). Coret faktor ${divisor}, langsung tersisa ${correct}.`,
    };
  }

  // 2. Sifat Distributif: k × a ± k × b = k × (a ± b)
  if (mode === "distributive") {
    const isSub = Math.random() < 0.45;
    const decimalMode = Math.random() < 0.35;

    if (decimalMode) {
      const kList = [0.25, 0.75, 1.25, 1.5, 2.5];
      const k = sample(kList);
      const target = sample([40, 80, 100, 200]);
      const a = isSub ? target + randInt(12, 48) : randInt(15, target - 15);
      const b = isSub ? a - target : target - a;
      const ans = Math.round(k * target);
      const correct = formatIdInt(ans);
      const kStr = formatIdDecimal(k, 2);
      const op = isSub ? "-" : "+";

      return {
        id: makeId("alg"),
        kind: "algebra",
        prompt: `${kStr} × ${a} ${op} ${kStr} × ${b} = ...`,
        subtext: "Faktorisasi Distributif Desimal",
        options: makeFourOptions(correct, [
          formatIdInt(ans + 25),
          formatIdInt(Math.max(5, ans - 25)),
          formatIdInt(ans + 10),
          formatIdInt(Math.round(k * (isSub ? a + b : Math.abs(a - b)))),
        ]),
        correctAnswer: correct,
        tip: `Keluarkan faktor ${kStr}: ${kStr} × (${a} ${op} ${b}) = ${kStr} × ${target} = ${correct}.`,
      };
    }

    const k = randInt(12, 38);
    const target = sample([20, 50, 100, 200]);
    const a = isSub ? target + randInt(14, 65) : randInt(14, target - 14);
    const b = isSub ? a - target : target - a;
    const ans = k * target;
    const correct = formatIdInt(ans);
    const op = isSub ? "-" : "+";

    return {
      id: makeId("alg"),
      kind: "algebra",
      prompt: `${k} × ${a} ${op} ${k} × ${b} = ...`,
      subtext: "Faktorisasi Distributif Cepat",
      options: makeFourOptions(correct, [
        formatIdInt(ans + k * 10),
        formatIdInt(Math.max(10, ans - k * 10)),
        formatIdInt(ans + target),
        formatIdInt(k * (isSub ? a + b : Math.abs(a - b))),
      ]),
      correctAnswer: correct,
      tip: `Keluarkan angka kembar ${k}: ${k} × (${a} ${op} ${b}) = ${k} × ${target} = ${correct}.`,
    };
  }

  // 3. Kuadrat Sempurna (a ± b)^2
  if (mode === "perfect_square") {
    if (Math.random() < 0.55) {
      // Bentuk terurai: a^2 + 2×a×b + b^2 = (a + b)^2 atau minus
      const isAdd = Math.random() < 0.6;
      if (isAdd) {
        const sum = sample([30, 40, 50, 60, 100]);
        const a = randInt(Math.floor(sum * 0.25), Math.floor(sum * 0.75));
        const b = sum - a;
        const ans = sum * sum;
        const correct = formatIdInt(ans);
        return {
          id: makeId("alg"),
          kind: "algebra",
          prompt: `${a}^2 + 2×${a}×${b} + ${b}^2 = ...`,
          subtext: "Identitas Kuadrat (a + b)²",
          options: makeFourOptions(correct, [
            formatIdInt((a - b) ** 2 || ans + 200),
            formatIdInt(ans + 100),
            formatIdInt(Math.max(100, ans - 100)),
            formatIdInt(a * a + b * b),
          ]),
          correctAnswer: correct,
          tip: `Pola a² + 2ab + b² = (a + b)² = (${a} + ${b})² = ${sum}² = ${correct}.`,
        };
      }

      const diff = sample([10, 15, 20, 25, 30]);
      const b = randInt(11, 35);
      const a = b + diff;
      const ans = diff * diff;
      const correct = formatIdInt(ans);
      return {
        id: makeId("alg"),
        kind: "algebra",
        prompt: `${a}^2 - 2×${a}×${b} + ${b}^2 = ...`,
        subtext: "Identitas Kuadrat (a − b)²",
        options: makeFourOptions(correct, [
          formatIdInt(ans + 50),
          formatIdInt(Math.max(25, ans - 50)),
          formatIdInt((a + b) * diff),
          formatIdInt(a * a - b * b),
        ]),
        correctAnswer: correct,
        tip: `Pola a² − 2ab + b² = (a − b)² = (${a} − ${b})² = ${diff}² = ${correct}.`,
      };
    }

    // Kuadrat dekat 50 atau 100: mis. 104^2, 97^2, 53^2, 48^2
    const base = sample([50, 100]);
    const sign = Math.random() < 0.5 ? 1 : -1;
    const d = randInt(1, base === 100 ? 6 : 4);
    const n = base + sign * d;
    const ans = n * n;
    const correct = formatIdInt(ans);

    return {
      id: makeId("alg"),
      kind: "algebra",
      prompt: `${n}^2 = ...`,
      subtext: `Kuadrat Dekat Basis ${base}`,
      options: makeFourOptions(correct, [
        formatIdInt(ans + 20),
        formatIdInt(ans - 20),
        formatIdInt(base * base + sign * d * d),
        formatIdInt(ans + 100),
      ]),
      correctAnswer: correct,
      tip: `(${base} ${sign > 0 ? "+" : "−"} ${d})² = ${base}² ${sign > 0 ? "+" : "−"} 2(${base})(${d}) + ${d}² = ${formatIdInt(base * base)} ${sign > 0 ? "+" : "−"} ${2 * base * d} + ${d * d} = ${correct}.`,
    };
  }

  // 4. Perkalian Kilat (×25, ×125, ×99, ×11, Kuadrat akhiran 5, Puluhan sama satuan jumlah 10)
  if (mode === "fast_mult") {
    const trick = randInt(1, 5);

    if (trick === 1) {
      // × 25 (bagi 4 × 100) atau × 125 (bagi 8 × 1.000)
      if (Math.random() < 0.55) {
        const m = randInt(7, 36);
        const n = 4 * m;
        const ans = m * 100;
        const correct = formatIdInt(ans);
        return {
          id: makeId("alg"),
          kind: "algebra",
          prompt: `${n} × 25 = ...`,
          subtext: "Trik Kali Cepat × 25",
          options: makeFourOptions(correct, [
            formatIdInt(ans + 100),
            formatIdInt(ans - 100),
            formatIdInt(ans + 50),
            formatIdInt(m * 25),
          ]),
          correctAnswer: correct,
          tip: `Trik ×25 = bagi 4 lalu ×100. (${n} ÷ 4) × 100 = ${m} × 100 = ${correct}.`,
        };
      }

      const m = randInt(3, 19);
      const n = 8 * m;
      const ans = m * 1000;
      const correct = formatIdInt(ans);
      return {
        id: makeId("alg"),
        kind: "algebra",
        prompt: `${n} × 125 = ...`,
        subtext: "Trik Kali Cepat × 125",
        options: makeFourOptions(correct, [
          formatIdInt(ans + 1000),
          formatIdInt(ans - 1000),
          formatIdInt(ans + 500),
          formatIdInt(m * 100),
        ]),
        correctAnswer: correct,
        tip: `Trik ×125 = bagi 8 lalu ×1.000. (${n} ÷ 8) × 1.000 = ${m} × 1.000 = ${correct}.`,
      };
    }

    if (trick === 2) {
      // × 99 = ×100 - n
      const n = randInt(14, 88);
      const ans = n * 99;
      const correct = formatIdInt(ans);
      return {
        id: makeId("alg"),
        kind: "algebra",
        prompt: `${n} × 99 = ...`,
        subtext: "Trik Kali Cepat × 99",
        options: makeFourOptions(correct, [
          formatIdInt(n * 100 - 10),
          formatIdInt(ans + n),
          formatIdInt(ans - n),
          formatIdInt(ans + 100),
        ]),
        correctAnswer: correct,
        tip: `Ubah 99 = (100 − 1): (${n} × 100) − ${n} = ${formatIdInt(n * 100)} − ${n} = ${correct}.`,
      };
    }

    if (trick === 3) {
      // × 11 dua digit
      const a = randInt(2, 8);
      const b = randInt(1, 9);
      const n = a * 10 + b;
      const ans = n * 11;
      const correct = formatIdInt(ans);
      return {
        id: makeId("alg"),
        kind: "algebra",
        prompt: `${n} × 11 = ...`,
        subtext: "Trik Kali Cepat × 11",
        options: makeFourOptions(correct, [
          formatIdInt(ans + 10),
          formatIdInt(ans - 10),
          formatIdInt(ans + 11),
          formatIdInt(n * 10 + (a + b)),
        ]),
        correctAnswer: correct,
        tip: `Sisipkan jumlah digit (${a}+${b}=${a + b}) di antara ${a} dan ${b}${a + b >= 10 ? " (simpan 1 ke ratusan)" : ""} = ${correct}.`,
      };
    }

    if (trick === 4) {
      // Kuadrat akhiran 5
      const t = randInt(2, 9);
      const n = t * 10 + 5;
      const ans = n * n;
      const correct = formatIdInt(ans);
      return {
        id: makeId("alg"),
        kind: "algebra",
        prompt: `${n}^2 = ...`,
        subtext: "Kuadrat Angka Akhiran 5",
        options: makeFourOptions(correct, [
          formatIdInt((t * t) * 100 + 25),
          formatIdInt(ans + 100),
          formatIdInt(ans - 100),
          formatIdInt(t * (t + 2) * 100 + 25),
        ]),
        correctAnswer: correct,
        tip: `Digit depan ${t} × (${t}+1) = ${t * (t + 1)}, tempel akhiran 25 di belakang => ${correct}.`,
      };
    }

    // Puluhan sama, satuan berjumlah 10: mis. 43 × 47
    const t = randInt(2, 9);
    const u1 = randInt(1, 4);
    const u2 = 10 - u1;
    const a = t * 10 + u1;
    const b = t * 10 + u2;
    const ans = a * b;
    const correct = formatIdInt(ans);

    return {
      id: makeId("alg"),
      kind: "algebra",
      prompt: `${a} × ${b} = ...`,
      subtext: "Puluhan Sama, Satuan Jumlah 10",
      options: makeFourOptions(correct, [
        formatIdInt(ans + 100),
        formatIdInt(ans - 100),
        formatIdInt(t * t * 100 + u1 * u2),
        formatIdInt(ans + 10),
      ]),
      correctAnswer: correct,
      tip: `Puluhan sama (${t}) & satuan ${u1}+${u2}=10: depan ${t}×${t + 1}=${t * (t + 1)}, belakang ${u1}×${u2}=${String(u1 * u2).padStart(2, "0")} => ${correct}.`,
    };
  }

  // 5. Persamaan Linear & Pecahan Satu Langkah
  const sub = randInt(1, 3);
  if (sub === 1) {
    const f = sample(BENCHMARK_FRACTIONS.filter((b) => b.num > 1 && [3, 4, 5, 6, 8].includes(b.den)));
    const k = randInt(3, 12);
    const rhs = f.num * k;
    const x = f.den * k;
    const correct = formatIdInt(x);

    return {
      id: makeId("alg"),
      kind: "algebra",
      prompt: `Jika ${f.fractionStr} x = ${rhs}, maka x = ...`,
      subtext: "Aljabar Linear Cepat",
      options: makeFourOptions(correct, [
        formatIdInt((rhs * f.num) / 1),
        formatIdInt(x + f.den),
        formatIdInt(Math.max(2, x - f.den)),
        formatIdInt(x + 6),
      ]),
      correctAnswer: correct,
      tip: `x = ${rhs} × (${f.den}/${f.num}) = (${rhs} ÷ ${f.num}) × ${f.den} = ${k} × ${f.den} = ${correct}.`,
    };
  }

  if (sub === 2) {
    const pctFrac = sample(BENCHMARK_FRACTIONS.filter((b) => [4, 5, 8, 10, 20].includes(b.den)));
    const k = randInt(2, 12);
    const rhs = pctFrac.num * k;
    const x = pctFrac.den * k;
    const correct = formatIdInt(x);

    return {
      id: makeId("alg"),
      kind: "algebra",
      prompt: `Jika ${pctFrac.percentStr} dari x adalah ${rhs}, maka x = ...`,
      subtext: "Persen ke Nilai Total",
      options: makeFourOptions(correct, [
        formatIdInt(x + 10),
        formatIdInt(Math.max(4, x - 10)),
        formatIdInt(x * 2),
        formatIdInt(rhs * 2),
      ]),
      correctAnswer: correct,
      tip: `Ingat ${pctFrac.percentStr} = ${pctFrac.fractionStr}. Jadi (${pctFrac.fractionStr})x = ${rhs} => x = ${rhs} × ${pctFrac.den}/${pctFrac.num} = ${correct}.`,
    };
  }

  const coef = randInt(2, 6);
  const xVal = randInt(4, 15);
  const cVal = randInt(3, 12);
  const isPlus = Math.random() < 0.5;
  const rhs = isPlus ? coef * xVal + cVal : coef * xVal - cVal;
  const askMult = sample([2, 3]);
  const ans = askMult * xVal;
  const correct = formatIdInt(ans);

  return {
    id: makeId("alg"),
    kind: "algebra",
    prompt: `Jika ${coef}x ${isPlus ? "+" : "-"} ${cVal} = ${rhs}, maka ${askMult}x = ...`,
    subtext: "Persamaan Linear 1 Variabel",
    options: makeFourOptions(correct, [
      formatIdInt(xVal),
      formatIdInt(ans + askMult),
      formatIdInt(Math.max(2, ans - askMult)),
      formatIdInt(ans + 4),
    ]),
    correctAnswer: correct,
    tip: `${coef}x = ${rhs} ${isPlus ? "−" : "+"} ${cVal} = ${coef * xVal}, sehingga x = ${xVal}. Maka ${askMult}x = ${correct}.`,
  };
}

// =========================================================================
// 4. PANGKAT, AKAR & EKSPONEN (5 SUB-POLA)
// =========================================================================

export function generatePowerQuestion(): GameQuestion {
  const mode = sample([
    "roots_basic",
    "cube_root",
    "nested_root",
    "radical_ops",
    "exponents",
  ] as const);

  // 1. Akar Kuadrat (Bulat, Desimal, Pecahan, atau 4-digit trik digit ekor)
  if (mode === "roots_basic") {
    const sub = randInt(1, 3);

    if (sub === 1) {
      const a = randInt(6, 20);
      const b = randInt(4, 18);
      const isSub = Math.random() < 0.4 && a > b;
      const ans = isSub ? a - b : a + b;
      const correct = formatIdInt(ans);

      return {
        id: makeId("pow"),
        kind: "power",
        prompt: `sqrt(${a * a}) ${isSub ? "-" : "+"} sqrt(${b * b}) = ...`,
        subtext: "Operasi Akar Kuadrat",
        options: makeFourOptions(correct, [
          formatIdInt(ans + 2),
          formatIdInt(Math.max(1, ans - 2)),
          formatIdInt(ans + 4),
          formatIdInt(isSub ? a + b : Math.abs(a - b) || ans + 5),
        ]),
        correctAnswer: correct,
        tip: `√${a * a} = ${a} dan √${b * b} = ${b}. Maka ${a} ${isSub ? "−" : "+"} ${b} = ${correct}.`,
      };
    }

    if (sub === 2) {
      // Akar desimal rapi: sqrt(0,09) + sqrt(0,16) atau sqrt(0,0025)
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      if (Math.random() < 0.5) {
        const ans = (a + b) / 10;
        const correct = formatIdDecimal(ans, 2);
        return {
          id: makeId("pow"),
          kind: "power",
          prompt: `sqrt(${formatIdDecimal((a * a) / 100, 2)}) + sqrt(${formatIdDecimal((b * b) / 100, 2)}) = ...`,
          subtext: "Akar Kuadrat Desimal",
          options: makeFourOptions(correct, [
            formatIdDecimal(ans / 10, 2),
            formatIdDecimal(ans + 0.2, 2),
            formatIdDecimal(Math.max(0.1, ans - 0.2), 2),
            formatIdDecimal((a * a + b * b) / 100, 2),
          ]),
          correctAnswer: correct,
          tip: `2 angka di belakang koma dalam akar menghasilkan 1 angka di belakang koma: ${formatIdDecimal(a / 10, 1)} + ${formatIdDecimal(b / 10, 1)} = ${correct}.`,
        };
      }

      const d = sample([3, 4, 5, 6, 7, 8, 9, 12]);
      const val = (d * d) / 10000;
      const ans = d / 100;
      const correct = formatIdDecimal(ans, 2);
      return {
        id: makeId("pow"),
        kind: "power",
        prompt: `sqrt(${formatIdDecimal(val, 4)}) = ...`,
        subtext: "Akar 4 Angka Belakang Koma",
        options: makeFourOptions(correct, [
          formatIdDecimal(ans * 10, 2),
          formatIdDecimal(ans / 10, 3),
          formatIdDecimal(ans + 0.02, 2),
          formatIdDecimal(Math.max(0.01, ans - 0.02), 2),
        ]),
        correctAnswer: correct,
        tip: `4 angka di belakang koma dalam akar keluar menjadi 2 angka di belakang koma: √${d * d} = ${d} => ${correct}.`,
      };
    }

    // Akar bilangan kuadrat 4 digit (n = 31..69)
    const n = randInt(31, 69);
    const sq = n * n;
    const correct = formatIdInt(n);
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const altOnes = ones === 0 ? 5 : ones === 5 ? 1 : 10 - ones;

    return {
      id: makeId("pow"),
      kind: "power",
      prompt: `sqrt(${sq}) = ...`,
      subtext: "Trik Akar Kuadrat 4 Digit",
      options: makeFourOptions(correct, [
        formatIdInt(tens * 10 + altOnes),
        formatIdInt((tens + 1) * 10 + ones),
        formatIdInt(Math.max(11, (tens - 1) * 10 + ones)),
        formatIdInt(n + 2),
      ]),
      correctAnswer: correct,
      tip: `Pisah 2 digit belakang (${String(sq).slice(-2)}). Depan ${Math.floor(sq / 100)} di antara ${tens}² dan ${tens + 1}² => puluhan ${tens}. Cek satuan ${sq % 10} dan ${tens}×${tens + 1}=${tens * (tens + 1)} => ${correct}.`,
    };
  }

  // 2. Akar Kubik ($\sqrt[3]{...}$)
  if (mode === "cube_root") {
    if (Math.random() < 0.55) {
      const a = randInt(3, 9);
      const b = randInt(2, 8);
      const isSub = Math.random() < 0.4 && a > b;
      const ans = isSub ? a - b : a + b;
      const correct = formatIdInt(ans);
      const op = isSub ? "-" : "+";

      return {
        id: makeId("pow"),
        kind: "power",
        prompt: `$\\sqrt[3]{${a ** 3}} ${op} \\sqrt[3]{${b ** 3}} = ...$`,
        subtext: "Operasi Akar Pangkat Tiga",
        options: makeFourOptions(correct, [
          formatIdInt(ans + 2),
          formatIdInt(Math.max(1, ans - 2)),
          formatIdInt(ans + 1),
          formatIdInt(isSub ? a + b : Math.abs(a - b) || ans + 3),
        ]),
        correctAnswer: correct,
        tip: `∛${a ** 3} = ${a} dan ∛${b ** 3} = ${b}. Maka ${a} ${isSub ? "−" : "+"} ${b} = ${correct}.`,
      };
    }

    const n = randInt(11, 19);
    const cube = n ** 3;
    const correct = formatIdInt(n);
    return {
      id: makeId("pow"),
      kind: "power",
      prompt: `$\\sqrt[3]{${cube}} = ...$`,
      subtext: "Trik Akar Kubik 4 Digit",
      options: makeFourOptions(correct, [
        formatIdInt(n + 1),
        formatIdInt(n - 1),
        formatIdInt(n + 2),
        formatIdInt(20 - (n % 10)),
      ]),
      correctAnswer: correct,
      tip: `Pisah 3 digit belakang! Depan ${Math.floor(cube / 1000)} -> 1³=1, dan satuan ${cube % 10} berpasangan unik dengan ${n % 10} => ${correct}.`,
    };
  }

  // 3. Akar Bersarang (Nested Square Roots -> Exact Integer)
  if (mode === "nested_root") {
    const r = randInt(4, 12);
    const k = randInt(2, Math.min(15, r * r - 1));
    const isSub = Math.random() < 0.4;

    if (!isSub) {
      const outer = r * r - k;
      const inner = k * k;
      const correct = formatIdInt(r);
      return {
        id: makeId("pow"),
        kind: "power",
        prompt: `sqrt(${outer} + sqrt(${inner})) = ...`,
        subtext: "Akar Kuadrat Bersarang",
        options: makeFourOptions(correct, [
          formatIdInt(r + 1),
          formatIdInt(Math.max(1, r - 1)),
          formatIdInt(r + 2),
          formatIdInt(k),
        ]),
        correctAnswer: correct,
        tip: `Hitung dari dalam: √${inner} = ${k}. Lalu √(${outer} + ${k}) = √${r * r} = ${correct}.`,
      };
    }

    const outer = r * r + k;
    const inner = k * k;
    const correct = formatIdInt(r);
    return {
      id: makeId("pow"),
      kind: "power",
      prompt: `sqrt(${outer} - sqrt(${inner})) = ...`,
      subtext: "Akar Kuadrat Bersarang",
      options: makeFourOptions(correct, [
        formatIdInt(r + 1),
        formatIdInt(Math.max(1, r - 1)),
        formatIdInt(r + 2),
        formatIdInt(k),
      ]),
      correctAnswer: correct,
      tip: `Hitung dari dalam: √${inner} = ${k}. Lalu √(${outer} − ${k}) = √${r * r} = ${correct}.`,
    };
  }

  // 4. Perkalian & Pembagian Bentuk Akar
  if (mode === "radical_ops") {
    const k = sample([2, 3, 5, 6, 7]);
    const a = randInt(2, 5);
    const b = randInt(2, 5);
    if (Math.random() < 0.6) {
      const left = a * a * k;
      const right = b * b * k;
      const ans = a * b * k;
      const correct = formatIdInt(ans);

      return {
        id: makeId("pow"),
        kind: "power",
        prompt: `sqrt(${left}) × sqrt(${right}) = ...`,
        subtext: "Perkalian Bentuk Akar",
        options: makeFourOptions(correct, [
          formatIdInt(ans + k),
          formatIdInt(Math.max(2, ans - k)),
          formatIdInt(a * b),
          formatIdInt(ans * 2),
        ]),
        correctAnswer: correct,
        tip: `√(${left}) × √(${right}) = ${a}√${k} × ${b}√${k} = ${a * b} × ${k} = ${correct}.`,
      };
    }

    const left = a * a * b * b * k;
    const right = b * b * k;
    const ans = a;
    const correct = formatIdInt(ans);

    return {
      id: makeId("pow"),
      kind: "power",
      prompt: `sqrt(${left}) ÷ sqrt(${right}) = ...`,
      subtext: "Pembagian Bentuk Akar",
      options: makeFourOptions(correct, [
        formatIdInt(a * k),
        formatIdInt(a * a),
        formatIdInt(a + 1),
        formatIdInt(Math.max(1, a - 1)),
      ]),
      correctAnswer: correct,
      tip: `Gabungkan dalam satu akar: √(${left} ÷ ${right}) = √${a * a} = ${correct}.`,
    };
  }

  // 5. Eksponen Bulat, Pangkat Pecahan, Nol & Negatif
  const sub = randInt(1, 3);
  if (sub === 1) {
    // Pangkat pecahan: 8^(2/3) + sqrt(16), 27^(2/3) + 16^(3/4), 32^(2/5), dll.
    const fracPowers = [
      { base: 8, num: 2, den: 3, val: 4 },
      { base: 16, num: 3, den: 4, val: 8 },
      { base: 27, num: 2, den: 3, val: 9 },
      { base: 32, num: 2, den: 5, val: 4 },
      { base: 32, num: 3, den: 5, val: 8 },
      { base: 64, num: 2, den: 3, val: 16 },
      { base: 125, num: 2, den: 3, val: 25 },
      { base: 81, num: 3, den: 4, val: 27 },
    ];
    const p1 = sample(fracPowers);
    const extraRoot = sample([2, 3, 4, 5, 6]);
    const isAdd = Math.random() < 0.65;
    const ans = isAdd ? p1.val + extraRoot : p1.val - extraRoot;
    if (ans > 0) {
      const correct = formatIdInt(ans);
      const op = isAdd ? "+" : "-";
      return {
        id: makeId("pow"),
        kind: "power",
        prompt: `${p1.base}^(${p1.num}/${p1.den}) ${op} sqrt(${extraRoot * extraRoot}) = ...`,
        subtext: "Eksponen Pangkat Pecahan",
        options: makeFourOptions(correct, [
          formatIdInt(ans + 2),
          formatIdInt(Math.max(1, ans - 2)),
          formatIdInt(isAdd ? p1.val - extraRoot : p1.val + extraRoot),
          formatIdInt(ans + 4),
        ]),
        correctAnswer: correct,
        tip: `${p1.base}^(${p1.num}/${p1.den}) = (akar ke-${p1.den} dari ${p1.base})^${p1.num} = ${p1.val}. Lalu ${p1.val} ${op} ${extraRoot} = ${correct}.`,
      };
    }
  }

  if (sub === 2) {
    // Hukum pangkat: b^e1 × b^e2 ÷ b^e3
    const base = sample([2, 3, 5]);
    const maxExp = base === 2 ? 6 : base === 3 ? 4 : 3;
    const e3 = randInt(1, 3);
    const targetExp = randInt(2, maxExp);
    const totalTop = targetExp + e3;
    const e1 = randInt(1, totalTop - 1);
    const e2 = totalTop - e1;
    const ans = base ** targetExp;
    const correct = formatIdInt(ans);

    return {
      id: makeId("pow"),
      kind: "power",
      prompt: `${base}^${e1} × ${base}^${e2} ÷ ${base}^${e3} = ...`,
      subtext: "Hukum Perkalian/Pembagian Pangkat",
      options: makeFourOptions(correct, [
        formatIdInt(base ** Math.max(1, targetExp - 1)),
        formatIdInt(base ** (targetExp + 1)),
        formatIdInt(ans + base),
        formatIdInt(base * targetExp),
      ]),
      correctAnswer: correct,
      tip: `Basis sama (${base}): pangkatnya ${e1} + ${e2} − ${e3} = ${targetExp}. Jadi ${base}^${targetExp} = ${correct}.`,
    };
  }

  // Pangkat 0 & Pangkat Negatif
  const zeroBase = randInt(2, 9);
  const negPairs = [
    { b: 2, e: 1, val: 0.5, frac: "1/2" },
    { b: 4, e: 1, val: 0.25, frac: "1/4" },
    { b: 5, e: 1, val: 0.2, frac: "1/5" },
    { b: 2, e: 2, val: 0.25, frac: "1/4" },
    { b: 2, e: 3, val: 0.125, frac: "1/8" },
  ];
  const neg = sample(negPairs);
  const ans = 1 + neg.val;
  const correct = formatIdDecimal(ans, 3);

  return {
    id: makeId("pow"),
    kind: "power",
    prompt: `${zeroBase}^0 + ${neg.b}^(-${neg.e}) = ...`,
    subtext: "Pangkat Nol & Negatif",
    options: makeFourOptions(correct, [
      formatIdDecimal(neg.val, 3),
      formatIdDecimal(zeroBase + neg.val, 3),
      formatIdDecimal(1 - neg.val, 3),
      formatIdDecimal(ans + 0.5, 3),
    ]),
    correctAnswer: correct,
    tip: `Bilangan ≠ 0 pangkat 0 selalu 1 (${zeroBase}^0 = 1), sedangkan ${neg.b}^(-${neg.e}) = ${neg.frac} = ${formatIdDecimal(neg.val, 3)}. Total = ${correct}.`,
  };
}

// =========================================================================
// 5. TAKSIRAN, URUTAN & PERBANDINGAN CEPAT P vs Q (4 SUB-POLA)
// =========================================================================

export function generateComparisonQuestion(): GameQuestion {
  const mode = sample([
    "extremum",
    "p_vs_q",
    "approximation",
    "pivot_average",
  ] as const);

  // 1. Cari Terbesar / Terkecil dari 4 Representasi Berbeda
  if (mode === "extremum") {
    const exactPool = BENCHMARK_FRACTIONS.filter((b) =>
      [2, 3, 4, 5, 6, 8, 10].includes(b.den)
    );
    let picked: BenchmarkFraction[] = [];
    for (let tries = 0; tries < 40; tries++) {
      const cands = shuffle(exactPool).slice(0, 4);
      let ok = true;
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          if (Math.abs(cands[i].num / cands[i].den - cands[j].num / cands[j].den) < 0.03) {
            ok = false;
          }
        }
      }
      if (ok) {
        picked = cands;
        break;
      }
    }
    if (picked.length < 4) picked = exactPool.slice(0, 4);

    // Format berbeda agar melatih intuisi lintas representasi
    const formats = shuffle(["frac", "dec", "pct", "frac"] as const);
    const items = picked.map((b, i) => {
      const val = b.num / b.den;
      const label =
        formats[i] === "frac"
          ? b.fractionStr
          : formats[i] === "dec"
            ? b.decimalStr
            : b.percentStr;
      return { b, val, label };
    });

    const askLargest = Math.random() < 0.5;
    const sorted = [...items].sort((x, y) => (askLargest ? y.val - x.val : x.val - y.val));
    const answerItem = sorted[0];

    return {
      id: makeId("cmp"),
      kind: "comparison",
      prompt: `Manakah nilai yang paling ${askLargest ? "BESAR" : "KECIL"}?`,
      subtext: "Perbandingan Lintas Bentuk",
      options: shuffle(items.map((x) => x.label)),
      correctAnswer: answerItem.label,
      tip: `Ubah semua ke desimal/persen: ${items
        .map((i) => `${i.label} = ${i.b.percentStr}`)
        .join(" | ")}. Yang paling ${askLargest ? "besar" : "kecil"} adalah ${answerItem.label}.`,
    };
  }

  // 2. Perbandingan Cepat P vs Q (tanpa "Tidak dapat ditentukan" menjadi kunci)
  if (mode === "p_vs_q") {
    const exactPool = BENCHMARK_FRACTIONS.filter((b) =>
      [3, 4, 5, 6, 8, 10].includes(b.den)
    );
    const b1 = sample(exactPool);
    const b2 = sample(exactPool);
    const k1 = randInt(2, 8);
    const k2 = randInt(2, 8);
    const n1 = b1.den * k1;
    const n2 = b2.den * k2;
    const valP = b1.num * k1;
    const valQ = b2.num * k2;

    const pLeft = Math.random() < 0.5 ? b1.fractionStr : b1.percentStr;
    const qLeft = Math.random() < 0.5 ? b2.fractionStr : b2.percentStr;
    const correct = valP > valQ ? "P > Q" : valP < valQ ? "P < Q" : "P = Q";

    return {
      id: makeId("cmp"),
      kind: "comparison",
      prompt: `Diketahui P = ${pLeft} × ${n1} dan Q = ${qLeft} × ${n2}. Hubungan P dan Q adalah ...`,
      subtext: "Perbandingan Cepat P vs Q",
      options: ["P > Q", "P < Q", "P = Q", "Tidak dapat ditentukan"],
      correctAnswer: correct,
      tip: `P = ${b1.fractionStr} × ${n1} = ${valP}, sedangkan Q = ${b2.fractionStr} × ${n2} = ${valQ}. Maka ${correct}.`,
    };
  }

  // 3. Taksiran / Aproksimasi Cepat TIU
  if (mode === "approximation") {
    const templates = [
      () => {
        const k = randInt(4, 15);
        const exactApprox = k;
        const noisyN = 3 * k + sample([-1, 1, 2]);
        const pct = sample(["33,33%", "0,334"]);
        return {
          prompt: `Hasil paling mendekati dari ${pct} × ${noisyN} adalah ...`,
          ans: exactApprox,
          tip: `Taksir ${pct} ≈ 1/3 dan ${noisyN} ≈ ${3 * k}. Jadi 1/3 × ${3 * k} = ${exactApprox}.`,
        };
      },
      () => {
        const k = randInt(3, 12);
        const exactApprox = k;
        const noisyN = 8 * k + sample([-2, -1, 1, 2]);
        const op = sample(["12,5%", "0,126"]);
        return {
          prompt: `Hasil paling mendekati dari ${op} × ${noisyN} adalah ...`,
          ans: exactApprox,
          tip: `Taksir ${op} ≈ 1/8 dan ${noisyN} ≈ ${8 * k}. Jadi 1/8 × ${8 * k} = ${exactApprox}.`,
        };
      },
      () => {
        const k = randInt(4, 16);
        const exactApprox = 2 * k;
        const noisyN = 3 * k + sample([-1, 1]);
        const op = sample(["66,67%", "0,665"]);
        return {
          prompt: `Hasil paling mendekati dari ${op} × ${noisyN} adalah ...`,
          ans: exactApprox,
          tip: `Taksir ${op} ≈ 2/3 dan ${noisyN} ≈ ${3 * k}. Jadi 2/3 × ${3 * k} = ${exactApprox}.`,
        };
      },
      () => {
        const halfBase = randInt(15, 70);
        const exactApprox = halfBase;
        const noisyN = 2 * halfBase + sample([-1, 1, 2]);
        const pct = sample(["49,8%", "50,2%"]);
        return {
          prompt: `Hasil paling mendekati dari ${pct} × ${noisyN} adalah ...`,
          ans: exactApprox,
          tip: `Bulatkan ${pct} ≈ 50% (setengah) dan ${noisyN} ≈ ${2 * halfBase}. Setengahnya = ${exactApprox}.`,
        };
      },
      () => {
        const k = randInt(3, 12);
        const exactApprox = 3 * k;
        const noisyN = 8 * k + sample([-1, 1]);
        return {
          prompt: `Hasil paling mendekati dari 37,5% × ${noisyN} adalah ...`,
          ans: exactApprox,
          tip: `Ingat 37,5% = 3/8 dan bulatkan ${noisyN} ≈ ${8 * k}. Maka 3/8 × ${8 * k} = ${exactApprox}.`,
        };
      },
    ];

    const built = sample(templates)();
    const step = Math.max(5, Math.round(built.ans * 0.25));
    const correct = formatIdInt(built.ans);

    return {
      id: makeId("cmp"),
      kind: "comparison",
      prompt: built.prompt,
      subtext: "Taksiran Angka Istimewa",
      options: makeFourOptions(correct, [
        formatIdInt(built.ans + step),
        formatIdInt(Math.max(1, built.ans - step)),
        formatIdInt(built.ans + step * 2),
        formatIdInt(Math.max(2, Math.round(built.ans * 1.5))),
      ]),
      correctAnswer: correct,
      tip: built.tip,
    };
  }

  // 4. Rata-rata Pivot & Penjumlahan Cepat Berpasangan
  if (Math.random() < 0.5) {
    const pivot = sample([30, 40, 50, 60, 75, 80, 100, 120]);
    const d1 = randInt(2, 9);
    const d2 = randInt(1, 7);
    const deltaMean = sample([-2, -1, 0, 1, 2]);
    const nums = shuffle([
      pivot - d1,
      pivot + d1,
      pivot - d2,
      pivot + d2,
      pivot + deltaMean * 5,
    ]);
    const ans = pivot + deltaMean;
    const correct = formatIdInt(ans);

    return {
      id: makeId("cmp"),
      kind: "comparison",
      prompt: `Rata-rata dari ${nums.join(", ")} adalah ...`,
      subtext: "Trik Rata-rata Pivot",
      options: makeFourOptions(correct, [
        formatIdInt(ans + 2),
        formatIdInt(Math.max(1, ans - 2)),
        formatIdInt(ans + 4),
        formatIdInt(pivot + 5),
      ]),
      correctAnswer: correct,
      tip: `Ambil titik tengah ${pivot}, selisihnya saling menghilangkan kecuali (${deltaMean * 5}) ÷ 5 = ${deltaMean}. Jadi rata-rata = ${pivot} + (${deltaMean}) = ${correct}.`,
    };
  }

  const base = sample([100, 200, 250, 300, 500]);
  const e1 = randInt(1, 7);
  const e2 = randInt(1, 7);
  const nums = shuffle([base - e1, base + e1, base - e2, base + e2]);
  const ans = base * 4;
  const correct = formatIdInt(ans);

  return {
    id: makeId("cmp"),
    kind: "comparison",
    prompt: `${nums.join(" + ")} = ...`,
    subtext: "Penjumlahan Cepat Berpasangan",
    options: makeFourOptions(correct, [
      formatIdInt(ans + 10),
      formatIdInt(ans - 10),
      formatIdInt(ans + 20),
      formatIdInt(ans - 20),
    ]),
    correctAnswer: correct,
    tip: `Pasangkan mendekati ${base}: (${base - e1}+${base + e1}) + (${base - e2}+${base + e2}) = ${2 * base} + ${2 * base} = ${correct}.`,
  };
}

/**
 * Menghasilkan satu soal acak berdasarkan kategori
 */
export function generateQuestion(
  category: GameCategory,
  questionNumber?: number
): GameQuestion {
  if (category === "conversion") return generateConversionQuestion();
  if (category === "operation") return generateOperationQuestion();
  if (category === "algebra") return generateAlgebraQuestion();
  if (category === "power") return generatePowerQuestion();
  if (category === "comparison") return generateComparisonQuestion();

  // Mixed: pada awal permainan beri porsi konversi/operasi sedikit lebih ramah, lalu merata ke seluruh 5 tipe
  if (questionNumber && questionNumber <= 2) {
    return Math.random() < 0.5 ? generateConversionQuestion() : generateOperationQuestion();
  }

  const generators = [
    generateConversionQuestion,
    generateOperationQuestion,
    generateAlgebraQuestion,
    generatePowerQuestion,
    generateComparisonQuestion,
  ];
  return sample(generators)();
}

/**
 * Menghasilkan sekumpulan soal unik untuk mode jumlah soal.
 * Untuk mode "mixed", memastikan seluruh 5 tipe soal terwakili merata.
 */
export function generateQuestionSet(
  category: GameCategory,
  count: number
): GameQuestion[] {
  const list: GameQuestion[] = [];
  const seenPrompts = new Set<string>();

  if (category === "mixed") {
    const orderedKinds: GameCategory[] = shuffle([
      "conversion",
      "operation",
      "algebra",
      "power",
      "comparison",
    ]);

    for (let i = 0; i < count; i++) {
      const targetCat = orderedKinds[i % orderedKinds.length];
      let added = false;
      for (let tries = 0; tries < 12; tries++) {
        const q = generateQuestion(targetCat, i + 1);
        if (!seenPrompts.has(q.prompt)) {
          seenPrompts.add(q.prompt);
          list.push(q);
          added = true;
          break;
        }
      }
      if (!added) {
        list.push(generateQuestion(targetCat, i + 1));
      }
    }
    return shuffle(list);
  }

  let attempts = 0;
  while (list.length < count && attempts < count * 10) {
    attempts++;
    const q = generateQuestion(category, list.length + 1);
    if (!seenPrompts.has(q.prompt)) {
      seenPrompts.add(q.prompt);
      list.push(q);
    }
  }

  while (list.length < count) {
    list.push(generateQuestion(category, list.length + 1));
  }

  return list;
}

/**
 * Menghitung batas waktu dinamis per soal pada mode SURVIVAL.
 * Dimulai dari 45 detik di awal, lalu berkurang bertahap seiring bertambahnya nomor soal,
 * hingga tercepat mentok di 5 detik.
 */
export function getSurvivalTimeLimit(questionNumber: number): number {
  if (questionNumber <= 1) return 45;
  const calculated = Math.round(45 - (questionNumber - 1) * 2.2);
  return Math.max(5, calculated);
}
