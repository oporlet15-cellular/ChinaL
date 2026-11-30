import { VocabItem } from '../types';
import { KawaiiSceneKey } from '../components/KawaiiScenes';

export interface ArtPalette {
  id: string;
  bgFrom: string;
  bgTo: string;
  border: string;
  accent: string;
  tint: string;
}

export type StickerMotif =
  | 'star'
  | 'blossom'
  | 'heart'
  | 'leaf'
  | 'cloud'
  | 'moon'
  | 'sparkle'
  | 'ribbon'
  | 'music'
  | 'clover';

export type BackdropPattern = 'dots' | 'stars' | 'waves' | 'hills' | 'beams' | 'petals';

export interface FlashcardArtSpec {
  kind: 'photo' | 'kawaii';
  src?: string;
  kawaiiKey?: KawaiiSceneKey;
  alt: string;
  baseKey: string;
  palette: ArtPalette;
  flipX: boolean;
  scale: number;
  rotateDeg: number;
  offsetX: number;
  offsetY: number;
  sticker: StickerMotif;
  stickerCorner: 'tl' | 'tr' | 'bl' | 'br';
  pattern: BackdropPattern;
  hueRotate: number;
  signature: string;
}

const PHOTO_ASSETS: Record<string, { src: string; alt: string }> = {
  'cat-1': { src: './images/scenes/cat-1.jpg', alt: 'Chibi kitten daydreaming of fish' },
  'cat-2': { src: './images/scenes/cat-2.jpg', alt: 'Chibi kitten peeking under a table looking for something' },
  'cat-3': { src: './images/scenes/cat-3.jpg', alt: 'Chibi girl serving a warm bowl of food' },
  'cat-4': { src: './images/scenes/cat-4.jpg', alt: 'Happy chibi kitten smiling with hearts' },
  'rain-1': { src: './images/scenes/rain-1.jpg', alt: 'Chibi girl catching gentle pastel raindrops' },
  'rain-2': { src: './images/scenes/rain-2.jpg', alt: 'Chibi girl checking her pastel backpack' },
  'rain-3': { src: './images/scenes/rain-3.jpg', alt: 'Two chibi friends sharing a yellow umbrella' },
  'cafe-1': { src: './images/scenes/cafe-1.jpg', alt: 'Chibi boy sipping iced caramel coffee' },
  'cafe-2': { src: './images/scenes/cafe-2.jpg', alt: 'Chibi girl holding a coffee cup with a puzzled look' },
  'cafe-3': { src: './images/scenes/cafe-3.jpg', alt: 'Two chibi friends laughing and greeting' },
  'tale-horse': { src: './images/scenes/tale-horse.jpg', alt: 'Chibi grandfather standing beside a brown horse' },
  'tale-noodles': { src: './images/scenes/tale-noodles.jpg', alt: 'Chibi girl holding a steaming bowl of noodles' },
  'tale-tea': { src: './images/scenes/tale-tea.jpg', alt: 'Chibi girl holding a warm pastel teacup' },
};

