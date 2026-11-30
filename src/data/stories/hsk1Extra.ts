import { Story } from '../../types';

export const HSK1_STORIES_EXTRA: Story[] = [
  {
    id: 'cartoon-hsk1-water',
    kind: 'cartoon',
    titleZh: '请喝水',
    titlePinyin: 'Qǐng Hē Shuǐ',
    titleEn: 'Please Have Some Water',
    hskLevel: 1,
    readTime: '1 min · 4 panels',
    tagline: 'Welcoming a classmate over to study at home.',
    coverScene: 'tale-tea',
    panels: [
      {
        id: 'p1c-1',
        sceneKey: 'cafe-2',
        captionEn: 'Knocking on the door',
        speaker: '小美',
        tokens: [
          { text: '你好', vocabId: 'v1-nihao' },
          { text: '！欢迎来我家！' },
        ],
        pinyin: 'Nǐ hǎo! Huānyíng lái wǒ jiā!',
        en: 'Hello! Welcome to my home!',
      },
      {
        id: 'p1c-2',
        sceneKey: 'tale-tea',
        captionEn: 'Offering a drink',
        speaker: '小美',
        tokens: [
          { text: '请坐！你' },
          { text: '想', vocabId: 'v1-xiang' },
          { text: '喝', vocabId: 'v1-he' },
          { text: '茶还是水？' },
        ],
        pinyin: 'Qǐng zuò! Nǐ xiǎng hē chá háishi shuǐ?',
        en: 'Please sit! Would you like tea or water?',
      },
      {
        id: 'p1c-3',
        sceneKey: 'cafe-3',
        captionEn: 'Handing over a warm cup',
        speaker: '同学',
        tokens: [
          { text: '一' },
          { text: '杯', vocabId: 'v1-bei' },
          { text: '温水就好，' },
          { text: '谢谢', vocabId: 'v1-xiexie' },
          { text: '！' },
        ],
        pinyin: 'Yì bēi wēnshuǐ jiù hǎo, xièxie!',
        en: 'A glass of warm water is great, thank you!',
      },
      {
        id: 'p1c-4',
        sceneKey: 'cafe-4',
        captionEn: 'Studying together happily',
        speaker: '小美',
        tokens: [
          { text: '我们' },
          { text: '一起', vocabId: 'v2-yiqi' },
          { text: '写作业吧！' },
        ],
        pinyin: 'Wǒmen yìqǐ xiě zuòyè ba!',
        en: 'Let’s do our homework together!',
      },
    ],
    quiz: [
      {
        question: 'What did the classmate ask to drink?',
        options: ['Iced coffee', 'Warm water (温水)', 'Juice'],
        correctIndex: 1,
        explanation: '一杯温水就好 (A glass of warm water is great).',
      },
    ],
  },
  {
    id: 'passage-hsk1-schoolbag',
    kind: 'tale',
    titleZh: '我的新书包',
    titlePinyin: 'Wǒ de Xīn Shūbāo',
    titleEn: 'My New Backpack',
    hskLevel: 1,
    readTime: '1 min · Short Passage',
    tagline: 'Packing books, pencils, and a water bottle for school.',
    coverScene: 'rain-2',
    paragraphs: [
      {
        id: 's1-sb1',
        tokens: [
          { text: '妈妈给我买了一个蓝色的新书包。书包很轻，也很大，可以放很多中文书和笔记本。' },
        ],
        pinyin: 'Māma gěi wǒ mǎi le yí ge lánsè de xīn shūbāo. Shūbāo hěn qīng, yě hěn dà, kěyǐ fàng hěn duō Zhōngwénshū hé bǐjìběn.',
        en: 'Mom bought me a new blue backpack. It’s light and spacious, fitting lots of Chinese books and notebooks.',
      },
      {
        id: 's1-sb2',
        tokens: [
          { text: '每天早上背上它去上学，我都觉得特别' },
          { text: '开心', vocabId: 'v1-kaixin' },
          { text: '！' },
        ],
        pinyin: 'Měitiān zǎoshang bēishàng tā qù shàngxué, wǒ dōu juéde tèbié kāixīn!',
        en: 'Carrying it to school every morning makes me feel super happy!',
      },
    ],
    quiz: [
      {
        question: 'What color is the new backpack?',
        options: ['Red', 'Blue (蓝色)', 'Yellow'],
        correctIndex: 1,
        explanation: '买了一个蓝色的新书包 (Bought a new blue backpack).',
      },
    ],
  },
  {
    id: 'passage-hsk1-apple',
    kind: 'tale',
    titleZh: '红红的大苹果',
    titlePinyin: 'Hónghóng de Dà Píngguǒ',
    titleEn: 'Big Red Apples',
    hskLevel: 1,
    readTime: '1 min · Short Passage',
    tagline: 'Washing sweet red apples to share after school.',
    coverScene: 'cat-1',
    paragraphs: [
      {
        id: 's1-ap1',
        tokens: [
          { text: '桌子上放着五个大苹果，又红又圆。爸爸说这是今天早上刚买的。' },
        ],
        pinyin: 'Zhuōzi shang fàngzhe wǔ ge dà píngguǒ, yòu hóng yòu yuán. Bàba shuō zhè shì jīntiān zǎoshang gāng mǎi de.',
        en: 'Five big red round apples sit on the table. Dad said he just bought them this morning.',
      },
      {
        id: 's1-ap2',
        tokens: [
          { text: '我洗了两个，一个给妹妹，一个自己' },
          { text: '吃', vocabId: 'v1-chi' },
          { text: '，真甜！' },
        ],
        pinyin: 'Wǒ xǐ le liǎng ge, yí ge gěi mèimei, yí ge zìjǐ chī, zhēn tián!',
        en: 'I washed two—one for my little sister and one for myself. So sweet!',
      },
    ],
    quiz: [
      {
        question: 'How many apples were on the table?',
        options: ['Three', 'Five (五个)', 'Ten'],
        correctIndex: 1,
        explanation: '桌子上放着五个大苹果 (Five big apples on the table).',
      },
    ],
  },
  {
    id: 'passage-hsk1-noodles',
    kind: 'tale',
    titleZh: '一碗鸡蛋面',
    titlePinyin: 'Yì Wǎn Jīdànmiàn',
    titleEn: 'A Bowl of Egg Noodles',
    hskLevel: 1,
    readTime: '1 min · Short Passage',
    tagline: 'A quick, comforting lunch cooked by Dad.',
    coverScene: 'tale-noodles',
    paragraphs: [
      {
        id: 's1-no1',
        tokens: [
          { text: '中午妈妈不在家，爸爸下厨做了一碗热腾腾的鸡蛋面，还加了青菜。' },
        ],
        pinyin: 'Zhōngwǔ māma bú zài jiā, bàba xiàchú zuò le yì wǎn rèténgténg de jīdànmiàn, hái jiā le qīngcài.',
        en: 'Mom wasn’t home at noon, so Dad cooked a steaming bowl of egg noodles with greens.',
      },
      {
        id: 's1-no2',
        tokens: [
          { text: '我全部' },
          { text: '吃', vocabId: 'v1-chi' },
          { text: '完了，连汤都' },
          { text: '喝', vocabId: 'v1-he' },
          { text: '干净了！' },
        ],
        pinyin: 'Wǒ quánbù chīwán le, lián tāng dōu hē gānjìng le!',
        en: 'I finished every bit—even drank all the soup!',
      },
    ],
    quiz: [
      {
        question: 'Who cooked the egg noodles?',
        options: ['Dad (爸爸)', 'Mom', 'Grandma'],
        correctIndex: 0,
        explanation: '爸爸下厨做了一碗热腾腾的鸡蛋面.',
      },
    ],
  },
  {
    id: 'passage-hsk1-phone',
    kind: 'tale',
    titleZh: '给外婆打电话',
    titlePinyin: 'Gěi Wàipó Dǎ Diànhuà',
    titleEn: 'Calling Grandma on the Phone',
    hskLevel: 1,
    readTime: '1 min · Short Passage',
    tagline: 'A weekly Sunday phone call filled with laughter.',
    coverScene: 'cat-3',
    paragraphs: [
      {
        id: 's1-ph1',
        tokens: [
          { text: '每周日晚上八点，我都会给外婆打电话。外婆总是问我最近学习忙不忙、' },
          { text: '吃', vocabId: 'v1-chi' },
          { text: '得好不好。' },
        ],
        pinyin: 'Měi zhōurì wǎnshang bā diǎn, wǒ dōu huì gěi wàipó dǎ diànhuà. Wàipó zǒngshì wèn wǒ zuìjìn xuéxí máng bu máng, chī de hǎo bu hǎo.',
        en: 'Every Sunday at 8 PM, I call Grandma. She always asks if school is busy and if I’m eating well.',
      },
      {
        id: 's1-ph2',
        tokens: [
          { text: '听到外婆的声音，我心里非常' },
          { text: '开心', vocabId: 'v1-kaixin' },
          { text: '。' },
        ],
        pinyin: 'Tīngdào wàipó de shēngyīn, wǒ xīnlǐ fēicháng kāixīn.',
        en: 'Hearing Grandma’s voice makes my heart so happy.',
      },
    ],
    quiz: [
      {
        question: 'When does the narrator call Grandma?',
        options: ['Monday morning', 'Sunday at 8 PM (周日晚上八点)', 'Friday noon'],
        correctIndex: 1,
        explanation: '每周日晚上八点，我都会给外婆打电话.',
      },
    ],
  },
  {
    id: 'passage-hsk1-rain',
    kind: 'tale',
    titleZh: '窗外的小雨',
    titlePinyin: 'Chuāngwài de Xiǎoyǔ',
    titleEn: 'Gentle Rain Outside the Window',
    hskLevel: 1,
    readTime: '1 min · Short Passage',
    tagline: 'Listening to soft raindrops while reading indoors.',
    coverScene: 'rain-1',
    paragraphs: [
      {
        id: 's1-ra1',
        tokens: [
          { text: '今天外面下着小雨，我待在家里看故事书。小' },
          { text: '猫', vocabId: 'v1-mao' },
          { text: '趴在窗边看雨滴，样子可爱极了。' },
        ],
        pinyin: 'Jīntiān wàimiàn xiàzhe xiǎoyǔ, wǒ dāi zài jiālǐ kàn gùshishū. Xiǎomāo pā zài chuāngbiān kàn yǔdī, yàngzi kě’ài jí le.',
        en: 'Light rain is falling outside today, so I’m staying home reading a storybook. The kitten watches raindrops by the window—so adorable.',
      },
    ],
    quiz: [
      {
        question: 'What is the kitten doing?',
        options: ['Eating fish', 'Watching raindrops by the window', 'Sleeping under the bed'],
        correctIndex: 1,
        explanation: '小猫趴在窗边看雨滴.',
      },
    ],
  },
  {
    id: 'passage-hsk1-zoo',
    kind: 'tale',
    titleZh: '去动物园看熊猫',
    titlePinyin: 'Qù Dòngwùyuán Kàn Xióngmāo',
    titleEn: 'Seeing Pandas at the Zoo',
    hskLevel: 1,
    readTime: '1 min · Short Passage',
    tagline: 'Watching giant pandas munch bamboo on a sunny Saturday.',
    coverScene: 'cat-4',
    paragraphs: [
      {
        id: 's1-zo1',
        tokens: [
          { text: '星期六，爸爸带我去动物园。我们看到了两只大熊猫，它们坐在一起慢慢地' },
          { text: '吃', vocabId: 'v1-chi' },
          { text: '竹子。' },
        ],
        pinyin: 'Xīngqīliù, bàba dài wǒ qù dòngwùyuán. Wǒmen kàndào le liǎng zhī dà xióngmāo, tāmen zuò zài yìqǐ mànmàn de chī zhúzi.',
        en: 'On Saturday, Dad took me to the zoo. We saw two giant pandas sitting together slowly munching bamboo.',
      },
      {
        id: 's1-zo2',
        tokens: [
          { text: '很多小朋友拍手叫好，我也很' },
          { text: '开心', vocabId: 'v1-kaixin' },
          { text: '！' },
        ],
        pinyin: 'Hěn duō xiǎopéngyou pāishǒu jiàohǎo, wǒ yě hěn kāixīn!',
        en: 'Lots of kids clapped and cheered, and I was super happy too!',
      },
    ],
    quiz: [
      {
        question: 'What were the giant pandas eating?',
        options: ['Apples', 'Bamboo (竹子)', 'Fish'],
        correctIndex: 1,
        explanation: '它们坐在一起慢慢地吃竹子.',
      },
    ],
  },
  {
    id: 'passage-hsk1-bookstore',
    kind: 'tale',
    titleZh: '买一本漫画书',
    titlePinyin: 'Mǎi Yì Běn Mànhuàshū',
    titleEn: 'Buying a Comic Book',
    hskLevel: 1,
    readTime: '1 min · Short Passage',
    tagline: 'Picking out a colorful comic book with pocket money.',
    coverScene: 'cafe-1',
    paragraphs: [
      {
        id: 's1-bo1',
        tokens: [
          { text: '下午我去了家旁边的书店，' },
          { text: '找', vocabId: 'v1-zhao' },
          { text: '到一本很好看的漫画书。请问这本' },
          { text: '多少', vocabId: 'v1-duoshao' },
          { text: '钱', vocabId: 'v1-qian' },
          { text: '？只要二十块！' },
        ],
        pinyin: 'Xiàwǔ wǒ qù le jiā pángbiān de shūdiàn, zhǎodào yì běn hěn hǎokàn de mànhuàshū. Qǐngwèn zhè běn duōshao qián? Zhǐ yào èrshí kuài!',
        en: 'In the afternoon I visited the bookstore near home and found a fun comic book. How much? Only 20 yuan!',
      },
    ],
    quiz: [
      {
        question: 'How much was the comic book?',
        options: ['10 yuan', '20 yuan (二十块)', '50 yuan'],
        correctIndex: 1,
        explanation: '只要二十块 (Only 20 yuan).',
      },
    ],
  },
  {
    id: 'passage-hsk1-bedtime',
    kind: 'tale',
    titleZh: '晚安，小星星',
    titlePinyin: 'Wǎn’ān, Xiǎo Xīngxing',
    titleEn: 'Goodnight, Little Stars',
    hskLevel: 1,
    readTime: '1 min · Short Passage',
    tagline: 'Winding down with warm milk before bed.',
    coverScene: 'tale-tea',
    paragraphs: [
      {
        id: 's1-bt1',
        tokens: [
          { text: '晚上十点，我关上灯准备睡觉。窗外有亮晶晶的小星星。明天又是新的一天，晚安！' },
        ],
        pinyin: 'Wǎnshang shí diǎn, wǒ guānshàng dēng zhǔnbèi shuìjiào. Chuāngwài yǒu liàngjīngjīng de xiǎo xīngxing. Míngtiān yòu shì xīn de yì tiān, wǎn’ān!',
        en: 'At 10 PM, I turn off the lamp to sleep. Sparkling little stars shine outside the window. Tomorrow is a brand-new day—goodnight!',
      },
    ],
    quiz: [
      {
        question: 'What time does the narrator go to bed?',
        options: ['8 PM', '10 PM (晚上十点)', '12 AM'],
        correctIndex: 1,
        explanation: '晚上十点，我关上灯准备睡觉.',
      },
    ],
  },
];
