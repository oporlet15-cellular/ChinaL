import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { HskLevel, SrsCardProgress, SrsRating, VocabItem } from '../types';
import { HSK_LEVEL_META, VOCAB_LIST } from '../data/vocab';
import { getMasteryStage } from '../utils/srs';
import { speakChinese } from '../utils/speech';
import { FlashcardVisual } from './FlashcardVisual';
import { TonePinyin } from './TonePinyin';

interface FlashcardsViewProps {
  selectedLevel: HskLevel | 'all';
  colorTones: boolean;
  srsMap: Record<string, SrsCardProgress>;
  savedIds: Record<string, string>;
  onRateCard: (vocabId: string, rating: SrsRating) => void;
  onSelectVocab: (vocabId: string) => void;
}

type DeckMode = 'level' | 'saved';

export function FlashcardsView({
  selectedLevel,
  colorTones,
  srsMap,
  savedIds,
  onRateCard,
  onSelectVocab,
}: FlashcardsViewProps) {
  const [deckMode, setDeckMode] = useState<DeckMode>('level');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(60);

  const savedCount = Object.keys(savedIds).length;

  const deck: VocabItem[] = useMemo(() => {
    const base =
      deckMode === 'saved'
        ? VOCAB_LIST.filter((v) => Boolean(savedIds[v.id]))
        : selectedLevel === 'all'
          ? VOCAB_LIST
          : VOCAB_LIST.filter((v) => v.hskLevel === selectedLevel);

    const now = Date.now();
    return [...base].sort((a, b) => {
      const pa = srsMap[a.id];
      const pb = srsMap[b.id];
      const aDue = !pa || pa.dueAt <= now ? 0 : 1;
      const bDue = !pb || pb.dueAt <= now ? 0 : 1;
      if (aDue !== bDue) return aDue - bDue;
      return (pa?.dueAt ?? 0) - (pb?.dueAt ?? 0);
    });
  }, [deckMode, savedIds, selectedLevel, srsMap]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setVisibleCount(60);
  }, [deckMode, selectedLevel]);

  const card = deck[currentIndex % Math.max(1, deck.length)];

  const handlePrev = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, deck.length)) % Math.max(1, deck.length));
  }, [deck.length]);

  const handleNext = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, deck.length));
  }, [deck.length]);

  const handleRate = useCallback(
    (rating: SrsRating) => {
      if (!card) return;
      onRateCard(card.id, rating);
      setIsFlipped(false);
      setCurrentIndex((prev) => (prev + 1) % Math.max(1, deck.length));
    },
    [card, deck.length, onRateCard]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        document.querySelector('dialog[open]')
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((v) => !v);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === 'a' && card) {
        speakChinese(card.hanzi);
      } else if (isFlipped) {
        if (e.key === '1') handleRate('again');
        else if (e.key === '2') handleRate('hard');
        else if (e.key === '3') handleRate('good');
        else if (e.key === '4') handleRate('easy');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [card, isFlipped, handleRate, handleNext, handlePrev]);

  const masteredCount = deck.filter((v) => getMasteryStage(srsMap[v.id]) === 'mastered').length;
  const learningCount = deck.filter((v) => {
    const s = getMasteryStage(srsMap[v.id]);
    return s === 'learning' || s === 'familiar';
  }).length;

  return (
    <div className="space-y-6">
      {/* Deck mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-1">
          <button
            type="button"
            onClick={() => setDeckMode('level')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
              deckMode === 'level'
                ? 'bg-[var(--accent-purple)] text-white shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Layers className={`h-4 w-4 ${deckMode === 'level' ? 'text-[#FDE047]' : 'text-[var(--text-purple)]'}`} />
            {selectedLevel === 'all' ? 'All HSK 1–6' : `HSK Level ${selectedLevel}`}
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                deckMode === 'level'
                  ? 'bg-black/25 text-[#FEF08A]'
                  : 'bg-[var(--bg-surface-2)] text-[var(--text-purple)]'
              }`}
            >
              {selectedLevel === 'all'
                ? VOCAB_LIST.length
                : VOCAB_LIST.filter((v) => v.hskLevel === selectedLevel).length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setDeckMode('saved')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
              deckMode === 'saved'
                ? 'bg-[#FACC15] text-[#14131E]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Bookmark className="h-4 w-4" />
            Saved from Reading
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${
                deckMode === 'saved'
                  ? 'bg-[#14131E]/15 text-[#14131E]'
                  : 'bg-[var(--bg-yellow-tint)] text-[var(--text-yellow)]'
              }`}
            >
              {savedCount}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EAB308]" />
            Mastered: <strong className="text-[var(--text-primary)]">{masteredCount}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-purple)]" />
            Learning: <strong className="text-[var(--text-primary)]">{learningCount}</strong>
          </span>
        </div>
      </div>

      {/* Main Flashcard Stage */}
      {deck.length === 0 || !card ? (
        <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-purple)] p-12 text-center space-y-3">
          <img
            src="./images/mascot.jpg"
            alt="ChinaL mascot"
            className="h-20 w-20 rounded-2xl mx-auto border-2 border-[#FACC15] object-cover"
          />
          <p className="text-lg font-bold text-[var(--text-primary)]">Your Saved Deck is empty</p>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            Read any Real Conversation, Cartoon, or Short Tale and tap underlined words to save them here for spaced-repetition review.
          </p>
          <button
            type="button"
            onClick={() => setDeckMode('level')}
            className="mt-2 rounded-xl bg-[#FACC15] px-4 py-2.5 text-sm font-extrabold text-[#14131E] hover:bg-[#FDE047] cursor-pointer"
          >
            Study HSK 1–6 Deck Instead
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Card progress */}
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-1">
            <span>
              Card <strong className="text-[var(--text-purple)]">{(currentIndex % deck.length) + 1}</strong> of {deck.length}
            </span>
            <span>Shortcuts: Space flip · A audio · 1–4 rate</span>
          </div>

          <div className="flip-scene">
            <div
              onClick={() => setIsFlipped((v) => !v)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setIsFlipped((v) => !v);
              }}
              aria-label={isFlipped ? 'Flashcard answer side, click to flip back' : 'Flashcard prompt side, click to reveal answer'}
              className={`flip-card min-h-[370px] sm:min-h-[340px] w-full cursor-pointer select-none ${
                isFlipped ? 'is-flipped' : ''
              }`}
            >
              {/* FRONT */}
              <div className="flip-face absolute inset-0 rounded-3xl bg-[var(--bg-surface)] border-2 border-[var(--border-purple)] shadow-lg p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${HSK_LEVEL_META[card.hskLevel].badgeBg} ${HSK_LEVEL_META[card.hskLevel].badgeText}`}
                    >
                      HSK {card.hskLevel}
                    </span>
                    {(savedIds[card.id] || srsMap[card.id]?.sourceLabel) && (
                      <span className="text-xs text-[var(--text-purple)] truncate max-w-[200px]">
                        {savedIds[card.id] ?? srsMap[card.id]?.sourceLabel}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakChinese(card.hanzi);
                    }}
                    aria-label={`Pronounce ${card.hanzi}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-purple)] hover:border-[#FACC15] hover:bg-[var(--bg-yellow-tint)] cursor-pointer"
                  >
                    <Volume2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="py-4 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8 sm:px-4">
                  <FlashcardVisual vocab={card} />

                  <div className="text-center sm:text-left">
                    <p className="font-zh text-6xl sm:text-7xl font-bold tracking-wide text-[var(--text-primary)]">
                      {card.hanzi}
                    </p>
                    <p className="mt-3 text-xs font-bold uppercase tracking-widest text-[var(--text-purple)]">
                      Tap card or press Space to reveal
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <RotateCw className="h-3.5 w-3.5 text-[#EAB308]" />
                  <span>Flip for pinyin, meaning & real sentence</span>
                </div>
              </div>

              {/* BACK */}
              <div className="flip-face flip-face-back absolute inset-0 rounded-3xl bg-[var(--bg-surface-2)] border-2 border-[var(--border-yellow)] shadow-lg p-7 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-zh text-3xl font-bold text-[var(--text-primary)]">
                        {card.hanzi}
                      </span>
                      <TonePinyin
                        syllables={card.syllables}
                        colorTones={colorTones}
                        className="text-xl"
                      />
                    </div>
                    <p className="text-lg font-bold text-[var(--text-purple)] mt-1">
                      {card.meaning}{' '}
                      <span className="text-xs font-normal uppercase text-[var(--text-muted)]">
                        ({card.pos})
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakChinese(card.example ? card.example.zh : card.hanzi);
                    }}
                    aria-label={card.example ? 'Play example sentence' : `Pronounce ${card.hanzi}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-yellow)] bg-[var(--bg-yellow-tint)] px-3 py-2 text-xs font-bold text-[var(--text-yellow)] hover:bg-[#FACC15] hover:text-[#14131E] transition-colors cursor-pointer shrink-0"
                  >
                    <Volume2 className="h-4 w-4" />
                    {card.example ? 'Sentence' : 'Listen'}
                  </button>
                </div>

                {card.example ? (
                  <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-purple)] p-4 space-y-1 my-3">
                    <p className="font-zh text-lg font-medium text-[var(--text-primary)]">
                      {card.example.zh}
                    </p>
                    <p className="text-xs text-[var(--text-purple)]">{card.example.pinyin}</p>
                    <p className="text-sm text-[var(--text-secondary)] pt-1">{card.example.en}</p>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-purple)] p-4 my-3 text-center">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-purple)] mb-1">
                      HSK 3.0 Official Vocabulary · Level {card.hskLevel}
                    </p>
                    <p className="text-base text-[var(--text-primary)]">{card.meaning}</p>
                  </div>
                )}

                {card.tip ? (
                  <div className="flex items-start gap-2 text-xs text-[var(--text-yellow)] bg-[var(--bg-yellow-tint)] rounded-xl p-3 border border-[var(--border-yellow)]">
                    <Sparkles className="h-3.5 w-3.5 text-[#EAB308] shrink-0 mt-0.5" />
                    <p>{card.tip}</p>
                  </div>
                ) : (
                  <div className="text-xs text-[var(--text-muted)] text-center">
                    Rate how well you remembered this word below
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Prev / Next navigation */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent-purple)] hover:bg-[var(--bg-surface-2)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 text-[var(--text-purple)]" />
              Previous
            </button>

            <span className="text-xs text-[var(--text-muted)] hidden sm:inline">
              ← / → to switch · Space to flip
            </span>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#14131E] hover:bg-[#FDE047] shadow-xs transition-colors cursor-pointer"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* SRS Rating Buttons */}
          <div className="grid grid-cols-4 gap-2.5">
            {(
              [
                { rating: 'again', label: 'Again', hint: '10m', key: '1', cls: 'border-rose-400/50 bg-rose-500/12 text-[var(--text-danger)] hover:bg-rose-500/20' },
                { rating: 'hard', label: 'Hard', hint: '1d', key: '2', cls: 'border-[var(--border-yellow)] bg-[var(--bg-yellow-tint)] text-[var(--text-yellow)] hover:opacity-90' },
                { rating: 'good', label: 'Good', hint: '3d', key: '3', cls: 'border-[var(--border-purple)] bg-[var(--bg-purple-tint)] text-[var(--text-purple)] hover:opacity-90' },
                { rating: 'easy', label: 'Easy', hint: '4d+', key: '4', cls: 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-purple)]' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.rating}
                type="button"
                disabled={!isFlipped}
                onClick={() => handleRate(btn.rating)}
                className={`rounded-2xl border py-3 px-2 text-center transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${btn.cls}`}
              >
                <div className="text-sm font-bold">{btn.label}</div>
                <div className="text-[11px] opacity-85">
                  {btn.hint} · [{btn.key}]
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Compact Word Grid Browser */}
      <section className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              Deck Vocabulary ({deck.length} words)
            </h3>
            <span className="text-xs text-[var(--text-muted)]">Tap any word for details & audio</span>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="h-4 w-4 text-[var(--text-purple)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(60);
              }}
              placeholder="Search Hanzi, pinyin, meaning..."
              aria-label="Search vocabulary in this deck"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-3 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-purple)]"
            />
          </div>
        </div>

        {(() => {
          const q = searchQuery.trim().toLowerCase();
          const matched = q
            ? deck.filter(
                (item) =>
                  item.hanzi.includes(q) ||
                  item.pinyin.toLowerCase().includes(q) ||
                  item.meaning.toLowerCase().includes(q)
              )
            : deck;
          const visible = matched.slice(0, visibleCount);

          return (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                {visible.map((item) => {
                  const stage = getMasteryStage(srsMap[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectVocab(item.id)}
                      className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 text-left hover:border-[var(--accent-purple)] hover:bg-[var(--bg-surface-2)] transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="text-[10px] font-bold text-[var(--text-purple)]">
                          HSK {item.hskLevel}
                        </span>
                        {stage === 'mastered' && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#EAB308]" />
                        )}
                      </div>
                      <p className="font-zh text-xl font-bold text-[var(--text-primary)]">{item.hanzi}</p>
                      <p className="text-xs text-[var(--text-purple)] truncate">{item.pinyin}</p>
                      <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">{item.meaning}</p>
                    </button>
                  );
                })}
              </div>

              {matched.length > visible.length && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 80)}
                    className="rounded-xl border border-[var(--border-purple)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-bold text-[var(--text-purple)] hover:bg-[var(--accent-purple)] hover:text-white cursor-pointer"
                  >
                    Load more ({matched.length - visible.length} remaining)
                  </button>
                </div>
              )}
            </>
          );
        })()}
      </section>
    </div>
  );
}
