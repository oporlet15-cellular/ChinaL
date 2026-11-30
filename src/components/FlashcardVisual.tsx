import { useMemo } from 'react';
import { VocabItem } from '../types';
import { BackdropPattern, getFlashcardArt, StickerMotif } from '../utils/flashcardArt';
import { KawaiiScene } from './KawaiiScenes';

interface FlashcardVisualProps {
  vocab: VocabItem;
  className?: string;
}

function StickerIcon({ motif, color }: { motif: StickerMotif; color: string }) {
  switch (motif) {
    case 'star':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            d="M12 2.5l2.7 5.6 6.2.8-4.5 4.3 1.1 6.1L12 16.4l-5.5 2.9 1.1-6.1-4.5-4.3 6.2-.8z"
            fill={color}
          />
        </svg>
      );
    case 'blossom':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="6.5" r="3.2" fill={color} opacity="0.85" />
          <circle cx="17.2" cy="10.4" r="3.2" fill={color} opacity="0.85" />
          <circle cx="15.2" cy="16.5" r="3.2" fill={color} opacity="0.85" />
          <circle cx="8.8" cy="16.5" r="3.2" fill={color} opacity="0.85" />
          <circle cx="6.8" cy="10.4" r="3.2" fill={color} opacity="0.85" />
          <circle cx="12" cy="12" r="2.5" fill="#FDE68A" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            d="M12 20s-7-4.4-8.8-8.7C2 8.2 4 5 7.2 5c2 0 3.6 1.1 4.8 2.6C13.2 6.1 14.8 5 16.8 5 20 5 22 8.2 20.8 11.3 19 15.6 12 20 12 20z"
            fill={color}
          />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path d="M5 19C5 10 11 5 19 5c0 8-5 14-14 14z" fill={color} />
          <path d="M5 19L15 9" stroke="#FFFDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            d="M7.5 17.5h9.2a3.8 3.8 0 00.5-7.6A5.2 5.2 0 007.1 8.8a3.6 3.6 0 00.4 8.7z"
            fill={color}
          />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            d="M15.8 4.6a7.8 7.8 0 103.6 12.1 6.4 6.4 0 01-7.9-8.1 6.4 6.4 0 014.3-4z"
            fill={color}
          />
        </svg>
      );
    case 'ribbon':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path d="M4 9l7 3-7 3V9zm16 0l-7 3 7 3V9z" fill={color} />
          <circle cx="12" cy="12" r="2.6" fill={color} />
        </svg>
      );
    case 'music':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path d="M10 17V6l9-2v11" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <circle cx="8" cy="17.5" r="2.6" fill={color} />
          <circle cx="17" cy="15.5" r="2.6" fill={color} />
        </svg>
      );
    case 'clover':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="7.5" r="3.4" fill={color} />
          <circle cx="16.5" cy="12" r="3.4" fill={color} />
          <circle cx="12" cy="16.5" r="3.4" fill={color} />
          <circle cx="7.5" cy="12" r="3.4" fill={color} />
        </svg>
      );
    case 'sparkle':
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill={color} />
        </svg>
      );
  }
}

