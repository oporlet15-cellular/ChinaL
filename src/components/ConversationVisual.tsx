import { useMemo } from 'react';
import { Conversation } from '../types';
import { getConversationVisual } from '../utils/conversationArt';
import { KawaiiScene } from './KawaiiScenes';

interface ConversationVisualProps {
  conversation: Conversation;
}

export function ConversationVisual({ conversation }: ConversationVisualProps) {
  const spec = useMemo(() => getConversationVisual(conversation), [conversation]);

  return (
    <div className="flex items-center gap-3.5 shrink-0">
      <div
        style={{
          background: `linear-gradient(145deg, ${spec.bgFrom}, ${spec.bgTo})`,
          borderColor: spec.border,
        }}
        className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl border-2 overflow-hidden shadow-xs flex items-center justify-center shrink-0"
        role="img"
        aria-label={`${spec.objectLabelZh} (${spec.objectLabelEn})`}
      >
        {spec.kind === 'photo' && spec.src ? (
          <img
            src={spec.src}
            alt={`${spec.objectLabelZh} — ${spec.objectLabelEn}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full">
            <KawaiiScene scene={spec.kawaiiKey ?? 'speech'} accent={spec.accent} />
          </div>
        )}
      </div>
      <div className="hidden xl:block max-w-[140px]">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-purple)] block">
          Scene Object / Tool
        </span>
        <p className="font-zh text-sm font-bold text-[var(--text-primary)] leading-snug mt-0.5">
          {spec.objectLabelZh}
        </p>
        <p className="text-xs text-[var(--text-secondary)] leading-snug">{spec.objectLabelEn}</p>
      </div>
    </div>
  );
}
