"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Eraser,
  Flame,
  Heart,
  Layers,
  Lightbulb,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { PageFrame } from "@/components/page-frame";
import { Button } from "@/components/ui/button";
import { FiguralAnimPlayer, FiguralStimulusView, FiguralTileSvg } from "@/components/figural-svg";
import {
  calculateFiguralScore,
  generateFiguralQuestion,
  generateFiguralSet,
  getFiguralSurvivalTimeLimit,
  getTemplateCounts,
  resolveMixedLevel,
} from "@/lib/figural-engine";
import type {
  FiguralCategory,
  FiguralConcreteLevel,
  FiguralGameMode,
  FiguralLevel,
  FiguralOptionKey,
  FiguralQuestion,
} from "@/lib/figural-types";
import {
  isSoundEnabled,
  playCorrectSound,
  playGameOverSound,
  playStreakSound,
  playWrongSound,
  setSoundEnabled,
  startBackgroundMusic,
  stopBackgroundMusic,
} from "@/lib/game-sound";
import {
  createDefaultFiguralStats,
  readFiguralStats,
  updateFiguralStats,
  type GameStats,
} from "@/lib/game-storage";

interface AnswerHistoryItem {
  question: FiguralQuestion;
  userAnswer: FiguralOptionKey | "TIMEOUT";
  isCorrect: boolean;
  usedHint: boolean;
  earnedPoints: number;
  timeSpentSec: number;
}

interface ScratchStroke {
  color: string;
  points: [number, number][];
}

interface FiguralGameClientProps {
  onBack?: () => void;
  soundOn?: boolean;
  onToggleSound?: () => void;
}

const CATEGORY_OPTIONS: { id: FiguralCategory; title: string; subtitle: string; desc: string }[] = [
  {
    id: "mixed",
    title: "Campuran Semua",
    subtitle: "Analogi, Serial, & Matriks",
    desc: "Kombinasi acak ketiga tipe penalaran figural dari 45 template generator.",
  },
  {
    id: "analogi",
    title: "Analogi Figural",
    subtitle: "Hubungan P : Q :: R : ?",
    desc: "Rotasi, pencerminan, XNOR kisi, graf komplemen, proyeksi histogram, & orbit.",
  },
  {
    id: "serial",
    title: "Serial Figural",
    subtitle: "Deret Perubahan Berurutan",
    desc: "Jarum ganda, orbit kisi, odometer pemicu, biliar pantul, cincin XOR, & geser toroidal.",
  },
  {
    id: "matriks",
    title: "Matriks 3×3",
    subtitle: "Sintesis Baris & Kolom",
    desc: "Latin Square, operasi himpunan (∪/∩/⊕/\\), vektor 2D, kabel S₃, & modulo-3.",
  },
];

const LEVEL_OPTIONS: { id: FiguralLevel; title: string; badge: string; desc: string }[] = [
  {
    id: "mixed",
    title: "Campuran Bertahap",
    badge: "45 Template",
    desc: "Mulai dari SKD Mudah, naik ke Sedang, lalu menantang ke HOTS seiring progres soal.",
  },
  {
    id: "mudah",
    title: "SKD Mudah",
    badge: "15 Template",
    desc: "Pola rotasi 90°, cermin, pertumbuhan sisi, jarum jam, Latin Square, dan gabungan dasar.",
  },
  {
    id: "sedang",
    title: "Sedang",
    badge: "15 Template",
    desc: "Multi-atribut, 2 jarum berlawanan, orbit tepi kisi, irisan/XOR, dan pecahan juring.",
  },
  {
    id: "hots",
    title: "HOTS / Sulit",
    badge: "15 Template",
    desc: "Graf komplemen, odometer pemicu, biliar, toroidal, vektor 2D, kabel S₃, & mod-3.",
  },
];

const SURVIVAL_MAX_HINTS = 3;

