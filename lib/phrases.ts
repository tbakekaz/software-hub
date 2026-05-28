export interface Phrase {
  id: string;
  chinese: string;
  pinyin: string;
  kazakh: string;
  usageNote: string;
  category: string;
}

export const categories = [
  'Greeting',
  'Self introduction',
  'Travel',
  'Shopping',
  'Business',
  'Study',
  'Daily life'
];

export const phrases: Phrase[] = [
  // Greeting
  {
    id: 'g1',
    chinese: '你好',
    pinyin: 'nǐ hǎo',
    kazakh: 'Сәлеметсіз бе / Сәлем',
    usageNote: 'Күнделікті ең көп қолданылатын сәлемдесу.',
    category: 'Greeting'
  },
  {
    id: 'g2',
    chinese: '早上好',
    pinyin: 'zǎo shang hǎo',
    kazakh: 'Қайырлы таң',
    usageNote: 'Таңертеңгілік уақытта амандасу үшін қолданылады.',
    category: 'Greeting'
  },
  {
    id: 'g3',
    chinese: '晚上好',
    pinyin: 'wǎn shang hǎo',
    kazakh: 'Қайырлы кеш',
    usageNote: 'Кешкілік амандасу.',
    category: 'Greeting'
  },
  {
    id: 'g4',
    chinese: '晚安',
    pinyin: 'wǎn ān',
    kazakh: 'Қайырлы түн',
    usageNote: 'Ұйықтар алдында айтылады.',
    category: 'Greeting'
  },
  {
    id: 'g5',
    chinese: '你好吗？',
    pinyin: 'nǐ hǎo ma?',
    kazakh: 'Қалыңыз қалай?',
    usageNote: 'Жағдай сұрау үшін қолданылады.',
    category: 'Greeting'
  },
  {
    id: 'g6',
    chinese: '我很好，谢谢',
    pinyin: 'wǒ hěn hǎo, xiè xie',
    kazakh: 'Менде бәрі жақсы, рақмет',
    usageNote: '«Қалыңыз қалай?» деген сұраққа жауап.',
    category: 'Greeting'
  },
  {
    id: 'g7',
    chinese: '好久不见',
    pinyin: 'hǎo jiǔ bú jiàn',
    kazakh: 'Көптен көрмедік',
    usageNote: 'Бұрыннан танитын адаммен кездескенде.',
    category: 'Greeting'
  },
  {
    id: 'g8',
    chinese: '再见',
    pinyin: 'zài jiàn',
    kazakh: 'Сау болыңыз',
    usageNote: 'Қоштасу үшін қолданылады.',
    category: 'Greeting'
  },

  // Self introduction
  {
    id: 's1',
    chinese: '我叫...',
    pinyin: 'wǒ jiào...',
    kazakh: 'Менің атым...',
    usageNote: 'Өз есіміңізді айтқанда қолданылады.',
    category: 'Self introduction'
  },
  {
    id: 's2',
    chinese: '认识你很高兴',
    pinyin: 'rèn shi nǐ hěn gāo xìng',
    kazakh: 'Танысқаныма қуаныштымын',
    usageNote: 'Жаңа адаммен танысқанда айтылады.',
    category: 'Self introduction'
  },
  {
    id: 's3',
    chinese: '我是哈萨克斯坦人',
    pinyin: 'wǒ shì hā sà kè sī tǎn rén',
    kazakh: 'Мен Қазақстаннанмын',
    usageNote: 'Қай елден екеніңізді айтқанда.',
    category: 'Self introduction'
  },
  {
    id: 's4',
    chinese: '我今年二十岁',
    pinyin: 'wǒ jīn nián èr shí suì',
    kazakh: 'Мен биыл жиырмадамын',
    usageNote: 'Өз жасыңызды айту үшін.',
    category: 'Self introduction'
  },
  {
    id: 's5',
    chinese: '我是学生',
    pinyin: 'wǒ shì xué sheng',
    kazakh: 'Мен студентпін',
    usageNote: 'Өз кәсібіңіз не оқуыңыз туралы.',
    category: 'Self introduction'
  },
  {
    id: 's6',
    chinese: '你在哪里工作？',
    pinyin: 'nǐ zài nǎ lǐ gōng zuò?',
    kazakh: 'Сіз қайда жұмыс істейсіз?',
    usageNote: 'Адамның жұмыс орнын сұрағанда.',
    category: 'Self introduction'
  },
  {
    id: 's7',
    chinese: '你多大了？',
    pinyin: 'nǐ duō dà le?',
    kazakh: 'Жасыңыз нешеде?',
    usageNote: 'Ересек адамның жасын сұрағанда.',
    category: 'Self introduction'
  },

  // Travel
  {
    id: 't1',
    chinese: '去机场怎么走？',
    pinyin: 'qù jī chǎng zěn me zǒu?',
    kazakh: 'Әуежайға қалай барамын?',
    usageNote: 'Бағыт-бағдар сұрағанда.',
    category: 'Travel'
  },
  {
    id: 't2',
    chinese: '我要去这个地方',
    pinyin: 'wǒ yào qù zhè ge dì fang',
    kazakh: 'Мен мына жерге барғым келеді',
    usageNote: 'Такси немесе автобуста картаны көрсетіп айтуға болады.',
    category: 'Travel'
  },
  {
    id: 't3',
    chinese: '附近有洗手间吗？',
    pinyin: 'fù jìn yǒu xǐ shǒu jiān ma?',
    kazakh: 'Жақын маңда дәретхана бар ма?',
    usageNote: 'Қоғамдық орындарда керек болады.',
    category: 'Travel'
  },
  {
    id: 't4',
    chinese: '请问，地铁站怎么走？',
    pinyin: 'qǐng wèn, dì tiě zhàn zěn me zǒu?',
    kazakh: 'Кешіріңіз, метро бекетіне қалай баруға болады?',
    usageNote: 'Жол сұрағанда сыпайы түрде.',
    category: 'Travel'
  },
  {
    id: 't5',
    chinese: '请在这儿停',
    pinyin: 'qǐng zài zhèr tíng',
    kazakh: 'Осында тоқтаңызшы',
    usageNote: 'Таксимен кетіп бара жатқанда.',
    category: 'Travel'
  },
  {
    id: 't6',
    chinese: '这个座位有人吗？',
    pinyin: 'zhè ge zuò wèi yǒu rén ma?',
    kazakh: 'Бұл орын бос па?',
    usageNote: 'Пойызда немесе дәмханада орын сұрағанда.',
    category: 'Travel'
  },
  {
    id: 't7',
    chinese: '几点出发？',
    pinyin: 'jǐ diǎn chū fā?',
    kazakh: 'Қашан шығамыз (жолға)?',
    usageNote: 'Уақытты нақтылау үшін.',
    category: 'Travel'
  },
  {
    id: 't8',
    chinese: '我要买一张票',
    pinyin: 'wǒ yào mǎi yì zhāng piào',
    kazakh: 'Маған бір билет керек',
    usageNote: 'Билет сатып алғанда.',
    category: 'Travel'
  },

  // Shopping
  {
    id: 'sh1',
    chinese: '这个多少钱？',
    pinyin: 'zhè ge duō shao qián?',
    kazakh: 'Бұл қанша тұрады?',
    usageNote: 'Бағасын сұрағанда.',
    category: 'Shopping'
  },
  {
    id: 'sh2',
    chinese: '太贵了',
    pinyin: 'tài guì le',
    kazakh: 'Тым қымбат',
    usageNote: 'Саудаласқанда жиі айтылады.',
    category: 'Shopping'
  },
  {
    id: 'sh3',
    chinese: '便宜一点，可以吗？',
    pinyin: 'pián yi yì diǎn, kě yǐ ma?',
    kazakh: 'Кішкене арзандата аласыз ба?',
    usageNote: 'Саудаласу үшін сұрақ.',
    category: 'Shopping'
  },
  {
    id: 'sh4',
    chinese: '我要这个',
    pinyin: 'wǒ yào zhè ge',
    kazakh: 'Маған мынау керек',
    usageNote: 'Затты таңдап, көрсеткенде.',
    category: 'Shopping'
  },
  {
    id: 'sh5',
    chinese: '有其他的颜色吗？',
    pinyin: 'yǒu qí tā de yán sè ma?',
    kazakh: 'Басқа түсі бар ма?',
    usageNote: 'Киім немесе зат таңдағанда.',
    category: 'Shopping'
  },
  {
    id: 'sh6',
    chinese: '可以试穿吗？',
    pinyin: 'kě yǐ shì chuān ma?',
    kazakh: 'Киіп көруге бола ма?',
    usageNote: 'Киім дүкенінде сұрайды.',
    category: 'Shopping'
  },
  {
    id: 'sh7',
    chinese: '买单',
    pinyin: 'mǎi dān',
    kazakh: 'Есептесіңізші',
    usageNote: 'Дәмханада немесе дүкенде төлем жасау үшін.',
    category: 'Shopping'
  },

  // Business
  {
    id: 'b1',
    chinese: '这是我的名片',
    pinyin: 'zhè shì wǒ de míng piàn',
    kazakh: 'Бұл менің визиткам',
    usageNote: 'Іскери кездесуде визитка бергенде.',
    category: 'Business'
  },
  {
    id: 'b2',
    chinese: '合作愉快',
    pinyin: 'hé zuò yú kuài',
    kazakh: 'Бірге жұмыс істеуге қуаныштымын',
    usageNote: 'Келісім жасасқаннан кейін немесе қоштасқанда.',
    category: 'Business'
  },
  {
    id: 'b3',
    chinese: '请发邮件给我',
    pinyin: 'qǐng fā yóu jiàn gěi wǒ',
    kazakh: 'Маған электронды пошта арқылы жіберіңізші',
    usageNote: 'Құжатты поштаға сұрағанда.',
    category: 'Business'
  },
  {
    id: 'b4',
    chinese: '我们在哪里开会？',
    pinyin: 'wǒ men zài nǎ lǐ kāi huì?',
    kazakh: 'Біз қайда жиналыс өткіземіз?',
    usageNote: 'Жиналыс орнын нақтылау.',
    category: 'Business'
  },
  {
    id: 'b5',
    chinese: '我同意你的看法',
    pinyin: 'wǒ tóng yì nǐ de kàn fǎ',
    kazakh: 'Мен сіздің пікіріңізбен келісемін',
    usageNote: 'Келісім білдіру үшін.',
    category: 'Business'
  },
  {
    id: 'b6',
    chinese: '请等一下',
    pinyin: 'qǐng děng yí xià',
    kazakh: 'Кішкене күте тұрыңызшы',
    usageNote: 'Уақыт сұрау немесе күттіру.',
    category: 'Business'
  },
  {
    id: 'b7',
    chinese: '老板',
    pinyin: 'lǎo bǎn',
    kazakh: 'Бастық / Қожайын',
    usageNote: 'Жұмыс берушіге немесе дүкен иесіне қаратып айту.',
    category: 'Business'
  },

  // Study
  {
    id: 'st1',
    chinese: '我不懂',
    pinyin: 'wǒ bù dǒng',
    kazakh: 'Мен түсінбеймін',
    usageNote: 'Бірдеңе түсініксіз болғанда.',
    category: 'Study'
  },
  {
    id: 'st2',
    chinese: '请慢一点说',
    pinyin: 'qǐng màn yì diǎn shuō',
    kazakh: 'Ақырын сөйлеңізші',
    usageNote: 'Қытайша тез сөйлегенде сұрайсыз.',
    category: 'Study'
  },
  {
    id: 'st3',
    chinese: '这个用汉语怎么说？',
    pinyin: 'zhè ge yòng hàn yǔ zěn me shuō?',
    kazakh: 'Бұны қытайша қалай айтады?',
    usageNote: 'Жаңа сөз сұрағанда.',
    category: 'Study'
  },
  {
    id: 'st4',
    chinese: '什么意思？',
    pinyin: 'shén me yì si?',
    kazakh: 'Қандай мағына береді?',
    usageNote: 'Сөздің мағынасын сұрағанда.',
    category: 'Study'
  },
  {
    id: 'st5',
    chinese: '请再写一遍',
    pinyin: 'qǐng zài xiě yí biàn',
    kazakh: 'Тағы бір рет жазыңызшы',
    usageNote: 'Иероглифті қайта жазуды өтінгенде.',
    category: 'Study'
  },
  {
    id: 'st6',
    chinese: '我的汉语不太好',
    pinyin: 'wǒ de hàn yǔ bú tài hǎo',
    kazakh: 'Менің қытайшам онша жақсы емес',
    usageNote: 'Тіл деңгейіңізді ескерткенде.',
    category: 'Study'
  },
  {
    id: 'st7',
    chinese: '老师',
    pinyin: 'lǎo shī',
    kazakh: 'Мұғалім',
    usageNote: 'Оқытушыға қаратып айтылатын сөз.',
    category: 'Study'
  },

  // Daily life
  {
    id: 'd1',
    chinese: '谢谢',
    pinyin: 'xiè xie',
    kazakh: 'Рақмет',
    usageNote: 'Алғыс айтудың ең көп таралған түрі.',
    category: 'Daily life'
  },
  {
    id: 'd2',
    chinese: '不客气',
    pinyin: 'bú kè qi',
    kazakh: 'Оқасы жоқ',
    usageNote: '«Рақметке» жауап ретінде.',
    category: 'Daily life'
  },
  {
    id: 'd3',
    chinese: '对不起',
    pinyin: 'duì bu qǐ',
    kazakh: 'Кешіріңіз',
    usageNote: 'Қателік жасағанда не кешірім сұрағанда.',
    category: 'Daily life'
  },
  {
    id: 'd4',
    chinese: '没关系',
    pinyin: 'méi guān xi',
    kazakh: 'Ештеңе етпейді',
    usageNote: '«Кешіріңізге» жауап ретінде.',
    category: 'Daily life'
  },
  {
    id: 'd5',
    chinese: '现在几点？',
    pinyin: 'xiàn zài jǐ diǎn?',
    kazakh: 'Қазір сағат қанша?',
    usageNote: 'Уақытты сұрағанда.',
    category: 'Daily life'
  },
  {
    id: 'd6',
    chinese: '我饿了',
    pinyin: 'wǒ è le',
    kazakh: 'Мен қарным ашты',
    usageNote: 'Тамақ жегіңіз келгенде.',
    category: 'Daily life'
  },
  {
    id: 'd7',
    chinese: '好吃',
    pinyin: 'hǎo chī',
    kazakh: 'Дәмді',
    usageNote: 'Тамақты мақтау үшін.',
    category: 'Daily life'
  }
];
