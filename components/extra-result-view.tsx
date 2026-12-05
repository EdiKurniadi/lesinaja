"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  ListOrdered,
  RotateCcw,
} from "lucide-react";
import { MathText } from "@/components/math-text";
import { PageFrame } from "@/components/page-frame";
import { ResultView } from "@/components/result-view";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CATEGORIES } from "@/lib/exam-rules";
import type { ExtraAttemptRecord, ExtraQuestion } from "@/lib/extra-types";

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}m ${rest}s`;
}

type PracticeFilter = "all" | "answered" | "unanswered";

export function ExtraResultView({
  record,
  questions,
  onBack,
  onRetry,
}: {
  record: ExtraAttemptRecord;
  questions: ExtraQuestion[];
  onBack: () => void;
  onRetry: () => void;
}) {
  const topBar = (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black bg-warm-white px-5 py-4 sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="h-10 rounded-none border-black font-mono text-xs font-bold uppercase"
        >
          <ArrowLeft className="size-4" /> Kembali ke Extra
        </Button>
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-brand-blue">
            {record.kind === "tryout" ? "Try Out Extra" : "Drill Extra"} ·{" "}
            {record.hasAnswerKey ? "Kunci + Pembahasan" : "Mode Latihan Mandiri"}
          </p>
          <h2 className="truncate text-base font-black uppercase tracking-tight sm:text-lg">
            {record.packageTitle}
          </h2>
        </div>
      </div>
      <Button
        type="button"
        onClick={onRetry}
        className="h-10 rounded-none bg-black font-mono text-xs font-bold uppercase text-white hover:bg-black/85"
      >
        <RotateCcw className="size-4" /> Kerjakan Ulang
      </Button>
    </div>
  );

  if (record.hasAnswerKey && record.attemptResult) {
    return (
      <PageFrame
        eyebrow="07 / Extra"
        title="HASIL LATIHAN EXTRA."
        description="Tinjau skor dan pembahasan soal dari bank soal Extra."
        showHeader={false}
      >
        {topBar}
        <ResultView
          result={record.attemptResult}
          questions={questions}
          onClose={onRetry}
        />
      </PageFrame>
    );
  }

  return (
    <PageFrame
      eyebrow="07 / Extra"
      title="TINJAUAN LATIHAN MANDIRI."
      description="Tinjau kembali soal dan jawaban yang kamu pilih."
      showHeader={false}
    >
      {topBar}
      <ExtraPracticeReview
        record={record}
        questions={questions}
        onBack={onBack}
        onRetry={onRetry}
      />
    </PageFrame>
  );
}

function ExtraPracticeReview({
  record,
  questions,
  onBack,
  onRetry,
}: {
  record: ExtraAttemptRecord;
  questions: ExtraQuestion[];
  onBack: () => void;
  onRetry: () => void;
}) {
  const [filter, setFilter] = useState<PracticeFilter>("all");
  const [categoryTab, setCategoryTab] = useState<string>("ALL");
  const [activeIndex, setActiveIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeCategories = useMemo(
    () => CATEGORIES.filter((cat) => questions.some((q) => q.category === cat)),
    [questions]
  );

  const items = useMemo(
    () =>
      questions.map((question, index) => {
        const selectedId = record.answers[question.id];
        return {
          question,
          index,
          selectedId,
          isAnswered: Boolean(selectedId),
        };
      }),
    [questions, record.answers]
  );

  const answeredCount = useMemo(
    () => items.filter((item) => item.isAnswered).length,
    [items]
  );
  const unansweredCount = items.length - answeredCount;
  const currentReview = items[activeIndex] ?? items[0];

  const filteredIndices = useMemo(
    () =>
      items
        .filter((item) => {
          if (filter === "answered") return item.isAnswered;
          if (filter === "unanswered") return !item.isAnswered;
          return true;
        })
        .map((item) => item.index),
    [filter, items]
  );

  const nextIndex = filteredIndices.find((idx) => idx > (currentReview?.index ?? 0));
  const prevIndex = [...filteredIndices]
    .reverse()
    .find((idx) => idx < (currentReview?.index ?? 0));

  const selectQuestion = useCallback(
    (index: number) => {
      setActiveIndex(index);
      if (categoryTab !== "ALL" && items[index]) {
        setCategoryTab(items[index].question.category);
      }
    },
    [categoryTab, items]
  );

  const handleFilterChange = (nextFilter: PracticeFilter) => {
    setFilter(nextFilter);
    if (nextFilter === "answered" && !currentReview?.isAnswered) {
      const first = items.find((i) => i.isAnswered);
      if (first) selectQuestion(first.index);
    } else if (nextFilter === "unanswered" && currentReview?.isAnswered) {
      const first = items.find((i) => !i.isAnswered);
      if (first) selectQuestion(first.index);
    }
  };

  const handleCategoryTabClick = (cat: string) => {
    setCategoryTab(cat);
    if (cat !== "ALL" && currentReview?.question.category !== cat) {
      const matching = items.find((item) => {
        if (item.question.category !== cat) return false;
        if (filter === "answered") return item.isAnswered;
        if (filter === "unanswered") return !item.isAnswered;
        return true;
      });
      if (matching) {
        setActiveIndex(matching.index);
      } else {
        const firstInCat = items.find((item) => item.question.category === cat);
        if (firstInCat) setActiveIndex(firstInCat.index);
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight" && nextIndex !== undefined) {
        e.preventDefault();
        selectQuestion(nextIndex);
      } else if (e.key === "ArrowLeft" && prevIndex !== undefined) {
        e.preventDefault();
        selectQuestion(prevIndex);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextIndex, prevIndex, selectQuestion]);

  const paletteItems = useMemo(() => {
    if (categoryTab === "ALL") return items;
    return items.filter((item) => item.question.category === categoryTab);
  }, [categoryTab, items]);

  const renderPalette = (isMobile = false) => (
    <div>
      {activeCategories.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-1.5 border-b-2 border-black pb-3">
          <button
            type="button"
            onClick={() => handleCategoryTabClick("ALL")}
            className={`border-2 border-black px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-colors ${
              categoryTab === "ALL" ? "bg-black text-white" : "bg-warm-white hover:bg-black/10"
            }`}
          >
            Semua ({questions.length})
          </button>
          {activeCategories.map((cat) => {
            const count = items.filter((i) => i.question.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryTabClick(cat)}
                className={`border-2 border-black px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-colors ${
                  categoryTab === cat ? "bg-black text-white" : "bg-warm-white hover:bg-black/10"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      )}

      <div
        className={`grid max-h-[380px] gap-1.5 overflow-y-auto pr-1 ${
          isMobile ? "grid-cols-6 sm:grid-cols-8" : "grid-cols-5 xl:grid-cols-6"
        }`}
      >
        {paletteItems.map((item) => {
          const isActive = item.index === activeIndex;
          const matches =
            filter === "all"
              ? true
              : filter === "answered"
              ? item.isAnswered
              : !item.isAnswered;
          return (
            <button
              key={item.question.id}
              type="button"
              disabled={!matches}
              onClick={() => {
                selectQuestion(item.index);
                if (isMobile) setDrawerOpen(false);
              }}
              className={`relative flex size-10 shrink-0 items-center justify-center border-2 font-mono text-xs font-black transition-all ${
                isActive ? "z-10 scale-105 border-brand-red ring-4 ring-brand-red/30" : "border-black"
              } ${
                item.isAnswered
                  ? "bg-brand-blue text-white hover:bg-brand-blue-hover"
                  : "bg-warm-white text-black hover:bg-secondary"
              } ${!matches ? "cursor-not-allowed opacity-25" : "cursor-pointer"}`}
              title={`Soal ${item.index + 1}: ${item.isAnswered ? "Dijawab" : "Kosong"}`}
            >
              {item.index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section>
      <div className="grid border-b border-black lg:grid-cols-[1fr_.65fr]">
        <div className="bg-secondary/45 p-5 sm:p-8 lg:border-r lg:border-black lg:p-10">
          <p className="font-mono text-xs font-bold uppercase tracking-[.14em] text-brand-blue">
            Mode Latihan Mandiri Selesai
          </p>
          <div className="mt-4 flex flex-wrap items-baseline gap-4">
            <span className="text-5xl font-black tracking-[-.06em] sm:text-7xl">
              {answeredCount}
            </span>
            <span className="font-mono text-base font-bold sm:text-lg">
              dari {questions.length} soal dijawab
            </span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs uppercase text-muted-foreground">
            <span>Waktu pengerjaan: {formatDuration(record.durationSeconds)}</span>
            <span>·</span>
            <span>Kosong: {unansweredCount}</span>
          </div>
          <div className="mt-5 flex items-start gap-2.5 border-l-4 border-brand-blue bg-warm-white p-3.5 text-sm leading-relaxed">
            <Info className="mt-0.5 size-4 shrink-0 text-brand-blue" />
            <p>
              Paket ini berada dalam <strong>Mode Latihan Mandiri</strong> (sumber JSON tidak menyertakan file kunci jawaban &amp; pembahasan). Kamu tetap dapat meninjau kembali seluruh soal dan jawaban yang kamu pilih di bawah.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-signal p-5 sm:p-8 lg:p-10">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[.14em]">Catatan Belajar</p>
            <p className="mt-3 text-base font-bold sm:text-lg">
              Gunakan review ini untuk mengecek ketepatan pemahaman konsep dan kecepatan pengerjaanmu.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button
              type="button"
              onClick={onRetry}
              className="h-11 rounded-none bg-black font-mono text-xs font-bold uppercase text-white hover:bg-black/85"
            >
              <RotateCcw className="size-4" /> Kerjakan Ulang
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="h-11 rounded-none border-2 border-black bg-warm-white font-mono text-xs font-bold uppercase hover:bg-secondary"
            >
              <ArrowLeft className="size-4" /> Pilih Paket Lain
            </Button>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8 lg:p-10">
        <div className="mb-8 border-b-2 border-black pb-5">
          <p className="font-mono text-xs font-bold uppercase tracking-[.14em] text-brand-red">
            Tinjau Ulang
          </p>
          <h3 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
            SOAL &amp; JAWABANMU
          </h3>
        </div>

        {/* Mobile Nav */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-4 lg:hidden">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9 rounded-none border-2 border-black font-mono font-bold"
              disabled={prevIndex === undefined}
              onClick={() => prevIndex !== undefined && selectQuestion(prevIndex)}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <span className="font-mono text-xs font-bold uppercase">
              Soal {currentReview ? currentReview.index + 1 : 1}/{questions.length}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9 rounded-none border-2 border-black font-mono font-bold"
              disabled={nextIndex === undefined}
              onClick={() => nextIndex !== undefined && selectQuestion(nextIndex)}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>

          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-9 rounded-none border-2 border-black bg-signal font-mono text-xs font-black uppercase text-black"
              >
                <ListOrdered className="mr-1.5 size-4" /> Daftar Soal ({questions.length})
              </Button>
            </SheetTrigger>
            <SheetContent
              side="bottom"
              className="max-h-[85vh] rounded-t-2xl border-t-4 border-black bg-background p-5 sm:p-6"
            >
              <SheetHeader className="p-0 pb-3">
                <SheetTitle className="font-mono text-sm font-black uppercase tracking-[.14em]">
                  Daftar Nomor Soal ({questions.length})
                </SheetTitle>
                <SheetDescription className="text-xs text-muted-foreground">
                  Pilih nomor soal untuk meninjau soal dan pilihanmu.
                </SheetDescription>
              </SheetHeader>
              <div className="mt-2 flex flex-wrap gap-2 pb-3">
                <button
                  type="button"
                  onClick={() => handleFilterChange("all")}
                  className={`border-2 border-black px-3 py-1 font-mono text-xs font-bold ${
                    filter === "all" ? "bg-black text-white" : "bg-warm-white"
                  }`}
                >
                  Semua ({questions.length})
                </button>
                <button
                  type="button"
                  onClick={() => handleFilterChange("answered")}
                  className={`border-2 border-black px-3 py-1 font-mono text-xs font-bold ${
                    filter === "answered" ? "bg-brand-blue text-white" : "bg-warm-white"
                  }`}
                >
                  Dijawab ({answeredCount})
                </button>
                <button
                  type="button"
                  onClick={() => handleFilterChange("unanswered")}
                  className={`border-2 border-black px-3 py-1 font-mono text-xs font-bold ${
                    filter === "unanswered" ? "bg-signal text-black" : "bg-warm-white"
                  }`}
                >
                  Kosong ({unansweredCount})
                </button>
              </div>
              {renderPalette(true)}
            </SheetContent>
          </Sheet>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
          <div>
            {currentReview ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-4">
                  <span className="font-mono text-xs font-bold uppercase tracking-[.14em] text-brand-blue">
                    Soal {currentReview.index + 1} · {currentReview.question.category} ·{" "}
                    {currentReview.question.topic}
                  </span>
                  <span
                    className={`border border-black px-2 py-0.5 font-mono text-[11px] font-bold uppercase ${
                      currentReview.isAnswered
                        ? "bg-brand-blue text-white"
                        : "bg-secondary text-black"
                    }`}
                  >
                    {currentReview.isAnswered
                      ? `Dijawab: ${currentReview.selectedId?.toUpperCase()}`
                      : "Tidak Dijawab"}
                  </span>
                </div>

                <div className="mt-6 text-base font-normal leading-relaxed text-foreground sm:text-lg">
                  <MathText text={currentReview.question.prompt} />
                </div>

                <div className="mt-6 space-y-2">
                  {currentReview.question.choices.map((choice) => {
                    const isSelected = choice.id === currentReview.selectedId;
                    return (
                      <div
                        key={choice.id}
                        className={`flex flex-col gap-2 border-l-4 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${
                          isSelected
                            ? "border-brand-blue bg-brand-blue/10"
                            : "border-transparent hover:bg-black/5"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="w-6 shrink-0 font-mono text-base font-black text-foreground">
                            {choice.id.toUpperCase()}.
                          </span>
                          <span className="text-base font-normal leading-relaxed">
                            <MathText text={choice.label} />
                          </span>
                        </div>
                        {isSelected && (
                          <span className="inline-flex shrink-0 items-center gap-1 pl-9 font-mono text-xs font-bold uppercase text-brand-blue sm:pl-0">
                            <Check className="size-3.5" /> Jawabanmu
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex items-center justify-between gap-2 border-t-2 border-black pt-5">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-10 shrink-0 rounded-none border-black px-3 font-mono text-xs font-bold uppercase sm:px-4"
                    disabled={prevIndex === undefined}
                    onClick={() => prevIndex !== undefined && selectQuestion(prevIndex)}
                  >
                    <ChevronLeft className="size-4 sm:mr-1" />
                    <span className="hidden sm:inline">Sebelumnya</span>
                  </Button>
                  <span className="font-mono text-xs font-bold uppercase tracking-[.12em]">
                    Soal {currentReview.index + 1} dari {questions.length}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-10 shrink-0 rounded-none border-black px-3 font-mono text-xs font-bold uppercase sm:px-4"
                    disabled={nextIndex === undefined}
                    onClick={() => nextIndex !== undefined && selectQuestion(nextIndex)}
                  >
                    <span className="hidden sm:inline">Berikutnya</span>
                    <ChevronRight className="size-4 sm:ml-1" />
                  </Button>
                </div>
              </div>
            ) : null}
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-6 border-2 border-black bg-warm-white p-5 shadow-[4px_4px_0_0_#000]">
              <div className="mb-4 flex items-center justify-between border-b-2 border-black pb-3">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-brand-red">
                    Navigasi
                  </p>
                  <h4 className="text-lg font-black uppercase tracking-tight">Daftar Soal</h4>
                </div>
                <span className="font-mono text-xs font-bold">
                  {currentReview ? currentReview.index + 1 : 1} / {questions.length}
                </span>
              </div>

              <div className="mb-4 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleFilterChange("all")}
                  className={`border-2 border-black px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                    filter === "all" ? "bg-black text-white" : "bg-white hover:bg-black/10"
                  }`}
                >
                  Semua ({questions.length})
                </button>
                <button
                  type="button"
                  onClick={() => handleFilterChange("answered")}
                  className={`border-2 border-black px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                    filter === "answered"
                      ? "bg-brand-blue text-white"
                      : "bg-white hover:bg-secondary"
                  }`}
                >
                  Dijawab ({answeredCount})
                </button>
                <button
                  type="button"
                  onClick={() => handleFilterChange("unanswered")}
                  className={`border-2 border-black px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                    filter === "unanswered"
                      ? "bg-signal text-black"
                      : "bg-white hover:bg-signal/40"
                  }`}
                >
                  Kosong ({unansweredCount})
                </button>
              </div>

              {renderPalette(false)}

              <div className="mt-4 border-t border-black/20 pt-3 text-center">
                <p className="font-mono text-[11px] text-muted-foreground">
                  Gunakan tombol{" "}
                  <kbd className="border border-black/40 px-1 py-0.5 text-[10px]">←</kbd> dan{" "}
                  <kbd className="border border-black/40 px-1 py-0.5 text-[10px]">→</kbd>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
