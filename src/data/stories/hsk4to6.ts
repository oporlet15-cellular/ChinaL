import { Story } from '../../types';

export const HSK4_TO_6_STORIES: Story[] = [
  {
    id: 'tale-hsk5-noodles',
    kind: 'tale',
    titleZh: '深夜面馆',
    titlePinyin: 'Shēnyè Miànguǎn',
    titleEn: 'The Midnight Noodle Shop',
    hskLevel: 5,
    readTime: '3 min · Modern Slice-of-Life',
    tagline: 'A tiny lantern-lit alley shop becomes a refuge for tired city dwellers.',
    coverScene: 'tale-noodles',
    paragraphs: [
      {
        id: 't5-1',
        tokens: [
          { text: '每到' },
          { text: '深夜', vocabId: 'v5-shenye' },
          { text: '十一点，老街拐角的一盏黄灯总会亮起来。那是一家只有六张桌子的小面馆，老板是一位爱笑的大叔。' },
        ],
        pinyin: 'Měi dào shēnyè shíyī diǎn, lǎojiē guǎijiǎo de yì zhǎn huángdēng zǒng huì liàng qǐlái. Nà shì yì jiā zhǐyǒu liù zhāng zhuōzi de xiǎo miànguǎn, lǎobǎn shì yí wèi àixiào de dàshū.',
        en: 'Every night at eleven, a warm yellow lamp lights up at the corner of the old street. It is a tiny noodle shop with only six tables, run by a smiling uncle.',
      },
      {
        id: 't5-2',
        tokens: [
          { text: '刚结束' },
          { text: '加班', vocabId: 'v4-jiaban' },
          { text: '的程序员小陈，拖着' },
          { text: '疲惫', vocabId: 'v5-pibei' },
          { text: '的脚步推开门。扑面而来的热气和' },
          { text: '熟悉', vocabId: 'v5-shuxi' },
          { text: '的葱花香味，瞬间让他放松下来。' },
        ],
        pinyin: 'Gāng jiéshù jiābān de chéngxùyuán Xiǎo Chén, tuōzhe píbèi de jiǎobù tuīkāi mén. Pūmiàn érlái de rèqì hé shúxī de cōnghuā xiāngwèi, shùnjiān ràng tā fàngsōng xiàlái.',
        en: 'Fresh off overtime, Xiao Chen pushed open the door on weary feet. The rising steam and familiar aroma of scallions instantly helped him unwind.',
      },
      {
        id: 't5-3',
        tokens: [
          { text: '“老样子，一碗番茄鸡蛋面？”大叔端来热腾腾的碗，里面还多卧了一个荷包蛋。在这座巨大的城市里，一碗简单的热面，就是最' },
          { text: '温暖', vocabId: 'v5-wennuan' },
          { text: '的' },
          { text: '安慰', vocabId: 'v4-anwei' },
          { text: '。' },
        ],
        pinyin: '"Lǎo yàngzi, yì wǎn fānqié jīdàn miàn?" Dàshū duānlái rèténgténg de wǎn, lǐmiàn hái duō wò le yí ge hébāodàn. Zài zhè zuò jùdà de chéngshì lǐ, yì wǎn jiǎndān de rè miàn, jiùshì zuì wēnnuǎn de ānwèi.',
        en: '“The usual—tomato and egg noodles?” Uncle set down a steaming bowl with an extra poached egg tucked inside. In this sprawling city, a simple bowl of hot noodles is the warmest comfort.',
      },
    ],
    culturalNote: '番茄鸡蛋面 (tomato and egg noodles) is one of China’s ultimate comfort foods—fast, affordable, and nostalgic for almost everyone.',
    quiz: [
      {
        question: 'What made Xiao Chen feel comforted at the noodle shop?',
        options: ['The shop had live music', 'The familiar aroma and a steaming bowl of hot noodles', 'He met his boss there'],
        correctIndex: 1,
        explanation: 'The story highlights 熟悉的葱花香味 (familiar scallion aroma) and 一碗简单的热面，就是最温暖的安慰.',
      },
    ],
  },
  {
    id: 'tale-hsk6-teatree',
    kind: 'tale',
    titleZh: '一棵老茶树',
    titlePinyin: 'Yì Kē Lǎo Cháshù',
    titleEn: 'The Old Tea Tree',
    hskLevel: 6,
    readTime: '3 min · Reflective Tale',
    tagline: 'In a misty Fujian mountain valley, a young architect learns what patience really tastes like.',
    coverScene: 'tale-tea',
    paragraphs: [
      {
        id: 't6-1',
        tokens: [
          { text: '清明前夕，山谷里薄雾缭绕，四周格外' },
          { text: '沉静', vocabId: 'v6-chenjing' },
          { text: '。老茶农蹲在一棵百年老茶树旁，轻轻捻起一片嫩芽。面对如今飞快的市场' },
          { text: '节奏', vocabId: 'v6-jiezou' },
          { text: '，他依然选择手工采摘与炭火烘焙。' },
        ],
        pinyin: 'Qīngmíng qiánxī, shāngǔ lǐ bówù liáorào, sìzhōu géwài chénjìng. Lǎo chánóng dūn zài yì kē bǎinián lǎo cháshù páng, qīngqīng niǎnqǐ yí piàn nènyá. Miànduì rújīn fēikuài de shìchǎng jiézòu, tā yīrán xuǎnzé shǒugōng cǎizhāi yǔ tànhuǒ hōngbèi.',
        en: 'On the eve of Qingming, thin mist curled through the extraordinarily serene valley. The old tea farmer knelt beside a century-old tea tree, gently pinching a tender bud. Despite today’s breakneck market pace, he still chose hand-picking and charcoal roasting.',
      },
      {
        id: 't6-2',
        tokens: [
          { text: '来山里散心的年轻人问他，这样费时费力的' },
          { text: '坚守', vocabId: 'v6-jianshou' },
          { text: '到底值不值得。老人倒出一杯清澈的茶汤，说：“机器可以省时间，却省不出一棵树几十年的' },
          { text: '沉淀', vocabId: 'v6-chendian' },
          { text: '。”' },
        ],
        pinyin: 'Lái shānlǐ sànxīn de niánqīngrén wèn tā, zhèyàng fèishí fèilì de jiānshǒu dàodǐ zhí bu zhídé. Lǎorén dàochū yì bēi qīngchè de chátāng, shuō: "Jīqì kěyǐ shěng shíjiān, què shěng bu chū yì kē shù jǐshí nián de chéndiàn."',
        en: 'A young visitor seeking clarity asked whether such painstaking commitment was truly worth it. Pouring a cup of clear tea, the old man replied, “Machines can save time, but they cannot shortcut decades of quiet seasoning.”',
      },
      {
        id: 't6-3',
        tokens: [
          { text: '年轻人抿了一口茶，先苦后甘。那一刻，他忽然不再' },
          { text: '焦虑', vocabId: 'v6-jiaolv' },
          { text: '，也真正' },
          { text: '体会', vocabId: 'v6-tihui' },
          { text: '到：有些美好的事物，正因为愿意慢下来，才得以代代' },
          { text: '传承', vocabId: 'v6-chuancheng' },
          { text: '。' },
        ],
        pinyin: 'Niánqīngrén mǐn le yì kǒu chá, xiān kǔ hòu gān. Nà yí kè, tā hūrán bú zài jiāolǜ, yě zhēnzhèng tǐhuì dào: yǒuxiē měihǎo de shìwù, zhèng yīnwèi yuànyì màn xiàlái, cái déyǐ dàidài chuánchéng.',
        en: 'The young man took a sip—slightly bitter at first, then lingeringly sweet. In that moment his anxiety melted away, and he truly realized: some beautiful things are passed down across generations precisely because someone is willing to slow down.',
      },
    ],
    culturalNote: '明前茶 (Míngqián chá, pre-Qingming tea) harvested before early April is prized across China for its delicate aroma and gentle sweetness.',
    quiz: [
      {
        question: 'Why does the old farmer insist on hand-picking and charcoal roasting?',
        options: ['He doesn’t know machines exist', 'Machines can save time, but cannot replace decades of seasoning (沉淀)', 'The valley has no electricity'],
        correctIndex: 1,
        explanation: 'He says 机器可以省时间，却省不出一棵树几十年的沉淀.',
      },
    ],
  },
];
