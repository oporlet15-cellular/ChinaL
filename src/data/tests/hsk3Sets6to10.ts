import { HskTestSet } from '../../types';
import { createTestBuilders } from './builders';

const { tfListen, dlgListen, respListen, tfRead, blankRead, compRead } = createTestBuilders(3);

export const HSK3_SETS_6_TO_10: HskTestSet[] = [
  // =========================================================================
  // HSK 3 · SET 6: Campus, Exams & Growth (学习与考试)
  // =========================================================================
  {
    id: 'hsk3-set-6',
    setNumber: 6,
    hskLevel: 3,
    titleZh: '第六套：学习与考试',
    titleEn: 'Set 6: Campus, Exams & Growth',
    focusTag: 'Study · 成绩 / 提高 / 认真 / 看得懂',
    estimatedMinutes: 20,
    questions: [
      tfListen(
        6, 1,
        { kind: 'kawaii', key: 'student', caption: 'Student smiling' },
        '通过一个学期的努力，她顺利通过了HSK三级考试。', 'Tōngguò yí ge xuéqī de nǔlì, tā shùnlì tōngguòle HSK sānjí kǎoshì.', 'After a semester of effort, she smoothly passed the HSK 3 exam.',
        true,
        'Student passing HSK 3 matches the smiling student illustration.'
      ),
      tfListen(
        6, 2,
        { kind: 'kawaii', key: 'write', caption: 'Writing in notebook' },
        '每次做完模拟卷，他都会把错题整理在错题本上。', 'Měicì zuòwán mónǐjuàn, tā dōu huì bǎ cuòtí zhěnglǐ zài cuòtíběn shàng.', 'After every mock exam, he organizes his mistakes into a review notebook.',
        true,
        '整理在错题本上 matches the notebook & pencil illustration.'
      ),
      tfListen(
        6, 3,
        { kind: 'kawaii', key: 'vehicle', caption: 'Car on road' },
        '图书馆三楼是安静的自习区，禁止大声说话。', 'Túshūguǎn sānlóu shì ānjìng de zìxíqū, jìnzhǐ dàshēng shuōhuà.', 'The 3rd floor of the library is a quiet study zone.',
        false,
        'Library quiet study zone contradicts the car illustration.'
      ),
      dlgListen(
        6, 4,
        { zh: '你这次听力成绩提高了二十分，有什么秘诀吗？', pinyin: 'Nǐ zhè cì tīnglì chéngjì tígāole èrshí fēn, yǒu shénme mìjué ma?', en: 'Your listening score jumped 20 points—what’s your secret?' },
        { zh: '也没什么秘诀，就是每天精听一段对话，再跟着复述一遍。', pinyin: 'Yě méi shénme mìjué, jiùshì měitiān jīngtīng yí duàn duìhuà, zài gēnzhe fùshù yíbiàn.', en: 'No secret—just closely listen to one dialogue daily and shadow/retell it once.' },
        '她是怎么提高听力的？', 'Tā shì zěnme tígāo tīnglì de?', 'How did she improve her listening?',
        [['每天精听并复述', 'měitiān jīngtīng bìng fùshù', 'Daily intensive listening & shadowing'], ['只背单词表', 'zhǐ bèi dāncíbiǎo', 'Only memorizing word lists'], ['不看中文电影', 'bú kàn Zhōngwén diànyǐng', 'Avoiding Chinese films']],
        0,
        '每天精听一段对话，再跟着复述一遍.'
      ),
      dlgListen(
        6, 5,
        { zh: '这本原版中文故事书你能看得懂吗？', pinyin: 'Zhè běn yuánbǎn Zhōngwén gùshishū nǐ néng kàn de dǒng ma?', en: 'Can you understand this original Chinese storybook?' },
        { zh: '大概能看懂八成，遇到生词我先猜意思，最后再查词典。', pinyin: 'Dàgài néng kàndǒng bāchéng, yùdào shēngcí wǒ xiān cāi yìsi, zuìhòu zài chá cídiǎn.', en: 'About 80%—for new words I guess from context first and check the dictionary later.' },
        '遇到生词时，他先怎么做？', 'Yùdào shēngcí shí, tā xiān zěnme zuò?', 'When meeting an unknown word, what does he do first?',
        [['先猜意思', 'xiān cāi yìsi', 'Guesses the meaning first'], ['立刻合上书', 'lìkè héshàng shū', 'Closes the book'], ['跳过整页', 'tiàoguò zhěng yè', 'Skips the whole page']],
        0,
        '遇到生词我先猜意思，最后再查词典.'
      ),
      dlgListen(
        6, 6,
        { zh: '马上要毕业了，你打算继续读研还是直接找工作？', pinyin: 'Mǎshàng yào bìyè le, nǐ dǎsuàn jìxù dúyán háishi zhíjiē zhǎo gōngzuò?', en: 'Graduation is right around the corner—grad school or job hunting?' },
        { zh: '我想先工作两年积累经验，以后有需要再考研究生。', pinyin: 'Wǒ xiǎng xiān gōngzuò liǎng nián jīlěi jīngyàn, yǐhòu yǒu xūyào zài kǎo yánjiūshēng.', en: 'I want to work for two years to gain experience, then consider grad school if needed.' },
        '她毕业后打算先做什么？', 'Tā bìyè hòu dǎsuàn xiān zuò shénme?', 'What does she plan to do right after graduation?',
        [['先工作两年积累经验', 'xiān gōngzuò liǎng nián jīlěi jīngyàn', 'Work 2 years for experience'], ['立刻出国读博', 'lìkè chūguó dúbó', 'Immediately get a PhD abroad'], ['休息一年', 'xiūxi yì nián', 'Take a gap year']],
        0,
        '先工作两年积累经验.'
      ),
      dlgListen(
        6, 7,
        { zh: '老师，我写作文总是想不到合适的词怎么办？', pinyin: 'Lǎoshī, wǒ xiě zuòwén zǒngshì xiǎngbúdào héshì de cí zěnme bàn?', en: 'Teacher, I always blank on the right words when writing essays—what should I do?' },
        { zh: '多读短文，把常用的好句子抄下来模仿造句，很快就会顺手。', pinyin: 'Duō dú duǎnwén, bǎ chángyòng de hǎo jùzi chāo xiàlái mófǎng zàojù, hěn kuài jiù huì shùnshǒu.', en: 'Read more short passages, copy useful sentences, and practice making your own sentences.' },
        '老师给了什么建议？', 'Lǎoshī gěile shénme jiànyì?', 'What advice did the teacher give?',
        [['多读短文并模仿造句', 'duō dú duǎnwén bìng mófǎng zàojù', 'Read passages & practice sentence patterns'], ['只抄写拼音', 'zhǐ chāoxiě pīnyīn', 'Only copy pinyin'], ['少写作文', 'shǎo xiě zuòwén', 'Write fewer essays']],
        0,
        '多读短文，抄好句子模仿造句.'
      ),
      respListen(
        6, 8,
        '学习语言不能急于求成，贵在每天坚持。', 'Xuéxí yǔyán bù néng jíyú qiúchéng, guìzài měitiān jiānchí.', 'You can’t rush language learning—the key is daily consistency.',
        '这句话想表达什么道理？', 'Zhè jù huà xiǎng biǎodá shénme dàolǐ?', 'What point does this make?',
        [['学语言要每天坚持', 'xué yǔyán yào měitiān jiānchí', 'Consistency every day is key'], ['三天就能学会', 'sān tiān jiù néng xuéhuì', 'Can master it in 3 days'], ['天赋最重要', 'tiānfù zuì zhòngyào', 'Talent is everything']],
        0,
        '贵在每天坚持 = daily persistence matters most.'
      ),
      respListen(
        6, 9,
        '这次模拟测试虽然只考了七十分，但帮我找出了语法弱项。', 'Zhè cì mónǐ cèshì suīrán zhǐ kǎole qīshí fēn, dàn bāng wǒ zhǎochūle yǔfǎ ruòxiàng.', 'Though I only scored 70 on this mock test, it showed me my grammar weak spots.',
        '他对这次测试结果的态度是：', 'Tā duì zhè cì cèshì jiéguǒ de tàidù shì:', 'What is his attitude toward the test result?',
        [['积极看待，发现不足', 'jījí kàndài, fāxiàn bùzú', 'Positive—spotted weak areas'], ['非常绝望', 'fēicháng juéwàng', 'Hopeless'], ['觉得试题错了', 'juéde shìtí cuò le', 'Blames the test']],
        0,
        '帮我找出了语法弱项 reflects a constructive learning mindset.'
      ),
      respListen(
        6, 10,
        '考试前一天晚上不要再刷难题了，早点儿休息保持好状态。', 'Kǎoshì qián yì tiān wǎnshang búyào zài shuā nántí le, zǎodiǎnr xiūxi bǎochí hǎo zhuàngtài.', 'The night before the exam, stop cramming hard problems—sleep early to stay sharp.',
        '考前一晚建议做什么？', 'Kǎoqián yì wǎn jiànyì zuò shénme?', 'What is advised the night before an exam?',
        [['早点儿休息', 'zǎodiǎnr xiūxi', 'Rest early'], ['通宵刷难题', 'tōngxiāo shuā nántí', 'Cram all night'], ['喝浓咖啡', 'hē nóngkāfēi', 'Drink strong coffee']],
        0,
        '早点儿休息保持好状态.'
      ),
      tfRead(
        6, 11,
        { kind: 'kawaii', key: 'book', caption: 'Open textbook' },
        '为了准备期末考试，他在图书馆认真复习了一整周。', 'Wèile zhǔnbèi qīmò kǎoshì, tā zài túshūguǎn rènzhēn fùxíle yì zhěng zhōu.',
        true,
        'Reviewing textbooks in the library matches the open book visual.'
      ),
      tfRead(
        6, 12,
        { kind: 'kawaii', key: 'school', caption: 'Campus building' },
        '新生开学典礼明天上午在学校大礼堂举行。', 'Xīnshēng kāixué diǎnlǐ míngtiān shàngwǔ zài xuéxiào dàlǐtáng jǔxíng.',
        true,
        'School opening ceremony matches the school campus illustration.'
      ),
      tfRead(
        6, 13,
        { kind: 'scene', key: 'tale-tea', caption: 'Girl drinking hot tea' },
        '物理实验室里摆满了各种测量仪器。', 'Wùlǐ shíyànshì lǐ bǎimǎnle gèzhǒng cèliáng yíqì.',
        false,
        'Physics lab instruments contradict the teacup illustration.'
      ),
      blankRead(
        6, 14,
        '只要方法得当，你的中文阅读速度很快就能___。', 'Zhǐyào fāngfǎ dédàng, nǐ de Zhōngwén yuèdú sùdù hěn kuài jiù néng ___.',
        [['提高', 'tígāo'], ['解决', 'jiějué'], ['打算', 'dǎsuàn'], ['影响', 'yǐngxiǎng']],
        0,
        '提高速度 / 提高水平 (“improve speed/level”) is the exact collocation.'
      ),
      blankRead(
        6, 15,
        '这道题太绕了，我看了半天也没看___。', 'Zhè dào tí tài rào le, wǒ kànle bàntiān yě méi kàn ___.',
        [['明白', 'míngbai'], ['回来', 'huílái'], ['起来', 'qǐlái'], ['出去', 'chūqù']],
        0,
        '没看明白 (“couldn’t understand by reading”) uses 明白 as resultative complement.'
      ),
      blankRead(
        6, 16,
        '她上课听讲特别___，从来不开小差。', 'Tā shàngkè tīngjiǎng tèbié ___, cónglái bù kāixiǎochāi.',
        [['认真', 'rènzhēn'], ['舒服', 'shūfu'], ['方便', 'fāngbiàn'], ['热情', 'rèqíng']],
        0,
        '听讲认真 (“listen attentively/earnestly”) fits never getting distracted.'
      ),
      blankRead(
        6, 17,
        '期末___公布了，他每一门课都在九十分以上。', 'Qīmò ___ gōngbù le, tā měi yì mén kè dōu zài jiǔshí fēn yǐshàng.',
        [['成绩', 'chéngjì'], ['环境', 'huánjìng'], ['计划', 'jìhuà'], ['关系', 'guānxi']],
        0,
        '期末成绩 (final exam grades/scores) matches “above 90 points in every course.”'
      ),
      compRead(
        6, 18,
        '间隔重复（SRS）是一种科学的记忆方法：快要忘记某个词的时候正好复习一次，记忆效果比死记硬背好得多。',
        'Jiàngé chóngfù shì yì zhǒng kēxué de jìyì fāngfǎ: kuàiyào wàngjì mǒu ge cí de shíhou zhènghǎo fùxí yí cì, jìyì xiàoguǒ bǐ sǐjì yìngbèi hǎo de duō.',
        '间隔重复法为什么效果好？', 'Jiàngé chóngfùfǎ wèishénme xiàoguǒ hǎo?', 'Why is spaced repetition effective?',
        [['在快忘记时及时复习', 'zài kuài wàngjì shí jíshí fùxí', 'Reviews right before forgetting'], ['每天抄写一百遍', 'měitiān chāoxiě yìbǎi biàn', 'Copies 100 times daily'], ['完全不用复习', 'wánquán búyòng fùxí', 'Requires no review']],
        0,
        '快要忘记某个词的时候正好复习一次.'
      ),
      compRead(
        6, 19,
        '学完生词后，如果只看词义不造句，很快就会忘；试着用新词跟朋友聊天或写两句日记，才能真正掌握。',
        'Xuéwán shēngcí hòu, rúguǒ zhǐ kàn cíyì bú zàojù, hěn kuài jiù huì wàng; shìzhe yòng xīncí gēn péngyou liáotiān huò xiě liǎng jù rìjì, cáinéng zhēnzhèng zhǎngwò.',
        '怎样才能真正掌握新学的生词？', 'Zěnyàng cáinéng zhēnzhèng zhǎngwò xīnxué de shēngcí?', 'How do you truly master new vocabulary?',
        [['用来聊天或写日记', 'yònglái liáotiān huò xiě rìjì', 'Use them in chats or diary sentences'], ['只看一遍中文', 'zhǐ kàn yíbiàn Zhōngwén', 'Glance at them once'], ['不读例句', 'bù dú lìjù', 'Skip example sentences']],
        0,
        '试着用新词跟朋友聊天或写两句日记.'
      ),
      compRead(
        6, 20,
        'A：你报名参加下个月的汉语演讲比赛了吗？\nB：报了，虽然有点儿紧张，但我想借这个机会锻炼胆量。',
        'A: Nǐ bàomíng cānjiā xià ge yuè de Hànyǔ yǎnjiǎng bǐsài le ma?\nB: Bào le, suīrán yǒudiǎnr jǐnzhāng, dàn wǒ xiǎng jiè zhège jīhuì duànliàn dǎnliàng.',
        'B参加演讲比赛的目的是什么？', 'B cānjiā yǎnjiǎng bǐsài de mùdì shì shénme?', 'Why did B enter the speech contest?',
        [['锻炼胆量', 'duànliàn dǎnliàng', 'Build confidence / courage'], ['赢取奖金', 'yíngqǔ jiǎngjīn', 'Win prize money'], ['代替朋友参加', 'dàitì péngyou cānjiā', 'Fill in for a friend']],
        0,
        '想借这个机会锻炼胆量 = wants to build confidence.'
      ),
    ],
  },

  // =========================================================================
  // HSK 3 · SET 7: Health, Lifestyle & Environment (健康与环境)
  // =========================================================================
  {
    id: 'hsk3-set-7',
    setNumber: 7,
    hskLevel: 3,
    titleZh: '第七套：健康与环境',
    titleEn: 'Set 7: Health, Lifestyle & Environment',
    focusTag: 'Green Living · 环保 / 影响 / 养成 / 营养',
    estimatedMinutes: 20,
    questions: [
      tfListen(
        7, 1,
        { kind: 'kawaii', key: 'nature', caption: 'Green trees and fresh air' },
        '越来越多的人开始骑自行车出行，既环保又能锻炼身体。', 'Yuèláiyuè duō de rén kāishǐ qí zìxíngchē chūxíng, jì huánbǎo yòu néng duànliàn shēntǐ.', 'More and more people commute by bike—both eco-friendly and great exercise.',
        true,
        'Eco-friendly greenery matches the nature scene.'
      ),
      tfListen(
        7, 2,
        { kind: 'kawaii', key: 'fruit', caption: 'Healthy colorful fruit' },
        '营养师建议每天饮食要均衡，多吃当季新鲜果蔬。', 'Yíngyǎngshī jiànyì měitiān yǐnshí yào jūnhéng, duō chī dāngjì xīnxiān guǒshū.', 'Nutritionists advise a balanced diet with plenty of fresh seasonal fruits and vegetables.',
        true,
        '新鲜果蔬 (fresh fruit & vegetables) matches the fruit illustration.'
      ),
      tfListen(
        7, 3,
        { kind: 'kawaii', key: 'money', caption: 'Coins and wallet' },
        '垃圾分类以后，很多废纸和塑料瓶都可以循环利用。', 'Lājī fēnlèi yǐhòu, hěn duō fèizhǐ hé sùliàopíng dōu kěyǐ xúnhuán lìyòng.', 'After trash sorting, lots of waste paper and bottles can be recycled.',
        false,
        'Recycling waste paper & bottles does not match the coins/wallet visual.'
      ),
      dlgListen(
        7, 4,
        { zh: '你去超市怎么自己带着布袋子呀？', pinyin: 'Nǐ qù chāoshì zěnme zìjǐ dàizhe bùdàizi ya?', en: 'Why did you bring your own cloth bag to the supermarket?' },
        { zh: '这样能少用一次性塑料袋，为环保出一点儿力。', pinyin: 'Zhèyàng néng shǎoyòng yícìxìng sùliàodài, wèi huánbǎo chū yìdiǎnr lì.', en: 'It cuts down on single-use plastic bags and does a bit for the environment.' },
        '她为什么自带布袋？', 'Tā wèishénme zìdài bùdài?', 'Why does she bring her own cloth tote?',
        [['减少塑料袋，更环保', 'jiǎnshǎo sùliàodài, gèng huánbǎo', 'Reduce plastic bags & protect the environment'], ['超市不卖袋子', 'chāoshì bú mài dàizi', 'Store has no bags'], ['布袋子是借的', 'bùdàizi shì jiè de', 'Borrowed bag']],
        0,
        '少用一次性塑料袋，为环保出一点儿力.'
      ),
      dlgListen(
        7, 5,
        { zh: '医生，我最近总是肩颈酸痛，是什么原因？', pinyin: 'Yīshēng, wǒ zuìjìn zǒngshì jiānjǐng suāntòng, shì shénme yuányīn?', en: 'Doctor, my neck and shoulders keep aching lately—why?' },
        { zh: '多半是长时间坐着看电脑引起的，每小时要起身活动活动。', pinyin: 'Duōbàn shì chángshíjiān zuòzhe kàn diànnǎo yǐnqǐ de, měi xiǎoshí yào qǐshēn huódòng huódòng.', en: 'Mostly caused by sitting at a computer too long—stand up and stretch every hour.' },
        '医生认为肩颈酸痛多半是什么引起的？', 'Yīshēng rènwéi jiānjǐng suāntòng duōbàn shì shénme yǐnqǐ de?', 'What does the doctor say likely caused the ache?',
        [['久坐看电脑', 'jiǔzuò kàn diànnǎo', 'Sitting at a computer too long'], ['枕头太矮', 'zhěntou tài ǎi', 'Pillow too flat'], ['天气变热', 'tiānqì biànrè', 'Hot weather']],
        0,
        '长时间坐着看电脑引起的.'
      ),
      dlgListen(
        7, 6,
        { zh: '楼下新开了一家轻食沙拉店，你去吃过吗？', pinyin: 'Lóuxià xīn kāile yì jiā qīngshí shālādiàn, nǐ qù chīguo ma?', en: 'Have you tried the new light-meal salad shop downstairs?' },
        { zh: '吃过两次，少油少盐，食材特别新鲜，很适合减脂期。', pinyin: 'Chīguo liǎng cì, shǎoyóu shǎoyán, shícái tèbié xīnxiān, hěn shìhé jiǎnzhīqī.', en: 'Twice—low oil, low salt, super fresh ingredients, great for cutting weight.' },
        '这家沙拉店的菜有什么特点？', 'Zhè jiā shālādiàn de cài yǒu shénme tèdiǎn?', 'What characterizes the salad shop’s food?',
        [['少油少盐且新鲜', 'shǎoyóu shǎoyán qiě xīnxiān', 'Low oil, low salt & fresh'], ['又辣又咸', 'yòu là yòu xián', 'Spicy and salty'], ['只有炸鸡', 'zhǐyǒu zhájī', 'Only fried chicken']],
        0,
        '少油少盐，食材特别新鲜.'
      ),
      dlgListen(
        7, 7,
        { zh: '熬夜真的会对第二天的记忆力有影响吗？', pinyin: 'Áoyè zhēnde huì duì dì-èr tiān de jìyìlì yǒu yǐngxiǎng ma?', en: 'Does staying up late really affect memory the next day?' },
        { zh: '当然有影响，睡够七八个小时，大脑才能高效工作。', pinyin: 'Dāngrán yǒu yǐngxiǎng, shuìgòu qībā ge xiǎoshí, dànǎo cáinéng gāoxiào gōngzuò.', en: 'Of course—getting 7–8 hours of sleep lets the brain work efficiently.' },
        '每天睡多久大脑才能高效工作？', 'Měitiān shuì duōjiǔ dànǎo cáinéng gāoxiào gōngzuò?', 'How much sleep helps the brain work efficiently?',
        [['七到八小时', 'qī dào bā xiǎoshí', '7 to 8 hours'], ['三到四小时', 'sān dào sì xiǎoshí', '3 to 4 hours'], ['十二小时以上', 'shí’èr xiǎoshí yǐshàng', 'Over 12 hours']],
        0,
        '睡够七八个小时 = 7 to 8 hours of sleep.'
      ),
      respListen(
        7, 8,
        '随手关灯、节约用水，都是生活中很容易做到的环保习惯。', 'Suíshǒu guāndēng, jiéyuē yòngshuǐ, dōu shì shēnghuó zhōng hěn róngyì zuòdào de huánbǎo xíguàn.', 'Turning off lights and saving water are easy daily green habits.',
        '这句话提倡大家怎么做？', 'Zhè jù huà tíchàng dàjiā zěnme zuò?', 'What does this encourage?',
        [['养成节能环保习惯', 'yǎngchéng jiénéng huánbǎo xíguàn', 'Build energy-saving green habits'], ['多开空调', 'duō kāi kōngtiáo', 'Run AC more'], ['买新车', 'mǎi xīnchē', 'Buy a new car']],
        0,
        '随手关灯、节约用水 = energy-saving, eco-friendly habits.'
      ),
      respListen(
        7, 9,
        '定期做体检能帮助我们早发现、早预防潜在的健康问题。', 'Dìngqī zuò tǐjiǎn néng bāngzhù wǒmen zǎo fāxiàn, zǎo yùfáng qiánzài de jiànkāng wèntí.', 'Regular medical checkups help detect and prevent potential health issues early.',
        '定期体检有什么作用？', 'Dìngqī tǐjiǎn yǒu shénme zuòyòng?', 'What is the benefit of regular checkups?',
        [['早发现、早预防问题', 'zǎo fāxiàn, zǎo yùfáng wèntí', 'Early detection & prevention'], ['代替吃饭', 'dàitì chīfàn', 'Replaces meals'], ['不用再锻炼', 'búyòng zài duànliàn', 'No need to exercise']],
        0,
        '早发现、早预防潜在的健康问题.'
      ),
      respListen(
        7, 10,
        '压力太大的时候，去户外散散步、深呼吸几次，心情会平静很多。', 'Yālì tài dà de shíhou, qù hùwài sànsanbù, shēnhūxī jǐ cì, xīnqíng huì píngjìng hěn duō.', 'When stressed, walking outdoors and taking deep breaths calms your mood a lot.',
        '压力大时可以怎么调节心情？', 'Yālì dà shí kěyǐ zěnme tiáojié xīnqíng?', 'How can you ease stress?',
        [['户外散步、深呼吸', 'hùwài sànbù, shēnhūxī', 'Walk outdoors & breathe deeply'], ['通宵工作', 'tōngxiāo gōngzuò', 'Work all night'], ['喝十杯咖啡', 'hē shí bēi kāfēi', 'Drink 10 coffees']],
        0,
        '去户外散散步、深呼吸几次.'
      ),
      tfRead(
        7, 11,
        { kind: 'kawaii', key: 'doctor', caption: 'Doctor with stethoscope' },
        '医生建议他每年至少做一次全面体检。', 'Yīshēng jiànyì tā měinián zhìshǎo zuò yí cì quánmiàn tǐjiǎn.',
        true,
        'Doctor advising an annual checkup matches the doctor illustration.'
      ),
      tfRead(
        7, 12,
        { kind: 'kawaii', key: 'sport', caption: 'Outdoor exercise' },
        '养成规律运动的习惯让他整个人更有活力了。', 'Yǎngchéng guīlǜ yùndòng de xíguàn ràng tā zhěnggè rén gèng yǒu huólì le.',
        true,
        '规律运动 (regular exercise) matches the sport visual.'
      ),
      tfRead(
        7, 13,
        { kind: 'kawaii', key: 'subway', caption: 'Subway train' },
        '她正在厨房准备一份低脂早餐。', 'Tā zhèngzài chúfáng zhǔnbèi yí fèn dīzhī zǎocān.',
        false,
        'Making a low-fat breakfast in the kitchen contradicts the subway train visual.'
      ),
      blankRead(
        7, 14,
        '噪音太大，严重___了附近居民的正常休息。', 'Zàoyīn tài dà, yánzhòng ___ le fùjìn jūmín de zhèngcháng xiūxi.',
        [['影响', 'yǐngxiǎng'], ['帮助', 'bāngzhù'], ['保护', 'bǎohù'], ['欢迎', 'huānyíng']],
        0,
        '影响休息 (“affect/disrupt rest”) fits loud noise.'
      ),
      blankRead(
        7, 15,
        '从小___早睡早起的好习惯会让人受益终生。', 'Cóngxiǎo ___ zǎoshuì zǎoqǐ de hǎo xíguàn huì ràng rén shòuyì zhōngshēng.',
        [['养成', 'yǎngchéng'], ['完成', 'wánchéng'], ['变成', 'biànchéng'], ['做成', 'zuòchéng']],
        0,
        '养成习惯 (yǎngchéng xíguàn, “develop a habit”) is the standard collocation.'
      ),
      blankRead(
        7, 16,
        '垃圾请按规定放进不同的分类桶里，不要随便乱___。', 'Lājī qǐng àn guīdìng fàngjìn bùtóng de fēnlèitǒng lǐ, búyào suíbiàn luàn ___.',
        [['扔', 'rēng'], ['穿', 'chuān'], ['听', 'tīng'], ['借', 'jiè']],
        0,
        '乱扔垃圾 (“litter / throw trash carelessly”) uses 扔 (rēng, to throw).'
      ),
      blankRead(
        7, 17,
        '这家咖啡店鼓励顾客自带杯子，每杯可以___五块钱。', 'Zhè jiā kāfēidiàn gǔlì gùkè zìdài bēizi, měi bēi kěyǐ ___ wǔ kuài qián.',
        [['减', 'jiǎn'], ['加', 'jiā'], ['借', 'jiè'], ['花', 'huā']],
        0,
        '减五块钱 (“take 5 yuan off”) incentivizes bringing a reusable cup.'
      ),
      compRead(
        7, 18,
        '为了减少塑料污染，越来越多餐厅开始提供纸吸管和可降解餐盒，许多外卖平台也让顾客自由选择“无需餐具”。',
        'Wèile jiǎnshǎo sùliào wūrǎn, yuèláiyuè duō cāntīng kāishǐ tígōng zhǐ xīguǎn hé kějiàngjiě cānhé, xǔduō wàimài píngtái yě ràng gùkè zìyóu xuǎnzé “wúxū cānjù”.',
        '餐厅和外卖平台采取这些措施是为了什么？', 'Cāntīng hé wàimài píngtái cǎiqǔ zhèxiē cuòshī shì wèile shénme?', 'Why are restaurants and delivery apps taking these steps?',
        [['减少塑料污染', 'jiǎnshǎo sùliào wūrǎn', 'Reduce plastic pollution'], ['提高外卖速度', 'tígāo wàimài sùdù', 'Speed up delivery'], ['让饭菜更辣', 'ràng fàncài gèng là', 'Make food spicier']],
        0,
        '为了减少塑料污染 = to cut down plastic pollution.'
      ),
      compRead(
        7, 19,
        '很多人喜欢早上空腹喝冰咖啡，其实先喝一杯温白开水、吃点全麦面包和鸡蛋，对胃更友好。',
        'Hěn duō rén xǐhuan zǎoshang kōngfù hē bīng kāfēi, qíshí xiān hē yì bēi wēn báikāishuǐ, chī diǎn quánmài miànbāo hé jīdàn, duì wèi gèng yǒuhǎo.',
        '早上怎么做对胃更友好？', 'Zǎoshang zěnme zuò duì wèi gèng yǒuhǎo?', 'What morning routine is kinder to the stomach?',
        [['先喝温水再吃早餐', 'xiān hē wēnshuǐ zài chī zǎocān', 'Warm water first, then breakfast'], ['空腹喝冰咖啡', 'kōngfù hē bīng kāfēi', 'Iced coffee on empty stomach'], ['不吃早饭', 'bù chī zǎofàn', 'Skip breakfast']],
        0,
        '先喝一杯温白开水、吃点全麦面包和鸡蛋，对胃更友好.'
      ),
      compRead(
        7, 20,
        'A：小区里的旧公园改造完以后变化真大！\nB：是啊，新铺了塑胶跑道，还种了好多樱花树，每天傍晚特别热闹。',
        'A: Xiǎoqū lǐ de jiù gōngyuán gǎizàowán yǐhòu biànhuà zhēn dà!\nB: Shì a, xīn pūle sùjiāo pǎodào, hái zhòngle hǎoduō yīnghuāshù, měitiān bàngwǎn tèbié rènao.',
        '改造后的公园新增加了什么？', 'Gǎizào hòu de gōngyuán xīn zēngjiāle shénme?', 'What was newly added to the renovated park?',
        [['跑道和樱花树', 'pǎodào hé yīnghuāshù', 'A running track & cherry trees'], ['大型停车场', 'dàxíng tíngchēchǎng', 'A big parking lot'], ['室内滑雪场', 'shìnèi huáxuěchǎng', 'An indoor ski slope']],
        0,
        '新铺了塑胶跑道，还种了好多樱花树.'
      ),
    ],
  },

  // =========================================================================
  // HSK 3 · SET 8: Relationships, Feelings & Advice (人际与建议)
  // =========================================================================
  {
    id: 'hsk3-set-8',
    setNumber: 8,
    hskLevel: 3,
    titleZh: '第八套：人际与建议',
    titleEn: 'Set 8: Relationships, Feelings & Advice',
    focusTag: 'Empathy · 误会 / 道歉 / 关心 / 耐心',
    estimatedMinutes: 20,
    questions: [
      tfListen(
        8, 1,
        { kind: 'kawaii', key: 'emotion', caption: 'Warm hearts emotion' },
        '听到妈妈关心的声音，远在他乡的他心里一阵温暖。', 'Tīngdào māma guānxīn de shēngyīn, yuǎn zài tāxiāng de tā xīnlǐ yízhèn wēnnuǎn.', 'Hearing his mom’s caring voice warmed his heart far from home.',
        true,
        '关心、温暖 (caring and warmth) matches the heart-filled emotion illustration.'
      ),
      tfListen(
        8, 2,
        { kind: 'scene', key: 'cafe-3', caption: 'Two friends laughing together' },
        '把误会说清楚以后，两个好朋友又和好如初了。', 'Bǎ wùhuì shuō qīngchu yǐhòu, liǎng ge hǎo péngyou yòu héhǎo rúchū le.', 'After clearing up the misunderstanding, the two friends made up again.',
        true,
        'Two smiling reconciled friends matches the scene.'
      ),
      tfListen(
        8, 3,
        { kind: 'kawaii', key: 'plane', caption: 'Airplane in sky' },
        '爷爷很有耐心地教孙女包饺子。', 'Yéye hěn yǒu nàixīn de jiāo sūnnǚ bāo jiǎozi.', 'Grandpa patiently taught his granddaughter how to wrap dumplings.',
        false,
        'Teaching a granddaughter to wrap dumplings contradicts the airplane visual.'
      ),
      dlgListen(
        8, 4,
        { zh: '昨天我说话太冲了，真对不起，希望你别往心里去。', pinyin: 'Zuótiān wǒ shuōhuà tài chòng le, zhēn duìbuqǐ, xīwàng nǐ bié wǎng xīnlǐ qù.', en: 'I spoke too harshly yesterday—I’m really sorry, hope you don’t take it to heart.' },
        { zh: '没事没事，我当时也有点儿急，咱们以后多沟通就好。', pinyin: 'Méishì méishì, wǒ dāngshí yě yǒudiǎnr jí, zánmen yǐhòu duō gōutōng jiù hǎo.', en: 'No worries—I was impatient too; let’s just communicate more going forward.' },
        '他们之间的问题解决了吗？', 'Tāmen zhījiān de wèntí jiějué le ma?', 'Has the tension between them been resolved?',
        [['互相谅解，和好了', 'hùxiāng liàngjiě, héhǎo le', 'Forgave each other & made up'], ['彻底绝交了', 'chèdǐ juéjiāo le', 'Ended the friendship'], ['决定不再说话', 'juédìng búzài shuōhuà', 'Decided not to talk']],
        0,
        'One apologized and the other said 没事没事、以后多沟通.'
      ),
      dlgListen(
        8, 5,
        { zh: '我妹妹快要参加高考了，最近压力特别大，我该怎么安慰她？', pinyin: 'Wǒ mèimei kuàiyào cānjiā gāokǎo le, zuìjìn yālì tèbié dà, wǒ gāi zěnme ānwèi tā?', en: 'My sister’s college entrance exam is coming up and she’s stressed—how should I comfort her?' },
        { zh: '别老问她考得怎么样，多陪她散散步、聊点轻松的事更有帮助。', pinyin: 'Bié lǎo wèn tā kǎo de zěnmeyàng, duō péi tā sànsanbù, liáo diǎn qīngsōng de shì gèng yǒu bāngzhù.', en: 'Don’t keep asking about scores—walking with her and chatting about light topics helps more.' },
        '对方建议怎么安慰妹妹？', 'Duìfāng jiànyì zěnme ānwèi mèimei?', 'What comforting approach is suggested?',
        [['陪她散步聊轻松的事', 'péi tā sànbù liáo qīngsōng de shì', 'Walk together & talk about relaxing things'], ['每天考她一套卷子', 'měitiān kǎo tā yí tào juànzi', 'Quiz her daily'], ['反复问成绩', 'fǎnfù wèn chéngjì', 'Keep asking about grades']],
        0,
        '多陪她散散步、聊点轻松的事更有帮助.'
      ),
      dlgListen(
        8, 6,
        { zh: '你放心去出差吧，这几天我帮你照顾家里的小猫。', pinyin: 'Nǐ fàngxīn qù chūchāi ba, zhè jǐ tiān wǒ bāng nǐ zhàogù jiālǐ de xiǎomāo.', en: 'Go on your business trip with peace of mind—I’ll look after your kitten these few days.' },
        { zh: '太感谢你了！猫粮和玩具我都放在客厅柜子上了。', pinyin: 'Tài gǎnxiè nǐ le! Māoliáng hé wánjù wǒ dōu fàng zài kètīng guìzi shàng le.', en: 'Thank you so much! I left the cat food and toys on the living room cabinet.' },
        '对方答应帮他做什么？', 'Duìfāng dāying bāng tā zuò shénme?', 'What did the friend offer to help with?',
        [['出差期间照顾小猫', 'chūchāi qījiān zhàogù xiǎomāo', 'Take care of the kitten during the trip'], ['开车送他去机场', 'kāichē sòng tā qù jīchǎng', 'Drive him to the airport'], ['帮他写报告', 'bāng tā xiě bàogào', 'Write his report']],
        0,
        '这几天我帮你照顾家里的小猫.'
      ),
      dlgListen(
        8, 7,
        { zh: '新搬来的邻居怎么样？好相处吗？', pinyin: 'Xīn bānlái de línjū zěnmeyàng? Hǎo xiāngchǔ ma?', en: 'How are the new neighbors? Easy to get along with?' },
        { zh: '特别热情，昨天还给我们送了一盘刚烤好的饼干！', pinyin: 'Tèbié rèqíng, zuótiān hái gěi wǒmen sòngle yì pán gāng kǎohǎo de bǐnggān!', en: 'Super warm—yesterday they even brought over freshly baked cookies!' },
        '新邻居昨天送了什么？', 'Xīn línjū zuótiān sòngle shénme?', 'What did the new neighbors bring over?',
        [['刚烤好的饼干', 'gāng kǎohǎo de bǐnggān', 'Freshly baked cookies'], ['两盆花', 'liǎng pén huā', 'Two potted plants'], ['一袋大米', 'yí dài dàmǐ', 'A bag of rice']],
        0,
        '一盘刚烤好的饼干 = a plate of freshly baked cookies.'
      ),
      respListen(
        8, 8,
        '遇到误会的时候，先冷静听对方解释，不要急着下结论。', 'Yùdào wùhuì de shíhou, xiān lěngjìng tīng duìfāng jiěshì, búyào jízhe xià jiélùn.', 'When a misunderstanding happens, listen calmly to their explanation before jumping to conclusions.',
        '这句话给我们的建议是：', 'Zhè jù huà gěi wǒmen de jiànyì shì:', 'What advice does this sentence give?',
        [['先冷静倾听再判断', 'xiān lěngjìng qīngtīng zài pànduàn', 'Listen calmly before judging'], ['马上发脾气', 'mǎshàng fāpíqi', 'Lose your temper quickly'], ['永远不听解释', 'yǒngyuǎn bù tīng jiěshì', 'Never hear explanations']],
        0,
        '先冷静听对方解释，不要急着下结论.'
      ),
      respListen(
        8, 9,
        '真正的朋友不会只在你开心时出现，更会在你难过时陪在你身边。', 'Zhēnzhèng de péngyou bú huì zhǐ zài nǐ kāixīn shí chūxiàn, gèng huì zài nǐ nánguò shí péi zài nǐ shēnbiān.', 'True friends don’t only show up in happy times—they stay by your side when you’re down.',
        '真正的朋友在什么时候更显珍贵？', 'Zhēnzhèng de péngyou zài shénme shíhou gèng xiǎn zhēnguì?', 'When are true friends especially precious?',
        [['在你难过的时候陪伴你', 'zài nǐ nánguò de shíhou péibàn nǐ', 'Staying by you when you’re sad'], ['只在聚餐时出现', 'zhǐ zài jùcān shí chūxiàn', 'Only at parties'], ['从不联系你', 'cóngbù liánxì nǐ', 'Never contacting you']],
        0,
        '更会在你难过时陪在你身边.'
      ),
      respListen(
        8, 10,
        '虽然平时工作很忙，但周末给父母打个视频电话也花不了十分钟。', 'Suīrán píngshí gōngzuò hěn máng, dàn zhōumò gěi fùmǔ dǎ ge shìpín diànhuà yě huābùliǎo shí fēnzhōng.', 'Even with a busy job, video-calling your parents on the weekend takes less than 10 minutes.',
        '说话人想提醒大家什么？', 'Shuōhuàrén xiǎng tíxǐng dàjiā shénme?', 'What is the speaker reminding everyone?',
        [['再忙也要多联系父母', 'zài máng yě yào duō liánxì fùmǔ', 'Stay in touch with parents even when busy'], ['周末不要打电话', 'zhōumò búyào dǎ diànhuà', 'Don’t call on weekends'], ['视频电话太贵', 'shìpín diànhuà tài guì', 'Video calls cost too much']],
        0,
        'Encouraging staying connected with parents despite busy work.'
      ),
      tfRead(
        8, 11,
        { kind: 'kawaii', key: 'dad', caption: 'Warm smiling dad' },
        '爸爸虽然平时话不多，但总是默默支持我的每一个决定。', 'Bàba suīrán píngshí huà bù duō, dàn zǒngshì mòmò zhīchí wǒ de měi yí ge juédìng.',
        true,
        'A quiet, supportive father matches the warm dad illustration.'
      ),
      tfRead(
        8, 12,
        { kind: 'kawaii', key: 'speech', caption: 'Speech bubbles' },
        '坦诚地表达自己的想法，往往能减少很多不必要的误会。', 'Tǎnchéng de biǎodá zìjǐ de xiǎngfǎ, wǎngwǎng néng jiǎnshǎo hěn duō bú bìyào de wùhuì.',
        true,
        'Expressing thoughts openly matches the speech bubbles illustration.'
      ),
      tfRead(
        8, 13,
        { kind: 'kawaii', key: 'clothes', caption: 'Folded clothing' },
        '他把手机忘在出租车上，多亏好心司机帮忙送了回来。', 'Tā bǎ shǒujī wàng zài chūzūchē shàng, duōkuī hǎoxīn sījī bāngmáng sòngle huílái.',
        false,
        'A kind taxi driver returning a lost phone contradicts the clothes illustration.'
      ),
      blankRead(
        8, 14,
        '这件事完全是个___，我并没有责怪你的意思。', 'Zhè jiàn shì wánquán shì ge ___, wǒ bìng méiyǒu zéguài nǐ de yìsi.',
        [['误会', 'wùhuì'], ['机会', 'jīhuì'], ['晚会', 'wǎnhuì'], ['约会', 'yuēhuì']],
        0,
        '误会 (wùhuì, misunderstanding) fits clarifying that no blame was intended.'
      ),
      blankRead(
        8, 15,
        '王老师对学生特别有___，同样的问题问三遍也不会不耐烦。', 'Wáng lǎoshī duì xuésheng tèbié yǒu ___, tóngyàng de wèntí wèn sān biàn yě bú huì bú nàifán.',
        [['耐心', 'nàixīn'], ['担心', 'dānxīn'], ['放心', 'fàngxīn'], ['粗心', 'cūxīn']],
        0,
        '有耐心 (patient) contrasts with 不会不耐烦 (never impatient).'
      ),
      blankRead(
        8, 16,
        '既然错了就应该大方地向别人___，这没什么丢人的。', 'Jìrán cuò le jiù yīnggāi dàfāng de xiàng biérén ___, zhè méi shénme diūrén de.',
        [['道歉', 'dàoqiàn'], ['介绍', 'jièshào'], ['表扬', 'biǎoyáng'], ['邀请', 'yāoqǐng']],
        0,
        '向别人道歉 (“apologize to others”) matches admitting a mistake.'
      ),
      blankRead(
        8, 17,
        '你一个人去外地工作，妈妈虽然嘴上不说，心里其实很___你。', 'Nǐ yí ge rén qù wàidì gōngzuò, māma suīrán zuǐshàng bù shuō, xīnlǐ qíshí hěn ___ nǐ.',
        [['关心', 'guānxīn'], ['习惯', 'xíguàn'], ['满意', 'mǎnyì'], ['同意', 'tóngyì']],
        0,
        '关心你 (cares deeply / worries lovingly about you).'
      ),
      compRead(
        8, 18,
        '小周是个热心肠。不管是新同事找房子，还是邻居老人搬重物，只要大家需要帮忙，他总是第一时间伸出援手。',
        'Xiǎo Zhōu shì ge rèxīncháng. Bùguǎn shì xīn tóngshì zhǎo fángzi, háishi línjū lǎorén bān zhòngwù, zhǐyào dàjiā xūyào bāngmáng, tā zǒngshì dì-yī shíjiān shēnchū yuánshǒu.',
        '小周是一个怎样的人？', 'Xiǎo Zhōu shì yí ge zěnyàng de rén?', 'What kind of person is Xiao Zhou?',
        [['乐于助人、热心肠', 'lèyú zhùrén, rèxīncháng', 'Warm-hearted & helpful'], ['只顾着自己', 'zhǐ gùzhe zìjǐ', 'Self-centered'], ['不爱和人说话', 'bú ài hé rén shuōhuà', 'Refuses to talk to anyone']],
        0,
        '热心肠、总是第一时间伸出援手 = always eager to help.'
      ),
      compRead(
        8, 19,
        '学会倾听比急着给建议更重要。很多时候，朋友跟你倾诉并不是要你替他解决问题，而是希望被理解。',
        'Xuéhuì qīngtīng bǐ jízhe gěi jiànyì gèng zhòngyào. Hěn duō shíhou, péngyou gēn nǐ qīngsù bìng búshì yào nǐ tì tā jiějué wèntí, érshì xīwàng bèi lǐjiě.',
        '朋友向你倾诉时，常常最希望得到什么？', 'Péngyou xiàng nǐ qīngsù shí, chángcháng zuì xīwàng dédào shénme?', 'When a friend opens up to you, what do they often want most?',
        [['被倾听和理解', 'bèi qīngtīng hé lǐjiě', 'To be heard and understood'], ['立刻被批评', 'lìkè bèi pīpíng', 'Immediate criticism'], ['借很多钱', 'jiè hěn duō qián', 'To borrow money']],
        0,
        '而是希望被理解 = hoping to be understood.'
      ),
      compRead(
        8, 20,
        'A：你跟室友的作息时间不一样，平时怎么相处的？\nB：我们提前约好晚上十一点后戴耳机、开小台灯，互相尊重就很和谐。',
        'A: Nǐ gēn shìyǒu de zuòxī shíjiān bù yíyàng, píngshí zěnme xiāngchǔ de?\nB: Wǒmen tíqián yuēhǎo wǎnshang shíyī diǎn hòu dài ěrjī, kāi xiǎo táidēng, hùxiāng zūnzhòng jiù hěn héxié.',
        '他们晚上十一点以后有什么约定？', 'Tāmen wǎnshang shíyī diǎn yǐhòu yǒu shénme yuēdìng?', 'What rule did the roommates agree on after 11 PM?',
        [['戴耳机、开小台灯', 'dài ěrjī, kāi xiǎo táidēng', 'Wear headphones & use small desk lamp'], ['不能回宿舍', 'bù néng huí sùshè', 'Cannot return to dorm'], ['大声放音乐', 'dàshēng fàng yīnyuè', 'Play loud music']],
        0,
        '晚上十一点后戴耳机、开小台灯.'
      ),
    ],
  },

  // =========================================================================
  // HSK 3 · SET 9: Shopping, Services & Online Life (网购与服务)
  // =========================================================================
  {
    id: 'hsk3-set-9',
    setNumber: 9,
    hskLevel: 3,
    titleZh: '第九套：网购与服务',
    titleEn: 'Set 9: Online Shopping & Services',
    focusTag: 'Services · 退货 / 评价 / 方便 / 优惠',
    estimatedMinutes: 20,
    questions: [
      tfListen(
        9, 1,
        { kind: 'kawaii', key: 'phone', caption: 'Smartphone shopping' },
        '她在手机上买完东西后，顺手查看了一下物流信息。', 'Tā zài shǒujī shàng mǎiwán dōngxi hòu, shùnshǒu chákànle yíxià wùliú xìnxī.', 'After shopping on her phone, she checked the delivery tracking info.',
        true,
        'Checking order shipping on a phone matches the smartphone visual.'
      ),
      tfListen(
        9, 2,
        { kind: 'kawaii', key: 'money', caption: 'Wallet and cards' },
        '使用这张优惠券满两百元可以立减三十元。', 'Shǐyòng zhè zhāng yōuhuìquàn mǎn liǎngbǎi yuán kěyǐ lìjiǎn sānshí yuán.', 'With this coupon, spending 200 yuan gives an instant 30-yuan discount.',
        true,
        'Coupon savings & price discounts match the money illustration.'
      ),
      tfListen(
        9, 3,
        { kind: 'kawaii', key: 'sun', caption: 'Sunny day sky' },
        '因为尺码不合适，他申请了七天无理由退货。', 'Yīnwèi chǐmǎ bù héshì, tā shēnqǐngle qī tiān wú lǐyóu tuìhuò.', 'Because the size didn’t fit, he applied for a 7-day no-reason return.',
        false,
        'Returning ill-fitting online purchases contradicts the sunny sky illustration.'
      ),
      dlgListen(
        9, 4,
        { zh: '你好，我昨天在这家店买的水壶有点儿漏水，能换一个吗？', pinyin: 'Nǐ hǎo, wǒ zuótiān zài zhè jiā diàn mǎi de shuǐhú yǒudiǎnr lòushuǐ, néng huàn yí ge ma?', en: 'Hi, the kettle I bought here yesterday leaks a bit—can I exchange it?' },
        { zh: '实在抱歉！您带小票了吗？我们马上给您换个全新的。', pinyin: 'Shízài bàoqiàn! Nín dài xiǎopiào le ma? Wǒmen mǎshàng gěi nín huàn ge quánxīn de.', en: 'So sorry! Did you bring your receipt? We’ll exchange it for a brand-new one right away.' },
        '顾客为什么要换水壶？', 'Gùkè wèishénme yào huàn shuǐhú?', 'Why does the customer want to exchange the kettle?',
        [['水壶有点儿漏水', 'shuǐhú yǒudiǎnr lòushuǐ', 'The kettle leaks a bit'], ['颜色不喜欢', 'yánsè bù xǐhuan', 'Dislikes the color'], ['买太便宜了', 'mǎi tài piányi le', 'Too cheap']],
        0,
        '买的水壶有点儿漏水 = the kettle has a slight leak.'
      ),
      dlgListen(
        9, 5,
        { zh: '在网上选餐厅时，你最看重什么？', pinyin: 'Zài wǎngshàng xuǎn cāntīng shí, nǐ zuì kànzhòng shénme?', en: 'When picking a restaurant online, what matters most to you?' },
        { zh: '我会先看真实顾客的评价和实拍照片，卫生和口味最重要。', pinyin: 'Wǒ huì xiān kàn zhēnshí gùkè de píngjià hé shípāi zhàopiàn, wèishēng hé kǒuwèi zuì zhòngyào.', en: 'I check real customer reviews and photos first—hygiene and flavor matter most.' },
        '她选餐厅最看重什么？', 'Tā xuǎn cāntīng zuì kànzhòng shénme?', 'What does she value most when choosing a restaurant?',
        [['卫生和口味', 'wèishēng hé kǒuwèi', 'Hygiene and flavor'], ['装修奢华', 'zhuāngxiū shēhuá', 'Luxury decor'], ['广告最多', 'guǎnggào zuì duō', 'Most ads']],
        0,
        '卫生和口味最重要.'
      ),
      dlgListen(
        9, 6,
        { zh: '请问，寄往广州的快递大概要几天能到？', pinyin: 'Qǐngwèn, jìwǎng Guǎngzhōu de kuàidì dàgài yào jǐ tiān néng dào?', en: 'Excuse me, how many days for an express parcel to Guangzhou?' },
        { zh: '普通快递两到三天，加急空运明天下午就能送到。', pinyin: 'Pǔtōng kuàidì liǎng dào sān tiān, jiājí kōngyùn míngtiān xiàwǔ jiù néng sòngdào.', en: 'Standard takes 2–3 days; express air arrives by tomorrow afternoon.' },
        '加急空运什么时候能送到广州？', 'Jiājí kōngyùn shénme shíhou néng sòngdào Guǎngzhōu?', 'When will express air arrive in Guangzhou?',
        [['明天下午', 'míngtiān xiàwǔ', 'Tomorrow afternoon'], ['三天以后', 'sān tiān yǐhòu', 'In 3 days'], ['下个星期', 'xià ge xīngqī', 'Next week']],
        0,
        '加急空运明天下午就能送到.'
      ),
      dlgListen(
        9, 7,
        { zh: '您好，需要帮您开发票吗？', pinyin: 'Nín hǎo, xūyào bāng nín kāi fāpiào ma?', en: 'Hello, would you like an official invoice/receipt?' },
        { zh: '需要，请开电子发票，直接发到我手机上就可以。', pinyin: 'Xūyào, qǐng kāi diànzǐ fāpiào, zhíjiē fādào wǒ shǒujī shàng jiù kěyǐ.', en: 'Yes, an e-invoice sent directly to my phone please.' },
        '顾客想要哪种发票？', 'Gùkè xiǎng yào nǎ zhǒng fāpiào?', 'Which kind of invoice does the customer want?',
        [['电子发票', 'diànzǐ fāpiào', 'Electronic invoice'], ['纸质发票', 'zhǐzhì fāpiào', 'Paper invoice'], ['不需要发票', 'bù xūyào fāpiào', 'No invoice']],
        0,
        '请开电子发票 = e-invoice.'
      ),
      respListen(
        9, 8,
        '买东西不能只图便宜，质量好、售后有保障更让人省心。', 'Mǎi dōngxi bù néng zhǐ tú piányi, zhìliàng hǎo, shòuhòu yǒu bǎozhàng gèng ràng rén shěngxīn.', 'Don’t shop only for low price—good quality and reliable after-sales service give peace of mind.',
        '这句话认为购物时什么更重要？', 'Zhè jù huà rènwéi gòuwù shí shénme gèng zhòngyào?', 'What does this sentence say matters more when shopping?',
        [['质量和售后服务', 'zhìliàng hé shòuhòu fúwù', 'Quality & after-sales service'], ['越便宜越好', 'yuè piányi yuè hǎo', 'Cheapest possible'], ['包装越贵越好', 'bāozhuāng yuè guì yuè hǎo', 'Fanciest packaging']],
        0,
        '质量好、售后有保障更让人省心.'
      ),
      respListen(
        9, 9,
        '您好，您订的鲜花已经放在小区门口的快递柜里了，取件码已发短信。', 'Nín hǎo, nín dìng de xiānhuā yǐjīng fàng zài xiǎoqū ménkǒu de kuàidìguì lǐ le, qǔjiànmǎ yǐ fā duǎnxìn.', 'Hello, your flowers are in the parcel locker by the gate; the pickup code was texted.',
        '收件人应该去哪儿拿鲜花？', 'Shōujiànrén yīnggāi qù nǎr ná xiānhuā?', 'Where should the recipient pick up the flowers?',
        [['小区门口快递柜', 'xiǎoqū ménkǒu kuàidìguì', 'Parcel locker at the complex gate'], ['花店柜台', 'huādiàn guìtái', 'Flower shop counter'], ['邮局大厅', 'yóujú dàtīng', 'Post office hall']],
        0,
        '放在小区门口的快递柜里了.'
      ),
      respListen(
        9, 10,
        '双十一打折虽然热闹，但我只买清单上真正需要的东西。', 'Shuāngshíyī dǎzhé suīrán rènao, dàn wǒ zhǐ mǎi qīngdān shàng zhēnzhèng xūyào de dōngxi.', 'Singles’ Day sales are lively, yet I only buy items truly needed on my list.',
        '说话人的消费态度怎么样？', 'Shuōhuàrén de xiāofèi tàidù zěnmeyàng?', 'How is the speaker’s shopping habit?',
        [['非常理性、按需购买', 'fēicháng lǐxìng, ànxū gòumǎi', 'Rational—buys only what’s needed'], ['盲目抢购', 'mángmù qiǎnggòu', 'Impulse buying'], ['从不网购', 'cóngbù wǎnggòu', 'Never shops online']],
        0,
        '只买清单上真正需要的东西 = smart, needs-based shopping.'
      ),
      tfRead(
        9, 11,
        { kind: 'kawaii', key: 'clothes', caption: 'Apparel item' },
        '收到网购的风衣试穿了一下，尺寸正好合身。', 'Shōudào wǎnggòu de fēngyī shìchuānle yíxià, chǐcùn zhènghǎo héshēn.',
        true,
        'Trying on an online-ordered coat matches the clothing illustration.'
      ),
      tfRead(
        9, 12,
        { kind: 'kawaii', key: 'laptop', caption: 'Laptop screen' },
        '他在购物网站上仔细对比了三款笔记本电脑的参数。', 'Tā zài gòuwù wǎngzhàn shàng zǐxì duìbǐle sān kuǎn bǐjìběn diànnǎo de cānshù.',
        true,
        'Comparing laptop specs online matches the laptop visual.'
      ),
      tfRead(
        9, 13,
        { kind: 'scene', key: 'cat-2', caption: 'Kitten under table' },
        '银行柜员耐心地帮老人办理了新银行卡。', 'Yínháng guìyuán nàixīn de bāng lǎorén bànlǐle xīn yínhángkǎ.',
        false,
        'Opening a bank card contradicts the kitten under the table.'
      ),
      blankRead(
        9, 14,
        '这双鞋穿着磨脚，我决定联系客服申请___。', 'Zhè shuāng xié chuānzhe mójiǎo, wǒ juédìng liánxì kèfú shēnqǐng ___.',
        [['退货', 'tuìhuò'], ['发货', 'fāhuò'], ['进货', 'jìnhuò'], ['带货', 'dàihuò']],
        0,
        '申请退货 (“apply for a return”) fits shoes that blister/rub.'
      ),
      blankRead(
        9, 15,
        '买之前多看看其他买家的真实___，可以少踩坑。', 'Mǎi zhīqián duō kànkan qítā mǎijiā de zhēnshí ___, kěyǐ shǎo cǎikēng.',
        [['评价', 'píngjià'], ['价格', 'jiàgé'], ['计划', 'jìhuà'], ['关系', 'guānxi']],
        0,
        '真实评价 (“authentic reviews”) helps shoppers avoid bad purchases.'
      ),
      blankRead(
        9, 16,
        '这家书店的包装非常用心，书角一点儿也没有被___坏。', 'Zhè jiā shūdiàn de bāozhuāng fēicháng yòngxīn, shūjiǎo yìdiǎnr yě méiyǒu bèi ___ huài.',
        [['压', 'yā'], ['喝', 'hē'], ['听', 'tīng'], ['穿', 'chuān']],
        0,
        '被压坏 (“get crushed/bent in transit”) uses 压 (yā, press/crush).'
      ),
      blankRead(
        9, 17,
        '刷卡、现金或者手机扫码，这几种方式都___支付。', 'Shuākǎ, xiànjīn huòzhě shǒujī sǎomǎ, zhè jǐ zhǒng fāngshì dōu ___ zhīfù.',
        [['支持', 'zhīchí'], ['拒绝', 'jùjué'], ['忘记', 'wàngjì'], ['担心', 'dānxīn']],
        0,
        '支持支付 (“supports payment via …”) is standard service phrasing.'
      ),
      compRead(
        9, 18,
        '这家社区理发店采用线上预约制，顾客提前在小程序选好时间和理发师，到店基本不用等，非常省时间。',
        'Zhè jiā shèqū lǐfàdiàn cǎiyòng xiànshàng yùyuēzhì, gùkè tíqián zài xiǎochéngxù xuǎnhǎo shíjiān hé lǐfàshī, dàodiàn jīběn búyòng děng, fēicháng shěng shíjiān.',
        '线上预约给顾客带来了什么好处？', 'Xiànshàng yùyuē gěi gùkè dàiláile shénme hǎochu?', 'What benefit does online booking give customers?',
        [['到店几乎不用等', 'dàodiàn jīhū búyòng děng', 'Almost no waiting on arrival'], ['理发免费', 'lǐfà miǎnfèi', 'Free haircuts'], ['送吹风机', 'sòng chuīfēngjī', 'Free hairdryer']],
        0,
        '到店基本不用等，非常省时间.'
      ),
      compRead(
        9, 19,
        '生鲜超市推出“三十分钟送达”服务，下班前在手机上下单买菜，刚推开家门，新鲜蔬菜和水果就差不多送到了。',
        'Shēngxiān chāoshì tuīchū “sānshí fēnzhōng sòngdá” fúwù, xiàbān qián zài shǒujī shàng xiàdān mǎicài, gāng tuīkāi jiāmén, xīnxiān shūcài hé shuǐguǒ jiù chàbuduō sòngdào le.',
        '这种服务最适合哪类人？', 'Zhè zhǒng fúwù zuì shìhé nǎ lèi rén?', 'Who is this 30-minute grocery delivery best for?',
        [['忙碌的上班族', 'mánglù de shàngbānzú', 'Busy office commuters'], ['住在外太空的人', 'zhù zài wàitàikōng de rén', 'People in outer space'], ['从不做饭的人', 'cóngbù zuòfàn de rén', 'People who never cook']],
        0,
        '下班前下单，到家菜刚好送到 — ideal for busy commuters.'
      ),
      compRead(
        9, 20,
        'A：请问我的会员积分快过期了吗？\nB：查到了，您还有两千分，月底前可以在门店兑换咖啡或保温杯。',
        'A: Qǐngwèn wǒ de huìyuán jīfēn kuài guòqī le ma?\nB: Chádào le, nín hái yǒu liǎngqiān fēn, yuèdǐ qián kěyǐ zài méndiàn duìhuàn kāfēi huò bǎowēnbēi.',
        'A的会员积分可以用来做什么？', 'A de huìyuán jīfēn kěyǐ yònglái zuò shénme?', 'What can A redeem their loyalty points for?',
        [['兑换咖啡或保温杯', 'duìhuàn kāfēi huò bǎowēnbēi', 'Redeem coffee or an insulated mug'], ['换飞机票', 'huàn fēijīpiào', 'Plane tickets'], ['换汽车', 'huàn qìchē', 'A car']],
        0,
        '月底前可以在门店兑换咖啡或保温杯.'
      ),
    ],
  },

  // =========================================================================
  // HSK 3 · SET 10: Full Comprehensive HSK 3 Mock Exam (HSK 3 综合模拟)
  // =========================================================================
  {
    id: 'hsk3-set-10',
    setNumber: 10,
    hskLevel: 3,
    titleZh: '第十套：HSK 3 综合模拟',
    titleEn: 'Set 10: Full Comprehensive Mock Exam',
    focusTag: 'All HSK 3 Topics · Full Mastery Check',
    estimatedMinutes: 20,
    questions: [
      tfListen(
        10, 1,
        { kind: 'scene', key: 'rain-3', caption: 'Two friends sharing an umbrella' },
        '虽然突然下起了阵雨，但撑着同一把伞聊天反倒挺开心。', 'Suīrán tūrán xiàqǐle zhènyǔ, dàn chēngzhe tóng yì bǎ sǎn liáotiān fǎndào tǐng kāixīn.', 'Though a sudden shower started, chatting under the same umbrella was actually fun.',
        true,
        'Two smiling friends sharing an umbrella matches the scene.'
      ),
      tfListen(
        10, 2,
        { kind: 'kawaii', key: 'direction', caption: 'Directional signpost' },
        '人生就像旅行，选对方向比盲目赶路更重要。', 'Rénshēng jiù xiàng lǚxíng, xuǎnduì fāngxiàng bǐ mángmù gǎnlù gèng zhòngyào.', 'Life is like a journey—choosing the right direction matters more than rushing blindly.',
        true,
        '选对方向 (choosing the right direction) matches the signpost visual.'
      ),
      tfListen(
        10, 3,
        { kind: 'kawaii', key: 'food', caption: 'Rice bowl' },
        '这部科幻小说已经被翻译成了十几种语言。', 'Zhè bù kēhuàn xiǎoshuō yǐjīng bèi fānyì chéngle shíjǐ zhǒng yǔyán.', 'This sci-fi novel has been translated into over a dozen languages.',
        false,
        'A translated sci-fi novel contradicts the food bowl illustration.'
      ),
      dlgListen(
        10, 4,
        { zh: '你不是一直想学摄影吗？怎么还没去报名？', pinyin: 'Nǐ búshì yìzhí xiǎng xué shèyǐng ma? Zěnme hái méi qù bàomíng?', en: 'Haven’t you always wanted to learn photography? Why haven’t you signed up yet?' },
        { zh: '之前担心没时间，后来一想，越等越拖，干脆报了周日班！', pinyin: 'Zhīqián dānxīn méi shíjiān, hòulái yì xiǎng, yuè děng yuè tuō, gāncuì bàole Zhōurìbān!', en: 'I worried about time before, then realized waiting only delays it—so I signed up for Sunday class!' },
        '他最后报名摄影班了吗？', 'Tā zuìhòu bàomíng shèyǐngbān le ma?', 'Did he end up signing up for the photography class?',
        [['报了周日班', 'bàole Zhōurìbān', 'Yes, enrolled in the Sunday class'], ['决定放弃了', 'juédìng fàngqì le', 'Decided to give up'], ['改学游泳了', 'gǎixué yóuyǒng le', 'Switched to swimming']],
        0,
        '干脆报了周日班 = went ahead and enrolled in the Sunday class.'
      ),
      dlgListen(
        10, 5,
        { zh: '真没想到，平时那么安静的小林在舞台上唱歌这么有感染力！', pinyin: 'Zhēn méi xiǎngdào, píngshí nàme ānjìng de Xiǎo Lín zài wǔtái shàng chànggē zhème yǒu gǎnrǎnlì!', en: 'Who would’ve guessed quiet Xiao Lin sings with such charisma onstage!' },
        { zh: '是啊，他大学时就是合唱团的主唱，藏得可真深！', pinyin: 'Shì a, tā dàxué shí jiùshì héchàngtuán de zhǔchàng, cáng de kě zhēn shēn!', en: 'Right! He was lead vocalist in his college choir—kept it well hidden!' },
        '小林在大学时参加过什么社团？', 'Xiǎo Lín zài dàxué shí cānjiāguo shénme shètuán?', 'What club was Xiao Lin in during college?',
        [['合唱团', 'héchàngtuán', 'Choir'], ['篮球队', 'lánqiúduì', 'Basketball team'], ['象棋社', 'xiàngqíshè', 'Chess club']],
        0,
        '大学时就是合唱团的主唱.'
      ),
      dlgListen(
        10, 6,
        { zh: '咱们把客厅的沙发和书架换个位置怎么样？', pinyin: 'Zánmen bǎ kètīng de shāfā hé shūjià huàn ge wèizhi zěnmeyàng?', en: 'How about swapping the sofa and bookshelf in the living room?' },
        { zh: '好主意！书架靠窗光线更好，看书拿书都顺手。', pinyin: 'Hǎo zhǔyi! Shūjià kàochuāng guāngxiàn gèng hǎo, kànshū náshū dōu shùnshǒu.', en: 'Great idea! By the window the bookshelf gets better light and makes reading super handy.' },
        '他们打算把书架搬到哪儿？', 'Tāmen dǎsuàn bǎ shūjià bāndào nǎr?', 'Where do they plan to move the bookshelf?',
        [['靠窗的位置', 'kàochuāng de wèizhi', 'By the window'], ['阳台外面', 'yángtái wàimiàn', 'Out on the balcony'], ['厨房门口', 'chúfáng ménkǒu', 'By the kitchen door']],
        0,
        '书架靠窗光线更好 = put the bookshelf near the window.'
      ),
      dlgListen(
        10, 7,
        { zh: '明天就要飞回老家过年了，年货都装箱了吗？', pinyin: 'Míngtiān jiù yào fēihuí lǎojiā guònián le, niánhuò dōu zhuāngxiāng le ma?', en: 'Flying home for New Year tomorrow—are all the holiday gifts packed?' },
        { zh: '除了给爷爷买的茶叶还没装，其他的都已经塞进大箱子了。', pinyin: 'Chúle gěi yéye mǎi de cháyè hái méi zhuāng, qítā de dōu yǐjīng sāijìn dà xiāngzi le.', en: 'Everything except the tea for Grandpa is already packed into the big suitcase.' },
        '还有什么东西没装箱？', 'Hái yǒu shénme dōngxi méi zhuāngxiāng?', 'What item has not been packed yet?',
        [['给爷爷买的茶叶', 'gěi yéye mǎi de cháyè', 'Tea bought for Grandpa'], ['新买的羽绒服', 'xīn mǎi de yǔróngfú', 'New down jacket'], ['护照和钱包', 'hùzhào hé qiánbāo', 'Passport and wallet']],
        0,
        '除了给爷爷买的茶叶还没装.'
      ),
      respListen(
        10, 8,
        '与其羡慕别人的成果，不如踏踏实实做好眼前的每一步。', 'Yǔqí xiànmù biérén de chéngguǒ, bùrú tātashíshí zuòhǎo yǎnqián de měi yí bù.', 'Rather than envying others’ results, steadily do each step right in front of you.',
        '这句话想告诉我们：', 'Zhè jù huà xiǎng gàosu wǒmen:', 'What is the message of this sentence?',
        [['脚踏实地做好当下', 'jiǎotàshídì zuòhǎo dāngxià', 'Focus steadily on each present step'], ['多羡慕别人', 'duō xiànmù biérén', 'Envy others more'], ['不必定目标', 'búbì dìng mùbiāo', 'Never set goals']],
        0,
        '踏踏实实做好眼前的每一步.'
      ),
      respListen(
        10, 9,
        '多亏你在出发前提醒我检查身份证，不然我就赶不上这趟高铁了。', 'Duōkuī nǐ zài chūfā qián tíxǐng wǒ jiǎnchá shēnfènzhèng, bùrán wǒ jiù gǎnbúshàng zhè tàng gāotiě le.', 'Thanks to your reminder to check my ID before leaving, otherwise I’d have missed this train.',
        '说话人最后赶上高铁了吗？', 'Shuōhuàrén zuìhòu gǎnshàng gāotiě le ma?', 'Did the speaker catch the train?',
        [['赶上了', 'gǎnshàng le', 'Yes, caught it'], ['没赶上', 'méi gǎnshàng', 'Missed it'], ['改坐飞机了', 'gǎizuò fēijī le', 'Switched to a plane']],
        0,
        '多亏…，不然就… (“thanks to …, otherwise …”) means the bad outcome was avoided.'
      ),
      respListen(
        10, 10,
        '无论是工作还是学习，劳逸结合才能走得更远。', 'Wúlùn shì gōngzuò háishi xuéxí, láoyì jiéhé cáinéng zǒu de gèng yuǎn.', 'In both work and study, balancing effort with rest lets you go farther.',
        '“劳逸结合”的意思最接近：', '“Láoyì jiéhé” de yìsi zuì jiējìn:', '“劳逸结合” is closest in meaning to:',
        [['工作和休息保持平衡', 'gōngzuò hé xiūxi bǎochí pínghéng', 'Balancing work and rest'], ['只休息不工作', 'zhǐ xiūxi bù gōngzuò', 'Only rest, no work'], ['熬夜不睡觉', 'áoyè bú shuìjiào', 'Never sleeping']],
        0,
        '劳 (work) + 逸 (rest) + 结合 (combine) = work-rest balance.'
      ),
      tfRead(
        10, 11,
        { kind: 'kawaii', key: 'idea', caption: 'Lightbulb inspiration' },
        '散步的时候，他突然产生了新的创作灵感。', 'Sànbù de shíhou, tā tūrán chǎnshēngle xīn de chuàngzuò línggǎn.',
        true,
        '创作灵感 (creative inspiration) matches the glowing lightbulb visual.'
      ),
      tfRead(
        10, 12,
        { kind: 'scene', key: 'cafe-1', caption: 'Boy sipping iced coffee' },
        '午休时喝一杯冰拿铁，让他下午精神了不少。', 'Wǔxiū shí hē yì bēi bīng nátiě, ràng tā xiàwǔ jīngshenle bùshǎo.',
        true,
        '喝冰拿铁 (drinking an iced latte) matches the coffee illustration.'
      ),
      tfRead(
        10, 13,
        { kind: 'kawaii', key: 'hospital', caption: 'Hospital building' },
        '周末艺术展上展出了两百幅儿童水彩画。', 'Zhōumò yìshùzhǎn shàng zhǎnchūle liǎngbǎi fú értóng shuǐcǎihuà.',
        false,
        'Children’s watercolor exhibition contradicts the hospital visual.'
      ),
      blankRead(
        10, 14,
        '___下大雨还是刮大风，他每天早上都坚持出门遛狗。', '___ xià dàyǔ háishi guā dàfēng, tā měitiān zǎoshang dōu jiānchí chūmén liùgǒu.',
        [['无论', 'wúlùn'], ['虽然', 'suīrán'], ['因为', 'yīnwèi'], ['如果', 'rúguǒ']],
        0,
        '无论 A 还是 B，都… (“whether A or B, always …”) is a staple HSK 3 pattern.'
      ),
      blankRead(
        10, 15,
        '这件事办得很顺利，___你提前帮忙联系好了负责人。', 'Zhè jiàn shì bàn de hěn shùnlì, ___ nǐ tíqián bāngmáng liánxìhǎole fùzérén.',
        [['多亏', 'duōkuī'], ['尽管', 'jǐnguǎn'], ['除非', 'chúfēi'], ['宁可', 'nìngkě']],
        0,
        '多亏 (duōkuī, “thanks to / luckily because of”) credits helpful assistance.'
      ),
      blankRead(
        10, 16,
        '我刚搬到这座城市，对周围的环境还不太___。', 'Wǒ gāng bāndào zhè zuò chéngshì, duì zhōuwéi de huánjìng hái bú tài ___.',
        [['熟悉', 'shúxī'], ['认真', 'rènzhēn'], ['热情', 'rèqíng'], ['紧张', 'jǐnzhāng']],
        0,
        '对环境不太熟悉 (“not yet familiar with the surroundings”).'
      ),
      blankRead(
        10, 17,
        '请把灯打开，屋子里太暗了，我什么都看___。', 'Qǐng bǎ dēng dǎkāi, wūzi lǐ tài àn le, wǒ shénme dōu kàn ___.',
        [['不见', 'bújiàn'], ['得见', 'dejiàn'], ['完了', 'wán le'], ['过了', 'guo le']],
        0,
        '看不见 (cannot see) is the negative potential complement matching 太暗了.'
      ),
      compRead(
        10, 18,
        '学习一门外语就像打开一扇新窗户：你不仅学会了新的词汇和语法，还能通过另一种语言看到全新的文化与生活方式。',
        'Xuéxí yì mén wàiyǔ jiù xiàng dǎkāi yí shàn xīn chuānghu: nǐ bùjǐn xuéhuìle xīn de cíhuì hé yǔfǎ, hái néng tōngguò lìng yì zhǒng yǔyán kàndào quánxīn de wénhuà yǔ shēnghuó fāngshì.',
        '作者为什么把学外语比作“打开新窗户”？', 'Zuòzhě wèishénme bǎ xué wàiyǔ bǐzuò “dǎkāi xīn chuānghu”?', 'Why does the author compare learning a language to opening a new window?',
        [['能看见新的文化和生活方式', 'néng kànjiàn xīn de wénhuà hé shēnghuó fāngshì', 'Lets you see new cultures & lifestyles'], ['能让房间更凉快', 'néng ràng fángjiān gèng liángkuai', 'Cools the room'], ['只需要背语法', 'zhǐ xūyào bèi yǔfǎ', 'Only requires grammar']],
        0,
        '通过另一种语言看到全新的文化与生活方式.'
      ),
      compRead(
        10, 19,
        '过去人们写信需要等好几天才能收到回复，如今一条消息一秒钟就能跨越半个地球；不过，偶尔收到朋友手写的明信片，依然让人格外感动。',
        'Guòqù rénmen xiěxìn xūyào děng hǎo jǐ tiān cáinéng shōudào huífù, rújīn yì tiáo xiāoxi yì miǎozhōng jiù néng kuàyuè bàn ge dìqiú; búguò, ǒu’ěr shōudào péngyou shǒuxiě de míngxìnpiàn, yīrán ràng rén géwài gǎndòng.',
        '根据这段话，作者对手写明信片有什么看法？', 'Gēnjù zhè duàn huà, zuòzhě duì shǒuxiě míngxìnpiàn yǒu shénme kànfǎ?', 'How does the author feel about handwritten postcards?',
        [['依然让人格外感动', 'yīrán ràng rén géwài gǎndòng', 'Still uniquely touching'], ['已经毫无意义', 'yǐjīng háo wú yìyì', 'Meaningless now'], ['比短信还快', 'bǐ duǎnxìn hái kuài', 'Faster than texts']],
        0,
        '偶尔收到朋友手写的明信片，依然让人格外感动.'
      ),
      compRead(
        10, 20,
        'A：恭喜你顺利通过HSK三级！接下来有什么新目标？\nB：我想多读中文短篇故事，争取今年年底向HSK四级冲刺！',
        'A: Gōngxǐ nǐ shùnlì tōngguò HSK sānjí! Jiēxiàlái yǒu shénme xīn mùbiāo?\nB: Wǒ xiǎng duō dú Zhōngwén duǎnpiān gùshi, zhēngqǔ jīnnián niándǐ xiàng HSK sìjí chōngcì!',
        'B接下来的新目标是什么？', 'B jiēxiàlái de xīn mùbiāo shì shénme?', 'What is B’s next goal?',
        [['年底冲刺HSK四级', 'niándǐ chōngcì HSK sìjí', 'Aim for HSK 4 by year-end'], ['停止学中文', 'tíngzhǐ xué Zhōngwén', 'Stop studying Chinese'], ['重考HSK一级', 'chóngkǎo HSK yījí', 'Retake HSK 1']],
        0,
        '争取今年年底向HSK四级冲刺!'
      ),
    ],
  },
];
