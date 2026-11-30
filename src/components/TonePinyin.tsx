import { PinyinSyllable, ToneNumber } from '../types';

const TONE_CLASS: Record<ToneNumber, string> = {
  1: 'text-[var(--tone-1)]',
  2: 'text-[var(--tone-2)]',
  3: 'text-[var(--tone-3)]',
  4: 'text-[var(--tone-4)]',
  5: 'text-[var(--tone-5)]',
};

interface TonePinyinProps {
  syllables: PinyinSyllable[];
  colorTones: boolean;
  className?: string;
}

export function TonePinyin({ syllables, colorTones, className = '' }: TonePinyinProps) {
  return (
    <span className={`inline-flex flex-wrap items-baseline gap-1 font-medium ${className}`}>
      {syllables.map((s, idx) => (
        <span
          key={`${s.text}-${idx}`}
          className={colorTones ? TONE_CLASS[s.tone] : 'text-[var(--text-secondary)]'}
        >
          {s.text}
        </span>
      ))}
    </span>
  );
}
