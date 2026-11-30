import { Conversation } from '../types';
import { HSK1_CONVERSATIONS } from './conversations/hsk1';
import { HSK1_CONVERSATIONS_EXTRA } from './conversations/hsk1Extra';
import { HSK2_CONVERSATIONS } from './conversations/hsk2';
import { HSK2_CONVERSATIONS_EXTRA } from './conversations/hsk2Extra';
import { HSK3_CONVERSATIONS } from './conversations/hsk3';
import { HSK3_CONVERSATIONS_EXTRA } from './conversations/hsk3Extra';
import { HSK4_CONVERSATIONS } from './conversations/hsk4';
import { HSK4_TO_6_CONVERSATIONS } from './conversations/hsk4to6';

export const CONVERSATIONS: Conversation[] = [
  ...HSK1_CONVERSATIONS,
  ...HSK1_CONVERSATIONS_EXTRA,
  ...HSK2_CONVERSATIONS,
  ...HSK2_CONVERSATIONS_EXTRA,
  ...HSK3_CONVERSATIONS,
  ...HSK3_CONVERSATIONS_EXTRA,
  ...HSK4_CONVERSATIONS,
  ...HSK4_TO_6_CONVERSATIONS,
];
