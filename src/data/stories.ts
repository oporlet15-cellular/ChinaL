import { Story } from '../types';
import { HSK1_STORIES } from './stories/hsk1';
import { HSK1_STORIES_EXTRA } from './stories/hsk1Extra';
import { HSK2_STORIES } from './stories/hsk2';
import { HSK2_STORIES_EXTRA } from './stories/hsk2Extra';
import { HSK3_STORIES } from './stories/hsk3';
import { HSK3_STORIES_EXTRA } from './stories/hsk3Extra';
import { HSK4_STORIES } from './stories/hsk4';
import { HSK4_STORIES_EXTRA } from './stories/hsk4Extra';
import { HSK4_TO_6_STORIES } from './stories/hsk4to6';

export const STORIES: Story[] = [
  ...HSK1_STORIES,
  ...HSK1_STORIES_EXTRA,
  ...HSK2_STORIES,
  ...HSK2_STORIES_EXTRA,
  ...HSK3_STORIES,
  ...HSK3_STORIES_EXTRA,
  ...HSK4_STORIES,
  ...HSK4_STORIES_EXTRA,
  ...HSK4_TO_6_STORIES,
];
