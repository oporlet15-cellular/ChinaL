import { HskTestSet } from '../../types';
import { createTestBuilders } from './builders';

const { tfListen, dlgListen, respListen, tfRead, blankRead, compRead } = createTestBuilders(2);

export const HSK2_SETS_6_TO_10: HskTestSet[] = [
  // =========================================================================
  // HSK 2 · SET 6: Health, Exercise & Habits (健康与运动)
  // =========================================================================
  {
    id: 'hsk2-set-6',
    setNumber: 6,
    hskLevel: 2,
    titleZh: '第六套：健康与运动',
    titleEn: 'Set 6: Health, Exercise & Habits',
    focusTag: 'Health · 每…都 / 坚持 / 休息',
    estimatedMinutes: 18,
    questions: [
      tfListen(
        6, 1,
        { kind: 'kawaii', key: 'sport', caption: 'Jogging outdoors' },
        '他每天坚持慢跑三十分钟。', 'Tā měitiān jiānchí mànpǎo sānshí fēnzhōng.', 'He keeps up jogging for 30 minutes every day.',
        true,
        '慢跑 (jogging) matches the running/sport illustration.'
      ),
      tfListen(
        6, 2,
        { kind: 'kawaii', key: 'patient', caption: 'Person resting with thermometer' },
        '他发烧到三十八度五，正在床上休息。', 'Tā fāshāo dào sānshíbā dù wǔ, zhèngzài chuángshàng xiūxi.', 'He has a 38.5°C fever and is resting in bed.',
        true,
        '发烧、休息 (fever, resting) matches the sick patient visual.'
      ),
      tfListen(
        6, 3,
        { kind: 'kawaii', key: 'hospital', caption: 'Hospital building' },
        '这座电影院有十个放映厅。', 'Zhè zuò diànyǐngyuàn yǒu shí ge fàngyìngtīng.', 'This movie theater has ten screening rooms.',
        false,
        '电影院 (movie theater) contradicts the hospital (医院) visual.'
      ),
      dlgListen(
        6, 4,
        { zh: '你最近气色好多了，是不是开始运动了？', pinyin: 'Nǐ zuìjìn qìsè hǎo duō le, shìbúshì kāishǐ yùndòng le?', en: 'You look much healthier lately—did you start exercising?' },
        { zh: '对呀，我每周去游三次泳，睡眠也变好了。', pinyin: 'Duì ya, wǒ měizhōu qù yóu sān cì yǒng, shuìmián yě biànhǎo le.', en: 'Yes, I swim three times a week, and my sleep got better too.' },
        '他每周游泳几次？', 'Tā měizhōu yóuyǒng jǐ cì?', 'How many times a week does he swim?',
        [['三次', 'sān cì', '3 times'], ['一次', 'yí cì', 'Once'], ['五次', 'wǔ cì', '5 times']],
        0,
        '每周去游三次泳 = swims three times per week.'
      ),
      dlgListen(
        6, 5,
        { zh: '大夫，这盒药一天吃几次？', pinyin: 'Dàifu, zhè hé yào yì tiān chī jǐ cì?', en: 'Doctor, how many times a day should I take this medicine?' },
        { zh: '早晚饭后各吃一次，每次吃两片。', pinyin: 'Zǎowǎnfàn hòu gè chī yí cì, měicì chī liǎng piàn.', en: 'Once after breakfast and once after dinner, two pills each time.' },
        '病人每次要吃几片药？', 'Bìngrén měicì yào chī jǐ piàn yào?', 'How many pills per dose?',
        [['两片', 'liǎng piàn', '2 pills'], ['一片', 'yí piàn', '1 pill'], ['三片', 'sān piàn', '3 pills']],
        0,
        '每次吃两片 = two pills each time.'
      ),
      dlgListen(
        6, 6,
        { zh: '别老低头看手机了，对眼睛不好。', pinyin: 'Bié lǎo dītóu kàn shǒujī le, duì yǎnjing bù hǎo.', en: 'Stop staring down at your phone—it’s bad for your eyes.' },
        { zh: '知道了，我看完这条消息就休息一会儿。', pinyin: 'Zhīdào le, wǒ kànwán zhè tiáo xiāoxi jiù xiūxi yíhuìr.', en: 'Got it, I’ll rest a bit after reading this message.' },
        '说话人提醒对方注意保护什么？', 'Shuōhuàrén tíxǐng duìfāng zhùyì bǎohù shénme?', 'What did the speaker remind the other person to protect?',
        [['眼睛', 'yǎnjing', 'Eyes'], ['耳朵', 'ěrduo', 'Ears'], ['牙齿', 'yáchǐ', 'Teeth']],
        0,
        '对眼睛不好 warns that staring at the phone harms one’s eyes.'
      ),
      dlgListen(
        6, 7,
        { zh: '你脚扭伤了，还疼不疼？', pinyin: 'Nǐ jiǎo niǔshāng le, hái téng bu téng?', en: 'You sprained your foot—does it still hurt?' },
        { zh: '擦了药膏以后好多了，医生说一周别跑步。', pinyin: 'Cāle yàogāo yǐhòu hǎo duō le, yīshēng shuō yì zhōu bié pǎobù.', en: 'Much better after applying ointment; the doctor said no running for a week.' },
        '医生建议他一周内别做什么？', 'Yīshēng jiànyì tā yì zhōu nèi bié zuò shénme?', 'What did the doctor tell him not to do for a week?',
        [['别跑步', 'bié pǎobù', 'Don’t run'], ['别看书', 'bié kànshū', 'Don’t read'], ['别喝茶', 'bié hēchá', 'Don’t drink tea']],
        0,
        '医生说一周别跑步 = no running for one week.'
      ),
      respListen(
        6, 8,
        '晚上别喝太多浓茶，不然容易睡不着觉。', 'Wǎnshang bié hē tài duō nóngchá, bùrán róngyì shuì bù zháo jiào.', 'Don’t drink too much strong tea at night, or you may not be able to sleep.',
        '晚上喝浓茶可能会怎样？', 'Wǎnshang hē nóngchá kěnéng huì zěnyàng?', 'What might happen if you drink strong tea at night?',
        [['睡不着觉', 'shuì bù zháo jiào', 'Trouble falling asleep'], ['头晕', 'tóuyūn', 'Feel dizzy'], ['肚子饿', 'dùzi è', 'Get hungry']],
        0,
        '不然容易睡不着觉 = otherwise you might have trouble falling asleep.'
      ),
      respListen(
        6, 9,
        '身体是革命的本钱，再忙也要按时吃早饭。', 'Shēntǐ shì gémìng de běnqián, zài máng yě yào ànshí chī zǎofàn.', 'Health is the foundation of everything—even when busy, eat breakfast on time.',
        '这句话强调什么很重要？', 'Zhè jù huà qiángdiào shénme hěn zhòngyào?', 'What does this sentence emphasize?',
        [['健康和吃早饭', 'jiànkāng hé chī zǎofàn', 'Health & eating breakfast'], ['熬夜加班', 'áoyè jiābān', 'Staying up working'], ['多买衣服', 'duō mǎi yīfu', 'Buying clothes']],
        0,
        '再忙也要按时吃早饭 stresses protecting health and eating breakfast.'
      ),
      respListen(
        6, 10,
        '他已经戒烟两年了，现在咳嗽少多了。', 'Tā yǐjīng jièyān liǎng nián le, xiànzài késou shǎo duō le.', 'He quit smoking two years ago and coughs much less now.',
        '他戒烟以后有什么变化？', 'Tā jièyān yǐhòu yǒu shénme biànhuà?', 'What changed after he quit smoking?',
        [['咳嗽少多了', 'késou shǎo duō le', 'Coughs much less'], ['睡得更少', 'shuì de gèng shǎo', 'Sleeps less'], ['吃得更少', 'chī de gèng shǎo', 'Eats less']],
        0,
        '现在咳嗽少多了 = coughs much less now.'
      ),
      tfRead(
        6, 11,
        { kind: 'kawaii', key: 'doctor', caption: 'Doctor checking health' },
        '医生正在给病人量体温。', 'Yīshēng zhèngzài gěi bìngrén liáng tǐwēn.',
        true,
        '医生 (doctor) matches the doctor illustration.'
      ),
      tfRead(
        6, 12,
        { kind: 'kawaii', key: 'hospital', caption: 'Hospital with cross sign' },
        '学校对面新开了一家儿童医院。', 'Xuéxiào duìmiàn xīn kāile yì jiā értóng yīyuàn.',
        true,
        '儿童医院 (children’s hospital) matches the hospital visual.'
      ),
      tfRead(
        6, 13,
        { kind: 'kawaii', key: 'phone', caption: 'Smartphone' },
        '每天早上我都喝一杯温牛奶。', 'Měitiān zǎoshang wǒ dōu hē yì bēi wēn niúnǎi.',
        false,
        '喝牛奶 (drinking milk) contradicts the phone illustration.'
      ),
      blankRead(
        6, 14,
        '我___星期六上午___去体育馆打乒乓球。', 'Wǒ ___ xīngqīliù shàngwǔ ___ qù tǐyùguǎn dǎ pīngpāngqiú.',
        [['每…都', 'měi…dōu'], ['虽然…但是', 'suīrán…dànshì'], ['因为…所以', 'yīnwèi…suǒyǐ'], ['比…更', 'bǐ…gèng']],
        0,
        '每 + Time + 都 (“every … always …”) expresses a regular habit.'
      ),
      blankRead(
        6, 15,
        '多吃蔬菜和水果___身体健康很有帮助。', 'Duō chī shūcài hé shuǐguǒ ___ shēntǐ jiànkāng hěn yǒu bāngzhù.',
        [['对', 'duì'], ['离', 'lí'], ['把', 'bǎ'], ['被', 'bèi']],
        0,
        '对 A 有帮助 (“helpful to A”) uses the preposition 对 (duì).'
      ),
      blankRead(
        6, 16,
        '你感冒还没好，___去吹冷风了。', 'Nǐ gǎnmào hái méi hǎo, ___ qù chuī lěngfēng le.',
        [['别', 'bié'], ['很', 'hěn'], ['都', 'dōu'], ['已经', 'yǐjīng']],
        0,
        '别 + Verb + 了 (“don’t …”) gives a caring negative imperative.'
      ),
      blankRead(
        6, 17,
        '工作了一上午，咱们休息___再继续吧。', 'Gōngzuòle yí shàngwǔ, zánmen xiūxi ___ zài jìxù ba.',
        [['一会儿', 'yíhuìr'], ['一次', 'yí cì'], ['一点儿', 'yìdiǎnr'], ['一本', 'yì běn']],
        0,
        'Verb + 一会儿 (休息一会儿, “rest for a little while”) marks brief duration.'
      ),
      compRead(
        6, 18,
        '以前张爷爷经常失眠。后来他每天晚饭后去公园散步四十分钟，睡前泡脚，现在睡得特别香。',
        'Yǐqián Zhāng yéye jīngcháng shīmián. Hòulái tā měitiān wǎnfàn hòu qù gōngyuán sànbù sìshí fēnzhōng, shuìqián pàojiǎo, xiànzài shuì de tèbié xiāng.',
        '张爷爷晚饭后去公园做什么？', 'Zhāng yéye wǎnfàn hòu qù gōngyuán zuò shénme?', 'What does Grandpa Zhang do at the park after dinner?',
        [['散步四十分钟', 'sànbù sìshí fēnzhōng', 'Walks for 40 minutes'], ['跳广场舞', 'tiào guǎngchǎngwǔ', 'Square dances'], ['打太极拳', 'dǎ tàijíquán', 'Practices Tai Chi']],
        0,
        '每天晚饭后去公园散步四十分钟.'
      ),
      compRead(
        6, 19,
        '跑步前一定要先热身五到十分钟，跑完以后慢慢走一会儿，这样不容易受伤。',
        'Pǎobù qián yídìng yào xiān rèshēn wǔ dào shí fēnzhōng, pǎowán yǐhòu mànmàn zǒu yíhuìr, zhèyàng bù róngyì shòushāng.',
        '跑步前为什么要先热身？', 'Pǎobù qián wèishénme yào xiān rèshēn?', 'Why warm up before running?',
        [['不容易受伤', 'bù róngyì shòushāng', 'Less likely to get injured'], ['能跑得更远', 'néng pǎo de gèng yuǎn', 'Run farther'], ['可以少喝水', 'kěyǐ shǎo hēshuǐ', 'Drink less water']],
        0,
        '这样不容易受伤 = reduces the chance of injury.'
      ),
      compRead(
        6, 20,
        'A：你脸色不太好，是不是没休息好？\nB：昨晚准备演讲稿熬到两点才睡。',
        'A: Nǐ liǎnsè bú tài hǎo, shìbúshì méi xiūxi hǎo?\nB: Zuówǎn zhǔnbèi yǎnjiǎnggǎo áodào liǎng diǎn cái shuì.',
        'B昨晚为什么睡得那么晚？', 'B zuówǎn wèishénme shuì de nàme wǎn?', 'Why did B go to sleep so late last night?',
        [['准备演讲稿', 'zhǔnbèi yǎnjiǎnggǎo', 'Preparing a speech draft'], ['看足球比赛', 'kàn zúqiú bǐsài', 'Watching a soccer game'], ['和朋友聊天', 'hé péngyou liáotiān', 'Chatting with friends']],
        0,
        '准备演讲稿熬到两点才睡 = stayed up until 2 AM preparing a speech.'
      ),
    ],
  },

  // =========================================================================
  // HSK 2 · SET 7: Weather, Vacations & Plans (天气与假期)
  // =========================================================================
  {
    id: 'hsk2-set-7',
    setNumber: 7,
    hskLevel: 2,
    titleZh: '第七套：天气与假期',
    titleEn: 'Set 7: Weather, Vacations & Plans',
    focusTag: 'Seasons & Trips · 准备 / 可能 / 晴 / 阴',
    estimatedMinutes: 18,
    questions: [
      tfListen(
        7, 1,
        { kind: 'scene', key: 'rain-3', caption: 'Two friends sharing an umbrella' },
        '我忘带伞了，幸好同事和我一起打伞去地铁站。', 'Wǒ wàng dài sǎn le, xìnghǎo tóngshì hé wǒ yìqǐ dǎsǎn qù dìtiězhàn.', 'I forgot my umbrella—luckily my coworker shared theirs to the subway.',
        true,
        '一起打伞 (sharing an umbrella) matches the two chibi friends under the umbrella.'
      ),
      tfListen(
        7, 2,
        { kind: 'kawaii', key: 'nature', caption: 'Mountains, trees, and greenery' },
        '春天的山谷到处都是绿草和鲜花。', 'Chūntiān de shāngǔ dàochù dōu shì lǜcǎo hé xiānhuā.', 'In spring the valley is full of green grass and fresh flowers.',
        true,
        '绿草和鲜花 in the valley matches the nature scene.'
      ),
      tfListen(
        7, 3,
        { kind: 'scene', key: 'rain-1', caption: 'Girl feeling raindrops' },
        '今天是大晴天，天上一朵云也没有。', 'Jīntiān shì dà qíngtiān, tiānshàng yì duǒ yún yě méiyǒu.', 'Today is completely sunny with not a single cloud in the sky.',
        false,
        '大晴天 (cloudless sunny day) contradicts the rain scene.'
      ),
      dlgListen(
        7, 4,
        { zh: '暑假你打算去哪儿旅游？', pinyin: 'Shǔjià nǐ dǎsuàn qù nǎr lǚyóu?', en: 'Where do you plan to travel over summer break?' },
        { zh: '我想去云南，听说那里夏天非常凉快。', pinyin: 'Wǒ xiǎng qù Yúnnán, tīngshuō nàlǐ xiàtiān fēicháng liángkuai.', en: 'I want to go to Yunnan—I heard summers there are very cool.' },
        '他为什么夏天想去云南？', 'Tā wèishénme xiàtiān xiǎng qù Yúnnán?', 'Why does he want to visit Yunnan in summer?',
        [['夏天非常凉快', 'xiàtiān fēicháng liángkuai', 'Very cool in summer'], ['离家最近', 'lí jiā zuì jìn', 'Closest to home'], ['机票免费', 'jīpiào miǎnfèi', 'Free flights']],
        0,
        '听说那里夏天非常凉快 = heard summers there are very cool.'
      ),
      dlgListen(
        7, 5,
        { zh: '刚才还是大太阳，怎么突然阴天了？', pinyin: 'Gāngcái háishi dà tàiyáng, zěnme tūrán yīntiān le?', en: 'It was sunny just a moment ago—why did it suddenly turn cloudy?' },
        { zh: '夏天的天气就这样，说变就变，快把窗外的衣服收进来吧。', pinyin: 'Xiàtiān de tiānqì jiù zhèyàng, shuō biàn jiù biàn, kuài bǎ chuāngwài de yīfu shōu jìnlái ba.', en: 'Summer weather changes in a snap—bring the laundry inside quickly!' },
        '说话人让对方赶紧做什么？', 'Shuōhuàrén ràng duìfāng gǎnjǐn zuò shénme?', 'What does the speaker tell the other person to do?',
        [['收衣服', 'shōu yīfu', 'Bring in the laundry'], ['洗衣服', 'xǐ yīfu', 'Wash clothes'], ['去买伞', 'qù mǎisǎn', 'Buy an umbrella']],
        0,
        '快把窗外的衣服收进来吧 = hurry and bring in the clothes hanging outside.'
      ),
      dlgListen(
        7, 6,
        { zh: '酒店订好了吗？下周五咱们就出发了。', pinyin: 'Jiǔdiàn dìnghǎo le ma? Xià Zhōuwǔ zánmen jiù chūfā le.', en: 'Is the hotel booked? We leave next Friday.' },
        { zh: '已经订好了，就在景区南门旁边，走路五分钟。', pinyin: 'Yǐjīng dìnghǎo le, jiù zài jǐngqū nánmén pángbiān, zǒulù wǔ fēnzhōng.', en: 'Already booked—right next to the scenic area’s south gate, a 5-minute walk.' },
        '订好的酒店位置怎么样？', 'Dìnghǎo de jiǔdiàn wèizhi zěnmeyàng?', 'How is the location of the booked hotel?',
        [['离景区很近', 'lí jǐngqū hěn jìn', 'Very close to the scenic area'], ['在机场里面', 'zài jīchǎng lǐmiàn', 'Inside the airport'], ['离市区很远', 'lí shìqū hěn yuǎn', 'Far from downtown']],
        0,
        '在景区南门旁边，走路五分钟 = very close to the scenic spot.'
      ),
      dlgListen(
        7, 7,
        { zh: '哈尔滨冬天是不是特别冷？', pinyin: 'Hā’ěrbīn dōngtiān shìbúshì tèbié lěng?', en: 'Is Harbin really cold in winter?' },
        { zh: '零下二十多度呢，不过能看到特别美的冰雕！', pinyin: 'Língxià èrshí duō dù ne, búguò néng kàndào tèbié měi de bīngdiāo!', en: 'Below minus 20°C, though you can see gorgeous ice sculptures!' },
        '去哈尔滨冬天能看到什么？', 'Qù Hā’ěrbīn dōngtiān néng kàndào shénme?', 'What can you see in Harbin in winter?',
        [['漂亮的冰雕', 'piàoliang de bīngdiāo', 'Beautiful ice sculptures'], ['绿色的荷花', 'lǜsè de héhuā', 'Green lotuses'], ['热带海滩', 'rèdài hǎitān', 'Tropical beaches']],
        0,
        '能看到特别美的冰雕 = stunning ice sculptures.'
      ),
      respListen(
        7, 8,
        '天气预报说今晚气温会降到零度以下。', 'Tiānqì yùbào shuō jīnwǎn qìwēn huì jiàngdào líng dù yǐxià.', 'The weather forecast says temperatures will drop below zero tonight.',
        '今晚气温怎么样？', 'Jīnwǎn qìwēn zěnmeyàng?', 'What will the temperature be tonight?',
        [['零度以下', 'líng dù yǐxià', 'Below 0°C'], ['二十度以上', 'èrshí dù yǐshàng', 'Above 20°C'], ['非常暖和', 'fēicháng nuǎnhuo', 'Very warm']],
        0,
        '会降到零度以下 = will drop below zero degrees.'
      ),
      respListen(
        7, 9,
        '国庆节假期我不想去人太多的地方，打算在家休息。', 'Guóqìngjié jiàqī wǒ bù xiǎng qù rén tài duō de dìfang, dǎsuàn zài jiā xiūxi.', 'During National Day holiday I don’t want crowded places—I plan to rest at home.',
        '他国庆假期打算怎么过？', 'Tā Guóqìng jiàqī dǎsuàn zěnme guò?', 'How does he plan to spend National Day holiday?',
        [['在家休息', 'zài jiā xiūxi', 'Rest at home'], ['出国旅游', 'chūguó lǚyóu', 'Travel abroad'], ['去爬山', 'qù páshān', 'Go hiking']],
        0,
        '打算在家休息 = plans to rest at home.'
      ),
      respListen(
        7, 10,
        '今天空气非常清新，能清楚地看见远处的山。', 'Jīntiān kōngqì fēicháng qīngxīn, néng qīngchu de kànjiàn yuǎnchù de shān.', 'The air is so fresh today that you can clearly see the distant mountains.',
        '今天天气怎么样？', 'Jīntiān tiānqì zěnmeyàng?', 'How is the weather/visibility today?',
        [['空气清新，视野好', 'kōngqì qīngxīn, shìyě hǎo', 'Fresh air, clear visibility'], ['大雾看不清', 'dàwù kànbùqīng', 'Heavy fog'], ['刮大风', 'guā dàfēng', 'Very windy']],
        0,
        '空气非常清新，能清楚地看见远处的山.'
      ),
      tfRead(
        7, 11,
        { kind: 'kawaii', key: 'sun', caption: 'Bright sun in sky' },
        '雨停以后，太阳很快就出来了。', 'Yǔ tíng yǐhòu, tàiyáng hěn kuài jiù chūlái le.',
        true,
        '太阳出来了 (the sun came out) matches the bright sun illustration.'
      ),
      tfRead(
        7, 12,
        { kind: 'scene', key: 'rain-2', caption: 'Girl checking backpack' },
        '出发去旅游前，她仔细检查了背包里的东西。', 'Chūfā qù lǚyóu qián, tā zǐxì jiǎnchále bēibāo lǐ de dōngxi.',
        true,
        '检查背包 (checking her backpack) matches the illustration.'
      ),
      tfRead(
        7, 13,
        { kind: 'kawaii', key: 'subway', caption: 'Subway train' },
        '秋天的红叶像火一样红。', 'Qiūtiān de hóngyè xiàng huǒ yíyàng hóng.',
        false,
        '秋天的红叶 (autumn red leaves) contradicts the subway visual.'
      ),
      blankRead(
        7, 14,
        '天上乌云很多，下午___会下大雨。', 'Tiānshàng wūyún hěn duō, xiàwǔ ___ huì xià dàyǔ.',
        [['可能', 'kěnéng'], ['已经', 'yǐjīng'], ['刚才', 'gāngcái'], ['每', 'měi']],
        0,
        '可能 (kěnéng, probably/might) expresses likelihood based on dark clouds.'
      ),
      blankRead(
        7, 15,
        '这里的冬天一点儿___不冷，最低也有十几度。', 'Zhèlǐ de dōngtiān yìdiǎnr ___ bù lěng, zuìdī yě yǒu shíjǐ dù.',
        [['也', 'yě'], ['了', 'le'], ['着', 'zhe'], ['过', 'guo']],
        0,
        '一点儿也不 + Adj (“not … at all”) is an essential HSK 2 negation pattern.'
      ),
      blankRead(
        7, 16,
        '寒假我们___去南方看海。', 'Hánjià wǒmen ___ qù nánfāng kànhǎi.',
        [['准备', 'zhǔnbèi'], ['觉得', 'juéde'], ['认识', 'rènshi'], ['希望', 'xīwàng']],
        0,
        '准备 + Verb (准备去南方, “plan/prepare to go south”) expresses concrete upcoming plans.'
      ),
      blankRead(
        7, 17,
        '外面下雪了，地上___白了。', 'Wàimiàn xiàxuě le, dìshàng ___ bái le.',
        [['都', 'dōu'], ['比', 'bǐ'], ['离', 'lí'], ['往', 'wǎng']],
        0,
        '地上都白了 uses 都 to emphasize “all over / completely white.”'
      ),
      compRead(
        7, 18,
        '我最喜欢在秋高气爽的日子去郊外露营。白天可以爬山、拍照，晚上还可以看星星。',
        'Wǒ zuì xǐhuan zài qiūgāo qìshuǎng de rìzi qù jiāowài lùyíng. Báitiān kěyǐ páshān, pāizhào, wǎnshang hái kěyǐ kàn xīngxing.',
        '露营时晚上可以做什么？', 'Lùyíng shí wǎnshang kěyǐ zuò shénme?', 'What can you do at night while camping?',
        [['看星星', 'kàn xīngxing', 'Stargazing'], ['去游泳', 'qù yóuyǒng', 'Swimming'], ['去逛商场', 'qù guàng shāngchǎng', 'Shopping']],
        0,
        '晚上还可以看星星 = watch the stars at night.'
      ),
      compRead(
        7, 19,
        '去海边玩儿别忘了带防晒霜、太阳镜和草帽，因为中午阳光非常强。',
        'Qù hǎibiān wánr bié wàngle dài fángshàishuāng, tàiyángjìng hé cǎomào, yīnwèi zhōngwǔ yángguāng fēicháng qiáng.',
        '为什么要带太阳镜和草帽？', 'Wèishénme yào dài tàiyángjìng hé cǎomào?', 'Why bring sunglasses and a sun hat?',
        [['中午阳光很强', 'zhōngwǔ yángguāng hěn qiáng', 'Strong midday sunlight'], ['海边会下雪', 'hǎibiān huì xiàxuě', 'It snows at the beach'], ['晚上太冷', 'wǎnshang tài lěng', 'Too cold at night']],
        0,
        '因为中午阳光非常强 = midday sunshine is very strong.'
      ),
      compRead(
        7, 20,
        'A：听说你刚从成都旅游回来，好玩儿吗？\nB：太好玩儿了！我看了大熊猫，还吃了正宗火锅。',
        'A: Tīngshuō nǐ gāng cóng Chéngdū lǚyóu huílái, hǎowánr ma?\nB: Tài hǎowánr le! Wǒ kànle dàxióngmāo, hái chīle zhèngzōng huǒguō.',
        'B在成都看到了什么？', 'B zài Chéngdū kàndàole shénme?', 'What did B see in Chengdu?',
        [['大熊猫', 'dàxióngmāo', 'Giant pandas'], ['兵马俑', 'Bīngmǎyǒng', 'Terracotta Warriors'], ['长城', 'Chángchéng', 'The Great Wall']],
        0,
        '我看了大熊猫 = saw giant pandas in Chengdu.'
      ),
    ],
  },

  // =========================================================================
  // HSK 2 · SET 8: Family, Guests & Politeness (家庭与待客)
  // =========================================================================
  {
    id: 'hsk2-set-8',
    setNumber: 8,
    hskLevel: 2,
    titleZh: '第八套：家庭与待客',
    titleEn: 'Set 8: Family, Guests & Politeness',
    focusTag: 'Social · 送 / 介绍 / 欢迎 / 过生日',
    estimatedMinutes: 18,
    questions: [
      tfListen(
        8, 1,
        { kind: 'kawaii', key: 'dad', caption: 'Smiling father' },
        '爸爸下班回家还给女儿带了一盒草莓。', 'Bàba xiàbān huíjiā hái gěi nǚ’ér dàile yì hé cǎoméi.', 'Dad brought a box of strawberries home for his daughter after work.',
        true,
        '爸爸 (dad) matches the father illustration.'
      ),
      tfListen(
        8, 2,
        { kind: 'scene', key: 'cafe-3', caption: 'Two friends chatting happily' },
        '两位老同学见面聊得特别开心。', 'Liǎng wèi lǎo tóngxué jiànmiàn liáo de tèbié kāixīn.', 'Two old classmates met and chatted happily.',
        true,
        'Two friends smiling and chatting matches the scene.'
      ),
      tfListen(
        8, 3,
        { kind: 'kawaii', key: 'house', caption: 'Cozy family home' },
        '他坐飞机去伦敦出差了。', 'Tā zuò fēijī qù Lúndūn chūchāi le.', 'He flew to London on a business trip.',
        false,
        '坐飞机出差 (flying on a business trip) does not match the house visual.'
      ),
      dlgListen(
        8, 4,
        { zh: '来，我给你介绍一下，这位是我的大学室友陈刚。', pinyin: 'Lái, wǒ gěi nǐ jièshào yíxià, zhè wèi shì wǒ de dàxué shìyǒu Chén Gāng.', en: 'Come, let me introduce you—this is my college roommate Chen Gang.' },
        { zh: '你好陈刚，早就听李明提起过你！', pinyin: 'Nǐ hǎo Chén Gāng, zǎo jiù tīng Lǐ Míng tíqǐguo nǐ!', en: 'Hi Chen Gang, I’ve heard Li Ming mention you before!' },
        '陈刚和李明是什么关系？', 'Chén Gāng hé Lǐ Míng shì shénme guānxi?', 'What is the relationship between Chen Gang and Li Ming?',
        [['大学室友', 'dàxué shìyǒu', 'College roommates'], ['亲兄弟', 'qīn xiōngdì', 'Brothers'], ['父子', 'fùzǐ', 'Father and son']],
        0,
        '我的大学室友陈刚 = college roommate.'
      ),
      dlgListen(
        8, 5,
        { zh: '明天是外婆七十岁生日，你准备送她什么礼物？', pinyin: 'Míngtiān shì wàipó qīshí suì shēngrì, nǐ zhǔnbèi sòng tā shénme lǐwù?', en: 'Tomorrow is Grandma’s 70th birthday—what gift will you give her?' },
        { zh: '我买了一条丝巾，外婆一定喜欢。', pinyin: 'Wǒ mǎile yì tiáo sījīn, wàipó yídìng xǐhuan.', en: 'I bought a silk scarf; Grandma will surely love it.' },
        '他准备送外婆什么礼物？', 'Tā zhǔnbèi sòng wàipó shénme lǐwù?', 'What gift is he giving Grandma?',
        [['一条丝巾', 'yì tiáo sījīn', 'A silk scarf'], ['一束鲜花', 'yí shù xiānhuā', 'A bouquet of flowers'], ['一块手表', 'yí kuài shǒubiǎo', 'A wristwatch']],
        0,
        '买了一条丝巾 = bought a silk scarf.'
      ),
      dlgListen(
        8, 6,
        { zh: '多吃点儿菜，别客气，就当自己家一样！', pinyin: 'Duō chī diǎnr cài, bié kèqi, jiù dàng zìjǐ jiā yíyàng!', en: 'Have more food, don’t be shy—make yourself right at home!' },
        { zh: '谢谢阿姨，您做的红烧肉真香，我都吃两碗饭了！', pinyin: 'Xièxie āyí, nín zuò de hóngshāoròu zhēn xiāng, wǒ dōu chī liǎng wǎn fàn le!', en: 'Thank you Auntie—your braised pork is so fragrant I’ve already eaten two bowls of rice!' },
        '说话人现在最可能在哪儿？', 'Shuōhuàrén xiànzài zuì kěnéng zài nǎr?', 'Where is the speaker most likely right now?',
        [['去别人家做客', 'qù biérén jiā zuòkè', 'Visiting someone’s home'], ['在学校食堂', 'zài xuéxiào shítáng', 'At the school cafeteria'], ['在火车上', 'zài huǒchē shàng', 'On a train']],
        0,
        '就当自己家一样 and 谢谢阿姨 clearly show visiting a friend’s family home.'
      ),
      dlgListen(
        8, 7,
        { zh: '真不好意思，让你白跑了一趟。', pinyin: 'Zhēn bù hǎoyìsi, ràng nǐ bái pǎole yí tàng.', en: 'So sorry to have made you come all this way for nothing.' },
        { zh: '哪儿的话，顺路的事儿，别放在心上。', pinyin: 'Nǎr de huà, shùnlù de shìr, bié fàng zài xīnshang.', en: 'Not at all—it was on my way, don’t worry about it.' },
        '对方生气了吗？', 'Duìfāng shēngqì le ma?', 'Is the other person upset?',
        [['没有，非常客气', 'méiyǒu, fēicháng kèqi', 'No, very polite and understanding'], ['非常生气', 'fēicháng shēngqì', 'Very angry'], ['立刻离开了', 'lìkè líkāi le', 'Left immediately']],
        0,
        '哪儿的话、别放在心上 politely reassures the speaker.'
      ),
      respListen(
        8, 8,
        '欢迎光临！请问几位？', 'Huānyíng guānglín! Qǐngwèn jǐ wèi?', 'Welcome! How many people in your party?',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['三位，麻烦靠窗坐。', 'Sān wèi, máfan kàochuāng zuò.', 'Three, near the window please.'], ['三块钱。', 'Sān kuài qián.', 'Three yuan.'], ['三点钟。', 'Sān diǎnzhōng.', 'Three o’clock.']],
        0,
        '几位 asks politely for the number of guests → 三位 (three people).'
      ),
      respListen(
        8, 9,
        '祝您身体健康，天天开心！', 'Zhù nín shēntǐ jiànkāng, tiāntiān kāixīn!', 'Wishing you good health and happiness every day!',
        '这句话最适合用来干什么？', 'Zhè jù huà zuì shìhé yònglái gàn shénme?', 'What is this phrase best used for?',
        [['祝福长辈', 'zhùfú zhǎngbèi', 'Wishing elders well'], ['向人道歉', 'xiàng rén dàoqiàn', 'Apologizing'], ['问路', 'wènlù', 'Asking directions']],
        0,
        'Using polite 您 with 身体健康 is a classic blessing for elders.'
      ),
      respListen(
        8, 10,
        '邻居家的小朋友经常来找我家小猫玩儿。', 'Línjū jiā de xiǎopéngyou jīngcháng lái zhǎo wǒ jiā xiǎomāo wánr.', 'The neighbor’s kid often comes over to play with our kitten.',
        '小朋友来找谁玩儿？', 'Xiǎopéngyou lái zhǎo shéi wánr?', 'Who does the child come to play with?',
        [['小猫', 'xiǎomāo', 'The kitten'], ['小狗', 'xiǎogǒu', 'The puppy'], ['爷爷', 'yéye', 'Grandpa']],
        0,
        '找我家小猫玩儿 = play with our kitten.'
      ),
      tfRead(
        8, 11,
        { kind: 'kawaii', key: 'person', caption: 'Friendly waving person' },
        '新来的邻居非常热情，见到大家都会微笑打招呼。', 'Xīnlái de línjū fēicháng rèqíng, jiàndào dàjiā dōu huì wēixiào dǎ zhāohu.',
        true,
        '微笑打招呼 (smiling and greeting) matches the friendly person visual.'
      ),
      tfRead(
        8, 12,
        { kind: 'scene', key: 'tale-horse', caption: 'Grandfather with horse' },
        '爷爷年轻时在草原上养过马。', 'Yéye niánqīng shí zài cǎoyuán shàng yǎngguo mǎ.',
        true,
        'Grandfather and horse match the scene artwork.'
      ),
      tfRead(
        8, 13,
        { kind: 'kawaii', key: 'laptop', caption: 'Laptop computer' },
        '客厅的桌子上摆着一个大生日蛋糕。', 'Kètīng de zhuōzi shàng bǎizhe yí ge dà shēngrì dàngāo.',
        false,
        '生日蛋糕 (birthday cake) contradicts the laptop computer visual.'
      ),
      blankRead(
        8, 14,
        '去年生日，好朋友___了我一只可爱的玩具熊。', 'Qùnián shēngrì, hǎo péngyou ___ le wǒ yì zhī kě’ài de wánjùxióng.',
        [['送', 'sòng'], ['穿', 'chuān'], ['喝', 'hē'], ['坐', 'zuò']],
        0,
        '送 (sòng) means to give as a gift: 送了我一只玩具熊.'
      ),
      blankRead(
        8, 15,
        '请___我介绍一下，这位是王教授。', 'Qǐng ___ wǒ jièshào yíxià, zhè wèi shì Wáng jiàoshòu.',
        [['让', 'ràng'], ['比', 'bǐ'], ['离', 'lí'], ['往', 'wǎng']],
        0,
        '请让我介绍一下 means “Please let me introduce …”'
      ),
      blankRead(
        8, 16,
        '你___北京来的新同事认识吗？', 'Nǐ ___ Běijīng lái de xīn tóngshì rènshi ma?',
        [['和', 'hé'], ['给', 'gěi'], ['把', 'bǎ'], ['被', 'bèi']],
        0,
        'A 和 B 认识 (“A and B know each other”) uses 和 (hé).'
      ),
      blankRead(
        8, 17,
        '妹妹长___越来越像妈妈了。', 'Mèimei zhǎng ___ yuèláiyuè xiàng māma le.',
        [['得', 'de'], ['的', 'de'], ['地', 'de'], ['了', 'le']],
        0,
        '长得像 (“looks like in appearance”) takes the complement marker 得.'
      ),
      compRead(
        8, 18,
        '虽然我和表哥不在同一个城市，但是每周日晚上我们都会视频聊一会儿，说说最近的生活。',
        'Suīrán wǒ hé biǎogē bú zài tóng yí ge chéngshì, dànshì měi Zhōurì wǎnshang wǒmen dōu huì shìpín liáo yíhuìr, shuōshuo zuìjìn de shēnghuó.',
        '他们每周日晚上怎么联系？', 'Tāmen měi Zhōurì wǎnshang zěnme liánxì?', 'How do they keep in touch every Sunday night?',
        [['视频聊天', 'shìpín liáotiān', 'Video chat'], ['写信', 'xiěxìn', 'Write letters'], ['一起吃晚饭', 'yìqǐ chī wǎnfàn', 'Eat dinner together']],
        0,
        '每周日晚上我们都会视频聊一会儿.'
      ),
      compRead(
        8, 19,
        '去中国朋友家做客，一般可以带点水果或茶叶当小礼物，主人会觉得你很懂礼貌。',
        'Qù Zhōngguó péngyou jiā zuòkè, yìbān kěyǐ dài diǎn shuǐguǒ huò cháyè dāng xiǎo lǐwù, zhǔrén huì juéde nǐ hěn dǒng lǐmào.',
        '去朋友家做客适合带什么小礼物？', 'Qù péngyou jiā zuòkè shìhé dài shénme xiǎo lǐwù?', 'What small gift is good to bring when visiting a Chinese friend’s home?',
        [['水果或茶叶', 'shuǐguǒ huò cháyè', 'Fruit or tea'], ['一双旧鞋', 'yì shuāng jiù xié', 'Old shoes'], ['一块大石头', 'yí kuài dà shítou', 'A big rock']],
        0,
        '带点水果或茶叶当小礼物 = bring fruit or tea leaves.'
      ),
      compRead(
        8, 20,
        'A：真对不起，把你的杯子打碎了！\nB：没关系，你手没划伤吧？杯子旧了，正好换个新的。',
        'A: Zhēn duìbuqǐ, bǎ nǐ de bēizi dǎsuì le!\nB: Méi guānxi, nǐ shǒu méi huáshāng ba? Bēizi jiù le, zhènghǎo huàn ge xīn de.',
        'B首先关心的是什么？', 'B shǒuxiān guānxīn de shì shénme?', 'What does B care about first?',
        [['A的手有没有受伤', 'A de shǒu yǒu méiyǒu shòushāng', 'Whether A’s hand got cut'], ['杯子多少钱', 'bēizi duōshao qián', 'How much the cup cost'], ['谁来扫地', 'shéi lái sǎodì', 'Who will sweep up']],
        0,
        '你手没划伤吧？ shows immediate concern for A’s safety.'
      ),
    ],
  },

  // =========================================================================
  // HSK 2 · SET 9: Technology, Phone & Directions (手机与日常科技)
  // =========================================================================
  {
    id: 'hsk2-set-9',
    setNumber: 9,
    hskLevel: 2,
    titleZh: '第九套：手机与日常科技',
    titleEn: 'Set 9: Phones, Apps & Everyday Tech',
    focusTag: 'Tech · 发短信 / 查资料 / 正在 / 着',
    estimatedMinutes: 18,
    questions: [
      tfListen(
        9, 1,
        { kind: 'kawaii', key: 'phone', caption: 'Smartphone with message' },
        '我刚给你发了一条微信消息，你收到了吗？', 'Wǒ gāng gěi nǐ fāle yì tiáo Wēixìn xiāoxi, nǐ shōudào le ma?', 'I just sent you a WeChat message—did you get it?',
        true,
        '发消息 (sending a message) matches the smartphone visual.'
      ),
      tfListen(
        9, 2,
        { kind: 'kawaii', key: 'laptop', caption: 'Laptop screen' },
        '他在网上查到了去博物馆的路线。', 'Tā zài wǎngshàng chádàole qù bówùguǎn de lùxiàn.', 'He looked up the route to the museum online.',
        true,
        '在网上查路线 (looking up online) matches the laptop visual.'
      ),
      tfListen(
        9, 3,
        { kind: 'kawaii', key: 'speech', caption: 'Speech chat bubbles' },
        '冬天的早上，河面结了一层厚冰。', 'Dōngtiān de zǎoshang, hémiàn jiéle yì céng hòubīng.', 'On winter mornings, a thick layer of ice forms on the river.',
        false,
        '河面结冰 (frozen river) does not match speech bubbles (对话 / 说话).'
      ),
      dlgListen(
        9, 4,
        { zh: '你手机是不是快没电了？借你用一下充电宝吧。', pinyin: 'Nǐ shǒujī shìbúshì kuài méidiàn le? Jiè nǐ yòng yíxià chōngdiànbǎo ba.', en: 'Is your phone almost out of battery? Borrow my power bank.' },
        { zh: '太谢谢了！只剩百分之五了，正愁没法扫码坐地铁呢。', pinyin: 'Tài xièxie le! Zhǐ shèng bǎifēnzhī wǔ le, zhèng chóu méifǎ sǎomǎ zuò dìtiě ne.', en: 'Thanks so much! Only 5% left—I was worried I couldn’t scan for the subway.' },
        '他的手机还剩多少电？', 'Tā de shǒujī hái shèng duōshao diàn?', 'How much battery is left on his phone?',
        [['百分之五', 'bǎifēnzhī wǔ', '5%'], ['百分之五十', 'bǎifēnzhī wǔshí', '50%'], ['百分之十五', 'bǎifēnzhī shíwǔ', '15%']],
        0,
        '只剩百分之五了 = only 5% battery left.'
      ),
      dlgListen(
        9, 5,
        { zh: '请问，这里的无线网密码是多少？', pinyin: 'Qǐngwèn, zhèlǐ de wúxiànwǎng mìmǎ shì duōshao?', en: 'Excuse me, what is the Wi-Fi password here?' },
        { zh: '墙上贴着呢，是八个八。', pinyin: 'Qiángshàng tiēzhe ne, shì bā ge bā.', en: 'It’s posted on the wall—eight 8s.' },
        '无线网密码是什么？', 'Wúxiànwǎng mìmǎ shì shénme?', 'What is the Wi-Fi password?',
        [['八个八', 'bā ge bā', '88888888'], ['六个八', 'liù ge bā', '888888'], ['八个六', 'bā ge liù', '66666666']],
        0,
        '是八个八 = eight 8s.'
      ),
      dlgListen(
        9, 6,
        { zh: '照片我发到你邮箱了，你打开看看清楚不清楚。', pinyin: 'Zhàopiàn wǒ fādào nǐ yóuxiāng le, nǐ dǎkāi kànkan qīngchu bu qīngchu.', en: 'I emailed the photos to your inbox—open and check if they’re clear.' },
        { zh: '收到了，拍得特别清楚，光线真好！', pinyin: 'Shōudào le, pāi de tèbié qīngchu, guāngxiàn zhēn hǎo!', en: 'Got them—they’re super clear and the lighting is great!' },
        '照片发到哪儿了？', 'Zhàopiàn fādào nǎr le?', 'Where were the photos sent?',
        [['邮箱', 'yóuxiāng', 'Email inbox'], ['书店', 'shūdiàn', 'Bookstore'], ['银行', 'yínháng', 'Bank']],
        0,
        '发到你邮箱了 = sent to your email.'
      ),
      dlgListen(
        9, 7,
        { zh: '这个生词怎么念？查一下电子词典吧。', pinyin: 'Zhège shēngcí zěnme niàn? Chá yíxià diànzǐ cídiǎn ba.', en: 'How is this new word pronounced? Let’s check the e-dictionary.' },
        { zh: '好，还能顺便听一下标准发音和例句。', pinyin: 'Hǎo, hái néng shùnbiàn tīng yíxià biāozhǔn fāyīn hé lìjù.', en: 'Good idea—we can hear the standard pronunciation and example sentences too.' },
        '他们用电子词典做什么？', 'Tāmen yòng diànzǐ cídiǎn zuò shénme?', 'What are they using the e-dictionary for?',
        [['查生词和听发音', 'chá shēngcí hé tīng fāyīn', 'Look up a word & hear pronunciation'], ['订机票', 'dìng jīpiào', 'Book flights'], ['看电影', 'kàn diànyǐng', 'Watch movies']],
        0,
        '查生词、听标准发音和例句.'
      ),
      respListen(
        9, 8,
        '我把地址发给你了，跟着地图导航走就行。', 'Wǒ bǎ dìzhǐ fāgěi nǐ le, gēnzhe dìtú dǎoháng zǒu jiù xíng.', 'I sent you the address—just follow the map navigation.',
        '对方怎么找到那个地方？', 'Duìfāng zěnme zhǎodào nàge dìfang?', 'How can the other person find the place?',
        [['跟着地图导航走', 'gēnzhe dìtú dǎoháng zǒu', 'Follow map navigation'], ['问警察', 'wèn jǐngchá', 'Ask police'], ['坐飞机去', 'zuò fēijī qù', 'Fly there']],
        0,
        '跟着地图导航走就行 = just follow the map GPS.'
      ),
      respListen(
        9, 9,
        '电脑突然死机了，重启一下就好了。', 'Diànnǎo tūrán sǐjī le, chóngqǐ yíxià jiù hǎo le.', 'The computer suddenly froze—restarting it fixed it.',
        '电脑最后修好了吗？', 'Diànnǎo zuìhòu xiūhǎo le ma?', 'Is the computer working again?',
        [['重启以后好了', 'chóngqǐ yǐhòu hǎo le', 'Yes, fine after restart'], ['彻底坏了', 'chèdǐ huài le', 'Completely broken'], ['卖掉了', 'màidiào le', 'Sold it']],
        0,
        '重启一下就好了 = worked fine after restarting.'
      ),
      respListen(
        9, 10,
        '现在用手机就可以买火车票，不用去车站排队了。', 'Xiànzài yòng shǒujī jiù kěyǐ mǎi huǒchēpiào, búyòng qù chēzhàn páiduì le.', 'Now you can buy train tickets by phone—no need to line up at the station.',
        '用手机买票有什么好处？', 'Yòng shǒujī mǎipiào yǒu shénme hǎochu?', 'What is the benefit of buying tickets on a phone?',
        [['不用去车站排队', 'búyòng qù chēzhàn páiduì', 'No waiting in line at the station'], ['车票更便宜', 'chēpiào gèng piányi', 'Tickets are cheaper'], ['火车开得更快', 'huǒchē kāi de gèng kuài', 'Trains run faster']],
        0,
        '不用去车站排队了 = no need to queue at the station.'
      ),
      tfRead(
        9, 11,
        { kind: 'kawaii', key: 'idea', caption: 'Glowing lightbulb idea' },
        '他突然想到了一个解决问题的办法。', 'Tā tūrán xiǎngdàole yí ge jiějué wèntí de bànfǎ.',
        true,
        '想到办法 (having an idea) matches the glowing lightbulb illustration.'
      ),
      tfRead(
        9, 12,
        { kind: 'kawaii', key: 'speech', caption: 'Conversation bubbles' },
        '两个人正在电话里认真地讨论计划。', 'Liǎng ge rén zhèngzài diànhuà lǐ rènzhēn de tǎolùn jìhuà.',
        true,
        '讨论 (discussing/talking) matches the speech bubble illustration.'
      ),
      tfRead(
        9, 13,
        { kind: 'kawaii', key: 'fruit', caption: 'Fresh fruit' },
        '他的新手机屏幕非常大。', 'Tā de xīn shǒujī píngmù fēicháng dà.',
        false,
        '手机屏幕 (phone screen) contradicts the fruit illustration.'
      ),
      blankRead(
        9, 14,
        '墙上挂___一张很大的中国地图。', 'Qiángshàng guà ___ yì zhāng hěn dà de Zhōngguó dìtú.',
        [['着', 'zhe'], ['过', 'guo'], ['的', 'de'], ['得', 'de']],
        0,
        'Verb + 着 (挂着, “hanging”) describes a continuous existing state.'
      ),
      blankRead(
        9, 15,
        '我还没___到你发来的邮件，可能网络有点儿慢。', 'Wǒ hái méi ___ dào nǐ fālái de yóujiàn, kěnéng wǎngluò yǒudiǎnr màn.',
        [['收', 'shōu'], ['喝', 'hē'], ['穿', 'chuān'], ['骑', 'qí']],
        0,
        '收到 (shōudào) means “to receive” (emails, messages, packages).'
      ),
      blankRead(
        9, 16,
        '用这个软件学中文，每天只___花十五分钟。', 'Yòng zhège ruǎnjiàn xué Zhōngwén, měitiān zhǐ ___ huā shíwǔ fēnzhōng.',
        [['需要', 'xūyào'], ['觉得', 'juéde'], ['认识', 'rènshi'], ['希望', 'xīwàng']],
        0,
        '只需要 (zhǐ xūyào) means “only needs / only requires.”'
      ),
      blankRead(
        9, 17,
        '请把手机调成静音，开会时___接电话。', 'Qǐng bǎ shǒujī tiáochéng jìngyīn, kāihuì shí ___ jiē diànhuà.',
        [['不要', 'búyào'], ['已经', 'yǐjīng'], ['正在', 'zhèngzài'], ['非常', 'fēicháng']],
        0,
        '不要 + Verb (不要接电话, “do not answer phone calls”) gives a polite rule.'
      ),
      compRead(
        9, 18,
        '现在很多老人也学会了用智能手机。他们用手机看新闻、买菜，还能随时和外地的孙子视频。',
        'Xiànzài hěn duō lǎorén yě xuéhuìle yòng zhìnéng shǒujī. Tāmen yòng shǒujī kàn xīnwén, mǎicài, hái néng suíshí hé wàidì de sūnzi shìpín.',
        '文中没提到老人用手机做什么？', 'Wénzhōng méi tídào lǎorén yòng shǒujī zuò shénme?', 'Which activity is NOT mentioned in the passage?',
        [['开车导航', 'kāichē dǎoháng', 'Driving navigation'], ['看新闻', 'kàn xīnwén', 'Reading news'], ['和孙子视频', 'hé sūnzi shìpín', 'Video calling grandkids']],
        0,
        'News, grocery shopping, and video calls are mentioned — not driving navigation.'
      ),
      compRead(
        9, 19,
        '出门前我习惯先看看天气软件，如果预报有雨，就在包里放一把折叠伞。',
        'Chūmén qián wǒ xíguàn xiān kànkan tiānqì ruǎnjiàn, rúguǒ yùbào yǒuyǔ, jiù zài bāo lǐ fàng yì bǎ zhédiésǎn.',
        '如果软件预报有雨，他会怎么做？', 'Rúguǒ ruǎnjiàn yùbào yǒuyǔ, tā huì zěnme zuò?', 'What does he do if the app forecasts rain?',
        [['包里放折叠伞', 'bāo lǐ fàng zhédiésǎn', 'Puts a folding umbrella in his bag'], ['不出门上班', 'bù chūmén shàngbān', 'Stays home from work'], ['穿厚羽绒服', 'chuān hòu yǔróngfú', 'Wears a down jacket']],
        0,
        '就在包里放一把折叠伞 = puts a folding umbrella in his bag.'
      ),
      compRead(
        9, 20,
        'A：你的新电脑比以前那台轻多了吧？\nB：是啊，装在书包里背着一点儿也不累。',
        'A: Nǐ de xīn diànnǎo bǐ yǐqián nà tái qīng duō le ba?\nB: Shì a, zhuāng zài shūbāo lǐ bēizhe yìdiǎnr yě bú lèi.',
        'B的新电脑有什么优点？', 'B de xīn diànnǎo yǒu shénme yōudiǎn?', 'What is an advantage of B’s new laptop?',
        [['非常轻便', 'fēicháng qīngbiàn', 'Very lightweight'], ['屏幕特别重', 'píngmù tèbié zhòng', 'Very heavy screen'], ['电池坏了', 'diànchí huài le', 'Broken battery']],
        0,
        '比以前那台轻多了、背着一点儿也不累 = very light and easy to carry.'
      ),
    ],
  },

  // =========================================================================
  // HSK 2 · SET 10: Comprehensive HSK 2 Mock Exam (HSK 2 综合模拟)
  // =========================================================================
  {
    id: 'hsk2-set-10',
    setNumber: 10,
    hskLevel: 2,
    titleZh: '第十套：HSK 2 综合模拟',
    titleEn: 'Set 10: Full Comprehensive Mock Exam',
    focusTag: 'All HSK 2 Topics · Capstone Review',
    estimatedMinutes: 18,
    questions: [
      tfListen(
        10, 1,
        { kind: 'scene', key: 'cat-4', caption: 'Happy smiling kitten' },
        '找到鱼以后，小猫高兴极了。', 'Zhǎodào yú yǐhòu, xiǎomāo gāoxìng jíle.', 'After finding the fish, the kitten was overjoyed.',
        true,
        '高兴极了 (extremely happy) matches the joyful kitten.'
      ),
      tfListen(
        10, 2,
        { kind: 'kawaii', key: 'museum', caption: 'Museum building' },
        '周末我们全家打算去参观自然博物馆。', 'Zhōumò wǒmen quánjiā dǎsuàn qù cānguān zìrán bówùguǎn.', 'This weekend our whole family plans to visit the natural history museum.',
        true,
        '自然博物馆 (museum) matches the museum building.'
      ),
      tfListen(
        10, 3,
        { kind: 'kawaii', key: 'question', caption: 'Curious question mark' },
        '这本书一共有三百页，全是插画。', 'Zhè běn shū yígòng yǒu sānbǎi yè, quán shì chāhuà.', 'This book has 300 pages, all illustrations.',
        false,
        'A 300-page picture book does not match the question-mark visual.'
      ),
      dlgListen(
        10, 4,
        { zh: '你怎么又买了一本一样的书？', pinyin: 'Nǐ zěnme yòu mǎile yì běn yíyàng de shū?', en: 'Why did you buy the exact same book again?' },
        { zh: '这本不是给自己的，是送给表妹当生日礼物的。', pinyin: 'Zhè běn bú shì gěi zìjǐ de, shì sònggěi biǎomèi dāng shēngrì lǐwù de.', en: 'This copy isn’t for myself—it’s a birthday gift for my younger cousin.' },
        '他买这本书是给谁的？', 'Tā mǎi zhè běn shū shì gěi shéi de?', 'Who did he buy this book for?',
        [['表妹', 'biǎomèi', 'His younger female cousin'], ['自己', 'zìjǐ', 'Himself'], ['老师', 'lǎoshī', 'His teacher']],
        0,
        '送给表妹当生日礼物的 = a birthday gift for his younger cousin.'
      ),
      dlgListen(
        10, 5,
        { zh: '外面风大，你把窗户关上吧。', pinyin: 'Wàimiàn fēng dà, nǐ bǎ chuānghu guānshàng ba.', en: 'It’s windy outside—please close the window.' },
        { zh: '好，我顺便把窗帘也拉上。', pinyin: 'Hǎo, wǒ shùnbiàn bǎ chuānglián yě lāshàng.', en: 'Sure, I’ll draw the curtains too while I’m at it.' },
        '为什么让他关窗户？', 'Wèishénme ràng tā guān chuānghu?', 'Why ask him to close the window?',
        [['外面风很大', 'wàimiàn fēng hěn dà', 'It’s very windy outside'], ['外面太吵了', 'wàimiàn tài chǎo le', 'Too noisy outside'], ['房间太暗了', 'fángjiān tài àn le', 'Room too dark']],
        0,
        '外面风大 = strong wind outside.'
      ),
      dlgListen(
        10, 6,
        { zh: '听说你报了太极拳班，难不难学？', pinyin: 'Tīngshuō nǐ bàole tàijíquán bān, nán bu nán xué?', en: 'I heard you signed up for Tai Chi class—is it hard to learn?' },
        { zh: '刚开始觉得动作慢，练了一个月发现特别放松。', pinyin: 'Gāng kāishǐ juéde dòngzuò màn, liànle yí ge yuè fāxiàn tèbié fàngsōng.', en: 'At first the moves felt slow, but after a month it feels super relaxing.' },
        '他练太极拳多长时间了？', 'Tā liàn tàijíquán duō cháng shíjiān le?', 'How long has he practiced Tai Chi?',
        [['一个月', 'yí ge yuè', 'One month'], ['一年', 'yì nián', 'One year'], ['三天', 'sān tiān', 'Three days']],
        0,
        '练了一个月 = practiced for one month.'
      ),
      dlgListen(
        10, 7,
        { zh: '这趟飞机准点吗？', pinyin: 'Zhè tàng fēijī zhǔndiǎn ma?', en: 'Is this flight on time?' },
        { zh: '因为天气原因，晚点了四十分钟，十点半才登机。', pinyin: 'Yīnwèi tiānqì yuányīn, wǎndiǎnle sìshí fēnzhōng, shí diǎn bàn cái dēngjī.', en: 'Due to weather it’s delayed 40 minutes; boarding isn’t until 10:30.' },
        '飞机为什么晚点了？', 'Fēijī wèishénme wǎndiǎn le?', 'Why is the flight delayed?',
        [['天气原因', 'tiānqì yuányīn', 'Weather'], ['乘客迟到', 'chéngkè chídào', 'Late passenger'], ['行李太多', 'xíngli tài duō', 'Too much luggage']],
        0,
        '因为天气原因 = due to weather reasons.'
      ),
      respListen(
        10, 8,
        '这道数学题我想了半天也没想出来。', 'Zhè dào shùxuétí wǒ xiǎngle bàntiān yě méi xiǎng chūlái.', 'I thought about this math problem for ages and still couldn’t figure it out.',
        '他做出这道题了吗？', 'Tā zuòchū zhè dào tí le ma?', 'Did he solve the math problem?',
        [['没想出来', 'méi xiǎng chūlái', 'No, couldn’t figure it out'], ['一分钟就做完了', 'yì fēnzhōng jiù zuòwán le', 'Solved in 1 minute'], ['已经背下来了', 'yǐjīng bèi xiàlái le', 'Memorized it']],
        0,
        '没想出来 = could not figure it out.'
      ),
      respListen(
        10, 9,
        '从明天开始，每天早上我都要早起二十分钟背生词。', 'Cóng míngtiān kāishǐ, měitiān zǎoshang wǒ dōu yào zǎoqǐ èrshí fēnzhōng bèi shēngcí.', 'Starting tomorrow, I’ll wake up 20 minutes early every morning to review vocabulary.',
        '他打算早起做什么？', 'Tā dǎsuàn zǎoqǐ zuò shénme?', 'What does he plan to do after waking up early?',
        [['背生词', 'bèi shēngcí', 'Memorize vocabulary'], ['去买菜', 'qù mǎicài', 'Buy groceries'], ['看电视', 'kàn diànshì', 'Watch TV']],
        0,
        '早起二十分钟背生词 = memorize new words.'
      ),
      respListen(
        10, 10,
        '你别着急，慢慢说，我有的是时间听。', 'Nǐ bié zháojí, mànmàn shuō, wǒ yǒudeshì shíjiān tīng.', 'Don’t rush, take your time speaking—I have plenty of time to listen.',
        '说话人的态度怎么样？', 'Shuōhuàrén de tàidù zěnmeyàng?', 'What is the speaker’s attitude?',
        [['非常有耐心', 'fēicháng yǒu nàixīn', 'Very patient'], ['很着急赶时间', 'hěn zháojí gǎn shíjiān', 'In a rush'], ['不想听', 'bù xiǎng tīng', 'Doesn’t want to listen']],
        0,
        '别着急、慢慢说 shows great patience.'
      ),
      tfRead(
        10, 11,
        { kind: 'kawaii', key: 'emotion', caption: 'Warm happy emotion' },
        '收到录取通知书的那一刻，她激动得说不出话来。', 'Shōudào lùqǔ tōngzhīshū de nà yí kè, tā jīdòng de shuō bù chū huà lái.',
        true,
        '激动 (excited/moved with joy) matches the heart-filled emotion illustration.'
      ),
      tfRead(
        10, 12,
        { kind: 'kawaii', key: 'numbers', caption: 'Numbers 1, 2, 3' },
        '妹妹刚学会用中文从一数到一百。', 'Mèimei gāng xuéhuì yòng Zhōngwén cóng yī shǔ dào yìbǎi.',
        true,
        '从一数到一百 (counting from 1 to 100) matches the numbers visual.'
      ),
      tfRead(
        10, 13,
        { kind: 'kawaii', key: 'clothes', caption: 'Folded clothing' },
        '这座大桥全长三公里。', 'Zhè zuò dàqiáo quáncháng sān gōnglǐ.',
        false,
        '大桥 (a bridge) contradicts the clothes illustration.'
      ),
      blankRead(
        10, 14,
        '虽然外面的雨下___很大，但观众们依然热情鼓掌。', 'Suīrán wàimiàn de yǔ xià ___ hěn dà, dàn guānzhòngmen yīrán rèqíng gǔzhǎng.',
        [['得', 'de'], ['的', 'de'], ['地', 'de'], ['过', 'guo']],
        0,
        '下得很大 uses 得 to connect the verb 下 with the degree complement 很大.'
      ),
      blankRead(
        10, 15,
        '我刚来中国时什么都不习惯，___现在完全适应了。', 'Wǒ gāng lái Zhōngguó shí shénme dōu bù xíguàn, ___ xiànzài wánquán shìyìng le.',
        [['不过', 'búguò'], ['因为', 'yīnwèi'], ['所以', 'suǒyǐ'], ['如果', 'rúguǒ']],
        0,
        '不过 (búguò, however/but) introduces the soft contrast with the past.'
      ),
      blankRead(
        10, 16,
        '你以前学___钢琴吗？弹得真不错！', 'Nǐ yǐqián xué ___ gāngqín ma? Tán de zhēn búcuò!',
        [['过', 'guo'], ['着', 'zhe'], ['在', 'zài'], ['给', 'gěi']],
        0,
        '学过钢琴 (have ever studied piano) uses 过 for past experience.'
      ),
      blankRead(
        10, 17,
        '从学校___市中心坐地铁只要二十分钟。', 'Cóng xuéxiào ___ shìzhōngxīn zuò dìtiě zhǐ yào èrshí fēnzhōng.',
        [['到', 'dào'], ['离', 'lí'], ['比', 'bǐ'], ['往', 'wǎng']],
        0,
        '从 A 到 B (“from school to downtown”) pairs 从 with 到.'
      ),
      compRead(
        10, 18,
        '张敏今年二十五岁，是一家设计公司的员工。她每天坐地铁上班，晚上喜欢回家自己做晚饭、画插画。',
        'Zhāng Mǐn jīnnián èrshíwǔ suì, shì yì jiā shèjì gōngsī de yuángōng. Tā měitiān zuò dìtiě shàngbān, wǎnshang xǐhuan huíjiā zìjǐ zuò wǎnfàn, huà chāhuà.',
        '张敏晚上喜欢做什么？', 'Zhāng Mǐn wǎnshang xǐhuan zuò shénme?', 'What does Zhang Min like doing in the evening?',
        [['做晚饭和画插画', 'zuò wǎnfàn hé huà chāhuà', 'Cooking dinner & illustrating'], ['打篮球', 'dǎ lánqiú', 'Playing basketball'], ['去酒吧', 'qù jiǔbā', 'Going to bars']],
        0,
        '晚上喜欢回家自己做晚饭、画插画.'
      ),
      compRead(
        10, 19,
        '这家书店不但卖书，二楼还有一个安静的咖啡区，很多学生周末喜欢来这里一边喝茶一边复习。',
        'Zhè jiā shūdiàn búdàn màishū, èrlóu hái yǒu yí ge ānjìng de kāfēiqū, hěn duō xuésheng zhōumò xǐhuan lái zhèlǐ yìbiān hēchá yìbiān fùxí.',
        '书店二楼有什么？', 'Shūdiàn èrlóu yǒu shénme?', 'What is on the second floor of the bookstore?',
        [['安静的咖啡区', 'ānjìng de kāfēiqū', 'A quiet café area'], ['体育馆', 'tǐyùguǎn', 'A gymnasium'], ['服装店', 'fúzhuāngdiàn', 'A clothing store']],
        0,
        '二楼还有一个安静的咖啡区.'
      ),
      compRead(
        10, 20,
        'A：明天就是端午节了，你买粽子了吗？\nB：我奶奶亲手包了十几个，一会儿分你几个尝尝！',
        'A: Míngtiān jiùshì Duānwǔjié le, nǐ mǎi zòngzi le ma?\nB: Wǒ nǎinai qīnshǒu bāole shíjǐ ge, yíhuìr fēn nǐ jǐ ge chángchang!',
        'B的粽子是从哪儿来的？', 'B de zòngzi shì cóng nǎr lái de?', 'Where did B’s zongzi come from?',
        [['奶奶亲手包的', 'nǎinai qīnshǒu bāo de', 'Handmade by Grandma'], ['超市买的', 'chāoshì mǎi de', 'Bought at the supermarket'], ['朋友寄来的', 'péngyou jìlái de', 'Mailed by a friend']],
        0,
        '我奶奶亲手包了十几个 = Grandma wrapped over a dozen by hand.'
      ),
    ],
  },
];
