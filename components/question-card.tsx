"use client";

import { memo, useState } from "react";
import { Check, Lightbulb, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MathText } from "@/components/math-text";
import { bestScore, choiceScore } from "@/lib/scoring";
import type { Question } from "@/lib/types";

function QuestionCardComponent({
  question,
  selectedId,
  onSelect,
  locked = false,
  reveal = false,
  hideCategoryTag = false,
  showHints = false,
}: {
  question: Question;
  selectedId?: string;
  onSelect: (choiceId: string) => void;
  locked?: boolean;
  reveal?: boolean;
  hideCategoryTag?: boolean;
  showHints?: boolean;
}) {
  const [revealedByQuestion, setRevealedByQuestion] = useState<Record<string, number>>({});
  const selectedScore = choiceScore(question, selectedId);
  const maximum = bestScore(question);
  const hints = question.hints ?? [];
  const revealedCount = revealedByQuestion[question.id] ?? 0;
  const allHintsRevealed = revealedCount >= hints.length;
  return (
    <article className="mx-auto max-w-3xl">
      <div className="mb-2 flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.12em] sm:mb-3 sm:text-xs">
        {!hideCategoryTag && (
          <span className="bg-brand-blue px-2 py-0.5 text-white">{question.category}</span>
        )}
        <span>{question.topic}</span>
      </div>
      <div
        role="heading"
        aria-level={2}
        tabIndex={-1}
        data-exam-question-heading
        className="text-sm sm:text-base font-normal sm:font-medium leading-relaxed outline-none text-foreground"
      >
        <MathText text={question.prompt} />
      </div>
      <div className="mt-3.5 grid gap-2 sm:mt-4 sm:gap-2.5" role="radiogroup" aria-label="Pilihan jawaban">
        {question.choices.map((choice, index) => {
          const selected = selectedId === choice.id;
          const best = choice.score === maximum;
          const showBest = reveal && best;
          const showWrong = reveal && selected && !best;
          const stateClass = showBest
            ? "bg-signal text-black hover:bg-signal"
            : showWrong
              ? "bg-brand-red text-white hover:bg-brand-red hover:text-white focus-visible:text-white active:text-white"
              : selected
                ? "bg-brand-blue text-white hover:bg-brand-blue-hover hover:text-white focus-visible:text-white active:text-white"
                : "bg-warm-white";
          return (
            <Button
              key={choice.id}
              type="button"
              variant="outline"
              role="radio"
              aria-checked={selected}
              aria-keyshortcuts={String.fromCharCode(65 + index)}
              onClick={() => onSelect(choice.id)}
              disabled={locked || reveal}
              className={`h-auto min-h-10 justify-start whitespace-normal rounded-none border-black px-2.5 py-2 text-left text-sm sm:text-[15px] font-normal leading-normal shadow-none disabled:pointer-events-none disabled:opacity-100 sm:px-3.5 sm:py-2.5 ${stateClass}`}
            >
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-xs font-bold ${selected || showBest ? "border-current" : "border-black"}`}>{String.fromCharCode(65 + index)}</span>
              <span className="flex-1 min-w-0"><MathText text={choice.label} /></span>
              {showBest && <Check aria-label="Jawaban terbaik" className="size-4 shrink-0" />}
              {showWrong && <X aria-label="Bukan jawaban terbaik" className="size-4 shrink-0" />}
            </Button>
          );
        })}
      </div>
      {showHints && !reveal && hints.length > 0 && (
        <div className="mt-4 border-2 border-black bg-warm-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black bg-secondary px-3.5 py-2.5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[.12em]">
              <Lightbulb className="size-4 text-brand-blue" aria-hidden="true" />
              <span>Petunjuk Bertahap ({revealedCount}/{hints.length})</span>
            </div>
            <div className="flex items-center gap-2">
              {revealedCount > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setRevealedByQuestion((prev) => ({
                      ...prev,
                      [question.id]: 0,
                    }))
                  }
                  className="h-8 rounded-none border-black bg-warm-white px-2.5 font-mono text-[11px] font-bold uppercase"
                >
                  Sembunyikan
                </Button>
              )}
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={allHintsRevealed}
                onClick={() =>
                  setRevealedByQuestion((prev) => ({
                    ...prev,
                    [question.id]: Math.min((prev[question.id] ?? 0) + 1, hints.length),
                  }))
                }
                className="h-8 rounded-none border-black bg-signal px-3 font-mono text-[11px] font-bold uppercase text-black hover:bg-signal/90 disabled:opacity-60"
              >
                {allHintsRevealed
                  ? `Semua Petunjuk Terbuka (${hints.length}/${hints.length})`
                  : revealedCount === 0
                    ? `Lihat Petunjuk (1/${hints.length})`
                    : `Petunjuk Berikutnya (${revealedCount + 1}/${hints.length})`}
              </Button>
            </div>
          </div>
          {revealedCount > 0 && (
            <div className="divide-y divide-black/20 px-3.5 py-2" aria-live="polite">
              {hints.slice(0, revealedCount).map((hint, index) => (
                <div key={`${question.id}-hint-${index}`} className="py-2.5">
                  <span className="inline-block bg-black px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[.12em] text-signal">
                    HINT {index + 1}
                  </span>
                  <div className="mt-1.5 text-sm leading-relaxed text-foreground">
                    <MathText text={hint} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {reveal && selectedId && (
        <div className="mt-4 border border-black bg-secondary p-3.5 sm:mt-5 sm:p-4" aria-live="polite">
          <p className="font-mono text-xs font-bold uppercase tracking-[.14em]">Skor {selectedScore}/{maximum}</p>
          <div className="mt-2 text-sm leading-relaxed"><MathText text={question.explanation} /></div>
        </div>
      )}
    </article>
  );
}

export const QuestionCard = memo(QuestionCardComponent);
