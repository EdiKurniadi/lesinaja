"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Flame,
  Grid3x3,
  Heart,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Table2,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { PageFrame } from "@/components/page-frame";
import { Button } from "@/components/ui/button";
import {
  playCorrectSound,
  playGameOverSound,
  playStreakSound,
  playWrongSound,
  startBackgroundMusic,
  stopBackgroundMusic,
} from "@/lib/game-sound";
import {
  createDefaultPolaAngkaStats,
  readPolaAngkaStats,
  updatePolaAngkaStats,
  type GameStats,
} from "@/lib/game-storage";
import {
  generatePolaAngkaQuestion,
  generatePolaAngkaSet,
  getPolaAngkaSurvivalTimeLimit,
  type PolaAngkaCategory,
  type PolaAngkaGameMode,
  type PolaAngkaQuestion,
  type PolaAngkaQuestionKind,
} from "@/lib/pola-angka-engine";

interface AnswerHistoryItem {
  question: PolaAngkaQuestion;
  userAnswer: string;
  isCorrect: boolean;
  timeSpentSec: number;
}

interface PolaAngkaGameClientProps {
  onBack: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
}

const KIND_LABELS: Record<PolaAngkaQuestionKind, string> = {
  "matriks-horizontal": "Tabel Horizontal",
  "matriks-vertikal": "Tabel Vertikal",
  "suku-ke-n": "Suku ke-n & Digit",
  deret: "Deret & Loncat",
};

const CATEGORY_OPTIONS: {
  id: PolaAngkaCategory;
  title: string;
  subtitle: string;
  desc: string;
}[] = [
  {
    id: "mixed",
    title: "Campuran Semua",
    subtitle: "4 Jenis Pola Acak",
    desc: "Kombinasi matriks baris, matriks kolom, tabel Suku ke-n/3-digit, dan deret loncat.",
  },
  {
    id: "matriks-horizontal",
    title: "Tabel Horizontal",
    subtitle: "Pola Baris ke Kanan",
    desc: "Cari rumus operasi antar kolom per baris (kali-tambah, pembagian, kesetaraan, kuadrat).",
  },
  {
    id: "matriks-vertikal",
    title: "Tabel Vertikal",
    subtitle: "Pola Kolom ke Bawah",
    desc: "Baca hubungan vertikal dari atas ke bawah: Fibonacci kolom, rata-rata, dan bobot baris.",
  },
  {
    id: "suku-ke-n",
    title: "Suku ke-n & Digit",
    subtitle: "Tabel 2 Kolom & Kode 3-Digit",
    desc: "Linear naik/turun negatif, kuadrat geser, kubik, eksponen, serta trik digit abc.",
  },
  {
    id: "deret",
    title: "Deret & Loncat",
    subtitle: "Barisan Angka TIU",
    desc: "Deret bertingkat, selisih kali dua, Fibonacci geser, 2 larik loncat, & operasi selang-seling.",
  },
];

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

