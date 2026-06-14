"use client";

import ProgressRing from "./ProgressRing";
import Timeline from "./Timeline";
import type { QuizQuestion } from "@/lib/quiz-engine";

interface AttemptResult {
  question: QuizQuestion;
  eventCorrect: boolean;
  eraCorrect: boolean;
}

interface QuizResultsProps {
  results: AttemptResult[];
  streak: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export default function QuizResults({
  results,
  streak,
  onPlayAgain,
  onGoHome,
}: QuizResultsProps) {
  const totalEvent = results.filter((r) => r.eventCorrect).length;
  const totalEra = results.filter((r) => r.eraCorrect).length;
  const totalPerfect = results.filter(
    (r) => r.eventCorrect && r.eraCorrect
  ).length;
  const total = results.length;

  const overallPercent = Math.round(
    ((totalEvent + totalEra) / (total * 2)) * 100
  );
  const eventPercent = Math.round((totalEvent / total) * 100);
  const eraPercent = Math.round((totalEra / total) * 100);

  let message = "";
  if (overallPercent >= 90) message = "A true chronicler of the ages!";
  else if (overallPercent >= 70) message = "A sharp sense of history!";
  else if (overallPercent >= 50) message = "The timeline is taking shape.";
  else message = "Every historian starts at the beginning.";

  return (
    <div className="animate-fade-in-scale max-w-lg mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-2">Quiz Complete</h1>
        <p className="text-ink-muted">{message}</p>
        {streak > 1 && (
          <p className="mt-2 text-gold-dark font-medium">
            <span className="streak-flame">&#128293;</span> {streak} day streak!
          </p>
        )}
      </div>

      {/* Score rings */}
      <div className="flex justify-center gap-8 mb-8">
        <ProgressRing
          progress={eventPercent}
          label="Events"
          sublabel={`${totalEvent}/${total}`}
        />
        <ProgressRing
          progress={eraPercent}
          label="Eras"
          sublabel={`${totalEra}/${total}`}
        />
      </div>

      {/* Perfect answers */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-parchment-dark">
          <span className="text-gold text-lg">&#9733;</span>
          <span className="text-sm text-ink-light">
            <strong>{totalPerfect}</strong> perfect answers out of {total}
          </span>
        </div>
      </div>

      {/* Where today's events fell on the timeline */}
      <div className="archive-card p-4 mb-6">
        <h3 className="text-sm font-medium text-ink-muted uppercase tracking-wide mb-4">
          Today on the Timeline
        </h3>
        <div className="space-y-4">
          {results.map((r, i) => (
            <Timeline
              key={i}
              markYear={r.question.event.year}
              highlightEraId={r.question.event.era}
              showLabels={i === results.length - 1}
            />
          ))}
        </div>
      </div>

      {/* Breakdown */}
      <div className="archive-card p-4 mb-6">
        <h3 className="text-sm font-medium text-ink-muted uppercase tracking-wide mb-3">
          Breakdown
        </h3>
        <div className="space-y-2">
          {results.map((result, i) => (
            <div
              key={i}
              className="flex items-center gap-3 py-2 border-b border-parchment-dark last:border-0"
            >
              <span className="text-xl flex-shrink-0 w-8 text-center">
                {result.question.event.glyph}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {result.question.event.name}
                </p>
                <p className="text-xs text-ink-muted truncate">
                  {result.question.event.yearDisplay} ·{" "}
                  {result.question.correctEra.name}
                </p>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    result.eventCorrect
                      ? "bg-correct-light text-correct"
                      : "bg-wrong-light text-wrong"
                  }`}
                  title={result.eventCorrect ? "Event correct" : "Event incorrect"}
                >
                  {result.eventCorrect ? "✓" : "✗"}
                </span>
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    result.eraCorrect
                      ? "bg-correct-light text-correct"
                      : "bg-wrong-light text-wrong"
                  }`}
                  title={result.eraCorrect ? "Era correct" : "Era incorrect"}
                >
                  {result.eraCorrect ? "✓" : "✗"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onGoHome}
          className="flex-1 py-3.5 bg-white border-2 border-parchment-dark text-ink rounded-lg font-medium hover:border-gold transition-colors cursor-pointer"
        >
          Home
        </button>
        <button
          onClick={onPlayAgain}
          className="flex-1 py-3.5 bg-ink text-parchment rounded-lg font-medium hover:bg-archive-wall transition-colors cursor-pointer"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
