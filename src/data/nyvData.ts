import type {
  DecisionPulseQuestion,
  NewsItem,
  PolicyBill,
  RegionalAnalyticsSet,
  ReportItem,
  SurveyItem,
  YouthHubItem,
  YouthOrganization,
  YouthVoiceOption,
} from '../types/portal';

export const HERO_SLIDES: NewsItem[] = [
  {
    id: 'hero-1',
    category: 'national',
    categoryLabel: { mn: 'Үндэсний чуулган', en: 'National Forum' },
    title: {
      mn: 'Монголын залуучуудын оролцоог нэмэгдүүлэх үндэсний хэлэлцүүлэг зохион байгуулагдлаа.',
      en: 'National dialogue convened to expand Mongolian youth participation in public policy.',
    },
    summary: {
      mn: '21 аймаг, 9 дүүргийн 450 гаруй залуучуудын төлөөлөл оролцож, боловсрол, хөдөлмөр эрхлэлт, иргэний оролцооны бодлогын зөвлөмжийг нэгтгэлээ.',
      en: 'Over 450 youth delegates from 21 provinces and 9 districts consolidated policy recommendations on education, employment, and civic engagement.',
    },
    body: [
      {
        mn: 'Улаанбаатар хотноо 2026 оны 11 дүгээр сарын 24-нд National Youth Voice (NYV) платформын санаачилгаар “Монголын залуучуудын оролцоог нэмэгдүүлэх үндэсний хэлэлцүүлэг” албан ёсоор зохион байгуулагдлаа.',
        en: 'On November 24, 2026, the National Youth Voice (NYV) platform convened the National Dialogue on Expanding Youth Participation in Ulaanbaatar.',
      },
      {
        mn: 'Хэлэлцүүлгийн үеэр орон нутгийн залуучуудын зөвлөлүүд, их дээд сургуулийн оюутны холбоод, судалгааны байгууллагуудын төлөөлөл нийт 18 зүйл бүхий бодлогын саналыг холбогдох яамд болон Улсын Их Хурлын байнгын хороодод хүргүүлэхээр тогтов.',
        en: 'Delegates from provincial youth councils, university student unions, and research institutes finalized an 18-point policy memorandum for submission to relevant ministries and parliamentary standing committees.',
      },
      {
        mn: 'Уг зөвлөмжид залуучуудын анхны хөдөлмөр эрхлэлтийг дэмжих татварын урамшуулал, орон нутгийн дижитал дэд бүтцийн хүртээмж, мөн шийдвэр гаргах түвшинд залуучуудын төлөөллийг баталгаажуулах механизмыг тусгажээ.',
        en: 'Key provisions include first-time youth employment incentives, expanded regional digital infrastructure, and structured youth representation across local governance councils.',
      },
    ],
    publishedAt: '2026.11.24',
    imageUrl: '/src/assets/images/nyv_hero_forum_1796134360031.jpg',
    author: { mn: 'НҮЗ Хэвлэл мэдээллийн алба', en: 'NYV Communications Office' },
    readMinutes: 4,
    featured: true,
  },
  {
    id: 'hero-2',
    category: 'education',
    categoryLabel: { mn: 'Боловсрол ба Судалгаа', en: 'Education & Research' },
    title: {
      mn: 'Их, дээд сургууль болон МСҮТ-ийн оюутнуудын судалгааны тэтгэлэгт хөтөлбөр зарлагдлаа.',
      en: 'National research fellowship launched for university and vocational students.',
    },
    summary: {
      mn: 'Залуу судлаачдын нийгмийн бодлого, уур амьсгалын өөрчлөлт, орон нутгийн эдийн засгийн чиглэлээр хийх бие даасан судалгааг дэмжинэ.',
      en: 'Supporting independent youth-led policy research on social development, climate resilience, and regional economic growth.',
    },
    body: [
      {
        mn: 'Үндэсний Залуучуудын Дуу Хоолой (NYV) судалгааны хэлтсээс 2027 оны залуу судлаачдын тэтгэлэгт хөтөлбөрийн бүртгэлийг эхлүүллээ.',
        en: 'The Research Division of National Youth Voice (NYV) has opened applications for the 2027 Youth Policy Research Fellowship.',
      },
      {
        mn: 'Шалгарсан 30 судалгааны баг 6 сарын хугацаанд зөвлөх судлаачдын удирдлага дор ажиллаж, үр дүнгээ “Mongolia Youth Report 2027” эмхэтгэлд хэвлүүлнэ.',
        en: 'Thirty selected teams will work with senior policy mentors over six months, with findings published in the Mongolia Youth Report 2027.',
      },
    ],
    publishedAt: '2026.11.19',
    imageUrl: '/src/assets/images/nyv_hero_library_1796134360258.jpg',
    author: { mn: 'Бодлогын судалгааны төв', en: 'Policy Research Center' },
    readMinutes: 3,
    featured: true,
  },
  {
    id: 'hero-3',
    category: 'youth',
    categoryLabel: { mn: 'Орон нутгийн хөгжил', en: 'Regional Development' },
    title: {
      mn: 'Баруун болон Хангайн бүсийн залуучуудын зөвлөлийн хамтарсан чуулган амжилттай боллоо.',
      en: 'Joint assembly of Western and Khangai regional youth councils concludes.',
    },
    summary: {
      mn: 'Орон нутгийн залуучуудын ажлын байр, орон сууцны хүртээмж, малчин залуучуудын нийгмийн баталгааны асуудлыг хэлэлцэв.',
      en: 'Addressing regional employment, youth housing access, and social protections for young herder households.',
    },
    body: [
      {
        mn: 'Хангайн болон Баруун бүсийн 10 аймгийн залуучуудын төлөөлөгчид бүс нутгийн хөгжлийн тэргүүлэх чиглэлүүдийг тодорхойлох хамтарсан зөвлөлгөөнийг зохион байгууллаа.',
        en: 'Delegates from ten provinces in the Western and Khangai regions convened to align regional youth priorities for 2027.',
      },
      {
        mn: 'Тус чуулганаар сум, аймаг бүрд залуучуудын нээлттэй санал асуулгын цэг ажиллуулах санаачилгыг дэмжив.',
        en: 'The assembly endorsed establishing open civic polling desks in every provincial and soum center.',
      },
    ],
    publishedAt: '2026.11.14',
    imageUrl: '/src/assets/images/nyv_news_regions_1796134361713.jpg',
    author: { mn: 'Орон нутгийн сүлжээ', en: 'Regional Network Desk' },
    readMinutes: 5,
    featured: true,
  },
];

