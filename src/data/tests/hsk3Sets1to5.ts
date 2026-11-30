import { HskTestSet } from '../../types';
import { createTestBuilders } from './builders';

const { tfListen, dlgListen, respListen, tfRead, blankRead, compRead } = createTestBuilders(3);

export const HSK3_SETS_1_TO_5: HskTestSet[] = [
  // =========================================================================
  // HSK 3 · SET 1: 把 Sentences & Everyday Tasks (“把”字句与日常)
  // =========================================================================
  {
    id: 'hsk3-set-1',
    setNumber: 1,
    hskLevel: 3,
    titleZh: '第一套：“把”字句与日常',
    titleEn: 'Set 1: 把 Sentences & Daily Actions',
    focusTag: 'Grammar · 把 / 拿错 / 放好 / 忘记',
    estimatedMinutes: 20,
    questions: [
      tfListen(
        1, 1,
        { kind: 'scene', key: 'cafe-2', caption: 'Girl puzzled holding the wrong coffee' },
        '糟糕，我好像把你的冰美式拿错了！', 'Zāogāo, wǒ hǎoxiàng bǎ nǐ de bīngměishì nácuò le!', 'Oh no, I think I grabbed your iced Americano by mistake!',
        true,
        '把你的冰美式拿错了 matches the puzzled girl holding the wrong coffee cup.'
      ),
      tfListen(
        1, 2,
        { kind: 'scene', key: 'rain-2', caption: 'Girl checking her backpack' },
        '出发前，她仔细把钱包和伞放进了书包。', 'Chūfā qián, tā zǐxì bǎ qiánbāo hé sǎn fàngjìnle shūbāo.', 'Before leaving, she carefully packed her wallet and umbrella into her backpack.',
        true,
        '放进书包 (putting items into the backpack) matches checking her backpack.'
      ),
      tfListen(
        1, 3,
        { kind: 'kawaii', key: 'laptop', caption: 'Laptop computer' },
        '他把那匹棕色的马牵回了草地上。', 'Tā bǎ nà pǐ zōngsè de mǎ qiānhuíle cǎodì shàng.', 'He led the brown horse back onto the meadow.',
        false,
        'Leading a horse back to a meadow contradicts the laptop illustration.'
      ),
      dlgListen(
        1, 4,
        { zh: '你把客厅的空调关了吗？我们要出门三天呢。', pinyin: 'Nǐ bǎ kètīng de kōngtiáo guān le ma? Wǒmen yào chūmén sān tiān ne.', en: 'Did you turn off the living room AC? We’re going away for three days.' },
        { zh: '放心吧，空调和电灯我都检查过，全关好了。', pinyin: 'Fàngxīn ba, kōngtiáo hé diàndēng wǒ dōu jiǎncháguo, quán guānhǎo le.', en: 'Don’t worry—I checked both the AC and lights, all turned off properly.' },
        '客厅的空调现在开着吗？', 'Kètīng de kōngtiáo xiànzài kāizhe ma?', 'Is the living room AC currently on?',
        [['已经关好了', 'yǐjīng guānhǎo le', 'Already turned off'], ['还开着', 'hái kāizhe', 'Still on'], ['坏掉了', 'huàidiào le', 'Broken']],
        0,
        '空调和电灯我都检查过，全关好了.'
      ),
      dlgListen(
        1, 5,
        { zh: '不好意思，我把借你的那本书忘在办公室了。', pinyin: 'Bù hǎoyìsi, wǒ bǎ jiè nǐ de nà běn shū wàng zài bàngōngshì le.', en: 'Sorry, I left the book I borrowed from you at the office.' },
        { zh: '没关系，我不急着看，下周带过来就行。', pinyin: 'Méi guānxi, wǒ bù jízhe kàn, xiàzhōu dài guòlái jiù xíng.', en: 'No worries, I’m in no rush—just bring it next week.' },
        '那本书现在在哪儿？', 'Nà běn shū xiànzài zài nǎr?', 'Where is the book right now?',
        [['在办公室', 'zài bàngōngshì', 'At the office'], ['在家里', 'zài jiālǐ', 'At home'], ['在图书馆', 'zài túshūguǎn', 'At the library']],
        0,
        '忘在办公室了 = left at the office.'
      ),
      dlgListen(
        1, 6,
        { zh: '请把这些刚洗好的水果端到餐桌上去。', pinyin: 'Qǐng bǎ zhèxiē gāng xǐhǎo de shuǐguǒ duāndào cānzhuō shàng qù.', en: 'Please carry this freshly washed fruit over to the dining table.' },
        { zh: '好的，我顺便把碗筷也摆好。', pinyin: 'Hǎo de, wǒ shùnbiàn bǎ wǎnkuài yě bǎihǎo.', en: 'Sure, I’ll set out the bowls and chopsticks at the same time.' },
        '说话人除了端水果，还会做什么？', 'Shuōhuàrén chúle duān shuǐguǒ, hái huì zuò shénme?', 'Besides carrying the fruit, what else will B do?',
        [['把碗筷摆好', 'bǎ wǎnkuài bǎihǎo', 'Set out bowls & chopsticks'], ['去买饮料', 'qù mǎi yǐnliào', 'Buy drinks'], ['去洗水果', 'qù xǐ shuǐguǒ', 'Wash the fruit']],
        0,
        '顺便把碗筷也摆好 = also set out the bowls and chopsticks.'
      ),
      dlgListen(
        1, 7,
        { zh: '你怎么把头发剪得这么短？差点儿没认出你！', pinyin: 'Nǐ zěnme bǎ tóufa jiǎn de zhème duǎn? Chàdiǎnr méi rènchū nǐ!', en: 'Why did you cut your hair so short? I almost didn’t recognize you!' },
        { zh: '夏天太热了，剪短一点儿洗头发方便多了。', pinyin: 'Xiàtiān tài rè le, jiǎnduǎn yìdiǎnr xǐ tóufa fāngbiàn duō le.', en: 'Summer is too hot—shorter hair is way easier to wash.' },
        '她为什么把头发剪短了？', 'Tā wèishénme bǎ tóufa jiǎnduǎn le?', 'Why did she cut her hair short?',
        [['夏天热，洗头方便', 'xiàtiān rè, xǐtóu fāngbiàn', 'Hot summer & easier to wash'], ['工作要求', 'gōngzuò yāoqiú', 'Job requirement'], ['准备演戏', 'zhǔnbèi yǎnxì', 'For acting']],
        0,
        '夏天太热了，剪短一点儿洗头发方便多了.'
      ),
      respListen(
        1, 8,
        '出门前一定要记得把垃圾顺手带下楼。', 'Chūmén qián yídìng yào jìde bǎ lājī shùnshǒu dài xiàlóu.', 'Be sure to take the trash downstairs on your way out.',
        '这句话是在嘱咐什么？', 'Zhè jù huà shì zài zhǔfù shénme?', 'What is this sentence reminding someone to do?',
        [['出门时带走垃圾', 'chūmén shí dàizǒu lājī', 'Take out the trash when leaving'], ['记得锁窗户', 'jìde suǒ chuānghu', 'Lock the windows'], ['别忘带钥匙', 'bié wàng dài yàoshi', 'Bring keys']],
        0,
        '把垃圾顺手带下楼 = carry the trash downstairs on your way out.'
      ),
      respListen(
        1, 9,
        '糟糕，刚才手机掉在地上，屏幕被摔裂了。', 'Zāogāo, gāngcái shǒujī diào zài dìshàng, píngmù bèi shuāiliè le.', 'Oh no, my phone just dropped on the floor and the screen cracked.',
        '手机怎么了？', 'Shǒujī zěnme le?', 'What happened to the phone?',
        [['屏幕摔裂了', 'píngmù shuāiliè le', 'The screen cracked'], ['电池充满了', 'diànchí chōngmǎn le', 'Battery fully charged'], ['被偷走了', 'bèi tōuzǒu le', 'Stolen']],
        0,
        '屏幕被摔裂了 = screen got cracked from dropping.'
      ),
      respListen(
        1, 10,
        '我已经把今天的会议记录整理好发到群里了。', 'Wǒ yǐjīng bǎ jīntiān de huìyì jìlù zhěnglǐhǎo fādào qúnlǐ le.', 'I’ve already organized today’s meeting notes and sent them to the group chat.',
        '会议记录现在处理好了吗？', 'Huìyì jìlù xiànzài chǔlǐhǎo le ma?', 'Are the meeting notes done?',
        [['已经整理并发到群里了', 'yǐjīng zhěnglǐ bìng fādào qúnlǐ le', 'Organized and sent to group'], ['还没开始写', 'hái méi kāishǐ xiě', 'Not started yet'], ['弄丢了', 'nòngdiū le', 'Lost them']],
        0,
        '整理好发到群里了 = neatly organized and shared.'
      ),
      tfRead(
        1, 11,
        { kind: 'kawaii', key: 'house', caption: 'Tidy house' },
        '搬进新家后，他们花了一整天把房间收拾得干干净净。', 'Bānjìn xīnjiā hòu, tāmen huāle yì zhěng tiān bǎ fángjiān shōushi de gāngānjìngjìng.',
        true,
        '搬进新家、把房间收拾干净 matches the house illustration.'
      ),
      tfRead(
        1, 12,
        { kind: 'kawaii', key: 'book', caption: 'Open book' },
        '她把看过的杂志整齐地放回了书架上。', 'Tā bǎ kànguo de zázhì zhěngqí de fànghuíle shūjià shàng.',
        true,
        'Books/magazines on a shelf matches the book illustration.'
      ),
      tfRead(
        1, 13,
        { kind: 'kawaii', key: 'plane', caption: 'Airplane flying' },
        '他把刚买回来的鲜花插进了花瓶里。', 'Tā bǎ gāng mǎi huílái de xiānhuā chājìnle huāpíng lǐ.',
        false,
        'Putting flowers in a vase contradicts the flying airplane visual.'
      ),
      blankRead(
        1, 14,
        '请___护照和登机牌拿在手里，前面要安检了。', 'Qǐng ___ hùzhào hé dēngjīpái ná zài shǒulǐ, qiánmiàn yào ānjiǎn le.',
        [['把', 'bǎ'], ['被', 'bèi'], ['比', 'bǐ'], ['离', 'lí']],
        0,
        '把 + Object + Verb + Result/Location (把护照拿在手里) focuses on handling a specific object.'
      ),
      blankRead(
        1, 15,
        '蛋糕已经___小猫偷偷吃掉了一半！', 'Dàngāo yǐjīng ___ xiǎomāo tōutōu chīdiàole yíbàn!',
        [['被', 'bèi'], ['把', 'bǎ'], ['给', 'gěi'], ['对', 'duì']],
        0,
        'Passive voice 被 (bèi) marks the cake being eaten by the kitten.'
      ),
      blankRead(
        1, 16,
        '刚才跑得太快，我___把水杯碰倒了。', 'Gāngcái pǎo de tài kuài, wǒ ___ bǎ shuǐbēi pèngdǎo le.',
        [['差点儿', 'chàdiǎnr'], ['已经', 'yǐjīng'], ['从来', 'cónglái'], ['一直', 'yìzhí']],
        0,
        '差点儿 + Verb (“almost / narrowly avoided”) describes a close call.'
      ),
      blankRead(
        1, 17,
        '你把桌子上的纸拿___吧，我要擦桌子。', 'Nǐ bǎ zhuōzi shàng de zhǐ ná ___ ba, wǒ yào cā zhuōzi.',
        [['走', 'zǒu'], ['在', 'zài'], ['过', 'guo'], ['着', 'zhe']],
        0,
        '拿走 (názǒu, “take away”) provides the required resultative complement in a 把 sentence.'
      ),
      compRead(
        1, 18,
        '小王平时有点儿粗心，经常把雨伞忘在地铁上。后来他买了一把亮黄色的伞，显眼极了，再也没丢过。',
        'Xiǎo Wáng píngshí yǒudiǎnr cūxīn, jīngcháng bǎ yǔsǎn wàng zài dìtiě shàng. Hòulái tā mǎile yì bǎ liànghuángsè de sǎn, xiǎnyǎn jíle, zài yě méi diūguo.',
        '为什么小王后来没再丢过伞？', 'Wèishénme Xiǎo Wáng hòulái méi zài diūguo sǎn?', 'Why didn’t Xiao Wang lose his umbrella anymore?',
        [['亮黄色很显眼', 'liànghuángsè hěn xiǎnyǎn', 'The bright yellow color stands out'], ['他不坐地铁了', 'tā bú zuò dìtiě le', 'Stopped taking the subway'], ['下雨不出门', 'xiàyǔ bù chūmén', 'Stayed indoors on rainy days']],
        0,
        '买了一把亮黄色的伞，显眼极了 = bright yellow made it hard to overlook.'
      ),
      compRead(
        1, 19,
        '为了保护眼睛，他把电脑屏幕的亮度调低了一些，而且每工作一小时就站起来远眺五分钟。',
        'Wèile bǎohù yǎnjing, tā bǎ diànnǎo píngmù de liàngdù tiáodīle yìxiē, érqiě měi gōngzuò yì xiǎoshí jiù zhàn qǐlái yuǎntiào wǔ fēnzhōng.',
        '他每工作一小时会怎么做？', 'Tā měi gōngzuò yì xiǎoshí huì zěnme zuò?', 'What does he do after every hour of work?',
        [['站起来远眺五分钟', 'zhàn qǐlái yuǎntiào wǔ fēnzhōng', 'Stands up and looks into the distance for 5 min'], ['喝一杯咖啡', 'hē yì bēi kāfēi', 'Drinks a cup of coffee'], ['睡半小时午觉', 'shuì bàn xiǎoshí wǔjiào', 'Takes a 30-min nap']],
        0,
        '每工作一小时就站起来远眺五分钟.'
      ),
      compRead(
        1, 20,
        'A：我的护照明明放抽屉里了，怎么找不到了？\nB：你别慌，昨天办理签证时是不是装进蓝色文件夹里了？',
        'A: Wǒ de hùzhào míngmíng fàng chōuti lǐ le, zěnme zhǎobúdào le?\nB: Nǐ bié huāng, zuótiān bànlǐ qiānzhèng shí shìbúshì zhuāngjìn lánsè wénjiànjiā lǐ le?',
        'B猜测护照可能在哪儿？', 'B cāicè hùzhào kěnéng zài nǎr?', 'Where does B guess the passport might be?',
        [['蓝色文件夹里', 'lánsè wénjiànjiā lǐ', 'In the blue folder'], ['客厅沙发上', 'kètīng shāfā shàng', 'On the sofa'], ['行李箱外面', 'xínglixiāng wàimiàn', 'Outside the suitcase']],
        0,
        '是不是装进蓝色文件夹里了？ = maybe tucked into the blue folder.'
      ),
    ],
  },

  // =========================================================================
  // HSK 3 · SET 2: Comparisons, Opinions & Choices (比较与看法)
  // =========================================================================
  {
    id: 'hsk3-set-2',
    setNumber: 2,
    hskLevel: 3,
    titleZh: '第二套：比较与看法',
    titleEn: 'Set 2: Comparisons, Opinions & Choices',
    focusTag: 'Opinions · 除了…以外 / 越…越… / 差不多',
    estimatedMinutes: 20,
    questions: [
      tfListen(
        2, 1,
        { kind: 'kawaii', key: 'scale', caption: 'Comparison balance scale' },
        '这两套房子的面积差不多，不过南边那套采光更好。', 'Zhè liǎng tào fángzi de miànjī chàbuduō, búguò nánbiān nà tào cǎiguāng gèng hǎo.', 'These two apartments have roughly the same size, though the south one gets better light.',
        true,
        'Comparing two options evenly matches the comparison scale illustration.'
      ),
      tfListen(
        2, 2,
        { kind: 'kawaii', key: 'music', caption: 'Music notes' },
        '这首歌我越听越喜欢，旋律特别温柔。', 'Zhè shǒu gē wǒ yuè tīng yuè xǐhuan, xuánlǜ tèbié wēnróu.', 'The more I listen to this song, the more I like it—its melody is so gentle.',
        true,
        '这首歌、旋律 (song and melody) matches the musical notes illustration.'
      ),
      tfListen(
        2, 3,
        { kind: 'kawaii', key: 'clock', caption: 'Clock face' },
        '除了苹果以外，她还买了香蕉和葡萄。', 'Chúle píngguǒ yǐwài, tā hái mǎile xiāngjiāo hé pútáo.', 'Besides apples, she also bought bananas and grapes.',
        false,
        'Buying apples, bananas, and grapes contradicts the clock illustration.'
      ),
      dlgListen(
        2, 4,
        { zh: '你觉得坐高铁去西安好，还是坐飞机好？', pinyin: 'Nǐ juéde zuò gāotiě qù Xī’ān hǎo, háishi zuò fēijī hǎo?', en: 'Do you think taking high-speed rail or flying to Xi’an is better?' },
        { zh: '我觉得高铁更省心，不用提前两小时到机场，而且准点率高。', pinyin: 'Wǒ juéde gāotiě gèng shěngxīn, búyòng tíqián liǎng xiǎoshí dào jīchǎng, érqiě zhǔndiǎnlǜ gāo.', en: 'High-speed rail is less hassle—no arriving 2 hours early, plus it’s punctual.' },
        '他更推荐哪种出行方式？', 'Tā gèng tuījiàn nǎ zhǒng chūxíng fāngshì?', 'Which travel mode does he prefer?',
        [['坐高铁', 'zuò gāotiě', 'High-speed rail'], ['坐飞机', 'zuò fēijī', 'Airplane'], ['开私家车', 'kāi sījiāchē', 'Driving a car']],
        0,
        '高铁更省心、准点率高 = recommends high-speed rail.'
      ),
      dlgListen(
        2, 5,
        { zh: '你们班除了你以外，还有谁会说日语？', pinyin: 'Nǐmen bān chúle nǐ yǐwài, hái yǒu shéi huì shuō Rìyǔ?', en: 'In your class besides you, who else speaks Japanese?' },
        { zh: '还有班长林雪，她在东京留学过两年。', pinyin: 'Hái yǒu bānzhǎng Lín Xuě, tā zài Dōngjīng liúxuéguo liǎng nián.', en: 'Also class monitor Lin Xue—she studied abroad in Tokyo for two years.' },
        '关于林雪，下面哪项是对的？', 'Guānyú Lín Xuě, xiàmiàn nǎ xiàng shì duì de?', 'Which statement about Lin Xue is true?',
        [['会说日语', 'huì shuō Rìyǔ', 'Speaks Japanese'], ['没出过国', 'méi chūguo guó', 'Never went abroad'], ['是英语老师', 'shì Yīngyǔ lǎoshī', 'English teacher']],
        0,
        '还有班长林雪会说日语，在东京留学过两年.'
      ),
      dlgListen(
        2, 6,
        { zh: '最近看你画画越来越有专业水平了！', pinyin: 'Zuìjìn kàn nǐ huàhuà yuèláiyuè yǒu zhuānyè shuǐpíng le!', en: 'Lately your drawing looks more and more professional!' },
        { zh: '谢谢夸奖！其实每天画一张速写，慢慢就找到手感了。', pinyin: 'Xièxie kuājiǎng! Qíshí měitiān huà yì zhāng sùxiě, mànmàn jiù zhǎodào shǒugǎn le.', en: 'Thanks! Sketching once every day gradually helped me get the feel for it.' },
        '他的画画水平为什么提高得快？', 'Tā de huàhuà shuǐpíng wèishénme tígāo de kuài?', 'Why did his drawing improve?',
        [['每天坚持画速写', 'měitiān jiānchí huà sùxiě', 'Sketches every day'], ['买了最贵的笔', 'mǎile zuì guì de bǐ', 'Bought the priciest pen'], ['天生就会', 'tiānshēng jiù huì', 'Born knowing how']],
        0,
        '每天画一张速写，慢慢就找到手感了.'
      ),
      dlgListen(
        2, 7,
        { zh: '这部新上映的动画片，你觉得跟第一部比怎么样？', pinyin: 'Zhè bù xīn shàngyìng de dònghuàpiàn, nǐ juéde gēn dì-yī bù bǐ zěnmeyàng?', en: 'How does this newly released animated film compare to the first one?' },
        { zh: '画面更精致了，但故事节奏没有第一部紧凑。', pinyin: 'Huàmiàn gèng jīngzhì le, dàn gùshi jiézòu méiyǒu dì-yī bù jǐncòu.', en: 'The visuals are finer, but the pacing isn’t as tight as the first.' },
        '他对新电影的评价是什么？', 'Tā duì xīn diànyǐng de píngjià shì shénme?', 'What is his review of the new film?',
        [['画面更好，故事稍弱', 'huàmiàn gèng hǎo, gùshi shāo ruò', 'Better art, slightly weaker pacing'], ['全面超过第一部', 'quánmiàn chāoguò dì-yī bù', 'Better in every way'], ['完全看不懂', 'wánquán kànbùdǒng', 'Totally incomprehensible']],
        0,
        '画面更精致了，但故事节奏没有第一部紧凑.'
      ),
      respListen(
        2, 8,
        '除了周三下午有实验课以外，我其他时间都可以。', 'Chúle Zhōusān xiàwǔ yǒu shíyànkè yǐwài, wǒ qítā shíjiān dōu kěyǐ.', 'Except for Wednesday afternoon’s lab class, I’m free any other time.',
        '他什么时候没空？', 'Tā shénme shíhou méikòng?', 'When is he busy?',
        [['周三下午', 'Zhōusān xiàwǔ', 'Wednesday afternoon'], ['周一上午', 'Zhōuyī shàngwǔ', 'Monday morning'], ['周五晚上', 'Zhōuwǔ wǎnshang', 'Friday evening']],
        0,
        '除了…以外，…都… excludes Wednesday afternoon.'
      ),
      respListen(
        2, 9,
        '与其在家发呆，不如去图书馆看两本书。', 'Yǔqí zài jiā fādāi, bùrú qù túshūguǎn kàn liǎng běn shū.', 'Rather than zoning out at home, it’s better to read a couple books at the library.',
        '说话人更倾向于做什么？', 'Shuōhuàrén gèng qīngxiàng yú zuò shénme?', 'What does the speaker prefer to do?',
        [['去图书馆看书', 'qù túshūguǎn kànshū', 'Read at the library'], ['在家发呆', 'zài jiā fādāi', 'Zone out at home'], ['去商场逛街', 'qù shāngchǎng guàngjiē', 'Shop at the mall']],
        0,
        '与其 A，不如 B favors option B (going to the library).'
      ),
      respListen(
        2, 10,
        '这座城市的春天越来越短，好像一眨眼就到了夏天。', 'Zhè zuò chéngshì de chūntiān yuèláiyuè duǎn, hǎoxiàng yì zhǎyǎn jiù dàole xiàtiān.', 'Spring in this city is getting shorter and shorter—summer arrives in a blink.',
        '说话人对这座城市春天的感受是：', 'Shuōhuàrén duì zhè zuò chéngshì chūntiān de gǎnshòu shì:', 'How does the speaker feel about spring here?',
        [['越来越短', 'yuèláiyuè duǎn', 'Getting shorter and shorter'], ['越来越冷', 'yuèláiyuè lěng', 'Getting colder'], ['长达半年', 'chángdá bànnián', 'Lasts half a year']],
        0,
        '越来越短 = getting shorter and shorter.'
      ),
      tfRead(
        2, 11,
        { kind: 'kawaii', key: 'idea', caption: 'Lightbulb idea' },
        '大家各抒己见，最后一致同意采用这个方案。', 'Dàjiā gèshūjǐjiàn, zuìhòu yízhì tóngyì cǎiyòng zhège fāng’àn.',
        true,
        'Brainstorming and agreeing on a plan/idea matches the lightbulb illustration.'
      ),
      tfRead(
        2, 12,
        { kind: 'kawaii', key: 'speech', caption: 'Dialogue bubbles' },
        '关于去哪儿聚餐，两个人讨论了半天也没决定好。', 'Guānyú qù nǎr jùcān, liǎng ge rén tǎolùnle bàntiān yě méi juédìnghǎo.',
        true,
        'Two people discussing options matches the conversation bubbles visual.'
      ),
      tfRead(
        2, 13,
        { kind: 'kawaii', key: 'hospital', caption: 'Hospital building' },
        '这家书店的英文书比那家多得多。', 'Zhè jiā shūdiàn de Yīngwén shū bǐ nà jiā duō de duō.',
        false,
        'Comparing bookstores contradicts the hospital building illustration.'
      ),
      blankRead(
        2, 14,
        '___中文以外，她还会说流利的法语和英语。', '___ Zhōngwén yǐwài, tā hái huì shuō liúlì de Fǎyǔ hé Yīngyǔ.',
        [['除了', 'chúle'], ['因为', 'yīnwèi'], ['虽然', 'suīrán'], ['只要', 'zhǐyào']],
        0,
        '除了 A 以外，还… (“in addition to A, also …”) is a classic HSK 3 construction.'
      ),
      blankRead(
        2, 15,
        '汉语___学___有意思，尤其是汉字背后的故事。', 'Hànyǔ ___ xué ___ yǒuyìsi, yóuqí shì Hànzì bèihòu de gùshi.',
        [['越…越', 'yuè…yuè'], ['既…又', 'jì…yòu'], ['一边…一边', 'yìbiān…yìbiān'], ['不是…而是', 'búshì…érshì']],
        0,
        '越 A 越 B (“the more A, the more B”) expresses progressive change.'
      ),
      blankRead(
        2, 16,
        '今天的温度跟昨天___，都在二十五度左右。', 'Jīntiān de wēndù gēn zuótiān ___, dōu zài èrshíwǔ dù zuǒyòu.',
        [['差不多', 'chàbuduō'], ['越来越', 'yuèláiyuè'], ['几乎不', 'jīhū bù'], ['从来没', 'cónglái méi']],
        0,
        'A 跟 B 差不多 (“A and B are about the same”) fits “both around 25°C.”'
      ),
      blankRead(
        2, 17,
        '我___觉得这个设计挺简约的，看着很舒服。', 'Wǒ ___ juéde zhège shèjì tǐng jiǎnyuē de, kànzhe hěn shūfu.',
        [['个人', 'gèrén'], ['一直', 'yìzhí'], ['刚才', 'gāngcái'], ['马上', 'mǎshàng']],
        0,
        '我个人觉得 (“Personally I think …”) naturally frames a subjective opinion.'
      ),
      compRead(
        2, 18,
        '大城市虽然机会多、交通方便，但生活节奏快、压力大；小城市节奏慢、房租低，生活更轻松。',
        'Dà chéngshì suīrán jīhuì duō, jiāotōng fāngbiàn, dàn shēnghuó jiézòu kuài, yālì dà; xiǎo chéngshì jiézòu màn, fángzū dī, shēnghuó gèng qīngsōng.',
        '根据这段话，小城市有什么优点？', 'Gēnjù zhè duàn huà, xiǎo chéngshì yǒu shénme yōudiǎn?', 'According to the text, what is an advantage of smaller cities?',
        [['节奏慢、房租低', 'jiézòu màn, fángzū dī', 'Slower pace & lower rent'], ['工作机会最多', 'gōngzuò jīhuì zuì duō', 'Most job opportunities'], ['地铁线路最多', 'dìtiě xiànlù zuì duō', 'Most subway lines']],
        0,
        '小城市节奏慢、房租低，生活更轻松.'
      ),
      compRead(
        2, 19,
        '读纸质书翻页很有仪式感，但外出旅行时电子书更轻便，一台设备就能装几百本书。',
        'Dú zhǐzhìshū fānyè hěn yǒu yíshìgǎn, dàn wàichū lǚxíng shí diànzǐshū gèng qīngbiàn, yì tái shèbèi jiù néng zhuāng jǐbǎi běn shū.',
        '外出旅行时为什么电子书更方便？', 'Wàichū lǚxíng shí wèishénme diànzǐshū gèng fāngbiàn?', 'Why are e-books handier when traveling?',
        [['轻便且容量大', 'qīngbiàn qiě róngliàng dà', 'Lightweight and holds hundreds of books'], ['不用充电', 'búyòng chōngdiàn', 'Needs no charging'], ['翻页声音大', 'fānyè shēngyīn dà', 'Louder page turns']],
        0,
        '电子书更轻便，一台设备就能装几百本书.'
      ),
      compRead(
        2, 20,
        'A：你更喜欢早起学习还是熬夜学习？\nB：我早上头脑最清醒，效率比晚上高一倍。',
        'A: Nǐ gèng xǐhuan zǎoqǐ xuéxí háishi áoyè xuéxí?\nB: Wǒ zǎoshang tóunǎo zuì qīngxǐng, xiàolǜ bǐ wǎnshang gāo yíbèi.',
        'B更适合什么时候学习？', 'B gèng shìhé shénme shíhou xuéxí?', 'When does B study best?',
        [['早上', 'zǎoshang', 'Morning'], ['半夜', 'bànyè', 'Midnight'], ['饭后立刻', 'fànhòu lìkè', 'Right after meals']],
        0,
        '早上头脑最清醒，效率比晚上高一倍 = mornings are twice as efficient.'
      ),
    ],
  },

  // =========================================================================
  // HSK 3 · SET 3: Cause, Effect & Conditions (逻辑与条件)
  // =========================================================================
  {
    id: 'hsk3-set-3',
    setNumber: 3,
    hskLevel: 3,
    titleZh: '第三套：逻辑与条件',
    titleEn: 'Set 3: Cause, Effect & Conditions',
    focusTag: 'Logic · 如果…就 / 只要…就 / 不但…而且',
    estimatedMinutes: 20,
    questions: [
      tfListen(
        3, 1,
        { kind: 'scene', key: 'rain-1', caption: 'Girl feeling raindrops' },
        '如果明天不下雨，我们就按原计划去植物园拍照。', 'Rúguǒ míngtiān bú xiàyǔ, wǒmen jiù àn yuán jìhuà qù zhíwùyuán pāizhào.', 'If it doesn’t rain tomorrow, we’ll visit the botanical garden as planned.',
        true,
        'Rain conditional matches the raindrops illustration.'
      ),
      tfListen(
        3, 2,
        { kind: 'kawaii', key: 'sport', caption: 'Running athlete' },
        '只要每天坚持锻炼，体质就会慢慢变好。', 'Zhǐyào měitiān jiānchí duànliàn, tǐzhì jiù huì mànmàn biànhǎo.', 'As long as you exercise every day, your fitness will steadily improve.',
        true,
        '坚持锻炼 (consistent exercise) matches the sport/running illustration.'
      ),
      tfListen(
        3, 3,
        { kind: 'kawaii', key: 'money', caption: 'Wallet and coins' },
        '因为昨晚下雪了，所以山顶一片雪白。', 'Yīnwèi zuówǎn xiàxuě le, suǒyǐ shāndǐng yípiàn xuěbái.', 'Because it snowed last night, the mountaintop is pure white.',
        false,
        'Snowy mountaintop does not match the wallet/coins visual.'
      ),
      dlgListen(
        3, 4,
        { zh: '要是明天早上八点前赶不到火车站怎么办？', pinyin: 'Yàoshi míngtiān zǎoshang bā diǎn qián gǎnbúdào huǒchēzhàn zěnme bàn?', en: 'What if we can’t reach the train station before 8 AM tomorrow?' },
        { zh: '别担心，如果错过了这趟车，还可以免费改签下一趟。', pinyin: 'Bié dānxīn, rúguǒ cuòguòle zhè tàng chē, hái kěyǐ miǎnfèi gǎiqiān xià yí tàng.', en: 'Don’t worry—if we miss this train, we can reschedule onto the next one for free.' },
        '如果错过火车可以怎么办？', 'Rúguǒ cuòguò huǒchē kěyǐ zěnme bàn?', 'What can they do if they miss the train?',
        [['免费改签下一趟', 'miǎnfèi gǎiqiān xià yí tàng', 'Reschedule to the next train free'], ['只能取消旅行', 'zhǐnéng qǔxiāo lǚxíng', 'Must cancel the trip'], ['坐船去', 'zuòchuán qù', 'Take a boat']],
        0,
        '可以免费改签下一趟 = change ticket to the next train for free.'
      ),
      dlgListen(
        3, 5,
        { zh: '你不是答应陪我去看展览吗？怎么临时取消了？', pinyin: 'Nǐ búshì dāying péi wǒ qù kàn zhǎnlǎn ma? Zěnme línshí qǔxiāo le?', en: 'Didn’t you promise to see the exhibition with me? Why cancel last minute?' },
        { zh: '实在抱歉，家里水管突然漏水，我必须等维修师傅过来。', pinyin: 'Shízài bàoqiàn, jiālǐ shuǐguǎn tūrán lòushuǐ, wǒ bìxū děng wéixiū shīfu guòlái.', en: 'So sorry—a water pipe suddenly leaked at home, so I must wait for the plumber.' },
        '他为什么临时取消了约定？', 'Tā wèishénme línshí qǔxiāo le yuēdìng?', 'Why did he cancel the plan last minute?',
        [['家里水管漏水', 'jiālǐ shuǐguǎn lòushuǐ', 'A water pipe leaked at home'], ['忘买门票了', 'wàng mǎi ménpiào le', 'Forgot to buy tickets'], ['睡过头了', 'shuìguòtóu le', 'Overslept']],
        0,
        '家里水管突然漏水，必须等维修师傅.'
      ),
      dlgListen(
        3, 6,
        { zh: '这个新软件不但能翻译，而且还能纠正发音！', pinyin: 'Zhège xīn ruǎnjiàn búdàn néng fānyì, érqiě hái néng jiūzhèng fāyīn!', en: 'This new app can not only translate, it also corrects pronunciation!' },
        { zh: '听起来真实用，快把名字发给我下载一个。', pinyin: 'Tīng qǐlái zhēn shíyòng, kuài bǎ míngzi fāgěi wǒ xiàzǎi yí ge.', en: 'Sounds super useful—send me the name so I can download it!' },
        '这个软件除了翻译，还有什么功能？', 'Zhège ruǎnjiàn chúle fānyì, hái yǒu shénme gōngnéng?', 'Besides translating, what else does this app do?',
        [['纠正发音', 'jiūzhèng fāyīn', 'Corrects pronunciation'], ['订外卖', 'dìng wàimài', 'Orders takeout'], ['修照片', 'xiū zhàopiàn', 'Edits photos']],
        0,
        '而且还能纠正发音 = also corrects pronunciation.'
      ),
      dlgListen(
        3, 7,
        { zh: '只要你提前一周预约，就能免费参观这座古建筑。', pinyin: 'Zhǐyào nǐ tíqián yì zhōu yùyuē, jiù néng miǎnfèi cānguān zhè zuò gǔ jiànzhù.', en: 'As long as you book a week ahead, you can visit this historic building for free.' },
        { zh: '那我现在就在手机上预约下周六的名额。', pinyin: 'Nà wǒ xiànzài jiù zài shǒujī shàng yùyuē xià Zhōuliù de míng’é.', en: 'Then I’ll book a spot for next Saturday on my phone right now.' },
        '免费参观这座古建筑的条件是什么？', 'Miǎnfèi cānguān zhè zuò gǔ jiànzhù de tiáojiàn shì shénme?', 'What is required for free admission?',
        [['提前一周预约', 'tíqián yì zhōu yùyuē', 'Book one week in advance'], ['必须是学生', 'bìxū shì xuésheng', 'Must be a student'], ['早上五点排队', 'zǎoshang wǔ diǎn páiduì', 'Queue at 5 AM']],
        0,
        '只要提前一周预约，就能免费参观.'
      ),
      respListen(
        3, 8,
        '既然大家意见都一致，那我们就这么定了吧。', 'Jìrán dàjiā yìjiàn dōu yízhì, nà wǒmen jiù zhème dìng le ba.', 'Since everyone agrees, let’s settle on this plan then.',
        '这句话表明现在的结果是什么？', 'Zhè jù huà biǎomíng xiànzài de jiéguǒ shì shénme?', 'What outcome does this indicate?',
        [['已经达成决定', 'yǐjīng dáchéng juédìng', 'Decision reached'], ['还在争吵', 'hái zài zhēngchǎo', 'Still arguing'], ['推迟到明年', 'tuīchí dào míngnián', 'Postponed to next year']],
        0,
        '既然…，就… draws a conclusion from an established fact: settled!'
      ),
      respListen(
        3, 9,
        '无论遇到什么困难，他从不轻易放弃。', 'Wúlùn yùdào shénme kùnnan, tā cóngbù qīngyì fàngqì.', 'No matter what difficulties he faces, he never gives up easily.',
        '这句话夸奖他有什么品质？', 'Zhè jù huà kuājiǎng tā yǒu shénme pǐnzhì?', 'What trait is being praised?',
        [['坚持不放弃', 'jiānchí bú fàngqì', 'Perseverance'], ['特别幽默', 'tèbié yōumò', 'Great humor'], ['非常害羞', 'fēicháng hàixiū', 'Very shy']],
        0,
        '无论…都/从不… praises steadfast determination.'
      ),
      respListen(
        3, 10,
        '只有自己亲身经历过，才会真正明白其中的道理。', 'Zhǐyǒu zìjǐ qīnshēn jīnglìguo, cái huì zhēnzhèng míngbai qízhōng de dàolǐ.', 'Only by experiencing it yourself will you truly understand the lesson.',
        '这句话的意思接近于：', 'Zhè jù huà de yìsi jiējìn yú:', 'This sentence is closest in meaning to:',
        [['亲身经历才能真正懂得', 'qīnshēn jīnglì cáinéng zhēnzhèng dǒngde', 'Personal experience brings true understanding'], ['看书就够了', 'kànshū jiù gòu le', 'Reading alone is enough'], ['不需要思考', 'bù xūyào sīkǎo', 'No need to think']],
        0,
        '只有…才… states the necessary condition for true understanding.'
      ),
      tfRead(
        3, 11,
        { kind: 'kawaii', key: 'school', caption: 'School campus' },
        '因为新修了一座教学楼，所以学校看起来更宽敞了。', 'Yīnwèi xīn xiūle yí zuò jiàoxuélóu, suǒyǐ xuéxiào kàn qǐlái gèng kuānchang le.',
        true,
        '新修教学楼 (new school building) matches the school illustration.'
      ),
      tfRead(
        3, 12,
        { kind: 'kawaii', key: 'nature', caption: 'Forest trees & green hills' },
        '只有保护好森林和水源，我们的环境才会越来越美。', 'Zhǐyǒu bǎohùhǎo sēnlín hé shuǐyuán, wǒmen de huánjìng cái huì yuèláiyuè měi.',
        true,
        '森林和环境 (forests and environment) matches the nature scene.'
      ),
      tfRead(
        3, 13,
        { kind: 'scene', key: 'tale-noodles', caption: 'Girl with noodle bowl' },
        '如果明天股票涨价，他就打算买一台新相机。', 'Rúguǒ míngtiān gǔpiào zhǎngjià, tā jiù dǎsuàn mǎi yì tái xīn xiàngjī.',
        false,
        'Stocks and buying a camera do not match the steaming bowl of noodles.'
      ),
      blankRead(
        3, 14,
        '___你每天花十分钟复习，一个月后肯定会看到明显进步。', '___ nǐ měitiān huā shí fēnzhōng fùxí, yí ge yuè hòu kěndìng huì kàndào míngxiǎn jìnbù.',
        [['只要', 'zhǐyào'], ['只有', 'zhǐyǒu'], ['虽然', 'suīrán'], ['即使', 'jíshǐ']],
        0,
        '只要…，(就/肯定)… expresses a sufficient condition (“as long as …”). Note 只有 requires 才.'
      ),
      blankRead(
        3, 15,
        '这个公园___免费开放，___四季风景都非常迷人。', 'Zhège gōngyuán ___ miǎnfèi kāifàng, ___ sìjì fēngjǐng dōu fēicháng mírén.',
        [['不但…而且', 'búdàn…érqiě'], ['虽然…但是', 'suīrán…dànshì'], ['不是…就是', 'búshì…jiùshì'], ['只有…才', 'zhǐyǒu…cái']],
        0,
        '不但…而且… (“not only …, but also …”) joins two positive qualities.'
      ),
      blankRead(
        3, 16,
        '___你已经决定了出国留学，就应该早点儿准备语言考试。', '___ nǐ yǐjīng juédìngle chūguó liúxué, jiù yīnggāi zǎodiǎnr zhǔnbèi yǔyán kǎoshì.',
        [['既然', 'jìrán'], ['虽然', 'suīrán'], ['除非', 'chúfēi'], ['宁可', 'nìngkě']],
        0,
        '既然…，就… (“since [known fact], then …”) draws a logical next step.'
      ),
      blankRead(
        3, 17,
        '只有提前做好充分准备，考试时___不会紧张。', 'Zhǐyǒu tíqián zuòhǎo chōngfèn zhǔnbèi, kǎoshì shí ___ bú huì jǐnzhāng.',
        [['才', 'cái'], ['就', 'jiù'], ['也', 'yě'], ['还', 'hái']],
        0,
        '只有 (only if) ALWAYS pairs with 才 (cái) in formal/HSK 3 Chinese.'
      ),
      compRead(
        3, 18,
        '很多人认为早起很难，其实只要晚上提前半小时放下手机、按时睡觉，早上自然就能轻松醒来。',
        'Hěn duō rén rènwéi zǎoqǐ hěn nán, qíshí zhǐyào wǎnshang tíqián bàn xiǎoshí fàngxià shǒujī, ànshí shuìjiào, zǎoshang zìrán jiù néng qīngsōng xǐnglái.',
        '作者认为怎么做能让早起变容易？', 'Zuòzhě rènwéi zěnme zuò néng ràng zǎoqǐ biàn róngyì?', 'What does the author suggest to make waking up early easier?',
        [['睡前放下手机按时睡', 'shuìqián fàngxià shǒujī ànshí shuì', 'Put down phone early & sleep on time'], ['多定五个闹钟', 'duō dìng wǔ ge nàozhōng', 'Set 5 alarms'], ['晚上多喝咖啡', 'wǎnshang duō hē kāfēi', 'Drink coffee at night']],
        0,
        '提前半小时放下手机、按时睡觉.'
      ),
      compRead(
        3, 19,
        '因为台风临近，原定周六举行的户外音乐节改在室内体育馆举行，已购票的观众可凭原票入场。',
        'Yīnwèi táifēng línjìn, yuándìng Zhōuliù jǔxíng de hùwài yīnyuèjié gǎi zài shìnèi tǐyùguǎn jǔxíng, yǐ gòupiào de guānzhòng kě píng yuánpiào rùchǎng.',
        '关于这次音乐节，下面哪项是正确的？', 'Guānyú zhè cì yīnyuèjié, xiàmiàn nǎ xiàng shì zhèngquè de?', 'Which statement about the music festival is accurate?',
        [['改为室内举行，原票有效', 'gǎiwéi shìnèi jǔxíng, yuánpiào yǒuxiào', 'Moved indoors; original tickets valid'], ['已经彻底取消', 'yǐjīng chèdǐ qǔxiāo', 'Completely canceled'], ['需要重新买票', 'xūyào chóngxīn mǎipiào', 'Must buy new tickets']],
        0,
        '改在室内体育馆举行，已购票的观众可凭原票入场.'
      ),
      compRead(
        3, 20,
        'A：如果这次项目顺利完成，我们团队能放两天假吗？\nB：不仅放假，老板还说要请大家吃庆功宴呢！',
        'A: Rúguǒ zhè cì xiàngmù shùnlì wánchéng, wǒmen tuánduì néng fàng liǎng tiān jià ma?\nB: Bùjǐn fàngjià, lǎobǎn hái shuō yào qǐng dàjiā chī qìnggōngyàn ne!',
        '项目顺利完成后会有什么奖励？', 'Xiàngmù shùnlì wánchéng hòu huì yǒu shénme jiǎnglì?', 'What reward awaits if the project finishes smoothly?',
        [['放假并且吃庆功宴', 'fàngjià bìngqiě chī qìnggōngyàn', 'Time off plus a celebration dinner'], ['只放半天假', 'zhǐ fàng bàntiān jià', 'Only half a day off'], ['继续加班一周', 'jìxù jiābān yì zhōu', 'Another week of overtime']],
        0,
        '不仅放假，老板还说要请大家吃庆功宴.'
      ),
    ],
  },

  // =========================================================================
  // HSK 3 · SET 4: Workplace, Meetings & Projects (职场与沟通)
  // =========================================================================
  {
    id: 'hsk3-set-4',
    setNumber: 4,
    hskLevel: 3,
    titleZh: '第四套：职场与沟通',
    titleEn: 'Set 4: Workplace, Meetings & Projects',
    focusTag: 'Office · 安排 / 负责 / 解决 / 参加',
    estimatedMinutes: 20,
    questions: [
      tfListen(
        4, 1,
        { kind: 'kawaii', key: 'laptop', caption: 'Laptop workstation' },
        '为了明天的产品演示，她加班把PPT修改了好几遍。', 'Wèile míngtiān de chǎnpǐn yǎnshì, tā jiābān bǎ PPT xiūgǎile hǎo jǐ biàn.', 'For tomorrow’s product demo, she stayed late revising the slides several times.',
        true,
        'Working on a presentation on a laptop matches the workstation illustration.'
      ),
      tfListen(
        4, 2,
        { kind: 'kawaii', key: 'calendar', caption: 'Schedule calendar' },
        '秘书已经把下周的行程安排表发到了大家的邮箱。', 'Mìshū yǐjīng bǎ xiàzhōu de xíngchéng ānpáibiǎo fādàole dàjiā de yóuxiāng.', 'The assistant has already emailed next week’s schedule to everyone.',
        true,
        '行程安排表 (schedule) matches the calendar visual.'
      ),
      tfListen(
        4, 3,
        { kind: 'kawaii', key: 'doctor', caption: 'Doctor with stethoscope' },
        '市场部和设计部正在开会商量新广告方案。', 'Shìchǎngbù hé shèjìbù zhèngzài kāihuì shāngliang xīn guǎnggào fāng’àn.', 'Marketing and Design are meeting to discuss the new ad plan.',
        false,
        'Marketing & design ad meeting contradicts the doctor illustration.'
      ),
      dlgListen(
        4, 4,
        { zh: '周经理，下个月的交流会是由谁负责组织？', pinyin: 'Zhōu jīnglǐ, xià ge yuè de jiāoliúhuì shì yóu shéi fùzé zǔzhī?', en: 'Manager Zhou, who is in charge of organizing next month’s forum?' },
        { zh: '我安排了小刘负责场地，小陈负责联系嘉宾。', pinyin: 'Wǒ ānpáile Xiǎo Liú fùzé chǎngdì, Xiǎo Chén fùzé liánxì jiābīn.', en: 'I assigned Xiao Liu to the venue and Xiao Chen to guest outreach.' },
        '小陈负责哪项工作？', 'Xiǎo Chén fùzé nǎ xiàng gōngzuò?', 'What is Xiao Chen responsible for?',
        [['联系嘉宾', 'liánxì jiābīn', 'Contacting guests'], ['预定场地', 'yùdìng chǎngdì', 'Booking the venue'], ['准备茶水', 'zhǔnbèi cháshuǐ', 'Preparing tea']],
        0,
        '小陈负责联系嘉宾 = contacting guest speakers.'
      ),
      dlgListen(
        4, 5,
        { zh: '客户提出的技术难题解决了吗？', pinyin: 'Kèhù tíchū de jìshù nántí jiějué le ma?', en: 'Has the technical issue raised by the client been resolved?' },
        { zh: '研发同事忙了一上午，刚找到原因，下午就能彻底修好。', pinyin: 'Yánfā tóngshì mángle yí shàngwǔ, gāng zhǎodào yuányīn, xiàwǔ jiù néng chèdǐ xiūhǎo.', en: 'The R&D team worked all morning, just found the cause, and will fix it completely this afternoon.' },
        '目前技术问题进展如何？', 'Mùqián jìshù wèntí jìnzhǎn rúhé?', 'What is the current status of the tech issue?',
        [['已找到原因，下午修好', 'yǐ zhǎodào yuányīn, xiàwǔ xiūhǎo', 'Root cause found; fixed this afternoon'], ['完全没头绪', 'wánquán méi tóuxù', 'No clue at all'], ['上周就解决了', 'shàngzhōu jiù jiějué le', 'Solved last week']],
        0,
        '刚找到原因，下午就能彻底修好.'
      ),
      dlgListen(
        4, 6,
        { zh: '听说公司要派人去成都分公司培训，你报名参加了吗？', pinyin: 'Tīngshuō gōngsī yào pài rén qù Chéngdū fēngōngsī péixùn, nǐ bàomíng cānjiā le ma?', en: 'I heard the company is sending staff to Chengdu for training—did you sign up?' },
        { zh: '报名了！既能学新技能，又能见见那边的同事，机会难得。', pinyin: 'Bàomíng le! Jì néng xué xīn jìnéng, yòu néng jiànjian nàbiān de tóngshì, jīhuì nándé.', en: 'I did! I can learn new skills and meet colleagues there—a rare chance.' },
        '他为什么报名参加这次培训？', 'Tā wèishénme bàomíng cānjiā zhè cì péixùn?', 'Why did he sign up for the training?',
        [['学新技能并见同事', 'xué xīn jìnéng bìng jiàn tóngshì', 'Learn skills & meet coworkers'], ['成都离他家近', 'Chéngdū lí tā jiā jìn', 'Close to home'], ['不用写报告', 'búyòng xiě bàogào', 'No reports required']],
        0,
        '既能学新技能，又能见见那边的同事.'
      ),
      dlgListen(
        4, 7,
        { zh: '今天的面试你感觉发挥得怎么样？', pinyin: 'Jīntiān de miànshì nǐ gǎnjué fāhuī de zěnmeyàng?', en: 'How do you feel you performed in today’s interview?' },
        { zh: '刚开始有点儿紧张，后来聊到以前的项目，越说越顺。', pinyin: 'Gāng kāishǐ yǒudiǎnr jǐnzhāng, hòulái liáodào yǐqián de xiàngmù, yuè shuō yuè shùn.', en: 'A bit nervous at first, then once we talked about past projects it flowed smoothly.' },
        '面试后来情况怎么样？', 'Miànshì hòulái qíngkuàng zěnmeyàng?', 'How did the interview go later on?',
        [['越来越顺利', 'yuèláiyuè shùnlì', 'Went smoother and smoother'], ['中途放弃了', 'zhōngtú fàngqì le', 'Gave up halfway'], ['一直答不上来', 'yìzhí dábúshànglái', 'Couldn’t answer anything']],
        0,
        '后来聊到以前的项目，越说越顺.'
      ),
      respListen(
        4, 8,
        '这份合同非常重要，签字之前请务必逐条核对。', 'Zhè fèn hétong fēicháng zhòngyào, qiānzì zhīqián qǐng wùbì zhútiáo héduì.', 'This contract is critical—be sure to verify every clause before signing.',
        '签字前应该做什么？', 'Qiānzì qián yīnggāi zuò shénme?', 'What should be done before signing?',
        [['逐条仔细核对', 'zhútiáo zǐxì héduì', 'Carefully check each clause'], ['马上寄出去', 'mǎshàng jì chūqù', 'Mail it right away'], ['先放进抽屉', 'xiān fàngjìn chōuti', 'Put it in a drawer']],
        0,
        '请务必逐条核对 = verify line by line.'
      ),
      respListen(
        4, 9,
        '团队合作最重要的是及时沟通，不要把问题留到最后一天。', 'Tuánduì hézuò zuì zhòngyào de shì jíshí gōutōng, búyào bǎ wèntí liúdào zuìhòu yì tiān.', 'Timely communication matters most in teamwork—don’t leave issues until the final day.',
        '这句话强调团队合作中什么最关键？', 'Zhè jù huà qiángdiào tuánduì hézuò zhōng shénme zuì guānjiàn?', 'What is emphasized as key to teamwork?',
        [['及时沟通', 'jíshí gōutōng', 'Timely communication'], ['独自完成', 'dúzì wánchéng', 'Working alone'], ['少开会', 'shǎo kāihuì', 'Having fewer meetings']],
        0,
        '最重要的是及时沟通.'
      ),
      respListen(
        4, 10,
        '经过三个月的努力，我们的新产品终于正式上线了！', 'Jīngguò sān ge yuè de nǔlì, wǒmen de xīn chǎnpǐn zhōngyú zhèngshì shàngxiàn le!', 'After three months of effort, our new product has finally launched officially!',
        '这个新产品开发了多久？', 'Zhège xīn chǎnpǐn kāifāle duōjiǔ?', 'How long did the new product take?',
        [['三个月', 'sān ge yuè', 'Three months'], ['三年', 'sān nián', 'Three years'], ['三个星期', 'sān ge xīngqī', 'Three weeks']],
        0,
        '经过三个月的努力 = after three months of work.'
      ),
      tfRead(
        4, 11,
        { kind: 'kawaii', key: 'clock', caption: 'Clock ticking' },
        '离提交报告的截止时间只剩两个小时了。', 'Lí tíjiāo bàogào de jiézhǐ shíjiān zhǐ shèng liǎng ge xiǎoshí le.',
        true,
        'Deadline time remaining matches the clock visual.'
      ),
      tfRead(
        4, 12,
        { kind: 'kawaii', key: 'write', caption: 'Writing notes' },
        '开会时他一边听发言，一边记录重点。', 'Kāihuì shí tā yìbiān tīng fāyán, yìbiān jìlù zhòngdiǎn.',
        true,
        '记录重点 (taking notes) matches the notebook and pencil illustration.'
      ),
      tfRead(
        4, 13,
        { kind: 'scene', key: 'cat-1', caption: 'Kitten dreaming of fish' },
        '公司在市中心租了一层宽敞的写字楼。', 'Gōngsī zài shìzhōngxīn zūle yì céng kuānchang de xiězìlóu.',
        false,
        'Renting an office floor contradicts the kitten dreaming of fish.'
      ),
      blankRead(
        4, 14,
        '经过反复讨论，大家终于___了这个棘手的问题。', 'Jīngguò fǎnfù tǎolùn, dàjiā zhōngyú ___ le zhège jíshǒu de wèntí.',
        [['解决', 'jiějué'], ['决定', 'juédìng'], ['参加', 'cānjiā'], ['介绍', 'jièshào']],
        0,
        '解决问题 (jiějué wèntí, “solve a problem”) is the exact verb-object collocation.'
      ),
      blankRead(
        4, 15,
        '这项设计任务由我们小组___完成。', 'Zhè xiàng shèjì rènwu yóu wǒmen xiǎozǔ ___ wánchéng.',
        [['负责', 'fùzé'], ['习惯', 'xíguàn'], ['担心', 'dānxīn'], ['发现', 'fāxiàn']],
        0,
        '负责完成 (“be responsible for completing”) matches 由我们小组.'
      ),
      blankRead(
        4, 16,
        '工作了一整年，大家都很期待春节放假，___可以好好陪陪家人。', 'Gōngzuòle yì zhěng nián, dàjiā dōu hěn qīdài Chūnjié fàngjià, ___ kěyǐ hǎohāo péipei jiārén.',
        [['终于', 'zhōngyú'], ['刚才', 'gāngcái'], ['差点儿', 'chàdiǎnr'], ['从来', 'cónglái']],
        0,
        '终于 (zhōngyú, “finally”) expresses relief/anticipation after a long stretch.'
      ),
      blankRead(
        4, 17,
        '她一边整理资料，___接听客户打来的咨询电话。', 'Tā yìbiān zhěnglǐ zīliào, ___ jiētīng kèhù dǎlái de zīxún diànhuà.',
        [['一边', 'yìbiān'], ['一直', 'yìzhí'], ['一起', 'yìqǐ'], ['一共', 'yígòng']],
        0,
        '一边…一边… expresses two simultaneous actions.'
      ),
      compRead(
        4, 18,
        '林浩刚进公司时什么都不懂，但他虚心向老同事请教，每天做好工作笔记。一年后，他已经成为团队里的骨干。',
        'Lín Hào gāng jìn gōngsī shí shénme dōu bù dǒng, dàn tā xūxīn xiàng lǎo tóngshì qǐngjiào, měitiān zuòhǎo gōngzuò bǐjì. Yì nián hòu, tā yǐjīng chéngwéi tuánduì lǐ de gǔgàn.',
        '林浩进步这么快的原因是什么？', 'Lín Hào jìnbù zhème kuài de yuányīn shì shénme?', 'Why did Lin Hao progress so quickly?',
        [['虚心请教并做笔记', 'xūxīn qǐngjiào bìng zuò bǐjì', 'Asked senior coworkers & took daily notes'], ['以前做过老板', 'yǐqián zuòguo lǎobǎn', 'Used to be a boss'], ['每天不加班', 'měitiān bù jiābān', 'Never worked overtime']],
        0,
        '虚心向老同事请教，每天做好工作笔记.'
      ),
      compRead(
        4, 19,
        '通知：本周五下午三点在四楼会议室召开季度总结会，无法到场的同事可提前申请线上参会。',
        'Tōngzhī: Běn Zhōuwǔ xiàwǔ sān diǎn zài sìlóu huìyìshì zhàokāi jìdù zǒngjiéhuì, wúfǎ dàochǎng de tóngshì kě tíqián shēnqǐng xiànshàng cānhuì.',
        '不能到四楼会议室的同事怎么办？', 'Bù néng dào sìlóu huìyìshì de tóngshì zěnme bàn?', 'What can employees who cannot attend in person do?',
        [['提前申请线上参会', 'tíqián shēnqǐng xiànshàng cānhuì', 'Apply in advance to join online'], ['不用参加会议', 'búyòng cānjiā huìyì', 'Skip the meeting'], ['改到周六开', 'gǎidào Zhōuliù kāi', 'Reschedule to Saturday']],
        0,
        '可提前申请线上参会 = apply ahead to join online.'
      ),
      compRead(
        4, 20,
        'A：你最近怎么天天笑眯眯的？有什么好事？\nB：我负责的那个大项目客户非常满意，已经顺利签约了！',
        'A: Nǐ zuìjìn zěnme tiāntiān xiàomīmī de? Yǒu shénme hǎoshì?\nB: Wǒ fùzé de nàge dà xiàngmù kèhù fēicháng mǎnyì, yǐjīng shùnlì qiānyuē le!',
        'B最近为什么很开心？', 'B zuìjìn wèishénme hěn kāixīn?', 'Why is B so cheerful lately?',
        [['负责的项目顺利签约', 'fùzé de xiàngmù shùnlì qiānyuē', 'His project was signed smoothly'], ['中彩票了', 'zhòng cǎipiào le', 'Won the lottery'], ['准备辞职旅行', 'zhǔnbèi cízhí lǚxíng', 'Quitting to travel']],
        0,
        '客户非常满意，已经顺利签约了!'
      ),
    ],
  },

  // =========================================================================
  // HSK 3 · SET 5: Travel, Culture & Experiences (旅行与文化)
  // =========================================================================
  {
    id: 'hsk3-set-5',
    setNumber: 5,
    hskLevel: 3,
    titleZh: '第五套：旅行与文化',
    titleEn: 'Set 5: Travel, Culture & Experiences',
    focusTag: 'Culture · 印象 / 习惯 / 文化 / 景点',
    estimatedMinutes: 20,
    questions: [
      tfListen(
        5, 1,
        { kind: 'kawaii', key: 'museum', caption: 'Museum building' },
        '参观博物馆让我对中国的古代历史有了更深的了解。', 'Cānguān bówùguǎn ràng wǒ duì Zhōngguó de gǔdài lìshǐ yǒule gèng shēn de liǎojiě.', 'Visiting the museum gave me a deeper understanding of ancient Chinese history.',
        true,
        '参观博物馆 matches the museum illustration.'
      ),
      tfListen(
        5, 2,
        { kind: 'kawaii', key: 'map', caption: 'Travel map with pin' },
        '出发前我们把想去的几个著名景点都在地图上标了出来。', 'Chūfā qián wǒmen bǎ xiǎng qù de jǐ ge zhùmíng jǐngdiǎn dōu zài dìtú shàng biāole chūlái.', 'Before leaving we marked all the famous sights we wanted to visit on the map.',
        true,
        '在地图上标出景点 matches the pinned travel map.'
      ),
      tfListen(
        5, 3,
        { kind: 'kawaii', key: 'patient', caption: 'Person resting with fever' },
        '苏州的园林设计精巧，一步一景，令人难忘。', 'Sūzhōu de yuánlín shèjì jīngqiǎo, yíbù yìjǐng, lìngrén nánwàng.', 'Suzhou’s gardens are intricately designed, with a new view at every step.',
        false,
        'Suzhou classical gardens contradict the sick patient illustration.'
      ),
      dlgListen(
        5, 4,
        { zh: '你第一次来杭州，对这座城市印象怎么样？', pinyin: 'Nǐ dì-yī cì lái Hángzhōu, duì zhè zuò chéngshì yìnxiàng zěnmeyàng?', en: 'It’s your first time in Hangzhou—what’s your impression of the city?' },
        { zh: '西湖风景美得像画一样，而且当地人说话特别温和客气。', pinyin: 'Xīhú fēngjǐng měi de xiàng huà yíyàng, érqiě dāngdìrén shuōhuà tèbié wēnhé kèqi.', en: 'West Lake looks like a painting, and locals speak so gently and politely.' },
        '他对杭州的印象是什么？', 'Tā duì Hángzhōu de yìnxiàng shì shénme?', 'What is his impression of Hangzhou?',
        [['风景美、人温和客气', 'fēngjǐng měi, rén wēnhé kèqi', 'Scenic & warm polite locals'], ['冬天太冷', 'dōngtiān tài lěng', 'Too cold in winter'], ['街道太吵', 'jiēdào tài chǎo', 'Streets too noisy']],
        0,
        '西湖风景美得像画一样，当地人温和客气.'
      ),
      dlgListen(
        5, 5,
        { zh: '刚来北京生活的时候，最不习惯的是什么？', pinyin: 'Gāng lái Běijīng shēnghuó de shíhou, zuì bù xíguàn de shì shénme?', en: 'When you first moved to Beijing, what was hardest to get used to?' },
        { zh: '北方的冬天特别干燥，不过买了个加湿器以后就好多了。', pinyin: 'Běifāng de dōngtiān tèbié gānzào, búguò mǎile ge jiāshīqì yǐhòu jiù hǎo duō le.', en: 'Northern winters are super dry, though buying a humidifier helped a lot.' },
        '他刚来北京时最不习惯什么？', 'Tā gāng lái Běijīng shí zuì bù xíguàn shénme?', 'What was he least used to at first?',
        [['冬天太干燥', 'dōngtiān tài gānzào', 'Dry winter air'], ['饭菜太甜', 'fàncài tài tián', 'Sweet food'], ['地铁人少', 'dìtiě rén shǎo', 'Empty subways']],
        0,
        '北方的冬天特别干燥.'
      ),
      dlgListen(
        5, 6,
        { zh: '你为什么这么喜欢看京剧？', pinyin: 'Nǐ wèishénme zhème xǐhuan kàn Jīngjù?', en: 'Why do you like watching Peking Opera so much?' },
        { zh: '京剧的脸谱和服装色彩太丰富了，唱腔也很有味道。', pinyin: 'Jīngjù de liǎnpǔ hé fúzhuāng sècǎi tài fēngfù le, chàngqiāng yě hěn yǒu wèidào.', en: 'The facial makeup and costumes are so colorful, and the singing style has rich flavor.' },
        '他喜欢京剧的哪些方面？', 'Tā xǐhuan Jīngjù de nǎxiē fāngmiàn?', 'What aspects of Peking Opera does he enjoy?',
        [['脸谱、服装和唱腔', 'liǎnpǔ, fúzhuāng hé chàngqiāng', 'Makeup, costumes & singing'], ['票价便宜', 'piàojià piányi', 'Cheap tickets'], ['时间很短', 'shíjiān hěn duǎn', 'Short duration']],
        0,
        '脸谱和服装色彩丰富，唱腔很有味道.'
      ),
      dlgListen(
        5, 7,
        { zh: '听说中秋节中国人全家都会聚在一起赏月吃月饼？', pinyin: 'Tīngshuō Zhōngqiūjié Zhōngguórén quánjiā dōu huì jù zài yìqǐ shǎngyuè chī yuèbǐng?', en: 'I heard Chinese families gather on Mid-Autumn Festival to admire the moon and eat mooncakes?' },
        { zh: '是的，因为满月和圆圆的月饼都象征着一家人团圆。', pinyin: 'Shì de, yīnwèi mǎnyuè hé yuányuán de yuèbǐng dōu xiàngzhēngzhe yìjiārén tuányuán.', en: 'Yes, because the full moon and round mooncakes both symbolize family reunion.' },
        '中秋节的满月和月饼象征什么？', 'Zhōngqiūjié de mǎnyuè hé yuèbǐng xiàngzhēng shénme?', 'What do the full moon and mooncakes symbolize?',
        [['一家人团圆', 'yìjiārén tuányuán', 'Family reunion'], ['考试第一', 'kǎoshì dì-yī', 'Top exam score'], ['旅途平安', 'lǚtú píng’ān', 'Safe journey']],
        0,
        '象征着一家人团圆 = symbolizes family reunion.'
      ),
      respListen(
        5, 8,
        '读万卷书，不如行万里路，多出去看看世界收获很大。', 'Dú wànjuǎnshū, bùrú xíng wànlǐlù, duō chūqù kànkan shìjiè shōuhuò hěn dà.', 'Traveling ten thousand miles teaches even more than reading ten thousand books.',
        '这句话鼓励人们做什么？', 'Zhè jù huà gǔlì rénmen zuò shénme?', 'What does this proverb encourage?',
        [['多出去旅行增长见识', 'duō chūqù lǚxíng zēngzhǎng jiànshi', 'Travel more to broaden horizons'], ['不要读书', 'búyào dúshū', 'Stop reading'], ['一直待在家里', 'yìzhí dāi zài jiālǐ', 'Stay home always']],
        0,
        '多出去看看世界收获很大 encourages traveling and experiencing the world.'
      ),
      respListen(
        5, 9,
        '品茶讲究心静，慢慢闻茶香、尝茶味，急不得。', 'Pǐnchá jiǎngjiu xīnjìng, mànmàn wén cháxiāng, cháng cháwèi, jíbùde.', 'Savoring tea calls for a calm mind—smell the aroma and taste slowly without rushing.',
        '品茶最重要的是什么？', 'Pǐnchá zuì zhòngyào de shì shénme?', 'What matters most when savoring tea?',
        [['心静、慢慢品味', 'xīnjìng, mànmàn pǐnwèi', 'Calm mind & slow appreciation'], ['一口喝完', 'yìkǒu hēwán', 'Drink in one gulp'], ['加很多冰块', 'jiā hěn duō bīngkuài', 'Add lots of ice']],
        0,
        '讲究心静，慢慢闻茶香、尝茶味.'
      ),
      respListen(
        5, 10,
        '出国旅行前记得检查护照有效期，一般要求至少还有六个月。', 'Chūguó lǚxíng qián jìde jiǎnchá hùzhào yǒuxiàoqī, yìbān yāoqiú zhìshǎo hái yǒu liù ge yuè.', 'Before international travel, check your passport validity—usually at least 6 months remaining.',
        '出国旅行对护照有效期一般有什么要求？', 'Chūguó lǚxíng duì hùzhào yǒuxiàoqī yìbān yǒu shénme yāoqiú?', 'What passport validity is generally required?',
        [['至少还有六个月', 'zhìshǎo hái yǒu liù ge yuè', 'At least 6 months left'], ['至少还有三天', 'zhìshǎo hái yǒu sān tiān', 'At least 3 days left'], ['没有要求', 'méiyǒu yāoqiú', 'No requirement']],
        0,
        '一般要求至少还有六个月.'
      ),
      tfRead(
        5, 11,
        { kind: 'scene', key: 'tale-tea', caption: 'Girl enjoying warm tea' },
        '中国茶文化历史悠久，待客沏茶是常见的礼节。', 'Zhōngguó chá wénhuà lìshǐ yōujiǔ, dàikè qīchá shì chángjiàn de lǐjié.',
        true,
        '中国茶文化 (Chinese tea culture) matches the warm teacup illustration.'
      ),
      tfRead(
        5, 12,
        { kind: 'kawaii', key: 'moon', caption: 'Night moon and stars' },
        '中秋节晚上，一家人在院子里赏月聊天。', 'Zhōngqiūjié wǎnshang, yìjiārén zài yuànzi lǐ shǎngyuè liáotiān.',
        true,
        '赏月 (admiring the moon at night) matches the moon visual.'
      ),
      tfRead(
        5, 13,
        { kind: 'kawaii', key: 'numbers', caption: 'Counting numbers' },
        '西安的兵马俑吸引了来自世界各地的游客。', 'Xī’ān de Bīngmǎyǒng xīyǐnle láizì shìjiè gèdì de yóukè.',
        false,
        'Xi’an Terracotta Warriors contradict the counting-numbers illustration.'
      ),
      blankRead(
        5, 14,
        '这次云南之行给我留下了非常深刻的___。', 'Zhè cì Yúnnán zhī xíng gěi wǒ liúxiàle fēicháng shēnkè de ___.',
        [['印象', 'yìnxiàng'], ['意思', 'yìsi'], ['意见', 'yìjiàn'], ['意义', 'yìyì']],
        0,
        '留下深刻的印象 (“leave a deep impression”) is a high-frequency HSK 3 collocation.'
      ),
      blankRead(
        5, 15,
        '刚开始用筷子夹花生有点儿难，多练几次就___了。', 'Gāng kāishǐ yòng kuàizi jiā huāshēng yǒudiǎnr nán, duō liàn jǐ cì jiù ___ le.',
        [['习惯', 'xíguàn'], ['担心', 'dānxīn'], ['发现', 'fāxiàn'], ['同意', 'tóngyì']],
        0,
        '习惯 (xíguàn, “get used to”) fits mastering chopsticks after practice.'
      ),
      blankRead(
        5, 16,
        '了解一个地方的___，最好的办法就是去逛逛当地的菜市场。', 'Liǎojiě yí ge dìfang de ___, zuìhǎo de bànfǎ jiùshì qù guàngguang dāngdì de càishìchǎng.',
        [['文化', 'wénhuà'], ['成绩', 'chéngjì'], ['行李', 'xíngli'], ['体温', 'tǐwēn']],
        0,
        '了解当地的文化 (understand local culture) fits visiting local markets.'
      ),
      blankRead(
        5, 17,
        '先在古镇逛一圈，___找家茶馆坐下来歇歇脚。', 'Xiān zài gǔzhèn guàng yì quān, ___ zhǎo jiā cháguǎn zuò xiàlái xiēxiejiǎo.',
        [['然后', 'ránhòu'], ['虽然', 'suīrán'], ['因为', 'yīnwèi'], ['除了', 'chúle']],
        0,
        '先…，然后… (“first …, then …”) sequences actions cleanly.'
      ),
      compRead(
        5, 18,
        '在中国，红色通常代表喜庆和好运，所以过春节时家家户户会贴红对联、挂红灯笼，长辈还会给孩子发红包。',
        'Zài Zhōngguó, hóngsè tōngcháng dàibiǎo xǐqìng hé hǎoyùn, suǒyǐ guò Chūnjié shí jiājiāhùhù huì tiē hóng duìlián, guà hóng dēnglong, zhǎngbèi hái huì gěi háizi fā hóngbāo.',
        '在中国传统文化中，红色通常代表什么？', 'Zài Zhōngguó chuántǒng wénhuà zhōng, hóngsè tōngcháng dàibiǎo shénme?', 'What does red usually symbolize in Chinese tradition?',
        [['喜庆和好运', 'xǐqìng hé hǎoyùn', 'Celebration & good luck'], ['悲伤和安静', 'bēishāng hé ānjìng', 'Sadness & silence'], ['寒冷的冬天', 'hánlěng de dōngtiān', 'Cold winter']],
        0,
        '红色通常代表喜庆和好运.'
      ),
      compRead(
        5, 19,
        '现在很多年轻人流行“城市漫步”（City Walk），不赶热门景点，而是慢慢走老街、探小店，体验当地人的日常生活。',
        'Xiànzài hěn duō niánqīngrén liúxíng “chéngshì mànbù”, bù gǎn rèmén jǐngdiǎn, érshì mànmàn zǒu lǎojiē, tàn xiǎodiàn, tǐyàn dāngdìrén de rìcháng shēnghuó.',
        '“城市漫步”的主要特点是什么？', '“Chéngshì mànbù” de zhǔyào tèdiǎn shì shénme?', 'What defines a “City Walk”?',
        [['慢走老街体验日常', 'mànzǒu lǎojiē tǐyàn rìcháng', 'Strolling old streets to feel daily life'], ['一天打卡十个景点', 'yì tiān dǎkǎ shí ge jǐngdiǎn', 'Rushing through 10 landmarks'], ['全程坐旅游大巴', 'quánchéng zuò lǚyóu dàbā', 'Riding tour buses all day']],
        0,
        '不赶热门景点，而是慢慢走老街、探小店.'
      ),
      compRead(
        5, 20,
        'A：你去过桂林吗？听说那里的山水特别有名。\nB：去过一次，坐船游漓江的时候，感觉自己就在山水画里一样！',
        'A: Nǐ qùguo Guìlín ma? Tīngshuō nàlǐ de shānshuǐ tèbié yǒumíng.\nB: Qùguo yí cì, zuòchuán yóu Líjiāng de shíhou, gǎnjué zìjǐ jiù zài shānshuǐhuà lǐ yíyàng!',
        'B在桂林做过什么？', 'B zài Guìlín zuòguo shénme?', 'What did B do in Guilin?',
        [['坐船游漓江', 'zuòchuán yóu Líjiāng', 'Took a boat tour on the Li River'], ['去滑雪', 'qù huáxuě', 'Went skiing'], ['看沙漠日落', 'kàn shāmò rìluò', 'Watched desert sunset']],
        0,
        '坐船游漓江 = took a boat cruise along the Li River.'
      ),
    ],
  },
];
