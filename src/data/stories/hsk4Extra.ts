import { Story } from '../../types';

export const HSK4_STORIES_EXTRA: Story[] = [
  {
    id: 'cartoon-hsk4-plan',
    kind: 'cartoon',
    titleZh: '周末计划泡汤了？',
    titlePinyin: 'Zhōumò Jìhuà Pàotāng le?',
    titleEn: 'When Weekend Plans Change',
    hskLevel: 4,
    readTime: '2 min · 4 panels',
    tagline: 'A rained-out picnic turns into an indoor board-game party.',
    coverScene: 'rain-1',
    panels: [
      {
        id: 'p4c-1',
        sceneKey: 'rain-1',
        captionEn: 'Saturday morning storm outside',
        speaker: '思琪',
        tokens: [
          { text: '哎呀，下这么大雨，今天的露营计划' },
          { text: '也许', vocabId: 'v4-yexu' },
          { text: '得取消了。' },
        ],
        pinyin: 'Āiyā, xià zhème dàyǔ, jīntiān de lùyíng jìhuà yěxǔ děi qǔxiāo le.',
        en: 'Oh no, with rain this heavy, we might have to cancel today’s camping plan.',
      },
      {
        id: 'p4c-2',
        sceneKey: 'cafe-2',
        captionEn: 'Looking a little disappointed',
        speaker: '陈宇',
        tokens: [
          { text: '别难过！我来' },
          { text: '安慰', vocabId: 'v4-anwei' },
          { text: '你——我们把露营搬进客厅怎么样？' },
        ],
        pinyin: 'Bié nánguò! Wǒ lái ānwèi nǐ — wǒmen bǎ lùyíng bānjìn kètīng zěnmeyàng?',
        en: 'Don’t be sad! Let me cheer you up—what if we move camping into the living room?',
      },
      {
        id: 'p4c-3',
        sceneKey: 'cafe-3',
        captionEn: 'Brewing tea and setting up board games',
        speaker: '思琪',
        tokens: [
          { text: '哈哈，这主意太棒了！叫上' },
          { text: '邻居', vocabId: 'v4-linju' },
          { text: '一起来玩桌游吧！' },
        ],
        pinyin: 'Hāhā, zhè zhǔyi tài bàng le! Jiàoshàng línjū yìqǐ lái wán zhuōyóu ba!',
        en: 'Haha, brilliant idea! Let’s invite our neighbors over for board games!',
      },
      {
        id: 'p4c-4',
        sceneKey: 'tale-noodles',
        captionEn: 'Cozy rainy-day feast indoors',
        speaker: '陈宇',
        tokens: [
          { text: '今晚我' },
          { text: '请客', vocabId: 'v4-qingke' },
          { text: '点火锅，下雨天也能超' },
          { text: '开心', vocabId: 'v1-kaixin' },
          { text: '！' },
        ],
        pinyin: 'Jīnwǎn wǒ qǐngkè diǎn huǒguō, xiàyǔtiān yě néng chāo kāixīn!',
        en: 'Hotpot delivery is on me tonight—even a rainy day can be a blast!',
      },
    ],
    quiz: [
      {
        question: 'How did they turn the rainy Saturday around?',
        options: ['Drove to another city', 'Hosted indoor board games and hotpot with neighbors', 'Worked overtime'],
        correctIndex: 1,
        explanation: '叫上邻居一起来玩桌游…今晚我请客点火锅!',
      },
    ],
  },
  {
    id: 'tale-hsk4-waitrabbit',
    kind: 'tale',
    titleZh: '守株待兔',
    titlePinyin: 'Shǒu Zhū Dài Tù',
    titleEn: 'Waiting by a Stump for Rabbits',
    hskLevel: 4,
    readTime: '2 min · Classic Idiom Tale',
    tagline: 'Relying on one lucky accident instead of steady effort leads nowhere.',
    coverScene: 'tale-horse',
    paragraphs: [
      {
        id: 's4-wr1',
        tokens: [
          { text: '从前有个农夫在田里干活，突然一只野兔飞奔过来，一头撞在树桩上晕了过去。农夫白捡了一只兔子，觉得自己太' },
          { text: '幸运', vocabId: 'v4-xingyun' },
          { text: '了。' },
        ],
        pinyin: 'Cóngqián yǒu ge nóngfū zài tiánlǐ gànhuó, tūrán yì zhī yětù fēibēn guòlái, yìtóu zhuàng zài shùzhuāng shang yūn le guòqù. Nóngfū báijiǎn le yì zhī tùzi, juéde zìjǐ tài xìngyùn le.',
        en: 'A farmer working his field saw a wild rabbit dash straight into a tree stump and knock itself out. Taking it home effortlessly, he felt amazingly lucky.',
      },
      {
        id: 's4-wr2',
        tokens: [
          { text: '从此他放下农具，天天守在树桩旁等兔子再撞上来。日子一天天过去，兔子再没出现，他的庄稼却全荒废了。' },
        ],
        pinyin: 'Cóngcǐ tā fàngxià nóngjù, tiāntiān shǒu zài shùzhuāng páng děng tùzi zài zhuàng shànglái. Rìzi yìtiāntiān guòqù, tùzi zài méi chūxiàn, tā de zhuāngjia què quán huāngfèi le.',
        en: 'From then on he abandoned farming to wait by the stump every day. No rabbit ever came again, and his crops withered away.',
      },
    ],
    culturalNote: '守株待兔 (Shǒu zhū dài tù) reminds us not to expect accidental luck to repeat without real work.',
    quiz: [
      {
        question: 'What happened to the farmer’s crops?',
        options: ['They grew taller', 'They were ruined because he stopped farming', 'Rabbits ate them'],
        correctIndex: 1,
        explanation: '他的庄稼却全荒废了 (His crops were completely neglected and ruined).',
      },
    ],
  },
  {
    id: 'tale-hsk4-wellfrog',
    kind: 'tale',
    titleZh: '井底之蛙',
    titlePinyin: 'Jǐngdǐ Zhī Wā',
    titleEn: 'The Frog at the Bottom of the Well',
    hskLevel: 4,
    readTime: '2 min · Classic Idiom Tale',
    tagline: 'Stepping outside your small corner reveals how vast the world truly is.',
    coverScene: 'cat-2',
    paragraphs: [
      {
        id: 's4-wf1',
        tokens: [
          { text: '一口浅井里住着一只青蛙，它每天抬头看井口，以为天空只有井口那么大。一天，一只海龟路过井边，向它描述浩瀚的大海。' },
        ],
        pinyin: 'Yì kǒu qiǎnjǐng lǐ zhùzhe yì zhī qīngwā, tā měitiān táitóu kàn jǐngkǒu, yǐwéi tiānkōng zhǐyǒu jǐngkǒu nàme dà. Yì tiān, yì zhī hǎiguī lùguò jǐngbiān, xiàng tā miáoshù hàohàn de dàhǎi.',
        en: 'A frog living in a shallow well looked up each day thinking the sky was only as big as the well’s rim—until a sea turtle stopped by and described the vast ocean.',
      },
      {
        id: 's4-wf2',
        tokens: [
          { text: '青蛙听得目瞪口呆，这才明白世界远比自己想象的辽阔，决心跳出井口去看看外面的风景。' },
        ],
        pinyin: 'Qīngwā tīng de mùdèngkǒudāi, zhè cái míngbai shìjiè yuǎn bǐ zìjǐ xiǎngxiàng de liáokuò, juéxīn tiàochū jǐngkǒu qù kànkan wàimiàn de fēngjǐng.',
        en: 'Stunned, the frog realized the world was infinitely larger than it had imagined, and resolved to leap out and see for itself.',
      },
    ],
    culturalNote: '井底之蛙 (Jǐngdǐ zhī wā) describes someone with a narrow perspective—and inspires curiosity to keep exploring.',
    quiz: [
      {
        question: 'Who told the frog about the ocean?',
        options: ['A bird', 'A sea turtle (海龟)', 'A horse'],
        correctIndex: 1,
        explanation: '一只海龟路过井边，向它描述浩瀚的大海.',
      },
    ],
  },
  {
    id: 'tale-hsk4-firstcook',
    kind: 'tale',
    titleZh: '一个人过春节',
    titlePinyin: 'Yí Gè Rén Guò Chūnjié',
    titleEn: 'Spring Festival Away from Home',
    hskLevel: 4,
    readTime: '2 min · Heartwarming Story',
    tagline: 'A video call and handmade dumplings shrink a thousand miles.',
    coverScene: 'tale-noodles',
    paragraphs: [
      {
        id: 's4-sf1',
        tokens: [
          { text: '今年除夕因为工作原因，我第一次留在外地过年。傍晚时分，听着外面的烟花声，心里难免有点孤单。' },
        ],
        pinyin: 'Jīnnián chúxī yīnwèi gōngzuò yuányīn, wǒ dì yī cì liú zài wàidì guònián. Bàngwǎn shífēn, tīngzhe wàimiàn de yānhuāshēng, xīnlǐ nánmiǎn yǒudiǎn gūdān.',
        en: 'Due to work, this Lunar New Year’s Eve was my first spent away from home. Hearing fireworks at dusk, I couldn’t help feeling a bit lonely.',
      },
      {
        id: 's4-sf2',
        tokens: [
          { text: '七点钟，家人打来视频电话，屏幕那头举着酒杯向我拜年；门铃又响了，隔壁' },
          { text: '邻居', vocabId: 'v4-linju' },
          { text: '端来一大盘热腾腾的饺子。那一晚，我一点也不孤单。' },
        ],
        pinyin: 'Qī diǎnzhōng, jiārén dǎlái shìpín diànhuà, píngmù nàtóu jǔzhe jiǔbēi xiàng wǒ bàinián; ménlíng yòu xiǎng le, gébì línjū duānlái yí dà pán rèténgténg de jiǎozi. Nà yì wǎn, wǒ yìdiǎn yě bù gūdān.',
        en: 'At 7 PM my family called on video raising their glasses, and then my doorbell rang—my neighbor brought over a steaming plate of dumplings. I didn’t feel alone at all.',
      },
    ],
    quiz: [
      {
        question: 'What did the neighbor bring on New Year’s Eve?',
        options: ['A plate of steaming dumplings (热腾腾的饺子)', 'Mooncakes', 'Tea leaves'],
        correctIndex: 0,
        explanation: '隔壁邻居端来一大盘热腾腾的饺子.',
      },
    ],
  },
  {
    id: 'tale-hsk4-digitaldetox',
    kind: 'tale',
    titleZh: '没有手机的星期天',
    titlePinyin: 'Méiyǒu Shǒujī de Xīngqītiān',
    titleEn: 'A Phone-Free Sunday',
    hskLevel: 4,
    readTime: '2 min · Modern Story',
    tagline: 'Turning off notifications for 12 hours makes time feel twice as long.',
    coverScene: 'tale-tea',
    paragraphs: [
      {
        id: 's4-dd1',
        tokens: [
          { text: '我发现自己每天看手机超过七小时，注意力越来越难集中。于是上周日，我决定把手机锁进抽屉一整天。' },
        ],
        pinyin: 'Wǒ fāxiàn zìjǐ měitiān kàn shǒujī chāoguò qī xiǎoshí, zhùyìlì yuèláiyuè nán jízhōng. Yúshì shàng zhōurì, wǒ juédìng bǎ shǒujī suǒjìn chōuti yì zhěng tiān.',
        en: 'Realizing I spent over seven hours a day on my phone, I locked it in a drawer all day last Sunday.',
      },
      {
        id: 's4-dd2',
        tokens: [
          { text: '刚开始总忍不住想摸口袋，但两小时后，我静下心来整理了书架、做了一顿丰盛的午饭，还读完半本小说。原来没有屏幕打扰的一天，竟这么充实！' },
        ],
        pinyin: 'Gāng kāishǐ zǒng rěnbuzhù xiǎng mō kǒudài, dàn liǎng xiǎoshí hòu, wǒ jìngxiàxīn lái zhěnglǐ le shūjià, zuò le yí dùn fēngshèng de wǔfàn, hái dúwán bàn běn xiǎoshuō. Yuánlái méiyǒu píngmù dǎrǎo de yì tiān, jìng zhème chōngshí!',
        en: 'At first I kept reaching for my pocket, but after two hours I organized my bookshelf, cooked a full lunch, and read half a novel. A screen-free day felt remarkably rich!',
      },
    ],
    quiz: [
      {
        question: 'Where did the narrator put their phone on Sunday?',
        options: ['At the office', 'Locked inside a drawer (锁进抽屉)', 'In the car'],
        correctIndex: 1,
        explanation: '把手机锁进抽屉一整天.',
      },
    ],
  },
  {
    id: 'tale-hsk4-lostwallet',
    kind: 'tale',
    titleZh: '失而复得的钱包',
    titlePinyin: 'Shī’érfùdé de Qiánbāo',
    titleEn: 'The Lost-and-Found Wallet',
    hskLevel: 4,
    readTime: '2 min · Heartwarming Story',
    tagline: 'An honest taxi driver drives across town to return a wallet.',
    coverScene: 'rain-3',
    paragraphs: [
      {
        id: 's4-lw1',
        tokens: [
          { text: '下车后走进小区，我才发现钱包落在了出租车后座上，里面有身份证和银行卡。我急忙通过打车软件联系司机。' },
        ],
        pinyin: 'Xiàchē hòu zǒujìn xiǎoqū, wǒ cái fāxiàn qiánbāo là zài le chūzūchē hòuzuò shang, lǐmiàn yǒu shēnfènzhèng hé yínhángkǎ. Wǒ jímáng tōngguò dǎchē ruǎnjiàn liánxì sījī.',
        en: 'Walking into my complex after a cab ride, I realized I’d left my wallet—with my ID and bank cards—on the back seat, and quickly contacted the driver through the app.',
      },
      {
        id: 's4-lw2',
        tokens: [
          { text: '二十分钟后，师傅专程把钱包送了回来，还婉拒了我给的感谢费，笑着说：“谁都有粗心的时候！”真让人感动。' },
        ],
        pinyin: 'Èrshí fēnzhōng hòu, shīfu zhuānchéng bǎ qiánbāo sòng le huílái, hái wǎnjù le wǒ gěi de gǎnxièfèi, xiàozhe shuō: "Shéi dōu yǒu cūxīn de shíhou!" Zhēn ràng rén gǎndòng.',
        en: 'Twenty minutes later, the driver drove back to return it and politely declined a reward, smiling: “Everyone gets careless sometimes!” Truly touching.',
      },
    ],
    quiz: [
      {
        question: 'How did the driver respond when offered a reward?',
        options: ['Asked for double', 'Politely declined it (婉拒了感谢费)', 'Kept the wallet'],
        correctIndex: 1,
        explanation: '婉拒了我给的感谢费，笑着说：“谁都有粗心的时候！”',
      },
    ],
  },
  {
    id: 'tale-hsk4-cooking',
    kind: 'tale',
    titleZh: '复刻外婆的红烧肉',
    titlePinyin: 'Fùkè Wàipó de Hóngshāoròu',
    titleEn: 'Recreating Grandma’s Braised Pork',
    hskLevel: 4,
    readTime: '2 min · Food Story',
    tagline: 'Learning a treasured family recipe over a video call.',
    coverScene: 'tale-noodles',
    paragraphs: [
      {
        id: 's4-ck1',
        tokens: [
          { text: '周末特别想念外婆做的红烧肉，于是我打开视频请外婆现场指导。从炒糖色到小火慢炖，每一步她都讲得清清楚楚。' },
        ],
        pinyin: 'Zhōumò tèbié xiǎngniàn wàipó zuò de hóngshāoròu, yúshì wǒ dǎkāi shìpín qǐng wàipó xiànchǎng zhǐdǎo. Cóng chǎo tángsè dào xiǎohuǒ màndùn, měi yí bù tā dōu jiǎng de qīngqīngchǔchǔ.',
        en: 'Missing Grandma’s braised pork over the weekend, I video-called her for live coaching—from caramelizing sugar to slow simmering.',
      },
      {
        id: 's4-ck2',
        tokens: [
          { text: '一小时后揭开锅盖，色泽红亮、满屋飘香。夹起一块尝了尝，' },
          { text: '终于', vocabId: 'v4-zhongyu' },
          { text: '做出了一点外婆的味道！' },
        ],
        pinyin: 'Yì xiǎoshí hòu jiēkāi guōgài, sèzé hóngliàng, mǎnwū piāoxiāng. Jiāqǐ yí kuài cháng le cháng, zhōngyú zuòchū le yìdiǎn wàipó de wèidào!',
        en: 'Lifting the lid an hour later, the glossy aroma filled the kitchen—it finally tasted just like Grandma’s!',
      },
    ],
    quiz: [
      {
        question: 'How did the narrator learn the steps to cook the dish?',
        options: ['From a textbook', 'Live video call coaching from Grandma', 'From a restaurant chef'],
        correctIndex: 1,
        explanation: '打开视频请外婆现场指导.',
      },
    ],
  },
  {
    id: 'tale-hsk4-speech',
    kind: 'tale',
    titleZh: '第一次上台演讲',
    titlePinyin: 'Dì Yī Cì Shàngtái Yǎnjiǎng',
    titleEn: 'My First Public Speech',
    hskLevel: 4,
    readTime: '2 min · Growth Story',
    tagline: 'Practicing in front of a mirror helps conquer stage fright.',
    coverScene: 'cafe-1',
    paragraphs: [
      {
        id: 's4-sp1',
        tokens: [
          { text: '公司年会让我代表团队分享今年的' },
          { text: '项目', vocabId: 'v4-xiangmu' },
          { text: '成果。平时一上台我就腿软，这次我提前两周每天对着镜子练习五遍。' },
        ],
        pinyin: 'Gōngsī niánhuì ràng wǒ dàibiǎo tuánduì fēnxiǎng jīnnián de xiàngmù chéngguǒ. Píngshí yí shàngtái wǒ jiù tuǐruǎn, zhècì wǒ tíqián liǎng zhōu měitiān duìzhe jìngzi liànxí wǔ biàn.',
        en: 'I was asked to present our team’s project results at the annual meeting. Usually stage-shy, I practiced five times a day in front of a mirror for two weeks.',
      },
      {
        id: 's4-sp2',
        tokens: [
          { text: '真正站在聚光灯下时，虽然前十秒声音微颤，但看到台下同事鼓励的眼神，我越讲越顺，最后收获了热烈的掌声！' },
        ],
        pinyin: 'Zhēnzhèng zhàn zài jùguāngdēng xià shí, suīrán qián shí miǎo shēngyīn wēichàn, dàn kàndào táixià tóngshì gǔlì de yǎnshén, wǒ yuè jiǎng yuè shùn, zuìhòu shōuhuò le rèliè de zhǎngshēng!',
        en: 'Under the spotlight my voice shook for ten seconds, then seeing my coworkers’ encouraging smiles, I spoke smoothly and earned warm applause!',
      },
    ],
    quiz: [
      {
        question: 'How did the narrator prepare for the speech?',
        options: ['Practiced 5 times a day in front of a mirror for two weeks', 'Improvised on stage', 'Read silently once'],
        correctIndex: 0,
        explanation: '提前两周每天对着镜子练习五遍.',
      },
    ],
  },
  {
    id: 'tale-hsk4-nighttrain',
    kind: 'tale',
    titleZh: '绿皮火车的慢时光',
    titlePinyin: 'Lǜpí Huǒchē de Màn Shíguāng',
    titleEn: 'Slow Hours on an Overnight Train',
    hskLevel: 4,
    readTime: '2 min · Travel Story',
    tagline: 'Choosing a scenic slow train over a flight reveals a gentler rhythm.',
    coverScene: 'tale-horse',
    paragraphs: [
      {
        id: 's4-nt1',
        tokens: [
          { text: '这次休假我没有买机票，而是特意体验了一趟过夜火车。车厢随着铁轨轻轻摇晃，窗外掠过一片片金色的田野和安静的小站。' },
        ],
        pinyin: 'Zhècì xiūjià wǒ méiyǒu mǎi jīpiào, érshì tèyì tǐyàn le yí tàng guòyè huǒchē. Chēxiāng suízhe tiěguǐ qīngqīng yáohuàng, chuāngwài lüèguò yípiànpiàn jīnsè de tiányě hé ānjìng de xiǎozhàn.',
        en: 'Instead of flying this holiday, I chose an overnight train. The carriage swayed gently past golden fields and quiet countryside stations.',
      },
      {
        id: 's4-nt2',
        tokens: [
          { text: '邻铺的叔叔分享了刚剥好的橘子，大家天南海北地聊着。清晨推开窗帘看到日出时，我觉得慢一点出发，其实能看见更多风景。' },
        ],
        pinyin: 'Línpù de shūshu fēnxiǎng le gāng bōhǎo de júzi, dàjiā tiānnánhǎiběi de liáozhe. Qīngchén tuīkāi chuānglián kàndào rìchū shí, wǒ juéde màn yìdiǎn chūfā, qíshí néng kànjiàn gèng duō fēngjǐng.',
        en: 'A friendly passenger shared freshly peeled tangerines as we chatted about life. Watching sunrise through the train window, I realized traveling slower reveals so much more.',
      },
    ],
    quiz: [
      {
        question: 'What did the neighboring passenger share?',
        options: ['Freshly peeled tangerines (刚剥好的橘子)', 'Instant noodles', 'Postcards'],
        correctIndex: 0,
        explanation: '邻铺的叔叔分享了刚剥好的橘子.',
      },
    ],
  },
];