export const WEEKLY_FEATURED_NEWS: NewsItem = {
  id: 'weekly-1',
  category: 'society',
  categoryLabel: { mn: 'Долоо хоногийн онцлох', en: 'Weekly Spotlight' },
  title: {
    mn: 'Залуучуудын сайн дурын оролцоо ба нийгмийн санаачилгын нэгдсэн бүртгэл нээгдлээ',
    en: 'Unified registry launched for youth civic volunteering and community initiatives',
  },
  summary: {
    mn: 'Улсын хэмжээнд үйл ажиллагаа явуулж буй залуучуудын сайн дурын байгууллагууд нэгдсэн мэдээллийн санд бүртгүүлэх боломжтой болов.',
    en: 'Youth volunteer networks nationwide can now register initiatives into the central civic participation database.',
  },
  body: [
    {
      mn: 'Сайн дурын ажил болон олон нийтийн санаачилгыг бодлогын түвшинд үнэлэх, залуучуудын иргэний оролцооны цагийг баталгаажуулах нэгдсэн систем ашиглалтад орлоо.',
      en: 'A unified national registry has launched to recognize youth civic volunteering hours and connect local community initiatives with institutional support.',
    },
    {
      mn: 'Уг бүртгэлээр дамжуулан орон нутгийн байгаль хамгаалал, боловсролын тэгш хүртээмж, ахмад настны халамжийн хөтөлбөрүүдэд оролцсон залуучууд албан ёсны тодорхойлолт авах боломжтой.',
      en: 'Participants engaged in environmental stewardship, educational tutoring, and community care programs can receive verified civic engagement certificates.',
    },
  ],
  publishedAt: '2026.11.22',
  imageUrl: '/src/assets/images/nyv_weekly_spotlight_1796134360548.jpg',
  author: { mn: 'Иргэний оролцооны хэлтэс', en: 'Civic Engagement Division' },
  readMinutes: 3,
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    category: 'national',
    categoryLabel: { mn: 'Үндэсний мэдээ', en: 'National News' },
    title: {
      mn: 'Залуучуудын хөгжлийн үндэсний хөтөлбөрийн 2027 оны төлөвлөлтөд иргэдийн саналыг авч эхэллээ',
      en: 'Public consultation opens for the 2027 National Youth Development Plan',
    },
    summary: {
      mn: 'Ирэх оны залуучуудын бодлогын төсөв, хөтөлбөрийн чиглэлд 15–34 насны залуучуудаас нээлттэй санал авч байна.',
      en: 'Citizens aged 15–34 are invited to submit priorities for the upcoming national youth policy budget and programs.',
    },
    body: [
      {
        mn: '2027 оны Залуучуудын хөгжлийн үндэсний хөтөлбөрийн төсөлд тусгах саналыг NYV порталаар дамжуулан 30 хоногийн хугацаанд нээлттэй хүлээн авч байна.',
        en: 'The 30-day public consultation period for the 2027 National Youth Development Plan is now open through the NYV portal.',
      },
      {
        mn: 'Нийт ирүүлсэн саналыг бүс нутаг, насны бүлгээр ангилан бодлогын хэлэлцүүлэгт шууд тусгана.',
        en: 'All submissions will be categorized by region and age cohort for direct review during parliamentary policy hearings.',
      },
    ],
    publishedAt: '2026.11.21',
    imageUrl: '/src/assets/images/nyv_hero_forum_1796134360031.jpg',
    author: { mn: 'Бодлогын хэлтэс', en: 'Policy Desk' },
    readMinutes: 4,
  },
  {
    id: 'news-2',
    category: 'education',
    categoryLabel: { mn: 'Боловсрол', en: 'Education' },
    title: {
      mn: 'Дижитал ур чадвар ба технологийн боловсролын үндэсний сургалтын хөтөлбөр шинэчлэгдлээ',
      en: 'National curriculum updated for youth digital skills and software literacy',
    },
    summary: {
      mn: 'Орон нутгийн ерөнхий боловсролын сургуулиуд болон политехник коллежуудад орчин үеийн өгөгдөл, программчлалын модуль нэвтрүүлэв.',
      en: 'Modern data literacy and software engineering modules introduced across regional secondary schools and polytechnic colleges.',
    },
    body: [
      {
        mn: 'Технологийн салбарын мэргэжилтнүүд болон боловсролын байгууллагуудын хамтарсан ажлын хэсэг сургалтын шинэ стандартыг баталлаа.',
        en: 'A joint task force of educators and technology specialists approved updated national digital literacy benchmarks.',
      },
    ],
    publishedAt: '2026.11.18',
    imageUrl: '/src/assets/images/nyv_news_digital_1796134362424.jpg',
    author: { mn: 'Боловсролын шинжилгээний баг', en: 'Education Analytics Team' },
    readMinutes: 3,
  },
  {
    id: 'news-3',
    category: 'youth',
    categoryLabel: { mn: 'Залуучууд', en: 'Youth' },
    title: {
      mn: '21 аймгийн залуучуудын зөвлөлийн удирдлагын чадавх бэхжүүлэх сургалт эхэллээ',
      en: 'Leadership and governance workshop begins for 21 provincial youth councils',
    },
    summary: {
      mn: 'Аймаг, орон нутгийн түвшинд судалгаанд суурилсан санал дүгнэлт боловсруулах арга зүйг эзэмшүүлж байна.',
      en: 'Equipping regional youth council coordinators with evidence-based policy drafting and public survey methodologies.',
    },
    body: [
      {
        mn: 'Хөтөлбөрийн хүрээнд аймаг бүрийн төлөөлөгчид орон нутгийн төсвийн хэлэлцүүлэгт залуучуудын байр суурийг илэрхийлэх практик дадлага хийнэ.',
        en: 'Provincial coordinators will complete practical training on presenting youth impact assessments during local budget hearings.',
      },
    ],
    publishedAt: '2026.11.15',
    imageUrl: '/src/assets/images/nyv_news_regions_1796134361713.jpg',
    author: { mn: 'Орон нутгийн зохицуулалт', en: 'Regional Coordination' },
    readMinutes: 4,
  },
  {
    id: 'news-4',
    category: 'society',
    categoryLabel: { mn: 'Нийгэм', en: 'Society' },
    title: {
      mn: 'Залуу гэр бүлийн орон сууцны хүртээмжийн талаарх нээлттэй сонсгол болов',
      en: 'Public hearing held on housing affordability for young Mongolian families',
    },
    summary: {
      mn: 'Ипотекийн хөнгөлөлттэй зээлийн шалгуур, түрээсийн орон сууцны сангийн хүртээмжийг нэмэгдүүлэх саналуудыг хэлэлцэв.',
      en: 'Stakeholders reviewed mortgage eligibility reforms and expanded municipal rental housing funds for young households.',
    },
    body: [
      {
        mn: 'Сонсголд оролцсон залуучуудын төлөөлөл анх удаа орон сууц худалдан авч буй залуу гэр бүлийн урьдчилгаа төлбөрийн баталгааг өргөжүүлэх шаардлагатайг онцлов.',
        en: 'Youth delegates emphasized expanding down-payment guarantee programs for first-time homebuyers.',
      },
    ],
    publishedAt: '2026.11.11',
    imageUrl: '/src/assets/images/nyv_weekly_spotlight_1796134360548.jpg',
    author: { mn: 'Нийгмийн бодлогын алба', en: 'Social Policy Unit' },
    readMinutes: 5,
  },
  {
    id: 'news-5',
    category: 'international',
    categoryLabel: { mn: 'Олон улсын мэдээ', en: 'International' },
    title: {
      mn: 'Зүүн Азийн залуучуудын бодлогын сүлжээний уулзалтад Монголын төлөөлөгчид оролцлоо',
      en: 'Mongolian delegation participates in East Asia Youth Policy Forum',
    },
    summary: {
      mn: 'Бүс нутгийн орнуудын залуучуудын хөдөлмөр эрхлэлт, ногоон шилжилтийн сайн туршлагыг солилцлоо.',
      en: 'Exchanging regional best practices on youth employment transitions and green skill development.',
    },
    body: [
      {
        mn: 'Уулзалтын үеэр NYV платформоос Монгол Улсын залуучуудын дижитал санал асуулгын загвар, нээлттэй өгөгдлийн аргачлалыг танилцуулав.',
        en: 'The NYV delegation presented Mongolia’s digital civic survey architecture and open youth statistics framework.',
      },
    ],
    publishedAt: '2026.11.06',
    imageUrl: '/src/assets/images/nyv_hero_library_1796134360258.jpg',
    author: { mn: 'Олон улсын харилцаа', en: 'International Affairs' },
    readMinutes: 3,
  },
  {
    id: 'news-6',
    category: 'education',
    categoryLabel: { mn: 'Боловсрол', en: 'Education' },
    title: {
      mn: 'Мэргэжлийн боловсрол ба хөдөлмөрийн зах зээлийн уялдаа сэдэвт судалгаа нийтлэгдлээ',
      en: 'New policy brief examines alignment between vocational education and labor demand',
    },
    summary: {
      mn: 'Ажил олгогчид болон төгсөгчдийн ур чадварын зөрүүг бууруулах 5 үндсэн зөвлөмжийг танилцуулав.',
      en: 'Outlining five policy recommendations to bridge skill gaps between graduates and employers.',
    },
    body: [
      {
        mn: 'Судалгаанд 1,800 гаруй төгсөгч болон 140 ажил олгогч байгууллагын саналыг нэгтгэн шинжилжээ.',
        en: 'The study synthesizes responses from over 1,800 recent graduates and 140 domestic employers.',
      },
    ],
    publishedAt: '2026.11.02',
    imageUrl: '/src/assets/images/nyv_news_digital_1796134362424.jpg',
    author: { mn: 'Судалгааны хүрээлэн', en: 'Research Institute' },
    readMinutes: 4,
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
      mn: 'Ерөнхий боловсрол, их дээд сургуулийн сургалтын чанар, тэтгэлэг болон орон нутгийн хүртээмжийн үнэлгээ.',
      en: 'Evaluating teaching quality, scholarship access, and regional educational equity across schools and universities.',
    },
    targetAudience: { mn: '15–29 насны суралцагчид', en: 'Students aged 15–29' },
    participantsCount: 3420,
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
      mn: 'Анхны ажлын байр олох боломж, цалингийн түвшин, дадлагажих хөтөлбөр ба гарааны бизнесийн дэмжлэг.',
      en: 'Assessing first-job placement, wage adequacy, internship pathways, and youth entrepreneurship support.',
    },
    targetAudience: { mn: '18–34 насны залуучууд', en: 'Youth aged 18–34' },
    participantsCount: 2890,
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
      mn: 'Дижитал хэрэглээ ба технологийн хөгжил',
      en: 'Digital Literacy & Technology Adoption',
    },
    description: {
      mn: 'Цахим засаглалын үйлчилгээний хүртээмж, интернэтийн чанар, хиймэл оюун ба дижитал аюулгүй байдал.',
      en: 'Measuring e-governance usability, internet access across provinces, and digital safety awareness.',
    },
    targetAudience: { mn: '15–34 насны бүх оролцогчид', en: 'All youth aged 15–34' },
    participantsCount: 2150,
    closingDate: '2026.12.28',
    status: 'open',
    questions: [
      {
        id: 'q1',
        prompt: {
          mn: 'Та төрийн цахим үйлчилгээг ашиглахад хэр хялбар байдаг вэ?',
          en: 'How accessible do you find digital public services?',
        },
        type: 'single',
        required: true,
        options: [
          { id: 'easy', label: { mn: 'Хялбар, ойлгомжтой', en: 'Accessible and clear' } },
          { id: 'partial', label: { mn: 'Зарим үйлчилгээ төвөгтэй', en: 'Partially complex' } },
          { id: 'hard', label: { mn: 'Хүртээмж хангалтгүй', en: 'Insufficient access' } },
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
      mn: 'Залуучуудын нийгмийн оролцоо',
      en: 'Youth Civic & Social Participation',
    },
    description: {
      mn: 'Орон нутгийн шийдвэр гаргах үйл явц, сайн дурын үйл ажиллагаа, залуучуудын зөвлөлд оролцох идэвх.',
      en: 'Understanding youth participation in municipal decision-making, volunteering, and civic councils.',
    },
    targetAudience: { mn: '16–34 насны иргэд', en: 'Citizens aged 16–34' },
    participantsCount: 1960,
    closingDate: '2026.12.30',
    status: 'open',
    questions: [
      {
        id: 'q1',
        prompt: {
          mn: 'Та орон нутгийн бодлого, төсвийн хэлэлцүүлэгт ямар сувгаар оролцохыг илүүд үздэг вэ?',
          en: 'Which channel do you prefer for participating in local policy consultations?',
        },
        type: 'single',
        required: true,
        options: [
          { id: 'digital_portal', label: { mn: 'Цахим санал асуулгын портал', en: 'Online public opinion portal' } },
          { id: 'open_forum', label: { mn: 'Нээлттэй хэлэлцүүлэг, уулзалт', en: 'In-person town halls' } },
          { id: 'council', label: { mn: 'Залуучуудын зөвлөлөөр дамжуулан', en: 'Via youth councils' } },
        ],
      },
    ],
  },
  {
    id: 'survey-environment',
    title: {
      mn: 'Байгаль орчны талаарх залуучуудын үзэл бодол',
      en: 'Youth Perspectives on Environment & Climate',
    },
    description: {
      mn: 'Агаарын бохирдол, цөлжилт, усны нөөц болон ногоон хотын төлөвлөлтийн талаарх залуучуудын байр суурь.',
      en: 'Gathering youth views on air quality, desertification, water conservation, and sustainable urban planning.',
    },
    targetAudience: { mn: '15–34 насны залуучууд', en: 'Youth aged 15–34' },
    participantsCount: 2060,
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
    votes: 3840,
    color: '#B72429',
  },
  {
    id: 'employment',
    label: { mn: 'Хөдөлмөр эрхлэлт', en: 'Employment' },
    votes: 3360,
    color: '#000000',
  },
  {
    id: 'participation',
    label: { mn: 'Нийгмийн оролцоо', en: 'Civic Participation' },
    votes: 2240,
    color: '#7D181C',
  },
  {
    id: 'environment',
    label: { mn: 'Байгаль орчин', en: 'Environment' },
    votes: 1790,
    color: '#667085',
  },
  {
    id: 'other',
    label: { mn: 'Бусад', en: 'Other' },
    votes: 1250,
    color: '#D4BE98',
  },
];

