import { EVENTS, ERAS, getEraById, type HistEvent } from "./events";
import { type UserProgress, getEventWeight } from "./storage";

export interface QuizQuestion {
  event: HistEvent;
  eventChoices: HistEvent[];
  eraChoices: { id: string; name: string; period: string }[];
  correctEra: { id: string; name: string; period: string };
}

// Weighted random selection without replacement — events the user struggles
// with (higher weight) surface more often. Mirrors Galerie's artist selection.
export function selectEventsForQuiz(
  progress: UserProgress,
  count = 10
): HistEvent[] {
  const weighted = EVENTS.map((event) => ({
    event,
    weight: getEventWeight(progress, event.id).weight,
  }));

  const selected: HistEvent[] = [];
  const pool = [...weighted];

  for (let i = 0; i < count && pool.length > 0; i++) {
    const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
    let random = Math.random() * totalWeight;

    for (let j = 0; j < pool.length; j++) {
      random -= pool[j].weight;
      if (random <= 0) {
        selected.push(pool[j].event);
        pool.splice(j, 1);
        break;
      }
    }
  }

  return selected;
}

export function generateQuizQuestions(
  events: HistEvent[],
  count = 10
): QuizQuestion[] {
  const questions: QuizQuestion[] = [];

  for (const event of events) {
    if (questions.length >= count) break;

    const era = getEraById(event.era);
    if (!era) continue;

    const eventChoices = shuffle([
      event,
      ...generateWrongEventChoices(event, 3),
    ]);

    const correctEra = { id: era.id, name: era.name, period: era.period };
    const eraChoices = shuffle([
      correctEra,
      ...generateWrongEraChoices(era.id, 3),
    ]);

    questions.push({ event, eventChoices, eraChoices, correctEra });
  }

  return shuffle(questions).slice(0, count);
}

// Plausible wrong events: prefer the same era (close in time → genuinely
// harder), then fall back to anything else.
function generateWrongEventChoices(
  correct: HistEvent,
  count: number
): HistEvent[] {
  const candidates = EVENTS.filter((e) => e.id !== correct.id);
  const sameEra = candidates.filter((e) => e.era === correct.era);
  const others = candidates.filter((e) => e.era !== correct.era);

  const pool =
    sameEra.length >= count ? sameEra : [...shuffle(sameEra), ...shuffle(others)];
  return shuffle(pool).slice(0, count);
}

// Wrong era choices: prefer chronologically adjacent eras so the distractors
// are tempting rather than absurd.
function generateWrongEraChoices(
  correctEraId: string,
  count: number
): { id: string; name: string; period: string }[] {
  const idx = ERAS.findIndex((e) => e.id === correctEraId);
  const byProximity = ERAS.map((e, i) => ({ e, dist: Math.abs(i - idx) }))
    .filter((x) => x.e.id !== correctEraId)
    .sort((a, b) => a.dist - b.dist);

  // Take the nearest neighbours, then shuffle so order isn't a tell.
  const near = byProximity.slice(0, Math.max(count + 1, 4)).map((x) => x.e);
  return shuffle(near)
    .slice(0, count)
    .map((e) => ({ id: e.id, name: e.name, period: e.period }));
}

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