export function FiguralGameClient({
  onBack,
  soundOn: soundOnProp,
  onToggleSound: onToggleSoundProp,
}: FiguralGameClientProps) {
  const [localSoundOn, setLocalSoundOn] = useState(true);
  const effectiveSoundOn = soundOnProp !== undefined ? soundOnProp : localSoundOn;

  const toggleSound = useCallback(() => {
    if (onToggleSoundProp) {
      onToggleSoundProp();
    } else {
      setLocalSoundOn((prev) => {
        const next = !prev;
        setSoundEnabled(next);
        return next;
      });
    }
  }, [onToggleSoundProp]);

  // Config
  const [category, setCategory] = useState<FiguralCategory>("mixed");
  const [level, setLevel] = useState<FiguralLevel>("mixed");
  const [modeType, setModeType] = useState<FiguralGameMode>("survival");
  const [fixedCount, setFixedCount] = useState<5 | 10 | 20>(10);
  const [fixedTimeLimitMinutes, setFixedTimeLimitMinutes] = useState<number>(5);

  // Match state
  const [gameState, setGameState] = useState<"lobby" | "playing" | "summary">("lobby");
  const [stats, setStats] = useState<GameStats>(createDefaultFiguralStats);
  const [questions, setQuestions] = useState<FiguralQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [hintsRemaining, setHintsRemaining] = useState(SURVIVAL_MAX_HINTS);
  const [history, setHistory] = useState<AnswerHistoryItem[]>([]);
  const [expandedReviewIds, setExpandedReviewIds] = useState<Record<string, boolean>>({});

  // Question interaction
  const [selectedOption, setSelectedOption] = useState<FiguralOptionKey | "TIMEOUT" | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [hintShown, setHintShown] = useState(false);

  // Timers
  const [survivalRemainingMs, setSurvivalRemainingMs] = useState(45000);
  const [survivalTotalMs, setSurvivalTotalMs] = useState(45000);
  const [fixedRemainingMs, setFixedRemainingMs] = useState(300000);
  const questionStartTimeRef = useRef(0);
  const recentTemplatesRef = useRef<string[]>([]);

  // Scratchpad drawing state
  const [drawActive, setDrawActive] = useState(false);
  const [penColor, setPenColor] = useState("#e11d48");
  const [strokes, setStrokes] = useState<ScratchStroke[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<ScratchStroke | null>(null);
  const strokesRef = useRef<ScratchStroke[]>([]);

  const templateCounts = useMemo(() => getTemplateCounts(), []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setStats(readFiguralStats());
      if (soundOnProp === undefined) {
        setLocalSoundOn(isSoundEnabled());
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [soundOnProp]);

  useEffect(() => {
    if (gameState === "playing" && effectiveSoundOn) {
      startBackgroundMusic("hitung");
    } else {
      stopBackgroundMusic();
    }
    return () => stopBackgroundMusic();
  }, [effectiveSoundOn, gameState]);

  const currentQuestion = questions[currentIndex] as FiguralQuestion | undefined;

  const finishGame = useCallback(
    (finalHistory: AnswerHistoryItem[], finalScore: number, bestStreak: number) => {
      stopBackgroundMusic();
      const correctCount = finalHistory.filter((h) => h.isCorrect).length;
      const updated = updateFiguralStats({
        mode: modeType,
        fixedCount: modeType === "fixed" ? fixedCount : undefined,
        score: finalScore,
        streak: bestStreak,
        answered: finalHistory.length,
        correct: correctCount,
      });
      setStats(updated);
      setDrawActive(false);
      setGameState("summary");
      if (modeType === "survival" || correctCount === 0) {
        playGameOverSound();
      } else {
        playStreakSound();
      }
    },
    [fixedCount, modeType]
  );

  const startGame = useCallback(() => {
    recentTemplatesRef.current = [];
    let initialQuestions: FiguralQuestion[];
    if (modeType === "fixed") {
      initialQuestions = generateFiguralSet(category, level, fixedCount);
    } else {
      const q1 = generateFiguralQuestion(category, level, 1, recentTemplatesRef.current);
      recentTemplatesRef.current.push(q1.templateId);
      const q2 = generateFiguralQuestion(category, level, 2, recentTemplatesRef.current);
      recentTemplatesRef.current.push(q2.templateId);
      initialQuestions = [q1, q2];
    }

    const firstConcrete: FiguralConcreteLevel =
      level === "mixed" ? resolveMixedLevel(1) : level;
    const firstLimitMs =
      modeType === "survival" ? getFiguralSurvivalTimeLimit(firstConcrete, 1) * 1000 : 0;

    setQuestions(initialQuestions);
    setCurrentIndex(0);
    setLives(3);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setHintsRemaining(SURVIVAL_MAX_HINTS);
    setHistory([]);
    setExpandedReviewIds({});
    setSelectedOption(null);
    setIsAnswerRevealed(false);
    setHintShown(false);
    strokesRef.current = [];
    setStrokes([]);
    setDrawActive(false);
    setSurvivalRemainingMs(firstLimitMs);
    setSurvivalTotalMs(firstLimitMs);
    setFixedRemainingMs(fixedTimeLimitMinutes * 60 * 1000);
    questionStartTimeRef.current = Date.now();
    setGameState("playing");
  }, [category, fixedCount, fixedTimeLimitMinutes, level, modeType]);

  const handleToggleHint = useCallback(() => {
    if (isAnswerRevealed || hintShown) {
      if (hintShown) setHintShown(false);
      return;
    }
    if (modeType === "survival") {
      if (hintsRemaining <= 0) return;
      setHintsRemaining((h) => h - 1);
    }
    setHintShown(true);
  }, [hintShown, hintsRemaining, isAnswerRevealed, modeType]);

  const handleAnswer = useCallback(
    (chosenKey: FiguralOptionKey | "TIMEOUT") => {
      if (isAnswerRevealed || !currentQuestion) return;

      const isTimeout = chosenKey === "TIMEOUT";
      const isCorrect = !isTimeout && chosenKey === currentQuestion.answer;
      const elapsedSec = Math.max(0.2, (Date.now() - questionStartTimeRef.current) / 1000);
      const remainingRatio =
        modeType === "survival" && survivalTotalMs > 0
          ? survivalRemainingMs / survivalTotalMs
          : 0.5;

      let nextScore = score;
      let nextStreak = streak;
      let nextMaxStreak = maxStreak;
      let earnedPoints = 0;

      if (isCorrect) {
        nextStreak = streak + 1;
        nextMaxStreak = Math.max(maxStreak, nextStreak);
        earnedPoints = calculateFiguralScore({
          level: currentQuestion.level,
          mode: modeType,
          streak: nextStreak,
          usedHint: hintShown,
          remainingRatio,
        });
        nextScore += earnedPoints;
        if (nextStreak > 0 && nextStreak % 3 === 0) playStreakSound();
        else playCorrectSound();
      } else {
        nextStreak = 0;
        if (modeType === "survival") {
          setLives((l) => Math.max(0, l - 1));
        }
        playWrongSound();
      }

      const item: AnswerHistoryItem = {
        question: currentQuestion,
        userAnswer: chosenKey,
        isCorrect,
        usedHint: hintShown,
        earnedPoints,
        timeSpentSec: Number(elapsedSec.toFixed(1)),
      };

      setScore(nextScore);
      setStreak(nextStreak);
      setMaxStreak(nextMaxStreak);
      setHistory((prev) => [...prev, item]);
      setSelectedOption(chosenKey);
      setIsAnswerRevealed(true);
    },
    [
      currentQuestion,
      hintShown,
      isAnswerRevealed,
      maxStreak,
      modeType,
      score,
      streak,
      survivalRemainingMs,
      survivalTotalMs,
    ]
  );

  const advanceToNext = useCallback(() => {
    if (!currentQuestion) return;

    const latestLives = lives;
    if (modeType === "survival" && latestLives <= 0) {
      finishGame(history, score, maxStreak);
      return;
    }

    if (modeType === "fixed" && currentIndex + 1 >= questions.length) {
      finishGame(history, score, maxStreak);
      return;
    }

    const nextIdx = currentIndex + 1;
    let nextQuestion = questions[nextIdx];
    if (modeType === "survival" && nextIdx >= questions.length - 1) {
      const generated = generateFiguralQuestion(
        category,
        level,
        nextIdx + 2,
        recentTemplatesRef.current
      );
      recentTemplatesRef.current.push(generated.templateId);
      if (recentTemplatesRef.current.length > 6) recentTemplatesRef.current.shift();
      setQuestions((prev) => [...prev, generated]);
      if (!nextQuestion) nextQuestion = generated;
    }

    if (modeType === "survival" && nextQuestion) {
      const nextLimitMs = getFiguralSurvivalTimeLimit(nextQuestion.level, nextIdx + 1) * 1000;
      setSurvivalRemainingMs(nextLimitMs);
      setSurvivalTotalMs(nextLimitMs);
    }

    setCurrentIndex(nextIdx);
    setSelectedOption(null);
    setIsAnswerRevealed(false);
    setHintShown(false);
    strokesRef.current = [];
    setStrokes([]);
    questionStartTimeRef.current = Date.now();
  }, [
    category,
    currentIndex,
    currentQuestion,
    finishGame,
    history,
    level,
    lives,
    maxStreak,
    modeType,
    questions,
    score,
  ]);

  // Active game timers (paused immediately when answer is revealed so player can study animation!)
  useEffect(() => {
    if (gameState !== "playing" || !currentQuestion || isAnswerRevealed) return;

    const interval = window.setInterval(() => {
      if (modeType === "survival") {
        setSurvivalRemainingMs((prev) => {
          const next = prev - 100;
          if (next <= 0) {
            window.clearInterval(interval);
            handleAnswer("TIMEOUT");
            return 0;
          }
          return next;
        });
      } else if (fixedTimeLimitMinutes > 0) {
        setFixedRemainingMs((prev) => {
          const next = prev - 100;
          if (next <= 0) {
            window.clearInterval(interval);
            finishGame(history, score, maxStreak);
            return 0;
          }
          return next;
        });
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [
    currentQuestion,
    finishGame,
    fixedTimeLimitMinutes,
    gameState,
    handleAnswer,
    history,
    isAnswerRevealed,
    maxStreak,
    modeType,
    score,
  ]);

  // Keyboard shortcuts
  useEffect(() => {
    if (gameState !== "playing" || !currentQuestion) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const lower = e.key.toLowerCase();

      if (!isAnswerRevealed) {
        if (lower === "h") {
          e.preventDefault();
          handleToggleHint();
          return;
        }
        const idxMap: Record<string, number> = {
          "1": 0, a: 0,
          "2": 1, b: 1,
          "3": 2, c: 2,
          "4": 3, d: 3,
          "5": 4, e: 4,
        };
        if (idxMap[lower] !== undefined && currentQuestion.options[idxMap[lower]]) {
          e.preventDefault();
          handleAnswer(currentQuestion.options[idxMap[lower]].key);
        }
      } else if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
        e.preventDefault();
        advanceToNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [advanceToNext, currentQuestion, gameState, handleAnswer, handleToggleHint, isAnswerRevealed]);

  // Scratchpad redraw
  const redrawScratchpad = useCallback((list: ScratchStroke[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const st of list) {
      if (st.points.length === 0) continue;
      ctx.beginPath();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = st.color;
      ctx.lineWidth = 3 * dpr;
      ctx.moveTo(st.points[0][0] * canvas.width, st.points[0][1] * canvas.height);
      for (let i = 1; i < st.points.length; i++) {
        ctx.lineTo(st.points[i][0] * canvas.width, st.points[i][1] * canvas.height);
      }
      ctx.stroke();
    }
    ctx.restore();
  }, []);

  useEffect(() => {
    redrawScratchpad(strokes);
  }, [strokes, redrawScratchpad]);

  const formatTime = (ms: number) => {
    const sec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const summaryTier = useMemo(() => {
    const total = history.length || 1;
    const correctCount = history.filter((h) => h.isCorrect).length;
    const acc = Math.round((correctCount / total) * 100);
    if (acc >= 90 && history.length >= 5) {
      return {
        badge: "MASTER FIGURAL",
        color: "bg-signal text-black",
        desc: "Sempurna! Insting spasial, rotasi, dan penalaran pola abstrak Anda sangat tajam.",
      };
    }
    if (acc >= 75) {
      return {
        badge: "DETEKTIF POLA",
        color: "bg-brand-blue text-white",
        desc: "Keren! Anda cepat menangkap aturan tersembunyi pada matriks, serial, maupun analogi.",
      };
    }
    if (acc >= 55) {
      return {
        badge: "SOLID & BERKEMBANG",
        color: "bg-amber-300 text-black",
        desc: "Bagus! Manfaatkan animasi pembahasan untuk mengenali pola yang paling sering menjebak.",
      };
    }
    return {
      badge: "TERUS BERLATIH",
      color: "bg-neutral-300 text-black",
      desc: "Jangan ragu memakai Petunjuk sebelum menjawab dan putar ulang Animasi Pembahasan di bawah!",
    };
  }, [history]);

  // =========================================================================
  // 1. LOBBY VIEW
  // =========================================================================
  if (gameState === "lobby") {
    const totalAcc =
      stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 0;

    return (
      <PageFrame
        eyebrow="TIU Penalaran Figural"
        title="ARENA FIGURAL."
        description="Game penalaran figural tak terbatas (Analogi, Serial, & Matriks 3×3) dengan fitur Petunjuk dan Animasi Pembahasan langkah demi langkah di setiap soal."
        showHeader={true}
      >
        <div className="p-4 sm:p-8 lg:p-10 max-w-5xl mx-auto space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {onBack ? (
              <Button
                variant="outline"
                onClick={onBack}
                className="border-2 border-black bg-white hover:bg-neutral-100 font-mono text-xs font-bold uppercase shadow-[3px_3px_0_#10100f]"
              >
                <ArrowLeft className="size-4 mr-1.5" /> Daftar Game
              </Button>
            ) : (
              <Link
                href="/game"
                className="inline-flex items-center gap-1.5 px-3 py-2 border-2 border-black bg-white hover:bg-neutral-100 font-mono text-xs font-bold uppercase shadow-[3px_3px_0_#10100f]"
              >
                <ArrowLeft className="size-4" /> Daftar Game
              </Link>
            )}

            <Button
              variant="outline"
              onClick={toggleSound}
              className="border-2 border-black bg-white hover:bg-neutral-100 font-mono text-xs font-bold uppercase shadow-[3px_3px_0_#10100f]"
            >
              {effectiveSoundOn ? (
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

          {/* Stats strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="border-2 border-black bg-purple-100 p-4 shadow-[4px_4px_0_#10100f]">
              <div className="font-mono text-[11px] font-bold uppercase text-purple-900">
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
              <div className="text-2xl font-black text-amber-600 mt-1" suppressHydrationWarning>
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

          {/* Highlight Banner */}
          <div className="border-2 border-black bg-warm-white p-4 flex flex-wrap items-center justify-between gap-3 shadow-[4px_4px_0_#10100f]">
            <div className="flex items-center gap-2.5">
              <Sparkles className="size-5 text-brand-blue shrink-0" />
              <div className="text-xs sm:text-sm font-medium">
                <strong>{templateCounts.mudah + templateCounts.sedang + templateCounts.hots} Template Generator Otomatis</strong>{" "}
                ({templateCounts.mudah} Mudah + {templateCounts.sedang} Sedang + {templateCounts.hots} HOTS) →{" "}
                <strong>Soal Tidak Terbatas</strong> + <strong>Petunjuk</strong> &amp; <strong>Animasi Pembahasan</strong> tiap soal!
              </div>
            </div>
          </div>

          {/* 1. Category Picker */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Layers className="size-5 text-brand-blue" />
              <h2 className="font-mono text-sm font-black uppercase tracking-wider">
                1. Pilih Kategori Figural
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {CATEGORY_OPTIONS.map((opt) => {
                const selected = category === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCategory(opt.id)}
                    className={`text-left border-2 border-black p-4 transition-all cursor-pointer ${
                      selected
                        ? "bg-purple-200 shadow-[5px_5px_0_#10100f] -translate-x-0.5 -translate-y-0.5"
                        : "bg-white hover:bg-warm-white shadow-[3px_3px_0_#10100f]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-sm uppercase tracking-tight">{opt.title}</span>
                      {selected && (
                        <span className="border border-black bg-black text-white px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                          Aktif
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-[11px] font-bold text-purple-900 mt-0.5">{opt.subtitle}</div>
                    <p className="text-xs text-foreground/80 mt-2 leading-relaxed">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Level Picker */}
          <div className="space-y-3">
            <h2 className="font-mono text-sm font-black uppercase tracking-wider">
              2. Pilih Tingkat Kesulitan
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {LEVEL_OPTIONS.map((opt) => {
                const selected = level === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLevel(opt.id)}
                    className={`text-left border-2 border-black p-4 transition-all cursor-pointer ${
                      selected
                        ? "bg-signal shadow-[5px_5px_0_#10100f] -translate-x-0.5 -translate-y-0.5"
                        : "bg-white hover:bg-warm-white shadow-[3px_3px_0_#10100f]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-sm uppercase tracking-tight">{opt.title}</span>
                      <span className="border border-black bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                        {opt.badge}
                      </span>
                    </div>
                    <p className="text-xs text-foreground/80 mt-2 leading-relaxed">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Mode & Start */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border-2 border-black bg-white p-5 space-y-4 shadow-[4px_4px_0_#10100f]">
              <h2 className="font-mono text-sm font-black uppercase tracking-wider">3. Mode Permainan</h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setModeType("survival")}
                  className={`border-2 border-black p-3.5 text-left transition-all cursor-pointer ${
                    modeType === "survival"
                      ? "bg-brand-blue text-white shadow-[4px_4px_0_#10100f]"
                      : "bg-warm-white hover:bg-neutral-100"
                  }`}
                >
                  <div className="font-black uppercase text-sm flex items-center gap-1.5">
                    <Flame className="size-4" /> Survival Endless
                  </div>
                  <p className={`text-xs mt-1 ${modeType === "survival" ? "text-white/90" : "text-muted-foreground"}`}>
                    3 nyawa, soal tak terbatas, 3× jatah Petunjuk (−25% poin soal).
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setModeType("fixed")}
                  className={`border-2 border-black p-3.5 text-left transition-all cursor-pointer ${
                    modeType === "fixed"
                      ? "bg-brand-blue text-white shadow-[4px_4px_0_#10100f]"
                      : "bg-warm-white hover:bg-neutral-100"
                  }`}
                >
                  <div className="font-black uppercase text-sm flex items-center gap-1.5">
                    <Clock className="size-4" /> Latihan Terukur
                  </div>
                  <p className={`text-xs mt-1 ${modeType === "fixed" ? "text-white/90" : "text-muted-foreground"}`}>
                    Set 5 / 10 / 20 soal, Petunjuk &amp; Animasi bebas dipakai tiap soal.
                  </p>
                </button>
              </div>

              {modeType === "fixed" && (
                <div className="pt-3 border-t border-black/15 flex flex-wrap gap-4">
                  <div className="space-y-1.5">
                    <span className="font-mono text-[11px] font-bold uppercase text-muted-foreground block">
                      Jumlah Soal
                    </span>
                    <div className="flex gap-1.5">
                      {([5, 10, 20] as const).map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => setFixedCount(cnt)}
                          className={`px-3 py-1 border-2 border-black font-mono text-xs font-bold cursor-pointer ${
                            fixedCount === cnt ? "bg-black text-white" : "bg-white"
                          }`}
                        >
                          {cnt}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <span className="font-mono text-[11px] font-bold uppercase text-muted-foreground block">
                      Batas Waktu
                    </span>
                    <div className="flex gap-1.5">
                      {[
                        { val: 5, label: "5m" },
                        { val: 10, label: "10m" },
                        { val: 0, label: "Bebas" },
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setFixedTimeLimitMinutes(opt.val)}
                          className={`px-3 py-1 border-2 border-black font-mono text-xs font-bold cursor-pointer ${
                            fixedTimeLimitMinutes === opt.val ? "bg-black text-white" : "bg-white"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="border-2 border-black bg-purple-700 text-white p-5 flex flex-col justify-between gap-4 shadow-[5px_5px_0_#10100f]">
              <div className="space-y-2">
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-purple-200">
                  Siap Mulai?
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight">
                  Latih Logika Visual Tanpa Batas
                </h3>
                <p className="text-xs sm:text-sm text-purple-100 leading-relaxed">
                  Gunakan tombol <strong>Petunjuk (H)</strong> kapan saja sebelum menjawab, dan pelajari{" "}
                  <strong>Animasi Pembahasan</strong> otomatis setiap selesai menjawab soal.
                </p>
              </div>
              <Button
                onClick={startGame}
                className="w-full h-12 border-2 border-black bg-signal hover:bg-amber-300 text-black font-mono text-sm font-black uppercase tracking-wider shadow-[4px_4px_0_#10100f]"
              >
                <Play className="size-4 mr-2 fill-current" /> Mulai Bermain
              </Button>
            </div>
          </div>
        </div>
      </PageFrame>
    );
  }

  // =========================================================================
  // 2. PLAYING VIEW
  // =========================================================================
  if (gameState === "playing" && currentQuestion) {
    const levelLabel =
      currentQuestion.level === "mudah"
        ? "SKD Mudah"
        : currentQuestion.level === "sedang"
        ? "Sedang"
        : "HOTS";
    const catLabel =
      currentQuestion.category === "analogi"
        ? "Analogi"
        : currentQuestion.category === "serial"
        ? "Serial"
        : "Matriks 3×3";

    const timeDisplay =
      modeType === "survival"
        ? formatTime(survivalRemainingMs)
        : fixedTimeLimitMinutes > 0
        ? formatTime(fixedRemainingMs)
        : "∞";

    const survivalPct =
      modeType === "survival" && survivalTotalMs > 0
        ? Math.max(0, Math.min(100, (survivalRemainingMs / survivalTotalMs) * 100))
        : 100;

    return (
      <PageFrame
        eyebrow="Arena Figural"
        title="ARENA FIGURAL."
        description=""
        showHeader={false}
      >
        {/* Fullscreen Freehand Scratchpad Overlay when active */}
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            if (!drawActive || !canvasRef.current) return;
            const rect = canvasRef.current.getBoundingClientRect();
            const pt: [number, number] = [
              Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1))),
              Math.max(0, Math.min(1, (e.clientY - rect.top) / (rect.height || 1))),
            ];
            const st: ScratchStroke = { color: penColor, points: [pt] };
            activeStrokeRef.current = st;
            strokesRef.current = [...strokesRef.current, st];
            setStrokes(strokesRef.current);
            redrawScratchpad(strokesRef.current);
          }}
          onPointerMove={(e) => {
            if (!drawActive || !activeStrokeRef.current || !canvasRef.current) return;
            const rect = canvasRef.current.getBoundingClientRect();
            const pt: [number, number] = [
              Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1))),
              Math.max(0, Math.min(1, (e.clientY - rect.top) / (rect.height || 1))),
            ];
            activeStrokeRef.current.points.push(pt);
            redrawScratchpad(strokesRef.current);
          }}
          onPointerUp={() => {
            activeStrokeRef.current = null;
          }}
          className={`fixed inset-0 w-screen h-screen z-40 touch-none ${
            drawActive ? "pointer-events-auto cursor-crosshair" : "pointer-events-none"
          }`}
        />

        <div className="p-3 sm:p-6 max-w-5xl mx-auto space-y-4 sm:space-y-5 relative">
          {/* Top HUD */}
          <div className="border-2 border-black bg-white p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2.5 shadow-[4px_4px_0_#10100f] relative z-50">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  stopBackgroundMusic();
                  setDrawActive(false);
                  setGameState("lobby");
                }}
                className="inline-flex items-center gap-1 border-2 border-black bg-warm-white hover:bg-neutral-200 px-2.5 py-1.5 font-mono text-xs font-bold uppercase cursor-pointer"
              >
                <ArrowLeft className="size-3.5" /> Keluar
              </button>
              <span className="border-2 border-black bg-black text-white px-2.5 py-1 font-mono text-xs font-black">
                {modeType === "fixed" ? `${currentIndex + 1} / ${questions.length}` : `SOAL #${currentIndex + 1}`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs font-bold">
              {modeType === "survival" && (
                <div className="flex items-center gap-1 border-2 border-black bg-rose-50 px-2.5 py-1">
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <Heart
                      key={idx}
                      className={`size-4 ${idx < lives ? "fill-brand-red text-brand-red" : "text-neutral-300"}`}
                    />
                  ))}
                </div>
              )}

              <div className="border-2 border-black bg-warm-white px-2.5 py-1">
                SKOR: <span className="text-brand-blue font-black">{score}</span>
              </div>

              <div className="border-2 border-black bg-amber-100 px-2.5 py-1 flex items-center gap-1">
                <Flame className="size-3.5 text-amber-600" /> {streak}x
              </div>

              <div
                className={`border-2 border-black px-2.5 py-1 flex items-center gap-1 ${
                  modeType === "survival" && survivalRemainingMs <= 8000 ? "bg-rose-200 text-brand-red" : "bg-white"
                }`}
              >
                <Clock className="size-3.5" /> {timeDisplay}
              </div>

              <button
                type="button"
                onClick={toggleSound}
                aria-label="Toggle suara"
                className="border-2 border-black bg-white p-1.5 hover:bg-neutral-100 cursor-pointer"
              >
                {effectiveSoundOn ? <Volume2 className="size-4 text-emerald-700" /> : <VolumeX className="size-4 text-brand-red" />}
              </button>

              {/* Scratchpad Pen Controls */}
              <div className="flex items-center gap-1 border-2 border-black bg-warm-white px-1.5 py-1">
                <button
                  type="button"
                  onClick={() => setDrawActive((d) => !d)}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[11px] font-black uppercase cursor-pointer ${
                    drawActive ? "bg-brand-red text-white" : "bg-white border border-black"
                  }`}
                >
                  <PenTool className="size-3" /> {drawActive ? "Selesai" : "Coret"}
                </button>
                {drawActive && (
                  <>
                    {["#e11d48", "#2563eb", "#0f172a"].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setPenColor(c)}
                        style={{ backgroundColor: c }}
                        aria-label={`Warna ${c}`}
                        className={`size-4 rounded-full border border-black cursor-pointer ${
                          penColor === c ? "ring-2 ring-offset-1 ring-black" : ""
                        }`}
                      />
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        strokesRef.current = strokesRef.current.slice(0, -1);
                        setStrokes(strokesRef.current);
                      }}
                      title="Undo coretan"
                      className="p-1 border border-black bg-white hover:bg-neutral-100 cursor-pointer"
                    >
                      <Undo2 className="size-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        strokesRef.current = [];
                        setStrokes([]);
                      }}
                      title="Hapus semua coretan"
                      className="p-1 border border-black bg-white hover:bg-neutral-100 cursor-pointer"
                    >
                      <Eraser className="size-3" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Survival countdown bar */}
          {modeType === "survival" && (
            <div className="h-2.5 border-2 border-black bg-white overflow-hidden">
              <div
                className={`h-full transition-all duration-100 ${
                  survivalPct > 35 ? "bg-brand-blue" : "bg-brand-red"
                }`}
                style={{ width: `${survivalPct}%` }}
              />
            </div>
          )}

          {/* Question Card */}
          <div className="border-2 border-black bg-white p-4 sm:p-6 space-y-5 shadow-[5px_5px_0_#10100f]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="border border-black bg-purple-100 text-purple-950 px-2.5 py-0.5 font-mono text-[11px] font-black uppercase">
                  {catLabel}
                </span>
                <span
                  className={`border border-black px-2.5 py-0.5 font-mono text-[11px] font-black uppercase ${
                    currentQuestion.level === "mudah"
                      ? "bg-emerald-100 text-emerald-900"
                      : currentQuestion.level === "sedang"
                      ? "bg-amber-100 text-amber-900"
                      : "bg-rose-100 text-rose-900"
                  }`}
                >
                  {levelLabel}
                </span>
              </div>

              {!isAnswerRevealed && (
                <button
                  type="button"
                  onClick={handleToggleHint}
                  disabled={modeType === "survival" && hintsRemaining <= 0 && !hintShown}
                  className={`inline-flex items-center gap-1.5 border-2 border-black px-3 py-1.5 font-mono text-xs font-bold uppercase shadow-[2px_2px_0_#10100f] transition-colors cursor-pointer disabled:opacity-40 ${
                    hintShown ? "bg-amber-300 text-black" : "bg-amber-100 hover:bg-amber-200 text-black"
                  }`}
                >
                  <Lightbulb className="size-3.5" />
                  {hintShown ? "Tutup Petunjuk" : "Minta Petunjuk (H)"}
                  {modeType === "survival" && !hintShown && (
                    <span className="ml-1 px-1.5 bg-black text-white text-[10px]">
                      {hintsRemaining}×
                    </span>
                  )}
                </button>
              )}
            </div>

            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-black tracking-tight">{currentQuestion.title}</h2>
              <p className="text-xs sm:text-sm text-muted-foreground">{currentQuestion.prompt}</p>
            </div>

            {/* On-demand Hint Drawer before answering */}
            {hintShown && !isAnswerRevealed && (
              <div className="border-2 border-black bg-amber-50 p-3.5 text-xs sm:text-sm text-amber-950 space-y-1 shadow-[3px_3px_0_#10100f]">
                <div className="font-mono text-xs font-black uppercase flex items-center gap-1.5">
                  <Lightbulb className="size-4 text-amber-600" /> Petunjuk Pola
                  {modeType === "survival" && (
                    <span className="ml-auto font-normal text-[11px] text-amber-800">
                      (Penalti −25% poin soal)
                    </span>
                  )}
                </div>
                <p>{currentQuestion.hint}</p>
              </div>
            )}

            {/* Stimulus */}
            <div className="border-2 border-black bg-warm-white p-4 sm:p-6 flex items-center justify-center overflow-x-auto">
              <FiguralStimulusView stimulus={currentQuestion.stimulus} />
            </div>

            {/* Options A-E */}
            <div className="space-y-2">
              <div className="font-mono text-xs font-bold uppercase text-muted-foreground">
                Pilih Jawaban (A–E atau tekan 1–5):
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
                {currentQuestion.options.map((opt) => {
                  const isCorrectOpt = opt.key === currentQuestion.answer;
                  const isChosen = selectedOption === opt.key;
                  let cardClass =
                    "border-2 border-black bg-white hover:bg-blue-50 shadow-[3px_3px_0_#10100f] hover:-translate-y-0.5";
                  if (isAnswerRevealed) {
                    if (isCorrectOpt) {
                      cardClass = "border-2 border-black bg-emerald-200 shadow-[4px_4px_0_#10100f]";
                    } else if (isChosen) {
                      cardClass = "border-2 border-black bg-rose-200 shadow-[2px_2px_0_#10100f]";
                    } else {
                      cardClass = "border-2 border-black/40 bg-neutral-100 opacity-55";
                    }
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={isAnswerRevealed}
                      onClick={() => handleAnswer(opt.key)}
                      className={`p-2.5 flex flex-col items-center gap-2 transition-all cursor-pointer disabled:cursor-default ${cardClass}`}
                    >
                      <div className="w-22 h-22 sm:w-24 sm:h-24 bg-white border border-black/20 p-1">
                        <FiguralTileSvg spec={opt.spec} />
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full border-2 border-black flex items-center justify-center font-mono text-xs font-black ${
                          isAnswerRevealed && isCorrectOpt
                            ? "bg-emerald-700 text-white"
                            : isAnswerRevealed && isChosen
                            ? "bg-brand-red text-white"
                            : "bg-warm-white text-black"
                        }`}
                      >
                        {opt.key}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Post-Answer Feedback + Step-by-Step Animated Explanation */}
            {isAnswerRevealed && (
              <div className="pt-4 border-t-2 border-black space-y-4">
                <div
                  className={`border-2 border-black p-3.5 flex flex-wrap items-center justify-between gap-3 ${
                    selectedOption === currentQuestion.answer ? "bg-emerald-100" : "bg-rose-100"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {selectedOption === currentQuestion.answer ? (
                      <Check className="size-5 text-emerald-800" />
                    ) : (
                      <X className="size-5 text-brand-red" />
                    )}
                    <div className="font-mono text-xs sm:text-sm font-black uppercase">
                      {selectedOption === currentQuestion.answer
                        ? `Benar! (+${history[history.length - 1]?.earnedPoints ?? 0} PTS)`
                        : selectedOption === "TIMEOUT"
                        ? `Waktu Habis! Kunci Jawaban: ${currentQuestion.answer}`
                        : `Kurang Tepat (${selectedOption}) — Kunci Jawaban: ${currentQuestion.answer}`}
                    </div>
                  </div>

                  <Button
                    onClick={advanceToNext}
                    className="border-2 border-black bg-black hover:bg-neutral-800 text-white font-mono text-xs font-black uppercase shadow-[3px_3px_0_#10100f]"
                  >
                    {modeType === "survival" && lives <= 0
                      ? "Lihat Ringkasan"
                      : modeType === "fixed" && currentIndex + 1 >= questions.length
                      ? "Selesai & Ringkasan"
                      : "Soal Berikutnya"}
                    <ArrowRight className="size-3.5 ml-1.5" />
                  </Button>
                </div>

                <div className="border-2 border-black bg-warm-white p-4 space-y-3">
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="font-mono uppercase text-xs block mb-1 text-neutral-700">
                      Pembahasan Singkat:
                    </strong>
                    {currentQuestion.explanation}
                  </div>
                  <FiguralAnimPlayer
                    key={currentQuestion.id}
                    anim={currentQuestion.animation}
                    autoPlay={true}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </PageFrame>
    );
  }

  // =========================================================================
  // 3. SUMMARY & ANIMATION REVIEW VIEW
  // =========================================================================
  const correctTotal = history.filter((h) => h.isCorrect).length;
  const accuracyPct = history.length > 0 ? Math.round((correctTotal / history.length) * 100) : 0;

  return (
    <PageFrame
      eyebrow="Ringkasan Sesi"
      title="HASIL ARENA FIGURAL."
      description="Tinjau performa Anda dan putar ulang animasi pembahasan untuk memperdalam pola visual yang terlewat."
      showHeader={true}
    >
      <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-6">
        <div className="border-2 border-black bg-white p-6 space-y-5 shadow-[6px_6px_0_#10100f]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className={`border-2 border-black px-3 py-1 font-mono text-xs font-black uppercase ${summaryTier.color}`}>
              <Trophy className="size-3.5 inline mr-1.5" /> {summaryTier.badge}
            </span>
            <span className="font-mono text-xs font-bold uppercase text-muted-foreground">
              Mode: {modeType === "survival" ? "Survival Endless" : `Latihan ${fixedCount} Soal`}
            </span>
          </div>

          <p className="text-sm text-foreground/90">{summaryTier.desc}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="border-2 border-black bg-warm-white p-3.5">
              <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">Skor Akhir</div>
              <div className="text-2xl font-black text-brand-blue">{score}</div>
            </div>
            <div className="border-2 border-black bg-warm-white p-3.5">
              <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">Benar</div>
              <div className="text-2xl font-black text-emerald-700">
                {correctTotal} / {history.length}
              </div>
            </div>
            <div className="border-2 border-black bg-warm-white p-3.5">
              <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">Akurasi</div>
              <div className="text-2xl font-black">{accuracyPct}%</div>
            </div>
            <div className="border-2 border-black bg-warm-white p-3.5">
              <div className="font-mono text-[11px] font-bold uppercase text-muted-foreground">Streak Maks</div>
              <div className="text-2xl font-black text-amber-600">{maxStreak}x 🔥</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              onClick={startGame}
              className="border-2 border-black bg-brand-blue hover:bg-brand-blue-hover text-white font-mono text-xs font-black uppercase shadow-[3px_3px_0_#10100f]"
            >
              <RotateCcw className="size-4 mr-1.5" /> Main Lagi (Soal Baru)
            </Button>
            <Button
              variant="outline"
              onClick={() => setGameState("lobby")}
              className="border-2 border-black bg-white hover:bg-neutral-100 font-mono text-xs font-black uppercase shadow-[3px_3px_0_#10100f]"
            >
              Kembali ke Lobby
            </Button>
          </div>
        </div>

        {/* History + Replayable Animations */}
        <div className="space-y-3">
          <h3 className="font-mono text-sm font-black uppercase tracking-wider">
            Riwayat &amp; Putar Ulang Animasi Pembahasan ({history.length} Soal)
          </h3>
          <div className="space-y-3">
            {history.map((item, idx) => {
              const isExpanded = Boolean(expandedReviewIds[item.question.id]);
              return (
                <div
                  key={item.question.id}
                  className="border-2 border-black bg-white p-4 space-y-3 shadow-[3px_3px_0_#10100f]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="border border-black bg-black text-white px-2 py-0.5 font-mono text-xs font-bold">
                        #{idx + 1}
                      </span>
                      <span
                        className={`border border-black px-2 py-0.5 font-mono text-xs font-bold uppercase ${
                          item.isCorrect ? "bg-emerald-200 text-emerald-950" : "bg-rose-200 text-rose-950"
                        }`}
                      >
                        {item.isCorrect
                          ? `Benar (${item.question.answer})`
                          : `Salah (${item.userAnswer}) • Kunci: ${item.question.answer}`}
                      </span>
                      <span className="font-bold text-sm">{item.question.title}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedReviewIds((prev) => ({
                          ...prev,
                          [item.question.id]: !prev[item.question.id],
                        }))
                      }
                      className="border-2 border-black bg-warm-white hover:bg-neutral-200 px-3 py-1 font-mono text-xs font-bold uppercase cursor-pointer"
                    >
                      {isExpanded ? "Tutup Pembahasan" : "Lihat Animasi Pembahasan"}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="pt-2 border-t border-black/20 space-y-3">
                      <div className="bg-warm-white border border-black/20 p-3 flex justify-center overflow-x-auto">
                        <FiguralStimulusView stimulus={item.question.stimulus} />
                      </div>
                      <p className="text-xs sm:text-sm text-foreground/90">{item.question.explanation}</p>
                      <FiguralAnimPlayer anim={item.question.animation} autoPlay={false} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </PageFrame>
  );
}
