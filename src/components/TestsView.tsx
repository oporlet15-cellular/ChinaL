import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Eye,
  EyeOff,
  Headphones,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { HskLevel, HskTestAttempt, HskTestQuestion, HskTestSet, HskTestVisual } from '../types';
import { ALL_TEST_SETS, AvailableTestLevel, TEST_SETS_BY_LEVEL } from '../data/tests';
import { loadTestAttempts, saveTestAttempt } from '../utils/testStorage';
import { assignVoicesToSpeakers, speakChinese, speakMultiSpeaker, stopSpeaking } from '../utils/speech';
import { KawaiiScene, KawaiiSceneKey } from './KawaiiScenes';
import { SceneArtwork } from './SceneArtwork';

function QuestionVisual({ visual }: { visual: HskTestVisual }) {
  if (visual.kind === 'scene') {
    return (
      <div className="mx-auto w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-2 border-[var(--border-purple)] shadow-sm bg-[var(--bg-surface-2)]">
        <SceneArtwork sceneKey={visual.key} className="h-full w-full" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={visual.caption}
      className="mx-auto w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-2 border-[var(--border-purple)] bg-[#FAF7FF] shadow-sm flex items-center justify-center"
    >
      <KawaiiScene scene={visual.key as KawaiiSceneKey} accent="#7C3AED" />
    </div>
  );
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getTypeBadge(q: HskTestQuestion): string {
  switch (q.type) {
    case 'listen-tf':
      return 'Listening · Picture True / False';
    case 'listen-dialogue':
      return 'Listening · Short Dialogue';
    case 'listen-response':
      return 'Listening · Spoken Prompt';
    case 'read-tf':
      return 'Reading · Picture Match';
    case 'read-blank':
      return 'Reading · Fill in the Blank';
    case 'read-comprehension':
      return 'Reading · Short Passage';
  }
}

const TEST_LEVELS: Array<{
  level: AvailableTestLevel;
  label: string;
  subtitle: string;
}> = [
  { level: 1, label: 'HSK 1', subtitle: '500 words · Pinyin on' },
  { level: 2, label: 'HSK 2', subtitle: '1,250 words · Pinyin on' },
  { level: 3, label: 'HSK 3', subtitle: '2,200 words · Hanzi focus' },
];

interface TestsViewProps {
  selectedLevel?: HskLevel | 'all';
}

export function TestsView({ selectedLevel = 'all' }: TestsViewProps) {
  const [testLevel, setTestLevel] = useState<AvailableTestLevel>(() =>
    selectedLevel === 2 || selectedLevel === 3 ? selectedLevel : 1
  );
  const [attempts, setAttempts] = useState<Record<string, HskTestAttempt>>(() =>
    loadTestAttempts()
  );
  const [activeSetId, setActiveSetId] = useState<string | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [confirmIncomplete, setConfirmIncomplete] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  const [showPinyin, setShowPinyin] = useState(true);
  const [slowAudio, setSlowAudio] = useState(false);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [activeSpeakerLabel, setActiveSpeakerLabel] = useState<string | null>(null);
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({});

  const [timerOn, setTimerOn] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  const levelSets = TEST_SETS_BY_LEVEL[testLevel];

  const activeSet: HskTestSet | null = useMemo(
    () => (activeSetId ? ALL_TEST_SETS.find((s) => s.id === activeSetId) ?? null : null),
    [activeSetId]
  );

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  // Cleanly stop audio when navigating between questions or exiting a set
  useEffect(() => {
    stopSpeaking();
    setPlayingAudioId(null);
    setActiveSpeakerLabel(null);
  }, [activeSetId, qIndex]);

  // Optional countdown timer during active exam
  useEffect(() => {
    if (!activeSet || submitted || !timerOn) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeSet, submitted, timerOn]);

  const startSet = useCallback((set: HskTestSet) => {
    stopSpeaking();
    if (set.hskLevel === 1 || set.hskLevel === 2 || set.hskLevel === 3) {
      setTestLevel(set.hskLevel);
    }
    setActiveSetId(set.id);
    setQIndex(0);
    setAnswers({});
    setSubmitted(false);
    setConfirmIncomplete(false);
    setReviewFilter('all');
    setPlayCounts({});
    setPlayingAudioId(null);
    // Authentic HSK default: Pinyin ON for HSK 1–2, OFF for HSK 3 (user can toggle anytime)
    setShowPinyin(set.hskLevel <= 2);
    setSecondsLeft(set.estimatedMinutes * 60);
  }, []);

  const exitToHub = useCallback(() => {
    stopSpeaking();
    setActiveSetId(null);
    setPlayingAudioId(null);
    setConfirmIncomplete(false);
  }, []);

  const handlePlayQuestionAudio = useCallback(
    (q: HskTestQuestion) => {
      if (!q.audioText && !q.audioSegments?.length) return;
      if (playingAudioId === q.id) {
        stopSpeaking();
        setPlayingAudioId(null);
        setActiveSpeakerLabel(null);
        return;
      }
      setPlayingAudioId(q.id);
      setPlayCounts((prev) => ({ ...prev, [q.id]: (prev[q.id] ?? 0) + 1 }));

      if (q.audioSegments && q.audioSegments.length > 0) {
        speakMultiSpeaker(q.audioSegments, {
          rate: slowAudio ? 0.74 : 0.92,
          onSegmentStart: (_idx, seg, voice) => {
            setActiveSpeakerLabel(`${seg.label ?? seg.speaker} (${voice})`);
          },
          onEnd: () => {
            setPlayingAudioId(null);
            setActiveSpeakerLabel(null);
          },
        });
      } else if (q.audioText) {
        setActiveSpeakerLabel('Speaker (Kore)');
        speakChinese(q.audioText, {
          rate: slowAudio ? 0.74 : 0.92,
          onEnd: () => {
            setPlayingAudioId(null);
            setActiveSpeakerLabel(null);
          },
        });
      }
    },
    [playingAudioId, slowAudio]
  );

  const finalizeSubmit = useCallback(
    (set: HskTestSet) => {
      stopSpeaking();
      setPlayingAudioId(null);
      setConfirmIncomplete(false);

      let listeningCorrect = 0;
      let listeningTotal = 0;
      let readingCorrect = 0;
      let readingTotal = 0;

      for (const q of set.questions) {
        const picked = answers[q.id];
        const ok = picked === q.correctIndex;
        if (q.section === 'listening') {
          listeningTotal += 1;
          if (ok) listeningCorrect += 1;
        } else {
          readingTotal += 1;
          if (ok) readingCorrect += 1;
        }
      }

      setAttempts((prev) =>
        saveTestAttempt(prev, {
          setId: set.id,
          listeningCorrect,
          listeningTotal,
          readingCorrect,
          readingTotal,
        })
      );
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [answers]
  );

  const handleSubmitRequest = useCallback(() => {
    if (!activeSet) return;
    const answered = Object.keys(answers).length;
    if (answered < activeSet.questions.length && !confirmIncomplete) {
      setConfirmIncomplete(true);
      return;
    }
    finalizeSubmit(activeSet);
  }, [activeSet, answers, confirmIncomplete, finalizeSubmit]);

  // Keyboard shortcuts during active test
  useEffect(() => {
    if (!activeSet || submitted) return;
    const currentQ = activeSet.questions[qIndex];
    if (!currentQ) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        document.querySelector('dialog[open]')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setQIndex((i) => Math.min(activeSet.questions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setQIndex((i) => Math.max(0, i - 1));
      } else if (e.key >= '1' && e.key <= String(currentQ.options.length)) {
        const idx = Number(e.key) - 1;
        setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
        setConfirmIncomplete(false);
      } else if (e.key.toLowerCase() === 'r' && currentQ.audioText) {
        handlePlayQuestionAudio(currentQ);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSet, submitted, qIndex, handlePlayQuestionAudio]);

  // Hub summary metrics for active level & overall HSK 1–3
  const passedCount = useMemo(
    () => levelSets.filter((s) => attempts[s.id]?.passed).length,
    [attempts, levelSets]
  );
  const completedCount = useMemo(
    () => levelSets.filter((s) => Boolean(attempts[s.id])).length,
    [attempts, levelSets]
  );
  const totalPassedAll = useMemo(
    () => ALL_TEST_SETS.filter((s) => attempts[s.id]?.passed).length,
    [attempts]
  );

  // =========================================================================
  // VIEW 1: HSK 1–3 30-SET TEST HUB
  // =========================================================================
  if (!activeSet) {
    return (
      <div className="space-y-5">
        {/* Level Switcher Bar (HSK 1 / HSK 2 / HSK 3 — 10 Sets Each) */}
        <section
          aria-label="Select HSK test level"
          className="grid grid-cols-3 gap-2.5 sm:gap-3"
        >
          {TEST_LEVELS.map((item) => {
            const active = testLevel === item.level;
            const setsForLvl = TEST_SETS_BY_LEVEL[item.level];
            const lvlPassed = setsForLvl.filter((s) => attempts[s.id]?.passed).length;
            return (
              <button
                key={item.level}
                type="button"
                aria-pressed={active}
                onClick={() => setTestLevel(item.level)}
                className={`rounded-2xl border-2 px-3.5 py-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-purple)] border-[var(--border-purple)] text-white shadow-sm'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-purple)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-sm sm:text-base font-extrabold">{item.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      active
                        ? 'bg-[#FACC15] text-[#14131E]'
                        : 'bg-[var(--bg-purple-tint)] text-[var(--text-purple)]'
                    }`}
                  >
                    {lvlPassed}/10
                  </span>
                </div>
                <p
                  className={`text-[11px] mt-0.5 truncate ${
                    active ? 'text-white/85' : 'text-[var(--text-muted)]'
                  }`}
                >
                  10 Sets · {item.subtitle}
                </p>
              </button>
            );
          })}
        </section>

        {/* Hub Overview Card */}
        <section className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-purple)] p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#14131E]">
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  HSK 3.0 · Level {testLevel} Mock Exams
                </span>
                <span className="rounded-full bg-[var(--bg-purple-tint)] border border-[var(--border-purple)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--text-purple)]">
                  10 Sets · 200 Questions ({totalPassedAll}/30 passed overall)
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                HSK {testLevel} Practice Tests (Sets 1–10)
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                Each set includes <strong>10 Listening (听力)</strong> audio questions +{' '}
                <strong>10 Reading (阅读)</strong> questions on the 200-point HSK scale (Pass ≥ 120/200).
                {testLevel === 3
                  ? ' Pinyin starts hidden like the real HSK 3 exam (toggle Pinyin anytime).'
                  : ''}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:shrink-0">
              <div className="rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] px-4 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Completed
                </p>
                <p className="text-lg font-extrabold text-[var(--text-purple)]">
                  {completedCount} / {levelSets.length}
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-yellow-tint)] border border-[var(--border-yellow)] px-4 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-yellow)]">
                  Passed
                </p>
                <p className="text-lg font-extrabold text-[var(--text-yellow)]">
                  {passedCount} / {levelSets.length}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span className="font-semibold">HSK {testLevel} 10-Set Mastery Progress</span>
              <span className="font-bold text-[var(--text-purple)]">
                {Math.round((passedCount / levelSets.length) * 100)}% passed
              </span>
            </div>
            <progress
              className="chinal-progress w-full h-2.5"
              value={passedCount}
              max={levelSets.length}
              aria-label={`Passed ${passedCount} of ${levelSets.length} HSK ${testLevel} test sets`}
            />
          </div>
        </section>

        {/* 10 Test Set Cards for Selected Level */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {levelSets.map((set) => {
            const record = attempts[set.id];
            return (
              <article
                key={set.id}
                className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-purple)] p-5 flex flex-col justify-between gap-4 transition-all shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-[var(--bg-purple-tint)] border border-[var(--border-purple)] px-2.5 py-0.5 text-xs font-extrabold text-[var(--text-purple)]">
                        HSK {set.hskLevel} · SET {set.setNumber}
                      </span>
                      <span className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {set.estimatedMinutes} min
                      </span>
                    </div>

                    {record ? (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${
                          record.passed
                            ? 'bg-[var(--bg-yellow-tint)] border-[var(--border-yellow)] text-[var(--text-yellow)]'
                            : 'bg-rose-500/12 border-rose-400/50 text-[var(--text-danger)]'
                        }`}
                      >
                        {record.passed ? (
                          <>
                            <Award className="h-3 w-3" />
                            Passed · {record.bestScore}/200
                          </>
                        ) : (
                          <>Best {record.bestScore}/200</>
                        )}
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                        Not taken yet
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-zh text-lg font-bold text-[var(--text-primary)]">
                      {set.titleZh}
                    </h3>
                    <p className="text-sm font-semibold text-[var(--text-secondary)]">
                      {set.titleEn}
                    </p>
                  </div>

                  <p className="text-xs text-[var(--text-purple)] font-medium">{set.focusTag}</p>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Headphones className="h-3.5 w-3.5 text-[var(--text-purple)]" />
                      10 Listen
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5 text-[#EAB308]" />
                      10 Read
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => startSet(set)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                      record
                        ? 'bg-[var(--bg-purple-tint)] text-[var(--text-purple)] border border-[var(--border-purple)] hover:bg-[var(--accent-purple)] hover:text-white'
                        : 'bg-[#FACC15] text-[#14131E] hover:bg-[#FDE047] shadow-xs'
                    }`}
                  >
                    {record ? 'Retake Set' : 'Start Test'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: SUBMITTED SCORE REPORT & QUESTION-BY-QUESTION REVIEW
  // =========================================================================
  if (submitted) {
    const listeningQs = activeSet.questions.filter((q) => q.section === 'listening');
    const readingQs = activeSet.questions.filter((q) => q.section === 'reading');
    const listeningCorrect = listeningQs.filter((q) => answers[q.id] === q.correctIndex).length;
    const readingCorrect = readingQs.filter((q) => answers[q.id] === q.correctIndex).length;
    const listeningScore = Math.round((listeningCorrect / listeningQs.length) * 100);
    const readingScore = Math.round((readingCorrect / readingQs.length) * 100);
    const totalScore = listeningScore + readingScore;
    const totalCorrect = listeningCorrect + readingCorrect;
    const passed = totalScore >= 120;
    const wrongCount = activeSet.questions.length - totalCorrect;

    const sameLevelSets =
      TEST_SETS_BY_LEVEL[activeSet.hskLevel as AvailableTestLevel] ?? [];
    const nextSet = sameLevelSets.find((s) => s.setNumber === activeSet.setNumber + 1) ?? null;
    const reviewItems =
      reviewFilter === 'wrong'
        ? activeSet.questions.filter((q) => answers[q.id] !== q.correctIndex)
        : activeSet.questions;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={exitToHub}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-purple)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--text-purple)]" />
            All 10 HSK {activeSet.hskLevel} Sets
          </button>

          <span className="text-xs font-bold text-[var(--text-purple)]">
            HSK {activeSet.hskLevel} · {activeSet.titleEn}
          </span>
        </div>

        {/* Official Score Report Banner */}
        <section
          role="status"
          aria-live="polite"
          className="rounded-3xl bg-[var(--bg-surface)] border-2 border-[var(--border-purple)] p-6 shadow-md space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${
                  passed
                    ? 'bg-[#FACC15] text-[#14131E]'
                    : 'bg-rose-500/15 border border-rose-400/50 text-[var(--text-danger)]'
                }`}
              >
                {passed ? <Award className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                {passed ? 'Passed · 成绩合格 (≥ 120)' : 'Keep Practicing · 继续加油'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                Score: <span className="text-[var(--text-purple)]">{totalScore}</span> / 200
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                You answered <strong>{totalCorrect}</strong> of {activeSet.questions.length} questions correctly (
                {Math.round((totalCorrect / activeSet.questions.length) * 100)}%).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:shrink-0">
              <div className="rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border-purple)] px-4 py-3 text-center">
                <p className="text-[11px] font-bold uppercase text-[var(--text-purple)]">
                  Listening 听力
                </p>
                <p className="text-xl font-extrabold text-[var(--text-primary)] mt-0.5">
                  {listeningScore} <span className="text-xs font-semibold text-[var(--text-muted)]">/ 100</span>
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {listeningCorrect}/{listeningQs.length} correct
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border-yellow)] px-4 py-3 text-center">
                <p className="text-[11px] font-bold uppercase text-[var(--text-yellow)]">
                  Reading 阅读
                </p>
                <p className="text-xl font-extrabold text-[var(--text-primary)] mt-0.5">
                  {readingScore} <span className="text-xs font-semibold text-[var(--text-muted)]">/ 100</span>
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {readingCorrect}/{readingQs.length} correct
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <div className="inline-flex rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] p-1 text-xs">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`rounded-lg px-3 py-1.5 font-bold cursor-pointer ${
                  reviewFilter === 'all'
                    ? 'bg-[var(--accent-purple)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                All Questions ({activeSet.questions.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className={`rounded-lg px-3 py-1.5 font-bold cursor-pointer ${
                  reviewFilter === 'wrong'
                    ? 'bg-[var(--accent-purple)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Mistakes Only ({wrongCount})
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => startSet(activeSet)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-purple)] bg-[var(--bg-surface-2)] px-4 py-2 text-xs font-bold text-[var(--text-purple)] hover:bg-[var(--accent-purple)] hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retake Set
              </button>
              {nextSet && (
                <button
                  type="button"
                  onClick={() => startSet(nextSet)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#14131E] hover:bg-[#FDE047] cursor-pointer"
                >
                  Next: Set {nextSet.setNumber}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Detailed Question Review List */}
        {reviewItems.length === 0 ? (
          <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-yellow)] p-8 text-center space-y-2">
            <Award className="h-10 w-10 text-[#EAB308] mx-auto" />
            <p className="text-lg font-extrabold text-[var(--text-primary)]">
              Perfect Score! 满分 200/200!
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              You didn’t miss a single question in {activeSet.titleEn}.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviewItems.map((q) => {
              const userPick = answers[q.id];
              const isCorrect = userPick === q.correctIndex;
              const isPlaying = playingAudioId === q.id;
              return (
                <article
                  key={q.id}
                  className={`rounded-2xl bg-[var(--bg-surface)] border p-5 space-y-3 ${
                    isCorrect ? 'border-[var(--border-purple)]' : 'border-rose-400/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)]">
                        {q.number}
                      </span>
                      <span className="text-xs font-bold text-[var(--text-purple)]">
                        {getTypeBadge(q)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {q.audioText && (
                        <button
                          type="button"
                          onClick={() => handlePlayQuestionAudio(q)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-purple)] bg-[var(--bg-purple-tint)] px-2.5 py-1 text-xs font-bold text-[var(--text-purple)] cursor-pointer"
                        >
                          {isPlaying ? <Square className="h-3 w-3" /> : <Volume2 className="h-3.5 w-3.5" />}
                          {isPlaying ? 'Stop' : 'Replay Audio'}
                        </button>
                      )}
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                          isCorrect
                            ? 'bg-[var(--bg-yellow-tint)] text-[var(--text-yellow)]'
                            : 'bg-rose-500/15 text-[var(--text-danger)]'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" />
                            {userPick === undefined ? 'Unanswered' : 'Incorrect'}
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Listening Script Revealed in Review */}
                  {q.audioScript && (
                    <div className="rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] p-3.5 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-purple)]">
                        Audio Script 听力原文
                      </p>
                      {q.audioScript.map((line, i) => (
                        <div key={i} className="text-sm">
                          <p className="font-zh font-semibold text-[var(--text-primary)]">
                            {line.speaker ? `${line.speaker}：` : ''}
                            {line.zh}
                          </p>
                          <p className="text-xs text-[var(--text-purple)]">{line.pinyin}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{line.en}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {q.promptZh && (
                    <div className="rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] p-3.5">
                      <p className="font-zh text-base font-semibold text-[var(--text-primary)] whitespace-pre-line">
                        {q.promptZh}
                      </p>
                      {q.promptPinyin && (
                        <p className="text-xs text-[var(--text-purple)] mt-1 whitespace-pre-line">
                          {q.promptPinyin}
                        </p>
                      )}
                    </div>
                  )}

                  <div>
                    <p className="font-zh text-sm font-bold text-[var(--text-primary)]">
                      {q.questionZh}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">{q.questionEn}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {q.options.map((opt, idx) => {
                      const isRightOpt = idx === q.correctIndex;
                      const isUserOpt = idx === userPick;
                      let cls = 'bg-[var(--bg-surface-2)] border-[var(--border-subtle)] text-[var(--text-muted)]';
                      if (isRightOpt) {
                        cls = 'bg-[var(--bg-yellow-tint)] border-[var(--border-yellow)] text-[var(--text-yellow)] font-bold';
                      } else if (isUserOpt) {
                        cls = 'bg-rose-500/15 border-rose-400/60 text-[var(--text-danger)] font-bold';
                      }
                      return (
                        <div
                          key={opt.label}
                          className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>
                            <strong className="mr-1.5">{opt.label}.</strong>
                            <span className="font-zh text-sm">{opt.zh}</span>
                            {opt.pinyin && <span className="ml-1.5 opacity-80">({opt.pinyin})</span>}
                          </span>
                          {isRightOpt && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                          {!isRightOpt && isUserOpt && <XCircle className="h-4 w-4 shrink-0" />}
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl bg-[var(--bg-purple-tint)] border border-[var(--border-purple)] px-3.5 py-2.5 text-xs text-[var(--text-primary)]">
                    <strong className="text-[var(--text-purple)]">Explanation: </strong>
                    {q.explanation}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: ACTIVE EXAM RUNNER
  // =========================================================================
  const currentQ = activeSet.questions[qIndex];
  const answeredCount = Object.keys(answers).length;
  const selectedOpt = answers[currentQ.id];
  const isPlaying = playingAudioId === currentQ.id;
  const timesPlayed = playCounts[currentQ.id] ?? 0;

  return (
    <div className="space-y-5">
      {/* Top Exam Control Strip */}
      <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-purple)] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={exitToHub}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-purple)] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[var(--text-purple)]" />
            Sets
          </button>
          <div>
            <p className="text-sm font-extrabold text-[var(--text-primary)]">
              HSK {activeSet.hskLevel} · {activeSet.titleEn}
            </p>
            <p className="text-[11px] text-[var(--text-muted)]">
              Question {currentQ.number} of {activeSet.questions.length} ·{' '}
              {currentQ.section === 'listening' ? 'Part I: Listening (听力)' : 'Part II: Reading (阅读)'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setShowPinyin((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-bold cursor-pointer ${
              showPinyin
                ? 'bg-[var(--accent-purple)] text-white border-[var(--border-purple)]'
                : 'bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            {showPinyin ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            Pinyin
          </button>

          <button
            type="button"
            onClick={() => setTimerOn((v) => !v)}
            title="Toggle exam countdown timer"
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-bold cursor-pointer ${
              timerOn
                ? 'bg-[var(--bg-yellow-tint)] border-[var(--border-yellow)] text-[var(--text-yellow)]'
                : 'bg-[var(--bg-surface-2)] border-[var(--border-subtle)] text-[var(--text-muted)]'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {timerOn ? formatClock(secondsLeft) : 'Untimed'}
          </button>
        </div>
      </div>

      {/* Native <progress> + 20-Question Navigator */}
      <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 space-y-3">
        <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
          <span>
            Answered <strong className="text-[var(--text-purple)]">{answeredCount}</strong> /{' '}
            {activeSet.questions.length}
          </span>
          <span className="hidden sm:inline text-[var(--text-muted)]">
            Shortcuts: 1–{currentQ.options.length} select · ← / → move
            {currentQ.audioText ? ' · R play audio' : ''}
          </span>
        </div>

        <progress
          className="chinal-progress w-full h-2"
          value={answeredCount}
          max={activeSet.questions.length}
          aria-label={`Answered ${answeredCount} of ${activeSet.questions.length} questions`}
        />

        <div className="grid grid-cols-10 gap-1.5" role="group" aria-label="Jump to question">
          {activeSet.questions.map((q, idx) => {
            const isCurrent = idx === qIndex;
            const isAnswered = answers[q.id] !== undefined;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setQIndex(idx)}
                aria-current={isCurrent ? 'step' : undefined}
                title={`Q${q.number} (${q.section === 'listening' ? 'Listening' : 'Reading'})`}
                className={`h-8 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-[#FACC15] text-[#14131E] border-[#EAB308] shadow-xs'
                    : isAnswered
                      ? 'bg-[var(--bg-purple-tint)] text-[var(--text-purple)] border-[var(--border-purple)]'
                      : 'bg-[var(--bg-surface-2)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:border-[var(--border-purple)]'
                }`}
              >
                {q.number}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Question Stage */}
      <section className="rounded-3xl bg-[var(--bg-surface)] border-2 border-[var(--border-purple)] p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold ${
              currentQ.section === 'listening'
                ? 'bg-[var(--bg-purple-tint)] border-[var(--border-purple)] text-[var(--text-purple)]'
                : 'bg-[var(--bg-yellow-tint)] border-[var(--border-yellow)] text-[var(--text-yellow)]'
            }`}
          >
            {currentQ.section === 'listening' ? (
              <Headphones className="h-3.5 w-3.5" />
            ) : (
              <BookOpen className="h-3.5 w-3.5" />
            )}
            Q{currentQ.number} · {getTypeBadge(currentQ)}
          </span>

          <span className="text-xs font-semibold text-[var(--text-muted)]">10 pts</span>
        </div>

        {/* Listening Audio Player */}
        {currentQ.section === 'listening' && (currentQ.audioText || currentQ.audioSegments?.length) && (() => {
          const uniqueSpeakers = currentQ.audioSegments
            ? Array.from(
                new Map(currentQ.audioSegments.map((s) => [s.speaker, s.label])).entries()
              )
            : [['A', 'Speaker']];
          const voiceMap = assignVoicesToSpeakers(uniqueSpeakers.map(([k]) => k));
          return (
            <div className="rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border-purple)] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handlePlayQuestionAudio(currentQ)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition-all cursor-pointer ${
                      isPlaying
                        ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                        : 'bg-[#FACC15] text-[#14131E] hover:bg-[#FDE047] shadow-xs'
                    }`}
                  >
                    {isPlaying ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {isPlaying ? 'Stop Audio' : timesPlayed > 0 ? 'Replay Audio' : 'Play Listening Audio'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSlowAudio((v) => !v)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold cursor-pointer ${
                      slowAudio
                        ? 'bg-[var(--bg-yellow-tint)] border-[var(--border-yellow)] text-[var(--text-yellow)]'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {slowAudio ? '🐢 0.74x Slow' : '⚡ Normal'}
                  </button>
                </div>

                <div className="text-xs text-[var(--text-muted)]">
                  {isPlaying && activeSpeakerLabel ? (
                    <span className="font-bold text-[var(--text-purple)]">
                      Speaking: {activeSpeakerLabel}
                    </span>
                  ) : timesPlayed === 0 ? (
                    'Tap Play to hear Mandarin audio'
                  ) : (
                    `Played ${timesPlayed}× (script unlocks after submit)`
                  )}
                </div>
              </div>

              {/* Distinct Voice Cast Strip (1-to-1 voice per speaker) */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--border-subtle)] text-[11px]">
                <span className="font-bold text-[var(--text-purple)] mr-1">
                  {uniqueSpeakers.length} {uniqueSpeakers.length === 1 ? 'Voice' : 'Distinct Voices'}:
                </span>
                {uniqueSpeakers.map(([spKey, spLabel]) => {
                  const voice = voiceMap[spKey];
                  const isTalking = isPlaying && activeSpeakerLabel === `${spLabel} (${voice})`;
                  return (
                    <span
                      key={spKey}
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-semibold transition-colors ${
                        isTalking
                          ? 'bg-[#FACC15] border-[#EAB308] text-[#14131E]'
                          : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {spLabel} · {voice}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* Picture Prompt for T/F Questions */}
        {currentQ.visual && <QuestionVisual visual={currentQ.visual} />}

        {/* Visible Chinese Prompt for Reading Questions */}
        {currentQ.promptZh && (
          <div className="rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] p-5 text-center space-y-1.5">
            <p className="font-zh text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
              {currentQ.promptZh}
            </p>
            {showPinyin && currentQ.promptPinyin && (
              <p className="text-sm sm:text-base text-[var(--text-purple)] whitespace-pre-line">
                {currentQ.promptPinyin}
              </p>
            )}
          </div>
        )}

        {/* Question Stem */}
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="font-zh text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {currentQ.questionZh}
          </h3>
          {showPinyin && (
            <p className="text-xs sm:text-sm text-[var(--text-purple)]">{currentQ.questionPinyin}</p>
          )}
          <p className="text-xs text-[var(--text-muted)]">{currentQ.questionEn}</p>
        </div>

        {/* Answer Options */}
        <div
          className={`grid gap-3 ${
            currentQ.options.length === 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {currentQ.options.map((opt, idx) => {
            const picked = selectedOpt === idx;
            return (
              <button
                key={opt.label}
                type="button"
                aria-pressed={picked}
                onClick={() => {
                  setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
                  setConfirmIncomplete(false);
                }}
                className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer flex items-center gap-3 ${
                  picked
                    ? 'bg-[var(--bg-purple-tint)] border-[var(--accent-purple)] shadow-xs'
                    : 'bg-[var(--bg-surface-2)] border-[var(--border-subtle)] hover:border-[var(--border-purple)]'
                }`}
              >
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                    picked
                      ? 'bg-[#FACC15] text-[#14131E]'
                      : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-purple)]'
                  }`}
                >
                  {opt.label}
                </span>
                <div className="min-w-0">
                  <p className="font-zh text-lg font-bold text-[var(--text-primary)]">{opt.zh}</p>
                  {showPinyin && opt.pinyin && (
                    <p className="text-xs text-[var(--text-purple)]">{opt.pinyin}</p>
                  )}
                  {opt.en && (
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{opt.en}</p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Inline warning if user clicks Submit with unanswered questions */}
        {confirmIncomplete && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl bg-[var(--bg-yellow-tint)] border border-[var(--border-yellow)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-yellow)]"
          >
            <span>
              You still have <strong>{activeSet.questions.length - answeredCount}</strong> unanswered
              question(s). Submit anyway?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmIncomplete(false)}
                className="rounded-lg border border-[var(--border-yellow)] px-3 py-1.5 font-bold cursor-pointer"
              >
                Keep Answering
              </button>
              <button
                type="button"
                onClick={() => finalizeSubmit(activeSet)}
                className="rounded-lg bg-[#FACC15] px-3 py-1.5 font-extrabold text-[#14131E] cursor-pointer"
              >
                Submit Now
              </button>
            </div>
          </div>
        )}

        {/* Bottom Prev / Next / Submit */}
        <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={qIndex === 0}
            onClick={() => setQIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-purple)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 text-[var(--text-purple)]" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {qIndex < activeSet.questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setQIndex((i) => Math.min(activeSet.questions.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-purple)] px-4 py-2.5 text-xs font-bold text-white hover:opacity-95 cursor-pointer"
              >
                Next Question
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : null}

            <button
              type="button"
              onClick={handleSubmitRequest}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FACC15] px-5 py-2.5 text-xs font-extrabold text-[#14131E] hover:bg-[#FDE047] shadow-xs cursor-pointer"
            >
              <ClipboardCheck className="h-4 w-4" />
              Submit Exam ({answeredCount}/{activeSet.questions.length})
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
