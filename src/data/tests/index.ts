import { HskTestSet } from '../../types';
import { HSK1_SETS_1_TO_5 } from './hsk1Sets1to5';
import { HSK1_SETS_6_TO_10 } from './hsk1Sets6to10';
import { HSK2_SETS_1_TO_5 } from './hsk2Sets1to5';
import { HSK2_SETS_6_TO_10 } from './hsk2Sets6to10';
import { HSK3_SETS_1_TO_5 } from './hsk3Sets1to5';
import { HSK3_SETS_6_TO_10 } from './hsk3Sets6to10';

export type AvailableTestLevel = 1 | 2 | 3;

export const HSK1_TEST_SETS: HskTestSet[] = [
  ...HSK1_SETS_1_TO_5,
  ...HSK1_SETS_6_TO_10,
];

export const HSK2_TEST_SETS: HskTestSet[] = [
  ...HSK2_SETS_1_TO_5,
  ...HSK2_SETS_6_TO_10,
];

export const HSK3_TEST_SETS: HskTestSet[] = [
  ...HSK3_SETS_1_TO_5,
  ...HSK3_SETS_6_TO_10,
];

export const TEST_SETS_BY_LEVEL: Record<AvailableTestLevel, HskTestSet[]> = {
  1: HSK1_TEST_SETS,
  2: HSK2_TEST_SETS,
  3: HSK3_TEST_SETS,
};

export const ALL_TEST_SETS: HskTestSet[] = [
  ...HSK1_TEST_SETS,
  ...HSK2_TEST_SETS,
  ...HSK3_TEST_SETS,
];
