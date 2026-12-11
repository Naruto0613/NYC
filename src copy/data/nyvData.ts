import type {
  DecisionPulseQuestion,
  NewsItem,
  PolicyBill,
  RegionalAnalyticsSet,
  ReportItem,
  SurveyItem,
  YouthHubItem,
  YouthHubSubcategoryGuide,
  YouthOrganization,
  YouthVoiceOption,
} from '../types/portal';

export const HERO_SLIDES: NewsItem[] = [
  {
    id: 'hero-1',
    category: 'national',
    categoryLabel: { mn: 'УИХ · ЦХИХХЯ · 2026', en: 'Parliament · 2026' },
    title: {
      mn: 'Нийгмийн сүлжээнд хүүхдийн оролцоог зохицуулах хуулийн төслийг хэлэлцэхийг дэмжлээ',
      en: 'Parliament advances 2026 draft law regulating minor participation on social media',
    },
    summary: {
      mn: '2026 оны 10-р сарын сүүлчээр УИХ-ын чуулганд оролцсон гишүүдийн 80.4 хувийн саналаар төслийг анхны хэлэлцүүлэгт шилжүүллээ.',
      en: 'In late October 2026, 80.4% of voting MPs approved debating the bill protecting under-16s and under-13s online.',
    },
    body: [
      {
        mn: 'Цахим хөгжил, инновац, харилцаа холбооны яамнаас боловсруулж d.parliament.mn системд нийтэлсэн хуулийн төслийг УИХ-ын 2026 оны намрын чуулганаар хэлэлцэж эхлэв.',
        en: 'Drafted by the Ministry of Digital Development, Innovation and Communications and published on d.parliament.mn, the bill entered parliamentary committee reading in late October 2026.',
      },
      {
        mn: 'Төсөлд 13 хүртэлх насны хүүхэд сошиал платформд бүртгүүлэхийг хязгаарлах, 13–16 насны хүүхдийг эцэг эх, асран хамгаалагчийн зөвшөөрөл ба насны аюулгүй тохиргоотой ашиглах зохицуулалтыг тусгажээ.',
        en: 'Key provisions include restricting social network accounts for children under 13 and requiring guardian consent and age-safe controls for ages 13–16.',
      },
    ],
    publishedAt: '2026.10.29',
    imageUrl: '/src/assets/images/nyv_hero_forum_1796134360031.jpg',
    author: { mn: 'd.parliament.mn · УИХ', en: 'd.parliament.mn · Parliament' },
    readMinutes: 4,
    featured: true,
  },
  {
    id: 'hero-2',
    category: 'education',
    categoryLabel: { mn: 'Боловсрол ба Тэтгэлэг', en: 'Education & Scholarships' },
    title: {
      mn: 'БНХАУ-ын Засгийн газрын 2026–2027 оны тэтгэлэгт CSCA шалгалтын шинэ шаардлага мөрдөгдөж байна',
      en: '2026–2027 Chinese Government Scholarship (CSC) allocates 220 seats for Mongolia',
    },
    summary: {
      mn: 'Монгол Улсын иргэдэд нийт 220 тэтгэлгийн орон тоо (82 шинэ: 46 бакалавр, 36 магистр/доктор) хуваарилагдаж, бакалаврт CSCA шалгалт шаардаж байна.',
      en: '220 total slots (138 continuing and 82 new seats: 46 bachelor, 36 graduate) open with mandatory CSCA assessment for undergraduate applicants.',
    },
    body: [
      {
        mn: 'Боловсролын яам болон БНХАУ-ын тэтгэлгийн зөвлөлийн хамтарсан хөтөлбөрийн хүрээнд 2026–2027 оны хичээлийн жилд нийт 220 оюутанд тэтгэлэг олгоно.',
        en: 'Administered jointly via scholarship.esis.edu.mn and CSC, 220 slots cover continuing and newly admitted Mongolian scholars.',
      },
    ],
    publishedAt: '2026.02.18',
    imageUrl: '/src/assets/images/nyv_hero_library_1796134360258.jpg',
    author: { mn: 'Боловсролын яам · esis.edu.mn', en: 'Ministry of Education' },
    readMinutes: 3,
    featured: true,
  },
  {
    id: 'hero-3',
    category: 'youth',
    categoryLabel: { mn: 'Залуучуудын стратеги', en: 'Youth Strategy 2026–2030' },
    title: {
      mn: '“Залуучуудын хөгжлийг дэмжих стратеги (2026–2030)” ба 7 тулгуур чиглэл',
      en: 'Mongolia’s Youth Development Strategy (2026–2030) sets 7 strategic pillars',
    },
    summary: {
      mn: 'ССАЖЗЯ-наас боловсруулсан стратегиар Дэлхийн Залуучуудын Хөгжлийн Индексийн 0.770 (61-р байр) үзүүлэлтийг эхний 56-д хүргэх зорилт тавив.',
      en: 'With youth (15–34) making up ~29% of Mongolia’s population, the strategy builds on a 0.770 Global YDI score (61st/181) to enter the global top 56.',
    },
    body: [
      {
        mn: 'Соёл, спорт, аялал жуулчлал, залуучуудын яамны стратегид боловсрол, хөдөлмөр эрхлэлт, эрүүл мэнд, иргэний оролцоо зэрэг 7 үндсэн чиглэлийг тусгасан.',
        en: 'Structured around 7 core pillars across education, decent youth jobs, civic voice, health, and digital inclusion.',
      },
    ],
    publishedAt: '2026.03.10',
    imageUrl: '/src/assets/images/nyv_news_regions_1796134361713.jpg',
    author: { mn: 'ССАЖЗЯ · UNFPA Mongolia', en: 'MOCSTY · UNFPA Mongolia' },
    readMinutes: 4,
    featured: true,
  },
];

export const WEEKLY_FEATURED_NEWS: NewsItem = {
  id: 'weekly-1',
  category: 'society',
  categoryLabel: { mn: 'Сайн дурын стандарт', en: 'Volunteering Standard' },
  title: {
    mn: 'ССАЖЗЯ, UNFPA ба Монголын Сайн Дурынхны Төв “Volunteer+Plus” үндэсний стандартыг хэлэлцэв',
    en: 'MOCSTY, UNFPA & Volunteer Center advance Mongolia’s common Volunteering Standard',
  },
  summary: {
    mn: 'Сайн дурын ажилтны нийтлэг шаардлага, хамгаалалт болон оролцооны үнэлгээний тогтолцоог бүрдүүлэх үндэсний хэлэлцүүлэг өрнөв.',
    en: 'National consultations established aligned safeguards, recognition, and competency benchmarks under the Volunteer+Plus initiative.',
  },
  body: [
    {
      mn: 'Монголын Сайн Дурынхны Төв (volunteers.mn) болон НҮБ-ын Хүн амын сан (UNFPA) хамтран залуучуудын сайн дурын оролцоог бүртгэх, хүлээн зөвшөөрөх нийтлэг жишгийг боловсруулж байна.',
      en: 'The Mongolian Volunteer Center (volunteers.mn) and UNFPA Mongolia are formalizing national volunteer recognition and protection guidelines.',
    },
  ],
  publishedAt: '2026.04.12',
  imageUrl: '/src/assets/images/nyv_weekly_spotlight_1796134360548.jpg',
  author: { mn: 'volunteers.mn · ССАЖЗЯ', en: 'volunteers.mn · MOCSTY' },
  readMinutes: 3,
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    category: 'national',
    categoryLabel: { mn: 'Хууль, тогтоомж', en: 'Legislation' },
    title: {
      mn: 'Нийгмийн сүлжээнд хүүхдийн оролцоог зохицуулах хуулийн төсөл УИХ-аар хэлэлцэгдэж байна',
      en: 'Parliament advances draft law regulating under-16 and under-13 social media access',
    },
    summary: {
      mn: '2026 оны 10-р сард УИХ-ын чуулганы олонх 80.4%-иар хэлэлцэхийг дэмжиж, Байнгын хороонд шилжүүлэв.',
      en: 'Approved for floor debate by 80.4% of voting MPs in late October 2026 and referred to Standing Committee.',
    },
    body: [
      {
        mn: 'Хуулийн төслийн бүрэн эх болон олон нийтийн саналыг d.parliament.mn цахим хуудсаар хүлээн авч байна.',
        en: 'The bill text and public comment period are hosted directly on Parliament’s official consultation portal d.parliament.mn.',
      },
    ],
    publishedAt: '2026.10.29',
    imageUrl: '/src/assets/images/nyv_hero_forum_1796134360031.jpg',
    author: { mn: 'd.parliament.mn', en: 'd.parliament.mn' },
    readMinutes: 4,
  },
  {
    id: 'news-2',
    category: 'education',
    categoryLabel: { mn: 'Боловсрол', en: 'Education' },
    title: {
      mn: '“Ерөнхийлөгчийн илгээлт – 2100” тэтгэлэгт 1,300 гаруй залуус хамрагдаж, эхний төгсөгчид ирж байна',
      en: 'President’s Send-Off 2100 scholarship surpasses 1,300 enrolled fellows globally',
    },
    summary: {
      mn: 'Сум, дүүрэг бүрээс ЭЕШ-аар тэргүүлсэн сурагчид МУИС, ШУТИС-д бэлтгэгдэж дэлхийн их сургуулиудад суралцаж байна.',
      en: 'Top national exam graduates from every soum and UB khoroo prepare locally before transferring to universities worldwide.',
    },
    body: [
      {
        mn: 'Монгол Улсын Ерөнхийлөгчийн санаачилсан “Илгээлт-2100” хөтөлбөрийн хүрээнд 1,300+ оюутан АНУ, ХБНГУ, Франц, Турк, Япон, Хятад зэрэг улсад суралцаж, эхний төгсөгчид аймаг орон нутагтаа ажиллаж эхэллээ.',
        en: 'Over 1,300 scholars have entered international degree tracks across Europe, North America, and Asia under the initiative.',
      },
    ],
    publishedAt: '2026.05.14',
    imageUrl: '/src/assets/images/nyv_news_digital_1796134362424.jpg',
    author: { mn: 'president.mn · БЗС', en: 'president.mn' },
    readMinutes: 3,
  },
  {
    id: 'news-3',
    category: 'youth',
    categoryLabel: { mn: 'Тэтгэлэг', en: 'Scholarships' },
    title: {
      mn: '“Оюу толгой” дотоодын тэтгэлэг 15 дахь жилдээ зарлагдаж, 1,500 гаруй оюутныг дэмжжээ',
      en: 'Oyu Tolgoi Domestic Scholarship enters 15th year, supporting 1,500+ students',
    },
    summary: {
      mn: 'Инженерчлэл, уул уурхай, геологи, байгаль орчин, дата шинжилгээний чиглэлээр сургалтын төлбөр ба сарын тэтгэлэг олгодог.',
      en: 'Covers full domestic tuition, monthly living stipends, and rural dormitory housing for STEM and mining majors.',
    },
    body: [
      {
        mn: '2011 оноос хойш тасралтгүй хэрэгжиж буй уг хөтөлбөр нь орон нутгийн оюутнуудад дотуур байр болон бүрэн төлбөрийн дэмжлэг үзүүлж байна.',
        en: 'Running since 2011 via ot.mn, the program prioritizes rural applicants and accredited technical faculties.',
      },
    ],
    publishedAt: '2026.09.18',
    imageUrl: '/src/assets/images/nyv_news_regions_1796134361713.jpg',
    author: { mn: 'ot.mn', en: 'Oyu Tolgoi' },
    readMinutes: 3,
  },
];

