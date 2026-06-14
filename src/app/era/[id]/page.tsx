"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getEraById, getEventsByEra } from "@/lib/events";
import Timeline from "@/components/Timeline";

export default function EraPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [eraId, setEraId] = useState<string | null>(null);

  useEffect(() => {
    params.then((p) => setEraId(p.id));
  }, [params]);

  const era = eraId ? getEraById(eraId) : null;
  const events = eraId ? getEventsByEra(eraId) : [];

  if (!eraId) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="w-20 h-12 shimmer rounded" />
      </div>
    );
  }

  if (!era) {
    return (
      <div className="min-h-screen bg-parchment">
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl mb-4">Era not found</h1>
          <Link href="/" className="text-gold-dark hover:underline">
            &larr; Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment">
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
        <div className="relative max-w-3xl mx-auto px-4 py-10 sm:py-14">
          <Link
            href="/"
            className="text-parchment/60 hover:text-parchment text-sm transition-colors mb-4 inline-block"
          >
            &larr; Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: era.color }}
            />
            <span className="text-gold text-xs uppercase tracking-[0.2em] font-medium">
              {era.period}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-parchment mb-3">
            {era.name}
          </h1>
          <p className="text-parchment/70 max-w-lg text-base leading-relaxed">
            {era.description}
          </p>
          <div className="mt-7 max-w-lg">
            <Timeline highlightEraId={era.id} showLabels />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-10">
        {/* Long description */}
        <div className="archive-card p-5 sm:p-6">
          <p className="text-ink-light leading-relaxed text-[15px]">
            {era.longDescription}
          </p>
        </div>

        {/* Events in this era */}
        <div>
          <h2 className="text-xl mb-4">
            {events.length === 1 ? "Key Event" : "Key Events"}
            <span className="text-ink-muted text-sm font-normal ml-2">
              {events.length} in this era
            </span>
          </h2>
          <div className="space-y-3">
            {events.map((event) => (
              <div key={event.id} className="archive-card p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">{event.glyph}</span>
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <h3 className="font-medium">{event.name}</h3>
                      <span className="text-xs text-gold-dark font-medium">
                        {event.yearDisplay}
                      </span>
                    </div>
                    <p className="text-[10px] uppercase tracking-wide text-ink-muted mt-0.5 mb-1.5">
                      {event.region}
                    </p>
                    <p className="text-sm text-ink-light leading-relaxed">
                      {event.significance}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-2 pb-8 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => router.push("/quiz")}
            className="px-8 py-3 bg-ink text-parchment rounded-lg font-medium hover:bg-archive-wall transition-colors cursor-pointer"
          >
            Take Today's Quiz
          </button>
          <button
            onClick={() => router.push("/")}
            className="px-8 py-3 bg-white border-2 border-parchment-dark text-ink rounded-lg font-medium hover:border-gold transition-colors cursor-pointer"
          >
            &larr; Back to Home
          </button>
        </div>
      </main>
    </div>
  );
}
