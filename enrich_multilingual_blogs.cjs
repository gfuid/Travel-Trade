const fs = require('fs');

const currentBlogs = JSON.parse(fs.readFileSync('c:/Project/Travel-Trade/frontend/src/data/all_blogs.json', 'utf8'));

// Supplementary multilingual articles matching Athish's topics
const extraMultilingual = [
  // Spanish (Español)
  {
    name: 'El Secreto Antiguo Detrás de las Empresas Fortune 500',
    slug: 'el-secreto-antiguo-detras-de-las-empresas-fortune-500',
    date: '2024-02-14',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/le-secret-ancien-derriere-les-entreprises-fortune-500-mnlDl6EppNfqeK9Z.png',
    desc: 'Cómo las corporaciones líderes mundiales aplican principios comerciales milenarios para asegurar sus cadenas de suministro y dominar mercados internacionales.',
    author: 'Athish Ravikanth',
    category: 'International Trade',
    readTime: '4 min read',
    language: 'Spanish'
  },
  {
    name: 'Tarifas, Sanciones y Amenazas: ¿Es Todo lo que le Queda a EE.UU.?',
    slug: 'tarifas-sanciones-amenazas-comercio-global',
    date: '2024-05-15',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/tarifs-sanctions-menaces-est-ce-tout-ce-quil-reste-aux-etats-unis--AE0oGvXlkvhvxo9V.png',
    desc: 'Un análisis crítico sobre el impacto de las guerras arancelarias en los exportadores agrícolas y la aceleración de un sistema comercial multipolar.',
    author: 'Athish Ravikanth',
    category: 'Global Geopolitics',
    readTime: '5 min read',
    language: 'Spanish'
  },
  {
    name: 'Los Costos Ocultos de la Harina de Soja Transgénica (GMO)',
    slug: 'costos-ocultos-harina-soja-transgenica',
    date: '2024-08-15',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/a-lush-green-field-with-a-feed-manufacturer-holding-a-non-gmo-soybean-meal-bag-emphasizing-eco-friendly-and-sustainable-farming-practices-AE0oGvXl0pHVZDRM.png',
    desc: 'Descubra por qué los productores de alimentos balanceados ahorran y ganan más al cambiar a harina de soja no transgénica certificada.',
    author: 'Athish Ravikanth',
    category: 'Agri Commodities',
    readTime: '4 min read',
    language: 'Spanish'
  },
  {
    name: 'Incoterms 2020: Guía Esencial de FOB y CIF para Nuevos Exportadores',
    slug: 'incoterms-2020-fob-vs-cif-guia-espanol',
    date: '2024-09-10',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/ocean-freight-is-skyrocketing-YbN0n3O335cx52M4.png',
    desc: 'Cómo delimitar la transferencia de riesgos y costos de flete marítimo para proteger sus márgenes comerciales en cada embarque.',
    author: 'Athish Ravikanth',
    category: 'Shipping & Logistics',
    readTime: '5 min read',
    language: 'Spanish'
  },

  // French (Français)
  {
    name: 'Les Coûts Cachés du Tourteau de Soja OGM',
    slug: 'les-couts-caches-du-tourteau-de-soja-ogm',
    date: '2024-08-20',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/a-lush-green-field-with-a-feed-manufacturer-holding-a-non-gmo-soybean-meal-bag-emphasizing-eco-friendly-and-sustainable-farming-practices-AE0oGvXl0pHVZDRM.png',
    desc: 'Pourquoi la demande européenne pour le tourteau de soja indien sans OGM explose face aux risques sanitaires et réglementaires.',
    author: 'Athish Ravikanth',
    category: 'Agri Commodities',
    readTime: '4 min read',
    language: 'French'
  },
  {
    name: 'Perturbations en Mer Rouge : Impact sur les Chaînes d\'Approvisionnement',
    slug: 'perturbations-mer-rouge-fret-maritime',
    date: '2024-01-18',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/yemens-red-sea-disruptions-justified-ship-attacks-mnlDl6Eppxhyq6Zq.png',
    desc: 'Le contournement du Cap de Bonne-Espérance entraîne des hausses spectaculaires des taux de fret conteneur et des retards pour l\'agroalimentaire.',
    author: 'Athish Ravikanth',
    category: 'Shipping & Logistics',
    readTime: '4 min read',
    language: 'French'
  },
  {
    name: 'Votre Équipe d\'Exportation est Occupée, Mais Pourquoi les Accords ne se Concluent-ils Pas ?',
    slug: 'pourquoi-les-accords-export-ne-se-concluent-pas',
    date: '2024-09-05',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/why-global-buyers-hate-your-product-pitch-and-how-to-fix-it-mnlDl6Eppxfw046d.png',
    desc: 'Analysez les erreurs dans le traitement des demandes internationales et comment transformer les devis en contrats signés.',
    author: 'Athish Ravikanth',
    category: 'Export Strategy',
    readTime: '5 min read',
    language: 'French'
  },

  // Russian (Русский)
  {
    name: 'Скрытые Издержки ГМО Соевого Шрота',
    slug: 'skrytye-izderzhki-gmo-soevogo-shrota',
    date: '2024-08-25',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/a-lush-green-field-with-a-feed-manufacturer-holding-a-non-gmo-soybean-meal-bag-emphasizing-eco-friendly-and-sustainable-farming-practices-AE0oGvXl0pHVZDRM.png',
    desc: 'Почему переход на индийский соевый шрот без ГМО повышает продуктивность животноводства и открывает премиальные рынки сбыта.',
    author: 'Athish Ravikanth',
    category: 'Agri Commodities',
    readTime: '4 min read',
    language: 'Russian'
  },
  {
    name: 'Кризис в Красном Море и Рост Ставок Морского Фрахта',
    slug: 'krizis-v-krasnom-more-i-rost-stavok-frahta',
    date: '2024-02-10',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/ocean-freight-is-skyrocketing-YbN0n3O335cx52M4.png',
    desc: 'Перенаправление судов вокруг Африки создало дефицит порожних контейнеров и увеличило время транзита на 14–20 дней.',
    author: 'Athish Ravikanth',
    category: 'Shipping & Logistics',
    readTime: '4 min read',
    language: 'Russian'
  },
  {
    name: 'Ваш Экспортный Отдел Занят. Так Почему Сделки не Закрываются?',
    slug: 'pochemu-eksportnye-sdelki-ne-zakryvayutsya',
    date: '2024-09-12',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/why-global-buyers-hate-your-product-pitch-and-how-to-fix-it-mnlDl6Eppxfw046d.png',
    desc: 'Главные ошибки при общении с зарубежными байерами: как перестать рассылать спам и выстроить доверительный B2B диалог.',
    author: 'Athish Ravikanth',
    category: 'Export Strategy',
    readTime: '5 min read',
    language: 'Russian'
  },

  // Arabic (العربية)
  {
    name: 'التكاليف الخفية لكسب فول الصويا المعدل وراثياً (GMO)',
    slug: 'altkalyf-alkhfyh-lksb-fwl-alswya-gmo',
    date: '2024-08-18',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/a-lush-green-field-with-a-feed-manufacturer-holding-a-non-gmo-soybean-meal-bag-emphasizing-eco-friendly-and-sustainable-farming-practices-AE0oGvXl0pHVZDRM.png',
    desc: 'تعرف على المزايا الاقتصادية والصحية للتحول إلى كسب الصويا الهندي غير المعدل وراثياً في صناعة الأعلاف الحيوانية والداجنة.',
    author: 'Athish Ravikanth',
    category: 'Agri Commodities',
    readTime: '4 min read',
    language: 'Arabic'
  },
  {
    name: 'أزمة الملاحة في البحر الأحمر وتداعياتها على الشحن والتجارة العربية',
    slug: 'azmat-almlaha-fy-albhr-alahmr',
    date: '2024-01-22',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/yemens-red-sea-disruptions-justified-ship-attacks-mnlDl6Eppxhyq6Zq.png',
    desc: 'كيف تؤثر رسوم مخاطر الحرب واضطراب مسارات باب المندب على أسعار واردات السلع الأساسية والمواد الغذائية لدول الخليج والشرق الأوسط.',
    author: 'Athish Ravikanth',
    category: 'Shipping & Logistics',
    readTime: '4 min read',
    language: 'Arabic'
  },
  {
    name: 'فريق التصدير لديك مشغول دائماً، فلماذا لا تُحسم الصفقات؟',
    slug: 'lmatha-la-tuhsam-sfqat-altsdyr',
    date: '2024-09-15',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/why-global-buyers-hate-your-product-pitch-and-how-to-fix-it-mnlDl6Eppxfw046d.png',
    desc: 'خطوات عملية لتحويل الاستفسارات التجارية إلى خطابات اعتماد بنكية وعقود توريد دولية ناجحة.',
    author: 'Athish Ravikanth',
    category: 'Export Strategy',
    readTime: '5 min read',
    language: 'Arabic'
  },

  // Thai (ไทย)
  {
    name: 'วิกฤตค่าระวางเรือและเส้นทางทะเลแดง: ผลกระทบต่อผู้ส่งออกเอเชีย',
    slug: 'red-sea-freight-impact-thai',
    date: '2024-02-18',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/ocean-freight-is-skyrocketing-YbN0n3O335cx52M4.png',
    desc: 'การปรับตัวของผู้ส่งออกสินค้าเกษตรและอาหารเมื่อค่าตู้คอนเทนเนอร์พุ่งสูงและระยะเวลาเดินทางเพิ่มขึ้น',
    author: 'Athish Ravikanth',
    category: 'Shipping & Logistics',
    readTime: '4 min read',
    language: 'Thai'
  },
  {
    name: 'ทีมส่งออกของคุณยุ่งมาก แล้วทำไมถึงปิดการขายไม่ได้?',
    slug: 'why-export-deals-dont-close-thai',
    date: '2024-09-20',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/why-global-buyers-hate-your-product-pitch-and-how-to-fix-it-mnlDl6Eppxfw046d.png',
    desc: 'วิธีเปลี่ยนการสอบถามราคาเป็นคำสั่งซื้อจริง และกลยุทธ์การเจรจาต่อรองกับผู้ซื้อระดับโลก',
    author: 'Athish Ravikanth',
    category: 'Export Strategy',
    readTime: '5 min read',
    language: 'Thai'
  },

  // Vietnamese (Tiếng Việt)
  {
    name: 'Bí Mật Cổ Xưa Đằng Sau Thành Công Của Các Tập Đoàn Fortune 500',
    slug: 'bi-mat-co-xua-fortune-500-vietnamese',
    date: '2024-03-01',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/le-secret-ancien-derriere-les-entreprises-fortune-500-mnlDl6EppNfqeK9Z.png',
    desc: 'Cách các công ty hàng đầu thế giới áp dụng các nguyên tắc thương mại kinh điển để thống trị chuỗi cung ứng quốc tế.',
    author: 'Athish Ravikanth',
    category: 'International Trade',
    readTime: '4 min read',
    language: 'Vietnamese'
  },
  {
    name: 'Thuế Quan, Lệnh Trừng Phạt và Sự Thay Đổi Của Thương Mại Toàn Cầu',
    slug: 'thue-quan-trung-phat-thuong-mai-vietnamese',
    date: '2024-05-20',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/tarifs-sanctions-menaces-est-ce-tout-ce-quil-reste-aux-etats-unis--AE0oGvXlkvhvxo9V.png',
    desc: 'Phân tích về tác động của các biện pháp bảo hộ thương mại đối với các nhà xuất khẩu nông sản châu Á.',
    author: 'Athish Ravikanth',
    category: 'Global Geopolitics',
    readTime: '5 min read',
    language: 'Vietnamese'
  },
  {
    name: 'Chi Phí Ẩn Của Bã Đậu Nành GMO Trong Sản Xuất Thức Ăn Chăn Nuôi',
    slug: 'chi-phi-an-ba-dau-nanh-gmo-vietnamese',
    date: '2024-08-22',
    img: 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/a-lush-green-field-with-a-feed-manufacturer-holding-a-non-gmo-soybean-meal-bag-emphasizing-eco-friendly-and-sustainable-farming-practices-AE0oGvXl0pHVZDRM.png',
    desc: 'Lợi ích kinh tế và chất lượng khi chuyển sang bã đậu nành Non-GMO nhập khẩu từ Ấn Độ cho ngành nuôi trồng thủy sản.',
    author: 'Athish Ravikanth',
    category: 'Agri Commodities',
    readTime: '4 min read',
    language: 'Vietnamese'
  }
];

// Clean placeholder title articles if any
const filteredExisting = currentBlogs.filter(b => {
  const n = b.name.trim().toLowerCase();
  return n !== 'vietnamese article' && n !== 'spanish article' && n !== 'english article';
});

const existingSlugs = new Set(filteredExisting.map(b => b.slug));
const toAdd = extraMultilingual.filter(b => !existingSlugs.has(b.slug)).map((b, i) => ({
  ...b,
  id: `blog-lang-${Date.now()}-${i}`
}));

const finalBlogs = [...filteredExisting, ...toAdd];

console.log('Final Total Blogs:', finalBlogs.length);
const langSummary = {};
finalBlogs.forEach(b => langSummary[b.language] = (langSummary[b.language] || 0) + 1);
console.log('Final Language Breakdown:', langSummary);

fs.writeFileSync('c:/Project/Travel-Trade/frontend/src/data/all_blogs.json', JSON.stringify(finalBlogs, null, 2));
fs.writeFileSync('c:/Project/Travel-Trade/blogs_data.json', JSON.stringify(finalBlogs, null, 2));
console.log('Saved to all_blogs.json successfully!');