const PALETTES: ArtPalette[] = [
  { id: 'mint-cream', bgFrom: '#EEF9F3', bgTo: '#FCF8EE', border: '#CBE7D7', accent: '#3B9E7A', tint: 'rgba(167,243,208,0.13)' },
  { id: 'peach-milk', bgFrom: '#FFF2EB', bgTo: '#FDF8F0', border: '#F6D3C1', accent: '#D9734E', tint: 'rgba(254,215,170,0.15)' },
  { id: 'butter-sun', bgFrom: '#FFFBE6', bgTo: '#FCF5E5', border: '#F2DF9F', accent: '#C89226', tint: 'rgba(253,230,138,0.15)' },
  { id: 'sky-mist', bgFrom: '#EEF7FF', bgTo: '#F9F8F3', border: '#C7E0F4', accent: '#4884BA', tint: 'rgba(186,230,253,0.15)' },
  { id: 'blossom-pink', bgFrom: '#FFF0F5', bgTo: '#FCF7F2', border: '#F3CBD9', accent: '#C96588', tint: 'rgba(251,207,232,0.14)' },
  { id: 'lavender-oat', bgFrom: '#F5F1FF', bgTo: '#FAF7F0', border: '#DDD2F5', accent: '#7D63B8', tint: 'rgba(221,214,254,0.15)' },
  { id: 'sage-paper', bgFrom: '#F1F6EE', bgTo: '#FBF8EF', border: '#D1DFC9', accent: '#5D8C5A', tint: 'rgba(187,247,208,0.13)' },
  { id: 'apricot-tea', bgFrom: '#FFF4E8', bgTo: '#F9F2E7', border: '#F1D4B4', accent: '#C27438', tint: 'rgba(253,186,116,0.13)' },
  { id: 'aqua-cloud', bgFrom: '#ECFAF9', bgTo: '#FAF8F2', border: '#C2E8E5', accent: '#358F8B', tint: 'rgba(153,246,228,0.13)' },
  { id: 'rose-linen', bgFrom: '#FDF1EF', bgTo: '#FAF6F0', border: '#EED0CA', accent: '#BA5A4C', tint: 'rgba(254,202,202,0.13)' },
  { id: 'honey-dew', bgFrom: '#F8FAE9', bgTo: '#FCF7ED', border: '#DCE3B7', accent: '#7A9136', tint: 'rgba(217,249,157,0.13)' },
  { id: 'periwinkle', bgFrom: '#F0F4FF', bgTo: '#FAF7F2', border: '#CCD8F6', accent: '#5A73B8', tint: 'rgba(199,210,254,0.14)' },
];

const STICKERS: StickerMotif[] = [
  'star',
  'blossom',
  'heart',
  'leaf',
  'cloud',
  'moon',
  'sparkle',
  'ribbon',
  'music',
  'clover',
];

const CORNERS: Array<'tl' | 'tr' | 'bl' | 'br'> = ['tl', 'tr', 'bl', 'br'];
const PATTERNS: BackdropPattern[] = ['dots', 'stars', 'waves', 'hills', 'beams', 'petals'];
const SCALES = [1.0, 1.03, 1.06, 1.09];
const ROTATIONS = [-2, -1, 0, 1, 2];
const OFFSETS = [-3, -1, 0, 1, 3];
const HUE_SHIFTS = [-8, -4, 0, 4, 8];

type HanziRule =
  | { test: RegExp; kind: 'photo'; key: keyof typeof PHOTO_ASSETS; sticker?: StickerMotif }
  | { test: RegExp; kind: 'kawaii'; key: KawaiiSceneKey; sticker?: StickerMotif };

/**
 * Strictly Hanzi-anchored semantic rules (zero English-gloss false positives!).
 * Specific multi-character compounds come first so e.g. 月亮 -> moon, 马路 -> map,
 * 水果 -> fruit, 网站 -> laptop, 加班 -> laptop, 病人 -> patient, 医院 -> hospital.
 */
