import { Story } from '../../types';

export const HSK3_STORIES_EXTRA: Story[] = [
  {
    id: 'cartoon-hsk3-umbrella',
    kind: 'cartoon',
    titleZh: '拿错雨伞啦',
    titlePinyin: 'Nácuò Yǔsǎn la',
    titleEn: 'Swapped Umbrellas at the Café',
    hskLevel: 3,
    readTime: '2 min · 4 panels',
    tagline: 'Two identical pastel umbrellas at the door lead to a sweet coincidence.',
    coverScene: 'rain-2',
    panels: [
      {
        id: 'p3c-1',
        sceneKey: 'rain-1',
        captionEn: 'Leaving the café on a rainy evening',
        speaker: '阿明',
        tokens: [
          { text: '雨越下越大，还好我带了' },
          { text: '雨伞', vocabId: 'v2-yusan' },
          { text: '。' },
        ],
        pinyin: 'Yǔ yuè xià yuè dà, háihǎo wǒ dài le yǔsǎn.',
        en: 'The rain is getting heavier—good thing I brought my umbrella.',
      },
      {
        id: 'p3c-2',
        sceneKey: 'rain-2',
        captionEn: 'Opening the umbrella outside',
        speaker: '阿明',
        tokens: [
          { text: '咦？伞柄上怎么挂着一只小熊？我' },
          { text: '好像', vocabId: 'v3-haoxiang' },
          { text: '拿错', vocabId: 'v3-na' },
          { text: '了！' },
        ],
        pinyin: 'Yí? Sǎnbǐng shang zěnme guàzhe yì zhī xiǎoxióng? Wǒ hǎoxiàng nácuò le!',
        en: 'Huh? Why is there a little bear charm on the handle? I think I grabbed the wrong one!',
      },
      {
        id: 'p3c-3',
        sceneKey: 'cafe-2',
        captionEn: 'Running back to the doorway',
        speaker: '女生',
        tokens: [
          { text: '哈哈，我也正' },
          { text: '准备', vocabId: 'v3-zhunbei' },
          { text: '找我的伞呢！真是巧！' },
        ],
        pinyin: 'Hāhā, wǒ yě zhèng zhǔnbèi zhǎo wǒ de sǎn ne! Zhēn shì qiǎo!',
        en: 'Haha, I was just looking for my umbrella too! What a coincidence!',
      },
      {
        id: 'p3c-4',
        sceneKey: 'cafe-3',
        captionEn: 'Swapping back with a laugh',
        speaker: '阿明',
        tokens: [
          { text: '不好意思，又是一次有趣的' },
          { text: '误会', vocabId: 'v3-wuhui' },
          { text: '！' },
        ],
        pinyin: 'Bù hǎoyìsi, yòu shì yí cì yǒuqù de wùhuì!',
        en: 'Sorry about that—another funny mix-up!',
      },
    ],
    quiz: [
      {
        question: 'How did Amin realize he took the wrong umbrella?',
        options: ['It was broken', 'There was a little bear charm on the handle', 'It was too big'],
        correctIndex: 1,
        explanation: '伞柄上怎么挂着一只小熊？我好像拿错了!',
      },
    ],
  },
  {
    id: 'passage-hsk3-museumnight',
    kind: 'tale',
    titleZh: '博物馆奇妙夜',
    titlePinyin: 'Bówùguǎn Qímiào Yè',
    titleEn: 'Night Opening at the Museum',
    hskLevel: 3,
    readTime: '2 min · Short Passage',
    tagline: 'Touring quiet exhibition halls under evening lights.',
    coverScene: 'tale-noodles',
    paragraphs: [
      {
        id: 's3-mn1',
        tokens: [
          { text: '这个' },
          { text: '周末', vocabId: 'v3-zhoumo' },
          { text: '，市' },
          { text: '博物馆', vocabId: 'v2-bowuguan' },
          { text: '难得在晚上开放。我提前在网上预约了门票，吃过晚饭就坐' },
          { text: '地铁', vocabId: 'v2-ditie' },
          { text: '出发了。' },
        ],
        pinyin: 'Zhège zhōumò, shì bówùguǎn nándé zài wǎnshang kāifàng. Wǒ tíqián zài wǎngshang yùyuē le ménpiào, chīguò wǎnfàn jiù zuò dìtiě chūfā le.',
        en: 'This weekend the city museum held a rare night opening. I booked tickets online in advance and headed over by subway after dinner.',
      },
      {
        id: 's3-mn2',
        tokens: [
          { text: '晚上的展厅比白天安静得多，灯光打在古老的陶俑和画卷上，让人感觉像穿越回了古代。' },
        ],
        pinyin: 'Wǎnshang de zhǎntīng bǐ báitiān ānjìng de duō, dēngguāng dǎ zài gǔlǎo de táoyǒng hé huàjuàn shang, ràng rén gǎnjué xiàng chuānyuè huí le gǔdài.',
        en: 'The halls were much quieter than daytime; soft lighting over ancient figurines and scrolls felt like stepping back in time.',
      },
    ],
    quiz: [
      {
        question: 'How did the narrator get tickets for the night opening?',
        options: ['Booked online in advance (提前在网上预约)', 'Bought at the gate', 'Won a raffle'],
        correctIndex: 0,
        explanation: '我提前在网上预约了门票.',
      },
    ],
  },
  {
    id: 'passage-hsk3-pottery',
    kind: 'tale',
    titleZh: '亲手做一个陶杯',
    titlePinyin: 'Qīnshǒu Zuò Yí Gè Táobēi',
    titleEn: 'Making a Ceramic Mug by Hand',
    hskLevel: 3,
    readTime: '2 min · Short Passage',
    tagline: 'Spinning wet clay into an imperfect but beloved mug.',
    coverScene: 'tale-tea',
    paragraphs: [
      {
        id: 's3-po1',
        tokens: [
          { text: '周六下午我去陶艺工作室学拉坯。看似简单的动作，自己上手才发现特别考验耐心。' },
        ],
        pinyin: 'Zhōuliù xiàwǔ wǒ qù táoyì gōngzuòshì xué lāpī. Kànsì jiǎndān de dòngzuò, zìjǐ shàngshǒu cái fāxiàn tèbié kǎoyàn nàixīn.',
        en: 'Saturday afternoon I tried wheel-throwing at a pottery studio. It looked simple until my own hands touched the spinning clay.',
      },
      {
        id: 's3-po2',
        tokens: [
          { text: '失败两次后，我终于拉出一个圆圆的小茶杯。虽然杯口有点歪，但以后用它喝茶一定特别有成就感！' },
        ],
        pinyin: 'Shībài liǎng cì hòu, wǒ zhōngyú lāchū yí ge yuányuán de xiǎo chábēi. Suīrán bēikǒu yǒudiǎn wāi, dàn yǐhòu yòng tā hēchá yídìng tèbié yǒu chéngjiùgǎn!',
        en: 'After two tries, I shaped a round little teacup. Even slightly lopsided, drinking tea from it will feel amazing!',
      },
    ],
    quiz: [
      {
        question: 'How many times did the narrator fail before succeeding?',
        options: ['Once', 'Twice (失败两次后)', 'Five times'],
        correctIndex: 1,
        explanation: '失败两次后，我终于拉出一个圆圆的小茶杯.',
      },
    ],
  },
  {
    id: 'passage-hsk3-language',
    kind: 'tale',
    titleZh: '咖啡馆的语言角',
    titlePinyin: 'Kāfēiguǎn de Yǔyánjiǎo',
    titleEn: 'Language Corner at the Café',
    hskLevel: 3,
    readTime: '2 min · Short Passage',
    tagline: 'Overcoming shyness to chat in Mandarin with new friends.',
    coverScene: 'cafe-4',
    paragraphs: [
      {
        id: 's3-la1',
        tokens: [
          { text: '每周五晚上，街角的咖啡馆都有中文语言角。第一次去的时候，我紧张得不敢开口，怕说错声调。' },
        ],
        pinyin: 'Měi zhōuwǔ wǎnshang, jiējiǎo de kāfēiguǎn dōu yǒu Zhōngwén yǔyánjiǎo. Dì yī cì qù de shíhou, wǒ jǐnzhāng de bù gǎn kāikǒu, pà shuōcuò shēngdiào.',
        en: 'Every Friday night, the corner café hosts a Chinese language corner. On my first visit I was too nervous to speak, worried about tones.',
      },
      {
        id: 's3-la2',
        tokens: [
          { text: '没想到大家都很友好，慢慢聊了半小时后，我居然能自然地讲完自己的旅行故事，信心大增！' },
        ],
        pinyin: 'Méi xiǎngdào dàjiā dōu hěn yǒuhǎo, mànmàn liáo le bàn xiǎoshí hòu, wǒ jūrán néng zìrán de jiǎngwán zìjǐ de lǚxíng gùshi, xìnxīn dàzēng!',
        en: 'Everyone turned out to be super friendly; after half an hour I naturally shared my travel stories and gained huge confidence!',
      },
    ],
    quiz: [
      {
        question: 'What was the narrator initially afraid of?',
        options: ['Ordering the wrong drink', 'Getting Chinese tones wrong (怕说错声调)', 'Arriving late'],
        correctIndex: 1,
        explanation: '紧张得不敢开口，怕说错声调.',
      },
    ],
  },
  {
    id: 'passage-hsk3-bicycle',
    kind: 'tale',
    titleZh: '环湖骑行二十公里',
    titlePinyin: 'Huánhú Qíxíng Èrshí Gōnglǐ',
    titleEn: 'Cycling 20 km Around the Lake',
    hskLevel: 3,
    readTime: '2 min · Short Passage',
    tagline: 'A breezy Sunday ride along willow-lined lakeside trails.',
    coverScene: 'tale-horse',
    paragraphs: [
      {
        id: 's3-bi1',
        tokens: [
          { text: '周日天气晴朗，我和两个朋友租了自行车，沿着湖边绿道骑行。一路上杨柳轻摆，湖面闪闪发光。' },
        ],
        pinyin: 'Zhōurì tiānqì qínglǎng, wǒ hé liǎng ge péngyou zū le zìxíngchē, yánzhe húbiān lǜdào qíxíng. Yílùshang yángliǔ qīngbǎi, húmiàn shǎnshǎn fāguāng.',
        en: 'On a sunny Sunday, two friends and I rented bikes and rode the lakeside greenway past swaying willows and sparkling water.',
      },
      {
        id: 's3-bi2',
        tokens: [
          { text: '骑完二十公里虽然腿有点酸，但在夕阳下喝一瓶冰汽水，感觉整周的疲惫都一扫而空。' },
        ],
        pinyin: 'Qíwán èrshí gōnglǐ suīrán tuǐ yǒudiǎn suān, dàn zài xīyáng xià hē yì píng bīng qìshuǐ, gǎnjué zhěng zhōu de píbèi dōu yìsǎo érkōng.',
        en: 'Our legs were sore after 20 km, but sipping cold soda at sunset swept away the whole week’s fatigue.',
      },
    ],
    quiz: [
      {
        question: 'How far did they cycle around the lake?',
        options: ['5 km', '20 km (二十公里)', '50 km'],
        correctIndex: 1,
        explanation: '骑完二十公里 (Finished cycling 20 km).',
      },
    ],
  },
  {
    id: 'passage-hsk3-rainytrain',
    kind: 'tale',
    titleZh: '雨天里的热豆浆',
    titlePinyin: 'Yǔtiān Lǐ de Rè Dòujiāng',
    titleEn: 'Hot Soy Milk on a Rainy Morning',
    hskLevel: 3,
    readTime: '2 min · Short Passage',
    tagline: 'A cheerful breakfast stall brightens up a gray Monday.',
    coverScene: 'rain-3',
    paragraphs: [
      {
        id: 's3-rt1',
        tokens: [
          { text: '周一清晨下着绵绵细雨，路上行人匆匆忙忙。我在地铁口旁边的早餐摊买了一杯热豆浆和两个肉包。' },
        ],
        pinyin: 'Zhōuyī qīngchén xiàzhe miánmián xìyǔ, lùshang xíngrén cōngcōngmángmáng. Wǒ zài dìtiěkǒu pángbiān de zǎocāntān mǎi le yì bēi rè dòujiāng hé liǎng ge ròubāo.',
        en: 'A fine drizzle fell on Monday morning as commuters hurried past. I grabbed hot soy milk and two steamed buns beside the metro entrance.',
      },
      {
        id: 's3-rt2',
        tokens: [
          { text: '老板笑着多递给我一张纸巾，说：“路上滑，慢点走！”简单的一句话，让阴沉的早晨变得很明亮。' },
        ],
        pinyin: 'Lǎobǎn xiàozhe duō dì gěi wǒ yì zhāng zhǐjīn, shuō: "Lùshang huá, màndiǎn zǒu!" Jiǎndān de yí jù huà, ràng yīnchén de zǎochén biànde hěn míngliàng.',
        en: 'The vendor smiled, handed me an extra napkin, and said “Careful, it’s slippery!” One simple remark brightened the whole gray morning.',
      },
    ],
    quiz: [
      {
        question: 'What did the breakfast vendor say?',
        options: ['Hurry up!', 'Careful, the road is slippery—walk slowly!', 'We are sold out'],
        correctIndex: 1,
        explanation: '路上滑，慢点走! (The road is slippery, walk carefully!).',
      },
    ],
  },
  {
    id: 'passage-hsk3-straycat',
    kind: 'tale',
    titleZh: '楼道里的小流浪猫',
    titlePinyin: 'Lóudào Lǐ de Xiǎo Liúlàngmāo',
    titleEn: 'The Little Stray Cat in the Hallway',
    hskLevel: 3,
    readTime: '2 min · Short Passage',
    tagline: 'Neighbors team up to build a warm cardboard house for winter.',
    coverScene: 'cat-1',
    paragraphs: [
      {
        id: 's3-sc1',
        tokens: [
          { text: '入冬后天气突然降温，小区楼道里来了一只瘦瘦的三花小' },
          { text: '猫', vocabId: 'v1-mao' },
          { text: '。它很怕生，只敢躲在角落里发抖。' },
        ],
        pinyin: 'Rùdōng hòu tiānqì tūrán jiàngwēn, xiǎoqū lóudào lǐ lái le yì zhī shòushòu de sānhuā xiǎomāo. Tā hěn pàshēng, zhǐ gǎn duǒ zài jiǎoluò lǐ fādǒu.',
        en: 'When winter temperatures dropped, a thin calico kitten appeared in our building hallway, shivering shyly in the corner.',
      },
      {
        id: 's3-sc2',
        tokens: [
          { text: '楼上楼下的邻居们悄悄放了猫粮、温水，还用旧毛衣做了一个暖和的小窝。现在它每天吃饱了就在院子里晒太阳！' },
        ],
        pinyin: 'Lóushàng lóuxià de línjūmen qiāoqiāo fàng le māoliáng, wēnshuǐ, hái yòng jiù máoyī zuò le yí ge nuǎnhuo de xiǎowō. Xiànzài tā měitiān chībǎo le jiù zài yuànzi lǐ shài tàiyáng!',
        en: 'Neighbors quietly left cat food, warm water, and a cozy nest made from an old sweater. Now it sunbathes happily in the courtyard every day!',
      },
    ],
    quiz: [
      {
        question: 'What did the neighbors use to make a warm nest?',
        options: ['Newspapers', 'An old sweater (旧毛衣)', 'Plastic bags'],
        correctIndex: 1,
        explanation: '用旧毛衣做了一个暖和的小窝.',
      },
    ],
  },
  {
    id: 'passage-hsk3-diary',
    kind: 'tale',
    titleZh: '坚持写中文日记',
    titlePinyin: 'Jiānchí Xiě Zhōngwén Rìjì',
    titleEn: 'Keeping a Daily Chinese Diary',
    hskLevel: 3,
    readTime: '2 min · Short Passage',
    tagline: 'Writing just three sentences a night builds real fluency.',
    coverScene: 'cafe-1',
    paragraphs: [
      {
        id: 's3-di1',
        tokens: [
          { text: '三个月前，我开始每晚用中文写三句话日记，记录今天吃了什么、去了哪里、遇到了什么趣事。' },
        ],
        pinyin: 'Sān ge yuè qián, wǒ kāishǐ měiwǎn yòng Zhōngwén xiě sān jù huà rìjì, jìlù jīntiān chī le shénme, qù le nǎlǐ, yùdào le shénme qùshì.',
        en: 'Three months ago I started writing three sentences in Chinese every night—recording what I ate, where I went, and small moments.',
      },
      {
        id: 's3-di2',
        tokens: [
          { text: '今天翻看第一页时，我忍不住笑了：原来不知不觉中，我能表达的内容已经丰富了这么多！' },
        ],
        pinyin: 'Jīntiān fānkàn dì yī yè shí, wǒ rěnbuzhù xiào le: yuánlái bùzhībùjué zhōng, wǒ néng biǎodá de nèiróng yǐjīng fēngfù le zhème duō!',
        en: 'Flipping back to page one today, I couldn’t help smiling—without even noticing, I can express so much more now!',
      },
    ],
    quiz: [
      {
        question: 'How many sentences did the narrator write each night?',
        options: ['Three sentences (三句话)', 'Three pages', 'One word'],
        correctIndex: 0,
        explanation: '每晚用中文写三句话日记.',
      },
    ],
  },
  {
    id: 'passage-hsk3-sunset',
    kind: 'tale',
    titleZh: '海边的金色日落',
    titlePinyin: 'Hǎibiān de Jīnsè Rìluò',
    titleEn: 'Golden Sunset by the Sea',
    hskLevel: 3,
    readTime: '2 min · Short Passage',
    tagline: 'Putting phones down to watch the sky turn pink and gold.',
    coverScene: 'tale-horse',
    paragraphs: [
      {
        id: 's3-su1',
        tokens: [
          { text: '放假去青岛旅游时，我们特意在傍晚五点半来到沙滩。海风轻轻吹过，浪花拍打着脚踝。' },
        ],
        pinyin: 'Fàngjià qù Qīngdǎo lǚyóu shí, wǒmen tèyì zài bàngwǎn wǔdiǎnbàn láidào shātān. Hǎifēng qīngqīng chuīguò, lànghuā pāidǎzhe jiǎohuái.',
        en: 'On vacation in Qingdao, we headed to the beach at 5:30 PM as sea breezes blew and waves lapped our ankles.',
      },
      {
        id: 's3-su2',
        tokens: [
          { text: '太阳慢慢沉入海平线，天空从淡蓝变成暖橘色和粉紫色。那一刻大家都没有看手机，只是静静欣赏。' },
        ],
        pinyin: 'Tàiyáng mànmàn chénrù hǎipíngxiàn, tiānkōng cóng dànlán biànchéng nuǎnjúsè hé fěnzǐsè. Nà yíkè dàjiā dōu méiyǒu kàn shǒujī, zhǐshì jìngjìng xīnshǎng.',
        en: 'The sun sank into the horizon, painting the sky warm orange and pastel lavender. No one checked their phones—we just watched in peace.',
      },
    ],
    quiz: [
      {
        question: 'Which coastal city did they visit?',
        options: ['Qingdao (青岛)', 'Chengdu', 'Xi’an'],
        correctIndex: 0,
        explanation: '放假去青岛旅游时 (When vacationing in Qingdao).',
      },
    ],
  },
];
