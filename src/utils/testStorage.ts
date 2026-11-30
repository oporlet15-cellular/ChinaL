import { HskTestAttempt } from '../types';

const TEST_RESULTS_KEY = 'chinal_hsk_tests_v1';

export function loadTestAttempts(): Record<string, HskTestAttempt> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(TEST_RESULTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, HskTestAttempt>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveTestAttempt(
  currentMap: Record<string, HskTestAttempt>,
  params: {
    setId: string;
    listeningCorrect: number;
    listeningTotal: number;
    readingCorrect: number;
    readingTotal: number;
  }
): Record<string, HskTestAttempt> {
  const listeningScore =
    params.listeningTotal > 0
      ? Math.round((params.listeningCorrect / params.listeningTotal) * 100)
      : 0;
  const readingScore =
    params.readingTotal > 0
      ? Math.round((params.readingCorrect / params.readingTotal) * 100)
      : 0;
  const totalScore = listeningScore + readingScore; // Official HSK 1 scale: 0–200 (Pass >= 120)
  const totalCorrect = params.listeningCorrect + params.readingCorrect;
  const totalQuestions = params.listeningTotal + params.readingTotal;
  const prev = currentMap[params.setId];

  const updated: HskTestAttempt = {
    setId: params.setId,
    bestScore: prev ? Math.max(prev.bestScore, totalScore) : totalScore,
    lastScore: totalScore,
    bestCorrect: prev ? Math.max(prev.bestCorrect, totalCorrect) : totalCorrect,
    totalQuestions,
    listeningBest: prev ? Math.max(prev.listeningBest, listeningScore) : listeningScore,
    readingBest: prev ? Math.max(prev.readingBest, readingScore) : readingScore,
    attempts: (prev?.attempts ?? 0) + 1,
    passed: (prev?.passed ?? false) || totalScore >= 120,
    lastTakenAt: Date.now(),
  };

  const next = { ...currentMap, [params.setId]: updated };
  try {
    localStorage.setItem(TEST_RESULTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}
