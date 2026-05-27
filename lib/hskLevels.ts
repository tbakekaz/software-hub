export interface VocabularyItem {
  chinese: string;
  pinyin: string;
  kazakh: string;
  partOfSpeech?: string;
  exampleChinese?: string;
  examplePinyin?: string;
  exampleKazakh?: string;
}

export interface SentenceItem {
  chinese: string;
  pinyin: string;
  kazakh: string;
  usageNoteKazakh: string;
}

export interface GrammarPoint {
  title: string;
  explanationKazakh: string;
  examples: {
    chinese: string;
    pinyin: string;
    kazakh: string;
  }[];
}

export interface PracticeQuestion {
  questionKazakh: string;
  options: string[];
  correctAnswer: string;
  explanationKazakh: string;
}

export interface HskLevel {
  level: number;
  slug: string;
  title: string;
  difficulty: string;
  descriptionKazakh: string;
  learningGoalKazakh: string;
  vocabulary: VocabularyItem[];
  sentences: SentenceItem[];
  grammarPoints: GrammarPoint[];
  practiceQuestions: PracticeQuestion[];
}

export const hskLevels: HskLevel[] = [
  {
    level: 1,
    slug: '1',
    title: 'HSK 1',
    difficulty: 'Бастауыш (A1)',
    descriptionKazakh: 'Қытай тілімен енді танысып жатқандарға арналған алғашқы қадам. Бұл деңгейде сіз ең қажетті 150 сөз бен қарапайым сөйлемдерді үйренесіз.',
    learningGoalKazakh: 'Өзін таныстыру, күнделікті қарапайым тақырыптарда сөйлесу (мысалы: сәлемдесу, заттарды сұрау, сандарды айту).',
    vocabulary: [
      { chinese: '我', pinyin: 'wǒ', kazakh: 'мен', partOfSpeech: 'есімдік' },
      { chinese: '你', pinyin: 'nǐ', kazakh: 'сен / сіз', partOfSpeech: 'есімдік' },
      { chinese: '他', pinyin: 'tā', kazakh: 'ол (ер адам)', partOfSpeech: 'есімдік' },
      { chinese: '她', pinyin: 'tā', kazakh: 'ол (әйел адам)', partOfSpeech: 'есімдік' },
      { chinese: '是', pinyin: 'shì', kazakh: 'болу (to be)', partOfSpeech: 'етістік' },
      { chinese: '有', pinyin: 'yǒu', kazakh: 'бар болу', partOfSpeech: 'етістік' },
      { chinese: '不', pinyin: 'bù', kazakh: 'жоқ / емес', partOfSpeech: 'үстеу' },
      { chinese: '吃', pinyin: 'chī', kazakh: 'жеу', partOfSpeech: 'етістік' },
      { chinese: '喝', pinyin: 'hē', kazakh: 'ішу', partOfSpeech: 'етістік' },
      { chinese: '去', pinyin: 'qù', kazakh: 'бару', partOfSpeech: 'етістік' },
      { chinese: '来', pinyin: 'lái', kazakh: 'келу', partOfSpeech: 'етістік' },
      { chinese: '做', pinyin: 'zuò', kazakh: 'істеу / жасау', partOfSpeech: 'етістік' },
      { chinese: '好', pinyin: 'hǎo', kazakh: 'жақсы', partOfSpeech: 'сын есім' },
      { chinese: '大', pinyin: 'dà', kazakh: 'үлкен', partOfSpeech: 'сын есім' },
      { chinese: '小', pinyin: 'xiǎo', kazakh: 'кішкентай', partOfSpeech: 'сын есім' },
      { chinese: '中国', pinyin: 'Zhōngguó', kazakh: 'Қытай', partOfSpeech: 'зат есім' },
      { chinese: '汉语', pinyin: 'Hànyǔ', kazakh: 'қытай тілі', partOfSpeech: 'зат есім' },
      { chinese: '今天', pinyin: 'jīntiān', kazakh: 'бүгін', partOfSpeech: 'зат есім' },
      { chinese: '明天', pinyin: 'míngtiān', kazakh: 'ертең', partOfSpeech: 'зат есім' },
      { chinese: '朋友', pinyin: 'péngyou', kazakh: 'дос', partOfSpeech: 'зат есім' }
    ],
    sentences: [
      { chinese: '你好', pinyin: 'Nǐ hǎo', kazakh: 'Сәлеметсіз бе', usageNoteKazakh: 'Қарапайым сәлемдесу.' },
      { chinese: '谢谢', pinyin: 'Xièxie', kazakh: 'Рақмет', usageNoteKazakh: 'Алғыс айту.' },
      { chinese: '对不起', pinyin: 'Duìbuqǐ', kazakh: 'Кешіріңіз', usageNoteKazakh: 'Кешірім сұрау.' },
      { chinese: '没关系', pinyin: 'Méi guānxi', kazakh: 'Ештеңе етпейді', usageNoteKazakh: '«Кешіріңізге» жауап.' },
      { chinese: '再见', pinyin: 'Zàijiàn', kazakh: 'Сау болыңыз', usageNoteKazakh: 'Қоштасу.' },
      { chinese: '我叫...', pinyin: 'Wǒ jiào...', kazakh: 'Менің атым...', usageNoteKazakh: 'Өзін таныстыру.' },
      { chinese: '我是学生。', pinyin: 'Wǒ shì xuésheng.', kazakh: 'Мен студентпін.', usageNoteKazakh: 'Кім екенін айту.' },
      { chinese: '他不是老师。', pinyin: 'Tā bú shì lǎoshī.', kazakh: 'Ол мұғалім емес.', usageNoteKazakh: 'Болымсыз сөйлем.' },
      { chinese: '你吃什么？', pinyin: 'Nǐ chī shénme?', kazakh: 'Сен не жейсің?', usageNoteKazakh: 'Сұрақ қою.' },
      { chinese: '我有一个苹果。', pinyin: 'Wǒ yǒu yí ge píngguǒ.', kazakh: 'Менде бір алма бар.', usageNoteKazakh: 'Заттың бар екенін айту.' }
    ],
    grammarPoints: [
      {
        title: '是 (shì) етістігін қолдану',
        explanationKazakh: 'Ағылшын тіліндегі "to be" сияқты, заттың немесе адамның кім/не екенін білдіру үшін қолданылады.',
        examples: [
          { chinese: '我是哈萨克人。', pinyin: 'Wǒ shì Hāsàkè rén.', kazakh: 'Мен қазақпын.' },
          { chinese: '他是我朋友。', pinyin: 'Tā shì wǒ péngyou.', kazakh: 'Ол менің досым.' }
        ]
      },
      {
        title: '不 (bù) арқылы болымсыздық жасау',
        explanationKazakh: 'Етістіктің немесе сын есімнің алдына келіп, оны болымсыз етеді.',
        examples: [
          { chinese: '我不去。', pinyin: 'Wǒ bú qù.', kazakh: 'Мен бармаймын.' },
          { chinese: '这不是我的。', pinyin: 'Zhè bú shì wǒ de.', kazakh: 'Бұл менікі емес.' }
        ]
      },
      {
        title: '吗 (ma) сұраулық шылауы',
        explanationKazakh: 'Сөйлемнің соңына жалғанып, жалпы сұрақ жасайды (Иә/Жоқ деп жауап берілетін).',
        examples: [
          { chinese: '你好吗？', pinyin: 'Nǐ hǎo ma?', kazakh: 'Қалың қалай?' },
          { chinese: '你是学生吗？', pinyin: 'Nǐ shì xuésheng ma?', kazakh: 'Сен студентсің бе?' }
        ]
      },
      {
        title: '的 (de) тәуелділік шылауы',
        explanationKazakh: 'Қазақ тіліндегі ілік септігіне (-ның/-нің) сәйкес келеді.',
        examples: [
          { chinese: '我的书', pinyin: 'Wǒ de shū', kazakh: 'Менің кітабым' },
          { chinese: '他的名字', pinyin: 'Tā de míngzi', kazakh: 'Оның аты' }
        ]
      },
      {
        title: '什么 (shénme) сұрау есімдігі',
        explanationKazakh: '«Не?» немесе «Қандай?» деген мағынаны білдіреді.',
        examples: [
          { chinese: '这是什么？', pinyin: 'Zhè shì shénme?', kazakh: 'Бұл не?' },
          { chinese: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', kazakh: 'Сенің атың кім?' }
        ]
      }
    ],
    practiceQuestions: [
      {
        questionKazakh: '«Мен» сөзінің қытайша аудармасын табыңыз:',
        options: ['你 (nǐ)', '我 (wǒ)', '他 (tā)', '她 (tā)'],
        correctAnswer: '我 (wǒ)',
        explanationKazakh: '«我» (wǒ) — мен, «你» (nǐ) — сен, «他/她» (tā) — ол.'
      },
      {
        questionKazakh: '«Сен студентсің бе?» дегенді қытайша қалай айтамыз?',
        options: ['我是学生。', '你是学生吗？', '学生是你。', '他不是学生。'],
        correctAnswer: '你是学生吗？',
        explanationKazakh: '«你» (сен) + «是» (болу) + «学生» (студент) + «吗» (сұраулық шылау).'
      },
      {
        questionKazakh: '«不» (bù) сөзінің мағынасы қандай?',
        options: ['Иә', 'Жоқ / Емес', 'Сәлем', 'Рақмет'],
        correctAnswer: 'Жоқ / Емес',
        explanationKazakh: '«不» болымсыздықты білдіреді.'
      },
      {
        questionKazakh: '«Мен алма жеймін» сөйлемінің дұрыс құрылымы:',
        options: ['苹果吃我 (Píngguǒ chī wǒ)', '吃苹果我 (Chī píngguǒ wǒ)', '我苹果吃 (Wǒ píngguǒ chī)', '我吃苹果 (Wǒ chī píngguǒ)'],
        correctAnswer: '我吃苹果 (Wǒ chī píngguǒ)',
        explanationKazakh: 'Қытай тілінде сөйлем құрылымы SVO (Бастауыш + Баяндауыш + Толықтауыш) болып келеді: 我(мен) + 吃(жеймін) + 苹果(алма).'
      },
      {
        questionKazakh: '«Қытай тілі» қалай аталады?',
        options: ['汉语 (Hànyǔ)', '英语 (Yīngyǔ)', '俄语 (Éyǔ)', '哈语 (Hāyǔ)'],
        correctAnswer: '汉语 (Hànyǔ)',
        explanationKazakh: '«汉语» — қытай тілі. («汉» — хань ұлты, «语» — тіл).'
      }
    ]
  },
  {
    level: 2,
    slug: '2',
    title: 'HSK 2',
    difficulty: 'Негізгі (A2)',
    descriptionKazakh: 'Күнделікті өмірде жиі кездесетін жағдайларда қарапайым қарым-қатынас жасай алу деңгейі. Барлығы 300 сөз білу қажет.',
    learningGoalKazakh: 'Уақытты сұрау, сауда жасау, жол сұрау, ауа райы туралы сөйлесу.',
    vocabulary: [
      { chinese: '吧', pinyin: 'ba', kazakh: '-шы/-ші (өтініш, ұсыныс)' },
      { chinese: '因为', pinyin: 'yīnwèi', kazakh: 'өйткені' },
      { chinese: '所以', pinyin: 'suǒyǐ', kazakh: 'сондықтан' },
      { chinese: '但是', pinyin: 'dànshì', kazakh: 'бірақ' },
      { chinese: '觉得', pinyin: 'juéde', kazakh: 'ойлау, сезіну' },
      { chinese: '最', pinyin: 'zuì', kazakh: 'ең' },
      { chinese: '为什么', pinyin: 'wèishénme', kazakh: 'неге, не үшін' },
      { chinese: '时间', pinyin: 'shíjiān', kazakh: 'уақыт' },
      { chinese: '问题', pinyin: 'wèntí', kazakh: 'сұрақ, мәселе' },
      { chinese: '意思', pinyin: 'yìsi', kazakh: 'мағына' },
      { chinese: '次', pinyin: 'cì', kazakh: 'рет (мәрте)' },
      { chinese: '非常', pinyin: 'fēicháng', kazakh: 'өте' },
      { chinese: '一起', pinyin: 'yìqǐ', kazakh: 'бірге' },
      { chinese: '可以', pinyin: 'kěyǐ', kazakh: 'болады, рұқсат' },
      { chinese: '事情', pinyin: 'shìqing', kazakh: 'іс, оқиға' },
      { chinese: '找', pinyin: 'zhǎo', kazakh: 'іздеу' },
      { chinese: '进', pinyin: 'jìn', kazakh: 'кіру' },
      { chinese: '快', pinyin: 'kuài', kazakh: 'тез, жылдам' },
      { chinese: '慢', pinyin: 'màn', kazakh: 'ақырын, баяу' },
      { chinese: '高兴', pinyin: 'gāoxìng', kazakh: 'қуанышты' }
    ],
    sentences: [
      { chinese: '现在几点？', pinyin: 'Xiànzài jǐ diǎn?', kazakh: 'Қазір сағат неше?', usageNoteKazakh: 'Уақытты сұрау.' },
      { chinese: '今天天气很好。', pinyin: 'Jīntiān tiānqì hěn hǎo.', kazakh: 'Бүгін ауа райы жақсы.', usageNoteKazakh: 'Ауа райын сипаттау.' },
      { chinese: '太贵了，便宜一点儿吧。', pinyin: 'Tài guì le, piányi yìdiǎnr ba.', kazakh: 'Тым қымбат, сәл арзандатыңызшы.', usageNoteKazakh: 'Саудаласу.' },
      { chinese: '你觉得怎么样？', pinyin: 'Nǐ juéde zěnmeyàng?', kazakh: 'Қалай ойлайсың?', usageNoteKazakh: 'Пікір сұрау.' },
      { chinese: '我非常喜欢看书。', pinyin: 'Wǒ fēicháng xǐhuan kàn shū.', kazakh: 'Мен кітап оқығанды өте жақсы көремін.', usageNoteKazakh: 'Хобби туралы.' },
      { chinese: '因为下雨，所以我们没去。', pinyin: 'Yīnwèi xià yǔ, suǒyǐ wǒmen méi qù.', kazakh: 'Жаңбыр жауғандықтан, біз бармадық.', usageNoteKazakh: 'Себеп-салдар.' },
      { chinese: '请进，请坐。', pinyin: 'Qǐng jìn, qǐng zuò.', kazakh: 'Кіріңіз, отырыңыз.', usageNoteKazakh: 'Қонақ күту.' },
      { chinese: '这个问题很难。', pinyin: 'Zhège wèntí hěn nán.', kazakh: 'Бұл сұрақ өте қиын.', usageNoteKazakh: 'Қиындықты бағалау.' },
      { chinese: '我们可以一起去吗？', pinyin: 'Wǒmen kěyǐ yìqǐ qù ma?', kazakh: 'Біз бірге бара аламыз ба?', usageNoteKazakh: 'Рұқсат сұрау.' },
      { chinese: '你在找什么？', pinyin: 'Nǐ zài zhǎo shénme?', kazakh: 'Сен не іздеп жатырсың?', usageNoteKazakh: 'Әрекетті сұрау.' }
    ],
    grammarPoints: [
      {
        title: '因为... 所以... (yīnwèi... suǒyǐ...)',
        explanationKazakh: '«... болғандықтан, сондықтан...» деген себеп-салдарды білдіретін шылау.',
        examples: [
          { chinese: '因为我不舒服，所以我没去上学。', pinyin: 'Yīnwèi wǒ bù shūfu, suǒyǐ wǒ méi qù shàngxué.', kazakh: 'Мен өзімді жайсыз сезінгендіктен, сабаққа бармадым.' }
        ]
      },
      {
        title: '比 (bǐ) арқылы салыстыру',
        explanationKazakh: 'Екі затты немесе адамды салыстырғанда қолданылады. A + 比 + B + Сын есім.',
        examples: [
          { chinese: '他比我高。', pinyin: 'Tā bǐ wǒ gāo.', kazakh: 'Ол менен ұзын.' },
          { chinese: '今天比昨天冷。', pinyin: 'Jīntiān bǐ zuótiān lěng.', kazakh: 'Бүгін кешегіден суық.' }
        ]
      },
      {
        title: '着 (zhe) күй-жайды білдіру',
        explanationKazakh: 'Етістікке жалғанып, әрекеттің немесе жағдайдың жалғасып жатқанын көрсетеді (ағылшын тіліндегі -ing сияқты).',
        examples: [
          { chinese: '门开着。', pinyin: 'Mén kāi zhe.', kazakh: 'Есік ашық тұр.' },
          { chinese: '他笑着说。', pinyin: 'Tā xiào zhe shuō.', kazakh: 'Ол күліп айтты.' }
        ]
      },
      {
        title: '得 (de) үстеулік байлауышы',
        explanationKazakh: 'Етістік пен оны сипаттайтын сын есімнің ортасына қойылады.',
        examples: [
          { chinese: '他跑得很快。', pinyin: 'Tā pǎo de hěn kuài.', kazakh: 'Ол өте тез жүгіреді.' }
        ]
      },
      {
        title: '过 (guo) өткен шақ',
        explanationKazakh: 'Етістіктен кейін келіп, бұрын болған тәжірибені білдіреді («-п көрдім»).',
        examples: [
          { chinese: '我去过中国。', pinyin: 'Wǒ qù guo Zhōngguó.', kazakh: 'Мен Қытайда болып көрдім.' }
        ]
      }
    ],
    practiceQuestions: [
      {
        questionKazakh: '«Кешегіден суық» сөйлемінде қандай шылау қолданылады?',
        options: ['过 (guo)', '得 (de)', '比 (bǐ)', '着 (zhe)'],
        correctAnswer: '比 (bǐ)',
        explanationKazakh: 'Салыстыру үшін «比» қолданылады: 昨天比今天冷。'
      },
      {
        questionKazakh: '«өйткені... сондықтан...» конструкциясы:',
        options: ['虽然... 但是...', '因为... 所以...', '不但... 而且...', '如果... 就...'],
        correctAnswer: '因为... 所以...',
        explanationKazakh: '«因为» (себебі) және «所以» (сондықтан) бірге қолданылады.'
      },
      {
        questionKazakh: '«非常» (fēicháng) сөзінің мағынасы:',
        options: ['Жақсы', 'Өте', 'Ешқашан', 'Мүмкін'],
        correctAnswer: 'Өте',
        explanationKazakh: '«非常» — дәрежені үстемелейтін үстеу (өте, қатты).'
      },
      {
        questionKazakh: 'Дұрыс сөйлемді табыңыз:',
        options: ['说得他好。', '他得好说。', '他说得很好。', '他很好说得。'],
        correctAnswer: '他说得很好。',
        explanationKazakh: 'Етістік(说) + 得 + үстеу/сын есім(很好).'
      },
      {
        questionKazakh: 'Бұрынғы тәжірибені білдіру үшін етістікке не жалғанады?',
        options: ['了 (le)', '着 (zhe)', '过 (guo)', '的 (de)'],
        correctAnswer: '过 (guo)',
        explanationKazakh: '«过» бұрын жасап көрген істі білдіреді (мысалы: 吃过 - жеп көрдім).'
      }
    ]
  },
  {
    level: 3,
    slug: '3',
    title: 'HSK 3',
    difficulty: 'Орташа (B1)',
    descriptionKazakh: 'Өмір, оқу және жұмыс барысындағы негізгі байланыс. 600 сөз білу қажет. Осы деңгейден бастап сөйлемдер күрделене түседі.',
    learningGoalKazakh: 'Қытайда саяхаттау кезіндегі мәселелерді шешу, күнделікті тақырыптарда еркін пікір алмасу.',
    vocabulary: [
      { chinese: '其实', pinyin: 'qíshí', kazakh: 'шын мәнінде' },
      { chinese: '其他', pinyin: 'qítā', kazakh: 'басқа' },
      { chinese: '发现', pinyin: 'fāxiàn', kazakh: 'байқау, табу' },
      { chinese: '必须', pinyin: 'bìxū', kazakh: 'міндетті түрде, тиіс' },
      { chinese: '当然', pinyin: 'dāngrán', kazakh: 'әрине' },
      { chinese: '关于', pinyin: 'guānyú', kazakh: 'туралы' },
      { chinese: '过去', pinyin: 'guòqù', kazakh: 'өткен (уақыт)' },
      { chinese: '害怕', pinyin: 'hàipà', kazakh: 'қорқу' },
      { chinese: '简单', pinyin: 'jiǎndān', kazakh: 'қарапайым' },
      { chinese: '明白', pinyin: 'míngbai', kazakh: 'түсіну, анық' },
      { chinese: '难过', pinyin: 'nánguò', kazakh: 'көңілсіз, мұңды' },
      { chinese: '努力', pinyin: 'nǔlì', kazakh: 'тырысу, еңбекқор' },
      { chinese: '胖', pinyin: 'pàng', kazakh: 'толық (адам)' },
      { chinese: '热情', pinyin: 'rèqíng', kazakh: 'ыстық ықыласты' },
      { chinese: '声音', pinyin: 'shēngyīn', kazakh: 'дауыс, дыбыс' },
      { chinese: '特别', pinyin: 'tèbié', kazakh: 'ерекше' },
      { chinese: '突然', pinyin: 'tūrán', kazakh: 'кенеттен' },
      { chinese: '习惯', pinyin: 'xíguàn', kazakh: 'әдет' },
      { chinese: '要求', pinyin: 'yāoqiú', kazakh: 'талап' },
      { chinese: '终于', pinyin: 'zhōngyú', kazakh: 'ақыры, соңында' }
    ],
    sentences: [
      { chinese: '其实我不太明白你的意思。', pinyin: 'Qíshí wǒ bú tài míngbai nǐ de yìsi.', kazakh: 'Шын мәнінде мен сенің ойыңды онша түсінбей тұрмын.', usageNoteKazakh: 'Пікір білдіру.' },
      { chinese: '除了他，其他人都来了。', pinyin: 'Chúle tā, qítā rén dōu lái le.', kazakh: 'Одан басқасының бәрі келді.', usageNoteKazakh: 'Ерекшелікті көрсету.' },
      { chinese: '你必须明天完成这个工作。', pinyin: 'Nǐ bìxū míngtiān wánchéng zhège gōngzuò.', kazakh: 'Сен бұл жұмысты ертең міндетті түрде аяқтауың керек.', usageNoteKazakh: 'Талап қою.' },
      { chinese: '关于这个问题，大家有什么想法？', pinyin: 'Guānyú zhège wèntí, dàjiā yǒu shénme xiǎngfǎ?', kazakh: 'Бұл мәселе туралы кімде қандай ой бар?', usageNoteKazakh: 'Талқылау.' },
      { chinese: '经过努力，他终于成功了。', pinyin: 'Jīngguò nǔlì, tā zhōngyú chénggōng le.', kazakh: 'Қажырлы еңбектің арқасында ол ақыры жетістікке жетті.', usageNoteKazakh: 'Нәтижені айту.' },
      { chinese: '我习惯每天早上喝杯咖啡。', pinyin: 'Wǒ xíguàn měitiān zǎoshang hē bēi kāfēi.', kazakh: 'Мен күнде таңертең кофе ішуге дағдыланғанмын.', usageNoteKazakh: 'Әдет туралы.' },
      { chinese: '这件事情没有那么简单。', pinyin: 'Zhè jiàn shìqing méiyǒu nàme jiǎndān.', kazakh: 'Бұл іс ойлағандай қарапайым емес.', usageNoteKazakh: 'Баға беру.' },
      { chinese: '不要害怕，我们都在这儿。', pinyin: 'Bú yào hàipà, wǒmen dōu zài zhèr.', kazakh: 'Қорықпа, бәріміз осындамыз.', usageNoteKazakh: 'Жұбату.' },
      { chinese: '你的声音太小了，我听不见。', pinyin: 'Nǐ de shēngyīn tài xiǎo le, wǒ tīng bú jiàn.', kazakh: 'Дауысың тым ақырын, маған естілмей тұр.', usageNoteKazakh: 'Жағдайды түсіндіру.' },
      { chinese: '突然下雨了，我们快跑吧。', pinyin: 'Tūrán xià yǔ le, wǒmen kuài pǎo ba.', kazakh: 'Кенеттен жаңбыр жауып кетті, тез жүгірейік.', usageNoteKazakh: 'Оқиға.' }
    ],
    grammarPoints: [
      {
        title: '把 (bǎ) конструкциясы',
        explanationKazakh: 'Әрекеттің белгілі бір затқа қалай әсер еткенін немесе оның орнын қалай өзгерткенін көрсету үшін қолданылады. Құрылымы: S + 把 + O + V + қосымша.',
        examples: [
          { chinese: '请把书放在桌子上。', pinyin: 'Qǐng bǎ shū fàng zài zhuōzi shang.', kazakh: 'Кітапты үстелдің үстіне қойыңызшы.' },
          { chinese: '他把水喝完了。', pinyin: 'Tā bǎ shuǐ hē wán le.', kazakh: 'Ол суды ішіп тастады.' }
        ]
      },
      {
        title: '被 (bèi) ырықсыз етіс',
        explanationKazakh: 'Әрекеттің субъектіге жасалғанын білдіреді (Пассивті форма).',
        examples: [
          { chinese: '我的苹果被他吃了。', pinyin: 'Wǒ de píngguǒ bèi tā chī le.', kazakh: 'Менің алмамды ол жеп қойды.' }
        ]
      },
      {
        title: '越来越... (yuè lái yuè...)',
        explanationKazakh: '«Барған сайын...» деген мағынада заттың немесе жағдайдың өзгеру барысын көрсетеді.',
        examples: [
          { chinese: '天气越来越热。', pinyin: 'Tiānqì yuè lái yuè rè.', kazakh: 'Ауа райы барған сайын ысып барады.' }
        ]
      },
      {
        title: '不但... 而且... (búdàn... érqiě...)',
        explanationKazakh: '«Тек қана емес... сонымен қатар...» деген мағынадағы жалғаулық.',
        examples: [
          { chinese: '他不但聪明，而且很努力。', pinyin: 'Tā búdàn cōngming, érqiě hěn nǔlì.', kazakh: 'Ол тек ақылды ғана емес, сонымен қатар өте еңбекқор.' }
        ]
      },
      {
        title: '除了... 以外... (chúle... yǐwài...)',
        explanationKazakh: '«...дан басқа / сонымен қатар» деген мағына.',
        examples: [
          { chinese: '除了他，我们都去。', pinyin: 'Chúle tā, wǒmen dōu qù.', kazakh: 'Одан басқамыздың бәріміз барамыз.' }
        ]
      }
    ],
    practiceQuestions: [
      {
        questionKazakh: '把 (bǎ) сөйлемінің дұрыс құрылымын табыңыз:',
        options: ['把书我看了。', '我把书看了。', '我看把书了。', '我看了把书。'],
        correctAnswer: '我把书看了。',
        explanationKazakh: 'S (我) + 把 + O (书) + V (看) + қосымша (了).'
      },
      {
        questionKazakh: 'Пассивті форма жасау үшін қандай сөз қолданылады?',
        options: ['把 (bǎ)', '比 (bǐ)', '被 (bèi)', '对 (duì)'],
        correctAnswer: '被 (bèi)',
        explanationKazakh: '«被» (bèi) — ырықсыз етістің (пассивті) негізгі көрсеткіші.'
      },
      {
        questionKazakh: '«Барған сайын жақсарып келеді»:',
        options: ['越来越好', '很好', '比好', '最好'],
        correctAnswer: '越来越好',
        explanationKazakh: '越来越 (yuè lái yuè) — барған сайын.'
      },
      {
        questionKazakh: '«不但» сөзі көбінесе қай сөзбен бірге жүреді?',
        options: ['但是', '而且', '所以', '还是'],
        correctAnswer: '而且',
        explanationKazakh: '不但... 而且... (Тек қана емес... сонымен қатар...).'
      },
      {
        questionKazakh: '«Шын мәнінде» деген сөздің аудармасы:',
        options: ['突然', '特别', '其实', '当然'],
        correctAnswer: '其实',
        explanationKazakh: '其实 (qíshí) — шын мәнінде, негізінде.'
      }
    ]
  },
  {
    level: 4,
    slug: '4',
    title: 'HSK 4',
    difficulty: 'Жоғары-орта (B2)',
    descriptionKazakh: 'Қытай тілінде еркін сөйлесуге арналған деңгей. Барлығы 1200 сөз білу қажет. Бұл деңгейде сіз қытайлықтармен ана тіліндегідей еркін қарым-қатынас жасай аласыз.',
    learningGoalKazakh: 'Күрделі тақырыптарды талқылау, газет-журналдарды оқу, жұмыс пен оқуда еркін қолдану.',
    vocabulary: [
      { chinese: '按照', pinyin: 'ànzhào', kazakh: 'сәйкес, бойынша' },
      { chinese: '保证', pinyin: 'bǎozhèng', kazakh: 'кепілдік беру' },
      { chinese: '本来', pinyin: 'běnlái', kazakh: 'бастапқыда, негізінде' },
      { chinese: '比如', pinyin: 'bǐrú', kazakh: 'мысалы' },
      { chinese: '不管', pinyin: 'bùguǎn', kazakh: 'қарамастан' },
      { chinese: '差不多', pinyin: 'chàbuduō', kazakh: 'шамамен, бірдей' },
      { chinese: '成功', pinyin: 'chénggōng', kazakh: 'жетістік' },
      { chinese: '从来', pinyin: 'cónglái', kazakh: 'ешқашан, әрдайым' },
      { chinese: '大概', pinyin: 'dàgài', kazakh: 'шамамен, бәлкім' },
      { chinese: '当时', pinyin: 'dāngshí', kazakh: 'сол кезде' },
      { chinese: '到处', pinyin: 'dàochù', kazakh: 'барлық жерде' },
      { chinese: '到底', pinyin: 'dàodǐ', kazakh: 'ақырында, түбінде' },
      { chinese: '对于', pinyin: 'duìyú', kazakh: 'қатысты' },
      { chinese: '复杂', pinyin: 'fùzá', kazakh: 'күрделі' },
      { chinese: '改变', pinyin: 'gǎibiàn', kazakh: 'өзгерту' },
      { chinese: '刚才', pinyin: 'gāngcái', kazakh: 'жаңа ғана' },
      { chinese: '共同', pinyin: 'gòngtóng', kazakh: 'ортақ' },
      { chinese: '互相', pinyin: 'hùxiāng', kazakh: 'өзара' },
      { chinese: '往往', pinyin: 'wǎngwǎng', kazakh: 'жиі, әдетте' },
      { chinese: '尤其', pinyin: 'yóuqí', kazakh: 'әсіресе' }
    ],
    sentences: [
      { chinese: '请按照说明书进行操作。', pinyin: 'Qǐng ànzhào shuōmíngshū jìnxíng cāozuò.', kazakh: 'Нұсқаулыққа сәйкес әрекет етіңіз.', usageNoteKazakh: 'Нұсқау беру.' },
      { chinese: '我保证这件事情不会再发生。', pinyin: 'Wǒ bǎozhèng zhè jiàn shìqing bú huì zài fāshēng.', kazakh: 'Бұл жағдай қайталанбайтынына кепілдік беремін.', usageNoteKazakh: 'Уәде беру.' },
      { chinese: '不管多困难，我们都要坚持下去。', pinyin: 'Bùguǎn duō kùnnán, wǒmen dōu yào jiānchí xiàqù.', kazakh: 'Қанша қиын болса да, біз берілмеуіміз керек.', usageNoteKazakh: 'Ерік-жігер.' },
      { chinese: '这道题太复杂了，我做不出来。', pinyin: 'Zhè dào tí tài fùzá le, wǒ zuò bù chūlái.', kazakh: 'Бұл есеп тым күрделі, мен шығара алмаймын.', usageNoteKazakh: 'Қиындықты сипаттау.' },
      { chinese: '对于这个问题，每个人都有不同的看法。', pinyin: 'Duìyú zhège wèntí, měi gè rén dōu yǒu bùtóng de kànfǎ.', kazakh: 'Бұл мәселеге қатысты әркімнің өз пікірі бар.', usageNoteKazakh: 'Пікір білдіру.' },
      { chinese: '我们应该互相帮助。', pinyin: 'Wǒmen yīnggāi hùxiāng bāngzhù.', kazakh: 'Біз өзара көмектесуіміз керек.', usageNoteKazakh: 'Кеңес.' },
      { chinese: '他喜欢运动，尤其是打篮球。', pinyin: 'Tā xǐhuan yùndòng, yóuqí shì dǎ lánqiú.', kazakh: 'Ол спортты жақсы көреді, әсіресе баскетбол ойнауды.', usageNoteKazakh: 'Ерекшелеп көрсету.' },
      { chinese: '这两个词的意思差不多。', pinyin: 'Zhè liǎng gè cí de yìsi chàbuduō.', kazakh: 'Бұл екі сөздің мағынасы шамалас.', usageNoteKazakh: 'Салыстыру.' },
      { chinese: '当时我真的不知道该怎么办。', pinyin: 'Dāngshí wǒ zhēnde bù zhīdào gāi zěnme bàn.', kazakh: 'Сол кезде мен не істерімді шынымен білмедім.', usageNoteKazakh: 'Өткенді еске алу.' },
      { chinese: '你到底去不去？', pinyin: 'Nǐ dàodǐ qù bú qù?', kazakh: 'Сен түбінде барасың ба, жоқ па?', usageNoteKazakh: 'Шұғыл сұрақ.' }
    ],
    grammarPoints: [
      {
        title: '不管... 都/也... (bùguǎn... dōu/yě...)',
        explanationKazakh: '«... қарамастан, бәрібір...» мағынасында қолданылады. Шарттың нәтижеге әсер етпейтінін көрсетеді.',
        examples: [
          { chinese: '不管明天下不下雨，我都要去。', pinyin: 'Bùguǎn míngtiān xià bú xià yǔ, wǒ dōu yào qù.', kazakh: 'Ертең жаңбыр жауса да, жаумаса да, мен барамын.' }
        ]
      },
      {
        title: '只要... 就... (zhǐyào... jiù...)',
        explanationKazakh: '«Тек ... болса болды, ... болады». Жеткілікті шартты білдіреді.',
        examples: [
          { chinese: '只要你努力，就会成功。', pinyin: 'Zhǐyào nǐ nǔlì, jiù huì chénggōng.', kazakh: 'Тек қажырлы еңбек етсең болды, жетістікке жетесің.' }
        ]
      },
      {
        title: '即使... 也... (jíshǐ... yě...)',
        explanationKazakh: '«Тіпті ... болса да, ...». Жол беру (уступка) мағынасын білдіреді.',
        examples: [
          { chinese: '即使很累，我也要写完作业。', pinyin: 'Jíshǐ hěn lèi, wǒ yě yào xiě wán zuòyè.', kazakh: 'Тіпті қатты шаршап тұрсам да, мен тапсырманы орындап бітіруім керек.' }
        ]
      },
      {
        title: '不仅... 而且... (bùjǐn... érqiě...)',
        explanationKazakh: '«Тек қана емес, сонымен қатар». Неғұрлым ресми түрдегі 不但...而且.',
        examples: [
          { chinese: '他不仅会说英语，而且会说法语。', pinyin: 'Tā bùjǐn huì shuō Yīngyǔ, érqiě huì shuō Fǎyǔ.', kazakh: 'Ол тек ағылшынша ғана емес, французша да сөйлей алады.' }
        ]
      },
      {
        title: '连... 都/也... (lián... dōu/yě...)',
        explanationKazakh: '«Тіпті ... да/де» мағынасында, шеткі немесе күтпеген жағдайды баса айту үшін қолданылады.',
        examples: [
          { chinese: '这个问题连小孩子都知道。', pinyin: 'Zhège wèntí lián xiǎoháizi dōu zhīdào.', kazakh: 'Бұл сұрақты тіпті кішкентай бала да біледі.' }
        ]
      }
    ],
    practiceQuestions: [
      {
        questionKazakh: '«Тіпті» мағынасын беретін шылау:',
        options: ['只要', '即使', '不管', '不仅'],
        correctAnswer: '即使',
        explanationKazakh: '即使 (jíshǐ) — тіпті (болса да).'
      },
      {
        questionKazakh: '«按照» сөзінің мағынасы:',
        options: ['шамамен', 'әсіресе', 'бойынша / сәйкес', 'ешқашан'],
        correctAnswer: 'бойынша / сәйкес',
        explanationKazakh: '按照 (ànzhào) — бір нәрсеге сәйкес, соның негізінде.'
      },
      {
        questionKazakh: '«Тек ... болса болды» конструкциясы:',
        options: ['只要... 就...', '只有... 才...', '无论... 都...', '不但... 而且...'],
        correctAnswer: '只要... 就...',
        explanationKazakh: '只要... 就... жеткілікті шартты көрсетеді.'
      },
      {
        questionKazakh: '«大概» сөзі қазақша қалай аударылады?',
        options: ['міндетті түрде', 'шамамен, бәлкім', 'ортақ', 'күрделі'],
        correctAnswer: 'шамамен, бәлкім',
        explanationKazakh: '大概 (dàgài) ықтималдылықты немесе шаманы білдіреді.'
      },
      {
        questionKazakh: '«连... 都...» құрылымы қандай жағдайда қолданылады?',
        options: ['Салыстыру үшін', 'Себепті айту үшін', 'Таңғалуды / шеткі жағдайды баса айту үшін', 'Шарт қою үшін'],
        correctAnswer: 'Таңғалуды / шеткі жағдайды баса айту үшін',
        explanationKazakh: 'Мысалы: Тіпті (连) ол да (都) білмейді.'
      }
    ]
  },
  {
    level: 5,
    slug: '5',
    title: 'HSK 5',
    difficulty: 'Жоғары (C1)',
    descriptionKazakh: 'Күрделі мәтіндерді оқу және кәсіби тақырыптарда сөйлесу. 2500 сөз білу қажет. Бұл деңгей қытай тіліндегі фильмдер мен жаңалықтарды түсінуге мүмкіндік береді.',
    learningGoalKazakh: 'Абстрактілі тақырыптарда толыққанды сөйлесу, эссе жазу және ресми хат-хабар алмасу.',
    vocabulary: [
      { chinese: '必然', pinyin: 'bìrán', kazakh: 'сөзсіз, міндетті түрде' },
      { chinese: '承担', pinyin: 'chéngdān', kazakh: 'өз мойнына алу (жауапкершілікті)' },
      { chinese: '导致', pinyin: 'dǎozhì', kazakh: 'алып келу (жаман салдарға)' },
      { chinese: '反而', pinyin: 'fǎn\'ér', kazakh: 'керісінше' },
      { chinese: '广泛', pinyin: 'guǎngfàn', kazakh: 'кең ауқымды' },
      { chinese: '忽视', pinyin: 'hūshì', kazakh: 'елемеу, назар аудармау' },
      { chinese: '激烈', pinyin: 'jīliè', kazakh: 'қатаң, шиеленіскен' },
      { chinese: '面临', pinyin: 'miànlín', kazakh: 'бетпе-бет келу' },
      { chinese: '哪怕', pinyin: 'nǎpà', kazakh: 'тіпті' },
      { chinese: '偶尔', pinyin: 'ǒu\'ěr', kazakh: 'кейде, оқтын-оқтын' },
      { chinese: '迫切', pinyin: 'pòqiè', kazakh: 'шұғыл, кезек күттірмейтін' },
      { chinese: '启发', pinyin: 'qǐfā', kazakh: 'шабыт беру, түрткі болу' },
      { chinese: '依然', pinyin: 'yīrán', kazakh: 'бұрынғысынша, әлі де' },
      { chinese: '逐渐', pinyin: 'zhújiàn', kazakh: 'біртіндеп' },
      { chinese: '毕竟', pinyin: 'bìjìng', kazakh: 'дегенмен, ақыр аяғында' }
    ],
    sentences: [
      { chinese: '这件事情必然会引起广泛的关注。', pinyin: 'Zhè jiàn shìqing bìrán huì yǐnqǐ guǎngfàn de guānzhù.', kazakh: 'Бұл оқиға сөзсіз кең көлемде назар аудартады.', usageNoteKazakh: 'Болжам жасау.' },
      { chinese: '作为领导，你应该承担起这个责任。', pinyin: 'Zuòwéi lǐngdǎo, nǐ yīnggāi chéngdān qǐ zhège zérèn.', kazakh: 'Басшы ретінде бұл жауапкершілікті өз мойныңызға алуыңыз керек.', usageNoteKazakh: 'Жауапкершілік туралы.' },
      { chinese: '不良的饮食习惯导致了他的健康问题。', pinyin: 'Bùliáng de yǐnshí xíguàn dǎozhì le tā de jiànkāng wèntí.', kazakh: 'Нашар тамақтану әдеті оның денсаулығына зиян тигізді.', usageNoteKazakh: 'Салдарды көрсету.' },
      { chinese: '哪怕只有一丝希望，我们也不能放弃。', pinyin: 'Nǎpà zhǐyǒu yì sī xīwàng, wǒmen yě bù néng fàngqì.', kazakh: 'Тіпті бір тамшы үміт болса да, біз берілмеуіміз керек.', usageNoteKazakh: 'Табандылық.' },
      { chinese: '随着时间的推移，他逐渐习惯了这里的生活。', pinyin: 'Suízhe shíjiān de tuīyí, tā zhújiàn xíguàn le zhèlǐ de shēnghuó.', kazakh: 'Уақыт өте келе ол бұл жердің өміріне біртіндеп үйренді.', usageNoteKazakh: 'Процессті сипаттау.' }
    ],
    grammarPoints: [
      {
        title: '宁可... 也不... (nìngkě... yě bù...)',
        explanationKazakh: '«Одан да ... істеймін, бірақ ... істемеймін». Екі жаман таңдаудың бірін қалау.',
        examples: [
          { chinese: '我宁可走路去，也不想坐这么挤的公交车。', pinyin: 'Wǒ nìngkě zǒulù qù, yě bù xiǎng zuò zhème jǐ de gōngjiāochē.', kazakh: 'Мұндай тығыз автобусқа мінгенше, одан да жаяу барамын.' }
        ]
      },
      {
        title: '以... 为... (yǐ... wéi...)',
        explanationKazakh: 'А-ны В ретінде қарастыру немесе пайдалану.',
        examples: [
          { chinese: '学校以教育学生为主要任务。', pinyin: 'Xuéxiào yǐ jiàoyù xuésheng wéi zhǔyào rènwu.', kazakh: 'Мектеп студенттерге білім беруді негізгі міндет ретінде қарастырады.' }
        ]
      }
    ],
    practiceQuestions: [
      {
        questionKazakh: '«导致» сөзі әдетте қандай нәтижелермен қолданылады?',
        options: ['Жақсы', 'Жаман', 'Бейтарап', 'Математикалық'],
        correctAnswer: 'Жаман',
        explanationKazakh: '导致 көбінесе жағымсыз немесе нашар салдарға алып келгенде қолданылады.'
      },
      {
        questionKazakh: '«Біртіндеп» мағынасын беретін сөз:',
        options: ['依然', '偶然', '逐渐', '必然'],
        correctAnswer: '逐渐',
        explanationKazakh: '逐渐 (zhújiàn) бірте-бірте, біртіндеп дегенді білдіреді.'
      }
    ]
  },
  {
    level: 6,
    slug: '6',
    title: 'HSK 6',
    difficulty: 'Өте жоғары (C2)',
    descriptionKazakh: 'Қытай тілінің ең жоғарғы деңгейі. Барлық ақпаратты еркін түсіну, күрделі мәтіндер құру. 5000+ сөз.',
    learningGoalKazakh: 'Ана тілінде сөйлейтіндер деңгейіндегі қарым-қатынас, терең философиялық, ғылыми және әдеби мәтіндерді түсіну.',
    vocabulary: [
      { chinese: '不计其数', pinyin: 'bù jì qí shù', kazakh: 'санына жетіп болмайтын, сансыз' },
      { chinese: '根深蒂固', pinyin: 'gēn shēn dì gù', kazakh: 'тамыры тереңге жайылған' },
      { chinese: '理直气壮', pinyin: 'lǐ zhí qì zhuàng', kazakh: 'өз хақында болғандықтан батыл сөйлеу' },
      { chinese: '莫名其妙', pinyin: 'mò míng qí miào', kazakh: 'түсініксіз, ақылға қонымсыз' },
      { chinese: '一丝不苟', pinyin: 'yì sī bù gǒu', kazakh: 'өте мұқият, ұқыпты' }
    ],
    sentences: [
      { chinese: '这种根深蒂固的观念很难在短时间内改变。', pinyin: 'Zhè zhǒng gēn shēn dì gù de guānniàn hěn nán zài duǎn shíjiān nèi gǎibiàn.', kazakh: 'Мұндай тамыры тереңге жайылған түсінікті қысқа уақытта өзгерту өте қиын.', usageNoteKazakh: 'Идиомалық қолданыс.' },
      { chinese: '他做事向来一丝不苟，大家都很信任他。', pinyin: 'Tā zuòshì xiànglái yì sī bù gǒu, dàjiā dōu hěn xìnrèn tā.', kazakh: 'Ол жұмысты үнемі өте мұқият істейді, оған бәрі сенеді.', usageNoteKazakh: 'Мінездеме беру.' }
    ],
    grammarPoints: [
      {
        title: '成语 (Chéngyǔ) - Төрт иероглифті идиомалар',
        explanationKazakh: 'HSK 6 деңгейінде қытайдың дәстүрлі идиомаларын (чэнъюй) орынды әрі жиі қолдану талап етіледі.',
        examples: [
          { chinese: '半途而废', pinyin: 'bàn tú ér fèi', kazakh: 'жарты жолдан тастап кету' }
        ]
      }
    ],
    practiceQuestions: [
      {
        questionKazakh: '«莫名其妙» нені білдіреді?',
        options: ['Өте жақсы', 'Түсініксіз, біртүрлі', 'Тамыры терең', 'Өте мұқият'],
        correctAnswer: 'Түсініксіз, біртүрлі',
        explanationKazakh: 'Бұл идиома себебі түсініксіз немесе ақылға сыймайтын жағдайларға айтылады.'
      }
    ]
  },
  {
    level: 7,
    slug: '7',
    title: 'HSK 7',
    difficulty: 'Кәсіби (C2+)',
    descriptionKazakh: 'Жаңа HSK жүйесіндегі академиялық және кәсіби деңгейдің бастамасы. Тереңдетілген мәдени, тарихи және ғылыми тақырыптар.',
    learningGoalKazakh: 'Қытай тіліндегі күрделі зерттеулерді түсіну, жоғары деңгейлі пікірталастарға қатысу.',
    vocabulary: [
      { chinese: '阐述', pinyin: 'chǎnshù', kazakh: 'баяндау, түсіндіріп айту' },
      { chinese: '借鉴', pinyin: 'jièjiàn', kazakh: 'тәжірибе алу, сабақ алу' }
    ],
    sentences: [
      { chinese: '本文将深入阐述该理论的核心观点。', pinyin: 'Běnwén jiāng shēnrù chǎnshù gāi lǐlùn de héxīn guāndiǎn.', kazakh: 'Бұл мақала аталмыш теорияның негізгі көзқарастарын терең түсіндіреді.', usageNoteKazakh: 'Академиялық.' }
    ],
    grammarPoints: [
      {
        title: 'Академиялық стиль',
        explanationKazakh: 'Жазбаша ресми тілде (书面语) қолданылатын арнайы құрылымдар мен грамматика.',
        examples: [
          { chinese: '鉴于此', pinyin: 'jiànyú cǐ', kazakh: 'осыған байланысты / осыны ескере отырып' }
        ]
      }
    ],
    practiceQuestions: [
      {
        questionKazakh: '«阐述» сөзі қай стильге тән?',
        options: ['Ауызекі', 'Ресми / Академиялық', 'Балаларға арналған', 'Слэнг'],
        correctAnswer: 'Ресми / Академиялық',
        explanationKazakh: '«阐述» көбінесе ғылыми мақалаларда немесе ресми баяндамаларда қолданылады.'
      }
    ]
  },
  {
    level: 8,
    slug: '8',
    title: 'HSK 8',
    difficulty: 'Сарапшы (C2++)',
    descriptionKazakh: 'Синхронды аударма, кәсіби редакциялау және жоғары деңгейлі академиялық зерттеулерге арналған сарапшылық деңгей.',
    learningGoalKazakh: 'Қытай мәдениеті, тарихы мен саясатына қатысты терең абстрактілі ұғымдарды толық меңгеру.',
    vocabulary: [
      { chinese: '博大精深', pinyin: 'bó dà jīng shēn', kazakh: 'кең әрі терең (мәдениет, білім туралы)' },
      { chinese: '渊源', pinyin: 'yuānyuán', kazakh: 'қайнар көз, шығу тегі' }
    ],
    sentences: [
      { chinese: '中华文化博大精深，源远流长。', pinyin: 'Zhōnghuá wénhuà bó dà jīng shēn, yuán yuǎn liú cháng.', kazakh: 'Қытай мәдениеті өте бай әрі терең, тарихы тым әріден басталады.', usageNoteKazakh: 'Мәдениетті сипаттау.' }
    ],
    grammarPoints: [
      {
        title: 'Көне қытай тілі (文言文) элементтері',
        explanationKazakh: 'Қазіргі жоғары деңгейлі қытай тілінде көне қытай тілінің грамматикалық элементтері жиі кездеседі.',
        examples: [
          { chinese: '无所不在', pinyin: 'wú suǒ bù zài', kazakh: 'барлық жерде бар' }
        ]
      }
    ],
    practiceQuestions: [
      {
        questionKazakh: '«博大精深» идиомасы көбінесе неге қатысты айтылады?',
        options: ['Адамға', 'Мәдениетке немесе білімге', 'Ауа райына', 'Тағамға'],
        correctAnswer: 'Мәдениетке немесе білімге',
        explanationKazakh: 'Мәдениеттің, философияның немесе ілімнің өте кең әрі мағыналы екенін білдіреді.'
      }
    ]
  }
];
