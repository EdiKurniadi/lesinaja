import type { ActiveSession, AttemptResult, Category, Question } from "./types";

export type ExtraPackageKind = "tryout" | "drill";

export interface ExtraPackageMeta {
  id: string;
  slug: string;
  kind: ExtraPackageKind;
  title: string;
  series: string;
  category: Category | "ALL";
  topic: string;
  sequence: number;
  questionCount: number;
  durationMinutes: number;
  hasAnswerKey: boolean;
  hasExplanation: boolean;
  hasImages: boolean;
  subjects: string[];
  composition: Record<Category, number>;
}

export interface ExtraQuestion extends Question {
  number: number;
  hasKey: boolean;
  keyAnswer?: string;
}

export interface ExtraPackageData {
  meta: ExtraPackageMeta;
  questions: ExtraQuestion[];
}

export interface ExtraSeriesFacet {
  name: string;
  count: number;
}

export interface ExtraTopicFacet {
  topic: string;
  count: number;
}

export interface ExtraCatalogIndex {
  generatedAt: string;
  stats: {
    totalPackages: number;
    tryoutCount: number;
    drillCount: number;
    totalQuestions: number;
    withAnswerKeyCount: number;
  };
  tryoutSeries: ExtraSeriesFacet[];
  drillTopicsByCategory: Record<Category, ExtraTopicFacet[]>;
  packages: ExtraPackageMeta[];
}

export interface ExtraActiveSession extends ActiveSession {
  extraKind: ExtraPackageKind;
  packageSlug: string;
  packageTitle: string;
  untimed?: boolean;
}

export interface ExtraAttemptRecord {
  id: string;
  packageId: string;
  packageSlug: string;
  packageTitle: string;
  kind: ExtraPackageKind;
  hasAnswerKey: boolean;
  startedAt: number;
  completedAt: number;
  durationSeconds: number;
  answeredCount: number;
  totalQuestions: number;
  answers: Record<string, string>;
  attemptResult?: AttemptResult;
}

export interface ExtraStorageState {
  version: 1;
  activeSession: ExtraActiveSession | null;
  history: ExtraAttemptRecord[];
  bookmarks: string[];
  unlockedAll?: boolean;
  updatedAt: number;
}
