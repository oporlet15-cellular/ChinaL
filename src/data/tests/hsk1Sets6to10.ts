import { HskTestSet } from '../../types';
import { blankRead, compRead, dlgListen, respListen, tfListen, tfRead } from './builders';

export const HSK1_SETS_6_TO_10: HskTestSet[] = [
  // =========================================================================
  // SET 6: Home, Rooms & Daily Routine (家居与日常)
  // =========================================================================
  {
    id: 'hsk1-set-6',
    setNumber: 6,
    hskLevel: 1,
    titleZh: '第六套：家居与日常',
    titleEn: 'Set 6: Home, Rooms & Daily Routine',
    focusTag: 'Home · Positions · 在 / 里 / 上 / 下',
    estimatedMinutes: 15,
    questions: [
      tfListen(
        6, 1,
        { kind: 'scene', key: 'cat-2', caption: 'Kitten peeking under a table' },
        '小猫在桌子下面。', 'Xiǎomāo zài zhuōzi xiàmiàn.', 'The kitten is under the table.',
        true,
        '在桌子下面 (under the table) matches the kitten peeking underneath the table.'
      ),
      tfListen(
        6, 2,
        { kind: 'kawaii', key: 'house', caption: 'Warm family house' },
        '我住在城市东边的一个小房子里。', 'Wǒ zhù zài chéngshì dōngbiān de yí ge xiǎo fángzi lǐ.', 'I live in a small house on the east side of the city.',
        true,
        '小房子 (small house) matches the cozy home illustration.'
      ),
      tfListen(
        6, 3,
        { kind: 'kawaii', key: 'laptop', caption: 'Laptop computer' },
        '妹妹在公园里骑马。', 'Mèimei zài gōngyuán lǐ qímǎ.', 'Younger sister is riding a horse in the park.',
        false,
        '骑马 (riding a horse) does not match the laptop computer visual.'
      ),
      dlgListen(
        6, 4,
        { zh: '我的钥匙呢？你看见了吗？', pinyin: 'Wǒ de yàoshi ne? Nǐ kànjiàn le ma?', en: 'Where are my keys? Did you see them?' },
        { zh: '在门口的小桌子上面。', pinyin: 'Zài ménkǒu de xiǎo zhuōzi shàngmiàn.', en: 'They’re on the small table by the doorway.' },
        '钥匙在哪儿？', 'Yàoshi zài nǎr?', 'Where are the keys?',
        [['桌子上', 'zhuōzi shàng', 'On the table'], ['桌子下', 'zhuōzi xià', 'Under the table'], ['书包里', 'shūbāo lǐ', 'In the backpack']],
        0,
        '在门口的小桌子上面 means “on top of the small table by the door.”'
      ),
      dlgListen(
        6, 5,
        { zh: '你晚上在家一般做什么？', pinyin: 'Nǐ wǎnshang zài jiā yìbān zuò shénme?', en: 'What do you usually do at home in the evening?' },
        { zh: '我做完作业，就听听音乐、看看电视。', pinyin: 'Wǒ zuòwán zuòyè, jiù tīngting yīnyuè, kànkan diànshì.', en: 'After finishing homework, I listen to music and watch TV.' },
        '他做完作业以后做什么？', 'Tā zuòwán zuòyè yǐhòu zuò shénme?', 'What does he do after finishing homework?',
        [['去跑步', 'qù pǎobù', 'Goes jogging'], ['听音乐、看电视', 'tīng yīnyuè, kàn diànshì', 'Listens to music & watches TV'], ['去超市', 'qù chāoshì', 'Goes to the supermarket']],
        1,
        '听听音乐、看看电视 means listening to music and watching TV.'
      ),
      dlgListen(
        6, 6,
        { zh: '你家离学校远吗？', pinyin: 'Nǐ jiā lí xuéxiào yuǎn ma?', en: 'Is your home far from school?' },
        { zh: '不远，走路只要十分钟。', pinyin: 'Bù yuǎn, zǒulù zhǐ yào shí fēnzhōng.', en: 'Not far—it only takes 10 minutes on foot.' },
        '他家离学校怎么样？', 'Tā jiā lí xuéxiào zěnmeyàng?', 'How far is his home from school?',
        [['很远', 'hěn yuǎn', 'Very far'], ['很近', 'hěn jìn', 'Very close'], ['要坐飞机', 'yào zuò fēijī', 'Requires a plane']],
        1,
        '不远，走路只要十分钟 (not far, 10-minute walk) means it is very close (很近).'
      ),
      dlgListen(
        6, 7,
        { zh: '请进，请坐！你想喝水吗？', pinyin: 'Qǐng jìn, qǐng zuò! Nǐ xiǎng hē shuǐ ma?', en: 'Please come in and have a seat! Would you like water?' },
        { zh: '谢谢，不用了，我刚喝过。', pinyin: 'Xièxie, búyòng le, wǒ gāng hēguo.', en: 'Thanks, no need—I just drank some.' },
        '客人要喝水吗？', 'Kèrén yào hē shuǐ ma?', 'Does the guest want water?',
        [['要一杯热茶', 'yào yì bēi rè chá', 'Wants hot tea'], ['不用了', 'búyòng le', 'No need'], ['要冰咖啡', 'yào bīng kāfēi', 'Wants iced coffee']],
        1,
        '不用了 (búyòng le) politely declines: “no need, thanks.”'
      ),
      respListen(
        6, 8,
        '喂，请问张明在家吗？', 'Wéi, qǐngwèn Zhāng Míng zài jiā ma?', 'Hello (on phone), is Zhang Ming at home?',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['在，请等一下。', 'Zài, qǐng děng yíxià.', 'Yes, please hold on a moment.'], ['今天很冷。', 'Jīntiān hěn lěng.', 'Today is very cold.'], ['这是苹果。', 'Zhè shì píngguǒ.', 'This is an apple.']],
        0,
        '在，请等一下 (“Yes, please wait a moment”) is the natural phone reply.'
      ),
      respListen(
        6, 9,
        '房间里太热了，开一下窗户吧。', 'Fángjiān lǐ tài rè le, kāi yíxià chuānghu ba.', 'It’s too hot in the room—let’s open the window.',
        '说话人为什么想开窗户？', 'Shuōhuàrén wèishénme xiǎng kāi chuānghu?', 'Why does the speaker want to open the window?',
        [['房间里太热了', 'Fángjiān lǐ tài rè le', 'The room is too hot'], ['房间里太冷了', 'Fángjiān lǐ tài lěng le', 'The room is too cold'], ['外面下雨了', 'Wàimiàn xiàyǔ le', 'It’s raining outside']],
        0,
        '房间里太热了 states “It is too hot inside the room.”'
      ),
      respListen(
        6, 10,
        '我每天晚上十一点前睡觉。', 'Wǒ měitiān wǎnshang shíyī diǎn qián shuìjiào.', 'I go to bed before 11 PM every night.',
        '这句话说的是什么？', 'Zhè jù huà shuō de shì shénme?', 'What is this sentence about?',
        [['睡觉时间', 'shuìjiào shíjiān', 'Bedtime'], ['起床时间', 'qǐchuáng shíjiān', 'Wake-up time'], ['吃午饭时间', 'chī wǔfàn shíjiān', 'Lunchtime']],
        0,
        '睡觉 (shuìjiào) means to sleep / go to bed.'
      ),
      tfRead(
        6, 11,
        { kind: 'kawaii', key: 'phone', caption: 'Mobile phone ringing' },
        '爸爸正在给奶奶打电话。', 'Bàba zhèngzài gěi nǎinai dǎ diànhuà.',
        true,
        '打电话 (making a phone call) matches the phone illustration.'
      ),
      tfRead(
        6, 12,
        { kind: 'kawaii', key: 'music', caption: 'Musical notes' },
        '她正在客厅里听音乐。', 'Tā zhèngzài kètīng lǐ tīng yīnyuè.',
        true,
        '听音乐 (listening to music) matches the music notes illustration.'
      ),
      tfRead(
        6, 13,
        { kind: 'scene', key: 'rain-2', caption: 'Girl checking her backpack' },
        '他在医院看病。', 'Tā zài yīyuàn kànbìng.',
        false,
        '在医院看病 (seeing a doctor at the hospital) does not match checking a backpack (书包).'
      ),
      blankRead(
        6, 14,
        '桌子___有一台电脑和两本书。', 'Zhuōzi ___ yǒu yì tái diànnǎo hé liǎng běn shū.',
        [['上', 'shàng'], ['个', 'gè'], ['去', 'qù'], ['很', 'hěn']],
        0,
        '桌子上 (zhuōzi shàng) means “on the table.”'
      ),
      blankRead(
        6, 15,
        '家里___没有人，大家都出门了。', 'Jiālǐ ___ méiyǒu rén, dàjiā dōu chūmén le.',
        [['都', 'dōu'], ['在', 'zài'], ['的', 'de'], ['吗', 'ma']],
        0,
        '家里都没有人 / 大家都… — here 都 (dōu) emphasizes “not a single person / all.”'
      ),
      blankRead(
        6, 16,
        '我___打电话给妈妈，问她吃晚饭了吗。', 'Wǒ ___ dǎ diànhuà gěi māma, wèn tā chī wǎnfàn le ma.',
        [['正在', 'zhèngzài'], ['多少', 'duōshao'], ['什么', 'shénme'], ['几', 'jǐ']],
        0,
        '正在 + Verb indicates an action in progress: 正在打电话 (“am currently calling”).'
      ),
      blankRead(
        6, 17,
        '猫不在椅子上，它在椅子___。', 'Māo bú zài yǐzi shàng, tā zài yǐzi ___.',
        [['下面', 'xiàmiàn'], ['昨天', 'zuótiān'], ['名字', 'míngzi'], ['块钱', 'kuài qián']],
        0,
        '下面 (xiàmiàn, underneath) contrasts directly with 上 (on top).'
      ),
      compRead(
        6, 18,
        '我家有三间卧室和一个大客厅。我最喜欢在客厅里看书、喝茶。',
        'Wǒ jiā yǒu sān jiān wòshì hé yí ge dà kètīng. Wǒ zuì xǐhuan zài kètīng lǐ kànshū, hēchá.',
        '他最喜欢在客厅里做什么？', 'Tā zuì xǐhuan zài kètīng lǐ zuò shénme?', 'What does he like doing most in the living room?',
        [['睡觉', 'shuìjiào', 'Sleeping'], ['看书、喝茶', 'kànshū, hēchá', 'Reading & drinking tea'], ['做饭', 'zuòfàn', 'Cooking']],
        1,
        'The passage says 我最喜欢在客厅里看书、喝茶.'
      ),
      compRead(
        6, 19,
        '妈妈早上七点出门上班，晚上六点回到家做晚饭。',
        'Māma zǎoshang qī diǎn chūmén shàngbān, wǎnshang liù diǎn huídào jiā zuò wǎnfàn.',
        '妈妈晚上几点回到家？', 'Māma wǎnshang jǐ diǎn huídào jiā?', 'What time does Mom get home in the evening?',
        [['五点', 'wǔ diǎn', '5:00 PM'], ['六点', 'liù diǎn', '6:00 PM'], ['七点', 'qī diǎn', '7:00 PM']],
        1,
        '晚上六点回到家 = returns home at 6:00 PM.'
      ),
      compRead(
        6, 20,
        'A：书包里有什么？\nB：有一本汉语书、一个笔记本和一把雨伞。',
        'A: Shūbāo lǐ yǒu shénme?\nB: Yǒu yì běn Hànyǔ shū, yí ge bǐjìběn hé yì bǎ yǔsǎn.',
        '书包里没有下面哪样东西？', 'Shūbāo lǐ méiyǒu xiàmiàn nǎ yàng dōngxi?', 'Which item is NOT inside the backpack?',
        [['雨伞', 'yǔsǎn', 'Umbrella'], ['笔记本', 'bǐjìběn', 'Notebook'], ['电脑', 'diànnǎo', 'Computer']],
        2,
        'The bag has a Chinese book, a notebook, and an umbrella — no computer (电脑).'
      ),
    ],
  },

  // =========================================================================
  // SET 7: Places, Directions & Transport (地点与交通)
  // =========================================================================
  {
    id: 'hsk1-set-7',
    setNumber: 7,
    hskLevel: 1,
    titleZh: '第七套：地点与交通',
    titleEn: 'Set 7: Places, Directions & Transport',
    focusTag: 'Transit · Directions · 坐 / 怎么去 / 哪儿',
    estimatedMinutes: 15,
    questions: [
      tfListen(
        7, 1,
        { kind: 'kawaii', key: 'plane', caption: 'Airplane flying through clouds' },
        '爸爸明天坐飞机去上海。', 'Bàba míngtiān zuò fēijī qù Shànghǎi.', 'Dad is taking a plane to Shanghai tomorrow.',
        true,
        '坐飞机 (taking an airplane) matches the airplane illustration.'
      ),
      tfListen(
        7, 2,
        { kind: 'kawaii', key: 'subway', caption: 'Subway train at station' },
        '我们每天坐地铁去公司。', 'Wǒmen měitiān zuò dìtiě qù gōngsī.', 'We take the subway to the company every day.',
        true,
        '坐地铁 (taking the subway) matches the subway illustration.'
      ),
      tfListen(
        7, 3,
        { kind: 'kawaii', key: 'vehicle', caption: 'Cute car on road' },
        '桌子上放着一碗热汤。', 'Zhuōzi shàng fàngzhe yì wǎn rè tāng.', 'A bowl of hot soup is on the table.',
        false,
        '一碗热汤 (a bowl of hot soup) does not match the car (汽车 / 出租车) visual.'
      ),
      dlgListen(
        7, 4,
        { zh: '请问，去火车站怎么走？', pinyin: 'Qǐngwèn, qù huǒchēzhàn zěnme zǒu?', en: 'Excuse me, how do I get to the train station?' },
        { zh: '一直往前走，到路口往右拐就到了。', pinyin: 'Yìzhí wǎng qián zǒu, dào lùkǒu wǎng yòu guǎi jiù dào le.', en: 'Walk straight ahead, turn right at the intersection, and you’re there.' },
        '到路口应该往哪边拐？', 'Dào lùkǒu yīnggāi wǎng nǎ biān guǎi?', 'Which way should you turn at the intersection?',
        [['往左拐', 'wǎng zuǒ guǎi', 'Turn left'], ['往右拐', 'wǎng yòu guǎi', 'Turn right'], ['往后走', 'wǎng hòu zǒu', 'Walk backward']],
        1,
        '往右拐 (wǎng yòu guǎi) means “turn right.”'
      ),
      dlgListen(
        7, 5,
        { zh: '你是开车来的，还是坐公共汽车来的？', pinyin: 'Nǐ shì kāichē lái de, háishi zuò gōnggòng qìchē lái de?', en: 'Did you drive here or take the bus?' },
        { zh: '今天路上车太多了，我是坐地铁来的。', pinyin: 'Jīntiān lùshàng chē tài duō le, wǒ shì zuò dìtiě lái de.', en: 'There was too much traffic today, so I came by subway.' },
        '他是怎么来的？', 'Tā shì zěnme lái de?', 'How did he get here?',
        [['开车', 'kāichē', 'By car'], ['坐公共汽车', 'zuò gōnggòng qìchē', 'By bus'], ['坐地铁', 'zuò dìtiě', 'By subway']],
        2,
        '我是坐地铁来的 explicitly says “I came by subway.”'
      ),
      dlgListen(
        7, 6,
        { zh: '请问，前面那个大楼是医院吗？', pinyin: 'Qǐngwèn, qiánmiàn nàge dàlóu shì yīyuàn ma?', en: 'Excuse me, is that big building ahead the hospital?' },
        { zh: '不是，那是博物馆，医院在它左边。', pinyin: 'Bú shì, nà shì bówùguǎn, yīyuàn zài tā zuǒbiān.', en: 'No, that’s the museum; the hospital is to its left.' },
        '医院在哪儿？', 'Yīyuàn zài nǎr?', 'Where is the hospital?',
        [['在博物馆左边', 'zài bówùguǎn zuǒbiān', 'Left of the museum'], ['在博物馆右边', 'zài bówùguǎn yòubiān', 'Right of the museum'], ['在博物馆里面', 'zài bówùguǎn lǐmiàn', 'Inside the museum']],
        0,
        '医院在它左边 means the hospital is on the left side of the museum.'
      ),
      dlgListen(
        7, 7,
        { zh: '去机场要多长时间？', pinyin: 'Qù jīchǎng yào duō cháng shíjiān?', en: 'How long does it take to get to the airport?' },
        { zh: '坐出租车大概四十分钟。', pinyin: 'Zuò chūzūchē dàgài sìshí fēnzhōng.', en: 'About 40 minutes by taxi.' },
        '坐出租车去机场大概多长时间？', 'Zuò chūzūchē qù jīchǎng dàgài duō cháng shíjiān?', 'Roughly how long by taxi to the airport?',
        [['二十分钟', 'èrshí fēnzhōng', '20 minutes'], ['三十分钟', 'sānshí fēnzhōng', '30 minutes'], ['四十分钟', 'sìshí fēnzhōng', '40 minutes']],
        2,
        '大概四十分钟 means “approximately 40 minutes.”'
      ),
      respListen(
        7, 8,
        '请问，地铁站在哪儿？', 'Qǐngwèn, dìtiězhàn zài nǎr?', 'Excuse me, where is the subway station?',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['就在前面，走三分钟就到。', 'Jiù zài qiánmiàn, zǒu sān fēnzhōng jiù dào.', 'Right ahead, a 3-minute walk.'], ['地铁很快。', 'Dìtiě hěn kuài.', 'The subway is fast.'], ['我坐火车。', 'Wǒ zuò huǒchē.', 'I take the train.']],
        0,
        '就在前面 directly gives the direction/location.'
      ),
      respListen(
        7, 9,
        '我要去北京旅游，你有什么建议？', 'Wǒ yào qù Běijīng lǚyóu, nǐ yǒu shénme jiànyì?', 'I’m traveling to Beijing—any suggestions?',
        '他要去北京做什么？', 'Tā yào qù Běijīng zuò shénme?', 'Why is he going to Beijing?',
        [['旅游', 'lǚyóu', 'Travel / Sightseeing'], ['看病', 'kànbìng', 'See a doctor'], ['买房', 'mǎifáng', 'Buy a house']],
        0,
        '去北京旅游 means going to Beijing for travel/tourism.'
      ),
      respListen(
        7, 10,
        '请在这里停车，谢谢师傅！', 'Qǐng zài zhèlǐ tíngchē, xièxie shīfu!', 'Please stop the car here, thank you driver!',
        '说话人现在最可能在哪儿？', 'Shuōhuàrén xiànzài zuì kěnéng zài nǎr?', 'Where is the speaker most likely right now?',
        [['出租车里', 'chūzūchē lǐ', 'In a taxi'], ['教室里', 'jiàoshì lǐ', 'In a classroom'], ['图书馆里', 'túshūguǎn lǐ', 'In a library']],
        0,
        'Asking 师傅 (driver) to stop the car (停车) happens inside a taxi (出租车).'
      ),
      tfRead(
        7, 11,
        { kind: 'kawaii', key: 'map', caption: 'Travel map with route pin' },
        '他在看地图找路。', 'Tā zài kàn dìtú zhǎolù.',
        true,
        '看地图 (looking at a map) matches the folded map illustration.'
      ),
      tfRead(
        7, 12,
        { kind: 'kawaii', key: 'direction', caption: 'Directional signpost arrows' },
        '前面有向左和向右的牌子。', 'Qiánmiàn yǒu xiàng zuǒ hé xiàng yòu de páizi.',
        true,
        '向左和向右 (left and right direction sign) matches the direction signpost.'
      ),
      tfRead(
        7, 13,
        { kind: 'kawaii', key: 'museum', caption: 'Museum building' },
        '这是一杯热牛奶。', 'Zhè shì yì bēi rè niúnǎi.',
        false,
        '热牛奶 means hot milk, while the picture shows a museum (博物馆).'
      ),
      blankRead(
        7, 14,
        '我每天___出租车去上班。', 'Wǒ měitiān ___ chūzūchē qù shàngbān.',
        [['坐', 'zuò'], ['吃', 'chī'], ['读', 'dú'], ['写', 'xiě']],
        0,
        'Use 坐 (zuò, “sit/ride”) for riding vehicles: 坐出租车 / 坐地铁 / 坐飞机.'
      ),
      blankRead(
        7, 15,
        '请问，银行在___？', 'Qǐngwèn, yínháng zài ___?',
        [['谁', 'shéi'], ['哪儿', 'nǎr'], ['几', 'jǐ'], ['怎么', 'zěnme']],
        1,
        '在哪儿 (zài nǎr) asks “where is …?”'
      ),
      blankRead(
        7, 16,
        '从这里去公园很___，走路五分钟就到了。', 'Cóng zhèlǐ qù gōngyuán hěn ___, zǒulù wǔ fēnzhōng jiù dào le.',
        [['近', 'jìn'], ['贵', 'guì'], ['冷', 'lěng'], ['慢', 'màn']],
        0,
        '近 (jìn, close/near) matches a 5-minute walk.'
      ),
      blankRead(
        7, 17,
        '请从C___出去，往左走。', 'Qǐng cóng C ___ chūqù, wǎng zuǒ zǒu.',
        [['出口', 'chūkǒu'], ['午饭', 'wǔfàn'], ['天气', 'tiānqì'], ['水果', 'shuǐguǒ']],
        0,
        '出口 (chūkǒu) means exit (e.g., Exit C of a subway station).'
      ),
      compRead(
        7, 18,
        '小丽明天要坐高铁去杭州看朋友。火车早上八点出发，十点就到了。',
        'Xiǎolì míngtiān yào zuò gāotiě qù Hángzhōu kàn péngyou. Huǒchē zǎoshang bā diǎn chūfā, shí diǎn jiù dào le.',
        '小丽去杭州要坐多长时间火车？', 'Xiǎolì qù Hángzhōu yào zuò duō cháng shíjiān huǒchē?', 'How long is Xiaoli’s train ride to Hangzhou?',
        [['一个小时', 'yí ge xiǎoshí', '1 hour'], ['两个小时', 'liǎng ge xiǎoshí', '2 hours'], ['三个小时', 'sān ge xiǎoshí', '3 hours']],
        1,
        'From 8:00 AM (八点) to 10:00 AM (十点) is 2 hours (两个小时).'
      ),
      compRead(
        7, 19,
        '学校北边有一个大公园，南边有一家书店，书店旁边是咖啡馆。',
        'Xuéxiào běibiān yǒu yí ge dà gōngyuán, nánbiān yǒu yì jiā shūdiàn, shūdiàn pángbiān shì kāfēiguǎn.',
        '咖啡馆在哪儿？', 'Kāfēiguǎn zài nǎr?', 'Where is the café?',
        [['书店旁边', 'shūdiàn pángbiān', 'Next to the bookstore'], ['公园里面', 'gōngyuán lǐmiàn', 'Inside the park'], ['学校北边', 'xuéxiào běibiān', 'North of the school']],
        0,
        '书店旁边是咖啡馆 = the café is right next to the bookstore.'
      ),
      compRead(
        7, 20,
        'A：你去过上海吗？\nB：去过，我去年坐飞机去上海玩儿了一个星期。',
        'A: Nǐ qùguo Shànghǎi ma?\nB: Qùguo, wǒ qùnián zuò fēijī qù Shànghǎi wánr le yí ge xīngqī.',
        'B在上海玩儿了多久？', 'B zài Shànghǎi wánr le duōjiǔ?', 'How long did B visit Shanghai?',
        [['三天', 'sān tiān', '3 days'], ['一个星期', 'yí ge xīngqī', '1 week'], ['一个月', 'yí ge yuè', '1 month']],
        1,
        '玩儿了一个星期 means “traveled/had fun for one week.”'
      ),
    ],
  },

  // =========================================================================
  // SET 8: Weather, Seasons & Nature (天气与自然)
  // =========================================================================
  {
    id: 'hsk1-set-8',
    setNumber: 8,
    hskLevel: 1,
    titleZh: '第八套：天气与自然',
    titleEn: 'Set 8: Weather, Seasons & Nature',
    focusTag: 'Weather · Seasons · 太…了 / 会下雨',
    estimatedMinutes: 15,
    questions: [
      tfListen(
        8, 1,
        { kind: 'scene', key: 'rain-1', caption: 'Girl feeling raindrops falling' },
        '外面开始下雨了。', 'Wàimiàn kāishǐ xiàyǔ le.', 'It started raining outside.',
        true,
        '下雨了 (it’s raining) matches the girl catching raindrops.'
      ),
      tfListen(
        8, 2,
        { kind: 'scene', key: 'rain-3', caption: 'Two friends sharing a yellow umbrella' },
        '他们一起打雨伞回家。', 'Tāmen yìqǐ dǎ yǔsǎn huíjiā.', 'They share an umbrella going home together.',
        true,
        '一起打雨伞 (sharing an umbrella together) matches the two friends under the umbrella.'
      ),
      tfListen(
        8, 3,
        { kind: 'kawaii', key: 'sun', caption: 'Warm smiling sunshine' },
        '今天下大雪，非常冷。', 'Jīntiān xià dàxuě, fēicháng lěng.', 'It’s snowing heavily today and very cold.',
        false,
        '下大雪 (heavy snow) contradicts the warm sunny illustration (晴天 / 太阳).'
      ),
      dlgListen(
        8, 4,
        { zh: '今天北京的天气怎么样？', pinyin: 'Jīntiān Běijīng de tiānqì zěnmeyàng?', en: 'How is the weather in Beijing today?' },
        { zh: '今天很冷，风很大，多穿点衣服吧。', pinyin: 'Jīntiān hěn lěng, fēng hěn dà, duō chuān diǎn yīfu ba.', en: 'It’s very cold and windy—put on more clothes.' },
        '今天北京天气怎么样？', 'Jīntiān Běijīng tiānqì zěnmeyàng?', 'What is the weather like in Beijing today?',
        [['很热', 'hěn rè', 'Very hot'], ['很冷、风很大', 'hěn lěng, fēng hěn dà', 'Cold and windy'], ['在下雨', 'zài xiàyǔ', 'Raining']],
        1,
        '很冷，风很大 means very cold and very windy.'
      ),
      dlgListen(
        8, 5,
        { zh: '你最喜欢哪个季节？', pinyin: 'Nǐ zuì xǐhuan nǎge jìjié?', en: 'Which season do you like best?' },
        { zh: '我最喜欢秋天，不冷也不热，很舒服。', pinyin: 'Wǒ zuì xǐhuan qiūtiān, bù lěng yě bú rè, hěn shūfu.', en: 'I like autumn best—neither cold nor hot, very comfortable.' },
        '他为什么喜欢秋天？', 'Tā wèishénme xǐhuan qiūtiān?', 'Why does he like autumn?',
        [['不冷也不热', 'bù lěng yě bú rè', 'Neither cold nor hot'], ['可以堆雪人', 'kěyǐ duī xuěrén', 'Can build snowmen'], ['可以去游泳', 'kěyǐ qù yóuyǒng', 'Can go swimming']],
        0,
        '不冷也不热，很舒服 means “neither cold nor hot, very comfortable.”'
      ),
      dlgListen(
        8, 6,
        { zh: '明天下午会下雨吗？', pinyin: 'Míngtiān xiàwǔ huì xiàyǔ ma?', en: 'Will it rain tomorrow afternoon?' },
        { zh: '天气预报说不会下雨，是晴天。', pinyin: 'Tiānqì yùbào shuō bú huì xiàyǔ, shì qíngtiān.', en: 'The forecast says it won’t rain—it’ll be sunny.' },
        '明天下午天气怎么样？', 'Míngtiān xiàwǔ tiānqì zěnmeyàng?', 'How will the weather be tomorrow afternoon?',
        [['晴天', 'qíngtiān', 'Sunny'], ['下雨', 'xiàyǔ', 'Rainy'], ['下雪', 'xiàxuě', 'Snowy']],
        0,
        '不会下雨，是晴天 means “won’t rain, it will be sunny.”'
      ),
      dlgListen(
        8, 7,
        { zh: '公园里的花真好看！', pinyin: 'Gōngyuán lǐ de huā zhēn hǎokàn!', en: 'The flowers in the park are so pretty!' },
        { zh: '是啊，春天来了，树也都绿了。', pinyin: 'Shì a, chūntiān lái le, shù yě dōu lǜ le.', en: 'Yes, spring has arrived and all the trees turned green too.' },
        '现在是什么季节？', 'Xiànzài shì shénme jìjié?', 'What season is it now?',
        [['春天', 'chūntiān', 'Spring'], ['秋天', 'qiūtiān', 'Autumn'], ['冬天', 'dōngtiān', 'Winter']],
        0,
        '春天来了 (Spring has come) and blooming flowers / green trees indicate spring.'
      ),
      respListen(
        8, 8,
        '外面下雨了，你带伞了吗？', 'Wàimiàn xiàyǔ le, nǐ dài sǎn le ma?', 'It’s raining outside—did you bring an umbrella?',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['带了，在书包里呢。', 'Dài le, zài shūbāo lǐ ne.', 'Yes, it’s in my backpack.'], ['我喜欢吃面条。', 'Wǒ xǐhuan chī miàntiáo.', 'I like eating noodles.'], ['现在八点。', 'Xiànzài bā diǎn.', 'It’s 8 o’clock.']],
        0,
        '带了，在书包里呢 directly confirms bringing the umbrella.'
      ),
      respListen(
        8, 9,
        '今天太热了，我们去买冰水吧。', 'Jīntiān tài rè le, wǒmen qù mǎi bīngshuǐ ba.', 'It’s too hot today—let’s go buy cold water.',
        '今天天气怎么样？', 'Jīntiān tiānqì zěnmeyàng?', 'How is the weather today?',
        [['太热了', 'tài rè le', 'Too hot'], ['太冷了', 'tài lěng le', 'Too cold'], ['很凉快', 'hěn liángkuai', 'Very cool']],
        0,
        '今天太热了 directly states “Today is too hot.”'
      ),
      respListen(
        8, 10,
        '晚上天上有很多亮亮的星星。', 'Wǎnshang tiānshàng yǒu hěn duō liàngliàng de xīngxing.', 'There are many bright stars in the sky at night.',
        '晚上天上有什么？', 'Wǎnshang tiānshàng yǒu shénme?', 'What is in the sky at night?',
        [['太阳', 'tàiyáng', 'The sun'], ['星星', 'xīngxing', 'Stars'], ['飞机', 'fēijī', 'Airplanes']],
        1,
        '星星 (xīngxing) means stars.'
      ),
      tfRead(
        8, 11,
        { kind: 'kawaii', key: 'nature', caption: 'Green trees, flowers and mountains' },
        '山上有很多绿树和鲜花。', 'Shānshàng yǒu hěn duō lǜshù hé xiānhuā.',
        true,
        '绿树和鲜花 (green trees and fresh flowers) matches the nature scene.'
      ),
      tfRead(
        8, 12,
        { kind: 'scene', key: 'tale-horse', caption: 'Grandfather beside a brown horse' },
        '老人旁边有一匹马。', 'Lǎorén pángbiān yǒu yì pǐ mǎ.',
        true,
        '老人旁边有一匹马 (“There is a horse beside the old man”) matches the illustration.'
      ),
      tfRead(
        8, 13,
        { kind: 'kawaii', key: 'moon', caption: 'Nighttime crescent moon' },
        '现在是中午十二点，太阳很大。', 'Xiànzài shì zhōngwǔ shí’èr diǎn, tàiyáng hěn dà.',
        false,
        '中午十二点、太阳很大 (noon with bright sun) contradicts the nighttime moon.'
      ),
      blankRead(
        8, 14,
        '今天___热了，我想吃西瓜。', 'Jīntiān ___ rè le, wǒ xiǎng chī xīguā.',
        [['太', 'tài'], ['几', 'jǐ'], ['谁', 'shéi'], ['吗', 'ma']],
        0,
        '太 + Adj + 了 (tài rè le) expresses “too / extremely hot!”'
      ),
      blankRead(
        8, 15,
        '天阴了，下午可能___下雨。', 'Tiān yīn le, xiàwǔ kěnéng ___ xiàyǔ.',
        [['会', 'huì'], ['叫', 'jiào'], ['认识', 'rènshi'], ['喝', 'hē']],
        0,
        '会 (huì) is used to predict future likelihood: 会下雨 (“will rain”).'
      ),
      blankRead(
        8, 16,
        '今天天气___？冷不冷？', 'Jīntiān tiānqì ___? Lěng bu lěng?',
        [['怎么样', 'zěnmeyàng'], ['多少钱', 'duōshao qián'], ['几岁', 'jǐ suì'], ['哪国', 'nǎ guó']],
        0,
        '天气怎么样？ is the standard way to ask “How is the weather?”'
      ),
      blankRead(
        8, 17,
        '冬天很冷，我每天都穿___。', 'Dōngtiān hěn lěng, wǒ měitiān dōu chuān ___.',
        [['大衣', 'dàyī'], ['米饭', 'mǐfàn'], ['铅笔', 'qiānbǐ'], ['电影', 'diànyǐng']],
        0,
        '穿 (chuān, to wear) pairs with 大衣 (dàyī, coat/overcoat) in cold winter.'
      ),
      compRead(
        8, 18,
        '昨天还很暖和，今天突然下大雨，气温一下变冷了。',
        'Zuótiān hái hěn nuǎnhuo, jīntiān tūrán xià dàyǔ, qìwēn yíxià biàn lěng le.',
        '今天天气怎么样？', 'Jīntiān tiānqì zěnmeyàng?', 'What is the weather like today?',
        [['下大雨而且冷', 'xià dàyǔ érqiě lěng', 'Heavy rain and cold'], ['非常暖和', 'fēicháng nuǎnhuo', 'Very warm'], ['大晴天', 'dà qíngtiān', 'Very sunny']],
        0,
        '今天突然下大雨，气温一下变冷了 = heavy rain and suddenly cold.'
      ),
      compRead(
        8, 19,
        '周末天气很好，我们一家人去海边玩儿，看到了蓝蓝的大海。',
        'Zhōumò tiānqì hěn hǎo, wǒmen yìjiārén qù hǎibiān wánr, kàndàole lánlán de dàhǎi.',
        '他们周末去了哪儿？', 'Tāmen zhōumò qùle nǎr?', 'Where did the family go on the weekend?',
        [['海边', 'hǎibiān', 'The seaside / beach'], ['医院', 'yīyuàn', 'Hospital'], ['学校', 'xuéxiào', 'School']],
        0,
        '去海边玩儿 means “went to the beach/seaside to have fun.”'
      ),
      compRead(
        8, 20,
        'A：秋天去爬山怎么样？\nB：太好了！山上空气好，树叶也红了。',
        'A: Qiūtiān qù páshān zěnmeyàng?\nB: Tài hǎo le! Shānshàng kōngqì hǎo, shùyè yě hóng le.',
        'B觉得秋天去爬山怎么样？', 'B juéde qiūtiān qù páshān zěnmeyàng?', 'What does B think of hiking in autumn?',
        [['太累了', 'tài lèi le', 'Too tiring'], ['太好了', 'tài hǎo le', 'Great / Wonderful'], ['太冷了', 'tài lěng le', 'Too cold']],
        1,
        '太好了 (tài hǎo le) expresses enthusiastic agreement (“Great!”).'
      ),
    ],
  },

  // =========================================================================
  // SET 9: Health, Feelings & Friends (健康、心情与朋友)
  // =========================================================================
  {
    id: 'hsk1-set-9',
    setNumber: 9,
    hskLevel: 1,
    titleZh: '第九套：健康、心情与朋友',
    titleEn: 'Set 9: Health, Feelings & Friends',
    focusTag: 'Health · Sports · 喜欢 / 能 / 一起',
    estimatedMinutes: 15,
    questions: [
      tfListen(
        9, 1,
        { kind: 'kawaii', key: 'hospital', caption: 'Hospital building with cross' },
        '他发烧了，要去医院看病。', 'Tā fāshāo le, yào qù yīyuàn kànbìng.', 'He has a fever and needs to go to the hospital.',
        true,
        '医院 (yīyuàn, hospital) matches the hospital building illustration.'
      ),
      tfListen(
        9, 2,
        { kind: 'kawaii', key: 'patient', caption: 'Sick person resting with thermometer' },
        '弟弟感冒了，今天有点儿不舒服。', 'Dìdi gǎnmào le, jīntiān yǒudiǎnr bù shūfu.', 'Younger brother caught a cold and feels unwell today.',
        true,
        '感冒、不舒服 (cold, feeling unwell) matches the sick patient illustration.'
      ),
      tfListen(
        9, 3,
        { kind: 'kawaii', key: 'sport', caption: 'Sports & running illustration' },
        '这是我昨天买的词典。', 'Zhè shì wǒ zuótiān mǎi de cídiǎn.', 'This is the dictionary I bought yesterday.',
        false,
        '词典 (dictionary) does not match the sports/exercise illustration.'
      ),
      dlgListen(
        9, 4,
        { zh: '你怎么了？脸色不太好。', pinyin: 'Nǐ zěnme le? Liǎnsè bú tài hǎo.', en: 'What’s wrong? You don’t look too well.' },
        { zh: '我头有点儿疼，可能昨晚没睡好。', pinyin: 'Wǒ tóu yǒudiǎnr téng, kěnéng zuówǎn méi shuìhǎo.', en: 'My head hurts a little—maybe I didn’t sleep well last night.' },
        '他哪儿不舒服？', 'Tā nǎr bù shūfu?', 'Where does he feel uncomfortable?',
        [['头疼', 'tóuténg', 'Headache'], ['脚疼', 'jiǎoténg', 'Foot hurts'], ['手疼', 'shǒuténg', 'Hand hurts']],
        0,
        '我头有点儿疼 means “My head hurts a little.”'
      ),
      dlgListen(
        9, 5,
        { zh: '医生，我感冒了，要注意什么？', pinyin: 'Yīshēng, wǒ gǎnmào le, yào zhùyì shénme?', en: 'Doctor, I have a cold—what should I pay attention to?' },
        { zh: '多喝热水，按时吃药，好好休息。', pinyin: 'Duō hē rè shuǐ, ànshí chīyào, hǎohāo xiūxi.', en: 'Drink plenty of hot water, take medicine on time, and rest well.' },
        '医生没有让病人做什么？', 'Yīshēng méiyǒu ràng bìngrén zuò shénme?', 'What did the doctor NOT tell the patient to do?',
        [['多喝热水', 'duō hē rè shuǐ', 'Drink hot water'], ['好好休息', 'hǎohāo xiūxi', 'Rest well'], ['去游泳', 'qù yóuyǒng', 'Go swimming']],
        2,
        'The doctor advised hot water, medicine, and rest — not swimming (游泳).'
      ),
      dlgListen(
        9, 6,
        { zh: '今天你怎么这么开心？', pinyin: 'Jīntiān nǐ zěnme zhème kāixīn?', en: 'Why are you so happy today?' },
        { zh: '我的汉语考试考得很好！', pinyin: 'Wǒ de Hànyǔ kǎoshì kǎo de hěn hǎo!', en: 'I did really well on my Chinese exam!' },
        '他为什么很开心？', 'Tā wèishénme hěn kāixīn?', 'Why is he so happy?',
        [['考得很好', 'kǎo de hěn hǎo', 'Did well on the exam'], ['买到新车了', 'mǎidào xīn chē le', 'Bought a new car'], ['收到礼物了', 'shōudào lǐwù le', 'Received a gift']],
        0,
        '汉语考试考得很好 = did very well on the Chinese exam.'
      ),
      dlgListen(
        9, 7,
        { zh: '周末我们一起去打篮球吧！', pinyin: 'Zhōumò wǒmen yìqǐ qù dǎ lánqiú ba!', en: 'Let’s go play basketball together this weekend!' },
        { zh: '好呀，我最喜欢打篮球了。', pinyin: 'Hǎo ya, wǒ zuì xǐhuan dǎ lánqiú le.', en: 'Sure! Playing basketball is my favorite.' },
        '他们周末要一起做什么？', 'Tāmen zhōumò yào yìqǐ zuò shénme?', 'What will they do together this weekend?',
        [['看电影', 'kàn diànyǐng', 'Watch a movie'], ['打篮球', 'dǎ lánqiú', 'Play basketball'], ['去逛街', 'qù guàngjiē', 'Go shopping']],
        1,
        '一起去打篮球 = play basketball together.'
      ),
      respListen(
        9, 8,
        '我生病了，今天不能去上课。', 'Wǒ shēngbìng le, jīntiān bù néng qù shàngkè.', 'I’m sick and can’t attend class today.',
        '最合适的关心回答是哪一句？', 'Zuì héshì de guānxīn huídá shì nǎ yí jù?', 'Which caring reply fits best?',
        [['好好休息，多喝水！', 'Hǎohāo xiūxi, duō hē shuǐ!', 'Get good rest and drink plenty of water!'], ['不客气！', 'Bú kèqi!', 'You’re welcome!'], ['我也很饿。', 'Wǒ yě hěn è.', 'I’m hungry too.']],
        0,
        '好好休息，多喝水 is the warm, natural Chinese response when someone is sick.'
      ),
      respListen(
        9, 9,
        '我喜欢唱歌，也喜欢跳舞。', 'Wǒ xǐhuan chànggē, yě xǐhuan tiàowǔ.', 'I like singing and I also like dancing.',
        '说话人喜欢什么？', 'Shuōhuàrén xǐhuan shénme?', 'What does the speaker like?',
        [['唱歌和跳舞', 'chànggē hé tiàowǔ', 'Singing & dancing'], ['画画和写字', 'huàhuà hé xiězì', 'Drawing & writing'], ['做饭和喝茶', 'zuòfàn hé hēchá', 'Cooking & tea']],
        0,
        '唱歌 (singing) and 跳舞 (dancing) are both stated directly.'
      ),
      respListen(
        9, 10,
        '好朋友应该互相帮助。', 'Hǎo péngyou yīnggāi hùxiāng bāngzhù.', 'Good friends should help each other.',
        '这句话说的是：', 'Zhè jù huà shuō de shì:', 'This sentence says:',
        [['朋友要互相帮忙', 'Péngyou yào hùxiāng bāngmáng', 'Friends should help each other'], ['朋友不要见面', 'Péngyou búyào jiànmiàn', 'Friends shouldn’t meet'], ['朋友都喜欢茶', 'Péngyou dōu xǐhuan chá', 'Friends all like tea']],
        0,
        '互相帮助 = 互相帮忙 (“help one another”).'
      ),
      tfRead(
        9, 11,
        { kind: 'kawaii', key: 'emotion', caption: 'Smiling face with warm hearts' },
        '收到朋友的礼物，她很开心。', 'Shōudào péngyou de lǐwù, tā hěn kāixīn.',
        true,
        '很开心 (very happy) matches the joyful heart-filled emotion illustration.'
      ),
      tfRead(
        9, 12,
        { kind: 'kawaii', key: 'sport', caption: 'Exercising / running' },
        '他每天早上都去公园跑步锻炼。', 'Tā měitiān zǎoshang dōu qù gōngyuán pǎobù duànliàn.',
        true,
        '跑步锻炼 (jogging and exercising) matches the sports visual.'
      ),
      tfRead(
        9, 13,
        { kind: 'kawaii', key: 'doctor', caption: 'Doctor with stethoscope' },
        '这是一辆红色的汽车。', 'Zhè shì yí liàng hóngsè de qìchē.',
        false,
        '红色的汽车 (red car) does not match the doctor (医生) illustration.'
      ),
      blankRead(
        9, 14,
        '我们___去电影院看电影吧！', 'Wǒmen ___ qù diànyǐngyuàn kàn diànyǐng ba!',
        [['一起', 'yìqǐ'], ['多少', 'duōshao'], ['什么', 'shénme'], ['哪儿', 'nǎr']],
        0,
        '一起 + Verb means doing something together: 一起去看电影.'
      ),
      blankRead(
        9, 15,
        '他生病了，今天不___去打球。', 'Tā shēngbìng le, jīntiān bù ___ qù dǎqiú.',
        [['能', 'néng'], ['叫', 'jiào'], ['认识', 'rènshi'], ['是', 'shì']],
        0,
        '不能 (bù néng) expresses inability due to circumstances (being sick).'
      ),
      blankRead(
        9, 16,
        '谢谢你，你真___！', 'Xièxie nǐ, nǐ zhēn ___!',
        [['好', 'hǎo'], ['谁', 'shéi'], ['几', 'jǐ'], ['吗', 'ma']],
        0,
        '你真好 (nǐ zhēn hǎo) means “You are so kind/nice!”'
      ),
      blankRead(
        9, 17,
        '吃药以后，我感觉___多了。', 'Chīyào yǐhòu, wǒ gǎnjué ___ duō le.',
        [['舒服', 'shūfu'], ['苹果', 'píngguǒ'], ['星期', 'xīngqī'], ['桌子', 'zhuōzi']],
        0,
        '舒服多了 (shūfu duō le) means “feel much more comfortable / much better.”'
      ),
      compRead(
        9, 18,
        '爷爷每天早上六点起床，先去公园散步半个小时，再回家喝茶看报纸。',
        'Yéye měitiān zǎoshang liù diǎn qǐchuáng, xiān qù gōngyuán sànbù bàn ge xiǎoshí, zài huíjiā hēchá kàn bàozhǐ.',
        '爷爷去公园做什么？', 'Yéye qù gōngyuán zuò shénme?', 'What does Grandpa do at the park?',
        [['散步', 'sànbù', 'Takes a walk'], ['打篮球', 'dǎ lánqiú', 'Plays basketball'], ['买水果', 'mǎi shuǐguǒ', 'Buys fruit']],
        0,
        '先去公园散步半个小时 = takes a 30-minute walk in the park.'
      ),
      compRead(
        9, 19,
        '小红昨天淋雨感冒了，好朋友小美今天带着水果来看她。',
        'Xiǎohóng zuótiān línyǔ gǎnmào le, hǎo péngyou Xiǎoměi jīntiān dàizhe shuǐguǒ lái kàn tā.',
        '小美带了什么来看小红？', 'Xiǎoměi dàile shénme lái kàn Xiǎohóng?', 'What did Xiaomei bring to visit Xiaohong?',
        [['水果', 'shuǐguǒ', 'Fruit'], ['书', 'shū', 'Books'], ['衣服', 'yīfu', 'Clothes']],
        0,
        '带着水果来看她 = brought fruit to visit her.'
      ),
      compRead(
        9, 20,
        'A：你看起来有点儿累，休息一会儿吧。\nB：谢谢，我喝杯茶就好。',
        'A: Nǐ kàn qǐlái yǒudiǎnr lèi, xiūxi yíhuìr ba.\nB: Xièxie, wǒ hē bēi chá jiù hǎo.',
        'B想做什么来休息一下？', 'B xiǎng zuò shénme lái xiūxi yíxià?', 'What does B want to do to rest a bit?',
        [['喝杯茶', 'hē bēi chá', 'Drink a cup of tea'], ['去跑步', 'qù pǎobù', 'Go running'], ['去学校', 'qù xuéxiào', 'Go to school']],
        0,
        '我喝杯茶就好 = “I’ll just have a cup of tea and be fine.”'
      ),
    ],
  },

  // =========================================================================
  // SET 10: Full Comprehensive HSK 1 Mock Exam (HSK 1 综合模拟)
  // =========================================================================
  {
    id: 'hsk1-set-10',
    setNumber: 10,
    hskLevel: 1,
    titleZh: '第十套：HSK 1 综合模拟',
    titleEn: 'Set 10: Full Comprehensive Mock Exam',
    focusTag: 'All HSK 1 Topics · Capstone Review',
    estimatedMinutes: 15,
    questions: [
      tfListen(
        10, 1,
        { kind: 'scene', key: 'cat-1', caption: 'Kitten daydreaming of a fish' },
        '小猫非常想吃鱼。', 'Xiǎomāo fēicháng xiǎng chī yú.', 'The kitten really wants to eat fish.',
        true,
        '小猫非常想吃鱼 matches the kitten dreaming about a fish.'
      ),
      tfListen(
        10, 2,
        { kind: 'scene', key: 'cafe-2', caption: 'Girl puzzled holding a coffee cup' },
        '她拿着一杯咖啡，好像拿错了。', 'Tā názhe yì bēi kāfēi, hǎoxiàng nácuò le.', 'She is holding a coffee cup and seems to have taken the wrong one.',
        true,
        '拿着咖啡、好像拿错了 matches the puzzled girl holding the coffee cup.'
      ),
      tfListen(
        10, 3,
        { kind: 'kawaii', key: 'plane', caption: 'Airplane in the sky' },
        '他在饭馆里吃饺子。', 'Tā zài fànguǎn lǐ chī jiǎozi.', 'He is eating dumplings at a restaurant.',
        false,
        '吃饺子 (eating dumplings) does not match the airplane (飞机) picture.'
      ),
      dlgListen(
        10, 4,
        { zh: '请问，你们这里有中文报纸吗？', pinyin: 'Qǐngwèn, nǐmen zhèlǐ yǒu Zhōngwén bàozhǐ ma?', en: 'Excuse me, do you have Chinese newspapers here?' },
        { zh: '今天的卖完了，明天早上再来吧。', pinyin: 'Jīntiān de màiwán le, míngtiān zǎoshang zài lái ba.', en: 'Today’s are sold out—please come back tomorrow morning.' },
        '他买到中文报纸了吗？', 'Tā mǎidào Zhōngwén bàozhǐ le ma?', 'Did he get to buy a Chinese newspaper?',
        [['买到了', 'mǎidào le', 'Yes, he bought one'], ['没买到，卖完了', 'méi mǎidào, màiwán le', 'No, sold out'], ['他不想买了', 'tā bù xiǎng mǎi le', 'He doesn’t want one']],
        1,
        '今天的卖完了 means today’s newspapers are sold out, so he didn’t get one.'
      ),
      dlgListen(
        10, 5,
        { zh: '你认识穿红衣服的那个老师吗？', pinyin: 'Nǐ rènshi chuān hóng yīfu de nàge lǎoshī ma?', en: 'Do you know that teacher wearing red clothes?' },
        { zh: '认识，她姓陈，教我们口语课。', pinyin: 'Rènshi, tā xìng Chén, jiāo wǒmen kǒuyǔ kè.', en: 'Yes, her surname is Chen—she teaches our speaking class.' },
        '陈老师教什么课？', 'Chén lǎoshī jiāo shénme kè?', 'What class does Teacher Chen teach?',
        [['口语课', 'kǒuyǔ kè', 'Speaking class'], ['数学课', 'shùxué kè', 'Math class'], ['音乐课', 'yīnyuè kè', 'Music class']],
        0,
        '教我们口语课 = teaches our speaking class.'
      ),
      dlgListen(
        10, 6,
        { zh: '我们几点坐车去博物馆？', pinyin: 'Wǒmen jǐ diǎn zuòchē qù bówùguǎn?', en: 'What time do we take the bus/car to the museum?' },
        { zh: '九点半在地铁站C出口见，十点前能到。', pinyin: 'Jiǔ diǎn bàn zài dìtiězhàn C chūkǒu jiàn, shí diǎn qián néng dào.', en: 'Meet at Subway Exit C at 9:30; we’ll arrive before 10.' },
        '他们约定在哪儿见面？', 'Tāmen yuēdìng zài nǎr jiànmiàn?', 'Where did they agree to meet?',
        [['博物馆门口', 'bówùguǎn ménkǒu', 'Museum entrance'], ['地铁站C出口', 'dìtiězhàn C chūkǒu', 'Subway Station Exit C'], ['学校大门', 'xuéxiào dàmén', 'School main gate']],
        1,
        '在地铁站C出口见 = meet at Subway Station Exit C.'
      ),
      dlgListen(
        10, 7,
        { zh: '这盘炒饭怎么这么咸？', pinyin: 'Zhè pán chǎofàn zěnme zhème xián?', en: 'Why is this plate of fried rice so salty?' },
        { zh: '啊！不好意思，我可能多放了一点儿盐。', pinyin: 'A! Bù hǎoyìsi, wǒ kěnéng duō fàngle yìdiǎnr yán.', en: 'Oh! Sorry, I might have put in a bit too much salt.' },
        '这盘炒饭怎么样？', 'Zhè pán chǎofàn zěnmeyàng?', 'How is this plate of fried rice?',
        [['太甜了', 'tài tián le', 'Too sweet'], ['有点儿咸', 'yǒudiǎnr xián', 'Too salty'], ['太辣了', 'tài là le', 'Too spicy']],
        1,
        '这么咸 (so salty) and 多放了盐 (added too much salt) explain the taste.'
      ),
      respListen(
        10, 8,
        '不好意思，请问洗手间在哪儿？', 'Bù hǎoyìsi, qǐngwèn xǐshǒujiān zài nǎr?', 'Excuse me, where is the restroom?',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['往前走，在右边。', 'Wǎng qián zǒu, zài yòubiān.', 'Go forward, on the right.'], ['洗手间很大。', 'Xǐshǒujiān hěn dà.', 'The restroom is big.'], ['不客气。', 'Bú kèqi.', 'You’re welcome.']],
        0,
        '往前走，在右边 gives clear directions to the restroom.'
      ),
      respListen(
        10, 9,
        '祝你生日快乐！', 'Zhù nǐ shēngrì kuàilè!', 'Happy birthday to you!',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['谢谢你！', 'Xièxie nǐ!', 'Thank you!'], ['没关系。', 'Méi guānxi.', 'No problem.'], ['请问。', 'Qǐngwèn.', 'Excuse me.']],
        0,
        '谢谢你 (Thank you!) is the warm reply to birthday wishes.'
      ),
      respListen(
        10, 10,
        '因为今天下雨，所以我们没去爬山。', 'Yīnwèi jīntiān xiàyǔ, suǒyǐ wǒmen méi qù páshān.', 'Because it rained today, we didn’t go hiking.',
        '他们为什么没去爬山？', 'Tāmen wèishénme méi qù páshān?', 'Why didn’t they go hiking?',
        [['因为下雨了', 'Yīnwèi xiàyǔ le', 'Because it rained'], ['因为太晚了', 'Yīnwèi tài wǎn le', 'Because it was too late'], ['因为生病了', 'Yīnwèi shēngbìng le', 'Because they were sick']],
        0,
        '因为今天下雨 explicitly gives rain as the reason.'
      ),
      tfRead(
        10, 11,
        { kind: 'kawaii', key: 'book', caption: 'Open textbook' },
        '我喜欢在周末读中文书。', 'Wǒ xǐhuan zài zhōumò dú Zhōngwén shū.',
        true,
        '读中文书 (reading Chinese books) matches the open book illustration.'
      ),
      tfRead(
        10, 12,
        { kind: 'kawaii', key: 'money', caption: 'Wallet and coins' },
        '买这两张电影票花了一百块钱。', 'Mǎi zhè liǎng zhāng diànyǐngpiào huāle yìbǎi kuài qián.',
        true,
        '花了一百块钱 (spent 100 yuan) matches the money illustration.'
      ),
      tfRead(
        10, 13,
        { kind: 'kawaii', key: 'hospital', caption: 'Hospital building' },
        '今天天气真好，我们去海边游泳吧。', 'Jīntiān tiānqì zhēn hǎo, wǒmen qù hǎibiān yóuyǒng ba.',
        false,
        '去海边游泳 (going to the beach to swim) does not match the hospital building.'
      ),
      blankRead(
        10, 14,
        '___今天太冷了，所以我没出门。', '___ jīntiān tài lěng le, suǒyǐ wǒ méi chūmén.',
        [['因为', 'yīnwèi'], ['但是', 'dànshì'], ['还是', 'háishi'], ['或者', 'huòzhě']],
        0,
        '因为…，所以… (“because …, therefore …”) is an essential HSK 1 conjunction pair.'
      ),
      blankRead(
        10, 15,
        '桌子上有一___猫和两条鱼。', 'Zhuōzi shàng yǒu yì ___ māo hé liǎng tiáo yú.',
        [['只', 'zhī'], ['本', 'běn'], ['杯', 'bēi'], ['件', 'jiàn']],
        0,
        '只 (zhī) is the standard measure word for small animals like cats (一只猫).'
      ),
      blankRead(
        10, 16,
        '你去___中国吗？', 'Nǐ qù ___ Zhōngguó ma?',
        [['过', 'guo'], ['吗', 'ma'], ['的', 'de'], ['呢', 'ne']],
        0,
        'Verb + 过 (qùguo) asks about past life experience: “Have you ever been to China?”'
      ),
      blankRead(
        10, 17,
        '昨天我买的东西___在车上了。', 'Zuótiān wǒ mǎi de dōngxi ___ zài chē shàng le.',
        [['忘', 'wàng'], ['喝', 'hē'], ['听', 'tīng'], ['叫', 'jiào']],
        0,
        '忘在车上了 means “forgot/left it in the car.”'
      ),
      compRead(
        10, 18,
        '大卫在大学学了半年汉语。现在他能用汉语点菜、买东西，还会坐地铁。',
        'Dàwèi zài dàxué xuéle bàn nián Hànyǔ. Xiànzài tā néng yòng Hànyǔ diǎncài, mǎi dōngxi, hái huì zuò dìtiě.',
        '大卫学了多长时间汉语？', 'Dàwèi xuéle duō cháng shíjiān Hànyǔ?', 'How long has David studied Chinese?',
        [['一个月', 'yí ge yuè', '1 month'], ['半年', 'bàn nián', 'Half a year'], ['三年', 'sān nián', '3 years']],
        1,
        '学了半年汉语 means “studied Chinese for half a year.”'
      ),
      compRead(
        10, 19,
        '明天是妈妈的生日，爸爸打算做晚饭，我和妹妹去买一个大蛋糕。',
        'Míngtiān shì māma de shēngrì, bàba dǎsuàn zuò wǎnfàn, wǒ hé mèimei qù mǎi yí ge dà dàngāo.',
        '谁打算做晚饭？', 'Shéi dǎsuàn zuò wǎnfàn?', 'Who plans to cook dinner?',
        [['爸爸', 'bàba', 'Dad'], ['妈妈', 'māma', 'Mom'], ['妹妹', 'mèimei', 'Younger sister']],
        0,
        '爸爸打算做晚饭 = Dad plans to cook dinner.'
      ),
      compRead(
        10, 20,
        'A：请问，这附近有银行吗？\nB：前面路口往左拐，走两分钟就能看见。',
        'A: Qǐngwèn, zhè fùjìn yǒu yínháng ma?\nB: Qiánmiàn lùkǒu wǎng zuǒ guǎi, zǒu liǎng fēnzhōng jiù néng kànjiàn.',
        '银行离这里远吗？', 'Yínháng lí zhèlǐ yuǎn ma?', 'Is the bank far from here?',
        [['很远', 'hěn yuǎn', 'Very far'], ['很近，走两分钟', 'hěn jìn, zǒu liǎng fēnzhōng', 'Very close, 2-min walk'], ['没有银行', 'méiyǒu yínháng', 'No bank nearby']],
        1,
        '走两分钟就能看见 (2-minute walk) means the bank is very close (很近).'
      ),
    ],
  },
];
