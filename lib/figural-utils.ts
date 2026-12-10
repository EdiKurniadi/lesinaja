import type {
  FiguralOptionItem,
  FiguralOptionKey,
  FiguralTileSpec,
} from "./figural-types";

const OPTION_KEYS: FiguralOptionKey[] = ["A", "B", "C", "D", "E"];

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickDistinct<T>(arr: readonly T[], count: number): T[] {
  return shuffle(arr).slice(0, count);
}

export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/**
 * Normalizes transient animation/highlight fields so visual equality
 * between the correct option and candidate distractors is checked accurately.
 */
export function tileFingerprint(spec: FiguralTileSpec): string {
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(spec)) {
    if (
      k === "highlight" ||
      k === "cellBorders" ||
      k === "lineColors" ||
      k === "highlightLines" ||
      k === "highlightIdx" ||
      k === "highlightPart" ||
      k === "highlightWire" ||
      k === "showSplits" ||
      k === "shadedBlue" ||
      k === "shadedEmerald" ||
      k === "dashedEdges" ||
      k === "fadeEdges" ||
      k === "bounceWall" ||
      k === "trail" ||
      k === "showNums" ||
      k === "vec2" ||
      k === "vec1Shift" ||
      k === "showResult" ||
      k === "chainPerm" ||
      k === "rotGridDeg"
    ) {
      continue;
    }
    if (v === undefined) continue;
    if (k === "rot" || k === "deg" || k === "blackDeg" || k === "redDeg" || k === "rotDeg" || k === "centerRot") {
      clean[k] = mod(Number(v), 360);
    } else if (k === "edges" && Array.isArray(v)) {
      const normalized = v
        .map((pair) => {
          const [a, b] = pair as [number, number];
          return a < b ? `${a}-${b}` : `${b}-${a}`;
        })
        .sort();
      clean[k] = normalized;
    } else if (k === "lines" && Array.isArray(v)) {
      clean[k] = [...v].sort();
    } else if (k === "corners" && Array.isArray(v)) {
      clean[k] = [...v].sort((a, b) => a - b);
    } else if (k === "shaded" && Array.isArray(v)) {
      clean[k] = [...v].sort((a, b) => a - b);
    } else if (k === "dots" && spec.kind === "xor-cell" && Array.isArray(v)) {
      clean[k] = [...v]
        .map((d) => `${d.pos}:${d.black ? 1 : 0}`)
        .sort();
    } else if (k === "bits" && spec.kind === "hex-flower" && Array.isArray(v)) {
      clean[k] = v.map((b) => (b > 0 ? 1 : 0));
    } else if (k === "notches" && spec.kind === "mod3-grid" && Array.isArray(v)) {
      clean[k] = v.map((b) => (b > 0 ? 1 : 0));
    } else {
      clean[k] = v;
    }
  }
  return JSON.stringify(clean);
}

/**
 * Builds 5 strictly unique options (A–E) from the correct spec and distractor candidates.
 * If candidates contain duplicates, tries random mutations via optional fallbackFactory.
 */
export function buildOptions(
  correct: FiguralTileSpec,
  candidates: FiguralTileSpec[],
  fallbackFactory?: () => FiguralTileSpec
): { options: FiguralOptionItem[]; answer: FiguralOptionKey } {
  const seen = new Set<string>([tileFingerprint(correct)]);
  const chosenDistractors: FiguralTileSpec[] = [];

  for (const cand of candidates) {
    if (chosenDistractors.length >= 4) break;
    const fp = tileFingerprint(cand);
    if (!seen.has(fp)) {
      seen.add(fp);
      chosenDistractors.push(cand);
    }
  }

  let guard = 0;
  while (chosenDistractors.length < 4 && fallbackFactory && guard < 60) {
    guard++;
    const cand = fallbackFactory();
    const fp = tileFingerprint(cand);
    if (!seen.has(fp)) {
      seen.add(fp);
      chosenDistractors.push(cand);
    }
  }

  const combined: { spec: FiguralTileSpec; isCorrect: boolean }[] = [
    { spec: correct, isCorrect: true },
    ...chosenDistractors.slice(0, 4).map((spec) => ({ spec, isCorrect: false })),
  ];

  const mixed = shuffle(combined);
  let answer: FiguralOptionKey = "A";
  const options: FiguralOptionItem[] = mixed.map((item, idx) => {
    const key = OPTION_KEYS[idx];
    if (item.isCorrect) answer = key;
    return { key, spec: item.spec };
  });

  return { options, answer };
}