export const BASE_ANALYTICS: RegionalAnalyticsSet = {
  kpis: {
    participants: 12480,
    completedSurveys: 5,
    representedProvinces: 21,
    researchReports: 14,
  },
  ageDistribution: [
    { group: '15–19', share: 22 },
    { group: '20–24', share: 36 },
    { group: '25–29', share: 27 },
    { group: '30–34', share: 15 },
  ],
  regionalDistribution: [
    { name: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' }, participants: 5740, share: 46 },
    { name: { mn: 'Төвийн бүс', en: 'Central Region' }, participants: 1995, share: 16 },
    { name: { mn: 'Хангайн бүс', en: 'Khangai Region' }, participants: 1870, share: 15 },
    { name: { mn: 'Баруун бүс', en: 'Western Region' }, participants: 1625, share: 13 },
    { name: { mn: 'Зүүн бүс', en: 'Eastern Region' }, participants: 1250, share: 10 },
  ],
  educationStats: [
    { name: { mn: 'Дээд боловсрол', en: 'Higher Education' }, value: 48, color: '#B72429' },
    { name: { mn: 'Оюутан / Суралцагч', en: 'Currently Enrolled' }, value: 29, color: '#000000' },
    { name: { mn: 'МСҮТ / Мэргэжлийн', en: 'Vocational / TVET' }, value: 14, color: '#667085' },
    { name: { mn: 'Бүрэн дунд ба бусад', en: 'Secondary & Other' }, value: 9, color: '#D4BE98' },
  ],
  youthPriorities: [
    { topic: { mn: 'Чанартай ажлын байр ба цалин', en: 'Quality jobs & fair wages' }, percent: 78 },
    { topic: { mn: 'Боловсролын тэгш хүртээмж', en: 'Equitable education access' }, percent: 71 },
    { topic: { mn: 'Анхны орон сууцны дэмжлэг', en: 'First-home affordability' }, percent: 64 },
    { topic: { mn: 'Агаарын бохирдол ба эко орчин', en: 'Clean air & environment' }, percent: 59 },
    { topic: { mn: 'Иргэний шийдвэр гаргалтын оролцоо', en: 'Civic decision-making voice' }, percent: 52 },
  ],
  participationTrends: [
    { month: '06 сар', responses: 1240 },
    { month: '07 сар', responses: 1510 },
    { month: '08 сар', responses: 1780 },
    { month: '09 сар', responses: 2340 },
    { month: '10 сар', responses: 2690 },
    { month: '11 сар', responses: 2920 },
  ],
};

export const REPORTS: ReportItem[] = [
  {
    id: 'report-2027',
    code: 'NYV-AR-2027',
    title: {
      mn: 'MONGOLIA YOUTH REPORT 2027',
      en: 'MONGOLIA YOUTH REPORT 2027',
    },
    publisher: {
      mn: 'Үндэсний Залуучуудын Дуу Хоолой (NYV)',
      en: 'National Youth Voice (NYV)',
    },
    publishedAt: '2026.11.20',
    pages: 148,
    summary: {
      mn: 'Монгол Улсын 15–34 насны залуучуудын боловсрол, хөдөлмөр эрхлэлт, дижитал шилжилт, орон нутгийн хөгжлийн төлөв байдлыг харуулсан үндэсний жилийн нэгдсэн тайлан.',
      en: 'Flagship annual synthesis examining education, employment, digital transformation, and regional civic participation among Mongolian youth aged 15–34.',
    },
    keyFindings: [
      {
        mn: 'Хөдөлмөрийн зах зээлд шинээр орж буй залуучуудын 64% нь дадлагын хөтөлбөрийг өргөжүүлэх шаардлагатай гэж үзсэн (туршилтын жишээ үзүүлэлт).',
        en: '64% of labor-market entrants highlighted expanded paid internship pathways as a primary need (demonstration benchmark).',
      },
      {
        mn: 'Орон нутгийн залуучуудын зөвлөлөөр дамжуулан саналаа илэрхийлэх итгэл сүүлийн жилд өсөх хандлагатай байна.',
        en: 'Confidence in submitting policy priorities via regional youth councils showed steady upward momentum.',
      },
    ],
    coverImageUrl: '/src/assets/images/nyv_report_cover_1796134362279.jpg',
    accentVariant: 'red',
  },
  {
    id: 'report-employment',
    code: 'NYV-PB-2026-09',
    title: {
      mn: 'Залуучуудын хөдөлмөр эрхлэлт ба анхны ажлын байрны судалгаа',
      en: 'Youth Employment & First-Job Transition Study',
    },
    publisher: {
      mn: 'NYV Бодлогын судалгааны төв',
      en: 'NYV Policy Research Center',
    },
    publishedAt: '2026.10.12',
    pages: 64,
    summary: {
      mn: 'Төгсөгчдийн ур чадварын нийцэл, цалинтай дадлагын тогтолцоо, орон нутгийн хөдөлмөр эрхлэлтийн бодлогын шинжилгээ.',
      en: 'Analysis of graduate skill matching, structured paid internships, and regional employment incentives.',
    },
    keyFindings: [
      {
        mn: 'Их дээд сургуулийн сүүлийн курсийн оюутнуудын практик дадлагын цагийг нэмэгдүүлэх зөвлөмж.',
        en: 'Recommendations to expand credited workplace practicums during final university semesters.',
      },
    ],
    accentVariant: 'black',
  },
  {
    id: 'report-digital',
    code: 'NYV-PB-2026-07',
    title: {
      mn: 'Дижитал оролцоо ба цахим засаглалын хүртээмжийн тайлан',
      en: 'Digital Participation & E-Governance Accessibility Brief',
    },
    publisher: {
      mn: 'NYV Инноваци, өгөгдлийн алба',
      en: 'NYV Data & Innovation Unit',
    },
    publishedAt: '2026.09.04',
    pages: 52,
    summary: {
      mn: 'Хот болон орон нутгийн залуучуудын цахим үйлчилгээ, өгөгдлийн ур чадварын ялгааг бууруулах бодлогын баримт бичиг.',
      en: 'Policy brief addressing urban-rural digital service gaps and youth data literacy programs.',
    },
    keyFindings: [
      {
        mn: 'Сумын төвийн залуучуудын цахим оролцооны дэд бүтцийг шинэчлэх шаардлага.',
        en: 'Priority upgrades identified for soum-level civic connectivity hubs.',
      },
    ],
    accentVariant: 'cream',
  },
  {
    id: 'report-climate',
    code: 'NYV-PB-2026-05',
    title: {
      mn: 'Ногоон шилжилт ба залуучуудын оролцооны үндэсний тойм',
      en: 'Green Transition & Youth Environmental Action Review',
    },
    publisher: {
      mn: 'Байгаль орчны бодлогын зөвлөл',
      en: 'Environmental Policy Council',
    },
    publishedAt: '2026.07.18',
    pages: 78,
    summary: {
      mn: 'Уур амьсгалын өөрчлөлтөд тэсвэртэй орон нутгийн санаачилгууд болон залуучуудын экологийн боловсролын үнэлгээ.',
      en: 'Review of youth-led climate resilience initiatives and ecological literacy programs.',
    },
    keyFindings: [
      {
        mn: 'Аймаг бүрд залуучуудын ногоон санаачилгын жижиг тэтгэлэг бий болгох санал.',
        en: 'Proposal for micro-grants supporting youth-led environmental projects in every province.',
      },
    ],
    accentVariant: 'red',
  },
];

export const YOUTH_ORGANIZATIONS: YouthOrganization[] = [
  {
    id: 'org-1',
    name: {
      mn: 'Монголын Залуучуудын Иргэний Зөвлөл',
      en: 'Mongolian Youth Civic Council',
    },
    region: 'ulaanbaatar',
    regionLabel: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    focus: { mn: 'Иргэний оролцоо, бодлогын нөлөөлөл', en: 'Civic participation & policy advocacy' },
    memberCount: 1420,
    establishedYear: 2019,
    contactEmail: 'civic@nyv.mn',
  },
  {
    id: 'org-2',
    name: {
      mn: 'Хангайн Бүсийн Залуу Судлаачдын Холбоо',
      en: 'Khangai Young Researchers Network',
    },
    region: 'khangai',
    regionLabel: { mn: 'Хангайн бүс', en: 'Khangai Region' },
    focus: { mn: 'Орон нутгийн хөгжил, судалгаа', en: 'Regional development & research' },
    memberCount: 640,
    establishedYear: 2021,
    contactEmail: 'khangai@nyv.mn',
  },
  {
    id: 'org-3',
    name: {
      mn: 'Баруун Бүсийн Залуучуудын Хөгжлийн Төв',
      en: 'Western Region Youth Development Center',
    },
    region: 'western',
    regionLabel: { mn: 'Баруун бүс', en: 'Western Region' },
    focus: { mn: 'Хөдөлмөр эрхлэлт, ур чадвар', en: 'Employment & vocational skills' },
    memberCount: 510,
    establishedYear: 2020,
    contactEmail: 'western@nyv.mn',
  },
  {
    id: 'org-4',
    name: {
      mn: 'Төвийн Бүсийн Ногоон Залуучуудын Нэгдэл',
      en: 'Central Region Green Youth Alliance',
    },
    region: 'central',
    regionLabel: { mn: 'Төвийн бүс', en: 'Central Region' },
    focus: { mn: 'Байгаль орчин, сайн дурын ажил', en: 'Environment & volunteering' },
    memberCount: 730,
    establishedYear: 2022,
    contactEmail: 'central@nyv.mn',
  },
  {
    id: 'org-5',
    name: {
      mn: 'Зүүн Бүсийн Дижитал Залуучуудын Холбоо',
      en: 'Eastern Region Digital Youth Union',
    },
    region: 'eastern',
    regionLabel: { mn: 'Зүүн бүс', en: 'Eastern Region' },
    focus: { mn: 'Дижитал боловсрол, технологи', en: 'Digital literacy & technology' },
    memberCount: 480,
    establishedYear: 2023,
    contactEmail: 'eastern@nyv.mn',
  },
  {
    id: 'org-6',
    name: {
      mn: 'Үндэсний Оюутны Бодлогын Хүрээлэн',
      en: 'National Student Policy Forum',
    },
    region: 'ulaanbaatar',
    regionLabel: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    focus: { mn: 'Дээд боловсрол, оюутны эрх', en: 'Higher education & student welfare' },
    memberCount: 1180,
    establishedYear: 2018,
    contactEmail: 'students@nyv.mn',
  },
];

export const YOUTH_HUB_ITEMS: YouthHubItem[] = [
  // OPPORTUNITIES (Scholarships, Competitions, MUN, Volunteering, Internships, Conferences, Youth programs, Grants)
  {
    id: 'hub-opp-1',
    tab: 'opportunities',
    subCategory: { mn: 'Тэтгэлэг', en: 'Scholarships' },
    title: {
      mn: 'Залуу судлаач, оюутны үндэсний тэтгэлэг 2027',
      en: 'National Youth Merit & Policy Scholarship 2027',
    },
    organization: { mn: 'Боловсролын Зээлийн Сан', en: 'National Education Fund' },
    summary: {
      mn: 'Бакалавр, магистрын оюутнуудад зориулсан сургалтын төлбөрийн болон судалгааны тэтгэлэг.',
      en: 'Tuition and research stipends for undergraduate and graduate Mongolian students.',
    },
    deadlineOrMetric: { mn: 'Хугацаа: 2027.01.15', en: 'Deadline: 2027.01.15' },
    location: { mn: 'Улсын хэмжээнд', en: 'Nationwide' },
    actionLabel: { mn: 'Бүртгүүлэх', en: 'Apply now' },
  },
  {
    id: 'hub-opp-2',
    tab: 'opportunities',
    subCategory: { mn: 'Тэмцээн', en: 'Competitions' },
    title: {
      mn: 'Үндэсний бодлогын кейс тэмцээн',
      en: 'National Public Policy Case Competition',
    },
    organization: { mn: 'NYV Бодлогын Хүрээлэн', en: 'NYV Policy Institute' },
    summary: {
      mn: 'Орон нутгийн хөгжил, эдийн засаг, ногоон шилжилтийн бодит асуудлыг шийдэх багийн тэмцээн.',
      en: 'Team competition solving real municipal development, economic, and green transition cases.',
    },
    deadlineOrMetric: { mn: 'Хугацаа: 2026.12.22', en: 'Deadline: 2026.12.22' },
    location: { mn: 'Улаанбаатар + Онлайн', en: 'Ulaanbaatar + Online' },
    actionLabel: { mn: 'Оролцох', en: 'Register team' },
  },
  {
    id: 'hub-opp-3',
    tab: 'opportunities',
    subCategory: { mn: 'MUN', en: 'MUN' },
    title: {
      mn: 'Mongolia Model United Nations (MMUN) 2027',
      en: 'Mongolia Model United Nations (MMUN) 2027',
    },
    organization: { mn: 'Монголын НҮБ-ын Залуучуудын Холбоо', en: 'UN Youth Association Mongolia' },
    summary: {
      mn: 'Ахлах ангийн сурагчид болон оюутнуудын олон улсын дипломат харилцаа, мэтгэлцээний чуулган.',
      en: 'Annual diplomatic simulation conference for high school and university delegates.',
    },
    deadlineOrMetric: { mn: 'Хугацаа: 2027.01.08', en: 'Deadline: 2027.01.08' },
    location: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    actionLabel: { mn: 'Төлөөлөгч болох', en: 'Apply as delegate' },
  },
  {
    id: 'hub-opp-4',
    tab: 'opportunities',
    subCategory: { mn: 'Сайн дурын ажил', en: 'Volunteering' },
    title: {
      mn: 'Орон нутгийн уншлагын танхим ба менторшип аян',
      en: 'Regional Community Library & Youth Mentorship Drive',
    },
    organization: { mn: 'Монголын Сайн Дурынхны Сүлжээ', en: 'Mongolia Volunteer Network' },
    summary: {
      mn: 'Сум, дүүргийн сурагчдад англи хэл, математик, дижитал ур чадварын сайн дурын хичээл заах.',
      en: 'Volunteer tutoring in English, mathematics, and digital skills for soum and district students.',
    },
    deadlineOrMetric: { mn: 'Бүртгэл: Нээлттэй', en: 'Status: Open rolling' },
    location: { mn: '21 аймаг', en: '21 Provinces' },
    actionLabel: { mn: 'Нэгдэх', en: 'Join drive' },
  },
  {
    id: 'hub-opp-5',
    tab: 'opportunities',
    subCategory: { mn: 'Дадлага', en: 'Internships' },
    title: {
      mn: 'Төрийн болон судалгааны байгууллагын цалинтай дадлага',
      en: 'Paid Civic & Research Internship Fellowship',
    },
    organization: { mn: 'NYV Карьерын Төв', en: 'NYV Career Center' },
    summary: {
      mn: 'Парламентын судалгаа, өгөгдлийн шинжилгээ, хууль зүйн албанд 12 долоо хоногийн дадлага хийх.',
      en: '12-week paid placement in legislative research, data analysis, and legal policy units.',
    },
    deadlineOrMetric: { mn: 'Хугацаа: 2026.12.30', en: 'Deadline: 2026.12.30' },
    location: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    actionLabel: { mn: 'Өргөдөл гаргах', en: 'Apply' },
  },
  {
    id: 'hub-opp-6',
    tab: 'opportunities',
    subCategory: { mn: 'Хурал, чуулган', en: 'Conferences' },
    title: {
      mn: 'Зүүн Азийн Залуучуудын Инноваци ба Бодлогын Чуулган',
      en: 'East Asia Youth Innovation & Policy Conference',
    },
    organization: { mn: 'Азийн Залуучуудын Зөвлөл', en: 'Asia Youth Forum' },
    summary: {
      mn: 'Дижитал засаглал, тогтвортой хөгжлийн чиглэлээр бүс нутгийн залуучуудын илтгэл, хэлэлцүүлэг.',
      en: 'Regional conference featuring youth panels on digital governance and sustainable development.',
    },
    deadlineOrMetric: { mn: 'Хугацаа: 2027.02.01', en: 'Deadline: 2027.02.01' },
    location: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    actionLabel: { mn: 'Бүртгүүлэх', en: 'Register' },
  },
  {
    id: 'hub-opp-7',
    tab: 'opportunities',
    subCategory: { mn: 'Залуучуудын хөтөлбөр', en: 'Youth programs' },
    title: {
      mn: 'Шинэ Манлайлагч Залуус 6 сарын хөтөлбөр',
      en: 'Emerging Youth Civic Leaders 6-Month Program',
    },
    organization: { mn: 'Үндэсний Залуучуудын Зөвлөл', en: 'National Youth Council' },
    summary: {
      mn: 'Аймаг бүрийн шилдэг залуучуудыг бодлогын манлайлал, төслийн удирдлагад бэлтгэх хөтөлбөр.',
      en: 'Cohort-based civic leadership and project delivery program for emerging provincial leaders.',
    },
    deadlineOrMetric: { mn: 'Хугацаа: 2026.12.26', en: 'Deadline: 2026.12.26' },
    location: { mn: 'Бүх бүс нутаг', en: 'All Regions' },
    actionLabel: { mn: 'Оролцох', en: 'Apply' },
  },
  {
    id: 'hub-opp-8',
    tab: 'opportunities',
    subCategory: { mn: 'Тэтгэлэгт грант', en: 'Grants' },
    title: {
      mn: 'Орон нутгийн залуучуудын бичил грант (15 сая ₮ хүртэл)',
      en: 'Community Youth Micro-Grants (Up to 15M MNT)',
    },
    organization: { mn: 'Залуучуудын Санаачилгын Сан', en: 'Youth Initiative Fund' },
    summary: {
      mn: 'Сургууль, хороо, сумын тулгамдсан асуудлыг шийдэх залуучуудын төслүүдэд санхүүжилт олгоно.',
      en: 'Seed funding for youth-led solutions addressing local school, khoroo, or soum challenges.',
    },
    deadlineOrMetric: { mn: 'Хугацаа: 2027.01.20', en: 'Deadline: 2027.01.20' },
    location: { mn: 'Улсын хэмжээнд', en: 'Nationwide' },
    actionLabel: { mn: 'Төсөл илгээх', en: 'Submit grant' },
  },

  // LEARN (Research, Leadership, Debate, Public speaking, Project management, University application)
  {
    id: 'hub-learn-1',
    tab: 'learn',
    subCategory: { mn: 'Судалгаа', en: 'Research' },
    title: {
      mn: 'Бодлогын судалгаа ба дата шинжилгээний гарын авлага',
      en: 'Civic Research & Data Analysis Field Guide',
    },
    organization: { mn: 'NYV Судалгааны Хүрээлэн', en: 'NYV Research Institute' },
    summary: {
      mn: 'Анкет боловсруулах, тоон мэдээлэлд шинжилгээ хийх, бодлогын зөвлөмж бичих сургалтын модуль.',
      en: 'Step-by-step training on survey design, quantitative analysis, and writing policy briefs.',
    },
    deadlineOrMetric: { mn: '8 модуль · Сертификаттай', en: '8 modules · Certified' },
    location: { mn: 'Онлайн сургалт', en: 'Online Self-Paced' },
    actionLabel: { mn: 'Хичээл үзэх', en: 'Start module' },
  },
  {
    id: 'hub-learn-2',
    tab: 'learn',
    subCategory: { mn: 'Манлайлал', en: 'Leadership' },
    title: {
      mn: 'Иргэний манлайлал ба багийн удирдлага',
      en: 'Civic Leadership & Ethical Team Governance',
    },
    organization: { mn: 'Залуучуудын Академи', en: 'Youth Governance Academy' },
    summary: {
      mn: 'Нийгмийн санаачилга удирдах, оролцогч талуудтай зөвшилцөх практик ур чадвар.',
      en: 'Practical workshops on leading community initiatives and consensus building.',
    },
    deadlineOrMetric: { mn: '6 модуль · Практик', en: '6 modules · Practical' },
    location: { mn: 'Онлайн + УБ', en: 'Hybrid' },
    actionLabel: { mn: 'Эхлүүлэх', en: 'Begin course' },
  },
  {
    id: 'hub-learn-3',
    tab: 'learn',
    subCategory: { mn: 'Мэтгэлцээн', en: 'Debate' },
    title: {
      mn: 'Парламентын мэтгэлцээн ба нотолгоонд суурилсан аргумент',
      en: 'Parliamentary Debate & Evidence-Based Argumentation',
    },
    organization: { mn: 'Монголын Мэтгэлцээний Холбоо', en: 'Mongolian Debate Union' },
    summary: {
      mn: 'Бүтэцтэй үндэслэл дэвшүүлэх, бодлогын мэтгэлцээнд бэлтгэх цуврал хичээл.',
      en: 'Structured argumentation, rebuttal logic, and policy debate preparation.',
    },
    deadlineOrMetric: { mn: '5 хичээл · Нээлттэй', en: '5 sessions · Open' },
    location: { mn: 'Онлайн', en: 'Online' },
    actionLabel: { mn: 'Суралцах', en: 'Open guide' },
  },
  {
    id: 'hub-learn-4',
    tab: 'learn',
    subCategory: { mn: 'Илтгэх урлаг', en: 'Public speaking' },
    title: {
      mn: 'Олон нийтийн өмнө илтгэх ба бодлого танилцуулах ур чадвар',
      en: 'Public Speaking & Policy Pitching',
    },
    organization: { mn: 'NYV Харилцааны Төв', en: 'NYV Communications Lab' },
    summary: {
      mn: 'Саналаа товч, тодорхой илэрхийлэх, сонсгол ба уулзалтад илтгэл тавих дадлага.',
      en: 'Structuring concise civic speeches and presenting recommendations at public hearings.',
    },
    deadlineOrMetric: { mn: '4 модуль', en: '4 modules' },
    location: { mn: 'Онлайн', en: 'Online' },
    actionLabel: { mn: 'Үзэх', en: 'View guide' },
  },
  {
    id: 'hub-learn-5',
    tab: 'learn',
    subCategory: { mn: 'Төслийн удирдлага', en: 'Project management' },
    title: {
      mn: 'Нийгмийн төсөл төлөвлөлт, төсөв ба тайлагнал',
      en: 'Youth Project Management, Budgeting & Reporting',
    },
    organization: { mn: 'Иргэний Оролцооны Төв', en: 'Civic Action Hub' },
    summary: {
      mn: 'Төслийн зорилго тодорхойлох, багийн үүрэг хуваарилах, санхүүжилт босгох загварууд.',
      en: 'Templates for project scoping, milestone tracking, budgeting, and grant proposals.',
    },
    deadlineOrMetric: { mn: '7 загвар + хичээл', en: '7 templates + lessons' },
    location: { mn: 'Онлайн', en: 'Online' },
    actionLabel: { mn: 'Материал авах', en: 'Get toolkit' },
  },
  {
    id: 'hub-learn-6',
    tab: 'learn',
    subCategory: { mn: 'Их сургуульд элсэх', en: 'University application' },
    title: {
      mn: 'Дотоод, гадаадын их сургууль ба тэтгэлэгт өргөдлийн чиглүүлэг',
      en: 'University Application & Scholarship Essay Playbook',
    },
    organization: { mn: 'Оюутны Боловсролын Сүлжээ', en: 'Student Advising Network' },
    summary: {
      mn: 'Эсээ бичих, тодорхойлох захидал бэлтгэх, ЭЕШ ба олон улсын шалгалтын төлөвлөгөө.',
      en: 'Guidance on personal statements, recommendation letters, and scholarship interviews.',
    },
    deadlineOrMetric: { mn: '10 гарын авлага', en: '10 guides' },
    location: { mn: 'Улсын хэмжээнд', en: 'Nationwide' },
    actionLabel: { mn: 'Унших', en: 'Read playbook' },
  },

  // ACT (Volunteer, Join a project, Start a project, Find teammates)
  {
    id: 'hub-act-1',
    tab: 'act',
    subCategory: { mn: 'Сайн дурын ажил', en: 'Volunteer' },
    title: {
      mn: 'Ахлах ангийн сурагчдад зориулсан мэргэжил сонголтын сайн дурын баг',
      en: 'High School Career Guidance Volunteer Corps',
    },
    organization: { mn: 'Оюутны Холбоо', en: 'Student Union' },
    summary: {
      mn: 'Аймаг, дүүргийн сургуулиудаар орж мэргэжил сонголт, тэтгэлгийн зөвлөгөө өгөх сайн дурын багт элсэх.',
      en: 'Volunteer to host career and scholarship orientation workshops at local schools.',
    },
    deadlineOrMetric: { mn: '18 сайн дурын ажилтан хэрэгтэй', en: '18 volunteers needed' },
    location: { mn: 'Улаанбаатар ба 5 аймаг', en: 'UB + 5 Provinces' },
    actionLabel: { mn: 'Багт нэгдэх', en: 'Volunteer' },
  },
  {
    id: 'hub-act-2',
    tab: 'act',
    subCategory: { mn: 'Төсөлд нэгдэх', en: 'Join a project' },
    title: {
      mn: '“Ногоон Сургууль” хог хаягдал ангилан ялгах төсөл',
      en: 'Green School Campus Recycling Initiative',
    },
    organization: { mn: 'Эко Залуучууд ТББ', en: 'Eco Youth Initiative' },
    summary: {
      mn: 'ЕБС болон их сургуулийн байранд цаас, хуванцар ангилан ялгах цэг байгуулах төсөлд гишүүн авна.',
      en: 'Join campus coordinators deploying sorting stations across 24 schools.',
    },
    deadlineOrMetric: { mn: '34 оролцогч нэгдсэн', en: '34 active members' },
    location: { mn: 'Улаанбаатар, Дархан', en: 'UB, Darkhan' },
    actionLabel: { mn: 'Төсөлд нэгдэх', en: 'Join project' },
  },
  {
    id: 'hub-act-3',
    tab: 'act',
    subCategory: { mn: 'Багийн гишүүн олох', en: 'Find teammates' },
    title: {
      mn: 'Орон нутгийн усны чанарын нээлттэй газрын зураг (Хамтрагч хайж байна)',
      en: 'Soum Water Quality Open Map (Seeking Teammates)',
    },
    organization: { mn: 'Хангайн Залуу Судлаачид', en: 'Khangai Young Researchers' },
    summary: {
      mn: 'Өгөгдөл боловсруулагч, дизайнер, орон нутгийн сурвалжлагч 3 гишүүн багт урьж байна.',
      en: 'Looking for 1 data analyst, 1 UI designer, and 1 regional field coordinator.',
    },
    deadlineOrMetric: { mn: '3 орон тоо нээлттэй', en: '3 roles open' },
    location: { mn: 'Хангайн бүс + Зайнаас', en: 'Khangai + Remote' },
    actionLabel: { mn: 'Холбогдох', en: 'Connect team' },
  },

  // IMPACT (Youth projects, Impact reports, Community problems)
  {
    id: 'hub-impact-1',
    tab: 'impact',
    subCategory: { mn: 'Залуучуудын төсөл', en: 'Youth projects' },
    title: {
      mn: '14 сумын номын санг дижитал каталогтой болгосон оюутны төсөл',
      en: 'Student Team Digitized 14 Rural Soum Libraries',
    },
    organization: { mn: 'Номын Анд Төсөл', en: 'BookMate Youth Collective' },
    summary: {
      mn: '4,200 сурагч цахимаар ном захиалах, хичээлийн материал татах боломжтой болов.',
      en: 'Enabled 4,200 rural students to search and reserve study materials digitally.',
    },
    deadlineOrMetric: { mn: '4,200 сурагч хамрагдсан', en: '4,200 students reached' },
    location: { mn: 'Өвөрхангай, Архангай', en: 'Uvurkhangai, Arkhangai' },
    actionLabel: { mn: 'Тайлан үзэх', en: 'View impact' },
  },
  {
    id: 'hub-impact-2',
    tab: 'impact',
    subCategory: { mn: 'Нөлөөллийн тайлан', en: 'Impact reports' },
    title: {
      mn: '2026 оны Залуучуудын сайн дурын ажлын үндэсний нөлөөллийн тайлан',
      en: '2026 National Youth Civic Impact Audit',
    },
    organization: { mn: 'NYV Үнэлгээний Алба', en: 'NYV Evaluation Desk' },
    summary: {
      mn: 'Улсын хэмжээнд хэрэгжсэн 86 залуучуудын төслийн үр дүн, хүрсэн өөрчлөлтийн нэгдсэн баримт.',
      en: 'Measured outcomes across 86 youth-led civic and environmental projects.',
    },
    deadlineOrMetric: { mn: '86 төсөл · 19 аймаг', en: '86 projects · 19 provinces' },
    location: { mn: 'Улсын хэмжээнд', en: 'Nationwide' },
    actionLabel: { mn: 'Дүн харах', en: 'Read audit' },
  },
  {
    id: 'hub-impact-3',
    tab: 'impact',
    subCategory: { mn: 'Орон нутгийн асуудал', en: 'Community problems' },
    title: {
      mn: 'Орон нутгийн сургуулийн автобус болон гэрэлтүүлгийн аюулгүй байдал',
      en: 'School Bus Route & Street Lighting Safety Tracker',
    },
    organization: { mn: 'Иргэний Хяналтын Сүлжээ', en: 'Youth Civic Watch' },
    summary: {
      mn: 'Залуучууд ба эцэг эхчүүдийн мэдээлсэн 38 гэрэлтүүлэггүй уулзварыг дүүргийн төсөвт тусгуулсан.',
      en: 'Mapped 38 unlit school crossings, securing municipal lighting upgrades for 22 intersections.',
    },
    deadlineOrMetric: { mn: '22 уулзвар шийдэгдсэн', en: '22 crossings fixed' },
    location: { mn: 'Улаанбаатар, Орхон', en: 'Ulaanbaatar, Orkhon' },
    actionLabel: { mn: 'Асуудал мэдээлэх', en: 'Flag issue' },
  },
];

export const DECISION_PULSE_QUESTIONS: DecisionPulseQuestion[] = [
  {
    id: 'pulse-school-meal',
    topic: { mn: 'Боловсрол ба Эрүүл мэнд', en: 'School Welfare' },
    question: {
      mn: '“Сургуулийн хоолны чанар ямар байна?”',
      en: '“How is the quality of school meals in your school?”',
    },
    audience: { mn: 'Сурагчид · 4,120 хариулт', en: 'Students · 4,120 responses' },
    options: [
      { id: 'good', label: { mn: 'Сайн, шим тэжээлтэй', en: 'Good & nutritious' }, votes: 1120 },
      { id: 'average', label: { mn: 'Дунд зэрэг, сайжруулах шаардлагатай', en: 'Average, needs improvement' }, votes: 1940 },
      { id: 'poor', label: { mn: 'Хангалтгүй (амт, орц, эрүүл ахуй)', en: 'Insufficient (portion / hygiene)' }, votes: 1060 },
    ],
  },
  {
    id: 'pulse-university-major',
    topic: { mn: 'Их сургууль ба Хөдөлмөр', en: 'Higher Ed & Jobs' },
    question: {
      mn: '“Их сургуульд ямар мэргэжил хамгийн их хэрэгтэй гэж үзэж байна?”',
      en: '“Which university majors do Mongolia’s youth see as most needed?”',
    },
    audience: { mn: 'Оюутан, ахлах анги · 5,280 хариулт', en: 'Students & Youth · 5,280 responses' },
    options: [
      { id: 'tech_ai', label: { mn: 'Технологи, өгөгдөл, инженерчлэл', en: 'Tech, Data & Engineering' }, votes: 2180 },
      { id: 'green_energy', label: { mn: 'Сэргээгдэх эрчим хүч, экологи', en: 'Green Energy & Ecology' }, votes: 1410 },
      { id: 'health_edu', label: { mn: 'Анагаах ухаан ба боловсрол', en: 'Healthcare & Education' }, votes: 1120 },
      { id: 'law_policy', label: { mn: 'Төрийн бодлого, хууль эрх зүй', en: 'Public Policy & Law' }, votes: 570 },
    ],
  },
  {
    id: 'pulse-aimag-gap',
    topic: { mn: 'Орон нутгийн тэгш байдал', en: 'Regional Equity' },
    question: {
      mn: '“Аймагт ямар боломж хамгийн дутагдалтай байна?”',
      en: '“Which opportunity is most lacking in your province (aimag)?”',
    },
    audience: { mn: '21 аймгийн залуус · 3,890 хариулт', en: 'Provincial Youth · 3,890 responses' },
    options: [
      { id: 'internships', label: { mn: 'Цалинтай дадлага ба ажлын байр', en: 'Paid internships & jobs' }, votes: 1620 },
      { id: 'clubs', label: { mn: 'Хөгжлийн төв, ур чадварын клуб', en: 'Youth skill centers & clubs' }, votes: 1210 },
      { id: 'internet', label: { mn: 'Хурдан интернэт, судалгааны орчин', en: 'High-speed internet & study hubs' }, votes: 1060 },
    ],
  },
];

export const POLICY_BILLS: PolicyBill[] = [
  {
    id: 'bill-youth-law',
    billCode: 'УИХ-2026-114',
    institution: { mn: 'Улсын Их Хурал', en: 'State Great Khural (Parliament)' },
    title: {
      mn: 'Залуучуудын хөгжлийг дэмжих тухай хуулийн шинэчилсэн найруулга',
      en: 'Revised Law on Supporting Youth Development',
    },
    stage: 'discussion',
    updatedAt: '2026.11.24',
    youthImpactTitle: { mn: 'Энэ хууль танд ямар хамаатай вэ?', en: 'How does this law affect you?' },
    youthImpactSummary: {
      mn: '15–34 насны залуучууд аймаг, дүүргийнхээ төсвийн хэлэлцүүлэгт санал өгөх эрхтэй болж, оюутны цалинтай дадлагыг хөдөлмөрийн дэвтэрт ажилласан жилээр тооцдог болно.',
      en: 'Grants youth aged 15–34 formal voting input on local budgets and counts paid student internships toward official employment experience.',
    },
    details: {
      mn: 'Хуулийн төслийг Байнгын хорооны түвшинд хэлэлцэж байгаа бөгөөд орон нутаг бүрд Залуучуудын хөгжлийн төвийг тогтмол санхүүжүүлэх заалт тусгагдсан.',
      en: 'Currently under Standing Committee review; mandates dedicated municipal funding for provincial Youth Development Centers.',
    },
    keyChanges: [
      { mn: 'Оюутны дадлагыг ажлын туршлагад тооцох', en: 'Credit student internships as work experience' },
      { mn: 'Аймаг бүрд залуучуудын зөвлөлд квот олгох', en: 'Guaranteed youth seats in provincial councils' },
    ],
    supportersCount: 4620,
  },
  {
    id: 'bill-first-job',
    billCode: 'ЗГ-2026-089',
    institution: { mn: 'Засгийн газар · ХНХЯ', en: 'Cabinet · Ministry of Labor' },
    title: {
      mn: 'Анхны ажлын байр ба Залуучуудын хөдөлмөр эрхлэлтийг дэмжих тогтоол',
      en: 'First-Job Tax Incentive & Youth Employment Resolution',
    },
    stage: 'implementation',
    updatedAt: '2026.11.18',
    youthImpactTitle: { mn: 'Энэ хууль танд ямар хамаатай вэ?', en: 'How does this law affect you?' },
    youthImpactSummary: {
      mn: 'Төгсөөд анх удаа ажилд орж буй 18–26 насны залууг ажилд авсан компаниудын нийгмийн даатгалын шимтгэлийг эхний 12 сард төрөөс 50% хөнгөлнө.',
      en: 'Companies hiring first-time graduates aged 18–26 receive a 50% social insurance subsidy for the first 12 months, lowering barriers to entry-level jobs.',
    },
    details: {
      mn: 'Тогтоол батлагдаж 21 аймаг, 9 дүүргийн Хөдөлмөр, халамжийн үйлчилгээний газраар дамжуулан хэрэгжиж эхэллээ.',
      en: 'Enacted and actively rolling out via labor offices across all 21 provinces and 9 districts.',
    },
    keyChanges: [
      { mn: 'Туршлагагүй төгсөгчийг ажилд авах сонирхлыг нэмэгдүүлэх', en: 'Lowers hiring cost for zero-experience graduates' },
      { mn: 'Жижиг, дунд бизнесүүдэд цахим бүртгэл нээх', en: 'Digital enrollment for SMEs' },
    ],
    supportersCount: 5890,
  },
  {
    id: 'bill-school-lunch',
    billCode: 'УИХ-2026-132',
    institution: { mn: 'УИХ · Боловсролын байнгын хороо', en: 'Parliament · Education Committee' },
    title: {
      mn: 'ЕБС-ийн үдийн хоолны стандарт, төсвийн ил тод байдлын хуулийн төсөл',
      en: 'School Meal Nutrition Standard & Budget Transparency Bill',
    },
    stage: 'proposed',
    updatedAt: '2026.11.27',
    youthImpactTitle: { mn: 'Энэ хууль танд ямар хамаатай вэ?', en: 'How does this law affect you?' },
    youthImpactSummary: {
      mn: 'Сургууль бүрийн үдийн хоолны цэс, орцын мэдээллийг ил тод болгож, сурагчид болон эцэг эхчүүд сар бүр чанарын үнэлгээ өгөх боломжтой болно.',
      en: 'Requires every public school to publish weekly meal menus and nutritional budgets while letting students rate meal quality monthly.',
    },
    details: {
      mn: 'National Youth Decision Platform-оос цуглуулсан сурагчдын саналд үндэслэн өргөн барьсан шинэ төсөл.',
      en: 'Drafted directly in response to student feedback collected via the National Youth Decision Platform.',
    },
    keyChanges: [
      { mn: 'Нэг сурагчийн хоолны зардлыг инфляцитай уялдуулах', en: 'Index per-student meal allowance to food inflation' },
      { mn: 'Сурагчдын хяналтын зөвлөл ажиллуулах', en: 'Establish student food quality review panels' },
    ],
    supportersCount: 3940,
  },
  {
    id: 'bill-housing-youth',
    billCode: 'ЗГ-2026-064',
    institution: { mn: 'БХБЯ · Засгийн газар', en: 'Ministry of Construction & Urban Dev.' },
    title: {
      mn: 'Залуу гэр бүл, оюутны түрээсийн орон сууцны баталгааны журам',
      en: 'Young Family & Student Rental Housing Guarantee Regulation',
    },
    stage: 'passed',
    updatedAt: '2026.11.09',
    youthImpactTitle: { mn: 'Энэ хууль танд ямар хамаатай вэ?', en: 'How does this law affect you?' },
    youthImpactSummary: {
      mn: 'Анх удаа байр түрээслэх эсвэл ипотект хамрагдах 35 хүртэлх насны залуу гэр бүлийн урьдчилгаа төлбөрийн 30% хүртэлхийг Зээлийн батлан даалтын сангаас баталгаажуулна.',
      en: 'Young families under 35 buying or renting a first home can access up to 30% state guarantee backing for down payments.',
    },
    details: {
      mn: 'Засгийн газрын хуралдаанаар батлагдаж, 2027 оны 1 дүгээр сараас хэрэгжиж эхлэх бэлтгэл хангагдаж байна.',
      en: 'Approved by Cabinet; bank portal integration is underway for January 2027 launch.',
    },
    keyChanges: [
      { mn: 'Урьдчилгаа төлбөрийн дарамтыг бууруулах', en: 'Reduces upfront down-payment hurdle' },
      { mn: 'Орон нутагт шилжин суурьших залууст хөнгөлөлт', en: 'Extra discount for youth relocating to provinces' },
    ],
    supportersCount: 6410,
  },
  {
    id: 'bill-digital-ed',
    billCode: 'УИХ-2025-201',
    institution: { mn: 'УИХ · ЦХХХЯ', en: 'Parliament · Ministry of Digital Dev.' },
    title: {
      mn: 'Орон нутгийн сургуулиудын шилэн кабель, дижитал ур чадварын хөтөлбөр',
      en: 'Rural School Fiber Connectivity & Digital Skills Act',
    },
    stage: 'result',
    updatedAt: '2026.10.28',
    youthImpactTitle: { mn: 'Энэ хууль танд ямар хамаатай вэ?', en: 'How does this law affect you?' },
    youthImpactSummary: {
      mn: 'Хөтөлбөрийн үр дүнд 21 аймгийн 290 сумын сургууль өндөр хурдны интернэтэд холбогдож, залуучууд сумаасаа цахим сургалт, MUN, тэтгэлэгт оролцох боломжтой болов.',
      en: 'Connected 290 soum schools to high-speed fiber, enabling rural students to join online courses, MUNs, and national scholarships.',
    },
    details: {
      mn: '2025–2026 оны хэрэгжилтийн үр дүн гарч, хөдөө орон нутгийн сурагчдын онлайн оролцоо 2.4 дахин өссөн тайлан гарлаа.',
      en: 'Post-implementation audit confirms a 2.4x increase in rural youth participation in digital programs.',
    },
    keyChanges: [
      { mn: '290 сумын сургууль интернэтэд холбогдсон', en: '290 soum schools connected' },
      { mn: 'Сум бүрд дижитал лаб байгуулсан', en: 'Digital labs established per soum' },
    ],
    supportersCount: 7120,
  },
];

