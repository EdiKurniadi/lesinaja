import type {
  FiguralCategory,
  FiguralConcreteLevel,
  FiguralGameMode,
  FiguralLevel,
  FiguralQuestion,
  FiguralTemplateDef,
} from "./figural-types";
import { HOTS_TEMPLATES } from "./figural-gen-hots";
import { MUDAH_TEMPLATES } from "./figural-gen-mudah";
import { SEDANG_TEMPLATES } from "./figural-gen-sedang";
import { pick } from "./figural-utils";

export const FIGURAL_TEMPLATES: FiguralTemplateDef[] = [
  ...MUDAH_TEMPLATES,
  ...SEDANG_TEMPLATES,
  ...HOTS_TEMPLATES,
];

let questionSequence = 0;

export function getTemplateCounts(): Record<FiguralConcreteLevel, number> {
  return {
    mudah: MUDAH_TEMPLATES.length,
    sedang: SEDANG_TEMPLATES.length,
    hots: HOTS_TEMPLATES.length,
  };
}

export function resolveMixedLevel(questionNum: number): FiguralConcreteLevel {
  if (questionNum <= 4) return "mudah";
  if (questionNum <= 9) return "sedang";
  if (questionNum <= 14) return questionNum % 2 === 0 ? "hots" : "sedang";
  return "hots";
}

export function generateFiguralQuestion(
  category: FiguralCategory,
  level: FiguralLevel,
  questionNum = 1,
  recentTemplateIds: string[] = []
): FiguralQuestion {
  const targetLevel: FiguralConcreteLevel =
    level === "mixed" ? resolveMixedLevel(questionNum) : level;

  const pool = FIGURAL_TEMPLATES.filter((t) => {
    const matchLevel = t.level === targetLevel;
    const matchCat = category === "mixed" || t.category === category;
    return matchLevel && matchCat;
  });

  const nonRecent = pool.filter((t) => !recentTemplateIds.includes(t.id));
  const candidates = nonRecent.length > 0 ? nonRecent : pool;
  const chosen = pick(candidates);

  questionSequence += 1;
  const generated = chosen.generate();

  return {
    ...generated,
    id: `fig-${Date.now().toString(36)}-${questionSequence}-${chosen.id}`,
  };
}

export function generateFiguralSet(
  category: FiguralCategory,
  level: FiguralLevel,
  count: number
): FiguralQuestion[] {
  const result: FiguralQuestion[] = [];
  const recent: string[] = [];
  const windowSize = category === "mixed" ? 6 : 4;

  for (let i = 1; i <= count; i++) {
    const q = generateFiguralQuestion(category, level, i, recent);
    result.push(q);
    recent.push(q.templateId);
    if (recent.length > windowSize) recent.shift();
  }

  return result;
}

export function getFiguralSurvivalTimeLimit(
  level: FiguralConcreteLevel,
  questionNum: number
): number {
  const base = level === "mudah" ? 35 : level === "sedang" ? 50 : 70;
  const decay = Math.min(18, Math.floor((questionNum - 1) / 3) * 2);
  return Math.max(20, base - decay);
}

export function calculateFiguralScore(params: {
  level: FiguralConcreteLevel;
  mode: FiguralGameMode;
  streak: number;
  usedHint: boolean;
  remainingRatio: number; // 0..1
}): number {
  const levelBase = params.level === "mudah" ? 100 : params.level === "sedang" ? 150 : 220;
  const speedBonus = Math.round(Math.max(0, Math.min(1, params.remainingRatio)) * 60);
  const streakBonus = params.mode === "survival" ? Math.min(100, params.streak * 15) : Math.min(60, params.streak * 10);
  const raw = levelBase + speedBonus + streakBonus;
  return params.usedHint ? Math.round(raw * 0.75) : raw;
}