function BackdropOverlay({ pattern, accent }: { pattern: BackdropPattern; accent: string }) {
  switch (pattern) {
    case 'dots':
      return (
        <svg viewBox="0 0 180 180" className="absolute inset-0 h-full w-full pointer-events-none opacity-35" aria-hidden="true">
          <circle cx="22" cy="24" r="4" fill={accent} />
          <circle cx="158" cy="30" r="3" fill={accent} />
          <circle cx="26" cy="154" r="3.5" fill={accent} />
          <circle cx="152" cy="148" r="5" fill={accent} />
        </svg>
      );
    case 'stars':
      return (
        <svg viewBox="0 0 180 180" className="absolute inset-0 h-full w-full pointer-events-none opacity-45" aria-hidden="true">
          <path d="M24 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill={accent} />
          <path d="M154 34l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" fill={accent} />
          <path d="M148 150l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill={accent} />
        </svg>
      );
    case 'waves':
      return (
        <svg viewBox="0 0 180 180" className="absolute inset-0 h-full w-full pointer-events-none opacity-30" aria-hidden="true">
          <path d="M0 154 Q45 142 90 154 T180 154 L180 180 L0 180 Z" fill={accent} />
        </svg>
      );
    case 'hills':
      return (
        <svg viewBox="0 0 180 180" className="absolute inset-0 h-full w-full pointer-events-none opacity-25" aria-hidden="true">
          <path d="M0 162 Q52 134 110 156 T180 148 L180 180 L0 180 Z" fill={accent} />
        </svg>
      );
    case 'beams':
      return (
        <svg viewBox="0 0 180 180" className="absolute inset-0 h-full w-full pointer-events-none opacity-25" aria-hidden="true">
          <circle cx="150" cy="28" r="26" fill={accent} />
          <circle cx="24" cy="156" r="18" fill={accent} />
        </svg>
      );
    case 'petals':
    default:
      return (
        <svg viewBox="0 0 180 180" className="absolute inset-0 h-full w-full pointer-events-none opacity-40" aria-hidden="true">
          <ellipse cx="26" cy="30" rx="6" ry="3" transform="rotate(-25 26 30)" fill={accent} />
          <ellipse cx="154" cy="42" rx="5" ry="2.6" transform="rotate(30 154 42)" fill={accent} />
          <ellipse cx="32" cy="150" rx="5.5" ry="2.8" transform="rotate(20 32 150)" fill={accent} />
        </svg>
      );
  }
}

const CORNER_POS: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
  tl: 'top-2 left-2',
  tr: 'top-2 right-2',
  bl: 'bottom-2 left-2',
  br: 'bottom-2 right-2',
};

export function FlashcardVisual({ vocab, className = 'h-36 w-36 sm:h-44 sm:w-44' }: FlashcardVisualProps) {
  const art = useMemo(() => getFlashcardArt(vocab), [vocab]);

  const visualTransform = `translate(${art.offsetX}px, ${art.offsetY}px) scale(${
    art.flipX ? -art.scale : art.scale
  }, ${art.scale}) rotate(${art.rotateDeg}deg)`;

  return (
    <div
      data-art-sig={art.signature}
      role="img"
      aria-label={art.alt}
      style={{
        background: `linear-gradient(145deg, ${art.palette.bgFrom}, ${art.palette.bgTo})`,
        borderColor: art.palette.border,
      }}
      className={`relative shrink-0 rounded-2xl border-2 overflow-hidden shadow-xs flex items-center justify-center ${className}`}
    >
      {/* Subtle storybook accent pattern behind kawaii art */}
      <BackdropOverlay pattern={art.pattern} accent={art.palette.accent} />

      {art.kind === 'photo' && art.src ? (
        <img
          src={art.src}
          alt={art.alt}
          loading="eager"
          decoding="async"
          style={{
            transform: visualTransform,
            filter: `hue-rotate(${art.hueRotate}deg) saturate(1.04)`,
          }}
          className="h-full w-full object-cover transition-transform duration-300"
        />
      ) : (
        <div
          style={{
            transform: visualTransform,
            filter: `hue-rotate(${art.hueRotate}deg)`,
          }}
          className={`h-full w-full transition-transform duration-300 ${
            art.kawaiiKey === 'seal' || art.kawaiiKey === 'action' ? 'p-1.5' : ''
          }`}
        >
          <KawaiiScene scene={art.kawaiiKey ?? 'seal'} accent={art.palette.accent} />
        </div>
      )}

      {/* Soft pastel tint wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: art.palette.tint }}
      />

      {/* Unique kawaii charm badge */}
      <span
        className={`absolute ${CORNER_POS[art.stickerCorner]} inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow-xs border pointer-events-none`}
        style={{ borderColor: art.palette.border }}
      >
        <StickerIcon motif={art.sticker} color={art.palette.accent} />
      </span>
    </div>
  );
}
