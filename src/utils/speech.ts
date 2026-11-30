const GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const GEMINI_TTS_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent`;
const CUSTOM_KEY_STORAGE = 'chinal_google_ai_key';

export const GEMINI_VOICE_ROSTER = [
  'Kore',   // Clear bright female (Speaker 1 / A)
  'Puck',   // Friendly energetic male (Speaker 2 / B)
  'Aoede',  // Warm expressive female (Speaker 3 / C)
  'Fenrir', // Deep resonant male (Speaker 4 / D)
  'Zephyr', // Crisp youthful female (Speaker 5 / E)
  'Orus',   // Steady mature male (Speaker 6 / F)
  'Leda',   // Gentle melodic female (Speaker 7 / G)
  'Charon', // Authoritative calm announcer (Examiner / Narrator / Speaker 8)
] as const;

export type GeminiVoiceName = (typeof GEMINI_VOICE_ROSTER)[number];

export interface SpeechSegment {
  speaker: string;
  label?: string;
  text: string;
  voice?: GeminiVoiceName;
}

const audioCache = new Map<string, string>();
let activeAudio: HTMLAudioElement | null = null;
let activeAborts: AbortController[] = [];
let activePauseTimer: number | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let playbackToken = 0;

export function getGoogleAiApiKey(): string {
  try {
    const custom = localStorage.getItem(CUSTOM_KEY_STORAGE);
    if (custom?.trim()) return custom.trim();
  } catch {
    // Ignore storage errors
  }
  return (import.meta.env.VITE_GOOGLE_AI_API_KEY as string | undefined)?.trim() ?? '';
}

export function hasGoogleAiVoice(): boolean {
  return Boolean(getGoogleAiApiKey());
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && ('Audio' in window || 'speechSynthesis' in window);
}

/**
 * Guarantees every distinct speaker ID receives a unique Gemini TTS voice.
 * Reserves 'Charon' for examiner/narrator roles so test questions sound
 * unmistakably distinct from dialogue speakers A, B, C, etc.
 */
export function assignVoicesToSpeakers(speakers: string[]): Record<string, GeminiVoiceName> {
  const map: Record<string, GeminiVoiceName> = {};
  const used = new Set<GeminiVoiceName>();

  // Reserve announcer voice for examiner/narrator first if present
  for (const sp of speakers) {
    const norm = sp.toLowerCase();
    if ((norm === 'examiner' || norm === 'narrator' || norm === 'question') && !map[sp]) {
      map[sp] = 'Charon';
      used.add('Charon');
    }
  }

  let cursor = 0;
  for (const sp of speakers) {
    if (map[sp]) continue;
    let chosen: GeminiVoiceName | null = null;
    for (let i = 0; i < GEMINI_VOICE_ROSTER.length; i += 1) {
      const candidate = GEMINI_VOICE_ROSTER[(cursor + i) % GEMINI_VOICE_ROSTER.length];
      if (!used.has(candidate)) {
        chosen = candidate;
        cursor = (cursor + i + 1) % GEMINI_VOICE_ROSTER.length;
        break;
      }
    }
    const finalVoice = chosen ?? GEMINI_VOICE_ROSTER[cursor % GEMINI_VOICE_ROSTER.length];
    map[sp] = finalVoice;
    used.add(finalVoice);
  }

  return map;
}

export function stopSpeaking(): void {
  playbackToken += 1;
  if (activePauseTimer !== null) {
    window.clearTimeout(activePauseTimer);
    activePauseTimer = null;
  }
  for (const ctrl of activeAborts) {
    ctrl.abort();
  }
  activeAborts = [];
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  activeUtterance = null;
}

function pcmBase64ToWavUrl(base64Data: string, sampleRate = 24000): string {
  const binary = atob(base64Data);
  const pcmLen = binary.length;
  const buffer = new ArrayBuffer(44 + pcmLen);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmLen, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeStr(36, 'data');
  view.setUint32(40, pcmLen, true);

  const out = new Uint8Array(buffer, 44);
  for (let i = 0; i < pcmLen; i += 1) {
    out[i] = binary.charCodeAt(i);
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

async function fetchGeminiTtsUrl(
  text: string,
  slow: boolean,
  voiceName: GeminiVoiceName,
  apiKey: string,
  signal: AbortSignal
): Promise<string> {
  const cacheKey = `${voiceName}:${slow ? 'slow' : 'norm'}:${text}`;
  const cached = audioCache.get(cacheKey);
  if (cached) return cached;

  const instruction = slow
    ? `Read this Mandarin Chinese slowly and clearly for a language learner, without adding extra words: ${text}`
    : `Read this Mandarin Chinese naturally and clearly, without adding extra words: ${text}`;

  const res = await fetch(GEMINI_TTS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    signal,
    body: JSON.stringify({
      contents: [{ parts: [{ text: instruction }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini TTS failed (${res.status})`);
  }

  const json = (await res.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{
          inlineData?: { mimeType?: string; data?: string };
        }>;
      };
    }>;
  };

  const inline = json.candidates?.[0]?.content?.parts?.[0]?.inlineData;
  if (!inline?.data) {
    throw new Error('Gemini TTS returned no audio data');
  }

  const rateMatch = inline.mimeType?.match(/rate=(\d+)/);
  const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
  const url =
    inline.mimeType?.includes('wav') || inline.mimeType?.includes('mpeg')
      ? `data:${inline.mimeType};base64,${inline.data}`
      : pcmBase64ToWavUrl(inline.data, sampleRate);

  audioCache.set(cacheKey, url);
  return url;
}

const FALLBACK_PITCHES = [1.08, 0.86, 0.97, 1.15, 0.8, 1.02, 0.92, 1.12];

