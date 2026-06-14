// Local storage wrapper for quiz progress and spaced repetition.
// Mirrors Galerie's model, keyed by historical event instead of artist.

export interface QuizAttempt {
  date: string; // ISO timestamp
  eventId: string;
  eventCorrect: boolean;
  eraCorrect: boolean;
}

export interface DailyQuizResult {
  date: string; // ISO date (YYYY-MM-DD)
  totalQuestions: number;
  eventCorrect: number;
  eraCorrect: number;
  attempts: QuizAttempt[];
}

export interface EventWeight {
  eventId: string;
  weight: number; // higher = more likely to appear (needs practice)
  timesShown: number;
  timesEventCorrect: number;
  timesEraCorrect: number;
  lastShown: string | null;
}

export interface UserProgress {
  streak: number;
  lastQuizDate: string | null;
  totalQuizzes: number;
  eventWeights: Record<string, EventWeight>;
  quizHistory: DailyQuizResult[];
  seenEvents: string[]; // event IDs the user has encountered
}

const STORAGE_KEY = "chronique-progress";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getProgress(): UserProgress {
  if (!isBrowser()) return defaultProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return { ...defaultProgress(), ...JSON.parse(raw) };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (!isBrowser()) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function defaultProgress(): UserProgress {
  return {
    streak: 0,
    lastQuizDate: null,
    totalQuizzes: 0,
    eventWeights: {},
    quizHistory: [],
    seenEvents: [],
  };
}

export function getEventWeight(
  progress: UserProgress,
  eventId: string
): EventWeight {
  return (
    progress.eventWeights[eventId] || {
      eventId,
      weight: 5, // default weight for events not yet seen
      timesShown: 0,
      timesEventCorrect: 0,
      timesEraCorrect: 0,
      lastShown: null,
    }
  );
}

export function updateWeightAfterAttempt(
  progress: UserProgress,
  eventId: string,
  eventCorrect: boolean,
  eraCorrect: boolean
): void {
  const w = getEventWeight(progress, eventId);
  w.timesShown++;
  if (eventCorrect) w.timesEventCorrect++;
  if (eraCorrect) w.timesEraCorrect++;
  w.lastShown = new Date().toISOString();

  // Spaced repetition: wrong answers raise weight, mastery lowers it.
  if (eventCorrect && eraCorrect) {
    w.weight = Math.max(1, w.weight - 1);
  } else if (!eventCorrect && !eraCorrect) {
    w.weight = Math.min(10, w.weight + 2);
  } else {
    w.weight = Math.min(10, w.weight + 1);
  }

  progress.eventWeights[eventId] = w;
}

export function updateStreak(progress: UserProgress): void {
  const today = new Date().toISOString().split("T")[0];
  if (progress.lastQuizDate === today) return; // already quizzed today

  const yesterday = new Date(Date.now() - 86400000)
    .toISOString()
    .split("T")[0];
  if (progress.lastQuizDate === yesterday) {
    progress.streak++;
  } else {
    progress.streak = 1;
  }
  progress.lastQuizDate = today;
  progress.totalQuizzes++;
}

export function hasQuizzedToday(progress: UserProgress): boolean {
  const today = new Date().toISOString().split("T")[0];
  return progress.lastQuizDate === today;
}