function PolaAngkaDisplay({
  question,
  revealed,
  wasCorrect,
  compact = false,
}: {
  question: PolaAngkaQuestion;
  revealed: boolean;
  wasCorrect?: boolean;
  compact?: boolean;
}) {
  if (question.table) {
    const { headers, rows, direction } = question.table;
    return (
      <div className="flex flex-col items-center gap-2">
        {!compact && direction && (
          <div className="inline-flex items-center gap-1.5 border border-black/40 bg-warm-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-muted-foreground">
            {direction === "horizontal" && (
              <>
                <ArrowRight className="size-3.5 text-amber-700" />
                Baca Pola per Baris
              </>
            )}
            {direction === "vertical" && (
              <>
                <ArrowDown className="size-3.5 text-amber-700" />
                Baca Pola per Kolom
              </>
            )}
            {direction === "suku" && (
              <>
                <Table2 className="size-3.5 text-amber-700" />
                Hubungkan Kolom Kiri → Kanan
              </>
            )}
          </div>
        )}
        <div className="overflow-x-auto max-w-full">
          <table
            className={`border-2 border-black bg-white ${
              compact ? "text-sm" : "text-lg sm:text-2xl shadow-[5px_5px_0_#10100f]"
            }`}
          >
            {headers && headers.length > 0 && (
              <thead>
                <tr className="bg-amber-200 border-b-2 border-black">
                  {headers.map((h, idx) => (
                    <th
                      key={idx}
                      className={`border-r-2 last:border-r-0 border-black font-mono font-black uppercase tracking-wider text-black ${
                        compact ? "px-3 py-1.5 text-[11px]" : "px-5 py-2.5 text-xs sm:text-sm"
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b-2 last:border-b-0 border-black">
                  {row.map((cell, cIdx) => {
                    const isMissing = cell === "?";
                    let cellClass = "bg-white text-black";
                    let displayText = cell;

                    if (isMissing) {
                      if (revealed) {
                        displayText = question.correctAnswer;
                        cellClass = wasCorrect
                          ? "bg-emerald-600 text-white"
                          : "bg-brand-red text-white";
                      } else {
                        cellClass = "bg-signal text-black animate-pulse";
                      }
                    }

                    return (
                      <td
                        key={cIdx}
                        className={`border-r-2 last:border-r-0 border-black text-center font-mono font-black tabular-nums ${
                          compact ? "min-w-12 px-3 py-1.5" : "min-w-16 sm:min-w-20 px-4 sm:px-6 py-3 sm:py-4"
                        } ${cellClass}`}
                      >
                        {displayText}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (question.sequence) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
        {question.sequence.map((item, idx) => {
          const isMissing = item === "?";
          let boxClass = "bg-white text-black";
          let displayText = item;

          if (isMissing) {
            if (revealed) {
              displayText = question.correctAnswer;
              boxClass = wasCorrect
                ? "bg-emerald-600 text-white"
                : "bg-brand-red text-white";
            } else {
              boxClass = "bg-signal text-black animate-pulse";
            }
          }

          return (
            <div key={idx} className="flex items-center gap-2 sm:gap-2.5">
              <div
                className={`border-2 border-black font-mono font-black tabular-nums flex items-center justify-center ${
                  compact
                    ? "min-w-10 px-2.5 py-1 text-sm"
                    : "min-w-12 sm:min-w-16 px-3 sm:px-4 py-2.5 sm:py-3 text-lg sm:text-2xl shadow-[4px_4px_0_#10100f]"
                } ${boxClass}`}
              >
                {displayText}
              </div>
              {idx < question.sequence!.length - 1 && (
                <span className="font-mono text-xs font-bold text-muted-foreground">→</span>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return null;
}

export function PolaAngkaGameClient({
  onBack,
  soundOn,
  onToggleSound,
}: PolaAngkaGameClientProps) {
  // Settings
  const [category, setCategory] = useState<PolaAngkaCategory>("mixed");
  const [modeType, setModeType] = useState<PolaAngkaGameMode>("survival");
  const [fixedCount, setFixedCount] = useState<5 | 10 | 20>(10);
  const [fixedTimeLimitMinutes, setFixedTimeLimitMinutes] = useState<number>(4);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);

  // Lifecycle & Stats
  const [gameState, setGameState] = useState<"lobby" | "playing" | "summary">("lobby");
  const [stats, setStats] = useState<GameStats>(createDefaultPolaAngkaStats);

  // Match State
  const [questions, setQuestions] = useState<PolaAngkaQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [history, setHistory] = useState<AnswerHistoryItem[]>([]);

  // Feedback
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState<boolean>(false);

  // Timers
  const [survivalRemainingMs, setSurvivalRemainingMs] = useState<number>(45000);
  const [survivalTotalMs, setSurvivalTotalMs] = useState<number>(45000);
  const [fixedRemainingMs, setFixedRemainingMs] = useState<number>(240000);

  const survivalMsRef = useRef<number>(45000);
  const fixedMsRef = useRef<number>(240000);
  const questionStartTimeRef = useRef<number>(0);
  const autoAdvanceTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStats(readPolaAngkaStats());
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (gameState === "playing" && soundOn) {
      startBackgroundMusic("perbandingan");
    } else {
      stopBackgroundMusic();
    }
    return () => {
      stopBackgroundMusic();
    };
  }, [gameState, soundOn]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimeoutRef.current) {
        clearTimeout(autoAdvanceTimeoutRef.current);
      }
    };
  }, []);

  const currentQuestion = questions[currentIndex] as PolaAngkaQuestion | undefined;

  const startGame = useCallback(() => {
    if (autoAdvanceTimeoutRef.current) clearTimeout(autoAdvanceTimeoutRef.current);

    let initialQuestions: PolaAngkaQuestion[] = [];
    if (modeType === "fixed") {
      initialQuestions = generatePolaAngkaSet(category, fixedCount);
    } else {
      initialQuestions = [
        generatePolaAngkaQuestion(category, 1),
        generatePolaAngkaQuestion(category, 2),
        generatePolaAngkaQuestion(category, 3),
      ];
    }

    setQuestions(initialQuestions);
    setCurrentIndex(0);
    setLives(3);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setHistory([]);
    setSelectedOption(null);
    setIsAnswerRevealed(false);

    const firstLimitMs =
      modeType === "survival" ? getPolaAngkaSurvivalTimeLimit(1) * 1000 : 0;
    const fixedLimitMs = fixedTimeLimitMinutes * 60 * 1000;

    survivalMsRef.current = firstLimitMs;
    fixedMsRef.current = fixedLimitMs;
    setSurvivalRemainingMs(firstLimitMs);
    setSurvivalTotalMs(firstLimitMs);
    setFixedRemainingMs(fixedLimitMs);
    questionStartTimeRef.current = Date.now();

    setGameState("playing");
  }, [category, fixedCount, fixedTimeLimitMinutes, modeType]);

  const finishGame = useCallback(
    (
      reason: "lives_depleted" | "all_questions_answered" | "time_out",
      finalHistory?: AnswerHistoryItem[],
      finalScore?: number,
      finalMaxStreak?: number
    ) => {
      if (autoAdvanceTimeoutRef.current) {
        clearTimeout(autoAdvanceTimeoutRef.current);
      }

      if (reason === "lives_depleted" || reason === "time_out") {
        playGameOverSound();
      }

      setGameState("summary");

      const histToSave = finalHistory ?? history;
      const scoreToSave = finalScore ?? score;
      const streakToSave = finalMaxStreak ?? maxStreak;
      const correctCount = histToSave.filter((h) => h.isCorrect).length;

      const updated = updatePolaAngkaStats({
        mode: modeType,
        fixedCount: modeType === "fixed" ? fixedCount : undefined,
        score: scoreToSave,
        streak: streakToSave,
        answered: histToSave.length,
        correct: correctCount,
      });
      setStats(updated);
    },
    [fixedCount, history, maxStreak, modeType, score]
  );

  const advanceToNext = useCallback(
    (
      overrideHistory?: AnswerHistoryItem[],
      overrideScore?: number,
      overrideStreak?: number
    ) => {
      if (autoAdvanceTimeoutRef.current) {
        clearTimeout(autoAdvanceTimeoutRef.current);
      }

      setSelectedOption(null);
      setIsAnswerRevealed(false);

      const nextIdx = currentIndex + 1;
      if (modeType === "fixed") {
        if (nextIdx >= questions.length) {
          finishGame(
            "all_questions_answered",
            overrideHistory,
            overrideScore,
            overrideStreak
          );
          return;
        }
        setCurrentIndex(nextIdx);
        questionStartTimeRef.current = Date.now();
      } else {
        const upcoming = generatePolaAngkaQuestion(category, nextIdx + 1);
        setQuestions((prev) => [...prev, upcoming]);
        setCurrentIndex(nextIdx);

        const nextLimitMs = getPolaAngkaSurvivalTimeLimit(nextIdx + 1) * 1000;
        survivalMsRef.current = nextLimitMs;
        setSurvivalRemainingMs(nextLimitMs);
        setSurvivalTotalMs(nextLimitMs);
        questionStartTimeRef.current = Date.now();
      }
    },
    [category, currentIndex, finishGame, modeType, questions.length]
  );

  const handleAnswer = useCallback(
    (chosen: string) => {
      if (isAnswerRevealed || !currentQuestion) return;

      const timeSpentSec = Math.max(
        1,
        Math.round((Date.now() - questionStartTimeRef.current) / 1000)
      );
      const isCorrect = chosen === currentQuestion.correctAnswer;
      setSelectedOption(chosen);
      setIsAnswerRevealed(true);

      const newHistoryItem: AnswerHistoryItem = {
        question: currentQuestion,
        userAnswer: chosen,
        isCorrect,
        timeSpentSec,
      };
      const nextHistory = [...history, newHistoryItem];
      setHistory(nextHistory);

      if (isCorrect) {
        const nextStreak = streak + 1;
        const nextMaxStreak = Math.max(maxStreak, nextStreak);
        setStreak(nextStreak);
        setMaxStreak(nextMaxStreak);

        const basePoints = currentQuestion.difficulty === 3 ? 130 : currentQuestion.difficulty === 2 ? 115 : 100;
        const streakBonus = Math.min(60, nextStreak * 10);
        const nextScore = score + basePoints + streakBonus;
        setScore(nextScore);

        if (nextStreak > 0 && nextStreak % 3 === 0) {
          playStreakSound();
        } else {
          playCorrectSound();
        }

        if (autoAdvance) {
          autoAdvanceTimeoutRef.current = window.setTimeout(
            () => advanceToNext(nextHistory, nextScore, nextMaxStreak),
            1600
          );
        }
      } else {
        setStreak(0);
        playWrongSound();

        if (modeType === "survival") {
          const nextLives = lives - 1;
          setLives(nextLives);
          if (nextLives <= 0) {
            autoAdvanceTimeoutRef.current = window.setTimeout(() => {
              finishGame("lives_depleted", nextHistory, score, maxStreak);
            }, 2200);
            return;
          }
        }

        if (autoAdvance) {
          autoAdvanceTimeoutRef.current = window.setTimeout(
            () => advanceToNext(nextHistory, score, maxStreak),
            2600
          );
        }
      }
    },
    [
      advanceToNext,
      autoAdvance,
      currentQuestion,
      finishGame,
      history,
      isAnswerRevealed,
      lives,
      maxStreak,
      modeType,
      score,
      streak,
    ]
  );

  // Refs for clean timer timeout handling without side-effects inside state updaters
  const survivalTimeoutHandlerRef = useRef<() => void>(() => {});
  const fixedTimeoutHandlerRef = useRef<() => void>(() => {});

  useEffect(() => {
    survivalTimeoutHandlerRef.current = () => {
      playWrongSound();
      const timeSpentSec = Math.round(survivalTotalMs / 1000);
      let nextHist = history;
      if (currentQuestion) {
        nextHist = [
          ...history,
          {
            question: currentQuestion,
            userAnswer: "(Waktu Habis)",
            isCorrect: false,
            timeSpentSec,
          },
        ];
        setHistory(nextHist);
      }
      setStreak(0);
      const remaining = lives - 1;
      setLives(remaining);
      if (remaining <= 0) {
        finishGame("lives_depleted", nextHist, score, maxStreak);
      } else {
        advanceToNext(nextHist, score, maxStreak);
      }
    };

    fixedTimeoutHandlerRef.current = () => {
      finishGame("time_out");
    };
  }, [
    advanceToNext,
    currentQuestion,
    finishGame,
    history,
    lives,
    maxStreak,
    score,
    survivalTotalMs,
  ]);

  useEffect(() => {
    if (gameState !== "playing" || isAnswerRevealed) return;

    const interval = window.setInterval(() => {
      if (modeType === "survival") {
        survivalMsRef.current = Math.max(0, survivalMsRef.current - 100);
        setSurvivalRemainingMs(survivalMsRef.current);
        if (survivalMsRef.current <= 0) {
          window.clearInterval(interval);
          survivalTimeoutHandlerRef.current();
          return;
        }
      }

      if (modeType === "fixed" && fixedTimeLimitMinutes > 0) {
        fixedMsRef.current = Math.max(0, fixedMsRef.current - 100);
        setFixedRemainingMs(fixedMsRef.current);
        if (fixedMsRef.current <= 0) {
          window.clearInterval(interval);
          fixedTimeoutHandlerRef.current();
        }
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [fixedTimeLimitMinutes, gameState, isAnswerRevealed, modeType]);

  // Keyboard shortcuts: 1-4 / A-D to answer, Enter / Space / ArrowRight to advance
  useEffect(() => {
    if (gameState !== "playing" || !currentQuestion) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (!isAnswerRevealed) {
        const keyLower = e.key.toLowerCase();
        let idx = -1;
        if (keyLower === "1" || keyLower === "a") idx = 0;
        else if (keyLower === "2" || keyLower === "b") idx = 1;
        else if (keyLower === "3" || keyLower === "c") idx = 2;
        else if (keyLower === "4" || keyLower === "d") idx = 3;

        if (idx >= 0 && currentQuestion.options[idx] !== undefined) {
          e.preventDefault();
          handleAnswer(currentQuestion.options[idx]);
        }
      } else if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
        e.preventDefault();
        advanceToNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [advanceToNext, currentQuestion, gameState, handleAnswer, isAnswerRevealed]);

  const summaryTier = useMemo(() => {
    const total = history.length;
    const correct = history.filter((h) => h.isCorrect).length;
    const acc = total > 0 ? Math.round((correct / total) * 100) : 0;

    if (acc >= 90 && total >= 5) {
      return {
        badge: "MASTER POLA ANGKA",
        color: "bg-signal text-black",
        desc: "Luar biasa! Insting membaca matriks horizontal, vertikal, suku ke-n, dan deret Anda sudah sangat tajam.",
      };
    }
    if (acc >= 75) {
      return {
        badge: "DETEKTIF POLA",
        color: "bg-amber-400 text-black",
        desc: "Mantap! Anda cepat menangkap operasi tersembunyi di balik tabel dan barisan angka.",
      };
    }
    if (acc >= 55) {
      return {
        badge: "SOLID & TELITI",
        color: "bg-brand-blue text-white",
        desc: "Bagus! Perbanyak latihan membaca tabel vertikal & pola digit agar makin refleks.",
      };
    }
    return {
      badge: "TERUS BERLATIH",
      color: "bg-neutral-300 text-black",
      desc: "Setiap pola punya ciri khas. Pelajari ringkasan rumus di bawah untuk mempercepat pengenalan berikutnya!",
    };
  }, [history]);

  // =========================================================================
  // LOBBY VIEW
  // =========================================================================
  if (gameState === "lobby") {
    const totalAcc =
      stats.totalAnswered > 0
        ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
        : 0;

    return (
      <PageFrame
        eyebrow="TIU Pola Numerik"
        title="POLA ANGKA RAHASIA."
        description="Pecahkan kode operasi di balik matriks angka horizontal & vertikal, tabel Suku ke-n, kode 3-digit, dan deret loncat sebelum waktu habis."
        showHeader={true}
      >
        <div className="p-4 sm:p-8 lg:p-10 max-w-5xl mx-auto space-y-8">
          {/* Top Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="outline"
              onClick={onBack}
              className="border-2 border-black bg-white hover:bg-neutral-100 font-mono text-xs font-bold uppercase shadow-[3px_3px_0_#10100f]"
            >
              <ArrowLeft className="size-4 mr-1.5" /> Daftar Game
            </Button>

            <Button
              variant="outline"
              onClick={onToggleSound}
              className="border-2 border-black bg-white hover:bg-neutral-100 font-mono text-xs font-bold uppercase shadow-[3px_3px_0_#10100f]"
            >
              {soundOn ? (
                <>
                  <Volume2 className="size-4 mr-1.5 text-emerald-700" /> Suara ON
                </>
              ) : (
                <>
                  <VolumeX className="size-4 mr-1.5 text-brand-red" /> Suara OFF
                </>
              )}
            </Button>
          </div>

          {/* Personal Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="border-2 border-black bg-amber-100 p-4 shadow-[4px_4px_0_#10100f]">
              <div className="font-mono text-[11px] font-bold uppercase text-amber-900">
                Rekor Survival
              </div>
              <div className="text-2xl font-black text-black mt-1" suppressHydrationWarning>
                {stats.survivalHighScore} <span className="text-xs font-mono">PTS</span>
              </div>
            </div>
            <div className="border-2 border-black bg-white p-4 shadow-[4px_4px_0_#10100f]">
              <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">
                Streak Terbaik
              </div>
              <div className="text-2xl font-black text-amber-700 mt-1" suppressHydrationWarning>
                {stats.survivalBestStreak}x 🔥
              </div>
            </div>
            <div className="border-2 border-black bg-white p-4 shadow-[4px_4px_0_#10100f]">
              <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">
                Akurasi Total
              </div>
              <div className="text-2xl font-black text-black mt-1" suppressHydrationWarning>
                {totalAcc}%
              </div>
            </div>
            <div className="border-2 border-black bg-white p-4 shadow-[4px_4px_0_#10100f]">
              <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">
                Sesi Selesai
              </div>
              <div className="text-2xl font-black text-black mt-1" suppressHydrationWarning>
                {stats.totalPlayed}
              </div>
            </div>
          </div>

          {/* Category Picker */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Grid3x3 className="size-5 text-amber-700" />
              <h2 className="font-mono text-sm font-black uppercase tracking-wider">
                1. Pilih Fokus Jenis Pola
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CATEGORY_OPTIONS.map((opt) => {
                const selected = category === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCategory(opt.id)}
                    className={`text-left border-2 border-black p-4 transition-all cursor-pointer ${
                      selected
                        ? "bg-amber-300 shadow-[5px_5px_0_#10100f] -translate-x-0.5 -translate-y-0.5"
                        : "bg-white hover:bg-warm-white shadow-[3px_3px_0_#10100f]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-base uppercase tracking-tight">
                        {opt.title}
                      </span>
                      {selected && (
                        <span className="border border-black bg-black text-white px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                          Aktif
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-[11px] font-bold text-amber-900 mt-0.5">
                      {opt.subtitle}
                    </div>
                    <p className="text-xs text-foreground/80 mt-2 leading-relaxed">
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mode & Config */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border-2 border-black bg-white p-5 space-y-4 shadow-[4px_4px_0_#10100f]">
              <h2 className="font-mono text-sm font-black uppercase tracking-wider">
                2. Mode Permainan
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setModeType("survival")}
                  className={`border-2 border-black p-3 text-left cursor-pointer ${
                    modeType === "survival"
                      ? "bg-amber-500 text-black shadow-[3px_3px_0_#10100f]"
                      : "bg-warm-white hover:bg-neutral-100"
                  }`}
                >
                  <div className="font-mono text-xs font-black uppercase flex items-center gap-1.5">
                    <Heart className="size-3.5 fill-current text-brand-red" /> Survival
                  </div>
                  <p className="text-[11px] mt-1 font-medium">
                    3 nyawa · waktu menyusut (45d → 14d)
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setModeType("fixed")}
                  className={`border-2 border-black p-3 text-left cursor-pointer ${
                    modeType === "fixed"
                      ? "bg-amber-500 text-black shadow-[3px_3px_0_#10100f]"
                      : "bg-warm-white hover:bg-neutral-100"
                  }`}
                >
                  <div className="font-mono text-xs font-black uppercase flex items-center gap-1.5">
                    <Trophy className="size-3.5 text-black" /> Target Soal
                  </div>
                  <p className="text-[11px] mt-1 font-medium">
                    Paket 5 / 10 / 20 soal terstruktur
                  </p>
                </button>
              </div>

              {modeType === "fixed" && (
                <div className="space-y-3 pt-2 border-t-2 border-black/15">
                  <div>
                    <div className="font-mono text-xs font-bold uppercase mb-1.5">
                      Jumlah Soal
                    </div>
                    <div className="flex gap-2">
                      {([5, 10, 20] as const).map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setFixedCount(n)}
                          className={`flex-1 border-2 border-black py-2 font-mono text-xs font-black cursor-pointer ${
                            fixedCount === n
                              ? "bg-black text-white"
                              : "bg-white hover:bg-neutral-100"
                          }`}
                        >
                          {n} Soal
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-xs font-bold uppercase mb-1.5">
                      Batas Waktu Total
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: "Bebas", val: 0 },
                        { label: "2 Mnt", val: 2 },
                        { label: "4 Mnt", val: 4 },
                        { label: "6 Mnt", val: 6 },
                        { label: "10 Mnt", val: 10 },
                      ].map((t) => (
                        <button
                          key={t.val}
                          type="button"
                          onClick={() => setFixedTimeLimitMinutes(t.val)}
                          className={`border-2 border-black px-3 py-1.5 font-mono text-xs font-bold cursor-pointer ${
                            fixedTimeLimitMinutes === t.val
                              ? "bg-black text-white"
                              : "bg-white hover:bg-neutral-100"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="border-2 border-black bg-warm-white p-5 flex flex-col justify-between space-y-5 shadow-[4px_4px_0_#10100f]">
              <div className="space-y-3">
                <h2 className="font-mono text-sm font-black uppercase tracking-wider">
                  3. Aturan & Kontrol Cepat
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-foreground/90">
                  <li className="flex items-start gap-2">
                    <Sparkles className="size-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>
                      Setiap jawaban langsung membuka <strong>rumus pola</strong> baris/kolom/suku lengkap.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Flame className="size-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>
                      Jawaban benar beruntun memberi bonus combo hingga <strong>+60 PTS</strong> per soal.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="size-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>
                      Pintasan keyboard: tombol <kbd className="border border-black bg-white px-1 font-mono text-[11px]">A–D</kbd> atau <kbd className="border border-black bg-white px-1 font-mono text-[11px]">1–4</kbd>, lanjut dengan <kbd className="border border-black bg-white px-1 font-mono text-[11px]">Enter</kbd>.
                    </span>
                  </li>
                </ul>

                <label className="flex items-center gap-2 pt-2 cursor-pointer font-mono text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={autoAdvance}
                    onChange={(e) => setAutoAdvance(e.target.checked)}
                    className="size-4 accent-amber-600"
                  />
                  Otomatis lanjut ke soal berikutnya setelah menjawab
                </label>
              </div>

              <Button
                onClick={startGame}
                className="w-full h-14 border-2 border-black bg-amber-600 hover:bg-amber-700 text-white font-mono text-base font-black uppercase tracking-wider shadow-[5px_5px_0_#10100f] cursor-pointer"
              >
                <Play className="size-5 mr-2 fill-current" /> Mulai Main Sekarang
              </Button>
            </div>
          </div>
        </div>
      </PageFrame>
    );
  }

  // =========================================================================
  // SUMMARY VIEW
  // =========================================================================
  if (gameState === "summary") {
    const total = history.length;
    const correctCount = history.filter((h) => h.isCorrect).length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const avgTime =
      total > 0
        ? (history.reduce((sum, item) => sum + item.timeSpentSec, 0) / total).toFixed(1)
        : "0";

    return (
      <PageFrame
        eyebrow="Hasil Sesi"
        title="EVALUASI POLA ANGKA."
        description="Ringkasan performa dan pembahasan rumus setiap pola soal yang telah dikerjakan."
        showHeader={false}
      >
        <div className="p-4 sm:p-8 lg:p-10 max-w-4xl mx-auto space-y-8">
          <div className="border-2 border-black bg-white p-6 sm:p-8 shadow-[6px_6px_0_#10100f] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-black pb-4">
              <span
                className={`border-2 border-black px-3 py-1 font-mono text-xs font-black uppercase ${summaryTier.color}`}
              >
                {summaryTier.badge}
              </span>
              <span className="font-mono text-xs font-bold uppercase text-muted-foreground">
                Mode: {modeType === "survival" ? "Survival 3 Nyawa" : `${fixedCount} Soal`}
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
                Skor Akhir: {score} PTS
              </h2>
              <p className="text-sm text-foreground/80">{summaryTier.desc}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="border-2 border-black bg-warm-white p-3">
                <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">
                  Benar
                </div>
                <div className="text-2xl font-black">
                  {correctCount}/{total}
                </div>
              </div>
              <div className="border-2 border-black bg-warm-white p-3">
                <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">
                  Akurasi
                </div>
                <div className="text-2xl font-black text-amber-700">{accuracy}%</div>
              </div>
              <div className="border-2 border-black bg-warm-white p-3">
                <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">
                  Max Streak
                </div>
                <div className="text-2xl font-black">{maxStreak}x 🔥</div>
              </div>
              <div className="border-2 border-black bg-warm-white p-3">
                <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">
                  Rata-Rata
                </div>
                <div className="text-2xl font-black">{avgTime}d</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                onClick={startGame}
                className="h-12 px-6 border-2 border-black bg-amber-600 hover:bg-amber-700 text-white font-mono text-xs font-black uppercase shadow-[4px_4px_0_#10100f]"
              >
                <RotateCcw className="size-4 mr-1.5" /> Main Lagi
              </Button>
              <Button
                variant="outline"
                onClick={() => setGameState("lobby")}
                className="h-12 px-6 border-2 border-black bg-white hover:bg-neutral-100 font-mono text-xs font-black uppercase shadow-[4px_4px_0_#10100f]"
              >
                Ubah Pengaturan
              </Button>
              <Button
                variant="outline"
                onClick={onBack}
                className="h-12 px-6 border-2 border-black bg-warm-white hover:bg-neutral-200 font-mono text-xs font-bold uppercase"
              >
                <ArrowLeft className="size-4 mr-1.5" /> Daftar Game
              </Button>
            </div>
          </div>

          {/* Review Breakdown */}
          {history.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-mono text-sm font-black uppercase tracking-wider">
                Pembahasan Pola ({history.length} Soal)
              </h3>
              <div className="space-y-4">
                {history.map((item, idx) => (
                  <div
                    key={`${item.question.id}-${idx}`}
                    className={`border-2 border-black p-4 sm:p-5 space-y-4 shadow-[4px_4px_0_#10100f] ${
                      item.isCorrect ? "bg-white" : "bg-rose-50/70"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="border border-black bg-amber-200 px-2 py-0.5 font-mono text-[11px] font-black uppercase">
                          #{idx + 1} · {KIND_LABELS[item.question.kind]}
                        </span>
                        <span className="font-mono text-xs font-bold text-muted-foreground">
                          {item.question.patternName}
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 border border-black px-2 py-0.5 font-mono text-xs font-black uppercase ${
                          item.isCorrect
                            ? "bg-emerald-600 text-white"
                            : "bg-brand-red text-white"
                        }`}
                      >
                        {item.isCorrect ? (
                          <>
                            <Check className="size-3.5" /> Benar ({item.timeSpentSec}d)
                          </>
                        ) : (
                          <>
                            <X className="size-3.5" /> Jawab: {item.userAnswer} · Kunci:{" "}
                            {item.question.correctAnswer}
                          </>
                        )}
                      </span>
                    </div>

                    <div className="grid md:grid-cols-[auto_1fr] gap-5 items-center">
                      <div className="flex justify-center">
                        <PolaAngkaDisplay
                          question={item.question}
                          revealed={true}
                          wasCorrect={item.isCorrect}
                          compact={true}
                        />
                      </div>

                      <div className="space-y-2 text-xs sm:text-sm">
                        <div className="inline-block border border-black bg-signal px-2.5 py-0.5 font-mono text-xs font-black">
                          Rumus: {item.question.formulaHint}
                        </div>
                        <ul className="space-y-1 text-foreground/90 font-mono text-xs">
                          {item.question.steps.map((s, sIdx) => (
                            <li key={sIdx}>• {s}</li>
                          ))}
                        </ul>
                        <p className="text-xs text-muted-foreground italic">
                          Trik: {item.question.tip}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </PageFrame>
    );
  }

  // =========================================================================
  // PLAYING VIEW
  // =========================================================================
  if (!currentQuestion) return null;

  const isCorrectSelected =
    isAnswerRevealed && selectedOption === currentQuestion.correctAnswer;

  const timerPct =
    modeType === "survival" && survivalTotalMs > 0
      ? Math.max(0, Math.min(100, (survivalRemainingMs / survivalTotalMs) * 100))
      : 100;

  const remainingSecDisplay =
    modeType === "survival"
      ? Math.ceil(survivalRemainingMs / 1000)
      : Math.ceil(fixedRemainingMs / 1000);

  const formattedFixedTime = `${Math.floor(remainingSecDisplay / 60)}:${String(
    remainingSecDisplay % 60
  ).padStart(2, "0")}`;

  return (
    <PageFrame
      eyebrow="TIU Pola Numerik"
      title="POLA ANGKA RAHASIA."
      description="Tebak angka tersembunyi pada tabel pola baris, kolom, suku ke-n, dan deret loncat."
      showHeader={false}
    >
      <div className="p-3 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-5">
        {/* Top HUD Bar */}
        <div className="border-2 border-black bg-white p-3 sm:p-4 shadow-[4px_4px_0_#10100f] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => finishGame("all_questions_answered")}
                className="border-2 border-black bg-warm-white hover:bg-neutral-200 font-mono text-xs font-bold uppercase"
              >
                <ArrowLeft className="size-3.5 mr-1" /> Selesai
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onToggleSound}
                className="border-2 border-black bg-white hover:bg-neutral-100"
                aria-label="Toggle Suara"
              >
                {soundOn ? (
                  <Volume2 className="size-4 text-emerald-700" />
                ) : (
                  <VolumeX className="size-4 text-brand-red" />
                )}
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-5 font-mono text-xs sm:text-sm font-black">
              {modeType === "survival" ? (
                <div className="flex items-center gap-1" aria-label={`Nyawa ${lives}`}>
                  {[0, 1, 2].map((idx) => (
                    <Heart
                      key={idx}
                      className={`size-5 ${
                        idx < lives
                          ? "fill-brand-red text-brand-red"
                          : "text-neutral-300"
                      }`}
                    />
                  ))}
                </div>
              ) : (
                <span className="border border-black bg-amber-200 px-2.5 py-0.5">
                  Soal {currentIndex + 1}/{questions.length}
                </span>
              )}

              <span className="flex items-center gap-1 text-amber-700">
                <Flame className="size-4 fill-current" /> {streak}x
              </span>

              <span className="flex items-center gap-1">
                <Trophy className="size-4 text-amber-600" /> {score}
              </span>

              {(modeType === "survival" || fixedTimeLimitMinutes > 0) && (
                <span
                  className={`flex items-center gap-1 border border-black px-2 py-0.5 tabular-nums ${
                    remainingSecDisplay <= 8
                      ? "bg-brand-red text-white animate-pulse"
                      : "bg-warm-white text-black"
                  }`}
                >
                  <Clock className="size-3.5" />{" "}
                  {modeType === "survival" ? `${remainingSecDisplay}d` : formattedFixedTime}
                </span>
              )}
            </div>
          </div>

          {modeType === "survival" && (
            <div className="h-2.5 w-full border border-black bg-neutral-200 overflow-hidden">
              <div
                className={`h-full transition-all duration-100 ${
                  timerPct <= 25 ? "bg-brand-red" : "bg-amber-500"
                }`}
                style={{ width: `${timerPct}%` }}
              />
            </div>
          )}
        </div>

        {/* Question Card */}
        <div className="border-2 border-black bg-white p-5 sm:p-8 shadow-[6px_6px_0_#10100f] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black/15 pb-3">
            <span className="border border-black bg-amber-300 px-3 py-1 font-mono text-xs font-black uppercase">
              {KIND_LABELS[currentQuestion.kind]}
            </span>
            <span className="font-mono text-xs font-bold uppercase text-muted-foreground">
              Level:{" "}
              {currentQuestion.difficulty === 1
                ? "Mudah"
                : currentQuestion.difficulty === 2
                ? "Sedang"
                : "Menantang"}
            </span>
          </div>

          <p className="text-center text-sm sm:text-base font-bold text-foreground/90">
            {currentQuestion.prompt}
          </p>

          <div className="py-2 flex justify-center">
            <PolaAngkaDisplay
              question={currentQuestion}
              revealed={isAnswerRevealed}
              wasCorrect={isCorrectSelected}
            />
          </div>

          {/* 4 Option Buttons */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2">
            {currentQuestion.options.map((opt, idx) => {
              const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
              const isSelected = selectedOption === opt;
              const isRightOpt = opt === currentQuestion.correctAnswer;

              let btnStyle =
                "bg-warm-white hover:bg-amber-100 text-black shadow-[4px_4px_0_#10100f]";
              if (isAnswerRevealed) {
                if (isRightOpt) {
                  btnStyle = "bg-emerald-600 text-white shadow-[4px_4px_0_#10100f]";
                } else if (isSelected) {
                  btnStyle = "bg-brand-red text-white shadow-[2px_2px_0_#10100f]";
                } else {
                  btnStyle = "bg-neutral-100 text-neutral-400 opacity-70";
                }
              }

              return (
                <button
                  key={`${opt}-${idx}`}
                  type="button"
                  disabled={isAnswerRevealed}
                  onClick={() => handleAnswer(opt)}
                  className={`border-2 border-black px-4 py-3.5 sm:py-4 flex items-center justify-between gap-2 transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span className="border border-black/40 bg-white/80 text-black px-2 py-0.5 font-mono text-xs font-black">
                    {letter}
                  </span>
                  <span className="font-mono text-xl sm:text-2xl font-black tabular-nums flex-1 text-center">
                    {opt}
                  </span>
                  <span className="w-5 flex justify-end">
                    {isAnswerRevealed && isRightOpt && <Check className="size-5" />}
                    {isAnswerRevealed && isSelected && !isRightOpt && (
                      <X className="size-5" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Pattern Revealed Explanation Panel */}
          {isAnswerRevealed && (
            <div
              className={`border-2 border-black p-4 sm:p-5 space-y-3 ${
                isCorrectSelected ? "bg-emerald-50" : "bg-amber-50"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-black uppercase">
                  <Lightbulb className="size-4 text-amber-700" />
                  Pola Terungkap: {currentQuestion.patternName}
                </div>
                <span className="border border-black bg-signal px-2.5 py-0.5 font-mono text-xs font-black">
                  {currentQuestion.formulaHint}
                </span>
              </div>

              <ul className="space-y-1 font-mono text-xs text-foreground/90">
                {currentQuestion.steps.map((step, sIdx) => (
                  <li key={sIdx}>• {step}</li>
                ))}
              </ul>

              <p className="text-xs text-muted-foreground border-t border-black/15 pt-2">
                <strong>Trik Cepat:</strong> {currentQuestion.tip}
              </p>

              <div className="flex justify-end pt-1">
                <Button
                  onClick={() => advanceToNext()}
                  className="h-10 px-5 border-2 border-black bg-black hover:bg-neutral-800 text-white font-mono text-xs font-black uppercase"
                >
                  {modeType === "fixed" && currentIndex + 1 >= questions.length
                    ? "Lihat Hasil"
                    : "Soal Berikutnya"}{" "}
                  <ArrowRight className="size-3.5 ml-1.5" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageFrame>
  );
}
