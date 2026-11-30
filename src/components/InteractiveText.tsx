import { TextToken } from '../types';
import { VOCAB_MAP } from '../data/vocab';

interface InteractiveTextProps {
  tokens: TextToken[];
  savedIds: Record<string, string>;
  onSelectVocab: (vocabId: string) => void;
  className?: string;
}

export function InteractiveText({
  tokens,
  savedIds,
  onSelectVocab,
  className = '',
}: InteractiveTextProps) {
  return (
    <span className={`font-zh leading-relaxed ${className}`}>
      {tokens.map((token, idx) => {
        if (!token.vocabId || !VOCAB_MAP[token.vocabId]) {
          return <span key={idx}>{token.text}</span>;
        }

        const isSaved = Boolean(savedIds[token.vocabId]);
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelectVocab(token.vocabId!)}
            title="Tap to inspect word & save to flashcards"
            className={`inline rounded px-0.5 -mx-0.5 transition-colors cursor-pointer underline decoration-dotted underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#FACC15] ${
              isSaved
                ? 'bg-[var(--bg-yellow-tint)] text-[var(--text-yellow)] decoration-[var(--border-yellow)] hover:opacity-90'
                : 'decoration-[var(--accent-purple)] hover:bg-[var(--bg-purple-tint)] hover:text-[var(--text-purple)]'
            }`}
          >
            {token.text}
          </button>
        );
      })}
    </span>
  );
}
