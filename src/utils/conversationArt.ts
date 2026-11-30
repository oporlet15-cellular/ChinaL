import { Conversation } from '../types';
import { KawaiiSceneKey } from '../components/KawaiiScenes';

export interface ConversationVisualSpec {
  kind: 'photo' | 'kawaii';
  src?: string;
  kawaiiKey?: KawaiiSceneKey;
  objectLabelZh: string;
  objectLabelEn: string;
  bgFrom: string;
  bgTo: string;
  border: string;
  accent: string;
}

const PHOTO_SRC: Record<string, string> = {
  'cat-1': './images/scenes/cat-1.jpg',
  'cat-2': './images/scenes/cat-2.jpg',
  'cat-3': './images/scenes/cat-3.jpg',
  'cat-4': './images/scenes/cat-4.jpg',
  'rain-1': './images/scenes/rain-1.jpg',
  'rain-2': './images/scenes/rain-2.jpg',
  'rain-3': './images/scenes/rain-3.jpg',
  'cafe-1': './images/scenes/cafe-1.jpg',
  'cafe-2': './images/scenes/cafe-2.jpg',
  'cafe-3': './images/scenes/cafe-3.jpg',
  'tale-horse': './images/scenes/tale-horse.jpg',
  'tale-noodles': './images/scenes/tale-noodles.jpg',
  'tale-tea': './images/scenes/tale-tea.jpg',
};

const PALETTES = [
  { bgFrom: '#EEF9F3', bgTo: '#FCF8EE', border: '#CBE7D7', accent: '#3B9E7A' },
  { bgFrom: '#FFF2EB', bgTo: '#FDF8F0', border: '#F6D3C1', accent: '#D9734E' },
  { bgFrom: '#FFFBE6', bgTo: '#FCF5E5', border: '#F2DF9F', accent: '#C89226' },
  { bgFrom: '#EEF7FF', bgTo: '#F9F8F3', border: '#C7E0F4', accent: '#4884BA' },
  { bgFrom: '#FFF0F5', bgTo: '#FCF7F2', border: '#F3CBD9', accent: '#C96588' },
  { bgFrom: '#F5F1FF', bgTo: '#FAF7F0', border: '#DDD2F5', accent: '#7D63B8' },
];

type Rule =
  | { test: RegExp; kind: 'photo'; key: keyof typeof PHOTO_SRC; zh: string; en: string }
  | { test: RegExp; kind: 'kawaii'; key: KawaiiSceneKey; zh: string; en: string };

