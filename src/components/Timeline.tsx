"use client";

import { ERAS, TIMELINE_MIN, TIMELINE_MAX, formatYear } from "@/lib/events";

interface TimelineProps {
  // Year to mark with a pin. Omit for a plain era band strip.
  markYear?: number;
  // Highlight a single era band.
  highlightEraId?: string;
  showLabels?: boolean;
}

// Non-linear scale: history isn't uniform. We give each era an equal slice of
// the bar so antiquity (millennia) and the modern age (decades) are both legible.
function eraSlice(year: number): number {
  for (let i = 0; i < ERAS.length; i++) {
    const era = ERAS[i];
    if (year >= era.startYear && year <= era.endYear) {
      const within = (year - era.startYear) / (era.endYear - era.startYear || 1);
      return (i + within) / ERAS.length;
    }
  }
  // Before/after the defined range — clamp to the ends.
  if (year < TIMELINE_MIN) return 0;
  if (year > TIMELINE_MAX) return 1;
  return 0;
}

export default function Timeline({
  markYear,
  highlightEraId,
  showLabels = true,
}: TimelineProps) {
  const markPct = markYear !== undefined ? eraSlice(markYear) * 100 : null;

  return (
    <div className="w-full select-none">
      <div className="relative">
        {/* Era bands */}
        <div className="flex h-3 rounded-full overflow-hidden">
          {ERAS.map((era) => {
            const dim =
              highlightEraId && era.id !== highlightEraId ? 0.32 : 1;
            return (
              <div
                key={era.id}
                className="flex-1 transition-opacity"
                style={{ background: era.color, opacity: dim }}
                title={`${era.name} (${era.period})`}
              />
            );
          })}
        </div>

        {/* Event pin */}
        {markPct !== null && (
          <div
            className="absolute -top-1.5 -translate-x-1/2"
            style={{ left: `${markPct}%` }}
          >
            <div className="w-0.5 h-6 bg-ink mx-auto" />
            <div className="w-3 h-3 rounded-full bg-ink border-2 border-parchment -mt-[18px] mx-auto shadow" />
          </div>
        )}
      </div>

      {showLabels && (
        <div className="flex justify-between mt-2 text-[10px] text-ink-muted">
          <span>{formatYear(TIMELINE_MIN)}</span>
          <span>0</span>
          <span>{TIMELINE_MAX}</span>
        </div>
      )}
    </div>
  );
}