const HANZI_RULES: HanziRule[] = [
  // === 1. Exact high-priority compound disambiguations ===
  { test: /^(月亮|半夜|深夜|夜晚|夜里|晚上|晚安|午睡|睡觉|睡|睡着|梦|梦见|星星|明星|疲惫|沉静|安静)$/, kind: 'kawaii', key: 'moon', sticker: 'moon' },
  { test: /^(水果|果实|苹果|西瓜|香蕉|橘子|草莓|葡萄|梨|桃|橙子)$/, kind: 'kawaii', key: 'fruit', sticker: 'blossom' },
  { test: /^(马路|公路|街道|街|路口|路边|桥|地图|地球|全球|问路|旅游|旅行|旅行社|北京|上海|中国|国家|外国|出国|回国|外地|城市|地方|地点|家乡|大陆|地区|农村|乡村|郊区|广场|远|近|一路平安|一路顺风)$/, kind: 'kawaii', key: 'map', sticker: 'clover' },
  { test: /^(马上|分钟|小时|时间|时候|时刻|半天|多久|早|早上|早晨|刻|当时|那时|那时候|那时儿|那会儿|这时|同时|随时|早就|正好|按时|准时|及时|立刻|将来|曾经|目前)$/, kind: 'kawaii', key: 'clock', sticker: 'star' },
  { test: /^(网站|网址|上网|网络|互联网|电脑|计算机|电子邮件|邮件|邮箱|下载|密码|数据|充电器|机器|电视|电视剧|电视台|收音机|加班|上班|下班|打工|工作|公司|办公室|项目|开机|关机|信息|信号)$/, kind: 'kawaii', key: 'laptop', sticker: 'star' },
  { test: /^(机票|飞机|机场|飞|航班)$/, kind: 'kawaii', key: 'plane', sticker: 'cloud' },
  { test: /^(信用卡|钱包|银行|银行卡|钱|元|块|块钱|多少|买|卖|贵|便宜|价钱|价格|费用|交费|经济|商业|市场|收费|现金|消费|支付|打折|发票|高价|购物|红包|奖金|降价|利息|穷|特价|销售|工资)$/, kind: 'kawaii', key: 'money', sticker: 'ribbon' },
  { test: /^(西餐|做饭|吃饭|晚饭|午饭|早饭|晚餐|午餐|早餐|中餐|吃|饿|饱|请客|菜|菜单|饭店|饭馆|外卖|面条|面条儿|方便面|饺子|好吃|美食|套餐)$/, kind: 'photo', key: 'tale-noodles', sticker: 'blossom' },
  { test: /^(包子|面包|蛋糕|鸡蛋|蛋|米饭|米|饭|肉|饼干|快餐|牛奶|白菜|豆腐|零食|巧克力|小吃|糖|盐|盘|盘子)$/, kind: 'kawaii', key: 'food', sticker: 'blossom' },
  { test: /^(大衣|衣服|穿|穿上|戴|鞋|球鞋|裤子|短裤|裙子|外套|上衣|衬衫|衬衣|毛衣|服装|衣架|帽子|手套|围巾)$/, kind: 'kawaii', key: 'clothes', sticker: 'ribbon' },
  { test: /^(春节|新年|过年|国庆|中秋|节日|星期|星期日|星期天|周末|上周|下周|今天|明天|昨天|前天|后天|今年|明年|去年|前年|后年|半年|全年|年初|年底|年代|时代|世纪|周年|日期|日子|日常|生日|月份|放假|休假|年|天)$/, kind: 'kawaii', key: 'calendar', sticker: 'blossom' },
  { test: /^(高兴|开心|快乐|欢乐|爱|爱心|爱情|爱好|喜欢|可爱|安慰|关心|感动|放心|焦虑|紧张|难过|伤心|痛苦|怕|害怕|可怕|心里|心情|感情|感受|乐观|亲切|热爱|结婚|离婚)$/, kind: 'kawaii', key: 'emotion', sticker: 'heart' },
  { test: /^(相信|考虑|想|想法|想起|想到|觉得|认为|知道|明白|懂|懂得|认识|熟悉|也许|理想|意思|有意思|意见|记住|记忆)$/, kind: 'kawaii', key: 'idea', sticker: 'sparkle' },
  { test: /^(大声|小声|说话|讲话|讲|谈|话|对话|讨论|商量|交流|沟通|告诉|回答|答应|介绍|报道|报告|表达|声明|解释|说明|描述|吵|吵架|传说|反对|建议|批评|表扬|道歉|原谅|祝贺|祝福|邀请|拒绝|通知|翻译|演讲|朗读|背诵|采访|据说|秘密|声音|汉语|中文|英语|英文|外语|普通话|语言|叫|叫作|听说)$/, kind: 'kawaii', key: 'speech', sticker: 'blossom' },
  { test: /^(数字|人数|第一|第二|零下|一|二|三|四|五|六|七|八|九|十|两|百|千|万|零|第)$/, kind: 'kawaii', key: 'numbers', sticker: 'star' },

  // === 2. People & Roles (never buildings or maps!) ===
  { test: /^(医生|大夫|护士|看病|西医|中医|医学|内科|手术|治疗|体检|打针)$/, kind: 'kawaii', key: 'doctor', sticker: 'heart' },
  { test: /^(病人|生病|病|感冒|发烧|咳嗽|疼|痛|难受|伤|受伤|恶心)$/, kind: 'kawaii', key: 'patient', sticker: 'heart' },
  { test: /^(医院|出院|住院|药|药店|药片|药水)$/, kind: 'kawaii', key: 'hospital', sticker: 'heart' },
  { test: /^(老师|教师|教授|学生|大学生|中学生|小学生|留学生|研究生|毕业生|女生|男生|考生|同学|班长|校长)$/, kind: 'kawaii', key: 'student', sticker: 'star' },
  { test: /^(爸|爸爸|父亲|哥|哥哥|大哥|弟|弟弟|兄弟|儿子|孙子|男|男人|男孩|男孩儿|男朋友|老公|丈夫|先生|叔叔|老头儿|大人|家长|队长|市长|院长|组长)$/, kind: 'kawaii', key: 'dad', sticker: 'heart' },
  { test: /^(妈|妈妈|母亲|奶奶|外婆|阿姨|大妈|大姐|老太太|老婆|妻子|孙女)$/, kind: 'photo', key: 'cat-3', sticker: 'heart' },
  { test: /^(爷爷|外公|老人|老年)$/, kind: 'photo', key: 'tale-horse', sticker: 'leaf' },
  { test: /^(人|别人|大家|自己|父母|夫妇|夫妻|好友|熟人|宝宝|儿童|孩子|小孩|小孩儿|小朋友|女|女人|女孩|女孩儿|女儿|姐|姐姐|妹|妹妹|小姐|太太|爱人|年轻|青年|青少年|少年|中年|画家|作家|作者|科学家|工程师|记者|交警|警察|农民|演员|导演|服务员|志愿者|主任|导游|律师|士兵|战士|老板|穷人|名字|小时候|我|你|他|她|我们|你们|他们|她们)$/, kind: 'kawaii', key: 'person', sticker: 'blossom' },

  // === 3. Exact Chibi Photo Matches ===
  { test: /^(猫|小猫)$/, kind: 'photo', key: 'cat-4', sticker: 'heart' },
  { test: /^(鱼|小鱼)$/, kind: 'photo', key: 'cat-1', sticker: 'sparkle' },
  { test: /^(马|骑马|小马)$/, kind: 'photo', key: 'tale-horse', sticker: 'leaf' },
  { test: /^(雨伞|伞|打伞)$/, kind: 'photo', key: 'rain-3', sticker: 'cloud' },
  { test: /^(下雨|雨|小雨|大雨|多云|阴|阴天)$/, kind: 'photo', key: 'rain-1', sticker: 'cloud' },
  { test: /^(一起|朋友|老朋友|女朋友|网友|交朋友|友好|帮|帮忙|帮助)$/, kind: 'photo', key: 'rain-3', sticker: 'heart' },
  { test: /^(找|找到|找出|寻找|桌子|下边|下面)$/, kind: 'photo', key: 'cat-2', sticker: 'star' },
  { test: /^(忘|忘记|书包|背包|行李|准备)$/, kind: 'photo', key: 'rain-2', sticker: 'star' },
  { test: /^(咖啡|奶茶|冰奶茶|甜|冰)$/, kind: 'photo', key: 'cafe-1', sticker: 'sparkle' },
  { test: /^(误会|苦|不好意思|对不起)$/, kind: 'photo', key: 'cafe-2', sticker: 'sparkle' },
  { test: /^(你好|您好|谢谢|感谢|不客气|欢迎|拿错|笑|笑话|笑话儿|开玩笑|聊天|聊|喂)$/, kind: 'photo', key: 'cafe-3', sticker: 'blossom' },
  { test: /^(茶|茶叶|绿茶|红茶|喝|喝茶|喝水|杯|杯子|干杯|水|热水|温水|凉水|矿泉水|汽水|果汁|酒|红酒|啤酒|碗|舒服|体会|沉淀)$/, kind: 'photo', key: 'tale-tea', sticker: 'leaf' },

  // === 4. Concrete Kawaii 2D Pastel Storybook Concepts ===
  { test: /^(白|白色|黑|黑色|红|红色|黄|黄色|蓝|蓝色|绿|绿色|灰|紫|粉|金|银|颜色|五颜六色)$/, kind: 'kawaii', key: 'color', sticker: 'blossom' },
  { test: /^(地铁|地铁站|换乘|火车|高铁|列车|车站|站|车票|票价|门票|票|上车|下车)$/, kind: 'kawaii', key: 'subway', sticker: 'star' },
  { test: /^(车|汽车|车辆|车上|打车|开车|堵车|倒车|出租车|公共汽车|公交车|巴士|大巴|电动车|自行车|骑车|骑|停车|停车场|高速|高速公路|划船|交通)$/, kind: 'kawaii', key: 'vehicle', sticker: 'star' },
  { test: /^(博物馆|历史|文化|传承)$/, kind: 'kawaii', key: 'museum', sticker: 'sparkle' },
  { test: /^(学校|大学|中学|初中|小学|高中|中小学|幼儿园|本科|教室|课堂|教学楼|上课|下课|上学|放学|开学|毕业|留学|学习|学|功课|课程|培训班|预习|考试|试题|试卷|及格|讲座|学费|学分|学时|教学|班|班级|年级|分数|听讲)$/, kind: 'kawaii', key: 'school', sticker: 'star' },
  { test: /^(太阳|阳光|晴|晴天|天气|天气预报|采光|温暖|暖和|热|晒|白天|春天|夏天|夏季|暑假|灯|亮|日)$/, kind: 'kawaii', key: 'sun', sticker: 'sparkle' },
  { test: /^(音乐|音乐会|演唱会|演唱|演出|歌|歌声|歌迷|歌手|唱|唱歌|乐队|京剧|话剧|舞台|听众|节奏|电影|电影院|影片|动画片|听|听到|听见|好听|难听)$/, kind: 'kawaii', key: 'music', sticker: 'music' },
  { test: /^(家|家里|家人|家庭|全家|故乡|回家|在家|搬家|房子|房屋|屋子|房间|住房|房东|房租|租|租房|家具|沙发|被子|镜子|卫生间|窗户|窗台|窗子|阳台|邻居|楼|楼上|楼下|门|大门|门口|出门|旅馆|酒店|住)$/, kind: 'kawaii', key: 'house', sticker: 'heart' },
  { test: /^(出口|入口|左|左边|右|右边|前|前边|面前|后|后边|背后|当中|底下|旁边|附近|对面|周围|四周|东|东边|东部|东方|西|西边|西部|西方|南|南边|南部|南方|北|北边|北部|北方|东北|东南|西北|西南|方向|位置|距离|往|回来|回去|出发|到达|经过|路过|拐弯|转弯|迷路)$/, kind: 'kawaii', key: 'direction', sticker: 'leaf' },
  { test: /^(手机|电话|打电话|短信)$/, kind: 'kawaii', key: 'phone', sticker: 'sparkle' },
  { test: /^(书|书架|本子|书店|图书馆|读|读书|读者|读音|文学|文字|小说|故事|作品|报纸|日报|晚报|词|词语|生词|词典|字典|字|汉字|名片|合同|表格)$/, kind: 'kawaii', key: 'book', sticker: 'sparkle' },
  { test: /^(写|写作|听写|作文|作业|笔|笔记本|笔记|纸|画|画儿|图画|美术|绘画|书法|信|记|日记)$/, kind: 'kawaii', key: 'write', sticker: 'star' },
  { test: /^(爬山|登山|跑|跑步|走|走路|步行|散步|走过|走进|走开|运动|运动会|比赛|决赛|锻炼|健身|活动|球|打球|篮球|排球|网球|足球|球场|球队|体育馆|游泳|游|跳|跳高|跳远|跳舞|武术)$/, kind: 'kawaii', key: 'sport', sticker: 'star' },
  { test: /^(花|鲜花|开花|花园|树|树叶|松树|草|草地|山|河|江|海|大海|海边|陆地|公园|自然|大自然|环境|气候|天空|风|叶|冰雪|冬季|秋季|寒假|寒冷|幸运|冷|凉|凉快)$/, kind: 'kawaii', key: 'nature', sticker: 'clover' },
  { test: /^(平衡|比|比较|半|一半|大|小|大小|多|少|多少|长|短|高|矮|重|轻|水平)$/, kind: 'kawaii', key: 'scale', sticker: 'star' },
  { test: /^(请问|什么|什么样|干什么|干吗|为什么|怎么|怎么样|怎样|怎么办|哪|哪儿|哪里|哪些|谁|问题|吗|好像|几)$/, kind: 'kawaii', key: 'question', sticker: 'sparkle' },
];

