"use client";

import { useEffect, useState } from "react";
import type {
  ExtraActiveSession,
  ExtraAttemptRecord,
  ExtraCatalogIndex,
  ExtraPackageData,
  ExtraStorageState,
} from "./extra-types";

export const EXTRA_STORAGE_KEY = "lesinaja.extra.v1";
export const EXTRA_STATE_EVENT = "lesinaja:extra-state-change";

export function createDefaultExtraState(): ExtraStorageState {
  return {
    version: 1,
    activeSession: null,
    history: [],
    bookmarks: [],
    unlockedAll: false,
    updatedAt: 0,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function validExtraSession(value: unknown): value is ExtraActiveSession {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    (value.kind === "drill" || value.kind === "tryout") &&
    (value.extraKind === "drill" || value.extraKind === "tryout") &&
    typeof value.packageSlug === "string" &&
    typeof value.packageTitle === "string" &&
    Array.isArray(value.questionIds) &&
    value.questionIds.every((id) => typeof id === "string") &&
    isRecord(value.answers) &&
    Object.values(value.answers).every((ans) => typeof ans === "string") &&
    Array.isArray(value.flagged) &&
    value.flagged.every((id) => typeof id === "string") &&
    typeof value.currentIndex === "number" &&
    typeof value.startedAt === "number" &&
    (value.deadlineAt === undefined || typeof value.deadlineAt === "number")
  );
}

function validExtraAttempt(value: unknown): value is ExtraAttemptRecord {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.packageId === "string" &&
    typeof value.packageSlug === "string" &&
    typeof value.packageTitle === "string" &&
    (value.kind === "drill" || value.kind === "tryout") &&
    typeof value.hasAnswerKey === "boolean" &&
    typeof value.startedAt === "number" &&
    typeof value.completedAt === "number" &&
    typeof value.durationSeconds === "number" &&
    typeof value.answeredCount === "number" &&
    typeof value.totalQuestions === "number" &&
    isRecord(value.answers)
  );
}

function sanitizeExtraState(value: unknown): ExtraStorageState {
  if (!value || typeof value !== "object") return createDefaultExtraState();
  const input = value as Partial<ExtraStorageState>;
  return {
    version: 1,
    activeSession: validExtraSession(input.activeSession) ? input.activeSession : null,
    history: Array.isArray(input.history) ? input.history.filter(validExtraAttempt).slice(0, 120) : [],
    bookmarks: Array.isArray(input.bookmarks)
      ? input.bookmarks.filter((item): item is string => typeof item === "string")
      : [],
    unlockedAll: Boolean(input.unlockedAll),
    updatedAt: typeof input.updatedAt === "number" ? input.updatedAt : Date.now(),
  };
}

export function readExtraState(): ExtraStorageState {
  if (typeof window === "undefined") return createDefaultExtraState();
  try {
    const raw = window.localStorage.getItem(EXTRA_STORAGE_KEY);
    if (!raw) return createDefaultExtraState();
    return sanitizeExtraState(JSON.parse(raw));
  } catch {
    return createDefaultExtraState();
  }
}

export function writeExtraState(state: ExtraStorageState): ExtraStorageState {
  const next: ExtraStorageState = { ...state, version: 1, updatedAt: Date.now() };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(EXTRA_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota or private-mode errors
    }
    window.dispatchEvent(new CustomEvent(EXTRA_STATE_EVENT, { detail: next }));
  }
  return next;
}

export function updateExtraState(
  updater: (state: ExtraStorageState) => ExtraStorageState
): ExtraStorageState {
  return writeExtraState(updater(readExtraState()));
}

export function useExtraState(): ExtraStorageState {
  const [state, setState] = useState<ExtraStorageState>(createDefaultExtraState);

  useEffect(() => {
    const initialSync = window.setTimeout(() => setState(readExtraState()), 0);
    const sync = () => setState(readExtraState());
    const custom = (event: Event) => {
      const detail = (event as CustomEvent<ExtraStorageState | undefined>).detail;
      setState(detail ?? readExtraState());
    };
    window.addEventListener("storage", sync);
    window.addEventListener(EXTRA_STATE_EVENT, custom);
    return () => {
      window.clearTimeout(initialSync);
      window.removeEventListener("storage", sync);
      window.removeEventListener(EXTRA_STATE_EVENT, custom);
    };
  }, []);

  return state;
}

let catalogCache: ExtraCatalogIndex | null = null;
let catalogPromise: Promise<ExtraCatalogIndex> | null = null;
const packageCache = new Map<string, ExtraPackageData>();

export async function fetchExtraCatalog(): Promise<ExtraCatalogIndex> {
  if (catalogCache) return catalogCache;
  if (!catalogPromise) {
    catalogPromise = fetch("/extra/index.json")
      .then((res) => {
        if (!res.ok) throw new Error(`Gagal memuat katalog Extra (${res.status})`);
        return res.json() as Promise<ExtraCatalogIndex>;
      })
      .then((data) => {
        catalogCache = data;
        return data;
      })
      .catch((err) => {
        catalogPromise = null;
        throw err;
      });
  }
  return catalogPromise;
}

export async function fetchExtraPackage(slug: string): Promise<ExtraPackageData> {
  const cached = packageCache.get(slug);
  if (cached) return cached;
  const res = await fetch(`/extra/packages/${encodeURIComponent(slug)}.json`);
  if (!res.ok) {
    throw new Error(`Gagal memuat paket "${slug}" (${res.status})`);
  }
  const data = (await res.json()) as ExtraPackageData;
  packageCache.set(slug, data);
  return data;
}
