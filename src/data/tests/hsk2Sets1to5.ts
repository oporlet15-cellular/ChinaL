import { HskTestSet } from '../../types';
import { createTestBuilders } from './builders';

const { tfListen, dlgListen, respListen, tfRead, blankRead, compRead } = createTestBuilders(2);

export const HSK2_SETS_1_TO_5: HskTestSet[] = [
  // =========================================================================
  // HSK 2 · SET 1: Commuting, Subway & Travel (出行与交通)
  // =========================================================================
  {
    id: 'hsk2-set-1',
    setNumber: 1,
    hskLevel: 2,
    titleZh: '第一套：出行与交通',
    titleEn: 'Set 1: Commuting, Subway & Travel',
    focusTag: 'Transit · 离 / 从…到… / 换乘',
    estimatedMinutes: 18,
    questions: [
      tfListen(
        1, 1,
        { kind: 'kawaii', key: 'subway', caption: 'Subway train at platform' },
        '坐地铁去博物馆比开车快多了。', 'Zuò dìtiě qù bówùguǎn bǐ kāichē kuài duō le.', 'Taking the subway to the museum is much faster than driving.',
        true,
        '坐地铁 (taking the subway) matches the subway train illustration.'
      ),
      tfListen(
        1, 2,
        { kind: 'kawaii', key: 'plane', caption: 'Airplane in flight' },
        '他昨天买了一张去广州的机票。', 'Tā zuótiān mǎile yì zhāng qù Guǎngzhōu de jīpiào.', 'He bought a plane ticket to Guangzhou yesterday.',
        true,
        '机票 (plane ticket) relates directly to flying by airplane.'
      ),
      tfListen(
        1, 3,
        { kind: 'kawaii', key: 'map', caption: 'Folded travel map' },
        '这碗面条非常热，请慢点儿吃。', 'Zhè wǎn miàntiáo fēicháng rè, qǐng màndiǎnr chī.', 'This bowl of noodles is very hot; please eat slowly.',
        false,
        '面条 (noodles) does not match the map (地图) illustration.'
      ),
      dlgListen(
        1, 4,
        { zh: '请问，从这儿到历史博物馆怎么坐地铁？', pinyin: 'Qǐngwèn, cóng zhèr dào lìshǐ bówùguǎn zěnme zuò dìtiě?', en: 'Excuse me, how do I take the subway from here to the history museum?' },
        { zh: '先坐一号线，坐三站以后换乘二号线。', pinyin: 'Xiān zuò yīhào xiàn, zuò sān zhàn yǐhòu huànchéng èrhào xiàn.', en: 'Take Line 1 first, then transfer to Line 2 after three stops.' },
        '他坐几站以后要换乘？', 'Tā zuò jǐ zhàn yǐhòu yào huànchéng?', 'After how many stops does he need to transfer?',
        [['两站', 'liǎng zhàn', '2 stops'], ['三站', 'sān zhàn', '3 stops'], ['四站', 'sì zhàn', '4 stops']],
        1,
        '坐三站以后换乘二号线 = transfer after 3 stops.'
      ),
      dlgListen(
        1, 5,
        { zh: '你家离公司远不远？', pinyin: 'Nǐ jiā lí gōngsī yuǎn bu yuǎn?', en: 'Is your home far from the company?' },
        { zh: '有点儿远，骑自行车要半个小时，坐地铁只要十分钟。', pinyin: 'Yǒudiǎnr yuǎn, qí zìxíngchē yào bàn ge xiǎoshí, zuò dìtiě zhǐ yào shí fēnzhōng.', en: 'A bit far: 30 minutes by bike, only 10 minutes by subway.' },
        '他骑自行车去公司要多长时间？', 'Tā qí zìxíngchē qù gōngsī yào duō cháng shíjiān?', 'How long does biking to work take?',
        [['十分钟', 'shí fēnzhōng', '10 minutes'], ['半个小时', 'bàn ge xiǎoshí', '30 minutes'], ['一个小时', 'yí ge xiǎoshí', '1 hour']],
        1,
        '骑自行车要半个小时 = biking takes half an hour.'
      ),
      dlgListen(
        1, 6,
        { zh: '不好意思，这趟公共汽车到火车南站吗？', pinyin: 'Bù hǎoyìsi, zhè tàng gōnggòng qìchē dào Huǒchē Nánzhàn ma?', en: 'Excuse me, does this bus go to South Railway Station?' },
        { zh: '不到，你得去马路对面坐108路。', pinyin: 'Bú dào, nǐ děi qù mǎlù duìmiàn zuò yīlíngbā lù.', en: 'No, you have to cross the street and take Bus 108.' },
        '说话人应该坐几路车？', 'Shuōhuàrén yīnggāi zuò jǐ lù chē?', 'Which bus number should the speaker take?',
        [['108路', 'yīlíngbā lù', 'Bus 108'], ['180路', 'yībālíng lù', 'Bus 180'], ['102路', 'yīlíng’èr lù', 'Bus 102']],
        0,
        '去马路对面坐108路 = take Bus 108 across the street.'
      ),
      dlgListen(
        1, 7,
        { zh: '你的航班是明天几点起飞？', pinyin: 'Nǐ de hángbān shì míngtiān jǐ diǎn qǐfēi?', en: 'What time does your flight take off tomorrow?' },
        { zh: '上午十一点，所以我八点半就得出发去机场。', pinyin: 'Shàngwǔ shíyī diǎn, suǒyǐ wǒ bā diǎn bàn jiù děi chūfā qù jīchǎng.', en: '11:00 AM, so I have to leave for the airport at 8:30.' },
        '他打算几点出发去机场？', 'Tā dǎsuàn jǐ diǎn chūfā qù jīchǎng?', 'When does he plan to leave for the airport?',
        [['八点半', 'bā diǎn bàn', '8:30 AM'], ['九点半', 'jiǔ diǎn bàn', '9:30 AM'], ['十一点', 'shíyī diǎn', '11:00 AM']],
        0,
        '八点半就得出发去机场 = leaving for the airport at 8:30 AM.'
      ),
      respListen(
        1, 8,
        '从地铁B出口出来，往左走两百米就是书店。', 'Cóng dìtiě B chūkǒu chūlái, wǎng zuǒ zǒu liǎngbǎi mǐ jiùshì shūdiàn.', 'Come out of Subway Exit B and walk 200 meters left to reach the bookstore.',
        '出地铁以后往哪边走？', 'Chū dìtiě yǐhòu wǎng nǎ biān zǒu?', 'Which way do you walk after exiting the subway?',
        [['往左走', 'wǎng zuǒ zǒu', 'Walk left'], ['往右走', 'wǎng yòu zǒu', 'Walk right'], ['往后走', 'wǎng hòu zǒu', 'Walk backward']],
        0,
        '往左走两百米 = walk 200 meters to the left.'
      ),
      respListen(
        1, 9,
        '路上堵车，我可能要晚到十五分钟。', 'Lùshàng dǔchē, wǒ kěnéng yào wǎndào shíwǔ fēnzhōng.', 'There’s traffic on the road; I might be 15 minutes late.',
        '他为什么会晚到？', 'Tā wèishénme huì wǎndào?', 'Why might he arrive late?',
        [['路上堵车', 'lùshàng dǔchē', 'Traffic jam'], ['忘带钱包', 'wàng dài qiánbāo', 'Forgot wallet'], ['生病了', 'shēngbìng le', 'Got sick']],
        0,
        '路上堵车 (traffic jam on the road) is the stated cause.'
      ),
      respListen(
        1, 10,
        '别忘了带身份证和车票！', 'Bié wàngle dài shēnfènzhèng hé chēpiào!', 'Don’t forget to bring your ID card and train ticket!',
        '这句话是在提醒别人什么？', 'Zhè jù huà shì zài tíxǐng biérén shénme?', 'What is this sentence reminding someone to do?',
        [['带好证件和票', 'dàihǎo zhèngjiàn hé piào', 'Bring ID and ticket'], ['多穿衣服', 'duō chuān yīfu', 'Wear more clothes'], ['早点睡觉', 'zǎodiǎn shuìjiào', 'Sleep early']],
        0,
        '别忘了带身份证和车票 reminds the traveler to bring ID and ticket.'
      ),
      tfRead(
        1, 11,
        { kind: 'kawaii', key: 'vehicle', caption: 'Car driving along road' },
        '爸爸每天开车送妹妹去上学。', 'Bàba měitiān kāichē sòng mèimei qù shàngxué.',
        true,
        '开车 (driving a car) matches the car illustration.'
      ),
      tfRead(
        1, 12,
        { kind: 'kawaii', key: 'direction', caption: 'Direction arrows sign' },
        '路口有一个指方向的牌子。', 'Lùkǒu yǒu yí ge zhǐ fāngxiàng de páizi.',
        true,
        '指方向的牌子 (direction sign) matches the signpost illustration.'
      ),
      tfRead(
        1, 13,
        { kind: 'kawaii', key: 'museum', caption: 'Classic museum building' },
        '她正在厨房里炒菜。', 'Tā zhèngzài chúfáng lǐ chǎocài.',
        false,
        '在厨房炒菜 (cooking in the kitchen) contradicts the museum building.'
      ),
      blankRead(
        1, 14,
        '我家___地铁站很近，走路只要三分钟。', 'Wǒ jiā ___ dìtiězhàn hěn jìn, zǒulù zhǐ yào sān fēnzhōng.',
        [['离', 'lí'], ['比', 'bǐ'], ['给', 'gěi'], ['把', 'bǎ']],
        0,
        'A 离 B + 近/远 is the standard HSK 2 pattern for distance between two places.'
      ),
      blankRead(
        1, 15,
        '___北京到上海坐高铁大概五个小时。', '___ Běijīng dào Shànghǎi zuò gāotiě dàgài wǔ ge xiǎoshí.',
        [['从', 'cóng'], ['在', 'zài'], ['往', 'wǎng'], ['对', 'duì']],
        0,
        '从 A 到 B (“from A to B”) expresses origin and destination.'
      ),
      blankRead(
        1, 16,
        '前面路口___右转就能看见机场巴士站。', 'Qiánmiàn lùkǒu ___ yòu zhuǎn jiù néng kànjiàn jīchǎng bāshìzhàn.',
        [['往', 'wǎng'], ['离', 'lí'], ['比', 'bǐ'], ['被', 'bèi']],
        0,
        '往 + Direction + Verb (往右转, turn right) gives directions.'
      ),
      blankRead(
        1, 17,
        '你坐过高铁___？又快又稳。', 'Nǐ zuòguo gāotiě ___? Yòu kuài yòu wěn.',
        [['吗', 'ma'], ['了', 'le'], ['过', 'guo'], ['着', 'zhe']],
        0,
        '吗 turns a statement with 过 into a yes/no experience question: 你坐过高铁吗？'
      ),
      compRead(
        1, 18,
        '为了不堵车，王经理平时都坐地铁上班。只有下雨天或者行李多的时候，他才打出租车。',
        'Wèile bù dǔchē, Wáng jīnglǐ píngshí dōu zuò dìtiě shàngbān. Zhǐyǒu xiàyǔtiān huòzhě xíngli duō de shíhou, tā cái dǎ chūzūchē.',
        '王经理什么时候会打出租车？', 'Wáng jīnglǐ shénme shíhou huì dǎ chūzūchē?', 'When does Manager Wang take a taxi?',
        [['下雨或行李多时', 'xiàyǔ huò xíngli duō shí', 'When raining or with lots of luggage'], ['每天早上', 'měitiān zǎoshang', 'Every morning'], ['从不打车', 'cóngbù dǎchē', 'Never takes taxis']],
        0,
        '只有下雨天或者行李多的时候，他才打出租车.'
      ),
      compRead(
        1, 19,
        '高铁上午九点十分发车，请旅客提前三十分钟到候车室检票。',
        'Gāotiě shàngwǔ jiǔ diǎn shí fēn fāchē, qǐng lǚkè tíqián sānshí fēnzhōng dào hòuchēshì jiǎnpiào.',
        '旅客最好几点前到候车室？', 'Lǚkè zuìhǎo jǐ diǎn qián dào hòuchēshì?', 'By what time should passengers arrive at the waiting hall?',
        [['八点四十', 'bā diǎn sìshí', '8:40 AM'], ['九点十分', 'jiǔ diǎn shí fēn', '9:10 AM'], ['九点四十', 'jiǔ diǎn sìshí', '9:40 AM']],
        0,
        '30 minutes before 9:10 AM is 8:40 AM (八点四十).'
      ),
      compRead(
        1, 20,
        'A：请问，去动物园坐二号线对吗？\nB：对，坐四站，在动物园站下车，从A出口出去就是大门。',
        'A: Qǐngwèn, qù dòngwùyuán zuò èrhào xiàn duì ma?\nB: Duì, zuò sì zhàn, zài Dòngwùyuán zhàn xiàchē, cóng A chūkǒu chūqù jiùshì dàmén.',
        '去动物园应该从哪个出口出去？', 'Qù dòngwùyuán yīnggāi cóng nǎge chūkǒu chūqù?', 'Which exit leads to the zoo entrance?',
        [['A出口', 'A chūkǒu', 'Exit A'], ['B出口', 'B chūkǒu', 'Exit B'], ['C出口', 'C chūkǒu', 'Exit C']],
        0,
        '从A出口出去就是大门 = Exit A leads straight to the main gate.'
      ),
    ],
  },

  // =========================================================================
  // HSK 2 · SET 2: Restaurants, Cooking & Taste (点菜与美食)
  // =========================================================================
  {
    id: 'hsk2-set-2',
    setNumber: 2,
    hskLevel: 2,
    titleZh: '第二套：点菜与美食',
    titleEn: 'Set 2: Restaurants, Cooking & Taste',
    focusTag: 'Dining · 比 / 更 / 得 / 味道',
    estimatedMinutes: 18,
    questions: [
      tfListen(
        2, 1,
        { kind: 'scene', key: 'tale-noodles', caption: 'Steaming noodle bowl' },
        '这家面馆的牛肉面做得非常地道。', 'Zhè jiā miànguǎn de niúròumiàn zuò de fēicháng dìdao.', 'The beef noodles at this noodle shop are very authentic.',
        true,
        '牛肉面 (beef noodles) matches the steaming bowl of noodles.'
      ),
      tfListen(
        2, 2,
        { kind: 'scene', key: 'cafe-1', caption: 'Iced coffee drink' },
        '他点了一杯冰咖啡，加了一点儿牛奶。', 'Tā diǎnle yì bēi bīng kāfēi, jiāle yìdiǎnr niúnǎi.', 'He ordered an iced coffee with a little milk.',
        true,
        '冰咖啡 (iced coffee) matches the illustration.'
      ),
      tfListen(
        2, 3,
        { kind: 'kawaii', key: 'food', caption: 'Bowl of rice and dishes' },
        '外面的风太大了，树叶都吹掉了。', 'Wàimiàn de fēng tài dà le, shùyè dōu chuīdiào le.', 'The wind outside is so strong all the leaves blew off.',
        false,
        '刮风、树叶 (wind and leaves) does not match the food bowl illustration.'
      ),
      dlgListen(
        2, 4,
        { zh: '你觉得今天的鱼做得怎么样？', pinyin: 'Nǐ juéde jīntiān de yú zuò de zěnmeyàng?', en: 'How do you think today’s fish turned out?' },
        { zh: '比上次做得更好吃，就是稍微咸了一点儿。', pinyin: 'Bǐ shàngcì zuò de gèng hǎochī, jiùshì shāowēi xiánle yìdiǎnr.', en: 'Even tastier than last time, just slightly salty.' },
        '今天的鱼味道怎么样？', 'Jīntiān de yú wèidào zěnmeyàng?', 'How does today’s fish taste?',
        [['更好吃但有点咸', 'gèng hǎochī dàn yǒudiǎn xián', 'Tastier, a bit salty'], ['太甜了', 'tài tián le', 'Too sweet'], ['不如上次好吃', 'bùrú shàngcì hǎochī', 'Worse than last time']],
        0,
        '比上次做得更好吃，就是稍微咸了一点儿.'
      ),
      dlgListen(
        2, 5,
        { zh: '我们点几个菜合适？', pinyin: 'Wǒmen diǎn jǐ ge cài héshì?', en: 'How many dishes should we order?' },
        { zh: '咱们四个人，点四个菜再加一个汤就够了，别浪费。', pinyin: 'Zánmen sì ge rén, diǎn sì ge cài zài jiā yí ge tāng jiù gòu le, bié làngfèi.', en: 'There are four of us—four dishes plus a soup is enough, don’t waste food.' },
        '他们打算点几个菜和一个汤？', 'Tāmen dǎsuàn diǎn jǐ ge cài hé yí ge tāng?', 'How many dishes plus soup will they order?',
        [['四个菜一个汤', 'sì ge cài yí ge tāng', '4 dishes & 1 soup'], ['两个菜一个汤', 'liǎng ge cài yí ge tāng', '2 dishes & 1 soup'], ['六个菜一个汤', 'liù ge cài yí ge tāng', '6 dishes & 1 soup']],
        0,
        '点四个菜再加一个汤就够了.'
      ),
      dlgListen(
        2, 6,
        { zh: '服务员，麻烦拿一双筷子和一个勺子。', pinyin: 'Fúwùyuán, máfan ná yì shuāng kuàizi hé yí ge sháozi.', en: 'Waiter, please bring a pair of chopsticks and a spoon.' },
        { zh: '好的，马上给您拿过来，请稍等。', pinyin: 'Hǎo de, mǎshàng gěi nín ná guòlái, qǐng shāoděng.', en: 'Sure, bringing them right over—please wait a moment.' },
        '客人要服务员拿什么？', 'Kèrén yào fúwùyuán ná shénme?', 'What did the customer ask for?',
        [['筷子和勺子', 'kuàizi hé sháozi', 'Chopsticks & spoon'], ['菜单和茶', 'càidān hé chá', 'Menu & tea'], ['冰水和纸', 'bīngshuǐ hé zhǐ', 'Ice water & napkins']],
        0,
        '一双筷子和一个勺子 = a pair of chopsticks and a spoon.'
      ),
      dlgListen(
        2, 7,
        { zh: '周末我请客，你想吃川菜还是粤菜？', pinyin: 'Zhōumò wǒ qǐngkè, nǐ xiǎng chī Chuāncài háishi Yuècài?', en: 'My treat this weekend—Sichuan food or Cantonese food?' },
        { zh: '我最近喉咙痛，吃不了辣的，咱们吃粤菜吧。', pinyin: 'Wǒ zuìjìn hóulóng tòng, chībùliǎo là de, zánmen chī Yuècài ba.', en: 'My throat hurts lately and I can’t eat spicy food—let’s have Cantonese.' },
        '他们周末打算吃什么菜？', 'Tāmen zhōumò dǎsuàn chī shénme cài?', 'What cuisine will they eat this weekend?',
        [['粤菜', 'Yuècài', 'Cantonese food'], ['川菜', 'Chuāncài', 'Sichuan food'], ['西餐', 'Xīcān', 'Western food']],
        0,
        'Because he can’t eat spicy food, he chooses 粤菜 (Cantonese cuisine).'
      ),
      respListen(
        2, 8,
        '今天这顿饭我来买单吧，上次是你请的。', 'Jīntiān zhè dùn fàn wǒ lái mǎidān ba, shàngcì shì nǐ qǐng de.', 'Let me pay the bill today since you treated last time.',
        '这句话是什么意思？', 'Zhè jù huà shì shénme yìsi?', 'What does the speaker want to do?',
        [['今天他付钱', 'Jīntiān tā fùqián', 'Pay for the meal today'], ['今天AA制', 'Jīntiān AA zhì', 'Split the bill'], ['今天不吃饭', 'Jīntiān bù chīfàn', 'Skip the meal']],
        0,
        '我来买单 (mǎidān) means “I’ll pay the check.”'
      ),
      respListen(
        2, 9,
        '面包已经凉了，热一下再吃吧。', 'Miànbāo yǐjīng liáng le, rè yíxià zài chī ba.', 'The bread has already gone cold—heat it up before eating.',
        '为什么建议热一下再吃？', 'Wèishénme jiànyì rè yíxià zài chī?', 'Why warm it up first?',
        [['面包凉了', 'miànbāo liáng le', 'The bread got cold'], ['面包太烫了', 'miànbāo tài tàng le', 'It’s too scalding'], ['面包没买', 'miànbāo méi mǎi', 'Not bought yet']],
        0,
        '面包已经凉了 = the bread has cooled down.'
      ),
      respListen(
        2, 10,
        '这家餐厅人太多了，咱们得等二十分钟才有位子。', 'Zhè jiā cāntīng rén tài duō le, zánmen děi děng èrshí fēnzhōng cái yǒu wèizi.', 'This restaurant is too crowded—we have to wait 20 minutes for a seat.',
        '现在餐厅里怎么样？', 'Xiànzài cāntīng lǐ zěnmeyàng?', 'What is the restaurant like right now?',
        [['人很多，要等位', 'rén hěn duō, yào děngwèi', 'Crowded, need to wait'], ['已经关门了', 'yǐjīng guānmén le', 'Already closed'], ['一个人都没有', 'yí ge rén dōu méiyǒu', 'Completely empty']],
        0,
        '人太多了，得等二十分钟才有位子.'
      ),
      tfRead(
        2, 11,
        { kind: 'kawaii', key: 'fruit', caption: 'Fresh fruit basket' },
        '饭后吃点新鲜水果对身体很有好处。', 'Fànhòu chī diǎn xīnxiān shuǐguǒ duì shēntǐ hěn yǒu hǎochu.',
        true,
        '新鲜水果 (fresh fruit) matches the fruit illustration.'
      ),
      tfRead(
        2, 12,
        { kind: 'scene', key: 'tale-tea', caption: 'Warm cup of tea' },
        '爷爷每天下午都喜欢泡一壶绿茶。', 'Yéye měitiān xiàwǔ dōu xǐhuan pào yì hú lǜchá.',
        true,
        '泡绿茶 (brewing green tea) matches the teacup artwork.'
      ),
      tfRead(
        2, 13,
        { kind: 'scene', key: 'cat-3', caption: 'Girl serving warm food' },
        '他正在飞机场等飞机。', 'Tā zhèngzài fēijīchǎng děng fēijī.',
        false,
        '在飞机场等飞机 (waiting at the airport) contradicts serving warm food.'
      ),
      blankRead(
        2, 14,
        '妈妈做菜做___比饭馆还好吃。', 'Māma zuòcài zuò ___ bǐ fànguǎn hái hǎochī.',
        [['得', 'de'], ['的', 'de'], ['地', 'de'], ['了', 'le']],
        0,
        'Use structural particle 得 (de) after a verb to introduce a degree complement: 做得好吃.'
      ),
      blankRead(
        2, 15,
        '西瓜___苹果大得多。', 'Xīguā ___ píngguǒ dà de duō.',
        [['比', 'bǐ'], ['离', 'lí'], ['给', 'gěi'], ['和', 'hé']],
        0,
        'A 比 B + Adj + 得多 means “A is much more [Adj] than B.”'
      ),
      blankRead(
        2, 16,
        '今天太冷了，我___想喝碗热汤。', 'Jīntiān tài lěng le, wǒ ___ xiǎng hē wǎn rè tāng.',
        [['更', 'gèng'], ['几', 'jǐ'], ['谁', 'shéi'], ['吗', 'ma']],
        0,
        '更 (gèng, even more) emphasizes wanting hot soup on a cold day.'
      ),
      blankRead(
        2, 17,
        '请别放太多糖，我___吃太甜的东西。', 'Qǐng bié fàng tài duō táng, wǒ ___ chī tài tián de dōngxi.',
        [['不太喜欢', 'bú tài xǐhuan'], ['很高兴', 'hěn gāoxìng'], ['正在', 'zhèngzài'], ['已经', 'yǐjīng']],
        0,
        '不太喜欢 (“don’t really like”) explains why they ask for less sugar.'
      ),
      compRead(
        2, 18,
        '以前我不会做饭，每天都点外卖。今年我跟妈妈学了几个简单的中国菜，现在周末经常自己做饭。',
        'Yǐqián wǒ bú huì zuòfàn, měitiān dōu diǎn wàimài. Jīnnián wǒ gēn māma xuéle jǐ ge jiǎndān de Zhōngguócài, xiànzài zhōumò jīngcháng zìjǐ zuòfàn.',
        '他跟谁学做中国菜？', 'Tā gēn shéi xué zuò Zhōngguócài?', 'Who taught him to cook Chinese dishes?',
        [['妈妈', 'māma', 'His mother'], ['同学', 'tóngxué', 'Classmates'], ['厨师', 'chúshī', 'A chef']],
        0,
        '今年我跟妈妈学了几个简单的中国菜.'
      ),
      compRead(
        2, 19,
        '这家奶茶店的招牌是珍珠奶茶，可以选无糖、半糖或者全糖，还可以加冰或去冰。',
        'Zhè jiā nǎichádiàn de zhāopái shì zhēnzhū nǎichá, kěyǐ xuǎn wútáng, bàntáng huòzhě quántáng, hái kěyǐ jiābīng huò qùbīng.',
        '在这家店买奶茶不可以选什么？', 'Zài zhè jiā diàn mǎi nǎichá bù kěyǐ xuǎn shénme?', 'Which option is NOT mentioned for ordering milk tea?',
        [['辣度', 'làdù', 'Spice level'], ['甜度', 'tiándù', 'Sugar level'], ['加冰或去冰', 'jiābīng huò qùbīng', 'Ice level']],
        0,
        'Sugar (无糖/半糖/全糖) and ice (加冰/去冰) are offered, not spice level (辣度).'
      ),
      compRead(
        2, 20,
        'A：服务员，请问一共多少钱？\nB：一共九十六块，您有会员卡吗？有卡可以打九折。',
        'A: Fúwùyuán, qǐngwèn yígòng duōshao qián?\nB: Yígòng jiǔshíliù kuài, nín yǒu huìyuánkǎ ma? Yǒu kǎ kěyǐ dǎ jiǔzhé.',
        '有会员卡有什么优惠？', 'Yǒu huìyuánkǎ yǒu shénme yōuhuì?', 'What perk comes with a membership card?',
        [['可以打九折', 'kěyǐ dǎ jiǔzhé', '10% off (9折)'], ['免费送咖啡', 'miǎnfèi sòng kāfēi', 'Free coffee'], ['免单', 'miǎndān', 'Free meal']],
        0,
        '打九折 means 10% off (paying 90% of the price).'
      ),
    ],
  },

  // =========================================================================
  // HSK 2 · SET 3: Plans, Appointments & Time (时间与约会)
  // =========================================================================
  {
    id: 'hsk2-set-3',
    setNumber: 3,
    hskLevel: 2,
    titleZh: '第三套：时间与约会',
    titleEn: 'Set 3: Plans, Appointments & Time',
    focusTag: 'Time Aspect · 已经 / 刚才 / 快要 / 打算',
    estimatedMinutes: 18,
    questions: [
      tfListen(
        3, 1,
        { kind: 'kawaii', key: 'clock', caption: 'Clock showing time' },
        '现在已经八点一刻了，我们快迟到了。', 'Xiànzài yǐjīng bā diǎn yíkè le, wǒmen kuài chídào le.', 'It’s already 8:15; we’re almost late.',
        true,
        '八点一刻 (8:15) matches the clock illustration.'
      ),
      tfListen(
        3, 2,
        { kind: 'kawaii', key: 'calendar', caption: 'Calendar page' },
        '下个月五号是我们的结婚纪念日。', 'Xià ge yuè wǔ hào shì wǒmen de jiéhūn jìniànrì.', 'The 5th of next month is our wedding anniversary.',
        true,
        '下个月五号 (a specific calendar date) matches the calendar illustration.'
      ),
      tfListen(
        3, 3,
        { kind: 'kawaii', key: 'moon', caption: 'Crescent moon at night' },
        '早上七点，太阳已经升起来了。', 'Zǎoshang qī diǎn, tàiyáng yǐjīng shēng qǐlái le.', 'At 7 AM, the sun has already risen.',
        false,
        '早上太阳升起来 (morning sunrise) contradicts the nighttime moon.'
      ),
      dlgListen(
        3, 4,
        { zh: '小张刚才来找你了，你去哪儿了？', pinyin: 'Xiǎo Zhāng gāngcái lái zhǎo nǐ le, nǐ qù nǎr le?', en: 'Xiao Zhang just came looking for you—where were you?' },
        { zh: '我去楼下拿快递了，我现在给他回电话。', pinyin: 'Wǒ qù lóuxià ná kuàidì le, wǒ xiànzài gěi tā huí diànhuà.', en: 'I went downstairs to grab a delivery; I’ll call him back now.' },
        '说话人刚才去楼下干什么了？', 'Shuōhuàrén gāngcái qù lóuxià gàn shénme le?', 'What did the speaker go downstairs to do?',
        [['拿快递', 'ná kuàidì', 'Pick up a package'], ['买咖啡', 'mǎi kāfēi', 'Buy coffee'], ['见朋友', 'jiàn péngyou', 'Meet a friend']],
        0,
        '去楼下拿快递了 = went downstairs to pick up a delivery package.'
      ),
      dlgListen(
        3, 5,
        { zh: '电影七点半开场，咱们几点在电影院门口碰面？', pinyin: 'Diànyǐng qī diǎn bàn kāichǎng, zánmen jǐ diǎn zài diànyǐngyuàn ménkǒu pèngmiàn?', en: 'The movie starts at 7:30—when shall we meet outside the theater?' },
        { zh: '提前二十分钟吧，七点十分见，顺便买爆米花。', pinyin: 'Tíqián èrshí fēnzhōng ba, qī diǎn shí fēn jiàn, shùnbiàn mǎi bàomǐhuā.', en: '20 minutes early—meet at 7:10, and grab popcorn too.' },
        '他们约在几点见面？', 'Tāmen yuē zài jǐ diǎn jiànmiàn?', 'What time did they agree to meet?',
        [['七点十分', 'qī diǎn shí fēn', '7:10 PM'], ['七点半', 'qī diǎn bàn', '7:30 PM'], ['七点整', 'qī diǎn zhěng', '7:00 PM']],
        0,
        '七点十分见 = meet at 7:10.'
      ),
      dlgListen(
        3, 6,
        { zh: '你不是说星期六去爬山吗？怎么改主意了？', pinyin: 'Nǐ búshì shuō xīngqīliù qù páshān ma? Zěnme gǎi zhǔyi le?', en: 'Didn’t you say you’re hiking Saturday? Why the change of plans?' },
        { zh: '星期六要加班，所以我们改到星期天了。', pinyin: 'Xīngqīliù yào jiābān, suǒyǐ wǒmen gǎidào xīngqītiān le.', en: 'I have to work overtime Saturday, so we moved it to Sunday.' },
        '他们改到哪天去爬山？', 'Tāmen gǎidào nǎ tiān qù páshān?', 'Which day did they move the hike to?',
        [['星期天', 'xīngqītiān', 'Sunday'], ['星期五', 'xīngqīwǔ', 'Friday'], ['下星期一', 'xià xīngqīyī', 'Next Monday']],
        0,
        '改到星期天了 = rescheduled to Sunday.'
      ),
      dlgListen(
        3, 7,
        { zh: '你等了多长时间了？真不好意思！', pinyin: 'Nǐ děngle duō cháng shíjiān le? Zhēn bù hǎoyìsi!', en: 'How long have you been waiting? So sorry!' },
        { zh: '没关系，我也刚到五分钟。', pinyin: 'Méi guānxi, wǒ yě gāng dào wǔ fēnzhōng.', en: 'No problem—I only arrived five minutes ago too.' },
        '他等了多长时间？', 'Tā děngle duō cháng shíjiān?', 'How long has he been waiting?',
        [['五分钟', 'wǔ fēnzhōng', '5 minutes'], ['十五分钟', 'shíwǔ fēnzhōng', '15 minutes'], ['半小时', 'bàn xiǎoshí', '30 minutes']],
        0,
        '我也刚到五分钟 = arrived just 5 minutes ago.'
      ),
      respListen(
        3, 8,
        '快要下大雨了，咱们赶紧回家吧！', 'Kuàiyào xià dàyǔ le, zánmen gǎnjǐn huíjiā ba!', 'It’s about to pour—let’s hurry home!',
        '现在下雨了吗？', 'Xiànzài xiàyǔ le ma?', 'Is it pouring already?',
        [['还没下，快要下了', 'hái méi xià, kuàiyào xià le', 'Not yet, about to start'], ['已经停了', 'yǐjīng tíng le', 'Already stopped'], ['昨天下的', 'zuótiān xià de', 'Rained yesterday']],
        0,
        '快要…了 indicates something is about to happen very soon.'
      ),
      respListen(
        3, 9,
        '对不起，我明天上午有会，下午三点以后才有空。', 'Duìbuqǐ, wǒ míngtiān shàngwǔ yǒu huì, xiàwǔ sān diǎn yǐhòu cái yǒukòng.', 'Sorry, I have a meeting tomorrow morning; I’m only free after 3 PM.',
        '他明天什么时候有空？', 'Tā míngtiān shénme shíhou yǒukòng?', 'When is he free tomorrow?',
        [['下午三点以后', 'xiàwǔ sān diǎn yǐhòu', 'After 3 PM'], ['上午九点', 'shàngwǔ jiǔ diǎn', '9 AM'], ['全天都没空', 'quántiān dōu méikòng', 'Busy all day']],
        0,
        '下午三点以后才有空 = free only after 3 PM.'
      ),
      respListen(
        3, 10,
        '我每天晚上都会看半个小时中文小说。', 'Wǒ měitiān wǎnshang dōu huì kàn bàn ge xiǎoshí Zhōngwén xiǎoshuō.', 'Every evening I read Chinese novels for half an hour.',
        '他每天看多长时间小说？', 'Tā měitiān kàn duō cháng shíjiān xiǎoshuō?', 'How long does he read novels each day?',
        [['三十分钟', 'sānshí fēnzhōng', '30 minutes'], ['十分钟', 'shí fēnzhōng', '10 minutes'], ['两小时', 'liǎng xiǎoshí', '2 hours']],
        0,
        '半个小时 = 30 minutes (三十分钟).'
      ),
      tfRead(
        3, 11,
        { kind: 'kawaii', key: 'clock', caption: 'Alarm clock' },
        '闹钟一响，他就立刻起床了。', 'Nàozhōng yì xiǎng, tā jiù lìkè qǐchuáng le.',
        true,
        '闹钟 (alarm clock) matches the clock illustration.'
      ),
      tfRead(
        3, 12,
        { kind: 'kawaii', key: 'calendar', caption: 'Calendar dates' },
        '离春节还有不到两个星期。', 'Lí Chūnjié hái yǒu bú dào liǎng ge xīngqī.',
        true,
        'Counting weeks until Spring Festival matches the calendar illustration.'
      ),
      tfRead(
        3, 13,
        { kind: 'kawaii', key: 'clothes', caption: 'Shirt & clothes' },
        '现在差五分九点。', 'Xiànzài chà wǔ fēn jiǔ diǎn.',
        false,
        'Telling time (8:55) does not match the clothing illustration.'
      ),
      blankRead(
        3, 14,
        '别急，火车___十分钟才开呢。', 'Bié jí, huǒchē ___ shí fēnzhōng cái kāi ne.',
        [['还有', 'hái yǒu'], ['已经', 'yǐjīng'], ['刚才', 'gāngcái'], ['以前', 'yǐqián']],
        0,
        '还有 + Duration + 才 + Verb means “there is still [time] before …”'
      ),
      blankRead(
        3, 15,
        '我___吃完早饭，现在准备出门。', 'Wǒ ___ chīwán zǎofàn, xiànzài zhǔnbèi chūmén.',
        [['已经', 'yǐjīng'], ['快要', 'kuàiyào'], ['还是', 'háishi'], ['或者', 'huòzhě']],
        0,
        '已经 (yǐjīng, already) pairs with completed 吃完早饭.'
      ),
      blankRead(
        3, 16,
        '___给你打电话的那个人是谁？', '___ gěi nǐ dǎ diànhuà de nàge rén shì shéi?',
        [['刚才', 'gāngcái'], ['快要', 'kuàiyào'], ['以后', 'yǐhòu'], ['明年', 'míngnián']],
        0,
        '刚才 (gāngcái, just now) can function as a time noun modifying a phrase before 的.'
      ),
      blankRead(
        3, 17,
        '电影___开始了，快找座位坐下吧！', 'Diànyǐng ___ kāishǐ le, kuài zhǎo zuòwèi zuòxià ba!',
        [['快要', 'kuàiyào'], ['刚才', 'gāngcái'], ['去年', 'qùnián'], ['以前', 'yǐqián']],
        0,
        '快要…了 expresses that the movie is about to start.'
      ),
      compRead(
        3, 18,
        '小李平时八点半上班。今天早上七点四十他就到公司了，因为九点要开一个很重要的会。',
        'Xiǎo Lǐ píngshí bā diǎn bàn shàngbān. Jīntiān zǎoshang qī diǎn sìshí tā jiù dào gōngsī le, yīnwèi jiǔ diǎn yào kāi yí ge hěn zhòngyào de huì.',
        '小李今天为什么来得这么早？', 'Xiǎo Lǐ jīntiān wèishénme lái de zhème zǎo?', 'Why did Xiao Li arrive so early today?',
        [['九点有重要会议', 'jiǔ diǎn yǒu zhòngyào huìyì', 'Important meeting at 9:00'], ['手表坏了', 'shǒubiǎo huài le', 'Watch broke'], ['要请同事吃早饭', 'yào qǐng tóngshì chī zǎofàn', 'Treating coworkers to breakfast']],
        0,
        '因为九点要开一个很重要的会.'
      ),
      compRead(
        3, 19,
        '图书馆周一闭馆，周二到周日早上九点开到晚上九点。',
        'Túshūguǎn Zhōuyī bìguǎn, Zhōu’èr dào Zhōurì zǎoshang jiǔ diǎn kāi dào wǎnshang jiǔ diǎn.',
        '哪一天去图书馆不开门？', 'Nǎ yì tiān qù túshūguǎn bù kāimén?', 'Which day is the library closed?',
        [['星期一', 'Xīngqīyī', 'Monday'], ['星期三', 'Xīngqīsān', 'Wednesday'], ['星期天', 'Xīngqītiān', 'Sunday']],
        0,
        '周一闭馆 = closed on Mondays (星期一).'
      ),
      compRead(
        3, 20,
        'A：你打算什么时候回老家看父母？\nB：等下个月放假的时候回去住一个星期。',
        'A: Nǐ dǎsuàn shénme shíhou huí lǎojiā kàn fùmǔ?\nB: Děng xià ge yuè fàngjià de shíhou huíqù zhù yí ge xīngqī.',
        'B打算在老家住多久？', 'B dǎsuàn zài lǎojiā zhù duōjiǔ?', 'How long does B plan to stay in their hometown?',
        [['一个星期', 'yí ge xīngqī', 'One week'], ['两天', 'liǎng tiān', 'Two days'], ['一个月', 'yí ge yuè', 'One month']],
        0,
        '回去住一个星期 = stay for one week.'
      ),
    ],
  },

  // =========================================================================
  // HSK 2 · SET 4: Work, Study & Daily Life (工作与学习)
  // =========================================================================
  {
    id: 'hsk2-set-4',
    setNumber: 4,
    hskLevel: 2,
    titleZh: '第四套：工作与学习',
    titleEn: 'Set 4: Work, Study & Daily Life',
    focusTag: 'Work & Study · 虽然…但是 / 帮 / 完',
    estimatedMinutes: 18,
    questions: [
      tfListen(
        4, 1,
        { kind: 'kawaii', key: 'laptop', caption: 'Laptop workstation' },
        '他正在办公室用电脑写报告。', 'Tā zhèngzài bàngōngshì yòng diànnǎo xiě bàogào.', 'He is writing a report on his computer at the office.',
        true,
        '用电脑写报告 matches the laptop workstation illustration.'
      ),
      tfListen(
        4, 2,
        { kind: 'kawaii', key: 'student', caption: 'Student ready for school' },
        '她考上了北京的一所大学。', 'Tā kǎoshàngle Běijīng de yì suǒ dàxué.', 'She was admitted to a university in Beijing.',
        true,
        'University student matches the student visual.'
      ),
      tfListen(
        4, 3,
        { kind: 'kawaii', key: 'book', caption: 'Open book' },
        '他在体育馆里游了半个小时泳。', 'Tā zài tǐyùguǎn lǐ yóule bàn ge xiǎoshí yǒng.', 'He swam for half an hour at the gym.',
        false,
        '游泳 (swimming) does not match the open book illustration.'
      ),
      dlgListen(
        4, 4,
        { zh: '你觉得学汉语最难的是什么？', pinyin: 'Nǐ juéde xué Hànyǔ zuì nán de shì shénme?', en: 'What do you find hardest about learning Chinese?' },
        { zh: '我觉得听力还行，就是汉字太多，容易忘。', pinyin: 'Wǒ juéde tīnglì hái xíng, jiùshì Hànzì tài duō, róngyì wàng.', en: 'Listening is okay, it’s just that there are so many characters and they’re easy to forget.' },
        '他觉得学汉语什么最难？', 'Tā juéde xué Hànyǔ shénme zuì nán?', 'What does he think is hardest?',
        [['记汉字', 'jì Hànzì', 'Remembering characters'], ['练听力', 'liàn tīnglì', 'Practicing listening'], ['学拼音', 'xué pīnyīn', 'Learning pinyin']],
        0,
        '汉字太多，容易忘 = remembering Chinese characters is the hardest part.'
      ),
      dlgListen(
        4, 5,
        { zh: '这份文件你能帮我检查一下吗？', pinyin: 'Zhè fèn wénjiàn nǐ néng bāng wǒ jiǎnchá yíxià ma?', en: 'Could you help me check this document?' },
        { zh: '没问题，我现在把手头的事做完就看。', pinyin: 'Méi wèntí, wǒ xiànzài bǎ shǒutóu de shì zuòwán jiù kàn.', en: 'No problem, I’ll look as soon as I finish what I’m working on.' },
        '对方答应帮忙了吗？', 'Duìfāng dāying bāngmáng le ma?', 'Did the other person agree to help?',
        [['答应了', 'dāying le', 'Yes, agreed'], ['拒绝了', 'jùjué le', 'No, refused'], ['没听懂', 'méi tīngdǒng', 'Didn’t understand']],
        0,
        '没问题 (“no problem”) confirms agreement to help.'
      ),
      dlgListen(
        4, 6,
        { zh: '听说你换新工作了，怎么样？', pinyin: 'Tīngshuō nǐ huàn xīn gōngzuò le, zěnmeyàng?', en: 'I heard you switched to a new job—how is it?' },
        { zh: '虽然比以前忙一点儿，但是同事们都很友好。', pinyin: 'Suīrán bǐ yǐqián máng yìdiǎnr, dànshì tóngshìmen dōu hěn yǒuhǎo.', en: 'Although it’s a bit busier than before, the coworkers are all very friendly.' },
        '他的新工作怎么样？', 'Tā de xīn gōngzuò zěnmeyàng?', 'How is his new job?',
        [['较忙但同事友好', 'jiào máng dàn tóngshì yǒuhǎo', 'Busier, friendly colleagues'], ['很清闲', 'hěn qīngxián', 'Very relaxed'], ['工资很低', 'gōngzī hěn dī', 'Low salary']],
        0,
        '虽然比以前忙一点儿，但是同事们都很友好.'
      ),
      dlgListen(
        4, 7,
        { zh: '今天的作业你写完了吗？', pinyin: 'Jīntiān de zuòyè nǐ xiěwán le ma?', en: 'Have you finished today’s homework?' },
        { zh: '还差最后两道阅读题，写完我就去吃饭。', pinyin: 'Hái chà zuìhòu liǎng dào yuèdútí, xiěwán wǒ jiù qù chīfàn.', en: 'Still two reading questions left; once done I’ll go eat.' },
        '他作业写完了吗？', 'Tā zuòyè xiěwán le ma?', 'Has he finished his homework?',
        [['还没写完', 'hái méi xiěwán', 'Not yet finished'], ['全部写完了', 'quánbù xiěwán le', 'Completely done'], ['还没开始写', 'hái méi kāishǐ xiě', 'Hasn’t started']],
        0,
        '还差最后两道阅读题 = still has 2 questions left (not finished yet).'
      ),
      respListen(
        4, 8,
        '这道题太难了，我听了两遍还是没听懂。', 'Zhè dào tí tài nán le, wǒ tīngle liǎng biàn háishi méi tīngdǒng.', 'This question is too hard—I listened twice and still didn’t understand.',
        '他听懂这道题了吗？', 'Tā tīngdǒng zhè dào tí le ma?', 'Did he understand this question?',
        [['没听懂', 'méi tīngdǒng', 'No, didn’t understand'], ['全听懂了', 'quán tīngdǒng le', 'Understood completely'], ['没听过', 'méi tīngguo', 'Never listened']],
        0,
        '还是没听懂 = still did not understand.'
      ),
      respListen(
        4, 9,
        '老师说话非常清楚，教室后面的同学也听得见。', 'Lǎoshī shuōhuà fēicháng qīngchu, jiàoshì hòumiàn de tóngxué yě tīng de jiàn.', 'The teacher speaks very clearly; students in the back can hear too.',
        '教室后面的同学听得见吗？', 'Jiàoshì hòumiàn de tóngxué tīng de jiàn ma?', 'Can students in the back hear?',
        [['听得见', 'tīng de jiàn', 'Yes, they can hear'], ['听不见', 'tīng bú jiàn', 'No, cannot hear'], ['睡着了', 'shuìzháo le', 'Fell asleep']],
        0,
        '听得见 is the affirmative potential complement (“able to hear”).'
      ),
      respListen(
        4, 10,
        '下周就要考试了，我们得早点儿开始复习。', 'Xiàzhōu jiù yào kǎoshì le, wǒmen děi zǎodiǎnr kāishǐ fùxí.', 'The exam is next week—we must start reviewing early.',
        '他们什么时候考试？', 'Tāmen shénme shíhou kǎoshì?', 'When is their exam?',
        [['下周', 'xiàzhōu', 'Next week'], ['明天', 'míngtiān', 'Tomorrow'], ['下个月', 'xià ge yuè', 'Next month']],
        0,
        '下周就要考试了 = the exam is next week.'
      ),
      tfRead(
        4, 11,
        { kind: 'kawaii', key: 'write', caption: 'Writing in notebook' },
        '她正在认真地记课堂笔记。', 'Tā zhèngzài rènzhēn de jì kètáng bǐjì.',
        true,
        '记笔记 (taking notes) matches the notebook and pencil illustration.'
      ),
      tfRead(
        4, 12,
        { kind: 'kawaii', key: 'school', caption: 'School building' },
        '我们学校的图书馆有五层楼。', 'Wǒmen xuéxiào de túshūguǎn yǒu wǔ céng lóu.',
        true,
        'School campus matches the school building visual.'
      ),
      tfRead(
        4, 13,
        { kind: 'kawaii', key: 'money', caption: 'Wallet and coins' },
        '他在操场上踢足球。', 'Tā zài cāochǎng shàng tī zúqiú.',
        false,
        '踢足球 (playing soccer) does not match the money/wallet visual.'
      ),
      blankRead(
        4, 14,
        '___今天工作很忙，但是他还是按时完成了。', '___ jīntiān gōngzuò hěn máng, dànshì tā háishi ànshí wánchéng le.',
        [['虽然', 'suīrán'], ['因为', 'yīnwèi'], ['如果', 'rúguǒ'], ['只要', 'zhǐyào']],
        0,
        '虽然…，但是… (“although …, still/but …”) is a core HSK 2 conjunction pair.'
      ),
      blankRead(
        4, 15,
        '这本中文小说我花了三天就看___了。', 'Zhè běn Zhōngwén xiǎoshuō wǒ huāle sān tiān jiù kàn ___ le.',
        [['完', 'wán'], ['在', 'zài'], ['给', 'gěi'], ['过', 'guo']],
        0,
        '看完 (kànwán) uses the resultative complement 完 (“finish reading”).'
      ),
      blankRead(
        4, 16,
        '请问，你能___我把这张桌子搬到旁边吗？', 'Qǐngwèn, nǐ néng ___ wǒ bǎ zhè zhāng zhuōzi bāndào pángbiān ma?',
        [['帮', 'bāng'], ['叫', 'jiào'], ['离', 'lí'], ['比', 'bǐ']],
        0,
        '帮 + Person + Verb means “help someone do something.”'
      ),
      blankRead(
        4, 17,
        '他跑___很快，拿了学校第一名。', 'Tā pǎo ___ hěn kuài, nále xuéxiào dì-yī míng.',
        [['得', 'de'], ['的', 'de'], ['了', 'le'], ['着', 'zhe']],
        0,
        'Verb + 得 + Adj (跑得很快, “runs very fast”) describes how an action is performed.'
      ),
      compRead(
        4, 18,
        '安娜每天早上听二十分钟中文广播，晚上和语伴聊天。半年以后，她的口语进步特别快。',
        'Ānnà měitiān zǎoshang tīng èrshí fēnzhōng Zhōngwén guǎngbō, wǎnshang hé yǔbàn liáotiān. Bànnián yǐhòu, tā de kǒuyǔ jìnbù tèbié kuài.',
        '安娜晚上怎么练习汉语？', 'Ānnà wǎnshang zěnme liànxí Hànyǔ?', 'How does Anna practice Chinese in the evening?',
        [['和语伴聊天', 'hé yǔbàn liáotiān', 'Chatting with a language partner'], ['写作文', 'xiě zuòwén', 'Writing essays'], ['背字典', 'bèi zìdiǎn', 'Memorizing a dictionary']],
        0,
        '晚上和语伴聊天 = chats with her language partner in the evenings.'
      ),
      compRead(
        4, 19,
        '明天上午十点公司要开会，请大家提前准备好自己的工作总结。',
        'Míngtiān shàngwǔ shí diǎn gōngsī yào kāihuì, qǐng dàjiā tíqián zhǔnbèihǎo zìjǐ de gōngzuò zǒngjié.',
        '大家开会前要准备什么？', 'Dàjiā kāihuì qián yào zhǔnbèi shénme?', 'What should everyone prepare before the meeting?',
        [['工作总结', 'gōngzuò zǒngjié', 'Work summary'], ['午饭', 'wǔfàn', 'Lunch'], ['身份证', 'shēnfènzhèng', 'ID card']],
        0,
        '提前准备好自己的工作总结 = prepare your work summary in advance.'
      ),
      compRead(
        4, 20,
        'A：你找到新词典了吗？\nB：找到了，原来借给同桌忘了拿回来。',
        'A: Nǐ zhǎodào xīn cídiǎn le ma?\nB: Zhǎodào le, yuánlái jiègěi tóngzhuō wàngle ná huílái.',
        '词典刚才在哪儿？', 'Cídiǎn gāngcái zài nǎr?', 'Where had the dictionary been?',
        [['在同桌那儿', 'zài tóngzhuō nàr', 'With their deskmate'], ['丢在公交车上了', 'diū zài gōngjiāochē shàng le', 'Lost on the bus'], ['落在家里了', 'là zài jiālǐ le', 'Left at home']],
        0,
        '原来借给同桌忘了拿回来 = had lent it to a deskmate and forgot to take it back.'
      ),
    ],
  },

  // =========================================================================
  // HSK 2 · SET 5: Shopping, Comparisons & Hobbies (购物与爱好)
  // =========================================================================
  {
    id: 'hsk2-set-5',
    setNumber: 5,
    hskLevel: 2,
    titleZh: '第五套：购物与爱好',
    titleEn: 'Set 5: Shopping, Comparisons & Hobbies',
    focusTag: 'Shopping · 最 / 比 / 有点儿 / 试穿',
    estimatedMinutes: 18,
    questions: [
      tfListen(
        5, 1,
        { kind: 'kawaii', key: 'clothes', caption: 'Shirt & apparel' },
        '这件毛衣穿起来既暖和又舒服。', 'Zhè jiàn máoyī chuān qǐlái jì nuǎnhuo yòu shūfu.', 'This sweater is both warm and comfortable to wear.',
        true,
        '毛衣 (sweater) matches the clothing illustration.'
      ),
      tfListen(
        5, 2,
        { kind: 'kawaii', key: 'music', caption: 'Musical notes' },
        '他的爱好是听古典音乐和弹钢琴。', 'Tā de àihào shì tīng gǔdiǎn yīnyuè hé tán gāngqín.', 'His hobbies are listening to classical music and playing piano.',
        true,
        '听音乐、弹钢琴 matches the musical notes illustration.'
      ),
      tfListen(
        5, 3,
        { kind: 'kawaii', key: 'money', caption: 'Money & wallet' },
        '小狗正在草地上开心地跑来跑去。', 'Xiǎogǒu zhèngzài cǎodì shàng kāixīn de pǎo lái pǎo qù.', 'The puppy is happily running around on the grass.',
        false,
        '小狗在草地上跑 contradicts the wallet/coins visual.'
      ),
      dlgListen(
        5, 4,
        { zh: '红的和白的这两条围巾，你觉得哪条更好看？', pinyin: 'Hóng de hé bái de zhè liǎng tiáo wéijīn, nǐ juéde nǎ tiáo gèng hǎokàn?', en: 'Between the red and white scarves, which looks nicer?' },
        { zh: '白的更百搭，不过红的冬天戴显得特别精神。', pinyin: 'Bái de gèng bǎidā, búguò hóng de dōngtiān dài xiǎnde tèbié jīngshen.', en: 'White matches more outfits, though red looks extra lively in winter.' },
        '他们正在挑什么东西？', 'Tāmen zhèngzài tiāo shénme dōngxi?', 'What item are they choosing?',
        [['围巾', 'wéijīn', 'Scarves'], ['鞋子', 'xiézi', 'Shoes'], ['帽子', 'màozi', 'Hats']],
        0,
        '这两条围巾 = these two scarves.'
      ),
      dlgListen(
        5, 5,
        { zh: '这双运动鞋打折以后多少钱？', pinyin: 'Zhè shuāng yùndòngxié dǎzhé yǐhòu duōshao qián?', en: 'How much are these sneakers after the discount?' },
        { zh: '原价四百块，今天打八折，只要三百二十块。', pinyin: 'Yuánjià sìbǎi kuài, jīntiān dǎ bāzhé, zhǐ yào sānbǎi èrshí kuài.', en: 'Originally 400 yuan; 20% off today, so only 320 yuan.' },
        '今天买这双鞋要花多少钱？', 'Jīntiān mǎi zhè shuāng xié yào huā duōshao qián?', 'How much do the shoes cost today?',
        [['三百二十块', 'sānbǎi èrshí kuài', '320 yuan'], ['四百块', 'sìbǎi kuài', '400 yuan'], ['二百八十块', 'èrbǎi bāshí kuài', '280 yuan']],
        0,
        '打八折 = 20% off → 400 × 0.8 = 320 yuan (三百二十块).'
      ),
      dlgListen(
        5, 6,
        { zh: '这件衬衫我穿有点儿小，有大一号的吗？', pinyin: 'Zhè jiàn chènshān wǒ chuān yǒudiǎnr xiǎo, yǒu dà yí hào de ma?', en: 'This shirt is a little small on me—do you have one size larger?' },
        { zh: '有的，您稍等，我去仓库帮您拿。', pinyin: 'Yǒu de, nín shāoděng, wǒ qù cāngkù bāng nín ná.', en: 'Yes, please wait a moment while I fetch it from storage.' },
        '顾客为什么想换一件？', 'Gùkè wèishénme xiǎng huàn yí jiàn?', 'Why does the shopper want a different one?',
        [['穿起来有点小', 'chuān qǐlái yǒudiǎn xiǎo', 'A bit too small'], ['颜色太深', 'yánsè tài shēn', 'Color too dark'], ['价格太贵', 'jiàgé tài guì', 'Too expensive']],
        0,
        '我穿有点儿小 = it’s a bit too small on me.'
      ),
      dlgListen(
        5, 7,
        { zh: '你平时周末有什么爱好？', pinyin: 'Nǐ píngshí zhōumò yǒu shénme àihào?', en: 'What hobbies do you have on weekends?' },
        { zh: '我喜欢拍照，经常带着相机去老街逛逛。', pinyin: 'Wǒ xǐhuan pāizhào, jīngcháng dàizhe xiàngjī qù lǎojiē guàngguang.', en: 'I like photography and often bring my camera to stroll old streets.' },
        '他周末经常做什么？', 'Tā zhōumò jīngcháng zuò shénme?', 'What does he often do on weekends?',
        [['带着相机拍照', 'dàizhe xiàngjī pāizhào', 'Take photos with a camera'], ['在家打游戏', 'zài jiā dǎ yóuxì', 'Play video games at home'], ['去游泳馆', 'qù yóuyǒngguǎn', 'Go to the pool']],
        0,
        '喜欢拍照，经常带着相机去老街逛逛.'
      ),
      respListen(
        5, 8,
        '网上买东西虽然方便，但是不能先试穿。', 'Wǎngshàng mǎi dōngxi suīrán fāngbiàn, dànshì bù néng xiān shìchuān.', 'Shopping online is convenient, but you can’t try clothes on first.',
        '这句话指出了网购的什么缺点？', 'Zhè jù huà zhǐchūle wǎnggòu de shénme quēdiǎn?', 'What downside of online shopping is mentioned?',
        [['不能先试穿', 'bù néng xiān shìchuān', 'Cannot try on first'], ['价格更贵', 'jiàgé gèng guì', 'More expensive'], ['颜色太少', 'yánsè tài shǎo', 'Too few colors']],
        0,
        '但是不能先试穿 = you cannot try things on beforehand.'
      ),
      respListen(
        5, 9,
        '这个书包看起来很小，其实里面特别能装。', 'Zhège shūbāo kàn qǐlái hěn xiǎo, qíshí lǐmiàn tèbié néng zhuāng.', 'This backpack looks small, yet it actually holds a ton inside.',
        '这个书包有什么特点？', 'Zhège shūbāo yǒu shénme tèdiǎn?', 'What is special about this backpack?',
        [['看着小但很能装', 'kànzhe xiǎo dàn hěn néng zhuāng', 'Looks small yet holds a lot'], ['非常重', 'fēicháng zhòng', 'Very heavy'], ['装不下书', 'zhuāng bú xià shū', 'Can’t fit books']],
        0,
        '看起来很小，其实里面特别能装.'
      ),
      respListen(
        5, 10,
        '我最喜欢的颜色是紫色和黄色。', 'Wǒ zuì xǐhuan de yánsè shì zǐsè hé huángsè.', 'My favorite colors are purple and yellow.',
        '他最喜欢什么颜色？', 'Tā zuì xǐhuan shénme yánsè?', 'What are his favorite colors?',
        [['紫色和黄色', 'zǐsè hé huángsè', 'Purple and yellow'], ['红色和绿色', 'hóngsè hé lǜsè', 'Red and green'], ['黑色和白色', 'hēisè hé báisè', 'Black and white']],
        0,
        '紫色 (purple) and 黄色 (yellow) are named directly.'
      ),
      tfRead(
        5, 11,
        { kind: 'kawaii', key: 'color', caption: 'Colorful paint palette' },
        '美术课上学生们用了很多漂亮的颜色。', 'Měishùkè shàng xuéshengmen yòngle hěn duō piàoliang de yánsè.',
        true,
        '漂亮的颜色 (pretty colors) matches the color palette illustration.'
      ),
      tfRead(
        5, 12,
        { kind: 'kawaii', key: 'scale', caption: 'Balance scale comparing sizes' },
        '这两个箱子一样重。', 'Zhè liǎng ge xiāngzi yíyàng zhòng.',
        true,
        '一样重 (equally heavy) matches the balanced scale illustration.'
      ),
      tfRead(
        5, 13,
        { kind: 'kawaii', key: 'sport', caption: 'Jogging sports scene' },
        '他在书店买了一本英文词典。', 'Tā zài shūdiàn mǎile yì běn Yīngwén cídiǎn.',
        false,
        '买词典 (buying a dictionary) does not match the sports illustration.'
      ),
      blankRead(
        5, 14,
        '这件外套___长了，有没有短一点儿的？', 'Zhè jiàn wàitào ___ cháng le, yǒu méiyǒu duǎn yìdiǎnr de?',
        [['有点儿', 'yǒudiǎnr'], ['一点儿', 'yìdiǎnr'], ['很', 'hěn'], ['最', 'zuì']],
        0,
        '有点儿 + Adj (before an adjective, often expressing slight dissatisfaction); 一点儿 goes AFTER the adjective (短一点儿).'
      ),
      blankRead(
        5, 15,
        '我觉得这个黑色包比那个棕色包好看___。', 'Wǒ juéde zhège hēisè bāo bǐ nàge zōngsè bāo hǎokàn ___.',
        [['一点儿', 'yìdiǎnr'], ['有点儿', 'yǒudiǎnr'], ['太', 'tài'], ['真', 'zhēn']],
        0,
        'Adj + 一点儿 (好看一点儿, “a bit nicer”) follows the adjective in comparisons.'
      ),
      blankRead(
        5, 16,
        '在所有运动中，我___喜欢打羽毛球。', 'Zài suǒyǒu yùndòng zhōng, wǒ ___ xǐhuan dǎ yǔmáoqiú.',
        [['最', 'zuì'], ['比', 'bǐ'], ['离', 'lí'], ['每', 'měi']],
        0,
        '最 (zuì, most) expresses the superlative: 最喜欢 (“like the most”).'
      ),
      blankRead(
        5, 17,
        '这个商店卖的水果既新鲜___便宜。', 'Zhè ge shāngdiàn mài de shuǐguǒ jì xīnxiān ___ piányi.',
        [['又', 'yòu'], ['也', 'yě'], ['还', 'hái'], ['再', 'zài']],
        0,
        '既…又… (“both … and …”) is a classic HSK 2 parallel pattern.'
      ),
      compRead(
        5, 18,
        '小美特别爱画画。每次去旅行，她不买纪念品，而是画几张当地的风景画留作纪念。',
        'Xiǎoměi tèbié ài huàhuà. Měicì qù lǚxíng, tā bù mǎi jìniànpǐn, érshì huà jǐ zhāng dāngdì de fēngjǐnghuà liúzuò jìniàn.',
        '小美旅行时怎么留作纪念？', 'Xiǎoměi lǚxíng shí zěnme liúzuò jìniàn?', 'How does Xiaomei keep travel memories?',
        [['画当地风景画', 'huà dāngdì fēngjǐnghuà', 'Draws local landscapes'], ['买很多衣服', 'mǎi hěn duō yīfu', 'Buys lots of clothes'], ['买当地小吃', 'mǎi dāngdì xiǎochī', 'Buys local snacks']],
        0,
        '画几张当地的风景画留作纪念.'
      ),
      compRead(
        5, 19,
        '这家超市每天晚上八点以后，面包和蔬菜都会打半价，所以附近很多居民那时候来买菜。',
        'Zhè jiā chāoshì měitiān wǎnshang bā diǎn yǐhòu, miànbāo hé shūcài dōu huì dǎ bànjià, suǒyǐ fùjìn hěn duō jūmín nà shíhou lái mǎicài.',
        '为什么居民晚上八点以后来买菜？', 'Wèishénme jūmín wǎnshang bā diǎn yǐhòu lái mǎicài?', 'Why do neighbors shop after 8 PM?',
        [['面包和蔬菜半价', 'miànbāo hé shūcài bànjià', 'Bread & veggies are half price'], ['那时候人很少', 'nà shíhou rén hěn shǎo', 'Very few people'], ['有免费咖啡', 'yǒu miǎnfèi kāfēi', 'Free coffee']],
        0,
        '晚上八点以后，面包和蔬菜都会打半价 (50% off).'
      ),
      compRead(
        5, 20,
        'A：你新买的耳机好用吗？\nB：音质非常好，而且充一次电能用两天。',
        'A: Nǐ xīn mǎi de ěrjī hǎoyòng ma?\nB: Yīnzhì fēicháng hǎo, érqiě chōng yí cì diàn néng yòng liǎng tiān.',
        'B对新耳机满意吗？', 'B duì xīn ěrjī mǎnyì ma?', 'Is B satisfied with the new headphones?',
        [['非常满意', 'fēicháng mǎnyì', 'Very satisfied'], ['不太满意', 'bú tài mǎnyì', 'Not very satisfied'], ['想退货', 'xiǎng tuìhuò', 'Wants to return them']],
        0,
        'Sound quality is great (音质非常好) and battery lasts two days.'
      ),
    ],
  },
];
