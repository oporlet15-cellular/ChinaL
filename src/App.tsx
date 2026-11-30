import { useEffect, useMemo, useState } from 'react';
import {
  BookOpenText,
  ClipboardCheck,
  Flame,
  Layers,
  MessageSquareText,
  Moon,
  Palette,
  Sparkles,
  Sun,
} from 'lucide-react';
import { AppSection, HskLevel, SrsCardProgress, SrsRating } from './types';
import { HSK_LEVEL_META, VOCAB_LIST, VOCAB_MAP } from './data/vocab';
import {
  getMasteryStage,
  loadSavedIds,
  loadSrsMap,
  loadStudyStats,
  recordReviewStat,
  reviewCard,
  saveSavedIds,
  saveSrsMap,
  StudyStats,
} from './utils/srs';
import { subscribeThemeSync, toggleColorScheme } from './utils/theme';
import { ConversationsView } from './components/ConversationsView';
import { StoriesView } from './components/StoriesView';
import { FlashcardsView } from './components/FlashcardsView';
import { TestsView } from './components/TestsView';
import { WordModal } from './components/WordModal';

const LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6];

export function App() {
  const [section, setSection] = useState<AppSection>('conversations');
  const [selectedLevel, setSelectedLevel] = useState<HskLevel | 'all'>('all');
  const [colorTones, setColorTones] = useState(true);

  const [srsMap, setSrsMap] = useState<Record<string, SrsCardProgress>>(() => loadSrsMap());
  const [savedIds, setSavedIds] = useState<Record<string, string>>(() => loadSavedIds());
  const [stats, setStats] = useState<StudyStats>(() => loadStudyStats());

  const [inspected, setInspected] = useState<{ vocabId: string; sourceLabel?: string } | null>(
    null
  );

  useEffect(() => subscribeThemeSync(), []);

  const inspectedVocab = useMemo(
    () => (inspected ? VOCAB_MAP[inspected.vocabId] ?? null : null),
    [inspected]
  );

  const masteredTotal = useMemo(
    () => VOCAB_LIST.filter((v) => getMasteryStage(srsMap[v.id]) === 'mastered').length,
    [srsMap]
  );

  const handleToggleSave = (vocabId: string, sourceLabel?: string) => {
    setSavedIds((prev) => {
      const next = { ...prev };
      if (next[vocabId]) {
        delete next[vocabId];
      } else {
        next[vocabId] = sourceLabel ?? 'Saved Word';
      }
      saveSavedIds(next);
      return next;
    });
  };

  const handleRateCard = (vocabId: string, rating: SrsRating) => {
    setSrsMap((prev) => {
      const updated = reviewCard(prev[vocabId], vocabId, rating, savedIds[vocabId]);
      const next = { ...prev, [vocabId]: updated };
      saveSrsMap(next);
      return next;
    });
    setStats((prev) => recordReviewStat(prev));
  };

  const savedCount = Object.keys(savedIds).length;

  return (
    <div className="min-h-screen flex flex-col text-[var(--text-primary)]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-purple)] bg-[var(--bg-header)] backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="relative h-10 w-10 sm:h-11 sm:w-11 rounded-2xl overflow-hidden border-2 border-[#FACC15] bg-[#14131E] shadow-[0_0_18px_rgba(139,92,246,0.35)] shrink-0">
              <img
                src="./images/mascot.jpg"
                alt="ChinaL chibi witch-cat mascot"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold tracking-tight text-[var(--text-primary)] whitespace-nowrap">
                  CHINA<span className="text-[#EAB308]">L</span>
                </h1>
                <span className="hidden sm:inline-flex whitespace-nowrap rounded-full bg-[var(--bg-purple-tint)] border border-[var(--border-purple)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-purple)]">
                  HSK 3.0 · 1–6
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] hidden sm:block truncate">
                Conversations · Cartoons & Tales · SRS Flashcards
              </p>
            </div>
          </div>

          {/* Primary section navigation (<nav> with aria-current="page") */}
          <nav
            aria-label="Main sections"
            className="hidden md:flex items-center gap-1 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-1"
          >
            {(
              [
                { id: 'conversations', label: 'Conversations', icon: MessageSquareText },
                { id: 'stories', label: 'Stories & Cartoons', icon: BookOpenText },
                { id: 'flashcards', label: 'Flashcards', icon: Layers, badge: savedCount },
                { id: 'tests', label: 'HSK Tests', icon: ClipboardCheck },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setSection(item.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-purple)] text-white shadow-[0_0_14px_rgba(124,58,237,0.35)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? 'text-[#FDE047]' : 'text-[var(--text-purple)]'}`} />
                  {item.label}
                  {'badge' in item && item.badge > 0 && (
                    <span className="rounded-full bg-[#FACC15] px-1.5 py-0.5 text-[11px] font-extrabold text-[#14131E]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Two-state Light/Dark toggle (CSS-branched markup per modern-web-guidance) */}
            <button
              type="button"
              onClick={() => toggleColorScheme()}
              title="Toggle light / dark theme"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-purple)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#FACC15] transition-colors cursor-pointer"
            >
              <span className="theme-opt-light items-center justify-center">
                <Sun className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                <span className="sr-only">Switch to light theme</span>
              </span>
              <span className="theme-opt-dark items-center justify-center">
                <Moon className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
                <span className="sr-only">Switch to dark theme</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setColorTones((v) => !v)}
              title="Toggle tone colors on pinyin"
              className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border px-2.5 sm:px-3 text-xs font-semibold transition-colors cursor-pointer ${
                colorTones
                  ? 'border-[var(--border-purple)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#FACC15]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-muted)]'
              }`}
            >
              <Palette className="h-4 w-4 sm:h-3.5 sm:w-3.5 text-[#EAB308]" />
              <span className="hidden sm:inline">Tone Colors</span>
            </button>

            <div
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-[var(--bg-yellow-tint)] border border-[var(--border-yellow)] px-2.5 sm:px-3 text-xs font-bold text-[var(--text-yellow)] whitespace-nowrap"
              title="Daily review streak & cards reviewed today"
            >
              <Flame className="h-3.5 w-3.5 text-[#EAB308]" />
              <span>{stats.streak}d</span>
              <span className="hidden sm:inline opacity-60">·</span>
              <span className="hidden sm:inline">{stats.reviewedToday} today</span>
            </div>
          </div>
        </div>

        {/* Mobile nav */}
        <nav
          aria-label="Main sections mobile"
          className="md:hidden flex border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        >
          {(
            [
              { id: 'conversations', label: 'Dialogues', icon: MessageSquareText },
              { id: 'stories', label: 'Stories', icon: BookOpenText },
              { id: 'flashcards', label: 'Cards', icon: Layers },
              { id: 'tests', label: 'HSK Tests', icon: ClipboardCheck },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => setSection(item.id)}
                className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-bold border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#FACC15] text-[var(--text-purple)] bg-[var(--bg-purple-tint)]'
                    : 'border-transparent text-[var(--text-muted)]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 space-y-5">
        {/* Compact Starlight Mascot Banner + Collector Stat Cards */}
        <section
          aria-label="Study overview"
          className="relative overflow-hidden rounded-3xl border border-[var(--border-purple)] bg-[var(--bg-surface)] p-4 sm:p-5 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-2xl overflow-hidden border-2 border-[#A78BFA] bg-[#14131E] shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                <img
                  src="./images/mascot.jpg"
                  alt="Starlight witch-cat mascot"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FACC15] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#14131E]">
                    <Sparkles className="h-3 w-3" />
                    Starlight Studio
                  </span>
                  <span className="rounded-full border border-[var(--border-purple)] bg-[var(--bg-purple-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-purple)]">
                    HSK 3.0 · Elementary & Intermediate
                  </span>
                </div>
                <p className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  Learn Mandarin through real conversations, cartoons, and spaced-repetition flashcards
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Tap any highlighted Chinese word while reading to inspect tones and save it to your deck.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:shrink-0">
              <div className="rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Vocab</p>
                <p className="text-lg font-extrabold text-[var(--text-purple)]">{VOCAB_LIST.length}</p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Saved</p>
                <p className="text-lg font-extrabold text-[var(--text-yellow)]">{savedCount}</p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Mastered</p>
                <p className="text-lg font-extrabold text-[var(--text-primary)]">{masteredTotal}</p>
              </div>
            </div>
          </div>
        </section>

        {/* HSK 3.0 Levels 1–6 Filter Strip (hidden on dedicated HSK 1 Tests hub) */}
        {section !== 'tests' && (
          <section
            aria-label="HSK 3.0 level filter"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedLevel('all')}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer border ${
                  selectedLevel === 'all'
                    ? 'bg-[#FACC15] text-[#14131E] border-[#EAB308] shadow-xs'
                    : 'bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-purple)] hover:text-[var(--text-primary)]'
                }`}
              >
                All Levels (1–6)
              </button>

              <span className="hidden sm:inline text-[var(--border-subtle)] mx-1">|</span>

              {LEVELS.map((lvl) => {
                const active = selectedLevel === lvl;
                const meta = HSK_LEVEL_META[lvl];
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedLevel(lvl)}
                    title={`HSK 3.0 Level ${lvl} (${meta.band} · ${meta.targetWords})`}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-purple)] text-white border-[var(--border-purple)] shadow-xs'
                        : 'bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-purple)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    HSK {lvl}
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-[var(--text-secondary)]">
              {selectedLevel === 'all' ? (
                <span>Elementary (1–3) & Intermediate (4–6)</span>
              ) : (
                <span>
                  <strong className="text-[var(--text-purple)]">{HSK_LEVEL_META[selectedLevel].band}</strong> · Target{' '}
                  {HSK_LEVEL_META[selectedLevel].targetWords}
                </span>
              )}
            </div>
          </section>
        )}

        {/* Active View */}
        {section === 'conversations' && (
          <ConversationsView
            selectedLevel={selectedLevel}
            savedIds={savedIds}
            onSelectVocab={(vocabId, sourceLabel) =>
              setInspected({ vocabId, sourceLabel })
            }
          />
        )}

        {section === 'stories' && (
          <StoriesView
            selectedLevel={selectedLevel}
            savedIds={savedIds}
            onSelectVocab={(vocabId, sourceLabel) =>
              setInspected({ vocabId, sourceLabel })
            }
          />
        )}

        {section === 'flashcards' && (
          <FlashcardsView
            selectedLevel={selectedLevel}
            colorTones={colorTones}
            srsMap={srsMap}
            savedIds={savedIds}
            onRateCard={handleRateCard}
            onSelectVocab={(vocabId) => setInspected({ vocabId })}
          />
        )}

        {section === 'tests' && <TestsView selectedLevel={selectedLevel} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-5 text-center text-xs text-[var(--text-muted)]">
        ChinaL · HSK 3.0 Vocabulary Studio (Elementary 1–3 & Intermediate 4–6) · Progress saved locally
      </footer>

      {/* Native <dialog> Word Inspector */}
      <WordModal
        vocab={inspectedVocab}
        isSaved={inspectedVocab ? Boolean(savedIds[inspectedVocab.id]) : false}
        colorTones={colorTones}
        sourceLabel={inspected?.sourceLabel}
        onToggleSave={handleToggleSave}
        onClose={() => setInspected(null)}
      />
    </div>
  );
}

export default App;