export const SURVEYS: SurveyItem[] = [
  {
    id: 'survey-education',
    title: {
      mn: 'Монголын залуучуудын боловсролын орчин',
      en: 'Educational Environment for Mongolian Youth',
    },
    description: {
      mn: 'Боловсролын ерөнхий хууль (2023)-ийн хэрэгжилт, их дээд сургуулийн сургалтын чанар, тэтгэлэг болон орон нутгийн хүртээмжийн санал.',
      en: 'Youth feedback on the 2023 General Education Law implementation, university readiness, scholarships, and regional school access.',
    },
    targetAudience: { mn: '15–29 насны суралцагчид', en: 'Students aged 15–29' },
    participantsCount: 0,
    closingDate: '2026.12.20',
    status: 'open',
    questions: [
      {
        id: 'q1',
        prompt: {
          mn: 'Таны суралцаж буй эсвэл төгссөн сургалтын хөтөлбөр хөдөлмөрийн зах зээлийн шаардлагад хэр нийцэж байна вэ?',
          en: 'How well does your educational curriculum align with current labor market needs?',
        },
        type: 'single',
        required: true,
        options: [
          { id: 'very_well', label: { mn: 'Бүрэн нийцдэг', en: 'Very well aligned' } },
          { id: 'moderate', label: { mn: 'Дунд зэрэг нийцдэг', en: 'Moderately aligned' } },
          { id: 'weak', label: { mn: 'Шинэчлэх шаардлагатай', en: 'Needs significant reform' } },
        ],
      },
      {
        id: 'q2',
        prompt: {
          mn: 'Боловсролын салбарт хамгийн түрүүнд шийдвэрлэх шаардлагатай асуудал юу вэ?',
          en: 'Which issue requires the highest priority reform in education?',
        },
        type: 'single',
        required: true,
        options: [
          { id: 'practice', label: { mn: 'Дадлага ба ур чадварын сургалт', en: 'Practical & applied skills' } },
          { id: 'access', label: { mn: 'Орон нутгийн сургалтын чанар', en: 'Regional school quality' } },
          { id: 'tuition', label: { mn: 'Сургалтын төлбөр ба тэтгэлэг', en: 'Tuition & scholarships' } },
        ],
      },
      {
        id: 'q3',
        prompt: {
          mn: 'Нэмэлт санал эсвэл зөвлөмж (заавал биш)',
          en: 'Additional comments or recommendations (optional)',
        },
        type: 'text',
        required: false,
      },
    ],
  },
  {
    id: 'survey-employment',
    title: {
      mn: 'Залуучуудын хөдөлмөр эрхлэлтийн нөхцөл',
      en: 'Youth Employment & Career Conditions',
    },
    description: {
      mn: 'Анхны ажлын байр, Хөдөлмөрийн тухай хуулийн 15–17 насны заалтын хэрэгжилт, цалинтай дадлага ба ур чадварын эрэлт.',
      en: 'Assessing first-job placement, Labor Law Art. 142–144 youth work terms, internships, and regional wage conditions.',
    },
    targetAudience: { mn: '18–34 насны залуучууд', en: 'Youth aged 18–34' },
    participantsCount: 0,
    closingDate: '2026.12.15',
    status: 'closing_soon',
    questions: [
      {
        id: 'q1',
        prompt: {
          mn: 'Ажлын байр хайхад тулгардаг гол бэрхшээл юу вэ?',
          en: 'What is the primary barrier when seeking employment?',
        },
        type: 'single',
        required: true,
        options: [
          { id: 'experience', label: { mn: 'Ажлын туршлага шаардах байдал', en: 'Prior experience requirements' } },
          { id: 'salary', label: { mn: 'Цалин хөлс, нийгмийн баталгаа', en: 'Compensation & benefits' } },
          { id: 'region', label: { mn: 'Орон нутагт ажлын байр хомс', en: 'Limited regional opportunities' } },
        ],
      },
      {
        id: 'q2',
        prompt: {
          mn: 'Төрөөс ямар дэмжлэг хамгийн үр дүнтэй байх вэ?',
          en: 'Which public policy measure would be most effective?',
        },
        type: 'single',
        required: true,
        options: [
          { id: 'paid_intern', label: { mn: 'Цалинтай дадлагын хөтөлбөр', en: 'Funded internship programs' } },
          { id: 'startup_loan', label: { mn: 'Залуучуудын хөнгөлөлттэй зээл', en: 'Low-interest youth business credit' } },
          { id: 'career_center', label: { mn: 'Ажил мэргэжлийн зуучлал', en: 'Career placement centers' } },
        ],
      },
    ],
  },
  {
    id: 'survey-digital',
    title: {
      mn: 'Өсвөр үеийн цахим орчин ба нийгмийн сүлжээний зохицуулалт',
      en: 'Youth Digital Safety & Social Media Regulation',
    },
    description: {
      mn: '2026 оны Нийгмийн сүлжээнд хүүхдийн оролцоог зохицуулах хуулийн төсөл, кибер аюулгүй байдал ба E-Mongolia хүртээмжийн үнэлгээ.',
      en: 'Evaluating the 2026 draft bill on minor social media access, digital privacy, and e-governance service usability.',
    },
    targetAudience: { mn: '15–34 насны бүх оролцогчид', en: 'All youth aged 15–34' },
    participantsCount: 0,
    closingDate: '2026.12.28',
    status: 'open',
    questions: [
      {
        id: 'q1',
        prompt: {
          mn: '13–16 насны хүүхдийн сошиал сүлжээ ашиглалтад эцэг эхийн зөвшөөрөл ба насны хязгаарлалт тогтоох хуулийн төслийг хэрхэн дүгнэж байна вэ?',
          en: 'How do you view the 2026 draft law setting under-13 restrictions and guardian consent for ages 13–16 on social media?',
        },
        type: 'single',
        required: true,
        options: [
          { id: 'support_protect', label: { mn: 'Хүүхэд хамгаалалд хэрэгтэй тул дэмжинэ', en: 'Support — protects minors online' } },
          { id: 'educate_first', label: { mn: 'Хориглохоос илүү дижитал боловсрол чухал', en: 'Prefer digital literacy over strict bans' } },
          { id: 'uncertain', label: { mn: 'Хэрэгжүүлэх механизм тодорхой бус', en: 'Uncertain about age-verification enforcement' } },
        ],
      },
      {
        id: 'q2',
        prompt: {
          mn: 'Дижитал орчинд хамгийн их хэрэгцээтэй ур чадвар юу вэ?',
          en: 'Which digital capability is most needed today?',
        },
        type: 'single',
        required: true,
        options: [
          { id: 'data', label: { mn: 'Өгөгдөл шинжилгээ ба AI', en: 'Data literacy & AI tools' } },
          { id: 'cyber', label: { mn: 'Кибер аюулгүй байдал', en: 'Cybersecurity awareness' } },
          { id: 'remote', label: { mn: 'Алсын зайнаас ажиллах ур чадвар', en: 'Remote work readiness' } },
        ],
      },
    ],
  },
  {
    id: 'survey-participation',
    title: {
      mn: 'Залуучуудын нийгмийн оролцоо ба Залуучуудын хөгжлийн стратеги',
      en: 'Youth Civic Participation & 2026–2030 Strategy',
    },
    description: {
      mn: 'd.parliament.mn цахим өргөдөл, орон нутгийн шийдвэр гаргалт болон ССАЖЗЯ-ны 2026–2030 стратегийн хэрэгцээ.',
      en: 'Preferences for participating via d.parliament.mn petitions, volunteer standards, and local youth councils.',
    },
    targetAudience: { mn: '16–34 насны иргэд', en: 'Citizens aged 16–34' },
    participantsCount: 0,
    closingDate: '2026.12.30',
    status: 'open',
    questions: [
      {
        id: 'q1',
        prompt: {
          mn: 'Та хууль, орон нутгийн бодлогын хэлэлцүүлэгт ямар сувгаар оролцохыг илүүд үздэг вэ?',
          en: 'Which channel do you prefer for participating in legislative and local policy consultations?',
        },
        type: 'single',
        required: true,
        options: [
          { id: 'digital_portal', label: { mn: 'd.parliament.mn цахим систем', en: 'd.parliament.mn public portal' } },
          { id: 'open_forum', label: { mn: 'Нээлттэй хэлэлцүүлэг, уулзалт', en: 'In-person town halls' } },
          { id: 'council', label: { mn: 'Залуучуудын байгууллагаар дамжуулан', en: 'Via youth organizations' } },
        ],
      },
    ],
  },
  {
    id: 'survey-environment',
    title: {
      mn: 'Байгаль орчин ба эрчим хүчний шилжилтийн талаарх залуучуудын үзэл бодол',
      en: 'Youth Perspectives on Environment & Energy Transition',
    },
    description: {
      mn: 'Агаарын бохирдол, цөлжилт, усны нөөц болон UNDP 2024 Хүний хөгжлийн илтгэлд хөндөгдсөн ногоон шилжилтийн санал.',
      en: 'Gathering youth views on urban air quality, pasture resilience, and equitable energy transition.',
    },
    targetAudience: { mn: '15–34 насны залуучууд', en: 'Youth aged 15–34' },
    participantsCount: 0,
    closingDate: '2026.12.22',
    status: 'open',
    questions: [
      {
        id: 'q1',
        prompt: {
          mn: 'Монгол Улсын байгаль орчны хамгийн тулгамдсан сорилт аль нь вэ?',
          en: 'What is Mongolia’s most urgent environmental challenge?',
        },
        type: 'single',
        required: true,
        options: [
          { id: 'air', label: { mn: 'Агаар, хөрсний бохирдол', en: 'Air & soil pollution' } },
          { id: 'pasture', label: { mn: 'Бэлчээрийн доройтол, цөлжилт', en: 'Pasture degradation & desertification' } },
          { id: 'waste', label: { mn: 'Хог хаягдлын дахин боловсруулалт', en: 'Waste management & recycling' } },
        ],
      },
    ],
  },
];

export const YOUTH_VOICE_OPTIONS: YouthVoiceOption[] = [
  {
    id: 'education',
    label: { mn: 'Боловсрол', en: 'Education' },
    votes: 0,
    color: '#B72429',
  },
  {
    id: 'employment',
    label: { mn: 'Хөдөлмөр эрхлэлт', en: 'Employment' },
    votes: 0,
    color: '#000000',
  },
  {
    id: 'participation',
    label: { mn: 'Нийгмийн оролцоо', en: 'Civic Participation' },
    votes: 0,
    color: '#7D181C',
  },
  {
    id: 'environment',
    label: { mn: 'Байгаль орчин', en: 'Environment' },
    votes: 0,
    color: '#667085',
  },
  {
    id: 'other',
    label: { mn: 'Бусад', en: 'Other' },
    votes: 0,
    color: '#D4BE98',
  },
];

