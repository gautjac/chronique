"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getProgress, hasQuizzedToday, type UserProgress } from "@/lib/storage";
import { EVENTS, ERAS, getEraById } from "@/lib/events";
import ProgressRing from "@/components/ProgressRing";
import Timeline from "@/components/Timeline";

export default function HomePage() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProgress(getProgress());
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="w-20 h-12 shimmer rounded" />
      </div>
    );
  }

  const quizzedToday = progress ? hasQuizzedToday(progress) : false;
  const totalEvents = EVENTS.length;
  const seenEvents = progress ? progress.seenEvents.length : 0;
  const totalQuizzes = progress?.totalQuizzes || 0;

  const totalAttempts = progress
    ? progress.quizHistory.reduce((sum, q) => sum + q.attempts.length, 0)
    : 0;
  const totalCorrectEvent = progress
    ? progress.quizHistory.reduce((sum, q) => sum + q.eventCorrect, 0)
    : 0;
  const totalCorrectEra = progress
    ? progress.quizHistory.reduce((sum, q) => sum + q.eraCorrect, 0)
    : 0;
  const overallAccuracy =
    totalAttempts > 0
      ? Math.round(
          ((totalCorrectEvent + totalCorrectEra) / (totalAttempts * 2)) * 100
        )
      : 0;

  const lastQuiz =
    progress && progress.quizHistory.length > 0
      ? progress.quizHistory[progress.quizHistory.length - 1]
      : null;

  // Era mastery (by era's chronological order)
  const eraStats: Record<string, { correct: number; total: number }> = {};
  if (progress) {
    for (const quiz of progress.quizHistory) {
      for (const attempt of quiz.attempts) {
        const event = EVENTS.find((e) => e.id === attempt.eventId);
        if (!event) continue;
        if (!eraStats[event.era]) eraStats[event.era] = { correct: 0, total: 0 };
        eraStats[event.era].total++;
        if (attempt.eraCorrect) eraStats[event.era].correct++;
      }
    }
  }

  const eraEntries = Object.entries(eraStats)
    .map(([id, stats]) => ({
      era: getEraById(id),
      accuracy:
        stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
      total: stats.total,
    }))
    .filter((e) => e.era)
    .sort((a, b) => a.accuracy - b.accuracy);

  return (
    <div className="min-h-screen bg-parchment">
      {/* Hero */}
      <header className="relative overflow-hidden bg-archive-wall text-parchment">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,0.03) 35px, rgba(255,255,255,0.03) 70px)",
            }}
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 py-12 sm:py-16">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-0.5 bg-gold" />
            <span className="text-gold text-xs uppercase tracking-[0.2em] font-medium">
              Daily History Quiz
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl mb-3 text-parchment">Chronique</h1>
          <p className="text-parchment/70 max-w-md text-base leading-relaxed">
            Train your sense of time. From the first cities to the present day —
            learn to recognize the great turning points of history and place
            each one in its era.
          </p>

          {progress && progress.streak > 0 && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full">
              <span className="streak-flame">&#128293;</span>
              <span className="text-sm text-parchment/90 font-medium">
                {progress.streak} day streak
              </span>
            </div>
          )}

          {/* Timeline ribbon */}
          <div className="mt-8 max-w-lg">
            <Timeline showLabels />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Daily Quiz Card */}
        <div
          className="archive-card p-6 cursor-pointer group"
          onClick={() => router.push("/quiz")}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                {quizzedToday && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-correct-light text-correct font-medium">
                    Completed
                  </span>
                )}
              </div>
              <h2 className="text-2xl mb-1 group-hover:text-gold-dark transition-colors">
                {quizzedToday ? "Play Again" : "Today's Quiz"}
              </h2>
              <p className="text-ink-muted text-sm">
                10 events &middot; ~5 minutes &middot; Event + Era
              </p>
            </div>
            <div className="w-14 h-14 rounded-full bg-ink flex items-center justify-center group-hover:bg-archive-wall transition-colors flex-shrink-0">
              <svg
                className="w-6 h-6 text-parchment"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        {totalQuizzes > 0 && (
          <div>
            <h2 className="text-xl mb-4">Your Progress</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="archive-card p-4 text-center">
                <p className="text-2xl font-semibold text-ink">{totalQuizzes}</p>
                <p className="text-xs text-ink-muted mt-1">Quizzes Taken</p>
              </div>
              <div className="archive-card p-4 text-center">
                <p className="text-2xl font-semibold text-ink">
                  {seenEvents}/{totalEvents}
                </p>
                <p className="text-xs text-ink-muted mt-1">Events Seen</p>
              </div>
              <div className="archive-card p-4 text-center">
                <p className="text-2xl font-semibold text-ink">
                  {overallAccuracy}%
                </p>
                <p className="text-xs text-ink-muted mt-1">Accuracy</p>
              </div>
              <div className="archive-card p-4 text-center">
                <p className="text-2xl font-semibold text-ink">{ERAS.length}</p>
                <p className="text-xs text-ink-muted mt-1">Eras Covered</p>
              </div>
            </div>
          </div>
        )}

        {/* Last quiz recap */}
        {lastQuiz && (
          <div>
            <h2 className="text-xl mb-4">Last Quiz</h2>
            <div className="archive-card p-5">
              <div className="flex items-center gap-6">
                <ProgressRing
                  progress={Math.round(
                    ((lastQuiz.eventCorrect + lastQuiz.eraCorrect) /
                      (lastQuiz.totalQuestions * 2)) *
                      100
                  )}
                  size={80}
                  strokeWidth={6}
                />
                <div className="flex-1">
                  <p className="text-sm text-ink-light">
                    <strong className="text-ink">
                      {lastQuiz.eventCorrect}/{lastQuiz.totalQuestions}
                    </strong>{" "}
                    events identified
                  </p>
                  <p className="text-sm text-ink-light">
                    <strong className="text-ink">
                      {lastQuiz.eraCorrect}/{lastQuiz.totalQuestions}
                    </strong>{" "}
                    eras placed
                  </p>
                  <p className="text-xs text-ink-muted mt-1">{lastQuiz.date}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Era mastery */}
        {eraEntries.length > 0 && (
          <div>
            <h2 className="text-xl mb-4">Era Mastery</h2>
            <div className="archive-card p-4">
              <div className="space-y-3">
                {eraEntries.map((entry) => (
                  <div key={entry.era!.id} className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <Link
                          href={`/era/${entry.era!.id}`}
                          className="text-sm font-medium truncate hover:text-gold-dark transition-colors"
                        >
                          {entry.era!.name}
                        </Link>
                        <span className="text-xs text-ink-muted ml-2 flex-shrink-0">
                          {entry.accuracy}% ({entry.total} seen)
                        </span>
                      </div>
                      <div className="h-1.5 bg-parchment-dark rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${entry.accuracy}%`,
                            backgroundColor:
                              entry.accuracy >= 70
                                ? "#2f7d63"
                                : entry.accuracy >= 40
                                  ? "#b8924a"
                                  : "#b0402f",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Explore eras */}
        <div>
          <h2 className="text-xl mb-4">
            {totalQuizzes === 0 ? "What You'll Learn" : "Explore the Eras"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ERAS.map((era) => (
              <Link
                key={era.id}
                href={`/era/${era.id}`}
                className="archive-card p-3 group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ background: era.color }}
                  />
                  <p className="text-sm font-medium leading-tight group-hover:text-gold-dark transition-colors">
                    {era.name}
                  </p>
                </div>
                <p className="text-xs text-ink-muted">{era.period}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-parchment-dark">
          <p className="text-xs text-ink-muted">
            {`${totalEvents} pivotal events · ${ERAS.length} eras · 5,000 years of history`}
          </p>
          <p className="text-xs text-ink-muted mt-1">
            A daily learning instrument, in the spirit of Galerie.
          </p>
        </footer>
      </main>
    </div>
  );
}
