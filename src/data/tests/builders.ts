import { HskLevel, HskTestOption, HskTestQuestion, HskTestVisual } from '../../types';

const TF_OPTIONS: HskTestOption[] = [
  { label: '✓', zh: '对', pinyin: 'duì', en: 'True (Matches)' },
  { label: '✗', zh: '错', pinyin: 'cuò', en: 'False (Does not match)' },
];

type OptTuple = [zh: string, pinyin: string, en?: string];

function toOptions(
  tuples: OptTuple[],
  correctIndex: number,
  seed: number
): { options: HskTestOption[]; correctIndex: number } {
  const indexed = tuples.map((tuple, originalIdx) => ({ tuple, originalIdx }));
  // Deterministic Fisher-Yates shuffle so A/B/C/D answer positions stay balanced across all 30 sets
  let state = (seed * 2654435761) >>> 0;
  for (let i = indexed.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = indexed[i];
    indexed[i] = indexed[j];
    indexed[j] = tmp;
  }

  const letters = ['A', 'B', 'C', 'D'];
  const nextCorrect = indexed.findIndex((item) => item.originalIdx === correctIndex);
  const options = indexed.map(({ tuple: [zh, pinyin, en] }, idx) => ({
    label: letters[idx] ?? String(idx + 1),
    zh,
    pinyin,
    ...(en ? { en } : {}),
  }));

  return { options, correctIndex: nextCorrect };
}

export function createTestBuilders(level: HskLevel) {
  const prefix = `hsk${level}`;
  const seedBase = level * 10000;

  return {
    tfListen(
      setNum: number,
      qNum: number,
      visual: HskTestVisual,
      audioZh: string,
      audioPinyin: string,
      audioEn: string,
      isTrue: boolean,
      explanation: string
    ): HskTestQuestion {
      return {
        id: `${prefix}-s${setNum}-q${qNum}`,
        number: qNum,
        section: 'listening',
        type: 'listen-tf',
        visual,
        audioText: audioZh,
        audioSegments: [{ speaker: 'A', label: 'Speaker', text: audioZh }],
        audioScript: [{ zh: audioZh, pinyin: audioPinyin, en: audioEn }],
        questionZh: '听录音，判断图片和句子是否一致。',
        questionPinyin: 'Tīng lùyīn, pànduàn túpiàn hé jùzi shìfǒu yízhì.',
        questionEn: 'Listen and decide whether the audio matches the picture.',
        options: TF_OPTIONS,
        correctIndex: isTrue ? 0 : 1,
        explanation,
      };
    },

    dlgListen(
      setNum: number,
      qNum: number,
      lineA: { zh: string; pinyin: string; en: string },
      lineB: { zh: string; pinyin: string; en: string },
      qZh: string,
      qPinyin: string,
      qEn: string,
      options: OptTuple[],
      correctIndex: number,
      explanation: string
    ): HskTestQuestion {
      const shuffled = toOptions(options, correctIndex, seedBase + setNum * 100 + qNum);
      return {
        id: `${prefix}-s${setNum}-q${qNum}`,
        number: qNum,
        section: 'listening',
        type: 'listen-dialogue',
        audioText: `${lineA.zh} ${lineB.zh} 问题：${qZh}`,
        audioSegments: [
          { speaker: 'A', label: 'Speaker A', text: lineA.zh },
          { speaker: 'B', label: 'Speaker B', text: lineB.zh },
          { speaker: 'examiner', label: 'Examiner', text: `问题：${qZh}` },
        ],
        audioScript: [
          { speaker: 'A', ...lineA },
          { speaker: 'B', ...lineB },
        ],
        questionZh: qZh,
        questionPinyin: qPinyin,
        questionEn: qEn,
        options: shuffled.options,
        correctIndex: shuffled.correctIndex,
        explanation,
      };
    },

    respListen(
      setNum: number,
      qNum: number,
      audioZh: string,
      audioPinyin: string,
      audioEn: string,
      qZh: string,
      qPinyin: string,
      qEn: string,
      options: OptTuple[],
      correctIndex: number,
      explanation: string
    ): HskTestQuestion {
      const shuffled = toOptions(options, correctIndex, seedBase + setNum * 100 + qNum);
      return {
        id: `${prefix}-s${setNum}-q${qNum}`,
        number: qNum,
        section: 'listening',
        type: 'listen-response',
        audioText: audioZh,
        audioSegments: [
          { speaker: 'A', label: 'Speaker', text: audioZh },
          { speaker: 'examiner', label: 'Examiner', text: `问题：${qZh}` },
        ],
        audioScript: [{ zh: audioZh, pinyin: audioPinyin, en: audioEn }],
        questionZh: qZh,
        questionPinyin: qPinyin,
        questionEn: qEn,
        options: shuffled.options,
        correctIndex: shuffled.correctIndex,
        explanation,
      };
    },

    tfRead(
      setNum: number,
      qNum: number,
      visual: HskTestVisual,
      sentenceZh: string,
      sentencePinyin: string,
      isTrue: boolean,
      explanation: string
    ): HskTestQuestion {
      return {
        id: `${prefix}-s${setNum}-q${qNum}`,
        number: qNum,
        section: 'reading',
        type: 'read-tf',
        visual,
        promptZh: sentenceZh,
        promptPinyin: sentencePinyin,
        questionZh: '看图，判断句子是否正确。',
        questionPinyin: 'Kàn tú, pànduàn jùzi shìfǒu zhèngquè.',
        questionEn: 'Look at the picture and judge if the sentence matches.',
        options: TF_OPTIONS,
        correctIndex: isTrue ? 0 : 1,
        explanation,
      };
    },

    blankRead(
      setNum: number,
      qNum: number,
      sentenceZh: string,
      sentencePinyin: string,
      options: OptTuple[],
      correctIndex: number,
      explanation: string
    ): HskTestQuestion {
      const shuffled = toOptions(options, correctIndex, seedBase + setNum * 100 + qNum);
      return {
        id: `${prefix}-s${setNum}-q${qNum}`,
        number: qNum,
        section: 'reading',
        type: 'read-blank',
        promptZh: sentenceZh,
        promptPinyin: sentencePinyin,
        questionZh: '选择最合适的词语填空。',
        questionPinyin: 'Xuǎnzé zuì héshì de cíyǔ tiánkòng.',
        questionEn: 'Choose the best word to fill in the blank.',
        options: shuffled.options,
        correctIndex: shuffled.correctIndex,
        explanation,
      };
    },

    compRead(
      setNum: number,
      qNum: number,
      passageZh: string,
      passagePinyin: string,
      qZh: string,
      qPinyin: string,
      qEn: string,
      options: OptTuple[],
      correctIndex: number,
      explanation: string
    ): HskTestQuestion {
      const shuffled = toOptions(options, correctIndex, seedBase + setNum * 100 + qNum);
      return {
        id: `${prefix}-s${setNum}-q${qNum}`,
        number: qNum,
        section: 'reading',
        type: 'read-comprehension',
        promptZh: passageZh,
        promptPinyin: passagePinyin,
        questionZh: qZh,
        questionPinyin: qPinyin,
        questionEn: qEn,
        options: shuffled.options,
        correctIndex: shuffled.correctIndex,
        explanation,
      };
    },
  };
}

// Backward-compatible HSK 1 default exports
const hsk1Builders = createTestBuilders(1);
export const tfListen = hsk1Builders.tfListen;
export const dlgListen = hsk1Builders.dlgListen;
export const respListen = hsk1Builders.respListen;
export const tfRead = hsk1Builders.tfRead;
export const blankRead = hsk1Builders.blankRead;
export const compRead = hsk1Builders.compRead;