export const BASE_ANALYTICS: RegionalAnalyticsSet = {
  kpis: {
    participants: 0,
    completedSurveys: 0,
    representedProvinces: 0,
    researchReports: 4,
  },
  ageDistribution: [
    { group: '15–19', share: 0 },
    { group: '20–24', share: 0 },
    { group: '25–29', share: 0 },
    { group: '30–34', share: 0 },
  ],
  regionalDistribution: [
    { name: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' }, participants: 0, share: 0 },
    { name: { mn: 'Төвийн бүс', en: 'Central Region' }, participants: 0, share: 0 },
    { name: { mn: 'Хангайн бүс', en: 'Khangai Region' }, participants: 0, share: 0 },
    { name: { mn: 'Баруун бүс', en: 'Western Region' }, participants: 0, share: 0 },
    { name: { mn: 'Зүүн бүс', en: 'Eastern Region' }, participants: 0, share: 0 },
  ],
  educationStats: [
    { name: { mn: 'Дээд боловсрол', en: 'Higher Education' }, value: 0, color: '#B72429' },
    { name: { mn: 'Оюутан / Суралцагч', en: 'Currently Enrolled' }, value: 0, color: '#000000' },
    { name: { mn: 'МСҮТ / Мэргэжлийн', en: 'Vocational / TVET' }, value: 0, color: '#667085' },
    { name: { mn: 'Бүрэн дунд ба бусад', en: 'Secondary & Other' }, value: 0, color: '#D4BE98' },
  ],
  youthPriorities: [
    { topic: { mn: 'Боловсрол ба тэгш хүртээмж', en: 'Education & equal access' }, percent: 0 },
    { topic: { mn: 'Чанартай ажлын байр ба цалин', en: 'Quality jobs & employment' }, percent: 0 },
    { topic: { mn: 'Иргэний шийдвэр гаргалтын оролцоо', en: 'Civic decision-making voice' }, percent: 0 },
    { topic: { mn: 'Байгаль орчин ба цэвэр агаар', en: 'Clean air & environment' }, percent: 0 },
    { topic: { mn: 'Залуучуудын бусад санаачилга', en: 'Other youth priorities' }, percent: 0 },
  ],
  participationTrends: [
    { month: '07 сар', responses: 0 },
    { month: '08 сар', responses: 0 },
    { month: '09 сар', responses: 0 },
    { month: '10 сар', responses: 0 },
    { month: '11 сар', responses: 0 },
    { month: '12 сар', responses: 0 },
  ],
};

export const REPORTS: ReportItem[] = [
  {
    id: 'report-youth-strategy-2030',
    code: 'ССАЖЗЯ · 2026–2030',
    title: {
      mn: 'Залуучуудын хөгжлийг дэмжих стратеги (2026–2030)',
      en: 'Youth Development Support Strategy (2026–2030)',
    },
    publisher: {
      mn: 'Соёл, спорт, аялал жуулчлал, залуучуудын яам (ССАЖЗЯ)',
      en: 'Ministry of Culture, Sports, Tourism and Youth (MOCSTY)',
    },
    publishedAt: '2025',
    summary: {
      mn: 'Монгол Улсын хүн амын ~29 хувийг эзэлж буй 15–34 насны залуучуудын Дэлхийн Залуучуудын Хөгжлийн Индексийн 0.770 (181 орноос 61-р байр) үзүүлэлтийг ахиулах 7 тулгуур зорилт бүхий үндэсний стратеги.',
      en: 'National 7-pillar policy framework targeting youth aged 15–34 (~29% of population), aiming to advance Mongolia’s Global Youth Development Index score of 0.770 (61st of 181 countries) into the global top 56.',
    },
    keyFindings: [
      {
        mn: 'Монгол Улс 2023 оны Дэлхийн Залуучуудын Хөгжлийн Индексээр 0.770 оноотой 181 орноос 61-р байрт эрэмбэлэгдсэн (өндөр хөгжлийн ангилал).',
        en: 'Mongolia ranked 61st of 181 nations globally with a 0.770 Global YDI score, entering the high-development category.',
      },
      {
        mn: 'Боловсрол, хөдөлмөр эрхлэлт, эрүүл мэнд, иргэний болон дижитал оролцоо зэрэг 7 үндсэн чиглэлээр 2030 онд дэлхийн эхний 56-д багтах зорилттой.',
        en: 'Defines 7 strategic pillars across jobs, skills, health, civic participation, and digital access toward a top-56 global rank by 2030.',
      },
    ],
    sourceUrl: 'https://mocsty.gov.mn/',
    sourceLabel: { mn: 'ССАЖЗЯ албан ёсны сайт', en: 'MOCSTY Official Portal' },
    coverImageUrl: '/src/assets/images/nyv_report_cover_1796134362279.jpg',
    accentVariant: 'red',
  },
  {
    id: 'report-unfpa-ysa',
    code: 'UNFPA · ССАЖЗЯ',
    title: {
      mn: 'Монгол Улсын Залуучуудын нөхцөл байдлын шинжилгээ (Youth Situation Analysis)',
      en: 'Youth Situation Analysis — Mongolia',
    },
    publisher: {
      mn: 'НҮБ-ын Хүн амын сан (UNFPA Mongolia) · ССАЖЗЯ',
      en: 'UNFPA Mongolia · MOCSTY',
    },
    publishedAt: '2025',
    summary: {
      mn: '15–34 насны залуучуудын хөдөлмөрийн зах зээлийн шилжилт, хот-хөдөөгийн ялгаа, эрүүл мэнд ба оролцооны бодит өгөгдөлд тулгуурласан үнэлгээ.',
      en: 'Comprehensive evidence review of youth school-to-work transitions, regional disparities, wellbeing, and civic participation across Mongolia.',
    },
    keyFindings: [
      {
        mn: 'Залуучуудын хөгжлийн хууль тогтоомжийг орон нутгийн түвшинд нэгдсэн стандарт, санхүүжилттэй хэрэгжүүлэх шаардлагыг тодорхойлсон.',
        en: 'Highlights the need for consistent regional youth budget execution and standardized provincial youth center services.',
      },
      {
        mn: 'Хөдөө орон нутаг болон хотын залуучуудын цалин, анхны ажлын байр олох боломжийн зөрүүг бууруулах бодлогын зөвлөмж гаргасан.',
        en: 'Recommends targeted career transition and skills support for rural and NEET (not in employment, education, or training) youth.',
      },
    ],
    sourceUrl: 'https://mongolia.unfpa.org/',
    sourceLabel: { mn: 'UNFPA Mongolia судалгааны сан', en: 'UNFPA Mongolia Publications' },
    accentVariant: 'black',
  },
  {
    id: 'report-undp-nhdr-2024',
    code: 'UNDP · NHDR-7',
    title: {
      mn: 'Хүний хөгжлийн үндэсний илтгэл 2024: Тэгш, хүртээмжтэй эрчим хүчний шилжилт',
      en: 'Mongolia National Human Development Report 2024: Inclusive Energy Transition',
    },
    publisher: {
      mn: 'НҮБ-ын Хөгжлийн Хөтөлбөр (UNDP Mongolia)',
      en: 'United Nations Development Programme (UNDP Mongolia)',
    },
    publishedAt: '2024',
    summary: {
      mn: 'Монгол Улсын 7 дахь удаагийн Хүний хөгжлийн үндэсний илтгэл: ногоон шилжилт, ядуурал (27.1% орчим), эрчим хүчний хүртээмж ба залуу үеийн ур чадварын шинэ эрэлт.',
      en: 'Mongolia’s 7th National Human Development Report examining green energy transition, poverty context (~27.1%), clean heating, and future workforce skills.',
    },
    keyFindings: [
      {
        mn: 'Эрчим хүчний ногоон шилжилтийг шударга хэрэгжүүлэхийн тулд эмзэг өрхүүд болон залуу ажиллах хүчийг шинэ ур чадварт сургах шаардлагатайг онцолсон.',
        en: 'Emphasizes targeted reskilling and green employment pathways for youth alongside clean household energy access.',
      },
    ],
    sourceUrl: 'https://www.undp.org/mongolia',
    sourceLabel: { mn: 'UNDP Mongolia илтгэлүүд', en: 'UNDP Mongolia Reports' },
    accentVariant: 'cream',
  },
  {
    id: 'report-nso-1212',
    code: 'ҮСХ · 1212.MN',
    title: {
      mn: 'Монгол Улсын хүн ам, боловсрол, хөдөлмөрийн үндэсний статистик',
      en: 'Mongolia National Population, Education & Labor Open Statistics',
    },
    publisher: {
      mn: 'Үндэсний Статистикийн Хороо (1212.mn)',
      en: 'National Statistics Office of Mongolia (1212.mn)',
    },
    publishedAt: '2026',
    summary: {
      mn: 'Хүн амын насны бүтэц, боловсролын хамран сургалт, ажиллах хүч ба ажилгүйдлийн түвшний албан ёсны нээлттэй статистик мэдээллийн нэгдсэн сан.',
      en: 'Official statistical open-data portal covering population demographics, school enrollment, graduate statistics, and youth labor force indicators.',
    },
    keyFindings: [
      {
        mn: '15–34 насны хүн амын эзлэх хувь, аймаг тус бүрийн боловсрол ба ажилгүйдлийн статистикийг улирал тутам шинэчлэн нийтэлдэг.',
        en: 'Publishes quarterly verified demographic, educational attainment, and regional labor indicators across all 21 aimags and Ulaanbaatar.',
      },
    ],
    sourceUrl: 'https://www.1212.mn/',
    sourceLabel: { mn: '1212.mn албан ёсны дата', en: '1212.mn Official Data' },
    accentVariant: 'red',
  },
];

export const YOUTH_ORGANIZATIONS: YouthOrganization[] = [
  {
    id: 'org-myf',
    name: {
      mn: 'Монголын Залуучуудын Холбоо (МЗХ)',
      en: 'Mongolian Youth Federation (MYF)',
    },
    region: 'ulaanbaatar',
    regionLabel: { mn: 'Улаанбаатар · 21 аймаг', en: 'Ulaanbaatar · Nationwide' },
    focus: {
      mn: 'Залуучуудын эрх ашиг, орон нутгийн салбар холбоод, хөгжлийн хөтөлбөр',
      en: 'National youth advocacy, provincial chapters & civic leadership',
    },
    memberCount: 0,
    establishedYear: 1921,
    contactEmail: 'info@myf.mn',
    phone: '+976 7014-0888',
    websiteUrl: 'https://myf.mn',
    address: {
      mn: 'УБ, Сүхбаатар дүүрэг, 8-р хороо, Бага тойруу 42',
      en: 'Baga Toiruu 42, 8th Khoroo, Sukhbaatar District, Ulaanbaatar',
    },
  },
  {
    id: 'org-zorig',
    name: {
      mn: 'Зориг Сан (Zorig Foundation)',
      en: 'Zorig Foundation',
    },
    region: 'ulaanbaatar',
    regionLabel: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    focus: {
      mn: 'Залуу Манлайлал Хөтөлбөр (YLP), оюутны дотоодын тэтгэлэг, иргэний боловсрол',
      en: 'Young Leadership Program (YLP), domestic scholarships & civic education',
    },
    memberCount: 0,
    establishedYear: 1998,
    contactEmail: 'scholarship@zorigfoundation.org',
    phone: '+976 11-315444',
    websiteUrl: 'https://www.zorigsan.mn',
    address: {
      mn: 'УБ, Сүхбаатар дүүрэг, Энхтайвны өргөн чөлөө 17',
      en: 'Peace Avenue 17, Sukhbaatar District, Ulaanbaatar',
    },
  },
  {
    id: 'org-volunteers',
    name: {
      mn: 'Монголын Сайн Дурынхны Төв (MVC)',
      en: 'Mongolian Volunteer Center (MVC)',
    },
    region: 'ulaanbaatar',
    regionLabel: { mn: 'Улаанбаатар · Үндэсний сүлжээ', en: 'Ulaanbaatar · National Network' },
    focus: {
      mn: 'Сайн дурын ажилтны бүртгэл, зуучлал ба “Volunteer+Plus” стандарт',
      en: 'Volunteer coordination, civic placements & national volunteering standards',
    },
    memberCount: 0,
    establishedYear: 2008,
    contactEmail: 'volunteers.mongolia@gmail.com',
    websiteUrl: 'https://www.volunteers.mn',
    address: {
      mn: 'УБ, Сүхбаатар дүүрэг, ЮНЕСКО-гийн гудамж',
      en: 'UNESCO Street, Sukhbaatar District, Ulaanbaatar',
    },
  },
  {
    id: 'org-jci',
    name: {
      mn: 'JCI Монгол (Junior Chamber International Mongolia)',
      en: 'JCI Mongolia',
    },
    region: 'ulaanbaatar',
    regionLabel: { mn: 'Улаанбаатар · Бүсийн салбарууд', en: 'Ulaanbaatar · Chapters' },
    focus: {
      mn: '18–40 насны залуучуудын манлайлал, нийгмийн нөлөөллийн төсөл, энтрепренершип',
      en: 'Youth civic leadership, community impact initiatives & entrepreneurship (ages 18–40)',
    },
    memberCount: 0,
    establishedYear: 1991,
    contactEmail: 'sg@jcimongolia.mn',
    phone: '+976 9902-7117',
    websiteUrl: 'https://www.jcimongolia.org',
    address: {
      mn: 'УБ, Энхтайвны өргөн чөлөө 23',
      en: 'Peace Avenue 23, Ulaanbaatar',
    },
  },
  {
    id: 'org-masu',
    name: {
      mn: 'Монголын Оюутны Холбоо (МОХ)',
      en: 'Mongolian National Student Union (MNSU)',
    },
    region: 'ulaanbaatar',
    regionLabel: { mn: 'Улаанбаатар · Их дээд сургуулиуд', en: 'Ulaanbaatar · Universities' },
    focus: {
      mn: 'Оюутны эрх ашиг, дотуур байр ба нийтийн тээврийн хөнгөлөлт, сургуулийн зөвлөлүүд',
      en: 'Student welfare representation, campus unions & higher education advocacy',
    },
    memberCount: 0,
    establishedYear: 1942,
    address: {
      mn: 'УБ, Сүхбаатар дүүрэг, 6-р хороо, Бага тойруу 34',
      en: 'Baga Toiruu 34, 6th Khoroo, Sukhbaatar District, Ulaanbaatar',
    },
  },
  {
    id: 'org-goviin-oyu',
    name: {
      mn: 'Говийн Оюу Хөгжлийг Дэмжих Сан (Өмнөговь)',
      en: 'Gobi Oyu Development Support Fund (Umnugovi)',
    },
    region: 'central',
    regionLabel: { mn: 'Төвийн бүс · Өмнөговь аймаг', en: 'Central / South Gobi · Umnugovi' },
    focus: {
      mn: 'Орон нутгийн оюутны тэтгэлэг, боловсрол ба залуучуудын хөгжлийн төсөл',
      en: 'Provincial student scholarships, local education grants & community development',
    },
    memberCount: 0,
    establishedYear: 2015,
    websiteUrl: 'https://goviinoyu.mn/',
    address: {
      mn: 'Өмнөговь аймаг, Даланзадгад сум',
      en: 'Dalanzadgad, Umnugovi Province',
    },
  },
];

export const YOUTH_HUB_ITEMS: YouthHubItem[] = [
  // OPPORTUNITIES
  {
    id: 'hub-opp-1',
    tab: 'opportunities',
    subCategory: { mn: 'Тэтгэлэг', en: 'Scholarships' },
    title: {
      mn: '“Ерөнхийлөгчийн илгээлт – 2100” & Олон улсын их сургуулийн тэтгэлэг',
      en: 'President’s Send-Off 2100 & Global University Scholarships (BNX)',
    },
    organization: { mn: 'Боловсролын Зээлийн Сан · BNX', en: 'Education Loan Fund · BNX' },
    summary: {
      mn: 'Сум, дүүрэг бүрийн шилдэг төгсөгчдийг дэлхийн их сургуулиудад сургах тэтгэлэг болон 1,000+ сургуулийн дата.',
      en: 'National merit scholarship sending soum/khoroo top graduates abroad, paired with 1,000+ university aid records.',
    },
    details: {
      mn: 'Сум болон Улаанбаатарын хороо бүрээс ЭЕШ-аар тэргүүлсэн төгсөгчид МУИС, ШУТИС-д 1 жилийн бэлтгэл хөтөлбөрт суралцаад АНУ, ХБНГУ, Франц, Турк, Япон, Хятад, Канад зэрэг орны их сургуулиудад суралцаж байна. 1,300 гаруй суралцагч хамрагдаад байна.',
      en: 'Top national exam graduates from every soum and UB khoroo complete 1-year prep at NUM/MUST before entering partner universities across the US, Germany, France, Turkey, Japan, Canada, and China (1,300+ fellows enrolled to date).',
    },
    eligibility: {
      mn: 'Сум, хороо тус бүрээс ЭЕШ-ийн өндөр оноотой ЕБС төгсөгчид',
      en: 'Top national entrance exam (EYESH) graduates from each soum and urban khoroo',
    },
    highlights: [
      { mn: '1,300+ суралцагч хамрагдсан үндэсний хөтөлбөр', en: '1,300+ scholars enrolled to date under the program' },
      { mn: '1,000+ их сургуулийн тэтгэлэгтэй шүүлтүүр (BNX)', en: 'Searchable across 1,000+ global universities via BNX' },
      { mn: 'Сургалтын төлбөр болон хэлний бэлтгэлийн дэмжлэгтэй', en: 'Covers preparatory study and overseas degree tuition' },
    ],
    externalUrl: 'https://bnx-six.vercel.app/',
    externalLabel: {
      mn: 'BNX — 1,000+ Их сургуулийн тэтгэлэг хайх',
      en: 'Explore 1,000+ Universities & Aid on BNX',
    },
    imageUrl: '/src/assets/images/hub_scholarships_campus_1796663245291.jpg',
    deadlineOrMetric: { mn: 'Жил бүр · ЭЕШ дараа', en: 'Annual · Post-EYESH' },
    location: { mn: '330 сум, 9 дүүрэг + Дэлхий', en: 'Nationwide + Global' },
    actionLabel: { mn: 'Шалгуур үзэх', en: 'View criteria' },
  },
  {
    id: 'hub-opp-ot',
    tab: 'opportunities',
    subCategory: { mn: 'Тэтгэлэг', en: 'Scholarships' },
    title: {
      mn: '“Оюу толгой” дотоодын тэтгэлэг (15 дахь жил)',
      en: 'Oyu Tolgoi Domestic Student Scholarship (15th Year)',
    },
    organization: { mn: 'Оюу толгой ХХК (ot.mn)', en: 'Oyu Tolgoi LLC (ot.mn)' },
    summary: {
      mn: '2011 оноос хойш 1,500+ Монгол оюутныг дэмжсэн бүрэн сургалтын төлбөр ба сарын тэтгэлэг.',
      en: '100% domestic tuition, monthly stipend & rural dormitory fee; 1,500+ Mongolian students funded since 2011.',
    },
    details: {
      mn: 'Магадлан итгэмжлэгдсэн дотоодын их дээд сургуульд уул уурхай, инженерчлэл, геологи, байгаль орчин, мэдээллийн технологи, дата шинжилгээний мэргэжлээр суралцаж буй 2–4-р курсийн оюутнуудад 100% сургалтын төлбөр, сарын тэтгэлэг болон орон нутгийн оюутнуудад дотуур байрны зардлыг олгодог.',
      en: 'Awards full domestic university tuition, monthly living stipends, and rural dormitory support for accredited undergraduate majors in engineering, mining, geology, environment, and data/IT.',
    },
    eligibility: {
      mn: 'Дотоодын магадлан итгэмжлэгдсэн их сургуулийн 2–4-р курсийн оюутан (Голч дүн ≥ 3.2)',
      en: '2nd–4th year undergraduates at accredited Mongolian universities (GPA ≥ 3.2)',
    },
    highlights: [
      { mn: '100% сургалтын төлбөр + сарын амьжиргааны тэтгэлэг + дотуур байр', en: '100% tuition + monthly stipend + rural dorm coverage' },
      { mn: '2011 оноос хойш 1,500+ оюутан хамрагдсан бодит хөтөлбөр', en: '1,500+ Mongolian students funded since 2011' },
    ],
    externalUrl: 'https://www.ot.mn/',
    externalLabel: { mn: 'ot.mn — Албан ёсны сайт руу орох', en: 'Visit Oyu Tolgoi Official Site' },
    imageUrl: '/src/assets/images/uni_campus_mongolia_1796842696895.jpg',
    deadlineOrMetric: { mn: '1,500+ тэтгэлэгтэн', en: '1,500+ alumni' },
    location: { mn: 'Монгол Улсын их сургуулиуд', en: 'Mongolian Universities' },
    actionLabel: { mn: 'Хөтөлбөр үзэх', en: 'View details' },
  },
  {
    id: 'hub-opp-csc',
    tab: 'opportunities',
    subCategory: { mn: 'Тэтгэлэг', en: 'Scholarships' },
    title: {
      mn: 'БНХАУ-ын Засгийн газрын тэтгэлэг (CSC 2026–2027 · 220 орон тоо)',
      en: 'Chinese Government Scholarship (CSC 2026–2027 · 220 Seats)',
    },
    organization: { mn: 'Боловсролын яам · CSC', en: 'Ministry of Education · CSC' },
    summary: {
      mn: 'Монгол Улсын иргэдэд нийт 220 тэтгэлгийн орон тоо; бакалаврт CSCA шалгалт шинээр нэвтэрсэн.',
      en: '220 total slots (138 continuing + 82 new: 46 bachelor, 36 graduate) requiring CSCA for bachelor applicants.',
    },
    details: {
      mn: '2026–2027 оны хичээлийн жилд БНХАУ-ын Засгийн газрын тэтгэлгээр нийт 220 Монгол иргэн (138 үргэлжлүүлэн суралцагч + 82 шинэ: 46 бакалавр, 36 магистр/доктор) суралцана. Бакалаврын хөтөлбөрт CSCA (China Scholastic Competency Assessment) шалгалт заавал өгөх журам мөрдөгдөж байна.',
      en: 'Covers 138 continuing and 82 new scholars (46 undergraduate + 36 master/doctoral). Undergraduate candidates must complete the mandatory CSCA exam (csca.cn).',
    },
    eligibility: {
      mn: 'Монгол Улсын иргэн; Бакалавр (<25 нас), Магистр (<35), Доктор (<40)',
      en: 'Mongolian citizens meeting degree GPA, HSK/English, and CSCA rules',
    },
    highlights: [
      { mn: 'Сургалтын төлбөр, дотуур байр, даатгал ба сарын тэтгэлэг бүрэн олгоно', en: 'Full tuition, housing, insurance & monthly stipend' },
      { mn: 'Бүртгэлийг scholarship.esis.edu.mn болон CSC порталаар хүлээн авна', en: 'Official portal via scholarship.esis.edu.mn' },
    ],
    externalUrl: 'https://scholarship.esis.edu.mn/',
    externalLabel: { mn: 'esis.edu.mn тэтгэлгийн портал', en: 'Open ESIS Scholarship Portal' },
    imageUrl: '/src/assets/images/uni_campus_china_1796842696717.jpg',
    deadlineOrMetric: { mn: '220 орон тоо · Хаврын шалгаруулалт', en: '220 seats · Annual' },
    location: { mn: 'БНХАУ + scholarship.esis.edu.mn', en: 'China + ESIS' },
    actionLabel: { mn: 'Мэдээлэл авах', en: 'Check portal' },
  },
  {
    id: 'hub-opp-3',
    tab: 'opportunities',
    subCategory: { mn: 'MUN', en: 'MUN' },
    title: {
      mn: 'Model United Nations (MMUN) ба НҮБ-ын Залуучуудын мэтгэлцээн',
      en: 'Mongolia Model United Nations (MMUN) & UN Youth Dialogue',
    },
    organization: { mn: 'НҮБ-ын Залуучуудын Зөвлөлдөх Зөвлөл · Клубууд', en: 'UN Youth Advisory Panel & University MUN Clubs' },
    summary: {
      mn: 'Монголын их сургуулиуд болон ЕБС-иудын дунд тогтмол зохион байгуулагддаг НҮБ-ын загвар хуралдаан.',
      en: 'Diplomatic simulation conferences hosted across Mongolian high schools and universities.',
    },
    imageUrl: '/src/assets/images/hub_debate_leadership_1796663246588.jpg',
    details: {
      mn: 'Сурагч, оюутнууд НҮБ-ын хороодын загвар хуралдаанд англи ба монгол хэлээр оролцож олон улсын бодлого, тогтвортой хөгжлийн зорилгын хүрээнд илтгэх, тогтоолын төсөл боловсруулах дадлага хийдэг.',
      en: 'Student delegates participate in bilingual UN committee sessions practicing resolution drafting, negotiation, and diplomatic speaking.',
    },
    eligibility: {
      mn: 'Ахлах ангийн сурагч болон их дээд сургуулийн оюутнууд',
      en: 'High school and university student delegates',
    },
    highlights: [
      { mn: 'Илтгэх урлаг, дипломат хэлэлцээ ба багийн бичиг баримт боловсруулалт', en: 'Builds negotiation, resolution writing, and bilingual speaking' },
    ],
    deadlineOrMetric: { mn: 'Улирал тутам · Их сургууль/ЕБС', en: 'Seasonal · Schools & Unis' },
    location: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    actionLabel: { mn: 'Бүртгүүлэх', en: 'View track' },
  },
  {
    id: 'hub-opp-4',
    tab: 'opportunities',
    subCategory: { mn: 'Сайн дурын ажил', en: 'Volunteering' },
    title: {
      mn: 'Монголын Сайн Дурынхны Төв — Албан ёсны бүртгэл ба “Volunteer+Plus”',
      en: 'Mongolian Volunteer Center — Civic Volunteering Network',
    },
    organization: { mn: 'Монголын Сайн Дурынхны Төв (volunteers.mn)', en: 'Mongolian Volunteer Center (volunteers.mn)' },
    summary: {
      mn: 'Монгол Улс даяар сайн дурын ажлын боломжуудыг холбож, үндэсний стандартыг нэвтрүүлж буй албан ёсны төв.',
      en: 'National hub connecting youth volunteers with NGOs and advancing the Volunteer+Plus standard.',
    },
    imageUrl: '/src/assets/images/youth_volunteers_rural_1796663247135.jpg',
    details: {
      mn: '2008 онд байгуулагдсан Монголын Сайн Дурынхны Төв нь ССАЖЗЯ болон НҮБ-ын Хүн амын сантай хамтран сайн дурын ажилтны нийтлэг шаардлага, хамгаалалтын “Volunteer+Plus” жишгийг хөгжүүлж байна.',
      en: 'Operating since 2008, MVC partners with MOCSTY and UNFPA Mongolia to register civic volunteers and implement national volunteer protection standards.',
    },
    eligibility: {
      mn: 'Нийгэмд сайн дураар хувь нэмэр оруулах хүсэлтэй сурагч, оюутан, иргэд',
      en: 'Students and young citizens interested in verified civic service',
    },
    highlights: [
      { mn: 'volunteers.mn сайтаар нээлттэй сайн дурын ажлын зарт шууд бүртгүүлнэ', en: 'Direct portal registration for open civic drives via volunteers.mn' },
      { mn: 'Боловсрол, байгаль орчин, олон нийтийн тусламжийн чиглэлүүд', en: 'Education, environmental stewardship, and community support' },
    ],
    externalUrl: 'https://www.volunteers.mn/',
    externalLabel: { mn: 'volunteers.mn нээх', en: 'Open volunteers.mn' },
    deadlineOrMetric: { mn: 'Байнгын бүртгэл', en: 'Rolling registration' },
    location: { mn: 'УБ + Орон нутаг', en: 'UB + Regional' },
    actionLabel: { mn: 'Нэгдэх', en: 'Join via MVC' },
  },
  {
    id: 'hub-opp-7',
    tab: 'opportunities',
    subCategory: { mn: 'Залуучуудын хөтөлбөр', en: 'Youth programs' },
    title: {
      mn: 'Зориг Сан — Залуу Манлайлал Хөтөлбөр (YLP)',
      en: 'Zorig Foundation — Young Leadership Program (YLP)',
    },
    organization: { mn: 'Зориг Сан (zorigsan.mn)', en: 'Zorig Foundation (zorigsan.mn)' },
    summary: {
      mn: '25 хүртэлх насны төгсөгч, залуу мэргэжилтнүүдэд зориулсан 8 сарын манлайлал, нийгмийн төслийн хөтөлбөр.',
      en: 'Flagship 8-month leadership & community team project program for young graduates up to age 25.',
    },
    imageUrl: '/src/assets/images/nyv_news_regions_1796134361713.jpg',
    details: {
      mn: 'YLP нь оролцогчдыг бодлогын хэлэлцүүлэг, манлайллын семинар, ахмад менторуудтай уулзалт болон багийн бодит нийгмийн төсөл хэрэгжүүлэх дадлагад 8 сарын турш хамруулдаг (24 дэх элсэлт 2026 онд зарлагдсан).',
      en: 'Brings together top young graduates in Ulaanbaatar for 8 months of leadership seminars, policy dialogue, and hands-on team community projects (24th cohort in 2026).',
    },
    eligibility: {
      mn: 'Бакалаврын зэрэгтэй 25 хүртэлх насны Монгол залуус',
      en: 'Mongolian university graduates up to age 25',
    },
    highlights: [
      { mn: 'Төлбөргүй сургалт + багийн бодит нийгмийн төсөл хэрэгжүүлэлт', en: 'Tuition-free curriculum with practical community impact team project' },
      { mn: 'Албан ёсны мэдээлэл, элсэлтийн зар zorigsan.mn дээр нийтлэгдэнэ', en: 'Official cohort calls published on zorigsan.mn' },
    ],
    externalUrl: 'https://www.zorigsan.mn/',
    externalLabel: { mn: 'zorigsan.mn нээх', en: 'Visit Zorig Foundation' },
    deadlineOrMetric: { mn: '8 сарын хөтөлбөр · YLP-24', en: '8 months · YLP-24' },
    location: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    actionLabel: { mn: 'Мэдээлэл үзэх', en: 'View program' },
  },
  {
    id: 'hub-opp-govi',
    tab: 'opportunities',
    subCategory: { mn: 'Тэтгэлэгт грант', en: 'Grants' },
    title: {
      mn: 'Говийн Оюу – Оюутны тэтгэлэг ба Орон нутгийн хөгжлийн дэмжлэг',
      en: 'Gobi Oyu Student Scholarship & Regional Community Fund',
    },
    organization: { mn: 'Говийн Оюу Хөгжлийг Дэмжих Сан', en: 'Gobi Oyu Development Support Fund' },
    summary: {
      mn: 'Өмнөговь аймгийн оюутнуудын сургалтын төлбөрийн тэтгэлэг болон орон нутгийн боловсролын төслүүд.',
      en: 'Provincial tuition scholarships and community educational project grants for Umnugovi students.',
    },
    imageUrl: '/src/assets/images/hub_community_action_1796663245924.jpg',
    details: {
      mn: 'Өмнөговь аймагт бүртгэлтэй болон суралцдаг оюутнуудад дотоодын магадлан итгэмжлэгдсэн их дээд сургууль, МСҮТ-ийн сургалтын төлбөрийн тэтгэлгийг жил бүр сонгон шалгаруулж олгодог.',
      en: 'Provides annual university and vocational tuition scholarships plus community education grants across Umnugovi soums.',
    },
    eligibility: {
      mn: 'Өмнөговь аймгийн иргэн оюутан, МСҮТ-ийн суралцагчид',
      en: 'Residents of Umnugovi Province enrolled in accredited colleges/TVET',
    },
    highlights: [
      { mn: 'Албан ёсны шалгуур, тайлан goviinoyu.mn сайт дээр ил тод', en: 'Transparent recipient criteria published on goviinoyu.mn' },
    ],
    externalUrl: 'https://goviinoyu.mn/',
    externalLabel: { mn: 'goviinoyu.mn нээх', en: 'Open goviinoyu.mn' },
    deadlineOrMetric: { mn: 'Жил бүр · Өмнөговь', en: 'Annual · Umnugovi' },
    location: { mn: 'Өмнөговь аймаг', en: 'Umnugovi Province' },
    actionLabel: { mn: 'Дэлгэрэнгүй', en: 'View fund' },
  },
  {
    id: 'hub-opp-jci',
    tab: 'opportunities',
    subCategory: { mn: 'Чуулган, хурал', en: 'Conferences' },
    title: {
      mn: 'JCI Монгол болон ССАЖЗЯ-ны Залуучуудын чуулга уулзалтууд',
      en: 'JCI Mongolia & National Youth Development Assemblies',
    },
    organization: { mn: 'JCI Монгол · ССАЖЗЯ', en: 'JCI Mongolia · MOCSTY' },
    summary: {
      mn: '18–40 насны залуучуудын манлайлал, олон нийтийн төсөл ба үндэсний бодлогын хэлэлцүүлэг.',
      en: 'Annual leadership conferences and national youth policy consultations across Ulaanbaatar and aimags.',
    },
    imageUrl: '/src/assets/images/nyv_weekly_spotlight_1796134360548.jpg',
    details: {
      mn: 'JCI Монголын салбарууд болон Соёл, спорт, аялал жуулчлал, залуучуудын яамны зохион байгуулдаг үндэсний чуулга уулзалтаар боловсрол, хөдөлмөр эрхлэлт, иргэний оролцооны төслүүдийг хэлэлцдэг.',
      en: 'Connects young leaders aged 18–40 across Mongolia for leadership panels, community project awards, and policy dialogue.',
    },
    eligibility: {
      mn: '18–40 насны залуу манлайлагч, оюутан, иргэд',
      en: 'Young citizens, professionals, and community organizers aged 18–40',
    },
    highlights: [
      { mn: 'Албан ёсны эвентийн мэдээлэл jcimongolia.org ба mocsty.gov.mn дээр', en: 'Verified calendars via jcimongolia.org & mocsty.gov.mn' },
    ],
    externalUrl: 'https://www.jcimongolia.org/',
    externalLabel: { mn: 'jcimongolia.org нээх', en: 'Visit JCI Mongolia' },
    deadlineOrMetric: { mn: 'Улирал тутам', en: 'Seasonal Assemblies' },
    location: { mn: 'Улаанбаатар + Орон нутаг', en: 'UB + Regional' },
    actionLabel: { mn: 'Сайт үзэх', en: 'Visit portal' },
  },
  {
    id: 'hub-opp-debate',
    tab: 'opportunities',
    subCategory: { mn: 'Тэмцээн', en: 'Competitions' },
    title: {
      mn: 'Улсын Парламентын мэтгэлцээн ба Оюутны эрдэм шинжилгээний хурал',
      en: 'National Parliamentary Debate & Student Research Conferences',
    },
    organization: { mn: 'Монголын Мэтгэлцээний Клубууд · МОХ', en: 'Debate Clubs · Student Unions' },
    summary: {
      mn: 'Их дээд сургууль, ахлах ангийн багуудын бодлогын мэтгэлцээн ба илтгэлийн уралдаанууд.',
      en: 'Inter-university and high school debate tournaments centered on Mongolian law and public policy.',
    },
    imageUrl: '/src/assets/images/nyv_hero_forum_1796134360031.jpg',
    details: {
      mn: 'Монголын их дээд сургууль, ерөнхий боловсролын сургуулиудын мэтгэлцээний клубуудын жил бүр зохион байгуулдаг бодлогын ба Парламентын мэтгэлцээний тэмцээнүүд.',
      en: 'Annual inter-campus parliamentary debate and policy paper tournaments open to secondary and university students.',
    },
    eligibility: {
      mn: 'Ахлах ангийн сурагчид болон их дээд сургуулийн оюутнууд',
      en: 'High school and university students',
    },
    highlights: [
      { mn: 'Нотолгоонд суурилсан мэтгэлцээн, илтгэлийн соёл', en: 'Evidence-based parliamentary argumentation' },
    ],
    deadlineOrMetric: { mn: 'Хичээлийн жилд тогтмол', en: 'Academic Year' },
    location: { mn: 'Улаанбаатар + Аймгийн төвүүд', en: 'UB + aimags' },
    actionLabel: { mn: 'Заавар үзэх', en: 'View guide' },
  },
  {
    id: 'hub-opp-intern',
    tab: 'opportunities',
    subCategory: { mn: 'Дадлага', en: 'Internships' },
    title: {
      mn: 'Оюутны дадлага ба Хөдөлмөрийн тухай хуулийн залуу ажилтны эрх',
      en: 'Student Internships & Youth Labor Protections Guide',
    },
    organization: { mn: 'Хөдөлмөр, нийгмийн хамгаалал · legalinfo.mn', en: 'Labor Code Resources · legalinfo.mn' },
    summary: {
      mn: 'Оюутны дадлага болон 15–17 насны цагийн ажлын хууль ёсны хөдөлмөрийн гэрээний шаардлага.',
      en: 'Statutory guide to internship contracts and Article 142–144 youth wage/hour protections.',
    },
    imageUrl: '/src/assets/images/nyv_news_digital_1796134362424.jpg',
    details: {
      mn: '2021 оны Хөдөлмөрийн тухай хуулийн дагуу дадлага болон цагийн ажил эрхэлж буй оюутан, 15–17 насны сурагчтай албан ёсны гэрээ байгуулж цалин олгох, шөнийн ээлж болон хүнд нөхцөлөөс хамгаалах зохицуулалт үйлчилдэг.',
      en: 'Under Mongolia’s 2021 Labor Law, interns and youth aged 15–17 are entitled to written contracts, fair pay, and bans on hazardous or night shifts.',
    },
    eligibility: {
      mn: 'Ажил, дадлагад орж буй 15–30 насны оюутан, сурагчид',
      en: 'Students and applicants aged 15–30 entering internships or part-time work',
    },
    highlights: [
      { mn: 'legalinfo.mn дээрх Хөдөлмөрийн тухай хуулийн 142–144-р зүйл', en: 'Grounded in Labor Code Articles 142–144 on legalinfo.mn' },
    ],
    externalUrl: 'https://legalinfo.mn/',
    externalLabel: { mn: 'legalinfo.mn хууль үзэх', en: 'Read Law on legalinfo.mn' },
    deadlineOrMetric: { mn: 'Хууль хүчин төгөлдөр', en: 'In Force' },
    location: { mn: 'Улсын хэмжээнд', en: 'Nationwide' },
    actionLabel: { mn: 'Хууль үзэх', en: 'Read law' },
  },

  // LEARN
  {
    id: 'hub-learn-6',
    tab: 'learn',
    subCategory: { mn: 'Их сургуульд элсэх', en: 'University application' },
    title: {
      mn: 'BNX × NYV — 1,000+ Их Сургуулийн Дата ба Элсэлтийн Хөтөч',
      en: 'BNX × NYV — 1,000+ Global Universities & Application Guide',
    },
    organization: { mn: 'NYV × BNX Сан', en: 'NYV × BNX Database' },
    summary: {
      mn: 'АНУ, БНХАУ, Монгол, БНСУ, Германы 100 их сургуулийн элсэлт ба BNX-ийн 1,000+ сургуулийн сан.',
      en: 'Curated 100-university admissions guide across 5 countries plus 1,000+ university records via BNX.',
    },
    imageUrl: '/src/assets/images/hub_scholarships_campus_1796663245291.jpg',
    details: {
      mn: 'АНУ, БНХАУ, Монгол, БНСУ, Германы шилдэг 100 сургуулийн элсэлтийн оноо, төлбөр, шаардлагатай бичиг баримтыг NYV дотроос үзэж, мөн BNX платформоор 1,000+ сургуулийн мэдээллийг хайна уу.',
      en: 'Browse structured admissions criteria, costs, required documents, and deadlines inside NYV or launch the 1,000+ BNX directory.',
    },
    eligibility: {
      mn: 'Их сургуульд элсэхээр бэлдэж буй 10–12-р ангийн сурагч болон залуус',
      en: 'High school students and young applicants preparing for university admission',
    },
    highlights: [
      { mn: 'АНУ, БНХАУ, Монгол, БНСУ, Герман улсын шилдэг 100 их сургуулийн профиль', en: '100 university admission profiles across 5 countries' },
      { mn: 'Албан ёсны элсэлтийн сайтын шууд холбоос болон бичиг баримтын жагсаалт', en: 'Direct official portal links and document checklists' },
    ],
    externalUrl: 'https://bnx-six.vercel.app/',
    externalLabel: {
      mn: 'BNX платформ нээх',
      en: 'Open BNX Platform',
    },
    deadlineOrMetric: { mn: '100 их сургууль · 5 улс', en: '100 universities · 5 countries' },
    location: { mn: 'NYV Их сургуулийн сан', en: 'NYV University Database' },
    actionLabel: { mn: 'Хадгалах', en: 'Save guide' },
  },
  {
    id: 'hub-learn-1',
    tab: 'learn',
    subCategory: { mn: 'Судалгаа', en: 'Research' },
    title: {
      mn: '1212.mn & Олон улсын нээлттэй датагаар бодлогын судалгаа хийх гарын авлага',
      en: 'Civic Research with 1212.mn Open Statistics & UNFPA/UNDP Data',
    },
    organization: { mn: 'Үндэсний Статистикийн Хороо (1212.mn)', en: 'National Statistics Office (1212.mn)' },
    summary: {
      mn: 'Монгол Улсын хүн ам, боловсрол, хөдөлмөрийн бодит тоон өгөгдөлд тулгуурлан дүгнэлт бичих аргачлал.',
      en: 'Using Mongolia’s official statistical database (1212.mn) to ground youth research in verified data.',
    },
    imageUrl: '/src/assets/images/nyv_hero_library_1796134360258.jpg',
    details: {
      mn: 'Сурагч, оюутнууд 1212.mn нээлттэй дата сангаас аймаг, нас, хөдөлмөрийн статистик татаж бодлогын санал боловсруулах алхамчилсан гарын авлага.',
      en: 'Step-by-step orientation on extracting verified regional, demographic, and labor series from 1212.mn.',
    },
    eligibility: {
      mn: 'Судалгаа сонирхдог сурагч, оюутан бүхэнд нээлттэй',
      en: 'Open to all high school and university learners',
    },
    highlights: [
      { mn: 'Баталгаатай эх сурвалж: 1212.mn, UNFPA Mongolia, UNDP NHDR', en: 'Verified sources: 1212.mn, UNFPA, and UNDP' },
    ],
    externalUrl: 'https://www.1212.mn/',
    externalLabel: { mn: '1212.mn руу орох', en: 'Open 1212.mn' },
    deadlineOrMetric: { mn: 'Нээлттэй дата сан', en: 'Open Statistics' },
    location: { mn: '1212.mn · Онлайн', en: '1212.mn · Online' },
    actionLabel: { mn: 'Эх сурвалж', en: 'Open data' },
  },
  {
    id: 'hub-learn-2',
    tab: 'learn',
    subCategory: { mn: 'Манлайлал', en: 'Leadership' },
    title: {
      mn: 'Иргэний манлайлал, сургуулийн зөвлөл ба олон нийтийн зөвшилцөл',
      en: 'Civic Leadership, Student Councils & Ethical Governance',
    },
    organization: { mn: 'Зориг Сан · МЗХ', en: 'Zorig Foundation · MYF' },
    summary: {
      mn: 'Зориг Сангийн YLP хөтөлбөр ба сургуулийн оюутны зөвлөлүүдийн сайн туршлагын гарын авлага.',
      en: 'Governance practices drawn from Zorig Foundation YLP and Mongolian student councils.',
    },
    imageUrl: '/src/assets/images/decision_students_voice_1796663246859.jpg',
    details: {
      mn: 'Сургууль, клуб болон орон нутгийн залуучуудын багийг ил тод удирдах, сайн дурын ажилд чиглүүлэх практик зарчмууд.',
      en: 'Frameworks for transparent student council meetings, team coordination, and community project accountability.',
    },
    highlights: [
      { mn: 'Бодлогын санал боловсруулах багийн хамтын ажиллагаа', en: 'Collaborative policy proposal drafting' },
    ],
    externalUrl: 'https://www.zorigsan.mn/',
    externalLabel: { mn: 'zorigsan.mn үзэх', en: 'Visit zorigsan.mn' },
    deadlineOrMetric: { mn: 'Нээлттэй хөтөч', en: 'Open Guide' },
    location: { mn: 'Онлайн', en: 'Online' },
    actionLabel: { mn: 'Хадгалах', en: 'Save guide' },
  },
  {
    id: 'hub-learn-3',
    tab: 'learn',
    subCategory: { mn: 'Мэтгэлцээн', en: 'Debate' },
    title: {
      mn: 'Парламентын мэтгэлцээн ба нотолгоонд суурилсан аргумент',
      en: 'Parliamentary Debate & Evidence-Based Argumentation',
    },
    organization: { mn: 'Монголын Мэтгэлцээний Клубуудын Сүлжээ', en: 'Mongolian Debate Network' },
    summary: {
      mn: 'Бодит хууль, статистик баримтад тулгуурлан маргаан өрнүүлэх, няцаалт хийх бүтэц.',
      en: 'Structured parliamentary argumentation grounded in legal texts and verified public data.',
    },
    imageUrl: '/src/assets/images/hub_debate_leadership_1796663246588.jpg',
    details: {
      mn: 'Британийн болон Дэлхийн сургуулиудын мэтгэлцээний форматаар нотолгоонд суурилсан аргумент боловсруулах дасгал ба шүүлтийн шалгуур.',
      en: 'Guides covering British Parliamentary and WSDC round structures, rebuttal framing, and evidence weighing.',
    },
    highlights: [
      { mn: 'Хуулийн заалт ба тоон баримтыг иш татах стандарт', en: 'Integrating statutory evidence into debate cases' },
    ],
    deadlineOrMetric: { mn: 'Нээлттэй гарын авлага', en: 'Open Guide' },
    location: { mn: 'Онлайн', en: 'Online' },
    actionLabel: { mn: 'Унших', en: 'Read guide' },
  },
  {
    id: 'hub-learn-4',
    tab: 'learn',
    subCategory: { mn: 'Илтгэх урлаг', en: 'Public speaking' },
    title: {
      mn: 'Нийтийн сонсголд үг хэлэх ба бодлогын санал товч танилцуулах арга',
      en: 'Speaking at Public Hearings & Concise Policy Briefings',
    },
    organization: { mn: 'Иргэний оролцооны гарын авлага', en: 'Civic Participation Lab' },
    summary: {
      mn: 'Орон нутгийн ИТХ болон олон нийтийн хэлэлцүүлэгт саналаа тодорхой баримттай илэрхийлэх бүтэц.',
      en: 'How to deliver concise, factual remarks during municipal assemblies and stakeholder hearings.',
    },
    imageUrl: '/src/assets/images/nyv_hero_forum_1796134360031.jpg',
    details: {
      mn: 'Асуудлыг тодорхойлох, баримтаар батлах, тодорхой шийдэл санал болгох 3 алхамт илтгэлийн бүтэц.',
      en: 'A practical 3-step structure: state the issue, cite verified data, and propose a concrete policy fix.',
    },
    highlights: [
      { mn: 'Олон нийтийн сонсгол, иргэдийн хуралд бэлдэх загвар', en: 'Structured outline for civic & council hearings' },
    ],
    deadlineOrMetric: { mn: 'Практик хөтөч', en: 'Field Guide' },
    location: { mn: 'Онлайн', en: 'Online' },
    actionLabel: { mn: 'Хадгалах', en: 'Save guide' },
  },
  {
    id: 'hub-learn-5',
    tab: 'learn',
    subCategory: { mn: 'Төслийн удирдлага', en: 'Project management' },
    title: {
      mn: 'D-Parliament цахим өргөдөл ба хуулийн төсөлд санал боловсруулах арга зүй',
      en: 'Submitting Official Feedback & E-Petitions on D-Parliament',
    },
    organization: { mn: 'УИХ · d.parliament.mn', en: 'State Great Khural · d.parliament.mn' },
    summary: {
      mn: 'Иргэд хуулийн төсөлд зүйл заалтаар санал өгөх болон нийтийн өргөдөл санаачлах албан ёсны зам.',
      en: 'Official guide to commenting clause-by-clause on bills or launching citizen petitions at d.parliament.mn.',
    },
    imageUrl: '/src/assets/images/nyv_news_digital_1796134362424.jpg',
    details: {
      mn: 'УИХ-ын d.parliament.mn систем дээр хэлэлцэгдэж буй хуулийн төсөл (жишээ нь 2026 оны Нийгмийн сүлжээнд хүүхдийн оролцоог зохицуулах хуулийн төсөл)-д саналаа илгээх болон хууль санаачлах цахим өргөдөл өрнүүлэх заавар.',
      en: 'Guides youth citizens on navigating d.parliament.mn to submit clause feedback on live bills or initiate official public e-petitions.',
    },
    highlights: [
      { mn: 'Албан ёсны төрийн систем: d.parliament.mn', en: 'Direct official legislative channel: d.parliament.mn' },
    ],
    externalUrl: 'https://d.parliament.mn/',
    externalLabel: { mn: 'd.parliament.mn нээх', en: 'Open d.parliament.mn' },
    deadlineOrMetric: { mn: 'УИХ-ын албан ёсны систем', en: 'Official Portal' },
    location: { mn: 'd.parliament.mn', en: 'd.parliament.mn' },
    actionLabel: { mn: 'Хөтөч нээх', en: 'Open portal' },
  },

  // ACT
  {
    id: 'hub-act-1',
    tab: 'act',
    subCategory: { mn: 'Сайн дурын ажил', en: 'Volunteer' },
    title: {
      mn: 'Монголын Сайн Дурынхны Төв — Бодит сайн дурын ажилд бүртгүүлэх',
      en: 'Mongolian Volunteer Center — Join Verified Volunteer Drives',
    },
    organization: { mn: 'Монголын Сайн Дурынхны Төв', en: 'Mongolian Volunteer Center' },
    summary: {
      mn: 'Боловсрол, ногоон орчин, нийгмийн сайн дурын үйл ажиллагаанд албан ёсоор оролцох үндэсний бүртгэл.',
      en: 'Official national registration connecting youth volunteers with accredited NGOs and local drives.',
    },
    imageUrl: '/src/assets/images/hub_community_action_1796663245924.jpg',
    details: {
      mn: 'Монголын Сайн Дурынхны Төв (volunteers.mn)-өөр дамжуулан иргэний болон сургалтын сайн дурын ажлуудад нэгдэх, цагаа баталгаажуулах боломжтой.',
      en: 'Join active education, community, and sustainability volunteering programs verified through volunteers.mn.',
    },
    eligibility: {
      mn: 'Сурагч, оюутан болон залуу иргэд',
      en: 'Students and young citizens nationwide',
    },
    highlights: [
      { mn: '“Volunteer+Plus” үндэсний стандарттай уялдсан бүртгэл', en: 'Aligned with the national Volunteer+Plus framework' },
    ],
    externalUrl: 'https://www.volunteers.mn/',
    externalLabel: { mn: 'volunteers.mn дээр бүртгүүлэх', en: 'Register on volunteers.mn' },
    deadlineOrMetric: { mn: 'Байнгын нээлттэй', en: 'Rolling intake' },
    location: { mn: 'Улаанбаатар + 21 аймаг', en: 'UB + Nationwide' },
    actionLabel: { mn: 'Бүртгүүлэх', en: 'Volunteer' },
  },
  {
    id: 'hub-act-2',
    tab: 'act',
    subCategory: { mn: 'Төсөлд нэгдэх', en: 'Join a project' },
    title: {
      mn: 'D-Parliament (d.parliament.mn) — Идэвхтэй хуулийн төсөлд санал өгөх',
      en: 'D-Parliament — Comment on Active Draft Legislation',
    },
    organization: { mn: 'Улсын Их Хурал', en: 'Parliament of Mongolia' },
    summary: {
      mn: 'Хэлэлцэгдэж буй хуулийн төслүүдэд залуучууд шууд санал оруулж хэлэлцүүлэгт нөлөөлөх албан ёсны суваг.',
      en: 'Official channel for young citizens to weigh in on live bills under parliamentary review.',
    },
    imageUrl: '/src/assets/images/nyv_weekly_spotlight_1796134360548.jpg',
    details: {
      mn: 'd.parliament.mn портал дээр нийтлэгдсэн Нийгмийн сүлжээнд хүүхдийн оролцоог зохицуулах хуулийн төсөл болон бусад хуулийн хэлэлцүүлэгт иргэн бүр саналаа илгээнэ.',
      en: 'Participate directly in clause consultations for pending Mongolian bills on d.parliament.mn.',
    },
    highlights: [
      { mn: 'Албан ёсны төрийн хууль тогтоох оролцооны систем', en: 'Direct citizen input to Parliamentary Standing Committees' },
    ],
    externalUrl: 'https://d.parliament.mn/',
    externalLabel: { mn: 'd.parliament.mn руу орох', en: 'Open d.parliament.mn' },
    deadlineOrMetric: { mn: 'Хэлэлцүүлэг нээлттэй', en: 'Consultations Open' },
    location: { mn: 'Улсын хэмжээнд · Цахим', en: 'Nationwide · Online' },
    actionLabel: { mn: 'Санал өгөх', en: 'Participate' },
  },
  {
    id: 'hub-act-3',
    tab: 'act',
    subCategory: { mn: 'Багийн гишүүн олох', en: 'Find teammates' },
    title: {
      mn: 'D-Petition ба Орон нутгийн санаачилгын баг бүрдүүлэх самбар',
      en: 'D-Petition & Local Civic Action Collaboration Board',
    },
    organization: { mn: 'Иргэний оролцооны сүлжээ', en: 'Civic Collaboration Network' },
    summary: {
      mn: 'Орон нутгийн тулгамдсан асуудал шийдэх залуучууд хоорондоо хамтарч баг бүрдүүлэх орон зай.',
      en: 'Connect with peers to co-author local civic petitions or community projects.',
    },
    imageUrl: '/src/assets/images/youth_volunteers_rural_1796663247135.jpg',
    details: {
      mn: 'Дээрх “Төсөл эхлүүлэх” маягтаар өөрийн бодит санаачилгыг бүртгэж аймаг, дүүргийн залуучуудтай хамтрах боломжтой.',
      en: 'Use the Start a Project form above to publish real local initiatives and invite collaborators.',
    },
    highlights: [
      { mn: 'Санал, багийн гишүүдийн хамтын ажиллагааг нээлттэй холбоно', en: 'Open community collaboration across provinces' },
    ],
    deadlineOrMetric: { mn: 'Идэвхтэй оролцогчид', en: 'Open Collaboration' },
    location: { mn: 'Бүх бүс нутаг', en: 'Nationwide' },
    actionLabel: { mn: 'Холбогдох', en: 'Connect' },
  },

  // IMPACT
  {
    id: 'hub-impact-1',
    tab: 'impact',
    subCategory: { mn: 'Залуучуудын төсөл', en: 'Youth projects' },
    title: {
      mn: '“Оюу толгой” 1,500+ тэтгэлэгтэн ба “Илгээлт-2100” эхний төгсөгчдийн үр дүн',
      en: 'Measured Reach: 1,500+ OT Scholars & 1,300+ Send-Off 2100 Fellows',
    },
    organization: { mn: 'Оюу толгой · БЗС', en: 'Oyu Tolgoi · Education Loan Fund' },
    summary: {
      mn: 'Үндэсний тэтгэлэгт хөтөлбөрүүдээр дэмжигдсэн оюутнууд төрөлх аймаг, салбартаа эргэн ажиллаж эхлээд байна.',
      en: 'Verified scholarship cohorts graduating and returning to technical, engineering, and regional public-sector roles.',
    },
    imageUrl: '/src/assets/images/youth_volunteers_rural_1796663247135.jpg',
    details: {
      mn: '“Оюу толгой” дотоодын тэтгэлгээр 2011 оноос хойш 1,500 гаруй оюутан, “Илгээлт-2100” хөтөлбөрөөр 1,300+ оюутан дэлхийн их сургуулиудад суралцаж орон нутгийн боловсон хүчний чадавхыг нэмэгдүүлж байна.',
      en: 'Combined national scholarship pipelines have funded over 2,800 undergraduate and preparatory learners across urban and rural Mongolia.',
    },
    highlights: [
      { mn: 'Оюу толгой тэтгэлэг: 2011 оноос 1,500+ Монгол оюутан', en: 'Oyu Tolgoi: 1,500+ domestic scholars since 2011' },
      { mn: 'Илгээлт-2100: 1,300+ суралцагч, бүх сум ба хорооноос', en: 'Send-Off 2100: 1,300+ fellows across all soums & khoroos' },
    ],
    externalUrl: 'https://www.ot.mn/',
    externalLabel: { mn: 'ot.mn тайлан үзэх', en: 'Verify on ot.mn' },
    deadlineOrMetric: { mn: '2,800+ бодит тэтгэлэгтэн', en: '2,800+ funded learners' },
    location: { mn: 'Улсын хэмжээнд', en: 'Nationwide' },
    actionLabel: { mn: 'Дэмжих', en: 'Endorse' },
  },
  {
    id: 'hub-impact-2',
    tab: 'impact',
    subCategory: { mn: 'Нөлөөллийн тайлан', en: 'Impact reports' },
    title: {
      mn: 'Дэлхийн Залуучуудын Хөгжлийн Индекс: Монгол Улс 0.770 (181-ээс 61-р байр)',
      en: 'Mongolia Youth Development Index: 0.770 Score (61st of 181 Countries)',
    },
    organization: { mn: 'ССАЖЗЯ · UNFPA Mongolia', en: 'MOCSTY · UNFPA Mongolia' },
    summary: {
      mn: '2026–2030 стратегийн суурь үзүүлэлт болох бодит индекс ба эхний 56-д орох 7 тулгуур зорилт.',
      en: 'Verified baseline metric informing the 2026–2030 National Youth Strategy and 7 reform pillars.',
    },
    imageUrl: '/src/assets/images/nyv_report_cover_1796134362279.jpg',
    details: {
      mn: 'Монгол Улсын хүн амын ~29 хувийг эзлэх 15–34 насны залуучуудын хөгжлийн индекс 0.770 хүрч өндөр хөгжлийн бүлэгт багтсан бөгөөд 2030 он гэхэд эхний 56 оронд орох зорилтыг албан ёсоор баталгаажуулаад байна.',
      en: 'Official MOCSTY & UNFPA assessment showing strong educational enrollment alongside structural gaps in youth employment and regional infrastructure.',
    },
    highlights: [
      { mn: 'Үзүүлэлт: 0.770 оноо · 181 орноос 61-р байр', en: 'Benchmark: 0.770 score · 61st of 181 countries' },
      { mn: 'Хүн ам дахь 15–34 насны эзлэх хувь: ~29%', en: 'Youth population share (ages 15–34): ~29%' },
    ],
    externalUrl: 'https://mocsty.gov.mn/',
    externalLabel: { mn: 'mocsty.gov.mn нээх', en: 'Open mocsty.gov.mn' },
    deadlineOrMetric: { mn: 'YDI 0.770 · 61/181', en: 'YDI 0.770 · #61/181' },
    location: { mn: 'Үндэсний тайлан', en: 'National Baseline' },
    actionLabel: { mn: 'Тайлан үзэх', en: 'View source' },
  },
  {
    id: 'hub-impact-3',
    tab: 'impact',
    subCategory: { mn: 'Орон нутгийн асуудал', en: 'Community problems' },
    title: {
      mn: '2026 оны Нийгмийн сүлжээнд хүүхдийн оролцооны хуулийн төсөл ба Цахим хамгаалал',
      en: '2026 Under-16 Social Media Regulation Bill & Youth Online Safety',
    },
    organization: { mn: 'УИХ · ЦХИХХЯ · d.parliament.mn', en: 'Parliament · d.parliament.mn' },
    summary: {
      mn: '2026 оны 10-р сард УИХ-ын олонх (80.4%) хэлэлцэхийг дэмжсэн өсвөр үеийн цахим аюулгүй байдлын шийдэл.',
      en: 'Active parliamentary debate (80.4% plenary vote in Oct 2026) addressing cyber risks for under-13 and 13–16 youth.',
    },
    imageUrl: '/src/assets/images/policy_parliament_youth_1796663246533.jpg',
    details: {
      mn: '2026 оны 10-р сард Улсын Их Хурлын чуулганаар дэмжигдэж Байнгын хороонд шилжсэн уг төсөл нь 13 хүртэлх насны болон 13–16 насны хүүхдийг цахим эрсдэлээс хамгаалах асуудлыг хөндөж байна.',
      en: 'Passed initial floor threshold in late October 2026 to address cyberbullying, age limits, and guardian consent on social networks.',
    },
    highlights: [
      { mn: 'УИХ-ын чуулганы санал: 80.4% нь хэлэлцэхийг дэмжсэн', en: 'October 2026 plenary vote: 80.4% approved debate' },
    ],
    externalUrl: 'https://d.parliament.mn/',
    externalLabel: { mn: 'd.parliament.mn дээр хянах', en: 'Track on d.parliament.mn' },
    deadlineOrMetric: { mn: '2026.10 · Хэлэлцүүлэг', en: 'Oct 2026 · In Debate' },
    location: { mn: 'Улсын Их Хурал', en: 'State Great Khural' },
    actionLabel: { mn: 'Дэмжих', en: 'Follow issue' },
  },
];

export const YOUTH_HUB_SUBCATEGORY_GUIDES: YouthHubSubcategoryGuide[] = [
  {
    tab: 'opportunities',
    subCategory: 'Scholarships',
    title: {
      mn: 'Тэтгэлэг ба Их сургуулийн санхүүжилт (Scholarships)',
      en: 'Scholarships & Financial Aid Directory',
    },
    overview: {
      mn: 'Монгол оюутнуудад бодитоор нээлттэй “Илгээлт-2100”, “Оюу толгой” дотоодын тэтгэлэг, БНХАУ-ын CSC (220 орон тоо) болон BNX-ийн 1,000+ их сургуулийн тэтгэлгийн мэдээллийн сан.',
      en: 'Real verified scholarship routes open to Mongolian students including Send-Off 2100, Oyu Tolgoi, CSC (220 slots), and 1,000+ universities on BNX.',
    },
    statsLabel: { mn: 'Бодит тэтгэлэгүүд · BNX 1,000+ сургууль', en: 'Verified Grants · 1,000+ Universities via BNX' },
    highlights: [
      { mn: 'Дотоод: Оюу толгой (100% төлбөр + тэтгэлэг), Говийн Оюу (Өмнөговь)', en: 'Domestic: Oyu Tolgoi (full tuition + stipend), Gobi Oyu (Umnugovi)' },
      { mn: 'Гадаад: Ерөнхийлөгчийн илгээлт-2100, БНХАУ CSC (220 орон тоо · CSCA)', en: 'Abroad: Send-Off 2100, China CSC (220 slots · CSCA exam)' },
      { mn: 'BNX платформ дээр 1,000+ их сургуулийн тэтгэлэг хайх боломжтой', en: 'Browse 1,000+ universities & scholarship criteria directly on BNX' },
    ],
    externalUrl: 'https://bnx-six.vercel.app/',
    externalLabel: {
      mn: 'BNX дээр 1,000+ Их сургууль & Тэтгэлэг харах',
      en: 'Browse 1,000+ Universities on BNX',
    },
    imageUrl: '/src/assets/images/hub_scholarships_campus_1796663245291.jpg',
  },
  {
    tab: 'opportunities',
    subCategory: 'Competitions',
    title: { mn: 'Уралдаан, тэмцээн (Competitions)', en: 'National & Student Competitions' },
    overview: {
      mn: 'Монголын их дээд сургууль болон ЕБС-иудын дунд болдог Парламентын мэтгэлцээн, олимпиад, оюутны эрдэм шинжилгээний хурлын мэдээлэл.',
      en: 'Parliamentary debate tournaments, academic olympiads, and university research conferences across Mongolia.',
    },
    statsLabel: { mn: 'Улсын болон сургуулийн тэмцээн', en: 'Academic & Debate Tracks' },
    highlights: [
      { mn: 'Бодлогын мэтгэлцээн болон эрдэм шинжилгээний илтгэл', en: 'Policy debate and research paper competitions' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'MUN',
    title: { mn: 'Model United Nations (MUN)', en: 'Model United Nations (MUN)' },
    overview: {
      mn: 'Ахлах анги болон оюутнууд НҮБ-ын хороодын загвар хуралдаанд оролцож дипломат хэлэлцээ, англи хэл дээр илтгэх чадвараа хөгжүүлэх хөтөлбөр.',
      en: 'Diplomatic simulation conferences building negotiation, resolution drafting, and public speaking skills.',
    },
    statsLabel: { mn: 'MMUN ба сургуулийн клубууд', en: 'MMUN & University Clubs' },
    highlights: [
      { mn: 'Олон улсын харилцаа, тогтвортой хөгжлийн сэдвээр тогтоол бичих дадлага', en: 'Resolution drafting on global affairs and SDGs' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'Volunteering',
    title: { mn: 'Сайн дурын ажил (Volunteering)', en: 'National Volunteering Network' },
    overview: {
      mn: 'Монголын Сайн Дурынхны Төв (volunteers.mn) болон ССАЖЗЯ-ны “Volunteer+Plus” үндэсний стандартаар дамжин сайн дурын ажилд оролцох сувгууд.',
      en: 'Verified civic volunteering via Mongolian Volunteer Center (volunteers.mn) and the Volunteer+Plus framework.',
    },
    statsLabel: { mn: 'volunteers.mn · Үндэсний стандарт', en: 'volunteers.mn · National Standard' },
    highlights: [
      { mn: 'Сайн дурын ажилтны бүртгэл ба эрх зүйн хамгаалалтын жишиг', en: 'Aligned with national volunteer recognition & protection standards' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'Internships',
    title: { mn: 'Дадлага ба Хөдөлмөрийн эрх (Internships)', en: 'Student Internships & Labor Protections' },
    overview: {
      mn: 'Хөдөлмөрийн тухай хууль (2021)-ийн 142–144-р зүйлд заасан оюутан, 15–17 насны залуучуудын дадлага болон цагийн ажлын гэрээ, цагийн хязгаар.',
      en: 'Statutory rights for student interns and 15–17 teen workers under Mongolia’s 2021 Labor Code (Articles 142–144).',
    },
    statsLabel: { mn: 'Хөдөлмөрийн хууль 142–144', en: 'Labor Code Art. 142–144' },
    highlights: [
      { mn: '15–17 насныхан долоо хоногт 30 цаг хүртэл аюулгүй цагийн ажил хийх эрхтэй', en: 'Up to 30h/week light contract work permitted for ages 15–17' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'Conferences',
    title: { mn: 'Чуулган, хурал (Conferences)', en: 'Youth Conferences & Forums' },
    overview: {
      mn: 'JCI Монгол, МЗХ болон Соёл, спорт, аялал жуулчлал, залуучуудын яамны үндэсний болон бүсийн чуулга уулзалтууд.',
      en: 'Leadership conferences and policy assemblies hosted by JCI Mongolia, MYF, and MOCSTY.',
    },
    statsLabel: { mn: 'Дотоод ба бүсийн чуулган', en: 'Domestic Leadership Forums' },
    highlights: [
      { mn: 'Албан ёсны эвентийн товыг jcimongolia.org болон mocsty.gov.mn-ээс шалгана', en: 'Check live schedules via jcimongolia.org & mocsty.gov.mn' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'Youth programs',
    title: { mn: 'Залуучуудын хөтөлбөр (Youth Programs)', en: 'Youth Leadership Cohorts' },
    overview: {
      mn: 'Зориг Сангийн Залуу Манлайлал Хөтөлбөр (YLP-24) зэрэг урт хугацааны манлайлал, нийгмийн төслийн хөтөлбөрүүд.',
      en: 'Long-form leadership programs such as Zorig Foundation’s 8-month Young Leadership Program (YLP).',
    },
    statsLabel: { mn: 'Зориг Сан YLP-24', en: 'Zorig Foundation YLP-24' },
    highlights: [
      { mn: '25 хүртэлх насны залууст зориулсан 8 сарын төлбөргүй хөтөлбөр', en: '8-month tuition-free leadership residency up to age 25' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'Grants',
    title: { mn: 'Санхүүжилт ба Оюутны тэтгэлгийн сан (Grants)', en: 'Student Grants & Provincial Funds' },
    overview: {
      mn: 'Боловсролын зээлийн сан, Говийн Оюу сан болон хувийн хэвшлийн оюутны сургалтын төлбөрийн дэмжлэгийн сангууд.',
      en: 'Public and regional scholarship/grant funds including the Education Loan Fund and Gobi Oyu Fund.',
    },
    statsLabel: { mn: 'Боловсролын сангууд', en: 'Public & Regional Funds' },
    highlights: [
      { mn: 'БЗС ба орон нутгийн сангийн нээлттэй шалгуурыг албан ёсны сайтаас үзнэ үү', en: 'Verify active grant rounds directly on official fund portals' },
    ],
  },
  {
    tab: 'learn',
    subCategory: 'University application',
    title: {
      mn: 'Их сургуульд элсэх бэлтгэл & 1,000+ Сургуулийн Дата (BNX)',
      en: 'University Application Hub & 1,000+ University Database (BNX)',
    },
    overview: {
      mn: 'Их сургуульд элсэхээр зорьж буй Монгол залуус BNX платформ руу шууд холбогдож дэлхийн 1,000 гаруй их сургуулийн мэдээлэл, элсэлтийн шалгуур, тэтгэлэг болон эсээний зөвлөмжийг нэг дороос авна.',
      en: 'Direct integration with BNX — empowering Mongolian students applying to universities with 1,000+ university datasets and scholarship filters.',
    },
    statsLabel: { mn: '1,000+ их сургуулийн өгөгдөл · BNX', en: '1,000+ Global University Profiles via BNX' },
    highlights: [
      { mn: 'АНУ, БНХАУ, Монгол, БНСУ, Герман 5 улсын 100 их сургуулийн профиль NYV дотор бэлэн', en: '100 detailed profiles across 5 countries built directly inside NYV' },
      { mn: 'БНХАУ-ын бакалаврын элсэлтэд шаардагдах CSCA болон HSK, IELTS шалгуур', en: 'Includes CSCA, HSK, IELTS, TOPIK, and TestDaF thresholds' },
    ],
    externalUrl: 'https://bnx-six.vercel.app/',
    externalLabel: {
      mn: 'BNX — 1,000+ Их сургуулийн платформ руу орох',
      en: 'Launch BNX 1,000+ University Platform',
    },
    imageUrl: '/src/assets/images/hub_scholarships_campus_1796663245291.jpg',
  },
  {
    tab: 'learn',
    subCategory: 'Research',
    title: { mn: '1212.mn & Бодлогын судалгаа (Research)', en: 'Policy Research with 1212.mn & UN Data' },
    overview: {
      mn: 'Үндэсний Статистикийн Хорооны 1212.mn портал, UNFPA ба UNDP-ийн тайлангуудыг ашиглан нотолгоонд суурилсан дүгнэлт бичих арга зүй.',
      en: 'Research methods built around 1212.mn open statistics, UNFPA Youth Analysis, and UNDP reports.',
    },
    statsLabel: { mn: '1212.mn · UNFPA · UNDP', en: '1212.mn · UNFPA · UNDP' },
    highlights: [
      { mn: 'Аймаг болон насны бүлгийн албан ёсны тоо баримт татах гарын авлага', en: 'Working directly with official provincial & youth statistics' },
    ],
  },
  {
    tab: 'learn',
    subCategory: 'Leadership',
    title: { mn: 'Манлайлал (Leadership)', en: 'Civic Leadership & Facilitation' },
    overview: {
      mn: 'Зориг Сангийн YLP болон оюутны холбоодын туршлага дээр суурилсан манлайлал, баг удирдах ур чадвар.',
      en: 'Frameworks for student governance, ethical leadership, and community project management.',
    },
    statsLabel: { mn: 'Зориг Сан YLP загвар', en: 'Zorig YLP Framework' },
    highlights: [
      { mn: 'Сургууль ба орон нутгийн зөвлөл удирдах арга барил', en: 'Playbooks for student councils and youth clubs' },
    ],
  },
  {
    tab: 'learn',
    subCategory: 'Debate',
    title: { mn: 'Мэтгэлцээн (Debate)', en: 'Parliamentary Debate & Logic' },
    overview: {
      mn: 'Нотолгоонд суурилсан маргаан дэвшүүлэх, Монгол Улсын хуулийн заалтаар баримтжуулах мэтгэлцээний арга барил.',
      en: 'British Parliamentary and WSDC argumentation grounded in legal and statistical evidence.',
    },
    statsLabel: { mn: 'Парламентын формат', en: 'Parliamentary Format' },
    highlights: [
      { mn: 'legalinfo.mn болон d.parliament.mn эх сурвалжаас иш татах дадлага', en: 'Citing verified legal texts in policy debates' },
    ],
  },
  {
    tab: 'learn',
    subCategory: 'Public speaking',
    title: { mn: 'Илтгэх урлаг (Public Speaking)', en: 'Public Speaking & Civic Pitching' },
    overview: {
      mn: 'Олон нийтийн сонсгол, иргэдийн хурал дээр саналаа товч бөгөөд үнэмшилтэй илэрхийлэх практик дасгал.',
      en: 'Craft concise, factual remarks for municipal hearings and public policy panels.',
    },
    statsLabel: { mn: 'Иргэний илтгэл', en: 'Civic Speaking' },
    highlights: [
      { mn: 'Асуудал + Тоон баримт + Хуулийн шийдэл гэсэн 3 хэсэгт бүтэц', en: 'Issue + Evidence + Proposed Solution structure' },
    ],
  },
  {
    tab: 'learn',
    subCategory: 'Project management',
    title: { mn: 'D-Parliament & Төслийн удирдлага', en: 'D-Parliament Petitions & Project Design' },
    overview: {
      mn: 'Иргэдийн санаачилгыг хуулийн санал (d.parliament.mn) болон орон нутгийн төсөл болгон томьёолох арга зүй.',
      en: 'Structuring youth initiatives for municipal delivery and official d.parliament.mn consultations.',
    },
    statsLabel: { mn: 'd.parliament.mn хөтөч', en: 'd.parliament.mn Guide' },
    highlights: [
      { mn: 'Хуулийн төслийн хэлэлцүүлэгт санал илгээх алхамчилсан заавар', en: 'Step-by-step official legislative feedback guide' },
    ],
  },
  {
    tab: 'act',
    subCategory: 'Volunteer',
    title: { mn: 'Монголын Сайн Дурынхны Төв (volunteers.mn)', en: 'Mongolian Volunteer Center (volunteers.mn)' },
    overview: {
      mn: 'Улсын хэмжээний албан ёсны сайн дурын ажилд volunteers.mn порталаар бүртгүүлж оролцох.',
      en: 'Connect directly with active volunteer placements across Mongolia through volunteers.mn.',
    },
    statsLabel: { mn: 'volunteers.mn · Үндэсний сүлжээ', en: 'volunteers.mn · National Network' },
    highlights: [
      { mn: 'Сайн дурын ажилтны нийтлэг стандарт “Volunteer+Plus”', en: 'Aligned with the national Volunteer+Plus standard' },
    ],
    imageUrl: '/src/assets/images/hub_community_action_1796663245924.jpg',
  },
  {
    id: undefined,
    tab: 'act',
    subCategory: 'Join a project',
    title: { mn: 'D-Parliament хуулийн төсөлд санал өгөх', en: 'Join Parliamentary Bill Consultations' },
    overview: {
      mn: 'Хэлэлцэгдэж буй хуулийн төслүүдэд залуучуудын дуу хоолойг албан ёсоор хүргэх.',
      en: 'Submit citizen comments directly on live legislative bills at d.parliament.mn.',
    },
    statsLabel: { mn: 'd.parliament.mn · Шууд оролцоо', en: 'd.parliament.mn · Open' },
    highlights: [
      { mn: '2026 оны өсвөр үеийн цахим аюулгүй байдлын төсөл хэлэлцэгдэж байна', en: 'Includes the 2026 social media minor protection bill' },
    ],
  } as YouthHubSubcategoryGuide,
  {
    tab: 'act',
    subCategory: 'Start a project',
    title: { mn: 'Шинэ төсөл эхлүүлэх (Start a Project)', en: 'Launch Your Own Youth Initiative' },
    overview: {
      mn: 'Орон нутгийн асуудлыг шийдэх бодит санаачилгаа NYV платформ дээр нийтэлж, хамтрагч урих.',
      en: 'Publish your initiative directly to NYV to recruit collaborators across provinces.',
    },
    statsLabel: { mn: 'Шууд нийтлэх боломжтой', en: 'Community Publishing' },
    highlights: [
      { mn: 'Дээрх “Төсөл эхлүүлэх” товчоор өөрийн төслийг бүртгэнэ', en: 'Use the Start a Project button above to publish immediately' },
    ],
  },
  {
    tab: 'act',
    subCategory: 'Find teammates',
    title: { mn: 'Багийн гишүүн олох (Find Teammates)', en: 'Recruit Collaborators & Teammates' },
    overview: {
      mn: 'Тэтгэлэг, мэтгэлцээн болон нийгмийн төсөлд хамтран ажиллах багийн гишүүн хайх.',
      en: 'Connect with peers for debate teams, research, or local civic initiatives.',
    },
    statsLabel: { mn: 'Хамтын ажиллагааны самбар', en: 'Collaboration Board' },
    highlights: [
      { mn: 'Хот болон орон нутгийн холимог баг бүрдүүлэлт', en: 'Supports cross-province collaboration' },
    ],
  },
  {
    tab: 'impact',
    subCategory: 'Youth projects',
    title: { mn: 'Үндэсний тэтгэлэг ба оролцооны бодит үр дүн', en: 'Verified Youth Program Outcomes' },
    overview: {
      mn: '“Илгээлт-2100” (1,300+ суралцагч) болон “Оюу толгой” дотоодын тэтгэлэг (1,500+ оюутан)-ийн бодит хамрах хүрээ.',
      en: 'Documented national participation across Send-Off 2100 (1,300+ fellows) and Oyu Tolgoi (1,500+ scholars).',
    },
    statsLabel: { mn: '2,800+ бодит тэтгэлэгтэн', en: '2,800+ documented scholars' },
    highlights: [
      { mn: 'Эхний төгсөгчид аймаг орон нутагтаа мэргэжлээрээ ажиллаж байна', en: 'Graduates returning to contribute across provinces' },
    ],
    imageUrl: '/src/assets/images/youth_volunteers_rural_1796663247135.jpg',
  },
  {
    tab: 'impact',
    subCategory: 'Impact reports',
    title: { mn: 'Залуучуудын хөгжлийн индекс ба Стратеги (2026–2030)', en: 'Youth Development Index & 2026–2030 Strategy' },
    overview: {
      mn: 'Монгол Улс 0.770 оноотой 181 орноос 61-р байрт орсон албан ёсны үзүүлэлт ба 2030 он хүртэлх зорилт.',
      en: 'Mongolia’s 0.770 Global YDI score (61st/181) and 7 strategic reform pillars through 2030.',
    },
    statsLabel: { mn: 'YDI 0.770 · 61/181 улс', en: 'YDI 0.770 · #61/181' },
    highlights: [
      { mn: 'ССАЖЗЯ, UNFPA ба UNDP-ийн бодит үнэлгээн дээр суурилсан', en: 'Grounded in MOCSTY, UNFPA, and UNDP evaluations' },
    ],
  },
  {
    tab: 'impact',
    subCategory: 'Community problems',
    title: { mn: 'Өсвөр үеийн цахим аюулгүй байдал ба хуулийн шийдэл', en: 'Youth Digital Safety & Active Parliamentary Review' },
    overview: {
      mn: '2026 оны 10-р сард УИХ-ын олонх хэлэлцэхийг дэмжсэн Нийгмийн сүлжээнд хүүхдийн оролцооны хуулийн төсөл.',
      en: 'Active 2026 legislative initiative tackling cyber risks for under-13 and 13–16 youth.',
    },
    statsLabel: { mn: 'УИХ 80.4% санал · 2026.10', en: '80.4% Plenary Vote · Oct 2026' },
    highlights: [
      { mn: 'd.parliament.mn дээр нээлттэй хэлэлцэгдэж байна', en: 'Publicly trackable on d.parliament.mn' },
    ],
  },
];

export const DECISION_PULSE_QUESTIONS: DecisionPulseQuestion[] = [
  {
    id: 'pulse-social-media-bill',
    topic: { mn: '-18 нас ба Цахим хууль (2026)', en: '2026 Social Media Bill' },
    question: {
      mn: '“УИХ-д хэлэлцэгдэж буй 13–16 насныхны сошиал сүлжээний хязгаарлалтын хуулийн төслийг та хэрхэн дүгнэж байна?”',
      en: '“How do you view the 2026 bill restricting under-13s and requiring parent consent for 13–16s on social media?”',
    },
    audience: { mn: 'Өсвөр үе, эцэг эх, залуус', en: 'Teens, parents & youth' },
    options: [
      { id: 'support', label: { mn: 'Хүүхэд хамгаалалд зайлшгүй хэрэгтэй', en: 'Necessary to protect minors online' }, votes: 0 },
      { id: 'literacy', label: { mn: 'Хориглохоос илүү дижитал боловсрол чухал', en: 'Prioritize digital literacy over bans' }, votes: 0 },
      { id: 'enforcement', label: { mn: 'Хэрэгжилт ба хувийн нууцад эрсдэлтэй', en: 'Concerns over age-check & privacy' }, votes: 0 },
    ],
  },
  {
    id: 'pulse-university-major',
    topic: { mn: 'Боловсрол ба Хөдөлмөр', en: 'Higher Ed & Jobs' },
    question: {
      mn: '“ССАЖЗЯ-ны 2026–2030 стратегийн хүрээнд залууст ямар салбарын тэтгэлэг, ур чадвар хамгийн чухал вэ?”',
      en: '“Which priority skill track should youth scholarships focus on under the 2026–2030 strategy?”',
    },
    audience: { mn: 'Оюутан, ахлах анги', en: 'Students & Youth' },
    options: [
      { id: 'tech_ai', label: { mn: 'Технологи, өгөгдөл, инженерчлэл', en: 'Tech, Data & Engineering' }, votes: 0 },
      { id: 'green_energy', label: { mn: 'Сэргээгдэх эрчим хүч, экологи', en: 'Green Energy & Ecology' }, votes: 0 },
      { id: 'health_edu', label: { mn: 'Анагаах ухаан ба боловсрол', en: 'Healthcare & Education' }, votes: 0 },
      { id: 'law_policy', label: { mn: 'Төрийн бодлого, хууль эрх зүй', en: 'Public Policy & Law' }, votes: 0 },
    ],
  },
  {
    id: 'pulse-aimag-gap',
    topic: { mn: 'Орон нутгийн тэгш байдал', en: 'Regional Equity' },
    question: {
      mn: '“Аймаг, орон нутгийн залуучуудад ямар боломж хамгийн дутагдалтай байна?”',
      en: '“Which opportunity is most needed in Mongolia’s provinces (aimags)?”',
    },
    audience: { mn: '21 аймгийн залуус', en: 'Provincial Youth' },
    options: [
      { id: 'internships', label: { mn: 'Цалинтай дадлага ба анхны ажлын байр', en: 'Paid internships & first jobs' }, votes: 0 },
      { id: 'centers', label: { mn: 'Залуучуудын хөгжлийн төвийн үйлчилгээ', en: 'Active local Youth Centers' }, votes: 0 },
      { id: 'internet', label: { mn: 'Хурдан интернэт, судалгааны орчин', en: 'High-speed internet & study hubs' }, votes: 0 },
    ],
  },
];

export const POLICY_BILLS: PolicyBill[] = [
  {
    id: 'bill-social-media-minors',
    billCode: 'УИХ · ХУУЛИЙН ТӨСӨЛ · 2026',
    institution: { mn: 'УИХ · ЦХИХХЯ', en: 'Parliament · Ministry of Digital Dev.' },
    title: {
      mn: 'Нийгмийн сүлжээнд хүүхдийн оролцоог зохицуулах тухай хуулийн төсөл',
      en: 'Draft Law on Regulating Child Participation on Social Media (2026)',
    },
    stage: 'discussion',
    focusCategory: 'under_18',
    targetAgeGroup: { mn: '0–16 нас (-18 шууд)', en: 'Ages 0–16 (Direct Under-18)' },
    under18Relevance: 'high',
    updatedAt: '2026.10.29',
    youthImpactTitle: { mn: 'Бодит давуу ба сул тал', en: 'Real-world pros & cons' },
    youthImpactSummary: {
      mn: '2026 оны 10-р сарын сүүлчээр УИХ-ын чуулганы олонх 80.4%-иар хэлэлцэхийг дэмжсэн; 13 хүртэлх насыг хязгаарлах, 13–16 настанд зөвшөөрөл ба насны хамгаалалт тогтоох төсөл.',
      en: 'Supported for plenary debate by 80.4% of voting MPs in late October 2026; proposes banning accounts under 13 and requiring guardian controls for ages 13–16.',
    },
    under18Impact: {
      mn: '13 хүртэлх насны сурагч сошиал сүлжээнд хаяг нээхийг хориглох, 13–16 насныхны хувьд эцэг эхийн зөвшөөрөл ба насны аюулгүй тохиргоо шаардах тул ЕБС-ийн сурагчдын цахим хэрэглээнд шууд нөлөөлнө.',
      en: 'Directly impacts secondary students by banning accounts under age 13 and enforcing parental consent and restricted feeds for ages 13–16.',
    },
    pros: [
      { mn: 'Цахим дээрэлхэлт, зохисгүй контент ба донтолтоос -16 насныхныг хамгаална.', en: 'Protects under-16 minors from cyberbullying, harmful algorithms, and exploitation.' },
      { mn: 'Нийгмийн сүлжээний платформуудад нас баталгаажуулах, аюулгүй байдлын үүрэг ногдуулна.', en: 'Places statutory age-verification and child-safety duties on social platforms.' },
    ],
    cons: [
      { mn: 'Нас баталгаажуулах техникийн шийдэл нь хэрэглэгчдийн хувийн мэдээлэл алдагдах эрсдэл дагуулж болзошгүй.', en: 'Technical age-verification mechanisms carry privacy and personal data risks.' },
      { mn: 'Дижитал орчноор суралцах, олон улсын мэдээлэл авах 13–16 насныхны эрх хязгаарлагдах тал бий.', en: 'Could limit educational information and civic access for teens aged 13–16 if overly strict.' },
    ],
    details: {
      mn: 'Цахим хөгжил, инновац, харилцаа холбооны яамнаас боловсруулан d.parliament.mn системд нийтэлсэн уг төслийг 2026 оны 10-р сард УИХ-ын чуулганаар 80.4%-ийн саналаар хэлэлцэхийг дэмжиж, анхны хэлэлцүүлэгт шилжүүлсэн.',
      en: 'Initiated by the Ministry of Digital Development, Innovation and Communications and listed on d.parliament.mn; approved for floor debate by 80.4% of MPs in Oct 2026.',
    },
    keyChanges: [
      { mn: '13 хүртэлх насныханд сошиал бүртгэл хязгаарлах санал', en: 'Account restriction for children under 13' },
      { mn: '13–16 насанд эцэг эхийн зөвшөөрөл ба алгоритмын хяналт', en: 'Parental consent & safety defaults for ages 13–16' },
    ],
    sourceUrl: 'https://d.parliament.mn/',
    supportersCount: 0,
    concernCount: 0,
  },
  {
    id: 'bill-youth-law',
    billCode: 'МУ-ХУУЛЬ · 2017 · СТРАТЕГИ 2026–2030',
    institution: { mn: 'УИХ · ССАЖЗЯ', en: 'Parliament · MOCSTY' },
    title: {
      mn: 'Залуучуудын хөгжлийг дэмжих тухай хууль ба 2026–2030 Стратеги',
      en: 'Law on Supporting Youth Development & 2026–2030 Strategy',
    },
    stage: 'implementation',
    focusCategory: 'under_18',
    targetAgeGroup: { mn: '15–34 нас (-18 орно)', en: 'Ages 15–34 (incl. Under-18)' },
    under18Relevance: 'high',
    updatedAt: '2026.03',
    youthImpactTitle: { mn: 'Бодит давуу ба сул тал', en: 'Real-world pros & cons' },
    youthImpactSummary: {
      mn: '2017 оны суурь хууль болон ССАЖЗЯ-ны 2026–2030 стратеги (YDI 0.770 буюу 181 орноос 61-р байрыг эхний 56-д хүргэх 7 тулгуур зорилт).',
      en: '2017 foundational statute backed by the 2026–2030 7-pillar Youth Strategy aiming to advance Mongolia from 61st/181 (YDI 0.770) to top 56.',
    },
    under18Impact: {
      mn: '15–17 насныхан хуулийн дагуу “залуучууд”-д багтах боловч гэрээ хийх, бичил төслийн санхүүжилт авахад эрх зүйн чадамж хязгаарлагдмал хэвээр.',
      en: 'Teens 15–17 count as youth under law, yet still cannot sign grant or project contracts independently without guardian consent.',
    },
    pros: [
      { mn: '15–34 насны залуусыг төрийн бодлогод тодорхойлж, аймаг бүрд Залуучуудын хөгжлийн төв ажиллуулдаг.', en: 'Defines ages 15–34 in law and mandates Youth Development Centers in every aimag.' },
      { mn: '2026–2030 стратегиор хөдөлмөр эрхлэлт, сайн дурын стандарт, оролцоог 7 тулгуураар дэмжиж байна.', en: '2026–2030 Strategy sets 7 concrete pillars across employment, health, and civic voice.' },
    ],
    cons: [
      { mn: '-18 насныхны (15–17) санал зөвлөлийн түвшинд заавал биелэх хүчгүй.', en: 'Under-18 teen input remains advisory rather than binding.' },
      { mn: 'Орон нутгийн төвүүдийн төсөв, хүний нөөцийн хүртээмж жигд бус.', en: 'Provincial center budgets and staffing capacity vary widely across aimags.' },
    ],
    details: {
      mn: '2017 онд батлагдсан Монгол Улсын Залуучуудын хөгжлийг дэмжих тухай хууль болон ССАЖЗЯ-наас хэрэгжүүлж буй “Залуучуудын хөгжлийг дэмжих стратеги (2026–2030)”.',
      en: 'Assessment of Mongolia’s 2017 Law on Supporting Youth Development and MOCSTY’s 2026–2030 implementation strategy.',
    },
    keyChanges: [
      { mn: '15–34 насны иргэдийг дэмжих суурь хууль (~хүн амын 29%)', en: 'Statutory framework for ages 15–34 (~29% of population)' },
      { mn: '2026–2030 онд Дэлхийн индексийг 61-р байраас эхний 56-д ахиулах зорилт', en: '2026–2030 goal to rise from #61 to top 56 globally' },
    ],
    sourceUrl: 'https://mocsty.gov.mn/',
    supportersCount: 0,
    concernCount: 0,
  },
  {
    id: 'bill-child-protection',
    billCode: 'МУ-ХУУЛЬ · 2024',
    institution: { mn: 'УИХ · Гэр бүл, хөдөлмөр, нийгмийн хамгаалал', en: 'Parliament · Ministry of Family & Labor' },
    title: {
      mn: 'Хүүхэд хамгааллын тухай хууль (2024 шинэчилсэн найруулга)',
      en: 'Child Protection Law of Mongolia (2024 Revision)',
    },
    stage: 'implementation',
    focusCategory: 'under_18',
    targetAgeGroup: { mn: '0–17 нас (-18 шууд)', en: 'Ages 0–17 (Direct Under-18)' },
    under18Relevance: 'high',
    updatedAt: '2024.09.01',
    youthImpactTitle: { mn: '-18 насныханд шууд нөлөөлөх гол өөрчлөлт', en: 'Direct impact on under-18s' },
    youthImpactSummary: {
      mn: '2024 оны 1-р сарын 17-нд батлагдаж, 2024 оны 9-р сарын 1-нээс хэрэгжиж эхэлсэн; сургууль, хороо, сум бүрд хүүхэд хамгааллын нийгмийн ажилтан ажиллуулах хууль.',
      en: 'Passed Jan 17, 2024 and effective Sep 1, 2024; mandates child protection social workers across schools/soums and bans cyber/physical abuse.',
    },
    under18Impact: {
      mn: 'Сургууль, цахим орчинд -18 насныхныг хамгаалах нийгмийн ажилтны орон тоо баталгаажсан ч орон нутагт мэргэжлийн хүний нөөц бүрдүүлэх хэрэгцээ хэвээр.',
      en: 'Mandates trained social workers in schools and cyber-harm response, though rural soums still face qualified staffing gaps.',
    },
    pros: [
      { mn: 'Цахим болон сургуулийн орчинд хүүхдийн эсрэг дээрэлхэлт, хүчирхийллийг шууд хориглосон.', en: 'Explicitly outlaws online and school bullying and abuse against minors.' },
      { mn: 'Сургууль, сум, хороо бүрд хүүхэд хамгааллын нийгмийн ажилтан ажиллуулахыг хуульчилсан.', en: 'Mandates child protection social workers in schools, khoroos, and soums.' },
    ],
    cons: [
      { mn: 'Орон нутагт мэргэшсэн сэтгэл зүйч, нийгмийн ажилтны хүний нөөц дутмаг.', en: 'Shortage of certified child protection specialists in remote soums.' },
      { mn: '14–17 насны сурагчдын нууцлалтай санал гомдол мэдүүлэх суваг орон нутагт жигд бус.', en: 'Confidential reporting channels remain uneven in smaller communities.' },
    ],
    details: {
      mn: '2024 оны 1-р сарын 17-нд батлагдаж, 9-р сарын 1-нээс хүчин төгөлдөр мөрдөгдөж буй Хүүхэд хамгааллын тухай хуулийн шинэчилсэн найруулга.',
      en: 'Enacted Jan 17, 2024 and enforced from Sep 1, 2024 across Mongolian schools, communities, and digital spaces.',
    },
    keyChanges: [
      { mn: '2024.09.01-нээс хүчин төгөлдөр мөрдөгдөж буй шинэчилсэн найруулга', en: 'Effective September 1, 2024 nationwide' },
      { mn: 'Сургууль, хороо, сумын хүүхэд хамгааллын нийгмийн ажилтны орон тоо', en: 'Dedicated school & community social worker mandate' },
    ],
    sourceUrl: 'https://legalinfo.mn/',
    supportersCount: 0,
    concernCount: 0,
  },
  {
    id: 'bill-education-general',
    billCode: 'МУ-ХУУЛЬ · 2023',
    institution: { mn: 'УИХ · Боловсролын яам', en: 'Parliament · Ministry of Education' },
    title: {
      mn: 'Боловсролын ерөнхий хууль (2023)',
      en: 'General Law on Education of Mongolia (2023)',
    },
    stage: 'implementation',
    focusCategory: 'under_18',
    targetAgeGroup: { mn: '-18 ЕБС ба Оюутан', en: 'Under-18 & University' },
    under18Relevance: 'high',
    updatedAt: '2023.07.07',
    youthImpactTitle: { mn: 'Сурагчид (-18) болон элсэгчдэд үзүүлэх нөлөө', en: 'Impact on students & university applicants' },
    youthImpactSummary: {
      mn: '2023 оны 7-р сарын 7-нд батлагдсан; англи хэлийг үндсэн гадаад хэл болгож, олон улсын хөтөлбөр, тэгш хамруулах боловсролыг хуульчилсан суурь хууль.',
      en: 'Passed July 7, 2023; establishes English as Mongolia’s primary foreign language, validates international curricula, and enforces inclusive education.',
    },
    under18Impact: {
      mn: 'ЕБС-ийн сурагчид (-18) англи хэл болон олон улсын хөтөлбөрт бэлтгэх боломж өссөн ч хот, хөдөөгийн багшийн хүртээмжийн зөрүү оршсоор.',
      en: 'Expands English and international tracks for under-18 students, yet rural teacher availability still trails urban centers.',
    },
    pros: [
      { mn: 'Англи хэлийг үндсэн гадаад хэл болгож олон улсын хөтөлбөрийг хүлээн зөвшөөрсөн.', en: 'Establishes English as primary foreign language and validates international programs.' },
      { mn: 'Сургуулийн орчинд ялгаварлан гадуурхах, дээрэлхэхийг хориглож тэгш хамруулалтыг дэмжсэн.', en: 'Prohibits school bullying and guarantees inclusive learning accommodations.' },
    ],
    cons: [
      { mn: 'Хөдөө орон нутагт байгалийн ухаан, англи хэлний багшийн хомсдол бүрэн арилаагүй.', en: 'Rural schools still experience shortages of STEM and English teachers.' },
      { mn: 'Төрийн сургуулиудын анги дүүргэлт ба хичээлийн ачаалал өндөр хэвээр байна.', en: 'Classroom overcrowding in urban public schools limits individual support.' },
    ],
    details: {
      mn: '2023 оны 7-р сарын 7-нд УИХ-аар батлагдсан Боловсролын ерөнхий хуулийн хэрэгжилтийн нөхцөл.',
      en: 'Implementation assessment of Mongolia’s General Law on Education passed on July 7, 2023.',
    },
    keyChanges: [
      { mn: 'Олон улсын хөтөлбөр, кредитийн шилжилт', en: 'International curriculum & credit transfer' },
      { mn: 'Англи хэл ба тэгш хамруулах боловсрол', en: 'Primary English standard & inclusive schools' },
    ],
    sourceUrl: 'https://legalinfo.mn/',
    supportersCount: 0,
    concernCount: 0,
  },
  {
    id: 'bill-labor-minor',
    billCode: 'МУ-ХУУЛЬ · 142–144-Р ЗҮЙЛ',
    institution: { mn: 'УИХ · Хөдөлмөрийн тухай хууль (2021)', en: 'Parliament · Labor Law (2021)' },
    title: {
      mn: 'Хөдөлмөрийн тухай хууль — Насанд хүрээгүй (-18) хүний хөдөлмөр',
      en: 'Labor Law of Mongolia — Youth & Under-18 Employment (Art. 142–144)',
    },
    stage: 'implementation',
    focusCategory: 'under_18',
    targetAgeGroup: { mn: '15–17 нас (-18) · Цагийн ажил', en: 'Ages 15–17 (Under-18) · Work' },
    under18Relevance: 'high',
    updatedAt: '2022.01.01',
    youthImpactTitle: { mn: '-18 насны цагийн ажил, дадлагын бодит байдал', en: 'Pros & cons for 15–17 teen workers' },
    youthImpactSummary: {
      mn: '2021 оны хуулийн 142–144-р зүйл: 15–17 насныхан 7 хоногт 30 цаг хүртэл хөнгөн ажил эрхэлж цалинжих эрхтэй ба шөнийн ээлж, хүнд нөхцөлийг хориглоно.',
      en: 'Articles 142–144 permit 15–17 year-olds up to 30h/week of safe light work under formal contracts while banning night shifts and hazardous labor.',
    },
    under18Impact: {
      mn: '15–17 насны сурагч шөнийн ээлж, хүнд нөхцөлөөс хамгаалагдах ч зөвшөөрөл, бүртгэлийн шаардлагаас үүдэн ажил олгогчид өсвөр үеийг авах сонирхол бага.',
      en: 'Shields 15–17 teens from hazardous shifts, yet strict compliance duties discourage smaller businesses from hiring minors.',
    },
    pros: [
      { mn: '15–17 насныхныг шөнийн ээлж, хүнд хортой хөдөлмөрөөс бүрэн хамгаалсан.', en: 'Bans night shifts and hazardous duties for anyone under 18.' },
      { mn: 'Долоо хоногт 30 цаг хүртэл хөнгөн ажил эрхэлж, хөдөлмөрийн гэрээгээр цалинжих эрхтэй.', en: 'Allows light work up to 30h/week under formal wage contracts.' },
    ],
    cons: [
      { mn: 'Ажил олгогчийн бичиг баримт, хяналтын шаардлагаас болж -18 насныханд албан ажил олдох нь ховор.', en: 'Compliance red tape deters employers from offering part-time roles to minors.' },
      { mn: 'Албан бус цагийн ажил дээр цалингийн зөрчил гарах эрсдэл оршсоор байна.', en: 'Informal seasonal work can bypass written contract protections.' },
    ],
    details: {
      mn: '2021 онд батлагдаж 2022 оны 1-р сарын 1-нээс хэрэгжиж эхэлсэн Хөдөлмөрийн тухай хуулийн 142–144-р зүйл.',
      en: 'Articles 142–144 of Mongolia’s revised Labor Law (effective Jan 1, 2022) governing youth and minor employment.',
    },
    keyChanges: [
      { mn: '15–17 насны ажлын цагийн хязгаар (30 цаг/7 хоног)', en: '30-hour weekly cap for ages 15–17' },
      { mn: 'Насанд хүрээгүй хүнд хориглох ажлын жагсаалт', en: 'Strict ban on hazardous youth duties' },
    ],
    sourceUrl: 'https://legalinfo.mn/',
    supportersCount: 0,
    concernCount: 0,
  },
  {
    id: 'bill-personal-data',
    billCode: 'МУ-ХУУЛЬ · 2021',
    institution: { mn: 'УИХ · ЦХИХХЯ', en: 'Parliament · Ministry of Digital Dev.' },
    title: {
      mn: 'Хүний хувийн мэдээлэл хамгаалах тухай хууль (2021)',
      en: 'Personal Data Protection Law of Mongolia (2021)',
    },
    stage: 'result',
    focusCategory: 'digital_education',
    targetAgeGroup: { mn: 'Бүх нас · -16 цахим нууцлал', en: 'All Ages · Under-16 Privacy' },
    under18Relevance: 'high',
    updatedAt: '2022.05.01',
    youthImpactTitle: { mn: 'Цахим орчин дахь -18 ба залуучуудын өгөгдлийн эрх', en: 'Digital privacy rights for youth & minors' },
    youthImpactSummary: {
      mn: '2022 оны 5-р сарын 1-нээс хүчин төгөлдөр; 16-аас доош насны хүүхдийн хувийн болон биометрик мэдээллийг хууль ёсны төлөөлөгчийн зөвшөөрлөөр боловсруулах хууль.',
      en: 'Effective May 1, 2022; requires legal guardian consent for collecting personal or biometric data of minors under 16.',
    },
    under18Impact: {
      mn: '16-аас доош насны хүүхдийн хувийн өгөгдлийг эцэг эхийн зөвшөөрөлгүй цуглуулахыг хориглосон ч дотоодын веб, апп дээрх хяналтыг сайжруулах шаардлагатай.',
      en: 'Requires guardian consent for data on under-16s, though monitoring compliance on local platforms remains ongoing.',
    },
    pros: [
      { mn: 'Насанд хүрээгүй хүүхдийн зураг, биометрик өгөгдлийг зөвшөөрөлгүй ашиглахыг хориглосон.', en: 'Prohibits processing minor & biometric data without explicit legal consent.' },
      { mn: 'Цахим орчноос хувийн мэдээллээ устгуулах, хянах эрхийг хуульчилсан.', en: 'Grants statutory rights to consent withdrawal and data erasure.' },
    ],
    cons: [
      { mn: 'Апп, онлайн платформуудад хуулийн хэрэгжилтийг шалгах хяналт хангалтгүй.', en: 'Limited compliance audits across smaller apps and educational sites.' },
      { mn: 'Өсвөр үеийнхэн цахим эрхээ хамгаалах гомдол гаргах мэдлэг жигд бус.', en: 'Many students remain unaware of how to file formal privacy complaints.' },
    ],
    details: {
      mn: '2021 оны 12-р сард батлагдаж 2022 оны 5-р сарын 1-нээс хүчин төгөлдөр үйлчилж буй Хүний хувийн мэдээлэл хамгаалах тухай хууль.',
      en: 'Mongolia’s Personal Data Protection Law enacted in December 2021 and enforced from May 1, 2022.',
    },
    keyChanges: [
      { mn: '16-аас доош насны хүүхэд ба биометрик мэдээллийн тусгай хамгаалалт', en: 'Special safeguards for under-16 & biometric data' },
      { mn: 'Өгөгдөл устгуулах эрх', en: 'Right to data erasure' },
    ],
    sourceUrl: 'https://legalinfo.mn/',
    supportersCount: 0,
    concernCount: 0,
  },
  {
    id: 'bill-higher-ed-loan',
    billCode: 'МУ-ХУУЛЬ · 2023 · БЗС',
    institution: { mn: 'УИХ · Боловсролын яам · БЗС', en: 'Parliament · Education Loan Fund' },
    title: {
      mn: 'Дээд боловсролын тухай хууль (2023) ба Боловсролын зээлийн сангийн журам',
      en: 'Higher Education Law (2023) & Education Loan Fund Rules',
    },
    stage: 'implementation',
    focusCategory: 'youth_18_25',
    targetAgeGroup: { mn: '17–30 нас · Оюутан', en: 'Ages 17–30 · University' },
    under18Relevance: 'medium',
    updatedAt: '2023.07.07',
    youthImpactTitle: { mn: 'Их сургуулийн зээл, тэтгэлгийн давуу ба сул тал', en: 'Pros & cons of university loans & stipends' },
    youthImpactSummary: {
      mn: 'Дотоод, гадаадын их сургуулийн сургалтын төлбөрийн зээл, тэтгэлэг болон орон нутагт ажилласан төгсөгчийн чөлөөлөлтийг зохицуулдаг хууль, журам.',
      en: 'Governs domestic and overseas tuition loans, transparent scoring, and loan relief for rural graduates.',
    },
    under18Impact: {
      mn: '17 настай төгсөгчид тэтгэлэгт өргөдөл өгч чадах ч зээлийн гэрээ байгуулахад заавал насанд хүрсэн батлан даагч шаарддаг.',
      en: '17-year-old graduates can apply for aid, yet signing a student loan contract requires an adult guarantor.',
    },
    pros: [
      { mn: 'Дэлхийн шилдэг сургууль болон эрэлттэй мэргэжлээр зээл, тэтгэлэг авах боломжтой.', en: 'Supports tuition for priority domestic majors and top global universities.' },
      { mn: 'Орон нутагт ажилласан төгсөгчийн сургалтын зээлийг чөлөөлөх зохицуулалттай.', en: 'Provides loan relief pathways for graduates working in rural aimags.' },
    ],
    cons: [
      { mn: 'Оюутны зээл, тэтгэлгийн шалгаруулалт ба эргэн төлөлтийн ил тод байдалд хяналт чухал.', en: 'Youth emphasize strict public transparency in recipient selection and repayment.' },
      { mn: 'Барьцаа, батлан даагчийн шаардлага бага орлоготой өрхийн оюутанд хүндрэлтэй.', en: 'Guarantor requirements can pose barriers for low-income households.' },
    ],
    details: {
      mn: '2023 оны 7-р сарын 7-нд батлагдсан Дээд боловсролын тухай хууль болон БЗС-гийн шинэчилсэн журам.',
      en: 'Implementation of the July 2023 Higher Education Law and Education Loan Fund governance rules.',
    },
    keyChanges: [
      { mn: 'Ил тод онооны шалгуур нэвтрүүлэх зохицуулалт', en: 'Merit-based selection transparency' },
      { mn: 'Орон нутагт ажилласан залуусын зээл хөнгөлөлт', en: 'Rural service loan forgiveness' },
    ],
    sourceUrl: 'https://legalinfo.mn/',
    supportersCount: 0,
    concernCount: 0,
  },
];
