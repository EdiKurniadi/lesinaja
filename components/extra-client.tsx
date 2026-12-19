"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileText,
  Filter,
  Image as ImageIcon,
  Key,
  Layers,
  Lock,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { ExamShell, useExamKeyboard } from "@/components/exam-shell";
import { ExtraResultView } from "@/components/extra-result-view";
import { PageFrame } from "@/components/page-frame";
import { PreparingExamOverlay } from "@/components/preparing-exam-overlay";
import { QuestionCard } from "@/components/question-card";
import { validateExtraAccessCode } from "@/lib/access-codes";
import { preloadQuestionAssets } from "@/lib/asset-preload";
import { CATEGORIES } from "@/lib/exam-rules";
import {
  fetchExtraCatalog,
  fetchExtraPackage,
  updateExtraState,
  useExtraState,
} from "@/lib/extra-storage";
import type {
  ExtraActiveSession,
  ExtraAttemptRecord,
  ExtraCatalogIndex,
  ExtraPackageData,
  ExtraPackageKind,
  ExtraPackageMeta,
} from "@/lib/extra-types";
import { scoreAttempt } from "@/lib/scoring";
import type { Category } from "@/lib/types";

const PAGE_SIZE = 24;

type KeyFilter = "all" | "with-key" | "practice";
type StatusFilter = "all" | "todo" | "done" | "bookmarked";
type SortOption = "sequence" | "key-first" | "title";
type ExtraView = "catalog" | "exam" | "review";

function formatClock(milliseconds: number) {
  const total = Math.max(0, Math.ceil(milliseconds / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, "0")).join(":");
}

function PendingExtraRemaining({ deadlineAt }: { deadlineAt?: number }) {
  const [remaining, setRemaining] = useState(() =>
    deadlineAt ? Math.max(0, deadlineAt - Date.now()) : 0
  );

  useEffect(() => {
    if (!deadlineAt) return;
    const tick = () => setRemaining(Math.max(0, deadlineAt - Date.now()));
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [deadlineAt]);

  if (!deadlineAt) return <>Tanpa batas waktu</>;
  return <>{formatClock(remaining)}</>;
}

function ExtraCountdown({
  deadlineAt,
  onExpire,
}: {
  deadlineAt: number;
  onExpire: () => void;
}) {
  const [now, setNow] = useState(() => Date.now());
  const expiredRef = useRef(false);

  useEffect(() => {
    expiredRef.current = false;
    const update = () => {
      const current = Date.now();
      setNow(current);
      if (current >= deadlineAt && !expiredRef.current) {
        expiredRef.current = true;
        onExpire();
      }
    };
    const immediate = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(immediate);
      window.clearInterval(timer);
    };
  }, [deadlineAt, onExpire]);

  const remaining = Math.max(0, deadlineAt - now);

  return (
    <div className="flex h-8 shrink-0 items-center gap-1 bg-brand-blue px-2 font-mono text-[11px] font-bold text-white sm:gap-1.5 sm:px-2.5 sm:text-xs">
      <Clock3 className="size-3.5 shrink-0 text-signal" />
      <span aria-label={`Sisa waktu ${formatClock(remaining)}`}>{formatClock(remaining)}</span>
    </div>
  );
}

function buildPageNumbers(current: number, total: number): Array<number | "ellipsis"> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push("ellipsis");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push("ellipsis");
  pages.push(total);
  return pages;
}

