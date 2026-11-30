import { HskTestSet } from '../../types';
import { blankRead, compRead, dlgListen, respListen, tfListen, tfRead } from './builders';

export const HSK1_SETS_1_TO_5: HskTestSet[] = [
  // =========================================================================
  // SET 1: Greetings, Names & Family (问候与家庭)
  // =========================================================================
  {
    id: 'hsk1-set-1',
    setNumber: 1,
    hskLevel: 1,
    titleZh: '第一套：问候与家庭',
    titleEn: 'Set 1: Greetings, Names & Family',
    focusTag: 'Intro · Family · 是 / 叫 / 呢',
    estimatedMinutes: 15,
    questions: [
      tfListen(
        1, 1,
        { kind: 'kawaii', key: 'dad', caption: 'Father / Dad' },
        '这是我爸爸。', 'Zhè shì wǒ bàba.', 'This is my dad.',
        true,
        '爸爸 (bàba) means dad/father, which matches the picture.'
      ),
      tfListen(
        1, 2,
        { kind: 'scene', key: 'cat-4', caption: 'Happy cute kitten' },
        '这是一只小狗。', 'Zhè shì yì zhī xiǎogǒu.', 'This is a puppy.',
        false,
        '小狗 (xiǎogǒu) means puppy/dog, while the picture shows a kitten (小猫 xiǎomāo).'
      ),
      tfListen(
        1, 3,
        { kind: 'kawaii', key: 'doctor', caption: 'Doctor with stethoscope' },
        '我妈妈是医生。', 'Wǒ māma shì yīshēng.', 'My mom is a doctor.',
        true,
        '医生 (yīshēng) means doctor, matching the illustration.'
      ),
      dlgListen(
        1, 4,
        { zh: '你好，你叫什么名字？', pinyin: 'Nǐ hǎo, nǐ jiào shénme míngzi?', en: 'Hello, what is your name?' },
        { zh: '我叫李明，很高兴认识你。', pinyin: 'Wǒ jiào Lǐ Míng, hěn gāoxìng rènshi nǐ.', en: 'My name is Li Ming, nice to meet you.' },
        '男的叫什么名字？', 'Nán de jiào shénme míngzi?', 'What is the man’s name?',
        [['王明', 'Wáng Míng'], ['李明', 'Lǐ Míng'], ['张明', 'Zhāng Míng']],
        1,
        'Speaker B clearly says 我叫李明 (Wǒ jiào Lǐ Míng).'
      ),
      dlgListen(
        1, 5,
        { zh: '你家有几口人？', pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', en: 'How many people are in your family?' },
        { zh: '我家有四口人：爸爸、妈妈、姐姐和我。', pinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.', en: 'Four people: dad, mom, older sister, and me.' },
        '他家有几口人？', 'Tā jiā yǒu jǐ kǒu rén?', 'How many people are in his family?',
        [['三口人', 'sān kǒu rén', '3 people'], ['四口人', 'sì kǒu rén', '4 people'], ['五口人', 'wǔ kǒu rén', '5 people']],
        1,
        '四口人 (sì kǒu rén) means four family members.'
      ),
      dlgListen(
        1, 6,
        { zh: '请问，你是中国人吗？', pinyin: 'Qǐngwèn, nǐ shì Zhōngguórén ma?', en: 'Excuse me, are you Chinese?' },
        { zh: '不是，我是泰国人，在北京学汉语。', pinyin: 'Bú shì, wǒ shì Tàiguórén, zài Běijīng xué Hànyǔ.', en: 'No, I am Thai, studying Chinese in Beijing.' },
        '说话人在北京做什么？', 'Shuōhuàrén zài Běijīng zuò shénme?', 'What is the speaker doing in Beijing?',
        [['工作', 'gōngzuò', 'Working'], ['学汉语', 'xué Hànyǔ', 'Studying Chinese'], ['看医生', 'kàn yīshēng', 'Seeing a doctor']],
        1,
        'The speaker says 在北京学汉语 (studying Chinese in Beijing).'
      ),
      dlgListen(
        1, 7,
        { zh: '那个女孩儿是谁？', pinyin: 'Nàge nǚháir shì shéi?', en: 'Who is that girl?' },
        { zh: '她是我妹妹，今年八岁。', pinyin: 'Tā shì wǒ mèimei, jīnnián bā suì.', en: 'She is my younger sister; she is 8 this year.' },
        '那个女孩儿多大了？', 'Nàge nǚháir duō dà le?', 'How old is that girl?',
        [['六岁', 'liù suì', '6 years old'], ['七岁', 'qī suì', '7 years old'], ['八岁', 'bā suì', '8 years old']],
        2,
        '今年八岁 (jīnnián bā suì) means 8 years old this year.'
      ),
      respListen(
        1, 8,
        '谢谢你帮我！', 'Xièxie nǐ bāng wǒ!', 'Thank you for helping me!',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply is most appropriate?',
        [['不客气！', 'Bú kèqi!', 'You’re welcome!'], ['我叫大卫。', 'Wǒ jiào Dàwèi.', 'My name is David.'], ['再见。', 'Zàijiàn.', 'Goodbye.']],
        0,
        '不客气 (bú kèqi, “you’re welcome”) is the standard polite reply to 谢谢.'
      ),
      respListen(
        1, 9,
        '对不起，我来晚了。', 'Duìbuqǐ, wǒ lái wǎn le.', 'Sorry, I arrived late.',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply is most appropriate?',
        [['没关系。', 'Méi guānxi.', 'It’s okay / No problem.'], ['谢谢你。', 'Xièxie nǐ.', 'Thank you.'], ['你好！', 'Nǐ hǎo!', 'Hello!']],
        0,
        '没关系 (méi guānxi, “it doesn’t matter / no problem”) answers 对不起 (sorry).'
      ),
      respListen(
        1, 10,
        '明天见！', 'Míngtiān jiàn!', 'See you tomorrow!',
        '这句话是什么意思？', 'Zhè jù huà shì shénme yìsi?', 'What does this sentence mean?',
        [['早上好', 'Zǎoshang hǎo', 'Good morning'], ['明天再见面', 'Míngtiān zài jiànmiàn', 'See you tomorrow'], ['很高兴认识你', 'Hěn gāoxìng rènshi nǐ', 'Nice to meet you']],
        1,
        '明天见 (míngtiān jiàn) literally means “tomorrow see” = “See you tomorrow!”'
      ),
      tfRead(
        1, 11,
        { kind: 'kawaii', key: 'student', caption: 'Student smiling with backpack' },
        '她是大学生。', 'Tā shì dàxuéshēng.',
        true,
        '大学生 (dàxuéshēng) means university student, matching the student illustration.'
      ),
      tfRead(
        1, 12,
        { kind: 'kawaii', key: 'house', caption: 'Cozy family house' },
        '这是我的电脑。', 'Zhè shì wǒ de diànnǎo.',
        false,
        '电脑 (diànnǎo) means computer, whereas the picture shows a house (房子 / 家).'
      ),
      tfRead(
        1, 13,
        { kind: 'scene', key: 'cafe-3', caption: 'Two friends smiling and greeting' },
        '他们是好朋友。', 'Tāmen shì hǎo péngyou.',
        true,
        '好朋友 (hǎo péngyou) means good friends, matching the two smiling friends.'
      ),
      blankRead(
        1, 14,
        '我___老师，我不是学生。', 'Wǒ ___ lǎoshī, wǒ bú shì xuésheng.',
        [['叫', 'jiào'], ['是', 'shì'], ['有', 'yǒu'], ['在', 'zài']],
        1,
        'Use 是 (shì, “to be”) to link a subject with an occupation: 我是老师.'
      ),
      blankRead(
        1, 15,
        '你哥哥今年多___？', 'Nǐ gēge jīnnián duō ___?',
        [['大', 'dà'], ['好', 'hǎo'], ['少', 'shǎo'], ['高', 'gāo']],
        0,
        '多大 (duō dà) is the standard HSK 1 expression for asking someone’s age.'
      ),
      blankRead(
        1, 16,
        '我很好，你___？', 'Wǒ hěn hǎo, nǐ ___?',
        [['吗', 'ma'], ['的', 'de'], ['呢', 'ne'], ['了', 'le']],
        2,
        '呢 (ne) bounces a question back: 你呢？ (“And you?”).'
      ),
      blankRead(
        1, 17,
        '这是我妈妈___手机。', 'Zhè shì wǒ māma ___ shǒujī.',
        [['的', 'de'], ['在', 'zài'], ['和', 'hé'], ['都', 'dōu']],
        0,
        '的 (de) marks possession: 妈妈的手机 (“mom’s phone”).'
      ),
      compRead(
        1, 18,
        '我叫安娜，我是英国人。我爸爸是医生，我妈妈是老师。',
        'Wǒ jiào Ānnà, wǒ shì Yīngguórén. Wǒ bàba shì yīshēng, wǒ māma shì lǎoshī.',
        '安娜的妈妈做什么工作？', 'Ānnà de māma zuò shénme gōngzuò?', 'What is Anna’s mother’s job?',
        [['医生', 'yīshēng', 'Doctor'], ['老师', 'lǎoshī', 'Teacher'], ['学生', 'xuésheng', 'Student']],
        1,
        'The passage states 我妈妈是老师 (my mom is a teacher).'
      ),
      compRead(
        1, 19,
        'A：请问，王先生在家吗？\nB：他不在家，他去学校了。',
        'A: Qǐngwèn, Wáng xiānsheng zài jiā ma?\nB: Tā bú zài jiā, tā qù xuéxiào le.',
        '王先生现在在哪儿？', 'Wáng xiānsheng xiànzài zài nǎr?', 'Where is Mr. Wang right now?',
        [['在家', 'zài jiā', 'At home'], ['在学校', 'zài xuéxiào', 'At school'], ['在医院', 'zài yīyuàn', 'At the hospital']],
        1,
        'Speaker B replies 他去学校了 (“He went to school”).'
      ),
      compRead(
        1, 20,
        '我有一个哥哥和一个妹妹。我们都很喜欢小猫。',
        'Wǒ yǒu yí ge gēge hé yí ge mèimei. Wǒmen dōu hěn xǐhuan xiǎomāo.',
        '下面哪句话是对的？', 'Xiàmiàn nǎ jù huà shì duì de?', 'Which statement below is true?',
        [['他们都喜欢猫', 'Tāmen dōu xǐhuan māo', 'They all like cats'], ['他有两个哥哥', 'Tā yǒu liǎng ge gēge', 'He has two older brothers'], ['他没有妹妹', 'Tā méiyǒu mèimei', 'He has no younger sister']],
        0,
        '我们都很喜欢小猫 means “We all really like kittens/cats.”'
      ),
    ],
  },

  // =========================================================================
  // SET 2: Numbers, Time & Dates (数字、时间与日期)
  // =========================================================================
  {
    id: 'hsk1-set-2',
    setNumber: 2,
    hskLevel: 1,
    titleZh: '第二套：数字、时间与日期',
    titleEn: 'Set 2: Numbers, Time & Dates',
    focusTag: 'Clock · Calendar · 几点 / 星期',
    estimatedMinutes: 15,
    questions: [
      tfListen(
        2, 1,
        { kind: 'kawaii', key: 'clock', caption: 'Clock showing time' },
        '现在是上午九点。', 'Xiànzài shì shàngwǔ jiǔ diǎn.', 'It is 9:00 AM right now.',
        true,
        '九点 (jiǔ diǎn, 9 o’clock) refers to telling time on a clock.'
      ),
      tfListen(
        2, 2,
        { kind: 'kawaii', key: 'calendar', caption: 'Wall calendar' },
        '今天是星期五。', 'Jīntiān shì xīngqīwǔ.', 'Today is Friday.',
        true,
        '星期五 (xīngqīwǔ, Friday) is a date/weekday concept matching the calendar.'
      ),
      tfListen(
        2, 3,
        { kind: 'kawaii', key: 'numbers', caption: 'Counting numbers 1, 2, 3' },
        '我喜欢喝热茶。', 'Wǒ xǐhuan hē rè chá.', 'I like drinking hot tea.',
        false,
        '喝热茶 (drinking hot tea) does not match the numbers illustration.'
      ),
      dlgListen(
        2, 4,
        { zh: '请问，现在几点了？', pinyin: 'Qǐngwèn, xiànzài jǐ diǎn le?', en: 'Excuse me, what time is it now?' },
        { zh: '现在差十分十点。', pinyin: 'Xiànzài chà shí fēn shí diǎn.', en: 'It is ten minutes to ten (9:50).' },
        '现在是几点？', 'Xiànzài shì jǐ diǎn?', 'What time is it now?',
        [['九点五十', 'jiǔ diǎn wǔshí', '9:50'], ['十点十分', 'shí diǎn shí fēn', '10:10'], ['九点十分', 'jiǔ diǎn shí fēn', '9:10']],
        0,
        '差十分十点 means “10 minutes short of 10:00” = 9:50 (九点五十).'
      ),
      dlgListen(
        2, 5,
        { zh: '今天是几月几号？', pinyin: 'Jīntiān shì jǐ yuè jǐ hào?', en: 'What is today’s date?' },
        { zh: '今天是五月十二号，明天是我生日。', pinyin: 'Jīntiān shì wǔ yuè shí’èr hào, míngtiān shì wǒ shēngrì.', en: 'Today is May 12th; tomorrow is my birthday.' },
        '他的生日是几月几号？', 'Tā de shēngrì shì jǐ yuè jǐ hào?', 'When is his birthday?',
        [['五月十一号', 'wǔ yuè shíyī hào', 'May 11'], ['五月十二号', 'wǔ yuè shí’èr hào', 'May 12'], ['五月十三号', 'wǔ yuè shísān hào', 'May 13']],
        2,
        'Today is May 12, and tomorrow (明天) is his birthday → May 13 (五月十三号).'
      ),
      dlgListen(
        2, 6,
        { zh: '你每天早上几点起床？', pinyin: 'Nǐ měitiān zǎoshang jǐ diǎn qǐchuáng?', en: 'What time do you wake up every morning?' },
        { zh: '我一般六点半起床，七点吃早饭。', pinyin: 'Wǒ yìbān liù diǎn bàn qǐchuáng, qī diǎn chī zǎofàn.', en: 'Usually at 6:30, and breakfast at 7:00.' },
        '他每天几点吃早饭？', 'Tā měitiān jǐ diǎn chī zǎofàn?', 'What time does he eat breakfast?',
        [['六点半', 'liù diǎn bàn', '6:30'], ['七点', 'qī diǎn', '7:00'], ['七点半', 'qī diǎn bàn', '7:30']],
        1,
        'He wakes up at 6:30 and eats breakfast at 7:00 (七点吃早饭).'
      ),
      dlgListen(
        2, 7,
        { zh: '你星期天有什么打算？', pinyin: 'Nǐ xīngqītiān yǒu shénme dǎsuàn?', en: 'What plans do you have on Sunday?' },
        { zh: '上午在家看书，下午去公园。', pinyin: 'Shàngwǔ zài jiā kànshū, xiàwǔ qù gōngyuán.', en: 'Read at home in the morning, go to the park in the afternoon.' },
        '他星期天下午去哪儿？', 'Tā xīngqītiān xiàwǔ qù nǎr?', 'Where is he going Sunday afternoon?',
        [['去学校', 'qù xuéxiào', 'School'], ['去公园', 'qù gōngyuán', 'Park'], ['去商店', 'qù shāngdiàn', 'Shop']],
        1,
        '下午去公园 means “going to the park in the afternoon.”'
      ),
      respListen(
        2, 8,
        '请问，今天星期几？', 'Qǐngwèn, jīntiān xīngqī jǐ?', 'Excuse me, what day of the week is today?',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['今天星期三。', 'Jīntiān xīngqīsān.', 'Today is Wednesday.'], ['今天很热。', 'Jīntiān hěn rè.', 'Today is very hot.'], ['今天八点。', 'Jīntiān bā diǎn.', 'Today at 8 o’clock.']],
        0,
        '星期几 asks the day of the week → 星期三 (Wednesday).'
      ),
      respListen(
        2, 9,
        '我们下午三点见，好吗？', 'Wǒmen xiàwǔ sān diǎn jiàn, hǎo ma?', 'Let’s meet at 3 PM, okay?',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['好的，下午见！', 'Hǎo de, xiàwǔ jiàn!', 'Okay, see you this afternoon!'], ['一共三块。', 'Yígòng sān kuài.', '3 yuan total.'], ['我三岁了。', 'Wǒ sān suì le.', 'I am 3 years old.']],
        0,
        '好的，下午见 confirms the 3 PM meeting politely.'
      ),
      respListen(
        2, 10,
        '去年我去过北京两次。', 'Qùnián wǒ qùguo Běijīng liǎng cì.', 'Last year I went to Beijing twice.',
        '他去年去了几次北京？', 'Tā qùnián qùle jǐ cì Běijīng?', 'How many times did he go to Beijing last year?',
        [['一次', 'yí cì', 'Once'], ['两次', 'liǎng cì', 'Twice'], ['三次', 'sān cì', 'Three times']],
        1,
        '两次 (liǎng cì) means two times / twice.'
      ),
      tfRead(
        2, 11,
        { kind: 'kawaii', key: 'moon', caption: 'Crescent moon and stars at night' },
        '现在是晚上十点，该睡觉了。', 'Xiànzài shì wǎnshang shí diǎn, gāi shuìjiào le.',
        true,
        '晚上十点 (10 PM at night) and 睡觉 (sleep) match the moon/night illustration.'
      ),
      tfRead(
        2, 12,
        { kind: 'kawaii', key: 'sun', caption: 'Bright daytime sun' },
        '现在是半夜十二点。', 'Xiànzài shì bànyè shí’èr diǎn.',
        false,
        '半夜十二点 means midnight (12 AM), which contradicts the bright daytime sun.'
      ),
      tfRead(
        2, 13,
        { kind: 'kawaii', key: 'clock', caption: 'Clock face' },
        '电影八点半开始。', 'Diànyǐng bā diǎn bàn kāishǐ.',
        true,
        '八点半 (8:30) is a clock time, matching the clock visual.'
      ),
      blankRead(
        2, 14,
        '明天是十___一号。', 'Míngtiān shì shí ___ yī hào.',
        [['点', 'diǎn'], ['月', 'yuè'], ['年', 'nián'], ['分', 'fēn']],
        1,
        'Dates in Chinese follow Month + 月 + Day + 号: 十月一号 (October 1st).'
      ),
      blankRead(
        2, 15,
        '我们班有___十个学生。', 'Wǒmen bān yǒu ___ shí ge xuésheng.',
        [['二', 'èr'], ['两', 'liǎng'], ['几', 'jǐ'], ['第', 'dì']],
        0,
        'Before 十 (ten), always use 二 (二十 = 20), never 两十.'
      ),
      blankRead(
        2, 16,
        '我要买___本书。', 'Wǒ yào mǎi ___ běn shū.',
        [['二', 'èr'], ['两', 'liǎng'], ['十', 'shí'], ['零', 'líng']],
        1,
        'Before a measure word like 本 (běn), use 两 (liǎng): 两本书 (two books).'
      ),
      blankRead(
        2, 17,
        '火车上午九点___出发。', 'Huǒchē shàngwǔ jiǔ diǎn ___ chūfā.',
        [['半', 'bàn'], ['号', 'hào'], ['天', 'tiān'], ['岁', 'suì']],
        0,
        '九点半 (jiǔ diǎn bàn) means 9:30.'
      ),
      compRead(
        2, 18,
        '今天是星期四。我昨天买了新书，明天要去朋友家吃饭。',
        'Jīntiān shì xīngqīsì. Wǒ zuótiān mǎile xīn shū, míngtiān yào qù péngyou jiā chīfàn.',
        '他星期几去朋友家吃饭？', 'Tā xīngqī jǐ qù péngyou jiā chīfàn?', 'Which day is he going to his friend’s home for dinner?',
        [['星期三', 'xīngqīsān', 'Wednesday'], ['星期四', 'xīngqīsì', 'Thursday'], ['星期五', 'xīngqīwǔ', 'Friday']],
        2,
        'Today is Thursday (星期四), so tomorrow (明天) is Friday (星期五).'
      ),
      compRead(
        2, 19,
        '这家商店早上九点开门，晚上九点关门。',
        'Zhè jiā shāngdiàn zǎoshang jiǔ diǎn kāimén, wǎnshang jiǔ diǎn guānmén.',
        '这家商店每天开几个小时？', 'Zhè jiā shāngdiàn měitiān kāi jǐ ge xiǎoshí?', 'How many hours is the shop open each day?',
        [['十个小时', 'shí ge xiǎoshí', '10 hours'], ['十二个小时', 'shí’èr ge xiǎoshí', '12 hours'], ['八个小时', 'bā ge xiǎoshí', '8 hours']],
        1,
        'From 9:00 AM (早上九点) to 9:00 PM (晚上九点) is 12 hours (十二个小时).'
      ),
      compRead(
        2, 20,
        'A：你来中国多长时间了？\nB：我去年九月来的，已经一年了。',
        'A: Nǐ lái Zhōngguó duō cháng shíjiān le?\nB: Wǒ qùnián jiǔ yuè lái de, yǐjīng yì nián le.',
        '他来中国多久了？', 'Tā lái Zhōngguó duōjiǔ le?', 'How long has he been in China?',
        [['一个月', 'yí ge yuè', '1 month'], ['半年', 'bàn nián', 'Half a year'], ['一年', 'yì nián', '1 year']],
        2,
        'Speaker B directly states 已经一年了 (“already one year”).'
      ),
    ],
  },

  // =========================================================================
  // SET 3: Food, Drinks & Ordering (饮食与点餐)
  // =========================================================================
  {
    id: 'hsk1-set-3',
    setNumber: 3,
    hskLevel: 1,
    titleZh: '第三套：饮食与点餐',
    titleEn: 'Set 3: Food, Drinks & Ordering',
    focusTag: 'Food · Drinks · 想 / 要 / 杯 / 碗',
    estimatedMinutes: 15,
    questions: [
      tfListen(
        3, 1,
        { kind: 'scene', key: 'tale-noodles', caption: 'Girl holding a steaming bowl of noodles' },
        '我中午想吃一碗热面条。', 'Wǒ zhōngwǔ xiǎng chī yì wǎn rè miàntiáo.', 'I want to eat a bowl of hot noodles for lunch.',
        true,
        '一碗热面条 (a bowl of hot noodles) matches the steaming noodle bowl picture.'
      ),
      tfListen(
        3, 2,
        { kind: 'scene', key: 'tale-tea', caption: 'Girl holding a warm teacup' },
        '她正在喝一杯热茶。', 'Tā zhèngzài hē yì bēi rè chá.', 'She is drinking a cup of hot tea.',
        true,
        '喝热茶 (drinking hot tea) matches the teacup illustration.'
      ),
      tfListen(
        3, 3,
        { kind: 'kawaii', key: 'fruit', caption: 'Fresh colorful fruit' },
        '桌子上有很多书。', 'Zhuōzi shàng yǒu hěn duō shū.', 'There are many books on the table.',
        false,
        '书 (books) does not match the fruit (水果 shuǐguǒ) picture.'
      ),
      dlgListen(
        3, 4,
        { zh: '你好，请问你想喝点什么？', pinyin: 'Nǐ hǎo, qǐngwèn nǐ xiǎng hē diǎn shénme?', en: 'Hello, what would you like to drink?' },
        { zh: '我要一杯冰奶茶，少糖。', pinyin: 'Wǒ yào yì bēi bīng nǎichá, shǎo táng.', en: 'I’d like an iced milk tea, less sugar.' },
        '客人要喝什么？', 'Kèrén yào hē shénme?', 'What does the customer want to drink?',
        [['热咖啡', 'rè kāfēi', 'Hot coffee'], ['冰奶茶', 'bīng nǎichá', 'Iced milk tea'], ['绿茶', 'lǜchá', 'Green tea']],
        1,
        'The customer orders 一杯冰奶茶 (an iced milk tea).'
      ),
      dlgListen(
        3, 5,
        { zh: '你喜欢吃苹果还是西瓜？', pinyin: 'Nǐ xǐhuan chī píngguǒ háishi xīguā?', en: 'Do you like eating apples or watermelon?' },
        { zh: '夏天我最喜欢吃西瓜，很甜。', pinyin: 'Xiàtiān wǒ zuì xǐhuan chī xīguā, hěn tián.', en: 'In summer I like watermelon best—it’s very sweet.' },
        '他夏天最喜欢吃什么水果？', 'Tā xiàtiān zuì xǐhuan chī shénme shuǐguǒ?', 'What fruit does he like most in summer?',
        [['苹果', 'píngguǒ', 'Apple'], ['西瓜', 'xīguā', 'Watermelon'], ['香蕉', 'xiāngjiāo', 'Banana']],
        1,
        '夏天我最喜欢吃西瓜 means “In summer I like eating watermelon the most.”'
      ),
      dlgListen(
        3, 6,
        { zh: '早饭你吃了什么？', pinyin: 'Zǎofàn nǐ chīle shénme?', en: 'What did you eat for breakfast?' },
        { zh: '我吃了两个包子，喝了一杯牛奶。', pinyin: 'Wǒ chīle liǎng ge bāozi, hēle yì bēi niúnǎi.', en: 'I ate two steamed buns and drank a glass of milk.' },
        '他早饭喝了什么？', 'Tā zǎofàn hēle shénme?', 'What did he drink for breakfast?',
        [['牛奶', 'niúnǎi', 'Milk'], ['咖啡', 'kāfēi', 'Coffee'], ['茶', 'chá', 'Tea']],
        0,
        '喝了一杯牛奶 means “drank a glass of milk.”'
      ),
      dlgListen(
        3, 7,
        { zh: '这道菜好吃吗？', pinyin: 'Zhè dào cài hǎochī ma?', en: 'Is this dish delicious?' },
        { zh: '非常好吃，一点儿也不辣！', pinyin: 'Fēicháng hǎochī, yìdiǎnr yě bú là!', en: 'Very delicious, not spicy at all!' },
        '这道菜怎么样？', 'Zhè dào cài zěnmeyàng?', 'How is this dish?',
        [['太辣了', 'tài là le', 'Too spicy'], ['很好吃', 'hěn hǎochī', 'Very delicious'], ['不好吃', 'bù hǎochī', 'Not delicious']],
        1,
        '非常好吃 means “extremely delicious,” and 一点儿也不辣 means “not spicy at all.”'
      ),
      respListen(
        3, 8,
        '你饿不饿？我们去吃饭吧。', 'Nǐ è bu è? Wǒmen qù chīfàn ba.', 'Are you hungry? Let’s go eat.',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['好啊，我想吃饺子。', 'Hǎo a, wǒ xiǎng chī jiǎozi.', 'Sure, I want dumplings.'], ['我叫小王。', 'Wǒ jiào Xiǎo Wáng.', 'My name is Xiao Wang.'], ['今天星期一。', 'Jīntiān xīngqīyī.', 'Today is Monday.']],
        0,
        '好啊，我想吃饺子 directly accepts the dinner invitation.'
      ),
      respListen(
        3, 9,
        '服务员，请给我一杯热水。', 'Fúwùyuán, qǐng gěi wǒ yì bēi rè shuǐ.', 'Waiter, please give me a cup of hot water.',
        '这句话最可能在哪儿说？', 'Zhè jù huà zuì kěnéng zài nǎr shuō?', 'Where is this sentence most likely spoken?',
        [['饭馆', 'fànguǎn', 'Restaurant'], ['医院', 'yīyuàn', 'Hospital'], ['机场', 'jīchǎng', 'Airport']],
        0,
        'Addressing 服务员 (waiter) and asking for hot water happens in a 饭馆 (restaurant).'
      ),
      respListen(
        3, 10,
        '我不喝咖啡，我喝茶。', 'Wǒ bù hē kāfēi, wǒ hē chá.', 'I don’t drink coffee; I drink tea.',
        '说话人想喝什么？', 'Shuōhuàrén xiǎng hē shénme?', 'What does the speaker drink?',
        [['咖啡', 'kāfēi', 'Coffee'], ['茶', 'chá', 'Tea'], ['果汁', 'guǒzhī', 'Juice']],
        1,
        '我喝茶 explicitly states “I drink tea.”'
      ),
      tfRead(
        3, 11,
        { kind: 'scene', key: 'cafe-1', caption: 'Boy sipping iced coffee' },
        '他在喝咖啡。', 'Tā zài hē kāfēi.',
        true,
        '喝咖啡 (drinking coffee) matches the boy sipping iced coffee.'
      ),
      tfRead(
        3, 12,
        { kind: 'kawaii', key: 'food', caption: 'Warm rice & food bowl' },
        '这是一件蓝色的衣服。', 'Zhè shì yí jiàn lánsè de yīfu.',
        false,
        '蓝色的衣服 means blue clothes, while the picture shows food (饭 / 菜).'
      ),
      tfRead(
        3, 13,
        { kind: 'kawaii', key: 'fruit', caption: 'Apples and fresh fruit' },
        '桌上放着新鲜的水果。', 'Zhuō shàng fàngzhe xīnxiān de shuǐguǒ.',
        true,
        '新鲜的水果 means fresh fruit, matching the illustration.'
      ),
      blankRead(
        3, 14,
        '请给我两___热茶。', 'Qǐng gěi wǒ liǎng ___ rè chá.',
        [['本', 'běn'], ['杯', 'bēi'], ['只', 'zhī'], ['个', 'gè']],
        1,
        '杯 (bēi) is the measure word for cups/glasses of drinks.'
      ),
      blankRead(
        3, 15,
        '你喜欢喝茶___咖啡？', 'Nǐ xǐhuan hē chá ___ kāfēi?',
        [['和', 'hé'], ['还是', 'háishi'], ['也', 'yě'], ['都', 'dōu']],
        1,
        'Use 还是 (háishi) for “or” in alternative questions (A 还是 B？).'
      ),
      blankRead(
        3, 16,
        '这个苹果太___了，我还要一个。', 'Zhège píngguǒ tài ___ le, wǒ hái yào yí ge.',
        [['好吃', 'hǎochī'], ['好听', 'hǎotīng'], ['好看', 'hǎokàn'], ['高兴', 'gāoxìng']],
        0,
        '好吃 (hǎochī) means delicious (for food); 好听 is for sound, 好看 for looks.'
      ),
      blankRead(
        3, 17,
        '晚饭妈妈做___鱼和米饭。', 'Wǎnfàn māma zuò ___ yú hé mǐfàn.',
        [['了', 'le'], ['吗', 'ma'], ['呢', 'ne'], ['的', 'de']],
        0,
        '了 (le) marks a completed action: 做了鱼和米饭 (“cooked fish and rice”).'
      ),
      compRead(
        3, 18,
        '小明每天中午都在学校食堂吃午饭。他最喜欢吃牛肉面。',
        'Xiǎomíng měitiān zhōngwǔ dōu zài xuéxiào shítáng chī wǔfàn. Tā zuì xǐhuan chī niúròumiàn.',
        '小明最喜欢吃什么？', 'Xiǎomíng zuì xǐhuan chī shénme?', 'What does Xiaoming like eating most?',
        [['米饭', 'mǐfàn', 'Rice'], ['牛肉面', 'niúròumiàn', 'Beef noodles'], ['面包', 'miànbāo', 'Bread']],
        1,
        '他最喜欢吃牛肉面 directly states he likes beef noodles most.'
      ),
      compRead(
        3, 19,
        'A：你吃饱了吗？\nB：吃饱了，今天的菜真香！',
        'A: Nǐ chībǎo le ma?\nB: Chībǎo le, jīntiān de cài zhēn xiāng!',
        'B现在感觉怎么样？', 'B xiànzài gǎnjué zěnmeyàng?', 'How does B feel now?',
        [['很饿', 'hěn è', 'Very hungry'], ['吃饱了', 'chībǎo le', 'Full'], ['很累', 'hěn lèi', 'Very tired']],
        1,
        '吃饱了 (chībǎo le) means full / had enough to eat.'
      ),
      compRead(
        3, 20,
        '小猫很喜欢吃鱼。今天桌上有一条鱼，小猫非常开心。',
        'Xiǎomāo hěn xǐhuan chī yú. Jīntiān zhuō shàng yǒu yì tiáo yú, xiǎomāo fēicháng kāixīn.',
        '小猫为什么很开心？', 'Xiǎomāo wèishénme hěn kāixīn?', 'Why is the kitten happy?',
        [['因为它找到鱼了', 'Yīnwèi tā zhǎodào yú le', 'Because there is a fish'], ['因为下雨了', 'Yīnwèi xiàyǔ le', 'Because it is raining'], ['因为它要去学校', 'Yīnwèi tā yào qù xuéxiào', 'Because it goes to school']],
        0,
        'The kitten loves eating fish and sees a fish on the table.'
      ),
    ],
  },

  // =========================================================================
  // SET 4: School, Study & Classroom (学校与学习)
  // =========================================================================
  {
    id: 'hsk1-set-4',
    setNumber: 4,
    hskLevel: 1,
    titleZh: '第四套：学校与学习',
    titleEn: 'Set 4: School, Study & Classroom',
    focusTag: 'Classroom · Chinese · 会 / 写 / 读',
    estimatedMinutes: 15,
    questions: [
      tfListen(
        4, 1,
        { kind: 'kawaii', key: 'school', caption: 'School building' },
        '我每天早上八点去学校。', 'Wǒ měitiān zǎoshang bā diǎn qù xuéxiào.', 'I go to school at 8 AM every morning.',
        true,
        '学校 (xuéxiào) means school, matching the school building illustration.'
      ),
      tfListen(
        4, 2,
        { kind: 'kawaii', key: 'book', caption: 'Open book for reading' },
        '他在图书馆看书。', 'Tā zài túshūguǎn kànshū.', 'He is reading a book in the library.',
        true,
        '看书 (kànshū, reading a book) matches the open book visual.'
      ),
      tfListen(
        4, 3,
        { kind: 'kawaii', key: 'write', caption: 'Notebook and pencil writing' },
        '他们正在踢足球。', 'Tāmen zhèngzài tī zúqiú.', 'They are playing soccer.',
        false,
        '踢足球 (playing soccer) does not match the writing/notebook illustration (写字).'
      ),
      dlgListen(
        4, 4,
        { zh: '你会说汉语吗？', pinyin: 'Nǐ huì shuō Hànyǔ ma?', en: 'Can you speak Chinese?' },
        { zh: '我会说一点儿，汉字写得不太好。', pinyin: 'Wǒ huì shuō yìdiǎnr, Hànzì xiě de bú tài hǎo.', en: 'I can speak a little, though I don’t write Hanzi very well.' },
        '他的汉语怎么样？', 'Tā de Hànyǔ zěnmeyàng?', 'How is his Chinese?',
        [['会说一点儿', 'huì shuō yìdiǎnr', 'Can speak a little'], ['一点儿也不会', 'yìdiǎnr yě bú huì', 'Cannot speak at all'], ['汉字写得很好', 'Hànzì xiě de hěn hǎo', 'Writes Hanzi very well']],
        0,
        'He says 我会说一点儿 (“I can speak a little”).'
      ),
      dlgListen(
        4, 5,
        { zh: '今天的汉语课几点开始？', pinyin: 'Jīntiān de Hànyǔ kè jǐ diǎn kāishǐ?', en: 'What time does today’s Chinese class start?' },
        { zh: '上午十点开始，在三号教室。', pinyin: 'Shàngwǔ shí diǎn kāishǐ, zài sān hào jiàoshì.', en: 'Starts at 10 AM in Classroom 3.' },
        '汉语课在几号教室？', 'Hànyǔ kè zài jǐ hào jiàoshì?', 'Which classroom is the Chinese class in?',
        [['一号教室', 'yī hào jiàoshì', 'Room 1'], ['二号教室', 'èr hào jiàoshì', 'Room 2'], ['三号教室', 'sān hào jiàoshì', 'Room 3']],
        2,
        '在三号教室 means “in Classroom 3.”'
      ),
      dlgListen(
        4, 6,
        { zh: '这个汉字怎么读？', pinyin: 'Zhège Hànzì zěnme dú?', en: 'How do you pronounce this Chinese character?' },
        { zh: '这个字读“学”，学习的“学”。', pinyin: 'Zhège zì dú “xué”, xuéxí de “xué”.', en: 'It’s read “xué”, as in “xuéxí” (study).' },
        '他们正在做什么？', 'Tāmen zhèngzài zuò shénme?', 'What are they doing?',
        [['学汉字', 'xué Hànzì', 'Learning Hanzi'], ['买衣服', 'mǎi yīfu', 'Buying clothes'], ['做午饭', 'zuò wǔfàn', 'Making lunch']],
        0,
        'Asking how to pronounce a character (这个汉字怎么读) is learning Hanzi (学汉字).'
      ),
      dlgListen(
        4, 7,
        { zh: '昨天的考试难不难？', pinyin: 'Zuótiān de kǎoshì nán bu nán?', en: 'Was yesterday’s exam difficult?' },
        { zh: '听力很简单，阅读有一点儿难。', pinyin: 'Tīnglì hěn jiǎndān, yuèdú yǒu yìdiǎnr nán.', en: 'Listening was very easy; reading was a little hard.' },
        '他觉得哪部分简单？', 'Tā juéde nǎ bùfen jiǎndān?', 'Which part did he think was easy?',
        [['听力', 'tīnglì', 'Listening'], ['阅读', 'yuèdú', 'Reading'], ['写字', 'xiězì', 'Writing']],
        0,
        '听力很简单 means “Listening was very easy.”'
      ),
      respListen(
        4, 8,
        '请问，图书馆在哪儿？', 'Qǐngwèn, túshūguǎn zài nǎr?', 'Excuse me, where is the library?',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['在教学楼后面。', 'Zài jiàoxuélóu hòumiàn.', 'Behind the teaching building.'], ['我喜欢看书。', 'Wǒ xǐhuan kànshū.', 'I like reading.'], ['一共二十块。', 'Yígòng èrshí kuài.', '20 yuan total.']],
        0,
        '在教学楼后面 answers the location question 在哪儿.'
      ),
      respListen(
        4, 9,
        '老师，这句话是什么意思？', 'Lǎoshī, zhè jù huà shì shénme yìsi?', 'Teacher, what does this sentence mean?',
        '这句话是谁说的？', 'Zhè jù huà shì shéi shuō de?', 'Who most likely said this?',
        [['学生', 'xuésheng', 'A student'], ['医生', 'yīshēng', 'A doctor'], ['司机', 'sījī', 'A driver']],
        0,
        'Asking 老师 (Teacher) about a sentence’s meaning is spoken by a student (学生).'
      ),
      respListen(
        4, 10,
        '今天下午我们没有课。', 'Jīntiān xiàwǔ wǒmen méiyǒu kè.', 'We have no classes this afternoon.',
        '这句话的意思是：', 'Zhè jù huà de yìsi shì:', 'This sentence means:',
        [['下午不上课', 'Xiàwǔ bú shàngkè', 'No class this afternoon'], ['上午没有课', 'Shàngwǔ méiyǒu kè', 'No class this morning'], ['下午有考试', 'Xiàwǔ yǒu kǎoshì', 'Exam this afternoon']],
        0,
        '下午没有课 = 下午不上课 (“no class in the afternoon”).'
      ),
      tfRead(
        4, 11,
        { kind: 'kawaii', key: 'write', caption: 'Writing in a notebook' },
        '他在本子上写汉字。', 'Tā zài běnzi shàng xiě Hànzì.',
        true,
        '写汉字 (writing Chinese characters in a notebook) matches the illustration.'
      ),
      tfRead(
        4, 12,
        { kind: 'kawaii', key: 'laptop', caption: 'Laptop computer on desk' },
        '这是我姐姐的雨伞。', 'Zhè shì wǒ jiějie de yǔsǎn.',
        false,
        '雨伞 means umbrella, whereas the picture shows a laptop (电脑).'
      ),
      tfRead(
        4, 13,
        { kind: 'kawaii', key: 'school', caption: 'School campus' },
        '我们学校很漂亮。', 'Wǒmen xuéxiào hěn piàoliang.',
        true,
        '学校 (school) matches the school building picture.'
      ),
      blankRead(
        4, 14,
        '大卫___说汉语，也会写汉字。', 'Dàwèi ___ shuō Hànyǔ, yě huì xiě Hànzì.',
        [['会', 'huì'], ['在', 'zài'], ['去', 'qù'], ['是', 'shì']],
        0,
        'Use 会 (huì) for learned skills like speaking a language or writing characters.'
      ),
      blankRead(
        4, 15,
        '这个词___读？请教我一下。', 'Zhège cí ___ dú? Qǐng jiāo wǒ yíxià.',
        [['什么', 'shénme'], ['怎么', 'zěnme'], ['哪儿', 'nǎr'], ['谁', 'shéi']],
        1,
        '怎么 + Verb asks “how to do something”: 怎么读 (“how to read/pronounce”).'
      ),
      blankRead(
        4, 16,
        '我买了一___汉语词典。', 'Wǒ mǎile yì ___ Hànyǔ cídiǎn.',
        [['杯', 'bēi'], ['本', 'běn'], ['条', 'tiáo'], ['件', 'jiàn']],
        1,
        '本 (běn) is the measure word for books, dictionaries, and notebooks.'
      ),
      blankRead(
        4, 17,
        '同学们都___教室里听老师讲课。', 'Tóngxuémen dōu ___ jiàoshì lǐ tīng lǎoshī jiǎngkè.',
        [['在', 'zài'], ['有', 'yǒu'], ['给', 'gěi'], ['和', 'hé']],
        0,
        '在 + Place + Verb expresses where an action takes place: 在教室里听课.'
      ),
      compRead(
        4, 18,
        '李老师教我们汉语。她说话很慢，我们都能听懂。',
        'Lǐ lǎoshī jiāo wǒmen Hànyǔ. Tā shuōhuà hěn màn, wǒmen dōu néng tīngdǒng.',
        '为什么大家都能听懂李老师的话？', 'Wèishénme dàjiā dōu néng tīngdǒng Lǐ lǎoshī de huà?', 'Why can everyone understand Teacher Li?',
        [['因为她说得很慢', 'Yīnwèi tā shuō de hěn màn', 'Because she speaks slowly'], ['因为她说英语', 'Yīnwèi tā shuō Yīngyǔ', 'Because she speaks English'], ['因为课很短', 'Yīnwèi kè hěn duǎn', 'Because class is short']],
        0,
        '她说话很慢 means “she speaks very slowly,” making it easy to understand.'
      ),
      compRead(
        4, 19,
        '我每天晚上复习二十个生词，星期六做一套练习题。',
        'Wǒ měitiān wǎnshang fùxí èrshí ge shēngcí, xīngqīliù zuò yí tào liànxítí.',
        '他每天晚上复习多少个生词？', 'Tā měitiān wǎnshang fùxí duōshao ge shēngcí?', 'How many new words does he review every evening?',
        [['十个', 'shí ge', '10'], ['二十个', 'èrshí ge', '20'], ['三十个', 'sānshí ge', '30']],
        1,
        '每天晚上复习二十个生词 = 20 new words every evening.'
      ),
      compRead(
        4, 20,
        'A：你的汉语书呢？\nB：糟了，我忘在家里了！',
        'A: Nǐ de Hànyǔ shū ne?\nB: Zāo le, wǒ wàng zài jiālǐ le!',
        'B的汉语书现在在哪儿？', 'B de Hànyǔ shū xiànzài zài nǎr?', 'Where is B’s Chinese textbook now?',
        [['在书包里', 'zài shūbāo lǐ', 'In the backpack'], ['在家里', 'zài jiālǐ', 'At home'], ['在教室里', 'zài jiàoshì lǐ', 'In the classroom']],
        1,
        '忘在家里了 means “forgot/left it at home.”'
      ),
    ],
  },

  // =========================================================================
  // SET 5: Shopping, Money & Prices (购物与钱)
  // =========================================================================
  {
    id: 'hsk1-set-5',
    setNumber: 5,
    hskLevel: 1,
    titleZh: '第五套：购物与钱',
    titleEn: 'Set 5: Shopping, Money & Prices',
    focusTag: 'Money · Clothes · 多少钱 / 块 / 买',
    estimatedMinutes: 15,
    questions: [
      tfListen(
        5, 1,
        { kind: 'kawaii', key: 'money', caption: 'Coins and money wallet' },
        '这杯咖啡二十块钱。', 'Zhè bēi kāfēi èrshí kuài qián.', 'This cup of coffee costs 20 yuan.',
        true,
        '二十块钱 (20 yuan) talks about money/price, matching the money illustration.'
      ),
      tfListen(
        5, 2,
        { kind: 'kawaii', key: 'clothes', caption: 'Cute pastel shirt & clothes' },
        '我想买一件新衣服。', 'Wǒ xiǎng mǎi yí jiàn xīn yīfu.', 'I want to buy a new piece of clothing.',
        true,
        '新衣服 (new clothes) matches the clothing illustration.'
      ),
      tfListen(
        5, 3,
        { kind: 'kawaii', key: 'phone', caption: 'Smartphone' },
        '这个苹果很大很红。', 'Zhège píngguǒ hěn dà hěn hóng.', 'This apple is big and red.',
        false,
        '苹果 (apple) does not match the smartphone (手机 shǒujī) picture.'
      ),
      dlgListen(
        5, 4,
        { zh: '请问，这个杯子多少钱？', pinyin: 'Qǐngwèn, zhège bēizi duōshao qián?', en: 'Excuse me, how much is this cup?' },
        { zh: '一个十五块，两个二十八块。', pinyin: 'Yí ge shíwǔ kuài, liǎng ge èrshíbā kuài.', en: 'One is 15 yuan, two are 28 yuan.' },
        '买两个杯子一共多少钱？', 'Mǎi liǎng ge bēizi yígòng duōshao qián?', 'How much for two cups in total?',
        [['十五块', 'shíwǔ kuài', '15 yuan'], ['二十八块', 'èrshíbā kuài', '28 yuan'], ['三十块', 'sānshí kuài', '30 yuan']],
        1,
        'The seller says 两个二十八块 (two for 28 yuan).'
      ),
      dlgListen(
        5, 5,
        { zh: '这件大衣很好看，就是有点儿贵。', pinyin: 'Zhè jiàn dàyī hěn hǎokàn, jiùshì yǒudiǎnr guì.', en: 'This coat looks nice, just a bit expensive.' },
        { zh: '那你看看旁边那件，很便宜。', pinyin: 'Nà nǐ kànkan pángbiān nà jiàn, hěn piányi.', en: 'Then check out the one next to it—it’s very cheap.' },
        '她觉得第一件大衣怎么样？', 'Tā juéde dì-yī jiàn dàyī zěnmeyàng?', 'What does she think of the first coat?',
        [['很好看但有点贵', 'hěn hǎokàn dàn yǒudiǎn guì', 'Nice-looking but a bit pricey'], ['太小了', 'tài xiǎo le', 'Too small'], ['非常便宜', 'fēicháng piányi', 'Very cheap']],
        0,
        '很好看，就是有点儿贵 = nice-looking, just a little expensive.'
      ),
      dlgListen(
        5, 6,
        { zh: '你去超市买什么了？', pinyin: 'Nǐ qù chāoshì mǎi shénme le?', en: 'What did you buy at the supermarket?' },
        { zh: '我买了鸡蛋、面包和一些水果。', pinyin: 'Wǒ mǎile jīdàn, miànbāo hé yìxiē shuǐguǒ.', en: 'I bought eggs, bread, and some fruit.' },
        '他没买下面哪样东西？', 'Tā méi mǎi xiàmiàn nǎ yàng dōngxi?', 'Which item below did he NOT buy?',
        [['鸡蛋', 'jīdàn', 'Eggs'], ['面包', 'miànbāo', 'Bread'], ['鱼', 'yú', 'Fish']],
        2,
        'He bought eggs (鸡蛋), bread (面包), and fruit (水果) — not fish (鱼).'
      ),
      dlgListen(
        5, 7,
        { zh: '这双鞋可以试一下吗？', pinyin: 'Zhè shuāng xié kěyǐ shì yíxià ma?', en: 'May I try on this pair of shoes?' },
        { zh: '当然可以，您穿多大号？', pinyin: 'Dāngrán kěyǐ, nín chuān duō dà hào?', en: 'Of course, what size do you wear?' },
        '女的想买什么？', 'Nǚ de xiǎng mǎi shénme?', 'What does the woman want to buy?',
        [['帽子', 'màozi', 'A hat'], ['鞋', 'xié', 'Shoes'], ['书包', 'shūbāo', 'A backpack']],
        1,
        '这双鞋 means “this pair of shoes.”'
      ),
      respListen(
        5, 8,
        '请问，这件衣服多少钱？', 'Qǐngwèn, zhè jiàn yīfu duōshao qián?', 'Excuse me, how much is this piece of clothing?',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['九十八块。', 'Jiǔshíbā kuài.', '98 yuan.'], ['九点半。', 'Jiǔ diǎn bàn.', '9:30.'], ['九月八号。', 'Jiǔ yuè bā hào.', 'September 8.']],
        0,
        '多少钱 asks for a price → 九十八块 (98 yuan).'
      ),
      respListen(
        5, 9,
        '可以用手机付钱吗？', 'Kěyǐ yòng shǒujī fùqián ma?', 'Can I pay with my phone?',
        '最合适的回答是哪一句？', 'Zuì héshì de huídá shì nǎ yí jù?', 'Which reply fits best?',
        [['可以，扫这里就行。', 'Kěyǐ, sǎo zhèlǐ jiù xíng.', 'Yes, just scan here.'], ['我没吃早饭。', 'Wǒ méi chī zǎofàn.', 'I didn’t eat breakfast.'], ['明天见。', 'Míngtiān jiàn.', 'See you tomorrow.']],
        0,
        '可以，扫这里就行 directly answers the mobile payment question.'
      ),
      respListen(
        5, 10,
        '这家水果店的苹果又大又便宜。', 'Zhè jiā shuǐguǒdiàn de píngguǒ yòu dà yòu piányi.', 'The apples at this fruit shop are both big and cheap.',
        '这家店的苹果怎么样？', 'Zhè jiā diàn de píngguǒ zěnmeyàng?', 'How are the apples at this shop?',
        [['又大又便宜', 'yòu dà yòu piányi', 'Big and inexpensive'], ['又小又贵', 'yòu xiǎo yòu guì', 'Small and expensive'], ['不好吃', 'bù hǎochī', 'Not tasty']],
        0,
        '又…又… means “both … and …”: 又大又便宜 (both big and cheap).'
      ),
      tfRead(
        5, 11,
        { kind: 'kawaii', key: 'clothes', caption: 'Shirt & apparel' },
        '姐姐买了一件白色的衣服。', 'Jiějie mǎile yí jiàn báisè de yīfu.',
        true,
        '衣服 (clothes) matches the apparel illustration.'
      ),
      tfRead(
        5, 12,
        { kind: 'kawaii', key: 'money', caption: 'Wallet and coins' },
        '这是我的钱包。', 'Zhè shì wǒ de qiánbāo.',
        true,
        '钱包 (qiánbāo, wallet) matches the money/wallet visual.'
      ),
      tfRead(
        5, 13,
        { kind: 'kawaii', key: 'color', caption: 'Colorful paint palette' },
        '这是火车站。', 'Zhè shì huǒchēzhàn.',
        false,
        '火车站 means train station, while the picture shows colors (颜色).'
      ),
      blankRead(
        5, 14,
        '这些香蕉一共___钱？', 'Zhèxiē xiāngjiāo yígòng ___ qián?',
        [['几', 'jǐ'], ['多少', 'duōshao'], ['怎么', 'zěnme'], ['什么', 'shénme']],
        1,
        '多少钱 (duōshao qián) is the fixed phrase for asking “how much money?”.'
      ),
      blankRead(
        5, 15,
        '我想买一___红色的裙子。', 'Wǒ xiǎng mǎi yì ___ hóngsè de qúnzi.',
        [['本', 'běn'], ['杯', 'bēi'], ['条', 'tiáo'], ['口', 'kǒu']],
        2,
        '条 (tiáo) is used for skirts/dresses (一条裙子) and pants (一条裤子).'
      ),
      blankRead(
        5, 16,
        '那个手机太___了，我买不起。', 'Nàge shǒujī tài ___ le, wǒ mǎibùqǐ.',
        [['贵', 'guì'], ['快', 'kuài'], ['远', 'yuǎn'], ['冷', 'lěng']],
        0,
        '贵 (guì, expensive) fits logically with 买不起 (“cannot afford”).'
      ),
      blankRead(
        5, 17,
        '我___爸爸买了一盒绿茶。', 'Wǒ ___ bàba mǎile yì hé lǜchá.',
        [['在', 'zài'], ['给', 'gěi'], ['是', 'shì'], ['叫', 'jiào']],
        1,
        '给 (gěi) + Person + Verb means doing something for someone: 给爸爸买 (“bought for dad”).'
      ),
      compRead(
        5, 18,
        '苹果五块钱一斤，我买了两斤苹果，一共花了十块钱。',
        'Píngguǒ wǔ kuài qián yì jīn, wǒ mǎile liǎng jīn píngguǒ, yígòng huāle shí kuài qián.',
        '苹果多少钱一斤？', 'Píngguǒ duōshao qián yì jīn?', 'How much are apples per jin (500g)?',
        [['五块', 'wǔ kuài', '5 yuan'], ['十块', 'shí kuài', '10 yuan'], ['两块', 'liǎng kuài', '2 yuan']],
        0,
        '苹果五块钱一斤 states 5 yuan per jin.'
      ),
      compRead(
        5, 19,
        '妈妈今天在商场给弟弟买了一双白球鞋，弟弟高兴极了。',
        'Māma jīntiān zài shāngchǎng gěi dìdi mǎile yì shuāng bái qiúxié, dìdi gāoxìng jíle.',
        '妈妈给谁买了球鞋？', 'Māma gěi shéi mǎile qiúxié?', 'Who did Mom buy sneakers for?',
        [['哥哥', 'gēge', 'Older brother'], ['弟弟', 'dìdi', 'Younger brother'], ['妹妹', 'mèimei', 'Younger sister']],
        1,
        '给弟弟买了一双白球鞋 = bought a pair of white sneakers for younger brother.'
      ),
      compRead(
        5, 20,
        'A：这条裤子有没有黑色的？\nB：对不起，黑色的卖完了，只有蓝色的。',
        'A: Zhè tiáo kùzi yǒu méiyǒu hēisè de?\nB: Duìbuqǐ, hēisè de màiwán le, zhǐ yǒu lánsè de.',
        '现在店里有什么颜色的裤子？', 'Xiànzài diànlǐ yǒu shénme yánsè de kùzi?', 'What color pants are available now?',
        [['黑色的', 'hēisè de', 'Black'], ['白色的', 'báisè de', 'White'], ['蓝色的', 'lánsè de', 'Blue']],
        2,
        'Black is sold out (卖完了); only blue (只有蓝色的) is left.'
      ),
    ],
  },
];