function speakWithBrowserFallback(
  text: string,
  rate: number,
  token: number,
  speakerIndex = 0,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = rate;
  utterance.pitch = FALLBACK_PITCHES[speakerIndex % FALLBACK_PITCHES.length];

  const voices = window.speechSynthesis.getVoices();
  const zhVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('zh-cn'));
  const fallbackZhVoices =
    zhVoices.length > 0
      ? zhVoices
      : voices.filter((v) => v.lang.toLowerCase().startsWith('zh'));

  if (fallbackZhVoices.length > 0) {
    utterance.voice = fallbackZhVoices[speakerIndex % fallbackZhVoices.length];
  }

  utterance.onend = () => {
    activeUtterance = null;
    if (token === playbackToken) onEnd?.();
  };
  utterance.onerror = () => {
    activeUtterance = null;
    if (token === playbackToken) onEnd?.();
  };

  activeUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

function playAudioUrl(url: string, token: number): Promise<void> {
  return new Promise((resolve, reject) => {
    if (token !== playbackToken) {
      resolve();
      return;
    }
    const audio = new Audio(url);
    activeAudio = audio;
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      resolve();
    };
    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null;
      reject(new Error('Audio element playback error'));
    };
    audio.play().catch((err) => {
      if (activeAudio === audio) activeAudio = null;
      reject(err);
    });
  });
}

function waitPause(ms: number, token: number): Promise<void> {
  return new Promise((resolve) => {
    if (ms <= 0 || token !== playbackToken) {
      resolve();
      return;
    }
    activePauseTimer = window.setTimeout(() => {
      activePauseTimer = null;
      resolve();
    }, ms);
  });
}

export function speakChinese(
  text: string,
  options?: { rate?: number; voiceName?: GeminiVoiceName; speakerIndex?: number; onEnd?: () => void }
): void {
  stopSpeaking();
  const token = playbackToken;
  const rate = options?.rate ?? 0.94;
  const slow = rate < 0.82;
  const voiceName = options?.voiceName ?? 'Kore';
  const speakerIndex = options?.speakerIndex ?? 0;
  const apiKey = getGoogleAiApiKey();

  if (!apiKey) {
    speakWithBrowserFallback(text, rate, token, speakerIndex, options?.onEnd);
    return;
  }

  const controller = new AbortController();
  activeAborts.push(controller);

  fetchGeminiTtsUrl(text, slow, voiceName, apiKey, controller.signal)
    .then((audioUrl) => playAudioUrl(audioUrl, token))
    .then(() => {
      if (token === playbackToken) options?.onEnd?.();
    })
    .catch((err) => {
      if (token !== playbackToken || err?.name === 'AbortError') return;
      speakWithBrowserFallback(text, rate, token, speakerIndex, options?.onEnd);
    });
}

/**
 * Plays a multi-speaker dialogue / HSK listening track where every unique speaker
 * gets its own distinct voice (1 speaker -> 1 voice, 2 speakers -> 2 voices,
 * 3 speakers -> 3 voices, N speakers -> N distinct voices).
 * Pre-fetches all segment audio in parallel for crisp, natural turn pacing.
 */
export function speakMultiSpeaker(
  segments: SpeechSegment[],
  options?: {
    rate?: number;
    pauseMs?: number;
    onSegmentStart?: (index: number, segment: SpeechSegment, voice: GeminiVoiceName) => void;
    onEnd?: () => void;
  }
): void {
  stopSpeaking();
  if (!segments.length) {
    options?.onEnd?.();
    return;
  }

  const token = playbackToken;
  const rate = options?.rate ?? 0.92;
  const slow = rate < 0.82;
  const pauseMs = options?.pauseMs ?? 280;
  const apiKey = getGoogleAiApiKey();

  const speakerOrder = Array.from(new Set(segments.map((s) => s.speaker)));
  const speakerIndexMap = new Map(speakerOrder.map((sp, i) => [sp, i]));
  const voiceMap = assignVoicesToSpeakers(speakerOrder);

  const resolvedVoices: GeminiVoiceName[] = segments.map(
    (seg) => seg.voice ?? voiceMap[seg.speaker]
  );

  // Pre-fetch all distinct voice turns in parallel so turns flow with zero gaps
  const prefetched: Array<Promise<string | null>> = segments.map((seg, idx) => {
    if (!apiKey) return Promise.resolve(null);
    const ctrl = new AbortController();
    activeAborts.push(ctrl);
    return fetchGeminiTtsUrl(seg.text, slow, resolvedVoices[idx], apiKey, ctrl.signal).catch(
      () => null
    );
  });

  const runSequence = async () => {
    for (let idx = 0; idx < segments.length; idx += 1) {
      if (token !== playbackToken) return;
      const seg = segments[idx];
      const voice = resolvedVoices[idx];
      const spIdx = speakerIndexMap.get(seg.speaker) ?? idx;
      options?.onSegmentStart?.(idx, seg, voice);

      const url = await prefetched[idx];
      if (token !== playbackToken) return;

      if (url) {
        try {
          await playAudioUrl(url, token);
        } catch {
          if (token !== playbackToken) return;
          await new Promise<void>((res) =>
            speakWithBrowserFallback(seg.text, rate, token, spIdx, res)
          );
        }
      } else {
        await new Promise<void>((res) =>
          speakWithBrowserFallback(seg.text, rate, token, spIdx, res)
        );
      }

      if (token !== playbackToken) return;
      if (idx < segments.length - 1) {
        await waitPause(pauseMs, token);
      }
    }

    if (token === playbackToken) {
      options?.onEnd?.();
    }
  };

  void runSequence();
}

export function isSpeaking(): boolean {
  return activeAudio !== null || activeUtterance !== null || activePauseTimer !== null;
}