export function ExtraClient() {
  const extraState = useExtraState();

  const [catalog, setCatalog] = useState<ExtraCatalogIndex | null>(null);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  const [view, setView] = useState<ExtraView>("catalog");
  const [activePackage, setActivePackage] = useState<ExtraPackageData | null>(null);
  const [reviewRecord, setReviewRecord] = useState<ExtraAttemptRecord | null>(null);
  const [isPreparing, setIsPreparing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Catalog filter states
  const [mode, setMode] = useState<ExtraPackageKind>("tryout");
  const [search, setSearch] = useState("");
  const [selectedSeries, setSelectedSeries] = useState<string>("ALL");
  const [keyFilter, setKeyFilter] = useState<KeyFilter>("all");
  const [drillCategory, setDrillCategory] = useState<Category | "ALL">("ALL");
  const [drillTopic, setDrillTopic] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("sequence");
  const [page, setPage] = useState(1);

  // Start confirmation dialog state
  const [pendingMeta, setPendingMeta] = useState<ExtraPackageMeta | null>(null);
  const [untimedMode, setUntimedMode] = useState(false);
  const [accessCodeInput, setAccessCodeInput] = useState("");
  const [accessCodeError, setAccessCodeError] = useState<string | null>(null);

  const isExtraUnlocked = Boolean(extraState.unlockedAll);

  const filterBarRef = useRef<HTMLDivElement>(null);
  const urlInitializedRef = useRef(false);

  // Load catalog index
  const loadCatalog = useCallback(() => {
    setCatalogLoading(true);
    setCatalogError(null);
    fetchExtraCatalog()
      .then((data) => {
        setCatalog(data);
        setCatalogLoading(false);
      })
      .catch((err: unknown) => {
        setCatalogError(err instanceof Error ? err.message : "Gagal memuat bank soal Extra.");
        setCatalogLoading(false);
      });
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(loadCatalog, 0);
    return () => window.clearTimeout(timer);
  }, [loadCatalog]);

  // Read initial filters from URL once
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const qMode = params.get("mode");
      if (qMode === "drill" || qMode === "tryout") setMode(qMode);
      const qSeries = params.get("series");
      if (qSeries) setSelectedSeries(qSeries);
      const qCat = params.get("cat");
      if (qCat === "TWK" || qCat === "TIU" || qCat === "TKP" || qCat === "ALL") {
        setDrillCategory(qCat);
      }
      const qTopic = params.get("topic");
      if (qTopic) setDrillTopic(qTopic);
      const qKey = params.get("key");
      if (qKey === "all" || qKey === "with-key" || qKey === "practice") setKeyFilter(qKey);
      const qStatus = params.get("status");
      if (
        qStatus === "all" ||
        qStatus === "todo" ||
        qStatus === "done" ||
        qStatus === "bookmarked"
      ) {
        setStatusFilter(qStatus);
      }
      const qSort = params.get("sort");
      if (qSort === "sequence" || qSort === "key-first" || qSort === "title") setSortBy(qSort);
      const qSearch = params.get("q");
      if (qSearch) setSearch(qSearch);
      const qPage = Number.parseInt(params.get("page") || "1", 10);
      if (Number.isFinite(qPage) && qPage >= 1) setPage(qPage);
      urlInitializedRef.current = true;
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Sync filters to URL
  useEffect(() => {
    if (!urlInitializedRef.current) return;
    const params = new URLSearchParams();
    if (mode !== "tryout") params.set("mode", mode);
    if (mode === "tryout" && selectedSeries !== "ALL") params.set("series", selectedSeries);
    if (mode === "tryout" && keyFilter !== "all") params.set("key", keyFilter);
    if (mode === "drill" && drillCategory !== "ALL") params.set("cat", drillCategory);
    if (mode === "drill" && drillTopic !== "ALL") params.set("topic", drillTopic);
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (sortBy !== "sequence") params.set("sort", sortBy);
    if (search.trim()) params.set("q", search.trim());
    if (page > 1) params.set("page", String(page));

    const query = params.toString();
    const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, [
    drillCategory,
    drillTopic,
    keyFilter,
    mode,
    page,
    search,
    selectedSeries,
    sortBy,
    statusFilter,
  ]);

  // History lookup: latest attempt per packageId
  const latestAttemptByPackage = useMemo(() => {
    const map = new Map<string, ExtraAttemptRecord>();
    for (const rec of extraState.history) {
      if (!map.has(rec.packageId)) {
        map.set(rec.packageId, rec);
      }
    }
    return map;
  }, [extraState.history]);

  const bookmarkSet = useMemo(() => new Set(extraState.bookmarks), [extraState.bookmarks]);

  // Available drill topics for active drillCategory
  const availableDrillTopics = useMemo(() => {
    if (!catalog) return [];
    if (drillCategory === "ALL") {
      const merged = new Map<string, number>();
      for (const cat of CATEGORIES) {
        for (const item of catalog.drillTopicsByCategory[cat]) {
          merged.set(item.topic, (merged.get(item.topic) ?? 0) + item.count);
        }
      }
      return [...merged.entries()]
        .map(([topic, count]) => ({ topic, count }))
        .sort((a, b) => a.topic.localeCompare(b.topic, "id"));
    }
    return catalog.drillTopicsByCategory[drillCategory] ?? [];
  }, [catalog, drillCategory]);

  // Filtered & sorted packages
  const filteredPackages = useMemo(() => {
    if (!catalog) return [];
    const q = search.trim().toLowerCase();

    const list = catalog.packages.filter((pkg) => {
      if (pkg.kind !== mode) return false;

      if (mode === "tryout") {
        if (selectedSeries !== "ALL" && pkg.series !== selectedSeries) return false;
        if (keyFilter === "with-key" && !pkg.hasAnswerKey) return false;
        if (keyFilter === "practice" && pkg.hasAnswerKey) return false;
      } else {
        if (drillCategory !== "ALL" && pkg.category !== drillCategory) return false;
        if (drillTopic !== "ALL" && pkg.topic !== drillTopic) return false;
      }

      if (statusFilter === "done" && !latestAttemptByPackage.has(pkg.id)) return false;
      if (statusFilter === "todo" && latestAttemptByPackage.has(pkg.id)) return false;
      if (statusFilter === "bookmarked" && !bookmarkSet.has(pkg.id)) return false;

      if (q) {
        const haystack = `${pkg.title} ${pkg.series} ${pkg.topic} ${pkg.subjects.join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === "sequence") return list;
    const copy = [...list];
    if (sortBy === "key-first") {
      copy.sort((a, b) => {
        if (a.hasAnswerKey !== b.hasAnswerKey) return a.hasAnswerKey ? -1 : 1;
        return 0;
      });
    } else if (sortBy === "title") {
      copy.sort((a, b) => a.title.localeCompare(b.title, "id"));
    }
    return copy;
  }, [
    bookmarkSet,
    catalog,
    drillCategory,
    drillTopic,
    keyFilter,
    latestAttemptByPackage,
    mode,
    search,
    selectedSeries,
    sortBy,
    statusFilter,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredPackages.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedPackages = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredPackages.slice(start, start + PAGE_SIZE);
  }, [filteredPackages, safePage]);

  const hasActiveFilters = Boolean(
    search.trim() ||
      (mode === "tryout" && (selectedSeries !== "ALL" || keyFilter !== "all")) ||
      (mode === "drill" && (drillCategory !== "ALL" || drillTopic !== "ALL")) ||
      statusFilter !== "all" ||
      sortBy !== "sequence"
  );

  function resetFilters() {
    setSearch("");
    setSelectedSeries("ALL");
    setKeyFilter("all");
    setDrillCategory("ALL");
    setDrillTopic("ALL");
    setStatusFilter("all");
    setSortBy("sequence");
    setPage(1);
  }

  function handleModeChange(nextMode: ExtraPackageKind) {
    setMode(nextMode);
    setPage(1);
  }

  function handleToggleBookmark(packageId: string) {
    updateExtraState((prev) => {
      const exists = prev.bookmarks.includes(packageId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== packageId)
          : [...prev.bookmarks, packageId],
      };
    });
  }

  async function loadPackageAndEnter(meta: ExtraPackageMeta, targetView: "exam" | "review", existingRecord?: ExtraAttemptRecord) {
    setIsPreparing(true);
    setLoadError(null);
    try {
      const data = await fetchExtraPackage(meta.slug);
      await preloadQuestionAssets(data.questions, 10000);
      setActivePackage(data);
      if (targetView === "review" && existingRecord) {
        setReviewRecord(existingRecord);
      } else {
        setReviewRecord(null);
      }
      setView(targetView);
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Gagal memuat soal paket.");
    } finally {
      setIsPreparing(false);
    }
  }

  async function handleStartConfirmed() {
    if (!pendingMeta) return;
    if (!isExtraUnlocked) {
      if (!validateExtraAccessCode(accessCodeInput)) {
        setAccessCodeError("Kode akses tidak valid. Silakan periksa kembali.");
        return;
      }
    }
    const meta = pendingMeta;
    const isUntimed = untimedMode;
    setPendingMeta(null);
    setAccessCodeInput("");
    setAccessCodeError(null);
    setIsPreparing(true);
    setLoadError(null);

    try {
      const data = await fetchExtraPackage(meta.slug);
      await preloadQuestionAssets(data.questions, 10000);
      const startedAt = Date.now();
      const nextSession: ExtraActiveSession = {
        id: `extra-session-${startedAt}`,
        kind: meta.kind,
        extraKind: meta.kind,
        packageId: meta.id,
        packageSlug: meta.slug,
        packageTitle: meta.title,
        questionIds: data.questions.map((q) => q.id),
        answers: {},
        flagged: [],
        currentIndex: 0,
        startedAt,
        untimed: isUntimed,
        deadlineAt: isUntimed ? undefined : startedAt + meta.durationMinutes * 60_000,
      };
      updateExtraState((prev) => ({
        ...prev,
        unlockedAll: true,
        activeSession: nextSession,
      }));
      setActivePackage(data);
      setReviewRecord(null);
      setView("exam");
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Gagal memulai sesi soal.");
    } finally {
      setIsPreparing(false);
    }
  }

  async function handleResumeActiveSession() {
    const active = extraState.activeSession;
    if (!active || !catalog) return;
    const meta = catalog.packages.find((p) => p.id === active.packageId);
    if (!meta) return;
    await loadPackageAndEnter(meta, "exam");
  }

  function handleDiscardActiveSession() {
    updateExtraState((prev) => ({ ...prev, activeSession: null }));
  }

  async function handleOpenReview(meta: ExtraPackageMeta, record: ExtraAttemptRecord) {
    await loadPackageAndEnter(meta, "review", record);
  }

  // Active exam controls
  const session = extraState.activeSession;
  const activeQuestions = useMemo(() => activePackage?.questions ?? [], [activePackage]);
  const currentQuestion = session ? activeQuestions[session.currentIndex] : undefined;

  const finishExam = useCallback(() => {
    if (!session || !activePackage) return;
    const completedAt = Date.now();
    const durationSeconds = Math.max(0, Math.round((completedAt - session.startedAt) / 1000));
    const answeredCount = activePackage.questions.filter((q) =>
      Boolean(session.answers[q.id])
    ).length;

    const attemptResult = activePackage.meta.hasAnswerKey
      ? scoreAttempt(activePackage.questions, session.answers, {
          id: `extra-attempt-${completedAt}`,
          packageId: activePackage.meta.id,
          startedAt: session.startedAt,
          completedAt,
        })
      : undefined;

    const record: ExtraAttemptRecord = {
      id: `extra-attempt-${completedAt}`,
      packageId: activePackage.meta.id,
      packageSlug: activePackage.meta.slug,
      packageTitle: activePackage.meta.title,
      kind: activePackage.meta.kind,
      hasAnswerKey: activePackage.meta.hasAnswerKey,
      startedAt: session.startedAt,
      completedAt,
      durationSeconds,
      answeredCount,
      totalQuestions: activePackage.questions.length,
      answers: { ...session.answers },
      attemptResult,
    };

    updateExtraState((prev) => ({
      ...prev,
      activeSession: null,
      history: [record, ...prev.history].slice(0, 120),
    }));

    setReviewRecord(record);
    setView("review");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activePackage, session]);

  const selectChoice = useCallback(
    (choiceId: string) => {
      if (!session || !currentQuestion) return;
      updateExtraState((prev) =>
        prev.activeSession
          ? {
              ...prev,
              activeSession: {
                ...prev.activeSession,
                answers: {
                  ...prev.activeSession.answers,
                  [currentQuestion.id]: choiceId,
                },
              },
            }
          : prev
      );
    },
    [currentQuestion, session]
  );

  const moveIndex = useCallback(
    (index: number) => {
      if (!activeQuestions.length) return;
      const clamped = Math.min(Math.max(index, 0), activeQuestions.length - 1);
      updateExtraState((prev) =>
        prev.activeSession
          ? {
              ...prev,
              activeSession: {
                ...prev.activeSession,
                currentIndex: clamped,
              },
            }
          : prev
      );
    },
    [activeQuestions.length]
  );

  const toggleFlag = useCallback(() => {
    if (!session || !currentQuestion) return;
    updateExtraState((prev) => {
      if (!prev.activeSession) return prev;
      const hasFlag = prev.activeSession.flagged.includes(currentQuestion.id);
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          flagged: hasFlag
            ? prev.activeSession.flagged.filter((id) => id !== currentQuestion.id)
            : [...prev.activeSession.flagged, currentQuestion.id],
        },
      };
    });
  }, [currentQuestion, session]);

  useExamKeyboard({
    currentIndex: session?.currentIndex ?? 0,
    questions: view === "exam" ? activeQuestions : [],
    onMove: moveIndex,
    onSelect: selectChoice,
    onToggleFlag: view === "exam" ? toggleFlag : undefined,
  });

  // View 1: Review Result / Practice Summary
  if (view === "review" && reviewRecord && activePackage) {
    return (
      <>
        <PreparingExamOverlay open={isPreparing} />
        <ExtraResultView
          record={reviewRecord}
          questions={activePackage.questions}
          onBack={() => {
            setView("catalog");
            setReviewRecord(null);
          }}
          onRetry={() => {
            setPendingMeta(activePackage.meta);
            setUntimedMode(false);
            setView("catalog");
          }}
        />
      </>
    );
  }

  // View 2: Exam / Practice Session Runner
  if (view === "exam" && session && activePackage && currentQuestion) {
    const answeredCount = Object.keys(session.answers).length;
    const isFlagged = session.flagged.includes(currentQuestion.id);

    return (
      <ExamShell
        eyebrow={
          activePackage.meta.kind === "tryout"
            ? `Extra Try Out · ${activePackage.meta.series}`
            : `Extra Drill · ${activePackage.meta.category} · ${activePackage.meta.topic}`
        }
        title={activePackage.meta.title}
        session={session}
        questions={activeQuestions}
        answered={answeredCount}
        flagged={session.flagged.length}
        onMove={moveIndex}
        groupedPalette={activePackage.meta.kind === "tryout"}
        navigationMode="free"
        onExit={() => setView("catalog")}
        headerMetric={
          !session.untimed && session.deadlineAt ? (
            <ExtraCountdown deadlineAt={session.deadlineAt} onExpire={finishExam} />
          ) : (
            <div className="flex h-8 shrink-0 items-center border border-black bg-secondary px-2 font-mono text-[10px] font-bold uppercase sm:px-2.5 sm:text-xs">
              Mode Santai
            </div>
          )
        }
        headerAction={
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button className="h-8 shrink-0 gap-1 rounded-none border border-black bg-signal/90 px-2 text-xs font-medium text-black shadow-none hover:bg-signal sm:px-2.5">
                <Check className="size-3.5 stroke-2" aria-hidden="true" />
                <span>Kumpulkan</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="rounded-none border-black">
              <AlertDialogHeader>
                <AlertDialogTitle>Kumpulkan sesi sekarang?</AlertDialogTitle>
                <AlertDialogDescription>
                  {activeQuestions.length - answeredCount} soal masih belum dijawab dan{" "}
                  {session.flagged.length} soal ditandai ragu-ragu. Setelah dikumpulkan, hasil
                  akan langsung ditampilkan.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="rounded-none border-black">
                  Kembali mengerjakan
                </AlertDialogCancel>
                <AlertDialogAction className="rounded-none" onClick={finishExam}>
                  Ya, lihat hasil
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        }
        footer={
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-none border-black px-3 sm:px-5"
              aria-keyshortcuts="ArrowLeft"
              disabled={session.currentIndex === 0}
              onClick={() => moveIndex(session.currentIndex - 1)}
            >
              <ArrowLeft />
              <span className="hidden min-[420px]:inline">Sebelumnya</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              aria-pressed={isFlagged}
              aria-keyshortcuts="R"
              onClick={toggleFlag}
              className={`h-11 rounded-none border-black px-3 sm:px-5 ${
                isFlagged ? "bg-signal" : ""
              }`}
            >
              <Bookmark className={isFlagged ? "fill-current" : ""} />
              <span className="hidden min-[420px]:inline">Ragu-ragu</span>
            </Button>
            <div className="hidden flex-col items-center sm:flex">
              <span className="font-mono text-xs font-bold">
                {session.currentIndex + 1} / {activeQuestions.length}
              </span>
              <span className="font-mono text-[9px] uppercase text-muted-foreground">
                A–E pilih · R ragu · ← → navigasi
              </span>
            </div>
            <Button
              type="button"
              className="h-11 rounded-none px-3 sm:px-5"
              aria-keyshortcuts="ArrowRight"
              disabled={session.currentIndex === activeQuestions.length - 1}
              onClick={() => moveIndex(session.currentIndex + 1)}
            >
              <span className="hidden min-[420px]:inline">Berikutnya</span>
              <ArrowRight />
            </Button>
          </div>
        }
      >
        <QuestionCard
          question={currentQuestion}
          selectedId={session.answers[currentQuestion.id]}
          onSelect={selectChoice}
        />
      </ExamShell>
    );
  }

  // View 3: Catalog Explorer
  const drillCategoryCounts = catalog
    ? {
        ALL: catalog.stats.drillCount,
        TWK: catalog.packages.filter((p) => p.kind === "drill" && p.category === "TWK").length,
        TIU: catalog.packages.filter((p) => p.kind === "drill" && p.category === "TIU").length,
        TKP: catalog.packages.filter((p) => p.kind === "drill" && p.category === "TKP").length,
      }
    : { ALL: 0, TWK: 0, TIU: 0, TKP: 0 };

  const tryoutWithKeyCount = catalog
    ? catalog.packages.filter((p) => p.kind === "tryout" && p.hasAnswerKey).length
    : 0;
  const tryoutPracticeCount = catalog
    ? catalog.stats.tryoutCount - tryoutWithKeyCount
    : 0;

  const activeSession = extraState.activeSession;
  const activeSessionAnswered = activeSession ? Object.keys(activeSession.answers).length : 0;

  return (
    <>
      <PreparingExamOverlay open={isPreparing} />
      <PageFrame
        eyebrow="07 / Extra"
        title="BANK EXTRA."
        description="Akses seluruh paket Try Out penuh dan Drill per topik tambahan. Gunakan filter seri, kategori, topik, dan pencarian cepat untuk memilih latihan."
        showHeader={true}
      >
        {/* Top Summary Strip */}
        {catalog && (
          <section className="grid grid-cols-2 border-b border-black md:grid-cols-4">
            <div className="border-b border-r border-black p-4 sm:p-6 md:border-b-0">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-muted-foreground">
                Total Paket
              </p>
              <p className="mt-2 text-3xl font-black sm:text-4xl">{catalog.stats.totalPackages}</p>
            </div>
            <div className="border-b border-black p-4 sm:p-6 md:border-b-0 md:border-r">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-brand-blue">
                Try Out Penuh
              </p>
              <p className="mt-2 text-3xl font-black sm:text-4xl">{catalog.stats.tryoutCount}</p>
            </div>
            <div className="border-r border-black p-4 sm:p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-brand-red">
                Drill Topik
              </p>
              <p className="mt-2 text-3xl font-black sm:text-4xl">{catalog.stats.drillCount}</p>
            </div>
            <div className="bg-signal/35 p-4 sm:p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em]">
                Kunci + Pembahasan
              </p>
              <p className="mt-2 text-3xl font-black sm:text-4xl">
                {catalog.stats.withAnswerKeyCount}
              </p>
            </div>
          </section>
        )}

        {/* Active Session Resume Banner */}
        {activeSession && (
          <section className="grid gap-4 border-b border-black bg-secondary p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-brand-blue">
                Sesi Extra Tertunda ·{" "}
                {activeSession.extraKind === "tryout" ? "Try Out" : "Drill"}
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-tight">
                {activeSession.packageTitle}
              </h2>
              <p className="mt-1 text-sm">
                {activeSessionAnswered}/{activeSession.questionIds.length} soal dijawab · sisa waktu{" "}
                <strong>
                  <PendingExtraRemaining deadlineAt={activeSession.deadlineAt} />
                </strong>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                onClick={() => void handleResumeActiveSession()}
                className="h-11 rounded-none px-5"
              >
                <Play className="size-4" /> Lanjutkan Sesi
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleDiscardActiveSession}
                className="h-11 rounded-none border-black bg-warm-white hover:bg-brand-red-soft hover:text-brand-red"
              >
                <Trash2 className="size-4" /> Batalkan
              </Button>
            </div>
          </section>
        )}

        {loadError && (
          <div className="flex items-center justify-between gap-4 border-b border-black bg-brand-red-soft p-4 text-sm font-medium text-brand-red">
            <span>{loadError}</span>
            <button type="button" onClick={() => setLoadError(null)} aria-label="Tutup pesan error">
              <X className="size-4" />
            </button>
          </div>
        )}

        {/* Mode Switcher Tabs */}
        <section ref={filterBarRef} className="grid grid-cols-2 border-b border-black">
          <button
            type="button"
            onClick={() => handleModeChange("tryout")}
            className={`flex flex-col items-start justify-between gap-1 border-r border-black p-5 text-left transition-colors sm:flex-row sm:items-center sm:p-7 ${
              mode === "tryout"
                ? "bg-brand-blue text-white"
                : "bg-warm-white text-foreground hover:bg-secondary"
            }`}
          >
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[.16em] opacity-80">
                01 / Simulasi Penuh
              </span>
              <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                TRY OUT ({catalog?.stats.tryoutCount ?? 101})
              </h2>
            </div>
            <span
              className={`border border-current px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                mode === "tryout" ? "bg-signal text-black border-black" : ""
              }`}
            >
              110 Soal · 100 Menit
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleModeChange("drill")}
            className={`flex flex-col items-start justify-between gap-1 p-5 text-left transition-colors sm:flex-row sm:items-center sm:p-7 ${
              mode === "drill"
                ? "bg-brand-red text-white"
                : "bg-warm-white text-foreground hover:bg-secondary"
            }`}
          >
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[.16em] opacity-80">
                02 / Latihan Terfokus
              </span>
              <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                DRILL SOAL ({catalog?.stats.drillCount ?? 104})
              </h2>
            </div>
            <span
              className={`border border-current px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                mode === "drill" ? "bg-signal text-black border-black" : ""
              }`}
            >
              10 Soal · 10 Menit
            </span>
          </button>
        </section>

        {/* Filter & Search Bar */}
        <section className="space-y-5 border-b border-black bg-warm-white p-5 sm:p-8">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto]">
            {/* Search Box */}
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={
                  mode === "tryout"
                    ? "Cari paket try out (mis. Day 01, Platinum, 2026)..."
                    : "Cari topik atau judul drill (mis. Silogisme, Deret, Integritas)..."
                }
                aria-label="Cari paket soal Extra"
                className="h-11 w-full border-2 border-black bg-background pl-10 pr-10 text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setPage(1);
                  }}
                  aria-label="Hapus pencarian"
                  className="absolute right-3 text-muted-foreground hover:text-black"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            {/* Sort Select */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="extra-sort"
                className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground"
              >
                Urutkan:
              </label>
              <select
                id="extra-sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setPage(1);
                }}
                className="h-11 border-2 border-black bg-background px-3 font-mono text-xs font-bold uppercase focus:outline-none focus:ring-2 focus:ring-brand-blue"
              >
                <option value="sequence">Urutan Paket</option>
                {mode === "tryout" && <option value="key-first">Ada Kunci Dulu</option>}
                <option value="title">Judul A–Z</option>
              </select>
            </div>

            {/* Status Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ["all", "Semua"],
                  ["todo", "Belum"],
                  ["done", "Selesai"],
                  ["bookmarked", "Ditandai"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setStatusFilter(key);
                    setPage(1);
                  }}
                  className={`h-11 border-2 border-black px-3 font-mono text-xs font-bold uppercase transition-colors ${
                    statusFilter === key
                      ? "bg-black text-white"
                      : "bg-background text-black hover:bg-secondary"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Tryout Series & Key Facets */}
          {mode === "tryout" && catalog && (
            <div className="space-y-4 border-t border-black/15 pt-4">
              <div>
                <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-muted-foreground">
                  <Layers className="size-3.5" /> Seri Try Out
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSeries("ALL");
                      setPage(1);
                    }}
                    className={`border-2 border-black px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                      selectedSeries === "ALL"
                        ? "bg-brand-blue text-white"
                        : "bg-background hover:bg-secondary"
                    }`}
                  >
                    Semua Seri ({catalog.stats.tryoutCount})
                  </button>
                  {catalog.tryoutSeries.map((s) => (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => {
                        setSelectedSeries(s.name);
                        setPage(1);
                      }}
                      className={`border-2 border-black px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                        selectedSeries === s.name
                          ? "bg-brand-blue text-white"
                          : "bg-background hover:bg-secondary"
                      }`}
                    >
                      {s.name} ({s.count})
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-muted-foreground">
                  <Key className="size-3.5" /> Kunci &amp; Pembahasan:
                </span>
                {(
                  [
                    ["all", "Semua Paket"],
                    ["with-key", `Ada Kunci + Bahas (${tryoutWithKeyCount})`],
                    ["practice", `Mode Mandiri (${tryoutPracticeCount})`],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setKeyFilter(val);
                      setPage(1);
                    }}
                    className={`border-2 border-black px-3 py-1 font-mono text-xs font-bold transition-colors ${
                      keyFilter === val
                        ? "bg-signal text-black"
                        : "bg-background hover:bg-signal/35"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Drill Category & Topic Facets */}
          {mode === "drill" && catalog && (
            <div className="space-y-4 border-t border-black/15 pt-4">
              <div>
                <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-muted-foreground">
                  <Filter className="size-3.5" /> Kategori SKD
                </p>
                <div className="flex flex-wrap gap-2">
                  {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setDrillCategory(cat);
                        setDrillTopic("ALL");
                        setPage(1);
                      }}
                      className={`border-2 border-black px-3.5 py-1.5 font-mono text-xs font-bold uppercase transition-colors ${
                        drillCategory === cat
                          ? "bg-brand-red text-white"
                          : "bg-background hover:bg-secondary"
                      }`}
                    >
                      {cat === "ALL" ? "Semua Kategori" : cat} ({drillCategoryCounts[cat]})
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-muted-foreground">
                  Topik Materi ({availableDrillTopics.length} topik)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDrillTopic("ALL");
                      setPage(1);
                    }}
                    className={`border border-black px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                      drillTopic === "ALL"
                        ? "bg-black text-white"
                        : "bg-background hover:bg-secondary"
                    }`}
                  >
                    Semua Topik
                  </button>
                  {availableDrillTopics.map((item) => (
                    <button
                      key={item.topic}
                      type="button"
                      onClick={() => {
                        setDrillTopic(item.topic);
                        setPage(1);
                      }}
                      className={`border border-black px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                        drillTopic === item.topic
                          ? "bg-signal text-black"
                          : "bg-background hover:bg-signal/35"
                      }`}
                    >
                      {item.topic} ({item.count})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Result Count & Reset Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black pt-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider">
              {filteredPackages.length === 0
                ? "0 paket ditemukan"
                : `Menampilkan ${(safePage - 1) * PAGE_SIZE + 1}–${Math.min(
                    safePage * PAGE_SIZE,
                    filteredPackages.length
                  )} dari ${filteredPackages.length} paket`}
            </p>
            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="h-8 rounded-none border-black font-mono text-xs font-bold uppercase"
              >
                <RotateCcw className="size-3.5" /> Reset Filter
              </Button>
            )}
          </div>
        </section>

        {/* Catalog Grid / Loading / Error / Empty */}
        <section className="p-5 sm:p-8">
          {catalogLoading ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-60 animate-pulse border border-black bg-warm-white p-5"
                >
                  <div className="h-4 w-24 bg-secondary" />
                  <div className="mt-6 h-7 w-3/4 bg-secondary" />
                  <div className="mt-3 h-4 w-1/2 bg-secondary" />
                  <div className="mt-12 h-11 w-full bg-secondary" />
                </div>
              ))}
            </div>
          ) : catalogError ? (
            <div className="border-2 border-black bg-brand-red-soft p-8 text-center">
              <p className="font-mono text-sm font-bold uppercase text-brand-red">{catalogError}</p>
              <Button
                type="button"
                onClick={loadCatalog}
                className="mt-4 rounded-none bg-black text-white"
              >
                Coba Lagi
              </Button>
            </div>
          ) : pagedPackages.length === 0 ? (
            <div className="border-2 border-dashed border-black/50 bg-warm-white p-12 text-center">
              <p className="font-mono text-sm font-bold uppercase">
                Tidak ada paket yang cocok dengan filter saat ini.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={resetFilters}
                className="mt-4 rounded-none border-black font-mono text-xs font-bold uppercase"
              >
                Reset Semua Filter
              </Button>
            </div>
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {pagedPackages.map((pkg) => {
                  const lastAttempt = latestAttemptByPackage.get(pkg.id);
                  const isBookmarked = bookmarkSet.has(pkg.id);
                  const isCurrentActive = activeSession?.packageId === pkg.id;

                  return (
                    <article
                      key={pkg.id}
                      className="flex flex-col justify-between border border-black bg-warm-white p-5 transition-shadow hover:shadow-[4px_4px_0_0_#000]"
                    >
                      <div>
                        {/* Card Top Badges */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="border border-black bg-background px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
                              {pkg.kind === "tryout"
                                ? `TO #${String(pkg.sequence).padStart(2, "0")}`
                                : `${pkg.category} #${String(pkg.sequence).padStart(2, "0")}`}
                            </span>
                            {pkg.hasAnswerKey ? (
                              <span className="inline-flex items-center gap-1 border border-black bg-signal px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-black">
                                <Sparkles className="size-3" /> Kunci + Bahas
                              </span>
                            ) : (
                              <span className="border border-black bg-secondary px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-black">
                                Mode Mandiri
                              </span>
                            )}
                            {isExtraUnlocked ? (
                              <span className="border border-black bg-signal px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-black">
                                Terbuka
                              </span>
                            ) : (
                              <span className="border border-black bg-secondary px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-brand-red">
                                Perlu Kode
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            aria-pressed={isBookmarked}
                            aria-label={isBookmarked ? "Hapus tanda" : "Tandai paket"}
                            onClick={() => handleToggleBookmark(pkg.id)}
                            className={`flex size-8 shrink-0 items-center justify-center border border-black transition-colors ${
                              isBookmarked
                                ? "bg-brand-blue text-white"
                                : "bg-background text-black hover:bg-secondary"
                            }`}
                          >
                            <Bookmark className={`size-4 ${isBookmarked ? "fill-current" : ""}`} />
                          </button>
                        </div>

                        {/* Title & Subtitle */}
                        <h3 className="mt-5 text-xl font-black leading-snug tracking-tight sm:text-2xl">
                          {pkg.title}
                        </h3>
                        <p className="mt-1.5 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          {pkg.kind === "tryout" ? pkg.series : pkg.topic}
                        </p>

                        {/* Meta Chips */}
                        <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px]">
                          <span className="inline-flex items-center gap-1 bg-background px-2 py-0.5 border border-black/30">
                            <FileText className="size-3" /> {pkg.questionCount} Soal
                          </span>
                          <span className="inline-flex items-center gap-1 bg-background px-2 py-0.5 border border-black/30">
                            <Clock3 className="size-3" /> {pkg.durationMinutes} Menit
                          </span>
                          {pkg.hasImages && (
                            <span className="inline-flex items-center gap-1 bg-background px-2 py-0.5 border border-black/30">
                              <ImageIcon className="size-3" /> Bergambar
                            </span>
                          )}
                        </div>

                        {pkg.kind === "tryout" && (
                          <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                            TWK {pkg.composition.TWK} · TIU {pkg.composition.TIU} · TKP{" "}
                            {pkg.composition.TKP}
                          </p>
                        )}
                      </div>

                      {/* Footer: Attempt summary & Action */}
                      <div className="mt-6 space-y-2.5">
                        {lastAttempt && (
                          <div className="flex items-center justify-between gap-2 border-l-4 border-signal bg-background px-3 py-2 text-xs">
                            <span className="font-medium">
                              {lastAttempt.hasAnswerKey && lastAttempt.attemptResult ? (
                                <>
                                  Skor terakhir:{" "}
                                  <strong>
                                    {lastAttempt.attemptResult.totalScore}/550
                                  </strong>
                                </>
                              ) : (
                                <>
                                  Terakhir:{" "}
                                  <strong>
                                    {lastAttempt.answeredCount}/{lastAttempt.totalQuestions} dijawab
                                  </strong>
                                </>
                              )}
                            </span>
                            <button
                              type="button"
                              onClick={() => void handleOpenReview(pkg, lastAttempt)}
                              className="font-mono text-[11px] font-bold uppercase text-brand-blue hover:underline"
                            >
                              Lihat Review
                            </button>
                          </div>
                        )}

                        {isCurrentActive ? (
                          <Button
                            type="button"
                            onClick={() => void handleResumeActiveSession()}
                            className="h-11 w-full rounded-none bg-signal text-black hover:bg-signal/85 border border-black font-bold"
                          >
                            <Play className="size-4" /> Lanjutkan Sesi
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            onClick={() => {
                              setPendingMeta(pkg);
                              setUntimedMode(false);
                              setAccessCodeInput("");
                              setAccessCodeError(null);
                            }}
                            className="h-11 w-full rounded-none"
                          >
                            <Play className="size-4" />{" "}
                            {pkg.kind === "tryout" ? "Mulai Try Out" : "Mulai Drill"}
                          </Button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black pt-6">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={safePage <= 1}
                    onClick={() => {
                      setPage(safePage - 1);
                      filterBarRef.current?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="h-10 rounded-none border-black font-mono text-xs font-bold uppercase"
                  >
                    <ChevronLeft className="size-4" /> Sebelumnya
                  </Button>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {buildPageNumbers(safePage, totalPages).map((item, idx) =>
                      item === "ellipsis" ? (
                        <span key={`el-${idx}`} className="px-2 font-mono text-xs font-bold">
                          ...
                        </span>
                      ) : (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            setPage(item);
                            filterBarRef.current?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className={`flex size-10 items-center justify-center border border-black font-mono text-xs font-bold transition-colors ${
                            item === safePage
                              ? "bg-black text-white"
                              : "bg-warm-white hover:bg-secondary"
                          }`}
                        >
                          {item}
                        </button>
                      )
                    )}
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    disabled={safePage >= totalPages}
                    onClick={() => {
                      setPage(safePage + 1);
                      filterBarRef.current?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="h-10 rounded-none border-black font-mono text-xs font-bold uppercase"
                  >
                    Berikutnya <ChevronRight className="size-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </section>

        {/* Start Confirmation Dialog */}
        <AlertDialog
          open={Boolean(pendingMeta)}
          onOpenChange={(open) => {
            if (!open) setPendingMeta(null);
          }}
        >
          <AlertDialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-none border-black sm:!max-w-xl">
            <AlertDialogHeader>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-brand-red">
                {pendingMeta?.kind === "tryout"
                  ? `Extra Try Out · ${pendingMeta.series}`
                  : `Extra Drill · ${pendingMeta?.category} · ${pendingMeta?.topic}`}
              </p>
              <AlertDialogTitle className="text-2xl font-black sm:text-3xl">
                {pendingMeta?.title}
              </AlertDialogTitle>
              <AlertDialogDescription>
                Pilih mode waktu sebelum memulai pengerjaan soal. Progres otomatis tersimpan di
                perangkatmu.
              </AlertDialogDescription>
            </AlertDialogHeader>

            {pendingMeta && (
              <>
                <div className="grid border border-black sm:grid-cols-3">
                  <div className="border-b border-black p-3 sm:border-b-0 sm:border-r">
                    <span className="block font-mono text-[10px] uppercase">Jumlah Soal</span>
                    <strong className="mt-1 block text-xl">{pendingMeta.questionCount}</strong>
                  </div>
                  <div className="border-b border-black p-3 sm:border-b-0 sm:border-r">
                    <span className="block font-mono text-[10px] uppercase">Durasi Standar</span>
                    <strong className="mt-1 block text-xl">
                      {pendingMeta.durationMinutes} menit
                    </strong>
                  </div>
                  <div className="p-3">
                    <span className="block font-mono text-[10px] uppercase">Kunci &amp; Bahas</span>
                    <strong className="mt-1 block text-base">
                      {pendingMeta.hasAnswerKey ? "Tersedia" : "Mode Mandiri"}
                    </strong>
                  </div>
                </div>

                {/* Mode Waktu Selector */}
                <div className="space-y-2 border border-black bg-warm-white p-4">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider">
                    Pilih Mode Waktu
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setUntimedMode(false)}
                      className={`border-2 border-black p-3 text-left transition-colors ${
                        !untimedMode
                          ? "bg-brand-blue text-white"
                          : "bg-background text-black hover:bg-secondary"
                      }`}
                    >
                      <span className="block font-mono text-xs font-bold uppercase">
                        Timer Standar
                      </span>
                      <span className="mt-1 block text-xs opacity-90">
                        {pendingMeta.durationMinutes} menit dengan hitungan mundur
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setUntimedMode(true)}
                      className={`border-2 border-black p-3 text-left transition-colors ${
                        untimedMode
                          ? "bg-signal text-black"
                          : "bg-background text-black hover:bg-secondary"
                      }`}
                    >
                      <span className="block font-mono text-xs font-bold uppercase">
                        Mode Santai
                      </span>
                      <span className="mt-1 block text-xs opacity-90">
                        Tanpa batas waktu, fokus pemahaman
                      </span>
                    </button>
                  </div>
                </div>

                <div className="border-2 border-black bg-warm-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[.14em] text-brand-blue">
                      <Key className="size-3.5" /> Kode Akses Extra
                    </span>
                    {isExtraUnlocked ? (
                      <span className="inline-flex items-center gap-1 border border-black bg-signal px-2 py-0.5 font-mono text-[10px] font-bold text-black uppercase">
                        <Check className="size-3" /> Paket Terbuka
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 border border-black bg-secondary px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-brand-red">
                        <Lock className="size-3" /> Terkunci
                      </span>
                    )}
                  </div>
                  {isExtraUnlocked ? (
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      Seluruh paket Extra sudah terverifikasi dan terbuka pada perangkat ini. Kamu
                      dapat langsung menekan tombol mulai.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-2">
                      <input
                        id="extra-access-code-input"
                        type="text"
                        value={accessCodeInput}
                        onChange={(e) => {
                          setAccessCodeInput(e.target.value.toUpperCase());
                          if (accessCodeError) setAccessCodeError(null);
                        }}
                        onKeyDown={(e) => {
                          e.stopPropagation();
                          if (e.key === "Enter") {
                            e.preventDefault();
                            void handleStartConfirmed();
                          }
                        }}
                        onKeyUp={(e) => e.stopPropagation()}
                        onKeyPress={(e) => e.stopPropagation()}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="characters"
                        spellCheck={false}
                        autoFocus
                        placeholder="Masukkan kode akses"
                        className="h-11 w-full border-2 border-black bg-background px-3 font-mono text-sm font-bold uppercase tracking-wider placeholder:normal-case placeholder:font-normal placeholder:tracking-normal focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      />
                      {accessCodeError && (
                        <p className="flex items-center gap-1 font-mono text-xs font-bold text-brand-red">
                          <X className="size-3.5 shrink-0" /> {accessCodeError}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {!pendingMeta.hasAnswerKey && (
                  <p className="border-l-4 border-brand-blue bg-secondary p-3 text-xs leading-relaxed">
                    Paket ini berjalan dalam <strong>Mode Latihan Mandiri</strong> karena sumber
                    JSON belum memiliki file hasil/pembahasan. Kamu tetap dapat meninjau seluruh
                    soal dan jawabanmu setelah selesai.
                  </p>
                )}

                {activeSession && (
                  <p className="border border-brand-red bg-brand-red-soft p-3 text-sm">
                    <strong>Perhatian:</strong> Memulai paket ini akan menggantikan sesi tertunda{" "}
                    <strong>{activeSession.packageTitle}</strong>.
                  </p>
                )}
              </>
            )}

            <AlertDialogFooter>
              <AlertDialogCancel
                className="rounded-none border-black"
                onClick={() => setPendingMeta(null)}
              >
                Batal
              </AlertDialogCancel>
              <AlertDialogAction
                className="rounded-none"
                onClick={(e) => {
                  e.preventDefault();
                  void handleStartConfirmed();
                }}
              >
                Mulai Sekarang
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </PageFrame>
    </>
  );
}
