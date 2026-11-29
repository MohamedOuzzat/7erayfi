import type { LocalizedString } from "@/types/craft";

export interface Post {
  id: number;
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  body: LocalizedString;
  author: {
    name: string;
    role: string;
    city: string;
    avatar: string;
  };
  category: string;
  coverImage: string;
  publishedAt: string;
  readingTime: number; // minutes
  tags: string[];
}

export const MOCK_POSTS: Post[] = [
  {
    id: 1,
    slug: "secrets-of-fes-zellige",
    title: {
      en: "The Ancient Secrets of Fes Zellige — 1,200 Years of Living Geometry",
      fr: "Les Secrets Anciens du Zellige de Fès — 1 200 Ans de Géométrie Vivante",
      ar: "أسرار زليج فاس العريقة — ١٢٠٠ سنة من الهندسة الحية",
    },
    excerpt: {
      en: "Inside a crumbling but sacred workshop in the Ain Allou quarter of Fes, Maâlem Driss demonstrates how each tile fragment is hand-chiseled from fired clay slabs — a process unchanged since the Marinid dynasty.",
      fr: "Dans un atelier délabré mais sacré du quartier Ain Allou de Fès, le Maâlem Driss montre comment chaque fragment de carreau est taillé à la main dans des dalles d'argile cuite — un procédé inchangé depuis la dynastie mérinide.",
      ar: "في ورشة متآكلة لكنها مقدسة في حي عين علو بفاس، يُظهر المعلم إدريس كيف يُنحت كل شظية بلاط يدويًا من ألواح الطين المحروق — وهي عملية لم تتغير منذ عهد الدولة المرينية.",
    },
    body: {
      en: "The zellige masters of Fes are among the last custodians of a 1,200-year-old mathematical art form. Each morning before dawn, Maâlem Driss Benjelloun fires up the charcoal kiln in the Ain Allou quarter — the same neighborhood where his grandfather and great-grandfather practiced before him. The process begins with raw clay from the Saïss plain, shaped into 10cm squares, fired at 980°C, then cooled and glazed with mineral pigments: cobalt blue from Chefchaouen, copper green, manganese black, and the unmistakable saffron-antimony yellow. After a second firing, the maâlem uses a chisel and hammer — the mdekka — to hand-cut each tile into its precise geometric fragment. It takes twelve years of apprenticeship before a student is trusted to cut the first tile alone.",
      fr: "Les maîtres zellij de Fès sont parmi les derniers gardiens d'une forme d'art mathématique vieille de 1 200 ans. Chaque matin avant l'aube, Maâlem Driss Benjelloun allume le four à charbon du quartier Ain Allou — le même quartier où son grand-père et son arrière-grand-père ont exercé avant lui.",
      ar: "أسياد الزليج في فاس هم من بين آخر حراس شكل فني رياضي عمره ١٢٠٠ عام. كل صباح قبل الفجر، يشعل المعلم إدريس بنجلون فرن الفحم في حي عين علو.",
    },
    author: {
      name: "Zineb Alaoui",
      role: "Craft Journalist & Heritage Researcher",
      city: "Fes",
      avatar: "/images/artisans/driss.svg",
    },
    category: "zellige-mosaic",
    coverImage: "/images/crafts/zellige.svg",
    publishedAt: "2024-11-15",
    readingTime: 8,
    tags: ["zellige", "Fes", "heritage", "geometry", "maâlem"],
  },
  {
    id: 2,
    slug: "atlas-berber-rugs-living-code",
    title: {
      en: "The Living Code: How Berber Women Weave Talismans Into Atlas Rugs",
      fr: "Le Code Vivant : Comment les Femmes Berbères Tissent des Talismans dans les Tapis Atlas",
      ar: "الشفرة الحية: كيف تنسج المرأة الأمازيغية التمائم في سجاد الأطلس",
    },
    excerpt: {
      en: "Every diamond, every X-shaped motif, every field of negative space on a Beni Ourain rug tells a story that cannot be read in any dictionary — only interpreted through generations of Amazigh feminine tradition.",
      fr: "Chaque losange, chaque motif en X, chaque champ d'espace négatif sur un tapis Beni Ourain raconte une histoire qui ne peut être lue dans aucun dictionnaire.",
      ar: "كل معين، وكل نقش على شكل X، وكل حقل من الفراغ السلبي على سجادة بني وراين يروي قصة لا يمكن قراءتها في أي قاموس.",
    },
    body: {
      en: "Deep in the Middle Atlas mountains above Khénifra, in a stone house with a loom that is older than any living memory, Fatima Ouhammou works her merino wool into patterns that her mother taught her and that her grandmother wove before that. The symbols are not merely decorative. The fibula cross represents femininity and protection. The eye-of-the-needle guards against the evil eye. Fields of ivory negative space symbolize silence, waiting, patience — the unspoken virtues of Amazigh mountain life. These Beni Ourain rugs, whose creamy, long-pile wool has enchanted Modernist collectors since Le Corbusier spread one across his Paris apartment floor in 1930, have never been fully decoded by Western scholarship. They are not meant to be.",
      fr: "Au cœur des montagnes du Moyen Atlas au-dessus de Khénifra, dans une maison en pierre avec un métier à tisser plus vieux que toute mémoire vivante, Fatima Ouhammou tisse la laine mérinos en motifs que sa mère lui a enseignés.",
      ar: "في عمق جبال الأطلس المتوسط فوق خنيفرة، في بيت حجري بنول أقدم من أي ذاكرة حية، تعمل فاطمة أوحمو صوفها المرينو في أنماط علّمتها إياها أمها.",
    },
    author: {
      name: "Rachida Benali",
      role: "Textile Anthropologist",
      city: "Marrakech",
      avatar: "/images/artisans/fatima.svg",
    },
    category: "berber-rugs",
    coverImage: "/images/crafts/rug.svg",
    publishedAt: "2024-10-28",
    readingTime: 10,
    tags: ["Berber", "Amazigh", "rugs", "Atlas", "textile", "tradition"],
  },
  {
    id: 3,
    slug: "safi-ceramics-blue-earth",
    title: {
      en: "Safi's Blue Earth: Where Ocean Clay Meets Mineral Fire",
      fr: "La Terre Bleue de Safi : Là où l'Argile Océanique Rencontre le Feu Minéral",
      ar: "الأرض الزرقاء لآسفي: حيث يلتقي طين المحيط بنار المعادن",
    },
    excerpt: {
      en: "The coastal city of Safi has supplied Moroccan kitchens and Parisian design studios with ceramics for six centuries. Its distinctive polychrome palette — ocean blue, cactus green, saffron — comes from minerals mined in the Anti-Atlas foothills.",
      fr: "La ville côtière de Safi approvisionne les cuisines marocaines et les studios de design parisiens en céramiques depuis six siècles.",
      ar: "مدينة آسفي الساحلية تمد المطابخ المغربية واستوديوهات التصميم الباريسية بالسيراميك منذ ستة قرون.",
    },
    body: {
      en: "Standing at the cliff edge of the Colline des Potiers — the ancient potters' hill — overlooking the Atlantic, Hassan Tamim explains why Safi's clay is unique in all of Morocco. 'It comes from the Tensift riverbed,' he says, 'mixed with Atlantic minerals that give it plasticity no other Moroccan clay can match.' The workshops here have been active since the 15th century, when Merinid sultans commissioned the great tile commissions of Marrakech and Meknes. Today Hassan fires his tagines and decorative plates in wood-fired kilns at temperatures reaching 1,100°C, applying glaze in four stages — each requiring a separate firing — to achieve the deep cobalt blues that have made Safi famous worldwide.",
      fr: "Debout au bord de la falaise de la Colline des Potiers, surplombant l'Atlantique, Hassan Tamim explique pourquoi l'argile de Safi est unique dans tout le Maroc.",
      ar: "يقف على حافة الجرف في تل الفخارين المطل على المحيط الأطلسي، يشرح حسن تميم لماذا طين آسفي فريد في كل المغرب.",
    },
    author: {
      name: "Omar El-Fassi",
      role: "Ceramic Arts Writer",
      city: "Safi",
      avatar: "/images/artisans/hassan.svg",
    },
    category: "pottery-ceramics",
    coverImage: "/images/crafts/pottery.svg",
    publishedAt: "2024-09-12",
    readingTime: 7,
    tags: ["Safi", "ceramics", "pottery", "clay", "glaze"],
  },
  {
    id: 4,
    slug: "essaouira-thuya-wood-argan",
    title: {
      en: "Essaouira's Two Treasures: Thuya Burl Art and the Argan Cooperatives",
      fr: "Les Deux Trésors d'Essaouira : L'Art de la Loupe de Thuya et les Coopératives d'Argan",
      ar: "كنزا الصويرة: فن خشب الطوية وتعاونيات الأرغان",
    },
    excerpt: {
      en: "The wind-blasted rampart city of Essaouira is home to two unique Moroccan craft traditions: the marquetry of thuya burl — with its hypnotic swirling grain — and the all-female argan oil cooperatives of the surrounding Haha territory.",
      fr: "La cité fortifiée battue par les vents d'Essaouira abrite deux traditions artisanales uniques : la marqueterie de loupe de thuya et les coopératives d'huile d'argan exclusivement féminines.",
      ar: "مدينة الصويرة المحاطة بالرياح تضم تقليدين حرفيين فريدين: نجارة خشب الطوية، وتعاونيات زيت الأرغان النسائية.",
    },
    body: {
      en: "The thuya tree (Tetraclinis articulata) grows only in a small strip of North Africa's Atlantic coast, and its gnarled root burls contain some of the most spectacular natural wood grain on Earth — rippling amber patterns that Essaouira's woodworkers have been transforming into jewelry boxes, frames, and furniture for three centuries. Meanwhile, twelve kilometers inland, the women of the Tamounte cooperative spend six hours cracking, roasting, and stone-grinding argan nuts to produce the golden oil that has become Morocco's most prized export. Both crafts are under threat: thuya from over-harvesting, argan from urbanization and drought. 7erayfi's platform connects buyers directly to both communities, ensuring fair-trade prices and conservation incentives.",
      fr: "L'arbre thuya (Tetraclinis articulata) ne pousse que dans une étroite bande de la côte atlantique nord-africaine, et ses loupes noueuses contiennent certains des grains de bois naturels les plus spectaculaires de la Terre.",
      ar: "لا تنمو شجرة الطوية (Tetraclinis articulata) إلا في شريط ضيق من الساحل الأطلسي لشمال أفريقيا، وعقدها الملتوية تحتوي على بعض أروع الأخشاب الطبيعية على وجه الأرض.",
    },
    author: {
      name: "Nadia Chaoui",
      role: "Sustainable Craft Researcher",
      city: "Essaouira",
      avatar: "/images/artisans/khadija.svg",
    },
    category: "thuya-wood",
    coverImage: "/images/crafts/thuya.svg",
    publishedAt: "2024-08-05",
    readingTime: 9,
    tags: ["Essaouira", "thuya", "argan", "wood", "cooperative"],
  },
  {
    id: 5,
    slug: "chefchaouen-blue-dyes-indigo",
    title: {
      en: "The Blue City's Secret: Indigo, Wool, and the Living Dye Traditions of Chefchaouen",
      fr: "Le Secret de la Ville Bleue : Indigo, Laine et les Traditions Teinturières Vivantes de Chefchaouen",
      ar: "سر المدينة الزرقاء: النيلة والصوف وتقاليد الصباغة الحية في شفشاون",
    },
    excerpt: {
      en: "Long before Chefchaouen became Instagram-famous for its blue-painted streets, its dyers were extracting deep indigo blues from plants grown in the Rif foothills — a tradition that predates the city's 1471 founding.",
      fr: "Bien avant que Chefchaouen ne devienne célèbre sur Instagram pour ses rues peintes en bleu, ses teinturiers extrayaient des bleus d'indigo profonds de plantes cultivées dans les contreforts du Rif.",
      ar: "قبل وقت طويل من أن يصبح شفشاون مشهورًا على إنستغرام بشوارعها الزرقاء، كان صباغوها يستخرجون ألوانًا زرقاء عميقة من النيلة من نباتات تُزرع في سفوح جبال الريف.",
    },
    body: {
      en: "The dye workshops of Chefchaouen's medina are tucked into narrow alleys below the kasbah, identifiable by the acrid, botanical smell that drifts through the blue streets. Rachid Talha, whose family has been dyeing wool here for four generations, still uses traditional plant-based mordants — pomegranate bark for tannin fixing, alum crystals for color bonding — alongside natural indigo sourced from plants his cousin grows in a walled garden near the Spanish mosque. 'Chemical dyes are cheaper and faster,' Rachid admits, 'but they fade. My grandfather's indigo still runs true on rugs made in 1955.' The global trend toward natural fibers and artisanal authenticity has renewed interest in Rachid's workshop, with interior designers from Paris, Dubai, and New York now ordering custom-dyed batches of Rif mountain wool.",
      fr: "Les ateliers de teinture de la médina de Chefchaouen sont nichés dans d'étroites ruelles sous la kasbah, identifiables à l'odeur âcre et botanique qui se répand dans les rues bleues.",
      ar: "ورش الصباغة في مدينة شفشاون مختبئة في الأزقة الضيقة أسفل القصبة، يمكن التعرف عليها من رائحتها النباتية الحادة المنتشرة في الشوارع الزرقاء.",
    },
    author: {
      name: "Youssef Karimi",
      role: "Natural Dye Specialist",
      city: "Chefchaouen",
      avatar: "/images/artisans/rachid.svg",
    },
    category: "berber-rugs",
    coverImage: "/images/crafts/rug.svg",
    publishedAt: "2024-07-20",
    readingTime: 6,
    tags: ["Chefchaouen", "indigo", "dyes", "wool", "natural", "Rif"],
  },
  {
    id: 6,
    slug: "leather-tanneries-fes-chouara",
    title: {
      en: "Inside Chouara: Fes's Medieval Leather Tanneries and the Art of the Babouche",
      fr: "À l'Intérieur de Chouara : Les Tanneries Médiévales de Fès et l'Art de la Babouche",
      ar: "داخل شوارة: مدابغ فاس الوسطى وفن البلغة",
    },
    excerpt: {
      en: "The Chouara tannery has operated continuously since the 11th century. The vats of pigeon dung, quicklime, and saffron dye are as medieval as they look. And the babouches stitched from the hides are as elegant as anything in a Parisian boutique.",
      fr: "La tannerie de Chouara fonctionne en continu depuis le XIe siècle. Les cuves de fientes de pigeon, de chaux vive et de teinture au safran sont aussi médiévales qu'elles en ont l'air.",
      ar: "عمل الدباغة في شوارة باستمرار منذ القرن الحادي عشر. أحواض الحمام والجير والصبغ بالزعفران وسيطية بقدر مظهرها.",
    },
    body: {
      en: "Seen from the terraces of the shops that ring Chouara, Fes's ancient leather tannery is one of the most viscerally medieval sights in the living world. The dye vats — round, terracotta-plastered stone pits — are arranged in a honeycomb pattern across the valley floor. Workers, shin-deep in liquid, trample and stretch the hides that will become the city's famous leather: babouches (the pointed slippers that have been a Fassi status symbol since the 13th century), belts, bags, and the embossed leather books that line scholarly shelves from Marrakech to Madrid. Abdelkader Tlemcen, a tanner for 34 years, narrates the full process: soaking in the fermenting pigeon-dung and water mixture for three days to remove hair; stretching and drying on the medina rooftops; then immersing in the saffron-dye vat — 'The yellow comes from real saffron from Taliouine, nothing else gives this warmth' — before the babouche craftsmen take over for the hand-stitching.",
      fr: "Vue depuis les terrasses des boutiques qui entourent Chouara, l'ancienne tannerie de cuir de Fès est l'un des spectacles les plus viscéralement médiévaux du monde vivant.",
      ar: "يُعدّ مشهد مدبغة شوارة القديمة، كما يبدو من شرفات المحلات المحيطة به، من أكثر المشاهد وسطوية في العالم الحي.",
    },
    author: {
      name: "Ibrahim Zaki",
      role: "Craft Heritage Documentarian",
      city: "Fes",
      avatar: "/images/artisans/abdelkader.svg",
    },
    category: "leather-babouches",
    coverImage: "/images/crafts/leather.svg",
    publishedAt: "2024-06-10",
    readingTime: 11,
    tags: ["Fes", "leather", "tannery", "babouche", "Chouara", "craft"],
  },
];
