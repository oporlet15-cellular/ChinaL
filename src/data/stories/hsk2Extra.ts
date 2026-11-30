import { Story } from '../../types';

export const HSK2_STORIES_EXTRA: Story[] = [
  {
    id: 'cartoon-hsk2-lunch',
    kind: 'cartoon',
    titleZh: '今天吃什么？',
    titlePinyin: 'Jīntiān Chī Shénme?',
    titleEn: 'What Should We Eat Today?',
    hskLevel: 2,
    readTime: '1.5 min · 4 panels',
    tagline: 'Two friends debate lunch options and end up with steaming noodles.',
    coverScene: 'tale-noodles',
    panels: [
      {
        id: 'p2c-1',
        sceneKey: 'cafe-1',
        captionEn: '12:00 PM at the office',
        speaker: '小乐',
        tokens: [
          { text: '中午了！我们今天去' },
          { text: '吃', vocabId: 'v1-chi' },
          { text: '什么？' },
        ],
        pinyin: 'Zhōngwǔ le! Wǒmen jīntiān qù chī shénme?',
        en: 'It’s noon! What should we eat today?',
      },
      {
        id: 'p2c-2',
        sceneKey: 'cafe-2',
        captionEn: 'Thinking about choices',
        speaker: '小晴',
        tokens: [
          { text: '外面有点' },
          { text: '下雨', vocabId: 'v2-xiayu' },
          { text: '，不想走太' },
          { text: '远', vocabId: 'v2-yuan' },
          { text: '。' },
        ],
        pinyin: 'Wàimiàn yǒudiǎn xiàyǔ, bù xiǎng zǒu tài yuǎn.',
        en: 'It’s drizzling outside—I don’t want to walk too far.',
      },
      {
        id: 'p2c-3',
        sceneKey: 'rain-3',
        captionEn: 'Spotting a noodle shop 3 minutes away',
        speaker: '小乐',
        tokens: [
          { text: '楼下新开了一家面馆，走路只要三' },
          { text: '分钟', vocabId: 'v2-fenzhong' },
          { text: '！' },
        ],
        pinyin: 'Lóuxià xīn kāi le yì jiā miànguǎn, zǒulù zhǐ yào sān fēnzhōng!',
        en: 'A new noodle shop opened downstairs—just a 3-minute walk!',
      },
      {
        id: 'p2c-4',
        sceneKey: 'tale-noodles',
        captionEn: 'Enjoying hot noodles together',
        speaker: '小晴',
        tokens: [
          { text: '太香了！下雨天' },
          { text: '一起', vocabId: 'v2-yiqi' },
          { text: '吃热面真' },
          { text: '舒服', vocabId: 'v3-shufu' },
          { text: '！' },
        ],
        pinyin: 'Tài xiāng le! Xiàyǔtiān yìqǐ chī rèmiàn zhēn shūfu!',
        en: 'Smells amazing! Eating hot noodles together on a rainy day feels so cozy!',
      },
    ],
    quiz: [
      {
        question: 'Why did they choose the noodle shop downstairs?',
        options: ['It was free', 'It was drizzling and only 3 minutes away', 'They wanted ice cream'],
        correctIndex: 1,
        explanation: '外面有点下雨，不想走太远…走路只要三分钟!',
      },
    ],
  },
  {
    id: 'passage-hsk2-swimming',
    kind: 'tale',
    titleZh: '学游泳的夏天',
    titlePinyin: 'Xué Yóuyǒng de Xiàtiān',
    titleEn: 'The Summer I Learned to Swim',
    hskLevel: 2,
    readTime: '1.5 min · Short Passage',
    tagline: 'Overcoming fear of water in ten fun lessons.',
    coverScene: 'rain-1',
    paragraphs: [
      {
        id: 's2-sw1',
        tokens: [
          { text: '去年夏天，我报了一个游泳班。第一节课我非常害怕，不敢把头放进水里。' },
        ],
        pinyin: 'Qùnián xiàtiān, wǒ bào le yí ge yóuyǒngbān. Dì yī jié kè wǒ fēicháng hàipà, bù gǎn bǎ tóu fàngjìn shuǐlǐ.',
        en: 'Last summer I signed up for swim class. On day one I was scared to even put my head underwater.',
      },
      {
        id: 's2-sw2',
        tokens: [
          { text: '教练很耐心，教我慢慢换气。练了两周后，我终于能一口气游完二十五米了！' },
        ],
        pinyin: 'Jiàoliàn hěn nàixīn, jiāo wǒ mànmàn huànqì. Liàn le liǎng zhōu hòu, wǒ zhōngyú néng yì kǒuqì yóuwán èrshíwǔ mǐ le!',
        en: 'The coach patiently taught me how to breathe. After two weeks of practice, I could swim 25 meters nonstop!',
      },
    ],
    quiz: [
      {
        question: 'How far could the narrator swim after two weeks?',
        options: ['5 meters', '25 meters (二十五米)', '200 meters'],
        correctIndex: 1,
        explanation: '能一口气游完二十五米了 (Could swim 25 meters in one go).',
      },
    ],
  },
  {
    id: 'passage-hsk2-cinema',
    kind: 'tale',
    titleZh: '周末看动画电影',
    titlePinyin: 'Zhōumò Kàn Dònghuà Diànyǐng',
    titleEn: 'Weekend Animated Movie',
    hskLevel: 2,
    readTime: '1.5 min · Short Passage',
    tagline: 'Laughing and tearing up at a charming Chinese animation.',
    coverScene: 'cafe-3',
    paragraphs: [
      {
        id: 's2-ci1',
        tokens: [
          { text: '周六晚上，我和表妹' },
          { text: '一起', vocabId: 'v2-yiqi' },
          { text: '去电影院看了一部国产动画片。画面像水墨画一样美。' },
        ],
        pinyin: 'Zhōuliù wǎnshang, wǒ hé biǎomèi yìqǐ qù diànyǐngyuàn kàn le yí bù guóchǎn dònghuàpiàn. Huàmiàn xiàng shuǐmòhuà yíyàng měi.',
        en: 'Saturday night, my cousin and I went to the cinema for a Chinese animated film—the visuals looked like ink-wash paintings.',
      },
      {
        id: 's2-ci2',
        tokens: [
          { text: '走出电影院的时候，我们还一直讨论里面的角色，真是愉快的晚上！' },
        ],
        pinyin: 'Zǒuchū diànyǐngyuàn de shíhou, wǒmen hái yìzhí tǎolùn lǐmiàn de juésè, zhēn shì yúkuài de wǎnshang!',
        en: 'Walking out of the theater, we kept talking about the characters—what a fun evening!',
      },
    ],
    quiz: [
      {
        question: 'Who did the narrator go to the cinema with?',
        options: ['Younger cousin (表妹)', 'Teacher', 'Neighbor'],
        correctIndex: 0,
        explanation: '我和表妹一起去电影院.',
      },
    ],
  },
  {
    id: 'passage-hsk2-tea',
    kind: 'tale',
    titleZh: '爷爷的茶壶',
    titlePinyin: 'Yéye de Cháhú',
    titleEn: 'Grandpa’s Teapot',
    hskLevel: 2,
    readTime: '1.5 min · Short Passage',
    tagline: 'Afternoon tea and stories on Grandpa’s sunny balcony.',
    coverScene: 'tale-tea',
    paragraphs: [
      {
        id: 's2-te1',
        tokens: [
          { text: '爷爷有一个用很多年的紫砂壶。每天下午三点，他都会泡一壶清香的绿茶。' },
        ],
        pinyin: 'Yéye yǒu yí ge yòng hěn duō nián de zǐshāhú. Měitiān xiàwǔ sān diǎn, tā dōu huì pào yì hú qīngxiāng de lǜchá.',
        en: 'Grandpa has a clay teapot he has used for many years. Every afternoon at 3 PM, he brews a fragrant pot of green tea.',
      },
      {
        id: 's2-te2',
        tokens: [
          { text: '我坐在一旁听他讲小时候的故事，一整个下午都过得特别快。' },
        ],
        pinyin: 'Wǒ zuò zài yìpáng tīng tā jiǎng xiǎoshíhou de gùshi, yì zhěng ge xiàwǔ dōu guò de tèbié kuài.',
        en: 'Sitting beside him listening to stories from his childhood, the whole afternoon flies by.',
      },
    ],
    quiz: [
      {
        question: 'What kind of tea does Grandpa brew at 3 PM?',
        options: ['Milk tea', 'Green tea (绿茶)', 'Coffee'],
        correctIndex: 1,
        explanation: '他都会泡一壶清香的绿茶.',
      },
    ],
  },
  {
    id: 'passage-hsk2-bus',
    kind: 'tale',
    titleZh: '热心的公交司机',
    titlePinyin: 'Rèxīn de Gōngjiāo Sījī',
    titleEn: 'The Kind Bus Driver',
    hskLevel: 2,
    readTime: '1.5 min · Short Passage',
    tagline: 'A bus driver waits ten extra seconds in the rain.',
    coverScene: 'rain-3',
    paragraphs: [
      {
        id: 's2-bu1',
        tokens: [
          { text: '昨晚' },
          { text: '下雨', vocabId: 'v2-xiayu' },
          { text: '，我撑着' },
          { text: '雨伞', vocabId: 'v2-yusan' },
          { text: '往公交站跑，眼看末班车就要开走了。' },
        ],
        pinyin: 'Zuówǎn xiàyǔ, wǒ chēngzhe yǔsǎn wǎng gōngjiāozhàn pǎo, yǎnkàn mòbānchē jiù yào kāizǒu le.',
        en: 'Last night in the rain, I ran toward the bus stop with my umbrella just as the last bus was about to pull away.',
      },
      {
        id: 's2-bu2',
        tokens: [
          { text: '司机师傅从后视镜看到了我，特意停下来等我上车。我连声说' },
          { text: '谢谢', vocabId: 'v1-xiexie' },
          { text: '，心里暖极了！' },
        ],
        pinyin: 'Sījī shīfu cóng hòushìjìng kàndào le wǒ, tèyì tíng xiàlái děng wǒ shàngchē. Wǒ liánshēng shuō xièxie, xīnlǐ nuǎn jí le!',
        en: 'The driver spotted me in the mirror and waited for me to board. I thanked him repeatedly—my heart felt so warm!',
      },
    ],
    quiz: [
      {
        question: 'How did the driver notice the narrator?',
        options: ['Through the rearview mirror (从后视镜)', 'By phone call', 'A passenger shouted'],
        correctIndex: 0,
        explanation: '司机师傅从后视镜看到了我.',
      },
    ],
  },
  {
    id: 'passage-hsk2-parkrun',
    kind: 'tale',
    titleZh: '清晨的慢跑',
    titlePinyin: 'Qīngchén de Mànpǎo',
    titleEn: 'Morning Jog in the Park',
    hskLevel: 2,
    readTime: '1.5 min · Short Passage',
    tagline: 'Fresh air, tai chi elders, and twenty minutes of jogging.',
    coverScene: 'tale-horse',
    paragraphs: [
      {
        id: 's2-pr1',
        tokens: [
          { text: '这个月我开始早起去公园跑步。早晨六点半，已经有很多爷爷奶奶在打太极拳了。' },
        ],
        pinyin: 'Zhège yuè wǒ kāishǐ zǎoqǐ qù gōngyuán pǎobù. Zǎochén liùdiǎnbàn, yǐjīng yǒu hěn duō yéye nǎinai zài dǎ tàijíquán le.',
        en: 'This month I started waking early to jog in the park. By 6:30 AM, many elders are already practicing Tai Chi.',
      },
      {
        id: 's2-pr2',
        tokens: [
          { text: '跑完二十' },
          { text: '分钟', vocabId: 'v2-fenzhong' },
          { text: '后出一身微汗，再去买豆浆油条，一整天都精力充沛！' },
        ],
        pinyin: 'Pǎowán èrshí fēnzhōng hòu chū yì shēn wēihàn, zài qù mǎi dòujiāng yóutiáo, yì zhěng tiān dōu jīnglì chōngpèi!',
        en: 'After a 20-minute jog and a light sweat, I grab soy milk and fried dough sticks—energized all day!',
      },
    ],
    quiz: [
      {
        question: 'What are the elders doing in the park at 6:30 AM?',
        options: ['Playing chess', 'Practicing Tai Chi (打太极拳)', 'Walking dogs'],
        correctIndex: 1,
        explanation: '有很多爷爷奶奶在打太极拳了.',
      },
    ],
  },
  {
    id: 'passage-hsk2-catcafe',
    kind: 'tale',
    titleZh: '去猫咖喝下午茶',
    titlePinyin: 'Qù Māokā Hē Xiàwǔchá',
    titleEn: 'Afternoon Tea at a Cat Café',
    hskLevel: 2,
    readTime: '1.5 min · Short Passage',
    tagline: 'A sleepy orange tabby curls up right next to my teacup.',
    coverScene: 'cat-4',
    paragraphs: [
      {
        id: 's2-cc1',
        tokens: [
          { text: '周日下午，我和朋友去了一家安静的猫咖。店里有七八只性格温柔的小' },
          { text: '猫', vocabId: 'v1-mao' },
          { text: '。' },
        ],
        pinyin: 'Zhōurì xiàwǔ, wǒ hé péngyou qù le yì jiā ānjìng de māokā. Diàn lǐ yǒu qībā zhī xìnggé wēnróu de xiǎomāo.',
        en: 'On Sunday afternoon, my friend and I visited a quiet cat café with seven or eight gentle cats.',
      },
      {
        id: 's2-cc2',
        tokens: [
          { text: '一只胖胖的橘猫跳到我腿上睡着了，我一动也不敢动，轻轻摸着它，觉得特别治愈。' },
        ],
        pinyin: 'Yì zhī pàngpàng de júmāo tiàodào wǒ tuǐshang shuìzháo le, wǒ yídòng yě bù gǎn dòng, qīngqīng mōzhe tā, juéde tèbié zhìyù.',
        en: 'A chubby orange tabby hopped onto my lap and fell asleep—I didn’t dare move and felt completely healed.',
      },
    ],
    quiz: [
      {
        question: 'Why did the narrator stay completely still?',
        options: ['Was taking a photo', 'An orange cat fell asleep on their lap', 'Was watching a movie'],
        correctIndex: 1,
        explanation: '一只胖胖的橘猫跳到我腿上睡着了.',
      },
    ],
  },
  {
    id: 'passage-hsk2-parcel',
    kind: 'tale',
    titleZh: '期待已久的快递',
    titlePinyin: 'Qīdài Yǐjiǔ de Kuàidì',
    titleEn: 'The Long-Awaited Package',
    hskLevel: 2,
    readTime: '1.5 min · Short Passage',
    tagline: 'Unboxing homemade snacks mailed from hometown.',
    coverScene: 'cat-3',
    paragraphs: [
      {
        id: 's2-pa1',
        tokens: [
          { text: '今天下班收到一条短信：妈妈从老家寄来的快递到了！我马上跑去楼下快递柜取了出来。' },
        ],
        pinyin: 'Jīntiān xiàbān shōudào yì tiáo duǎnxìn: māma cóng lǎojiā jìlái de kuàidì dào le! Wǒ mǎshàng pǎoqù lóuxià kuàidìguì qǔ le chūlái.',
        en: 'After work I got a text: the package Mom mailed from home had arrived! I ran right downstairs to the parcel locker.',
      },
      {
        id: 's2-pa2',
        tokens: [
          { text: '打开箱子，里面全是家乡特产和手工饼干，虽然离家很' },
          { text: '远', vocabId: 'v2-yuan' },
          { text: '，但一下子就有了家的味道。' },
        ],
        pinyin: 'Dǎkāi xiāngzi, lǐmiàn quánshì jiāxiāng tèchǎn hé shǒugōng bǐnggān, suīrán líjiā hěn yuǎn, dàn yíxiàzi jiù yǒu le jiā de wèidào.',
        en: 'Inside were hometown specialties and homemade cookies—even far from home, it instantly tasted like home.',
      },
    ],
    quiz: [
      {
        question: 'What was inside the package from Mom?',
        options: ['Winter coats', 'Hometown specialties and homemade cookies', 'Chinese textbooks'],
        correctIndex: 1,
        explanation: '里面全是家乡特产和手工饼干.',
      },
    ],
  },
  {
    id: 'passage-hsk2-picnic',
    kind: 'tale',
    titleZh: '春天的草坪野餐',
    titlePinyin: 'Chūntiān de Cǎopíng Yěcān',
    titleEn: 'Spring Picnic on the Lawn',
    hskLevel: 2,
    readTime: '1.5 min · Short Passage',
    tagline: 'Spreading out a blanket with fruit, sandwiches, and laughter.',
    coverScene: 'cafe-4',
    paragraphs: [
      {
        id: 's2-pi1',
        tokens: [
          { text: '四月的天气不冷不热，我和三个同学' },
          { text: '一起', vocabId: 'v2-yiqi' },
          { text: '去植物园野餐。我们在树荫下铺好格子餐布，摆满水果、三明治和果汁。' },
        ],
        pinyin: 'Sìyuè de tiānqì bù lěng bú rè, wǒ hé sān ge tóngxué yìqǐ qù zhíwùyuán yěcān. Wǒmen zài shùyīn xià pūhǎo gézi cānbù, bǎimǎn shuǐguǒ, sānmíngzhì hé guǒzhī.',
        en: 'April weather was mild, so three classmates and I had a picnic at the botanical garden—checkered blanket, fruit, sandwiches, and juice.',
      },
      {
        id: 's2-pi2',
        tokens: [
          { text: '微风吹过，花瓣轻轻落下来，大家拍了好多合影，度过了一个难忘的下午。' },
        ],
        pinyin: 'Wēifēng chuīguò, huābàn qīngqīng luò xiàlái, dàjiā pāi le hǎoduō héyǐng, dùguò le yí ge nánwàng de xiàwǔ.',
        en: 'A breeze blew petals softly down as we snapped group photos—an unforgettable afternoon.',
      },
    ],
    quiz: [
      {
        question: 'Where did they hold the spring picnic?',
        options: ['At the beach', 'At the botanical garden (植物园)', 'On a rooftop'],
        correctIndex: 1,
        explanation: '一起去植物园野餐 (Had a picnic at the botanical garden).',
      },
    ],
  },
];
