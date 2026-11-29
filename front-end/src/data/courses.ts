import type { LocalizedString, CategorySlug, CitySlug } from "@/types/craft";

export interface Course {
  id: number;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  craft: CategorySlug;
  city: CitySlug;
  instructor: {
    name: string;
    title: string;
    yearsExperience: number;
    avatar: string;
  };
  level: "beginner" | "intermediate" | "advanced";
  duration: string; // e.g. "3 days"
  sessions: number;
  price: number; // MAD
  maxStudents: number;
  spotsLeft: number;
  language: ("ar" | "fr" | "en")[];
  coverImage: string;
  curriculum: LocalizedString[];
  includes: LocalizedString[];
  startDates: string[];
  rating: number;
  reviewCount: number;
  isOnline: boolean;
  certificate: boolean;
}

export const MOCK_COURSES: Course[] = [
  {
    id: 1,
    slug: "zellige-initiation-fes",
    title: {
      en: "Zellige Initiation: The Art of Hand-Chiseling Geometric Tiles",
      fr: "Initiation au Zellige : L'Art du Carrelage Géométrique à la Main",
      ar: "مبادئ الزليج: فن نحت البلاط الهندسي يدويًا",
    },
    description: {
      en: "Learn the 1,200-year-old Fassi art of zellige tile-making from a certified maâlem in his ancestral Fes workshop. You will mix clay, fire tiles, apply mineral glazes, and chisel your first geometric panel to take home.",
      fr: "Apprenez l'art millénaire du zellige fassi auprès d'un maâlem certifié dans son atelier ancestral de Fès. Vous mélangerez l'argile, cuirez des carreaux, appliquerez des émaux minéraux et taillerez votre premier panneau géométrique.",
      ar: "تعلم فن الزليج الفاسي العريق على يد معلم معتمد في ورشته الأجدادية بفاس. ستخلط الطين وتحرق البلاط وتطبق الطلاء المعدني وتنحت أول لوح هندسي لك.",
    },
    craft: "zellige-mosaic",
    city: "fes",
    instructor: {
      name: "Maâlem Driss Benjelloun",
      title: "5th-Generation Zellige Master, Fes Medina",
      yearsExperience: 38,
      avatar: "/images/artisans/driss.svg",
    },
    level: "beginner",
    duration: "3 days",
    sessions: 6,
    price: 1800,
    maxStudents: 6,
    spotsLeft: 3,
    language: ["fr", "ar", "en"],
    coverImage: "/images/crafts/zellige.svg",
    curriculum: [
      { en: "Day 1: History, clay mixing, and first firing", fr: "Jour 1 : Histoire, mélange d'argile et première cuisson", ar: "اليوم ١: التاريخ وخلط الطين والحرق الأول" },
      { en: "Day 2: Mineral glaze application and second firing", fr: "Jour 2 : Application de l'émail minéral et deuxième cuisson", ar: "اليوم ٢: تطبيق الطلاء المعدني والحرق الثاني" },
      { en: "Day 3: Hand-chiseling your panel and composition", fr: "Jour 3 : Découpe à la main et composition de votre panneau", ar: "اليوم ٣: نحت اللوح يدويًا والتركيب" },
    ],
    includes: [
      { en: "All clay, tools, glaze materials, and kiln firings", fr: "Toute l'argile, les outils, les émaux et les cuissons", ar: "كل الطين والأدوات والطلاء وعمليات الحرق" },
      { en: "Traditional mint tea and breakfast each morning", fr: "Thé à la menthe traditionnel et petit déjeuner chaque matin", ar: "شاي النعناع التقليدي والإفطار كل صباح" },
      { en: "Certificate of completion signed by the maâlem", fr: "Certificat de réussite signé par le maâlem", ar: "شهادة إتمام موقعة من المعلم" },
      { en: "Your finished zellige panel to take home", fr: "Votre panneau zellige fini à emporter chez vous", ar: "لوح الزليج المنجز لتأخذه معك" },
    ],
    startDates: ["2025-02-10", "2025-03-17", "2025-04-14", "2025-05-19"],
    rating: 4.9,
    reviewCount: 47,
    isOnline: false,
    certificate: true,
  },
  {
    id: 2,
    slug: "berber-rug-weaving-atlas",
    title: {
      en: "Berber Rug Weaving: Reading and Creating Amazigh Symbols on the Loom",
      fr: "Tissage de Tapis Berbère : Lire et Créer des Symboles Amazighs au Métier à Tisser",
      ar: "نسج السجاد الأمازيغي: قراءة وخلق الرموز الأمازيغية على النول",
    },
    description: {
      en: "Journey to a mountain workshop above Khénifra where master weaver Fatima Ouhammou teaches you the symbolic language of Beni Ourain and Beni M'Guild rugs. You will warp a traditional loom, weave a 30×30cm sample, and decode the hidden meanings of each motif.",
      fr: "Partez dans un atelier de montagne au-dessus de Khénifra où la maître tisserande Fatima Ouhammou vous enseigne le langage symbolique des tapis Beni Ourain et Beni M'Guild.",
      ar: "انطلق إلى ورشة جبلية فوق خنيفرة حيث تعلمك المعلمة فاطمة أوحمو اللغة الرمزية لسجاد بني وراين وبني مكيلد.",
    },
    craft: "berber-rugs",
    city: "marrakech",
    instructor: {
      name: "Fatima Ouhammou",
      title: "Master Weaver, Atlas Mountain Cooperative",
      yearsExperience: 29,
      avatar: "/images/artisans/fatima.svg",
    },
    level: "beginner",
    duration: "5 days",
    sessions: 10,
    price: 2400,
    maxStudents: 4,
    spotsLeft: 2,
    language: ["fr", "ar"],
    coverImage: "/images/crafts/rug.svg",
    curriculum: [
      { en: "Day 1: Introduction to Amazigh symbolism and loom setup", fr: "Jour 1 : Introduction au symbolisme amazigh et montage du métier", ar: "اليوم ١: مقدمة في الرمزية الأمازيغية وإعداد النول" },
      { en: "Day 2–3: Warp, weft, and foundation knots", fr: "Jours 2–3 : Chaîne, trame et nœuds de base", ar: "اليوم ٢-٣: السدى واللحمة والعقد الأساسية" },
      { en: "Day 4: Weaving symbolic motifs", fr: "Jour 4 : Tissage des motifs symboliques", ar: "اليوم ٤: نسج النقوش الرمزية" },
      { en: "Day 5: Finishing, fringing, and reading your design", fr: "Jour 5 : Finition, franges et lecture de votre design", ar: "اليوم ٥: التشطيب والهدب وقراءة تصميمك" },
    ],
    includes: [
      { en: "High-Atlas merino wool in natural ivory and black", fr: "Laine mérinos du Haut Atlas en ivoire naturel et noir", ar: "صوف مرينو أطلسي بالعاجي الطبيعي والأسود" },
      { en: "Loom access and all weaving tools", fr: "Accès au métier à tisser et tous les outils", ar: "الوصول إلى النول وجميع أدوات النسج" },
      { en: "2 nights at the mountain gîte (optional add-on)", fr: "2 nuits au gîte de montagne (option)", ar: "ليلتان في النزل الجبلي (إضافة اختيارية)" },
      { en: "Completed 30×30 cm woven sample", fr: "Échantillon tissé 30×30 cm terminé", ar: "عينة منسوجة ٣٠×٣٠ سم مكتملة" },
    ],
    startDates: ["2025-03-03", "2025-04-07", "2025-05-12"],
    rating: 4.8,
    reviewCount: 31,
    isOnline: false,
    certificate: true,
  },
  {
    id: 3,
    slug: "safi-ceramics-wheel-throwing",
    title: {
      en: "Safi Ceramics: Wheel-Throwing and Polychrome Glaze Workshop",
      fr: "Céramiques de Safi : Atelier de Tournage et Émaillage Polychrome",
      ar: "خزف آسفي: ورشة تشكيل العجلة والطلاء المتعدد الألوان",
    },
    description: {
      en: "On the legendary Colline des Potiers above the Atlantic, master ceramicist Hassan Tamim teaches wheel-throwing, hand-painting the classic Safi polychrome palette, and kiln firing. Perfect for artists, designers, and travellers seeking a hands-on immersion.",
      fr: "Sur la légendaire Colline des Potiers au-dessus de l'Atlantique, le maître céramiste Hassan Tamim enseigne le tournage, la peinture à la main de la palette polychrome classique de Safi et la cuisson au four.",
      ar: "على تل الفخارين الأسطوري المطل على المحيط الأطلسي، يعلمك المعلم حسن تميم تشكيل العجلة والطلاء اليدوي والحرق بالفرن.",
    },
    craft: "pottery-ceramics",
    city: "safi",
    instructor: {
      name: "Hassan Tamim",
      title: "6th-Generation Safi Potter",
      yearsExperience: 42,
      avatar: "/images/artisans/hassan.svg",
    },
    level: "intermediate",
    duration: "2 days",
    sessions: 4,
    price: 1200,
    maxStudents: 8,
    spotsLeft: 5,
    language: ["fr", "ar", "en"],
    coverImage: "/images/crafts/pottery.svg",
    curriculum: [
      { en: "Day 1: Wheel-throwing basics — centering, pulling, shaping", fr: "Jour 1 : Bases du tournage — centrage, tirage, mise en forme", ar: "اليوم ١: أساسيات العجلة — التمركز والسحب والتشكيل" },
      { en: "Day 2: Drying, glaze mixing, hand-painting, and firing", fr: "Jour 2 : Séchage, mélange d'émail, peinture à la main et cuisson", ar: "اليوم ٢: التجفيف وخلط الطلاء والرسم اليدوي والحرق" },
    ],
    includes: [
      { en: "All clay, mineral glazes, and kiln firings", fr: "Toute l'argile, les émaux minéraux et les cuissons", ar: "كل الطين والطلاء المعدني وعمليات الحرق" },
      { en: "2 finished and fired pieces to take home", fr: "2 pièces finies et cuites à emporter", ar: "قطعتان منتهيتان ومحروقتان لتأخذهما" },
      { en: "Ocean-view workspace on the historic potters' hill", fr: "Espace de travail avec vue sur l'océan sur la colline historique", ar: "مساحة عمل مطلة على المحيط في التل التاريخي" },
    ],
    startDates: ["2025-01-27", "2025-02-24", "2025-03-31", "2025-04-28"],
    rating: 4.9,
    reviewCount: 62,
    isOnline: false,
    certificate: false,
  },
  {
    id: 4,
    slug: "leather-babouche-marrakech",
    title: {
      en: "The Art of the Babouche: Hand-Stitching Moroccan Leather Slippers",
      fr: "L'Art de la Babouche : Couture Main de Chaussons en Cuir Marocain",
      ar: "فن البلغة: خياطة الشبابيك الجلدية المغربية يدويًا",
    },
    description: {
      en: "In the leather quarter of Marrakech's medina, Abdelkader Tlemcen guides you through the full process of crafting a pair of traditional babouche slippers — from selecting tanned hides to hand-stitching the pointed toe. You leave with your pair.",
      fr: "Dans le quartier du cuir de la médina de Marrakech, Abdelkader Tlemcen vous guide à travers le processus complet de fabrication d'une paire de babouches traditionnelles.",
      ar: "في حي الجلد بمدينة مراكش، يرشدك عبد القادر تلمساني خلال العملية الكاملة لصنع زوج من البلغة التقليدية.",
    },
    craft: "leather-babouches",
    city: "marrakech",
    instructor: {
      name: "Abdelkader Tlemcen",
      title: "Master Leather Craftsman, Marrakech",
      yearsExperience: 31,
      avatar: "/images/artisans/abdelkader.svg",
    },
    level: "beginner",
    duration: "1 day",
    sessions: 2,
    price: 850,
    maxStudents: 6,
    spotsLeft: 4,
    language: ["ar", "fr", "en"],
    coverImage: "/images/crafts/leather.svg",
    curriculum: [
      { en: "Morning: Leather selection, cutting, and sole shaping", fr: "Matin : Sélection du cuir, découpe et mise en forme de la semelle", ar: "الصباح: اختيار الجلد والقطع وتشكيل النعل" },
      { en: "Afternoon: Hand-stitching, toe-shaping, and finishing", fr: "Après-midi : Couture à la main, mise en forme de la pointe et finition", ar: "بعد الظهر: الخياطة اليدوية وتشكيل المقدمة والتشطيب" },
    ],
    includes: [
      { en: "Premium tanned cowhide and sheepskin lining", fr: "Vachette tannée premium et doublure en peau de mouton", ar: "جلد بقري مدبوغ فاخر مع بطانة جلد الخروف" },
      { en: "All hand-stitching tools and thread", fr: "Tous les outils de couture à la main et le fil", ar: "جميع أدوات الخياطة اليدوية والخيط" },
      { en: "Your finished pair of babouche slippers", fr: "Votre paire de babouches finie", ar: "زوج البلغة المنتهي الخاص بك" },
      { en: "Traditional medina lunch break", fr: "Pause déjeuner traditionnelle en médina", ar: "استراحة غداء تقليدية في المدينة القديمة" },
    ],
    startDates: ["2025-01-15", "2025-01-22", "2025-02-05", "2025-02-19", "2025-03-05"],
    rating: 4.7,
    reviewCount: 89,
    isOnline: false,
    certificate: false,
  },
  {
    id: 5,
    slug: "arabic-calligraphy-online",
    title: {
      en: "Arabic Calligraphy for Creatives: Naskh & Thuluth Foundations (Online)",
      fr: "Calligraphie Arabe pour Créatifs : Fondations Naskh & Thuluth (En Ligne)",
      ar: "الخط العربي للمبدعين: أساسيات النسخ والثلث (عبر الإنترنت)",
    },
    description: {
      en: "An 8-week online course in the two most beloved Arabic calligraphic scripts: the elegant Naskh (used in books and manuscripts) and the monumental Thuluth (carved into Moroccan marble and tilework). Taught by calligrapher Rachid Benmoussa from his Rabat studio.",
      fr: "Un cours en ligne de 8 semaines sur les deux scripts calligraphiques arabes les plus appréciés : le Naskh élégant et le monumental Thuluth.",
      ar: "دورة أونلاين مدتها ٨ أسابيع في أجمل خطين عربيين: النسخ الأنيق والثلث الجلالي.",
    },
    craft: "silver-jewelry",
    city: "rabat",
    instructor: {
      name: "Rachid Benmoussa",
      title: "Royal Calligrapher, Académie des Arts de Rabat",
      yearsExperience: 22,
      avatar: "/images/artisans/rachid.svg",
    },
    level: "beginner",
    duration: "8 weeks",
    sessions: 16,
    price: 1500,
    maxStudents: 20,
    spotsLeft: 11,
    language: ["ar", "fr", "en"],
    coverImage: "/images/crafts/jewelry.svg",
    curriculum: [
      { en: "Weeks 1–2: Qalam (reed pen) handling and basic strokes", fr: "Semaines 1–2 : Maniement du qalam et traits de base", ar: "الأسبوعان ١-٢: التعامل مع القلم والحروف الأساسية" },
      { en: "Weeks 3–4: Naskh alphabet and word forms", fr: "Semaines 3–4 : Alphabet Naskh et formes de mots", ar: "الأسبوعان ٣-٤: أحرف النسخ وأشكال الكلمات" },
      { en: "Weeks 5–6: Thuluth proportions and compound letters", fr: "Semaines 5–6 : Proportions du Thuluth et lettres composées", ar: "الأسبوعان ٥-٦: نسب الثلث والحروف المركبة" },
      { en: "Weeks 7–8: Composition, layout, and your final piece", fr: "Semaines 7–8 : Composition, mise en page et pièce finale", ar: "الأسبوعان ٧-٨: التركيب والتخطيط وعملك الأخير" },
    ],
    includes: [
      { en: "16 live Zoom sessions (1.5h each) with recording access", fr: "16 sessions Zoom en direct (1h30 chacune) avec accès aux enregistrements", ar: "١٦ جلسة زووم مباشرة (٩٠ دقيقة لكل منها) مع الوصول للتسجيلات" },
      { en: "Starter qalam and ink kit shipped to your address", fr: "Kit de démarrage qalam et encre livré à votre adresse", ar: "طقم قلم وحبر للمبتدئين يُرسل إلى عنوانك" },
      { en: "Private feedback on weekly practice submissions", fr: "Retours privés sur les soumissions de pratique hebdomadaires", ar: "ملاحظات خاصة على تقديمات التدريب الأسبوعية" },
      { en: "Certificate from the Académie des Arts de Rabat", fr: "Certificat de l'Académie des Arts de Rabat", ar: "شهادة من أكاديمية الفنون بالرباط" },
    ],
    startDates: ["2025-02-03", "2025-04-07", "2025-06-02"],
    rating: 4.9,
    reviewCount: 128,
    isOnline: true,
    certificate: true,
  },
  {
    id: 6,
    slug: "copper-lantern-essaouira",
    title: {
      en: "Copper & Brass Lantern Making: Piercing Light in Essaouira",
      fr: "Fabrication de Lanternes en Cuivre et Laiton : Percer la Lumière à Essaouira",
      ar: "صنع فوانيس النحاس والصفر: إضاءة ثقوب الضوء في الصويرة",
    },
    description: {
      en: "Khadija Ziani's wind-tested workshop in Essaouira is famous for its pierced copper lanterns that cast geometric shadow-plays across whitewashed walls. This 2-day intensive teaches you to cut, hammer, pierce, and solder your own lantern using traditional Atlantic-coast techniques.",
      fr: "L'atelier éprouvé par le vent de Khadija Ziani à Essaouira est célèbre pour ses lanternes en cuivre perforées qui projettent des jeux d'ombres géométriques sur les murs blanchis à la chaux.",
      ar: "ورشة خديجة زياني المجربة بالرياح في الصويرة مشهورة بفوانيسها النحاسية المثقبة التي تُلقي ألعاب الظل الهندسية على الجدران البيضاء.",
    },
    craft: "copper-lanterns",
    city: "essaouira",
    instructor: {
      name: "Khadija Ziani",
      title: "Metalwork Artist, Essaouira",
      yearsExperience: 18,
      avatar: "/images/artisans/khadija.svg",
    },
    level: "intermediate",
    duration: "2 days",
    sessions: 4,
    price: 1600,
    maxStudents: 5,
    spotsLeft: 1,
    language: ["fr", "ar"],
    coverImage: "/images/crafts/lantern.svg",
    curriculum: [
      { en: "Day 1: Pattern design, sheet cutting, and forming the cylinder", fr: "Jour 1 : Conception du motif, découpe de la feuille et formage du cylindre", ar: "اليوم ١: تصميم النمط وقطع الصفيحة وتشكيل الأسطوانة" },
      { en: "Day 2: Piercing the geometric pattern, soldering, and finishing", fr: "Jour 2 : Perçage du motif géométrique, soudure et finition", ar: "اليوم ٢: ثقب النمط الهندسي واللحام والتشطيب" },
    ],
    includes: [
      { en: "All copper sheet, piercing tools, and solder", fr: "Toute la feuille de cuivre, les outils de perçage et la soudure", ar: "كل صفيحة النحاس وأدوات الثقب واللحام" },
      { en: "Pattern templates inspired by Almohad geometric art", fr: "Modèles de motifs inspirés de l'art géométrique almohade", ar: "قوالب نقوش مستوحاة من الفن الهندسي الموحدي" },
      { en: "Your finished lantern with LED candle insert", fr: "Votre lanterne finie avec insert bougie LED", ar: "فانوسك المنتهي مع إضاءة شمعة LED" },
    ],
    startDates: ["2025-02-14", "2025-03-21", "2025-04-25"],
    rating: 4.8,
    reviewCount: 44,
    isOnline: false,
    certificate: false,
  },
];
