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
      mn: 'Залуу судлаач, оюутны үндэсний болон олон улсын тэтгэлэг 2027',
      en: 'National & Global Youth Merit Scholarship 2027',
    },
    organization: { mn: 'Боловсролын Зээлийн Сан · BNX', en: 'National Education Fund · BNX' },
    summary: {
      mn: '1,000+ их сургуулийн тэтгэлэг, шалгуур, хугацааг нэг дороос харах.',
      en: 'Tuition & research stipends across 1,000+ global universities.',
    },
    details: {
      mn: 'Дотоод болон гадаадын 1,000+ их дээд сургуулийн тэтгэлгийн нөхцөл, онооны шаардлага, эсээ бичих зааврыг нэгтгэсэн үндэсний тэтгэлгийн багц. Оролцогчид BNX системээр сургууль тус бүрийн тэтгэлгийг шүүх боломжтой.',
      en: 'Comprehensive scholarship track covering domestic stipends and global merit awards across 1,000+ universities. Applicants can match GPA, language scores, and financial aid criteria directly on the BNX University Platform.',
    },
    eligibility: {
      mn: 'ЕБС төгсөх ангийн сурагч, бакалавр болон магистрын 16–30 насны иргэд',
      en: 'Graduating high school seniors, undergraduate & graduate applicants (ages 16–30)',
    },
    highlights: [
      { mn: 'Сургалтын төлбөрийн 50%–100% тэтгэлгийн мэдээлэл', en: '50%–100% full & partial tuition scholarship tracks' },
      { mn: '1,000+ их сургуулийн тэтгэлэгтэй шүүлтүүр (BNX)', en: 'Searchable across 1,000+ global universities via BNX' },
      { mn: 'Хугацаа, бичиг баримт ба эсээ шалгах хуудас', en: 'Application deadlines, required documents & essay checklist' },
    ],
    externalUrl: 'https://bnx-six.vercel.app/',
    externalLabel: {
      mn: 'BNX — 1,000+ Их сургуулийн тэтгэлэг хайх',
      en: 'Explore 1,000+ Universities & Aid on BNX',
    },
    imageUrl: '/src/assets/images/hub_scholarships_campus_1796663245291.jpg',
    deadlineOrMetric: { mn: 'Хугацаа: 2027.01.15', en: 'Deadline: 2027.01.15' },
    location: { mn: 'Улсын хэмжээнд + Дэлхий', en: 'Nationwide + Global' },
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
      mn: 'Орон нутгийн хөгжил, ногоон шилжилтийн багийн кейс тэмцээн.',
      en: 'Team policy competition on regional & green transitions.',
    },
    imageUrl: '/src/assets/images/nyv_hero_forum_1796134360031.jpg',
    details: {
      mn: '3–4 хүний бүрэлдэхүүнтэй багууд 14 хоногийн хугацаанд Монгол Улсын аймаг, дүүргийн бодит өгөгдөл дээр суурилсан бодлогын шийдэл боловсруулж УИХ-ын судалгааны багийн өмнө хамгаална.',
      en: 'Teams of 3–4 analyze real municipal datasets over 14 days and present actionable policy memos before legislative researchers.',
    },
    eligibility: {
      mn: '16–28 насны ахлах ангийн сурагч болон оюутны багууд',
      en: 'Teams of high school and university students aged 16–28',
    },
    highlights: [
      { mn: 'Шилдэг 3 багт 10 сая төгрөгийн судалгааны шагнал', en: '10M MNT research grant pool for top 3 teams' },
      { mn: 'Менторшип ба бодлогын баримт бичгийн сургалт', en: 'Policy memo writing mentorship included' },
    ],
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
      mn: 'НҮБ-ын 6 хорооны олон улсын дипломат мэтгэлцээний чуулган.',
      en: 'Annual diplomatic simulation conference for youth delegates.',
    },
    imageUrl: '/src/assets/images/hub_debate_leadership_1796663246588.jpg',
    details: {
      mn: 'НҮБ-ын 6 хорооны хуралдаан англи ба монгол хэлээр зэрэг явагдаж, оролцогч залуус тогтоолын төсөл бичих, зөвшилцөх дипломат ур чадварт суралцана.',
      en: 'Six UN committees in bilingual tracks teaching resolution drafting, diplomatic negotiation, and public speaking.',
    },
    eligibility: {
      mn: '15–24 насны сурагч, оюутан',
      en: 'High school and university students aged 15–24',
    },
    highlights: [
      { mn: '6 хороо: UNSC, ECOSOC, UNEP, UNESCO, HRC, Youth Assembly', en: '6 Committees including UNSC, ECOSOC, and Youth Assembly' },
      { mn: 'Орон нутгийн төлөөлөгчдөд замын тэтгэлэгтэй', en: 'Travel stipends available for rural provincial delegates' },
    ],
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
      mn: 'Сум, дүүргийн сурагчдад англи хэл, дижитал ур чадварын менторшип.',
      en: 'Volunteer tutoring in English and digital skills for soum schools.',
    },
    imageUrl: '/src/assets/images/youth_volunteers_rural_1796663247135.jpg',
    details: {
      mn: 'Долоо хоногт 4 цагийн онлайн болон танхимын менторшип хийж албан ёсны сайн дурын цагийн тодорхойлолт авах үндэсний хөтөлбөр.',
      en: 'Commit 4 hours weekly online or in-person to earn verified national volunteer service credits.',
    },
    eligibility: {
      mn: 'Их дээд сургуулийн оюутан болон залуу мэргэжилтнүүд',
      en: 'University students and young professionals',
    },
    highlights: [
      { mn: 'Албан ёсны сайн дурын гэрчилгээ олгоно', en: 'Verified national volunteer hour certificate' },
      { mn: '21 аймгийн сурагчидтай шууд холбогдоно', en: 'Direct matching with soum schools across 21 provinces' },
    ],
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
      mn: 'Судалгаа, дата шинжилгээ, хуулийн албанд 12 долоо хоногийн дадлага.',
      en: '12-week paid placement in legislative research & data.',
    },
    imageUrl: '/src/assets/images/nyv_news_digital_1796134362424.jpg',
    details: {
      mn: 'Шалгарсан дадлагажигчид сарын тэтгэлэгтэй ажиллаж, бодлогын судалгаа болон хууль эрх зүйн дүн шинжилгээ хийх бодит туршлага хуримтлуулна.',
      en: 'Monthly stipend included with direct supervision from policy analysts and legislative drafting teams.',
    },
    eligibility: {
      mn: '3, 4-р курсийн оюутан болон шинэ төгсөгчид',
      en: '3rd/4th year undergraduates and recent graduates',
    },
    highlights: [
      { mn: 'Ажлын туршлагаар тооцогдох 12 долоо хоногийн гэрээ', en: '12-week credited work placement' },
      { mn: 'Сарын 1.2 сая ₮ дадлагын тэтгэлэг', en: '1.2M MNT monthly fellowship stipend' },
    ],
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
      mn: 'Дижитал засаглал, тогтвортой хөгжлийн бүс нутгийн чуулган.',
      en: 'Regional conference on digital governance & sustainability.',
    },
    imageUrl: '/src/assets/images/nyv_weekly_spotlight_1796134360548.jpg',
    details: {
      mn: 'Бүс нутгийн 8 орны залуу судлаач, энтрепренерүүд Улаанбаатарт чуулж хамтарсан төслийн санамж бичиг байгуулна.',
      en: 'Delegates from 8 East Asian nations gather in Ulaanbaatar for policy panels and startup-civic collaboration.',
    },
    eligibility: {
      mn: '18–32 насны залуу судлаач, оюутан, ТББ-ын төлөөлөл',
      en: 'Researchers, students, and civic leaders aged 18–32',
    },
    highlights: [
      { mn: 'Синхрон орчуулгатай 12 салбар хуралдаан', en: '12 bilingual breakout sessions' },
      { mn: 'Илтгэгчдийн бүх зардал ивээн тэтгэгдэнэ', en: 'Full sponsorship for selected paper presenters' },
    ],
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
      mn: 'Аймаг бүрийн залууст зориулсан 6 сарын манлайллын хөтөлбөр.',
      en: '6-month civic leadership program across all 21 provinces.',
    },
    imageUrl: '/src/assets/images/nyv_news_regions_1796134361713.jpg',
    details: {
      mn: '21 аймаг, 9 дүүргээс тус бүр 2 төлөөлөгч сонгогдож 6 сарын турш үндэсний бодлогын манлайллын академид суралцана.',
      en: 'Two fellows selected per aimag and district for an intensive 6-month civic leadership residency.',
    },
    eligibility: {
      mn: '18–29 насны орон нутгийн идэвхтэй залуус',
      en: 'Active regional youth aged 18–29',
    },
    highlights: [
      { mn: 'Аймаг тус бүрээс тэнцүү квоттой сонгон шалгаруулалт', en: 'Balanced provincial representation quota' },
      { mn: 'Орон нутгийн бичил төслийн санхүүжилттэй', en: 'Includes micro-seed grant for local capstone' },
    ],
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
      mn: 'Сургууль, хорооны залуучуудын төслүүдэд 3–15 сая ₮ санхүүжилт.',
      en: 'Seed funding up to 15M MNT for local youth solutions.',
    },
    imageUrl: '/src/assets/images/hub_community_action_1796663245924.jpg',
    details: {
      mn: 'Сурагчид болон залуучуудын баг өөрийн сургууль, орон нутагт хэрэгжүүлэх 3–6 сарын хугацаатай нийгмийн төсөлд шууд санхүүжилт хүсэх боломжтой.',
      en: 'Direct seed grants for 3–6 month student or neighborhood impact projects with fast simplified reporting.',
    },
    eligibility: {
      mn: '3-аас доошгүй хүнтэй залуучуудын санаачилгын бүлэг',
      en: 'Youth teams of 3+ members across Mongolia',
    },
    highlights: [
      { mn: 'Төсөл бүрд 3–15 сая ₮ шууд санхүүжилт', en: '3M–15M MNT direct project grant' },
      { mn: 'ТТБ-ын гэрчилгээ шаардахгүй хялбаршуулсан шалгуур', en: 'No formal NGO registration required to apply' },
    ],
    deadlineOrMetric: { mn: 'Хугацаа: 2027.01.20', en: 'Deadline: 2027.01.20' },
    location: { mn: 'Улсын хэмжээнд', en: 'Nationwide' },
    actionLabel: { mn: 'Төсөл илгээх', en: 'Submit grant' },
  },

  // LEARN (Research, Leadership, Debate, Public speaking, Project management, University application)
  {
    id: 'hub-learn-6',
    tab: 'learn',
    subCategory: { mn: 'Их сургуульд элсэх', en: 'University application' },
    title: {
      mn: 'BNX — 1,000+ Их Сургуулийн Дата ба Элсэлтийн Платформ',
      en: 'BNX — 1,000+ Global Universities & Application Guide',
    },
    organization: { mn: 'BNX Элсэлтийн Платформ', en: 'BNX Admissions System' },
    summary: {
      mn: '1,000+ их сургуулийн элсэлтийн дата, тэтгэлэг ба эсээний систем.',
      en: '1,000+ global universities, scholarships & essay tools.',
    },
    imageUrl: '/src/assets/images/hub_scholarships_campus_1796663245291.jpg',
    details: {
      mn: 'Гадаад болон дотоодын их дээд сургуульд элсэхээр бэлтгэж буй сурагч, оюутнууд BNX платформ дээр 1,000 гаруй их сургуулийн элсэлтийн босго оноо (SAT, IELTS, TOEFL, GPA), сургалтын төлбөр, тэтгэлгийн боломжийг харьцуулж, хувийн эсээ бичих зөвлөгөө авах боломжтой.',
      en: 'Built specifically for Mongolian students applying to universities worldwide. Browse structured data across 1,000+ universities, compare admission thresholds (SAT, IELTS, GPA), discover need-based & merit scholarships, and refine personal essays.',
    },
    eligibility: {
      mn: 'Их сургуульд элсэхээр бэлдэж буй 10–12-р ангийн сурагч болон залуус',
      en: 'High school students and young applicants preparing for university admission',
    },
    highlights: [
      { mn: '1,000+ их дээд сургуулийн нэгдсэн элсэлтийн дата сан', en: '1,000+ verified global university admission records' },
      { mn: 'Монгол оюутанд тохирох тэтгэлэг ба элсэлтийн шаардлага', en: 'Tailored scholarship and eligibility filters for Mongolian youth' },
      { mn: 'Эсээ бичих, баримт бичиг бүрдүүлэх хиймэл оюуны зөвлөх', en: 'Step-by-step essay & application preparation tools' },
    ],
    externalUrl: 'https://bnx-six.vercel.app/',
    externalLabel: {
      mn: 'BNX Сайт руу орох (bnx-six.vercel.app)',
      en: 'Open BNX 1,000+ University Portal',
    },
    deadlineOrMetric: { mn: '1,000+ их сургууль', en: '1,000+ universities' },
    location: { mn: 'bnx-six.vercel.app', en: 'bnx-six.vercel.app' },
    actionLabel: { mn: 'Хадгалах', en: 'Save guide' },
  },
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
      mn: 'Анкет, дата шинжилгээ, бодлогын зөвлөмж бичих сургалт.',
      en: 'Training on survey design, data analysis & policy briefs.',
    },
    imageUrl: '/src/assets/images/nyv_hero_library_1796134360258.jpg',
    details: {
      mn: 'Залуу судлаачдад зориулсан судалгааны асуулга боловсруулах, түүвэр тооцох, үр дүнг шийдвэр гаргагчдад ойлгомжтой графикаар тайлагнах цогц гарын авлага.',
      en: 'Complete methodology toolkit covering unbiased questionnaire design, sampling, statistical charts, and policy memo drafting.',
    },
    eligibility: {
      mn: 'Судалгаа сонирхдог сурагч, оюутан бүхэнд нээлттэй',
      en: 'Open to all students and emerging civic researchers',
    },
    highlights: [
      { mn: '8 модуль хичээл ба дата загвар файлууд', en: '8 structured lessons with spreadsheet templates' },
      { mn: 'Сертификат болон NYV судалгааны багт орох эрх', en: 'Includes completion certificate & NYV analyst pathway' },
    ],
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
      mn: 'Нийгмийн санаачилга удирдах, зөвшилцөх практик ур чадвар.',
      en: 'Practical workshops on leading community initiatives.',
    },
    imageUrl: '/src/assets/images/decision_students_voice_1796663246859.jpg',
    details: {
      mn: 'Сургууль болон орон нутгийн клуб, залуучуудын зөвлөл удирдах арга барил, ил тод шийдвэр гаргалт, багийн зөрчил зохицуулах кейс дасгалууд.',
      en: 'Case-driven modules on running student councils, transparent governance, and stakeholder facilitation.',
    },
    eligibility: {
      mn: 'Клуб, зөвлөл, сайн дурын багийн ахлагч ба гишүүд',
      en: 'Student club leaders and youth council coordinators',
    },
    highlights: [
      { mn: 'Монголын бодит кейс дээр суурилсан 6 дасгал', en: '6 real Mongolian community leadership case studies' },
      { mn: 'Сар бүрийн амьд асуулт-хариултын уулзалт', en: 'Monthly live Q&A sessions with civic mentors' },
    ],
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
      mn: 'Нотолгоонд суурилсан мэтгэлцээн ба шүүлтийн бэлтгэл.',
      en: 'Structured argumentation, rebuttal logic & policy debate.',
    },
    imageUrl: '/src/assets/images/hub_debate_leadership_1796663246588.jpg',
    details: {
      mn: 'Британийн болон Дэлхийн сургуулиудын мэтгэлцээний форматаар нотолгоонд суурилсан аргумент боловсруулах дасгал хичээл.',
      en: 'Master British Parliamentary and WSDC structures, rebuttal framing, and evidence weighing.',
    },
    eligibility: {
      mn: 'Ахлах ангийн сурагч, оюутан',
      en: 'High school and university debaters',
    },
    highlights: [
      { mn: '5 видео хичээл + жишээ шүүлтийн задлал', en: '5 video workshops + annotated round breakdowns' },
    ],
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
      mn: 'Олон нийтийн өмнө 3 минутад саналаа илтгэх практик арга.',
      en: 'Concise civic speeches and pitching at public hearings.',
    },
    imageUrl: '/src/assets/images/nyv_hero_forum_1796134360031.jpg',
    details: {
      mn: '3 минутын дотор асуудлын гол санааг тоон баримттай уялдуулж илтгэх арга зүй ба тайзны айдсыг давах техник.',
      en: 'Learn the 3-minute evidence-led pitch framework for public forums and council hearings.',
    },
    highlights: [
      { mn: 'Илтгэлийн бүтцийн 4 бэлэн загвар', en: '4 structured speech outlines for civic hearings' },
    ],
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
      mn: 'Төсөл төлөвлөлт, төсөв, грант өргөдлийн бэлэн загварууд.',
      en: 'Templates for scoping, milestones, budgets & grants.',
    },
    imageUrl: '/src/assets/images/nyv_news_digital_1796134362424.jpg',
    details: {
      mn: 'Грант өргөдлийн маягт бичих, төсвийн хүснэгт гаргах, 7 хоногийн ажлын төлөвлөгөө хөтлөх практик багц.',
      en: 'Ready-to-use grant application drafts, line-item budget sheets, and milestone trackers.',
    },
    highlights: [
      { mn: '7 татаж авах загвар файл', en: '7 downloadable project & budget templates' },
    ],
    deadlineOrMetric: { mn: '7 загвар + хичээл', en: '7 templates + lessons' },
    location: { mn: 'Онлайн', en: 'Online' },
    actionLabel: { mn: 'Материал авах', en: 'Get toolkit' },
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
      mn: 'Сургуулиудад мэргэжил сонголт, тэтгэлгийн зөвлөгөө өгөх.',
      en: 'Host career & scholarship workshops at local schools.',
    },
    imageUrl: '/src/assets/images/hub_community_action_1796663245924.jpg',
    details: {
      mn: 'Оюутнууд болон залуу мэргэжилтнүүд төрөлх сургууль болон хөдөө орон нутгийн ахлах ангийн сурагчдад их сургуульд элсэх, тэтгэлэгт бэлтгэх зөвлөгөөг сайн дураар өгнө.',
      en: 'Mentors visit or connect remotely with high schools to demystify university admissions and career tracks.',
    },
    eligibility: {
      mn: 'Их дээд сургуулийн оюутан, төгсөгчид',
      en: 'University students and alumni',
    },
    highlights: [
      { mn: 'Улаанбаатар ба 5 аймгийн 32 сургуульд зөвлөгөө өгнө', en: 'Covering 32 schools across UB and 5 aimags' },
      { mn: 'Сургалтын бэлэн слайд ба гарын авлага олгоно', en: 'Turnkey workshop slides & advisor handbook provided' },
    ],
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
      mn: '24 сургуульд цаас, хуванцар ангилан ялгах цэг байгуулах.',
      en: 'Deploy recycling stations across 24 school campuses.',
    },
    imageUrl: '/src/assets/images/nyv_weekly_spotlight_1796134360548.jpg',
    details: {
      mn: 'Оролцогч бүр өөрийн сургууль дээр хог ангилан ялгах 3 цэг байгуулж, дахин боловсруулах үйлдвэртэй холбох үйл ажиллагааг хариуцна.',
      en: 'Each campus coordinator installs sorting bins and sets up weekly pickup links with certified recycling centers.',
    },
    eligibility: {
      mn: 'ЕБС болон их сургуулийн идэвхтэй сурагч, оюутан',
      en: 'High school and university campus volunteers',
    },
    highlights: [
      { mn: 'Анхан шатны сав, тэмдэглэгээний материалыг үнэгүй нийлүүлнэ', en: 'Sorting bin kits & signage supplied free to school teams' },
    ],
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
      mn: 'Өгөгдөл шинжээч, дизайнер, орон нутгийн хамтрагч хайж байна.',
      en: 'Seeking 1 data analyst, 1 UI designer & 1 field lead.',
    },
    imageUrl: '/src/assets/images/youth_volunteers_rural_1796663247135.jpg',
    details: {
      mn: 'Хангайн бүсийн 12 сумын худгийн усны шинжилгээний дүнг иргэдэд ойлгомжтой нээлттэй газрын зураг болгон гаргах төсөл.',
      en: 'Open-data civic mapping project visualizing rural well water test metrics across 12 soums.',
    },
    highlights: [
      { mn: 'Хэрэгцээтэй үүрэг: 1 Data Analyst, 1 UI Designer, 1 Field Lead', en: 'Open roles: Data Analyst, UI Designer, Field Coordinator' },
    ],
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
      mn: '4,200 сурагч цахимаар ном захиалах боломжтой болсон.',
      en: '4,200 rural students reached across 14 soum libraries.',
    },
    imageUrl: '/src/assets/images/youth_volunteers_rural_1796663247135.jpg',
    details: {
      mn: 'Оюутны баг 6 сарын хугацаанд Архангай, Өвөрхангайн 14 сумын номын сангийн 28,000 гаруй номыг бүртгэж, сурагчид утаснаасаа ном хайх систем нэвтрүүлжээ.',
      en: 'Over 6 months, student volunteers cataloged 28,000 physical books across 14 rural libraries into a mobile-friendly archive.',
    },
    highlights: [
      { mn: '28,000+ ном цахим бүртгэлд орсон', en: '28,000+ books cataloged digitally' },
      { mn: 'Сурагчдын ном уншилтын давтамж 3 дахин өссөн', en: '3x increase in student library borrowing' },
    ],
    deadlineOrMetric: { mn: '4,200 сурагч хамрагдсан', en: '4,200 students reached' },
    location: { mn: 'Өвөрхангай, Архангай', en: 'Uvurkhangai, Arkhangai' },
    actionLabel: { mn: 'Дэмжих', en: 'Endorse impact' },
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
      mn: 'Улсын хэмжээнд хэрэгжсэн 86 төслийн үр дүнгийн аудит.',
      en: 'Measured impact across 86 youth civic projects.',
    },
    imageUrl: '/src/assets/images/nyv_report_cover_1796134362279.jpg',
    details: {
      mn: '19 аймаг, Улаанбаатар хотод залуучуудын хэрэгжүүлсэн 86 төслийн санхүүжилтийн үр ашиг, орон нутгийн бодлогод оруулсан өөрчлөлтийг хөндлөнгийн үнэлгээгээр хэмжсэн тайлан.',
      en: 'Independent outcome verification of 86 projects across 19 provinces, measuring citizen reach and municipal adoption.',
    },
    highlights: [
      { mn: 'Нийт 64,500 иргэнд шууд хүрсэн үр дүн', en: '64,500 citizens directly impacted' },
      { mn: '14 төслийн санал аймгийн ИТХ-аар батлагдсан', en: '14 proposals adopted into provincial budgets' },
    ],
    deadlineOrMetric: { mn: '86 төсөл · 19 аймаг', en: '86 projects · 19 provinces' },
    location: { mn: 'Улсын хэмжээнд', en: 'Nationwide' },
    actionLabel: { mn: 'Хадгалах', en: 'Save report' },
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
      mn: 'Мэдээлсэн 38 гэрэлтүүлэггүй уулзвараас 22 нь шийдэгдсэн.',
      en: '38 crossings mapped; 22 upgraded by city budget.',
    },
    imageUrl: '/src/assets/images/policy_parliament_youth_1796663246533.jpg',
    details: {
      mn: 'Сурагчдын мэдээлсэн аюултай гарцуудын GPS байршил, гэрэл зургийг нэгтгэж хороо, дүүргийн Засаг даргын тамгын газарт албан ёсоор хүргүүлж шийдвэрлүүлсэн жишиг кейс.',
      en: 'Crowd-mapped dangerous unlit crossings submitted with photo evidence to municipal engineering offices.',
    },
    highlights: [
      { mn: '38 мэдээллээс 22 уулзварын гэрэлтүүлэг шийдэгдсэн', en: '22 of 38 flagged crossings upgraded' },
    ],
    deadlineOrMetric: { mn: '22 уулзвар шийдэгдсэн', en: '22 crossings fixed' },
    location: { mn: 'Улаанбаатар, Орхон', en: 'Ulaanbaatar, Orkhon' },
    actionLabel: { mn: 'Дэмжих', en: 'Support issue' },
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
      mn: 'Дотоодын болон дэлхийн шилдэг 1,000+ их дээд сургуулийн тэтгэлэгт хөтөлбөр, онооны шаардлага, эсээ бичих заавар болон хугацааг нэг дороос шүүж харах цогц булан.',
      en: 'Comprehensive access to domestic stipends and merit/need-based scholarships across 1,000+ global universities, complete with eligibility criteria and application timelines.',
    },
    statsLabel: { mn: '1,000+ их сургуулийн тэтгэлэг · BNX холболттой', en: '1,000+ University Aid Records via BNX' },
    highlights: [
      { mn: 'Бүрэн болон хэсэгчилсэн төлбөрийн тэтгэлэг (Бакалавр / Магистр)', en: 'Full & partial tuition scholarships (Undergraduate / Graduate)' },
      { mn: 'BNX платформ дээр 1,000+ их сургуулийн тэтгэлэг хайх боломжтой', en: 'Browse 1,000+ universities & scholarship criteria directly on BNX' },
      { mn: 'Шаардлагатай шалгалтууд: ЭЕШ, IELTS, TOEFL, SAT, дүнгийн голч', en: 'Standard requirements: GPA, IELTS/TOEFL, SAT, and motivation essays' },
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
    title: { mn: 'Уралдаан, тэмцээн (Competitions)', en: 'National & International Competitions' },
    overview: {
      mn: 'Бодлогын кейс, олимпиад, хакатон болон судалгааны тэмцээнүүдийн албан ёсны бүртгэл, багийн бүрдүүлэлт ба шагналын сан.',
      en: 'Official policy case competitions, academic olympiads, hackathons, and research challenges open to Mongolian students.',
    },
    statsLabel: { mn: 'Улсын болон бүсийн 14 тэмцээн', en: '14 active national & regional tracks' },
    highlights: [
      { mn: 'Ганцаарчилсан болон 3–4 хүний багийн төрлүүд', en: 'Individual and 3–4 member team tracks' },
      { mn: 'Их сургуулийн элсэлт ба тэтгэлгийн нэмэлт давуу тал', en: 'Verified certificates recognized in university applications' },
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
    statsLabel: { mn: '6 хороо · 400+ төлөөлөгч', en: '6 Committees · 400+ annual delegates' },
    highlights: [
      { mn: 'Орон нутгийн сурагчдад зориулсан бүртгэлийн хураамжийн хөнгөлөлт', en: 'Fee waivers and travel grants for rural delegates' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'Volunteering',
    title: { mn: 'Сайн дурын ажил (Volunteering)', en: 'National Volunteering Network' },
    overview: {
      mn: 'Боловсрол, байгаль орчин, нийгмийн сайн сайхны чиглэлээр сайн дурын цаг хуримтлуулах албан ёсны хөтөлбөрүүд.',
      en: 'Verified civic volunteering drives across education, environment, and community mentorship.',
    },
    statsLabel: { mn: '21 аймаг · Нээлттэй бүртгэл', en: '21 Provinces · Rolling intake' },
    highlights: [
      { mn: 'Их сургуульд элсэхэд тооцогдох албан ёсны сайн дурын тодорхойлолт', en: 'Official service hours certification for university applications' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'Internships',
    title: { mn: 'Цалинтай дадлага (Internships)', en: 'Paid Civic & Research Internships' },
    overview: {
      mn: 'Төр, судалгааны хүрээлэн болон хувийн хэвшлийн байгууллагуудад залуусыг анхны ажлын туршлагатай болгох дадлагын хөтөлбөр.',
      en: 'Structured paid fellowships giving students hands-on legislative, data, and policy research experience.',
    },
    statsLabel: { mn: '12 долоо хоног · Цалинтай', en: '12-week paid cohorts' },
    highlights: [
      { mn: 'Шинэ хуулийн дагуу ажлын туршлагад албан ёсоор тооцогдоно', en: 'Recognized as official work experience under youth labor policy' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'Conferences',
    title: { mn: 'Чуулган, хурал (Conferences)', en: 'Youth Policy Conferences & Forums' },
    overview: {
      mn: 'Дотоод болон бүс нутгийн залуучуудын форумд илтгэл хэлэлцүүлэх, шинэ сүлжээ үүсгэх боломжууд.',
      en: 'Regional youth forums for presenting research, joining panel dialogues, and building peer networks.',
    },
    statsLabel: { mn: 'Олон улсын ба дотоодын чуулганууд', en: 'Domestic & East Asia Forums' },
    highlights: [
      { mn: 'Шилдэг илтгэгчийн замын болон байрны зардал ивээн тэтгэлэгтэй', en: 'Travel & accommodation sponsorships for accepted speakers' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'Youth programs',
    title: { mn: 'Залуучуудын хөтөлбөр (Youth Programs)', en: 'Youth Leadership Cohorts' },
    overview: {
      mn: 'Урт хугацааны менторшип, манлайлал болон орон нутгийн хөгжлийн чадавх бэхжүүлэх хөтөлбөрүүд.',
      en: 'Multi-month leadership residencies with structured mentorship across all 21 aimags.',
    },
    statsLabel: { mn: '6 сарын хөтөлбөр · Бүх аймаг', en: '6-month cohorts · Nationwide' },
    highlights: [
      { mn: 'Аймаг бүрээс тэнцүү төлөөлөл сонгон шалгаруулна', en: 'Guaranteed regional representation across Mongolia' },
    ],
  },
  {
    tab: 'opportunities',
    subCategory: 'Grants',
    title: { mn: 'Залуучуудын төслийн грант (Grants)', en: 'Micro-Grants for Youth Projects' },
    overview: {
      mn: 'Сургууль, хороо, сумын бодит асуудлыг шийдэх залуучуудын санаачилгад олгох 3–15 сая төгрөгийн санхүүжилт.',
      en: 'Direct 3M–15M MNT seed funding for youth teams solving tangible local community challenges.',
    },
    statsLabel: { mn: '15 сая ₮ хүртэлх санхүүжилт', en: 'Up to 15M MNT per team' },
    highlights: [
      { mn: 'Хуулийн этгээд шаардахгүй хялбар өргөдлийн систем', en: 'Simplified student-friendly application without NGO status' },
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
      en: 'Direct integration with BNX — empowering Mongolian students applying to universities with 1,000+ university datasets, scholarship filters, and AI essay guidance.',
    },
    statsLabel: { mn: '1,000+ их сургуулийн өгөгдөл · BNX', en: '1,000+ Global University Profiles via BNX' },
    highlights: [
      { mn: '1,000+ их дээд сургуулийн элсэлтийн оноо, төлбөр, байршлын дата', en: 'Structured admissions data across 1,000+ international universities' },
      { mn: 'Монгол сурагчдад зориулсан тэтгэлэг ба хугацааны төлөвлөлт', en: 'Scholarship matching and deadline planning for Mongolian applicants' },
      { mn: 'Хувийн эсээ, тодорхойлох захидал бичих ухаалаг зөвлөгч', en: 'Step-by-step personal statement & application checklist' },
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
    title: { mn: 'Бодлогын судалгаа (Research)', en: 'Policy Research & Quantitative Methods' },
    overview: {
      mn: 'Тоон ба чанарын судалгааны арга зүй, анкет боловсруулалт, судалгааны өгүүлэл бичих бие даасан модулиуд.',
      en: 'Self-paced training on survey methodology, data visualization, and writing evidence-based policy briefs.',
    },
    statsLabel: { mn: '8 сургалтын модуль', en: '8 practical modules' },
    highlights: [
      { mn: 'Бодит судалгааны түүвэр тооцох практик дасгал', en: 'Hands-on exercises with real Mongolian civic datasets' },
    ],
  },
  {
    tab: 'learn',
    subCategory: 'Leadership',
    title: { mn: 'Манлайлал (Leadership)', en: 'Civic Leadership & Facilitation' },
    overview: {
      mn: 'Баг бүрдүүлэлт, зөвшилцөл, олон нийтийн санаачилгыг үр дүнтэй удирдах манлайллын практик гарын авлага.',
      en: 'Field-tested frameworks for student governance, ethical leadership, and consensus facilitation.',
    },
    statsLabel: { mn: '6 кейс хичээл', en: '6 leadership workshops' },
    highlights: [
      { mn: 'Сургууль ба орон нутгийн зөвлөл удирдах арга барил', en: 'Governance playbooks for student councils and youth clubs' },
    ],
  },
  {
    tab: 'learn',
    subCategory: 'Debate',
    title: { mn: 'Мэтгэлцээн (Debate)', en: 'Parliamentary Debate & Logic' },
    overview: {
      mn: 'Нотолгоонд суурилсан маргаан дэвшүүлэх, няцаалт хийх, шүүлтийн шалгуурт нийцүүлэн илтгэх хичээлүүд.',
      en: 'Structured modules covering British Parliamentary and WSDC argumentation.',
    },
    statsLabel: { mn: '5 хичээл · Нээлттэй', en: '5 sessions · Open access' },
    highlights: [
      { mn: 'Монгол, англи хэл дээрх жишээ тоглолтын тайлбар', en: 'Annotated bilingual debate round analyses' },
    ],
  },
  {
    tab: 'learn',
    subCategory: 'Public speaking',
    title: { mn: 'Илтгэх урлаг (Public Speaking)', en: 'Public Speaking & Civic Pitching' },
    overview: {
      mn: 'Олон нийтийн сонсгол, хурал цуглаан дээр саналаа товч бөгөөд үнэмшилтэй илэрхийлэх дасгал.',
      en: 'Craft concise, persuasive presentations for public forums and decision-makers.',
    },
    statsLabel: { mn: '4 модуль', en: '4 structured modules' },
    highlights: [
      { mn: '3 минутын бодлогын илтгэлийн бүтцийн загвар', en: '3-minute policy pitch templates' },
    ],
  },
  {
    tab: 'learn',
    subCategory: 'Project management',
    title: { mn: 'Төслийн удирдлага (Project Management)', en: 'Youth Project Design & Budgeting' },
    overview: {
      mn: 'Санаагаа бодит төсөл болгох, төсөв зохиох, эрсдэл тооцоолох, тайлагнах загвар баримтууд.',
      en: 'Downloadable scoping sheets, milestone trackers, and grant budget templates.',
    },
    statsLabel: { mn: '7 бэлэн загвар', en: '7 downloadable templates' },
    highlights: [
      { mn: 'Грант болон тэтгэлэгт өргөдөлд шууд ашиглах маягтууд', en: 'Grant-ready timeline and budget spreadsheets' },
    ],
  },
  {
    tab: 'act',
    subCategory: 'Volunteer',
    title: { mn: 'Сайн дурын багт нэгдэх (Volunteer)', en: 'Join Active Volunteer Corps' },
    overview: {
      mn: 'Улаанбаатар болон 21 аймагт явагдаж буй боловсрол, байгаль орчны сайн дурын ажлуудад бүртгүүлж оролцох.',
      en: 'Direct sign-up for active education mentorship and community service deployments.',
    },
    statsLabel: { mn: '18 нээлттэй орон тоо', en: '18 active volunteer spots' },
    highlights: [
      { mn: 'Бүртгүүлсэн өдрөөс хойш 48 цагийн дотор зохицуулагч холбогдоно', en: 'Coordinator onboarding within 48 hours of registration' },
    ],
    imageUrl: '/src/assets/images/hub_community_action_1796663245924.jpg',
  },
  {
    tab: 'act',
    subCategory: 'Join a project',
    title: { mn: 'Төсөлд нэгдэх (Join a Project)', en: 'Join Student-Led Projects' },
    overview: {
      mn: 'Хэрэгжиж эхэлсэн залуучуудын төслүүдэд өөрийн ур чадвараар хувь нэмэр оруулах боломж.',
      en: 'Step into ongoing campus and municipal youth initiatives seeking active contributors.',
    },
    statsLabel: { mn: '34+ идэвхтэй гишүүн', en: '34+ active contributors' },
    highlights: [
      { mn: 'Сургууль, дүүрэг бүрд санаачилгын багт орох нээлттэй бүртгэл', en: 'Open intake across schools and university campuses' },
    ],
  },
  {
    tab: 'act',
    subCategory: 'Start a project',
    title: { mn: 'Шинэ төсөл эхлүүлэх (Start a Project)', en: 'Launch Your Own Youth Initiative' },
    overview: {
      mn: 'Орон нутгийн асуудлыг шийдэх шинэ санаачилгаа NYV платформ дээр нийтэлж, багийн гишүүн болон грант татах.',
      en: 'Publish your initiative directly to NYV to recruit teammates and apply for micro-grant support.',
    },
    statsLabel: { mn: 'Шууд нийтлэх боломжтой', en: 'Instant community publishing' },
    highlights: [
      { mn: 'Дээрх “Төсөл эхлүүлэх” товчоор шууд үүсгэнэ', en: 'Use the Start a Project button above to publish immediately' },
    ],
  },
  {
    tab: 'act',
    subCategory: 'Find teammates',
    title: { mn: 'Багийн гишүүн олох (Find Teammates)', en: 'Recruit Co-Founders & Teammates' },
    overview: {
      mn: 'Төсөл болон тэмцээнд оролцохын тулд өгөгдөл шинжээч, дизайнер, судлаач хамтрагч хайж холбогдох.',
      en: 'Match with analysts, designers, writers, and regional coordinators for competitions or projects.',
    },
    statsLabel: { mn: 'Нээлттэй багийн зарын самбар', en: 'Active team-matching board' },
    highlights: [
      { mn: 'Хот болон хөдөө орон нутгийн холимог баг бүрдүүлэлт', en: 'Supports remote cross-province collaboration' },
    ],
  },
  {
    tab: 'impact',
    subCategory: 'Youth projects',
    title: { mn: 'Амжилттай хэрэгжсэн залуучуудын төслүүд', en: 'Verified Youth Project Outcomes' },
    overview: {
      mn: 'Сурагчид болон оюутнуудын хэрэгжүүлсэн бодит үр дүн бүхий төслүүдийн туршлага, сургамж ба үзүүлэлт.',
      en: 'Documented results and measurable community reach from completed youth-led initiatives.',
    },
    statsLabel: { mn: '4,200+ сурагчид хүрсэн', en: '4,200+ students directly served' },
    highlights: [
      { mn: 'Сум, дүүрэгт дахин хуулбарлан хэрэгжүүлэх боломжтой загвар', en: 'Replicable blueprints for other soums and schools' },
    ],
    imageUrl: '/src/assets/images/youth_volunteers_rural_1796663247135.jpg',
  },
  {
    tab: 'impact',
    subCategory: 'Impact reports',
    title: { mn: 'Үндэсний нөлөөллийн тайлан (Impact Reports)', en: 'National Civic Impact Audits' },
    overview: {
      mn: 'Улсын хэмжээнд хэрэгжсэн залуучуудын санаачилгуудын ил тод аудит ба орон нутгийн төсөвт үзүүлсэн нөлөө.',
      en: 'Transparent annual audits measuring how youth initiatives influenced local policy and budgets.',
    },
    statsLabel: { mn: '86 төсөл · 19 аймаг', en: '86 projects · 19 provinces audited' },
    highlights: [
      { mn: 'ИТХ болон сургуулийн удирдлагын шийдвэрт тусгагдсан үр дүн', en: 'Tracks formal policy & budget adoptions' },
    ],
  },
  {
    tab: 'impact',
    subCategory: 'Community problems',
    title: { mn: 'Орон нутгийн асуудал мэдээлэх ба шийдвэрлэлт', en: 'Community Issue Tracking & Resolution' },
    overview: {
      mn: 'Сургууль, хороо, сумын тулгамдсан асуудлыг нотолгоотойгоор мэдээлж, шийдвэр гаргагчдад хүргэх бүртгэл.',
      en: 'Citizen-reported local infrastructure and school safety problems tracked through municipal resolution.',
    },
    statsLabel: { mn: '22/38 асуудал шийдэгдсэн', en: '22 of 38 flagged issues resolved' },
    highlights: [
      { mn: 'Асуудал бүрийн хариуцсан байгууллага ба шийдвэрлэлтийн явц нээлттэй', en: 'Transparent municipal follow-up status per issue' },
    ],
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