const CONV_VISUAL_RULES: Rule[] = [
  { test: /奶茶|咖啡/, kind: 'photo', key: 'cafe-1', zh: '冰奶茶 / 咖啡杯', en: 'Iced Milk Tea & Cup' },
  { test: /热水|茶|功夫茶|慢下来/, kind: 'photo', key: 'tale-tea', zh: '茶杯与热茶', en: 'Teacup & Hot Tea' },
  { test: /猫|猫粮/, kind: 'photo', key: 'cat-4', zh: '小猫与猫粮', en: 'Kitten & Pet Care' },
  { test: /雨伞|下雨|天气/, kind: 'photo', key: 'rain-3', zh: '雨伞与天气', en: 'Umbrella & Rain' },
  { test: /新朋友|重逢|再见/, kind: 'photo', key: 'cafe-3', zh: '朋友寒暄', en: 'Friendly Greeting' },
  { test: /水果|苹果/, kind: 'kawaii', key: 'fruit', zh: '新鲜水果', en: 'Fresh Apples' },
  { test: /包子|早饭|面包|蛋糕/, kind: 'kawaii', key: 'food', zh: '包子与面包', en: 'Buns & Pastries' },
  { test: /午饭|点菜|外卖|夜宵|饺子|炒蛋|轻食/, kind: 'photo', key: 'tale-noodles', zh: '餐具与美食', en: 'Hot Meal & Bowl' },
  { test: /地铁|高铁|车票/, kind: 'kawaii', key: 'subway', zh: '地铁 / 高铁票', en: 'Metro & Train Ticket' },
  { test: /飞机|机场|值机|出国/, kind: 'kawaii', key: 'plane', zh: '机票与行李', en: 'Flight & Boarding Pass' },
  { test: /打车|单车|驾校|练车/, kind: 'kawaii', key: 'vehicle', zh: '出租车 / 单车', en: 'Taxi, Bike & Driving' },
  { test: /博物馆|导览|艺术展/, kind: 'kawaii', key: 'museum', zh: '导览器与展馆', en: 'Museum & Audio Guide' },
  { test: /医院|感冒|牙医/, kind: 'kawaii', key: 'doctor', zh: '听诊器与问诊', en: 'Clinic & Checkup' },
  { test: /药店|感冒药/, kind: 'kawaii', key: 'hospital', zh: '感冒药盒', en: 'Pharmacy & Medicine' },
  { test: /手机|微信|充电宝|Wi-Fi|拍照|相机/, kind: 'kawaii', key: 'phone', zh: '手机 / 充电工具', en: 'Phone, QR & Gear' },
  { test: /电脑|面试|会议|工具|加班/, kind: 'kawaii', key: 'laptop', zh: '笔记本与办公工具', en: 'Laptop & Work Tools' },
  { test: /笔|明信片|学习/, kind: 'kawaii', key: 'write', zh: '文具与笔记', en: 'Pen, Card & Notes' },
  { test: /词典|借书|读书会/, kind: 'kawaii', key: 'book', zh: '词典与书籍', en: 'Dictionary & Books' },
  { test: /银行|零钱|记账|理财|退货/, kind: 'kawaii', key: 'money', zh: '零钱与账单', en: 'Cash, Card & Budget' },
  { test: /几点|时间/, kind: 'kawaii', key: 'clock', zh: '时钟与时间', en: 'Clock & Schedule' },
  { test: /生日|中秋|周末/, kind: 'kawaii', key: 'calendar', zh: '日历与节日', en: 'Calendar & Holiday' },
  { test: /洗手间|哪儿/, kind: 'kawaii', key: 'direction', zh: '路标与方向', en: 'Signpost & Directions' },
  { test: /旅行|旅游/, kind: 'kawaii', key: 'map', zh: '地图与车票', en: 'Travel Map & Plan' },
  { test: /爬山|健身|游泳|护眼|拉伸/, kind: 'kawaii', key: 'sport', zh: '运动鞋与健身', en: 'Sneakers & Fitness' },
  { test: /音乐|播客|电影|爱好/, kind: 'kawaii', key: 'music', zh: '耳机与票券', en: 'Audio, Music & Film' },
  { test: /T恤|衣服|大衣|干洗|理发/, kind: 'kawaii', key: 'clothes', zh: '衣物与护理', en: 'Clothes & Care' },
  { test: /租房|酒店|空调|邻居|钥匙|垃圾分类/, kind: 'kawaii', key: 'house', zh: '居家与钥匙', en: 'Home, Key & Living' },
  { test: /超市|快递/, kind: 'photo', key: 'rain-2', zh: '购物袋与包裹', en: 'Bag & Parcel' },
  { test: /花店|公园|公益/, kind: 'kawaii', key: 'nature', zh: '鲜花与环保工具', en: 'Flowers & Nature' },
  { test: /安慰/, kind: 'kawaii', key: 'emotion', zh: '暖心鼓励', en: 'Warm Support' },
  { test: /家人/, kind: 'kawaii', key: 'dad', zh: '家庭相册', en: 'Family & Home' },
];

function hashId(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

export function getConversationVisual(conv: Conversation): ConversationVisualSpec {
  const palette = PALETTES[hashId(conv.id) % PALETTES.length];
  const text = `${conv.titleZh} ${conv.setting}`;

  for (const rule of CONV_VISUAL_RULES) {
    if (rule.test.test(text)) {
      if (rule.kind === 'photo') {
        return {
          kind: 'photo',
          src: PHOTO_SRC[rule.key],
          objectLabelZh: rule.zh,
          objectLabelEn: rule.en,
          ...palette,
        };
      }
      return {
        kind: 'kawaii',
        kawaiiKey: rule.key,
        objectLabelZh: rule.zh,
        objectLabelEn: rule.en,
        ...palette,
      };
    }
  }

  return {
    kind: 'kawaii',
    kawaiiKey: 'speech',
    objectLabelZh: '日常对话',
    objectLabelEn: 'Everyday Chat',
    ...palette,
  };
}