// Honest fallback for abstract/grammar words — never assign an unrelated concrete object!
function fallbackKawaii(): KawaiiSceneKey {
  return 'seal';
}

function hashString(input: string, seed = 2166136261): number {
  let h = seed >>> 0;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/**
 * Generates a meaning-faithful AND visually unique illustration spec for every flashcard.
 */
export function getFlashcardArt(vocab: VocabItem): FlashcardArtSpec {
  const keySeed = `${vocab.id}::${vocab.hanzi}::${vocab.pinyin}::${vocab.meaning}`;
  const h1 = hashString(keySeed, 2166136261);
  const h2 = hashString(keySeed, 2654435761);
  const h3 = hashString(keySeed, 1597334677);

  let kind: 'photo' | 'kawaii' = 'kawaii';
  let baseKey = '';
  let src: string | undefined;
  let kawaiiKey: KawaiiSceneKey | undefined;
  let alt = `Illustration for ${vocab.hanzi} (${vocab.meaning})`;
  let preferredSticker: StickerMotif | undefined;

  const hanzi = vocab.hanzi.trim();
  for (const rule of HANZI_RULES) {
    if (rule.test.test(hanzi)) {
      kind = rule.kind;
      preferredSticker = rule.sticker;
      if (rule.kind === 'photo') {
        const asset = PHOTO_ASSETS[rule.key];
        baseKey = `photo:${rule.key}`;
        src = asset.src;
        alt = `${asset.alt} — ${vocab.hanzi}`;
      } else {
        baseKey = `kawaii:${rule.key}`;
        kawaiiKey = rule.key;
      }
      break;
    }
  }

  if (!baseKey) {
    const fb = fallbackKawaii();
    kind = 'kawaii';
    kawaiiKey = fb;
    baseKey = `kawaii:${fb}`;
  }

  const palette = PALETTES[h2 % PALETTES.length];
  // Never mirror text-bearing kawaii scenes
  const allowFlip =
    kind === 'photo' ||
    (kawaiiKey !== 'numbers' &&
      kawaiiKey !== 'question' &&
      kawaiiKey !== 'money' &&
      kawaiiKey !== 'clock' &&
      kawaiiKey !== 'calendar');
  const flipX = allowFlip && ((h1 >>> 4) & 1) === 1;
  const scale = SCALES[(h2 >>> 5) % SCALES.length];
  const rotateDeg = ROTATIONS[(h3 >>> 2) % ROTATIONS.length];
  const offsetX = OFFSETS[(h1 >>> 8) % OFFSETS.length];
  const offsetY = OFFSETS[(h2 >>> 9) % OFFSETS.length];
  const sticker =
    preferredSticker && (h3 & 3) !== 0
      ? preferredSticker
      : STICKERS[(h3 >>> 6) % STICKERS.length];
  const stickerCorner = CORNERS[(h1 >>> 12) % CORNERS.length];
  const pattern = PATTERNS[(h2 >>> 13) % PATTERNS.length];
  const hueRotate = HUE_SHIFTS[(h3 >>> 10) % HUE_SHIFTS.length];

  const signature = [
    baseKey,
    palette.id,
    flipX ? 'L' : 'R',
    scale,
    rotateDeg,
    offsetX,
    offsetY,
    sticker,
    stickerCorner,
    pattern,
    hueRotate,
  ].join('|');

  return {
    kind,
    src,
    kawaiiKey,
    alt,
    baseKey,
    palette,
    flipX,
    scale,
    rotateDeg,
    offsetX,
    offsetY,
    sticker,
    stickerCorner,
    pattern,
    hueRotate,
    signature,
  };
}
