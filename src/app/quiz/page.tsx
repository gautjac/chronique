"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  selectEventsForQuiz,
  generateQuizQuestions,
  type QuizQuestion,
} from "@/lib/quiz-engine";
import {
  getProgress,
  saveProgress,
  updateWeightAfterAttempt,
  updateStreak,
  type DailyQuizResult,
  type QuizAttempt,
} from "@/lib/storage";
import { getEraById, type HistEvent } from "@/lib/events";
import QuizResults from "@/components/QuizResults";
import Timeline from "@/components/Timeline";

type PageState = "loading" | "playing" | "results";
type Phase = "event" | "era" | "reveal";

interface AttemptResult {
  question: QuizQuestion;
  eventCorrect: boolean;
  eraCorrect: boolean;
}

const QUIZ_SIZE = 10;

export default function QuizPage() {
  const router = useRouter();
  const [pageState, setPageState] = useState<PageState>("loading");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<AttemptResult[]>([]);
  const [streak, setStreak] = useState(0);

  const [phase, setPhase] = useState<Phase>("event");
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [selectedEra, setSelectedEra] = useState<string | null>(null);
  const [eventCorrect, setEventCorrect] = useState(false);
  const [eraCorrect, setEraCorrect] = useState(false);

  const question = questions[currentIndex] ?? null;
  const era = question ? getEraById(question.event.era) : null;

  const loadQuiz = useCallback(() => {
    setPageState("loading");
    setCurrentIndex(0);
    setResults([]);
    setPhase("event");
    setSelectedEvent(null);
    setSelectedEra(null);
    setEventCorrect(false);
    setEraCorrect(false);

    const progress = getProgress();
    const events = selectEventsForQuiz(progress, QUIZ_SIZE + 5);
    const quizQuestions = generateQuizQuestions(events, QUIZ_SIZE);
    setQuestions(quizQuestions);
    // A tick of suspense, then play (data is local — no network wait).
    setTimeout(() => setPageState("playing"), 450);
  }, []);

  useEffect(() => {
    loadQuiz();
  }, [loadQuiz]);

  function handleEventChoice(event: HistEvent) {
    if (selectedEvent || !question) return;
    setSelectedEvent(event.id);
    setEventCorrect(event.id === question.event.id);
  }

  function handleEraChoice(eraId: string) {
    if (selectedEra || !question) return;
    setSelectedEra(eraId);
    setEraCorrect(eraId === question.correctEra.id);
  }

  function advanceToNext() {
    if (!question) return;

    const progress = getProgress();
    updateWeightAfterAttempt(
      progress,
      question.event.id,
      eventCorrect,
      eraCorrect
    );

    const newResults = [...results, { question, eventCorrect, eraCorrect }];
    setResults(newResults);

    if (currentIndex + 1 >= questions.length) {
      updateStreak(progress);
      setStreak(progress.streak);

      const dailyResult: DailyQuizResult = {
        date: new Date().toISOString().split("T")[0],
        totalQuestions: questions.length,
        eventCorrect: newResults.filter((r) => r.eventCorrect).length,
        eraCorrect: newResults.filter((r) => r.eraCorrect).length,
        attempts: newResults.map(
          (r): QuizAttempt => ({
            date: new Date().toISOString(),
            eventId: r.question.event.id,
            eventCorrect: r.eventCorrect,
            eraCorrect: r.eraCorrect,
          })
        ),
      };
      progress.quizHistory.push(dailyResult);

      for (const r of newResults) {
        if (!progress.seenEvents.includes(r.question.event.id)) {
          progress.seenEvents.push(r.question.event.id);
        }
      }

      saveProgress(progress);
      setPageState("results");
    } else {
      setPhase("event");
      setSelectedEvent(null);
      setSelectedEra(null);
      setEventCorrect(false);
      setEraCorrect(false);
      setCurrentIndex(currentIndex + 1);
    }
  }

  return (
    <div className="min-h-screen bg-parchment">
      <header className="border-b border-parchment-dark bg-white/60 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-2 sm:py-3 flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="text-sm text-ink-muted hover:text-ink transition-colors cursor-pointer"
          >
            &larr; Back
          </button>
          <h1 className="text-lg tracking-tight">Chronique</h1>
          <div className="w-12" />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-4 sm:py-8">
        {pageState === "loading" && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 animate-fade-in">
            <div className="document-card w-64 h-40 flex items-center justify-center">
              <div className="w-40 h-3 shimmer rounded" />
            </div>
            <p className="text-ink-muted text-sm">Leafing through the archives…</p>
          </div>
        )}

        {pageState === "playing" && question && (
          <div key={`q-${question.event.id}`}>
            {/* Progress bar */}
            <div className="mb-4 sm:mb-6 flex items-center gap-3">
              <span className="text-sm text-ink-muted font-medium">
                {currentIndex + 1} / {questions.length}
              </span>
              <div className="flex-1 h-1.5 bg-parchment-dark rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-500"
                  style={{
                    width: `${((currentIndex + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* The stimulus — an archival vignette */}
            <div className="document-card p-6 sm:p-8 mb-5 sm:mb-7 animate-fade-in-scale">
              <div className="relative">
                <span
                  className="absolute -top-2 right-0 text-5xl sm:text-6xl opacity-15 select-none"
                  aria-hidden
                >
                  {question.event.glyph}
                </span>
                <p className="text-xs uppercase tracking-[0.2em] text-gold-dark font-medium mb-3">
                  From the record
                </p>
                <p className="text-[17px] sm:text-lg leading-relaxed text-ink relative z-[1]">
                  {question.event.vignette}
                </p>
                {phase === "reveal" && (
                  <div className="mt-5 pt-4 border-t border-parchment-dark animate-fade-in">
                    <p className="text-sm font-medium text-ink">
                      {question.event.name}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {question.event.yearDisplay} &middot;{" "}
                      {question.event.region}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* EVENT PHASE */}
            {phase === "event" && (
              <div className="animate-slide-up">
                <h2 className="text-lg sm:text-xl mb-3 sm:mb-4 text-center">
                  Which event is this?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 max-w-xl mx-auto">
                  {question.eventChoices.map((choice) => {
                    let cls = "choice-btn";
                    if (selectedEvent) {
                      if (choice.id === question.event.id) cls += " correct";
                      else if (choice.id === selectedEvent) cls += " wrong";
                    }
                    return (
                      <button
                        key={choice.id}
                        className={cls}
                        onClick={() => handleEventChoice(choice)}
                        disabled={!!selectedEvent}
                      >
                        <span className="font-medium text-sm sm:text-base">
                          {choice.name}
                        </span>
                        {selectedEvent && (
                          <span className="block text-[10px] sm:text-xs text-ink-muted mt-0.5">
                            {choice.yearDisplay}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {selectedEvent && (
                  <div className="mt-4 text-center animate-fade-in">
                    <p
                      className={`text-sm font-medium mb-3 ${
                        eventCorrect ? "text-correct" : "text-wrong"
                      }`}
                    >
                      {eventCorrect
                        ? "Correct!"
                        : `It's ${question.event.name}`}
                    </p>
                    <button
                      onClick={() => setPhase("era")}
                      className="px-6 py-2 bg-ink text-parchment rounded-lg font-medium hover:bg-archive-wall transition-colors cursor-pointer"
                    >
                      Continue
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ERA PHASE */}
            {phase === "era" && (
              <div className="animate-slide-up">
                <h2 className="text-lg sm:text-xl mb-3 sm:mb-4 text-center">
                  Which era does it belong to?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 max-w-xl mx-auto">
                  {question.eraChoices.map((choice) => {
                    let cls = "choice-btn";
                    if (selectedEra) {
                      if (choice.id === question.correctEra.id) cls += " correct";
                      else if (choice.id === selectedEra) cls += " wrong";
                    }
                    return (
                      <button
                        key={choice.id}
                        className={cls}
                        onClick={() => handleEraChoice(choice.id)}
                        disabled={!!selectedEra}
                      >
                        <span className="font-medium text-sm sm:text-base">
                          {choice.name}
                        </span>
                        <span className="block text-[10px] sm:text-xs text-ink-muted mt-0.5">
                          {choice.period}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {selectedEra && (
                  <div className="mt-4 text-center animate-fade-in">
                    <p
                      className={`text-sm font-medium mb-3 ${
                        eraCorrect ? "text-correct" : "text-wrong"
                      }`}
                    >
                      {eraCorrect
                        ? "Correct!"
                        : `The answer is ${question.correctEra.name}`}
                    </p>
                    <button
                      onClick={() => setPhase("reveal")}
                      className="px-6 py-2 bg-ink text-parchment rounded-lg font-medium hover:bg-archive-wall transition-colors cursor-pointer"
                    >
                      Continue
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* REVEAL PHASE */}
            {phase === "reveal" && (
              <div className="max-w-xl mx-auto animate-slide-up">
                <div className="flex justify-center gap-4 mb-5">
                  <div
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      eventCorrect
                        ? "bg-correct-light text-correct"
                        : "bg-wrong-light text-wrong"
                    }`}
                  >
                    Event: {eventCorrect ? "Correct" : "Incorrect"}
                  </div>
                  <div
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      eraCorrect
                        ? "bg-correct-light text-correct"
                        : "bg-wrong-light text-wrong"
                    }`}
                  >
                    Era: {eraCorrect ? "Correct" : "Incorrect"}
                  </div>
                </div>

                {/* Where it sits in time */}
                <div className="archive-card p-4 mb-5">
                  <p className="text-xs font-medium text-ink-muted uppercase tracking-wide mb-3">
                    {question.event.yearDisplay}
                  </p>
                  <Timeline
                    markYear={question.event.year}
                    highlightEraId={question.event.era}
                  />
                </div>

                <div className="archive-card p-5 mb-6">
                  <h3 className="text-lg mb-1">{question.event.name}</h3>
                  <p className="text-sm text-gold-dark font-medium mb-3">
                    {era?.name} · {era?.period}
                  </p>
                  <p className="text-sm text-ink-light leading-relaxed">
                    {question.event.significance}
                  </p>
                </div>

                <button
                  onClick={advanceToNext}
                  className="w-full py-3.5 bg-ink text-parchment rounded-lg font-medium hover:bg-archive-wall transition-colors cursor-pointer"
                >
                  {currentIndex + 1 === questions.length
                    ? "See Results"
                    : "Next Event"}
                </button>
              </div>
            )}
          </div>
        )}

        {pageState === "results" && (
          <QuizResults
            results={results}
            streak={streak}
            onPlayAgain={loadQuiz}
            onGoHome={() => router.push("/")}
          />
        )}
      </main>
    </div>
  );
}
