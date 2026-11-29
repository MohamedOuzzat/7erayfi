import type { CraftCity } from "@/types/craft";

export const CRAFT_CITIES: CraftCity[] = [
  {
    slug: "fes",
    name: { en: "Fes", fr: "Fès", ar: "فاس" },
    region: { en: "Fès-Meknès", fr: "Fès-Meknès", ar: "فاس مكناس" },
    tagline: {
      en: "Spiritual capital of Zellige, cobalt ceramics & leather tanneries",
      fr: "Capitale spirituelle du Zellige, de la céramique bleue et des tanneries",
      ar: "عاصمة الزليج الفاسي الأصيل والخزف الأزرق ودباغة الجلود",
    },
    description: {
      en: "Inside Fes el-Bali's labyrinthine souks, master maâlems chisel hand-glazed terracotta tesserae and throw iconic cobalt-blue pottery fired in olive-pit kilns.",
      fr: "Dans les ruelles de Fès el-Bali, les maâlems taillent à la main les tesselles de zellige et façonnent l'emblématique céramique bleu de Fès.",
      ar: "في أزقة فاس البالي العريقة، ينحت المعلمون قطع الزليج يدوياً ويزخرفون الخزف الفاسي الأزرق على طريقة الأجداد.",
    },
    famousFor: [
      { en: "Cut Zellige Mosaic", fr: "Mosaïque Zellige", ar: "الزليج الفاسي المنقوش" },
      { en: "Cobalt Blue Pottery", fr: "Céramique Bleu de Fès", ar: "الخزف الفاسي الأزرق" },
      { en: "Chouara Vegetable Leather", fr: "Cuir de Chouara", ar: "جلد دار الدباغة شوارة" },
    ],
    artisanCount: 148,
    accentColor: "#1F3FBF",
    mapPoint: { x: 245, y: 120 },
  },
  {
    slug: "marrakech",
    name: { en: "Marrakech", fr: "Marrakech", ar: "مراكش" },
    region: { en: "Marrakech-Safi", fr: "Marrakech-Safi", ar: "مراكش آسفي" },
    tagline: {
      en: "Ochre city of pierced brass lanterns, babouches & High Atlas rugs",
      fr: "Ville ocre des lanternes en laiton, babouches et tapis du Haut Atlas",
      ar: "المدينة الحمراء لفوانيس النحاس والبلغة المراكشية وزرابي الأطلس الكبير",
    },
    description: {
      en: "Place des Ferblantiers rings with hammers shaping intricate brass shadows, while nearby souks display hand-stitched yellow babouches and Atlas wool carpets.",
      fr: "La place des Ferblantiers résonne du martelage du laiton tandis que les souks dévoilent babouches cousues main et tapis de l'Atlas.",
      ar: "تنبض ساحة الصفارين بإيقاع طرق النحاس وصناعة الفوانيس المخرمة إلى جانب الجلد المراكشي وزرابي الأطلس.",
    },
    famousFor: [
      { en: "Pierced Brass Lanterns", fr: "Lanternes en Laiton", ar: "الفوانيس النحاسية المخرمة" },
      { en: "Hand-Stitched Babouches", fr: "Babouches Cousues Main", ar: "البلغة المغربية التقليدية" },
      { en: "Tadelakt & Atlas Carpets", fr: "Tadelakt & Tapis", ar: "التدلاكت وزرابي الأطلس" },
    ],
    artisanCount: 192,
    accentColor: "#C45A3B",
    mapPoint: { x: 165, y: 235 },
  },
  {
    slug: "safi",
    name: { en: "Safi", fr: "Safi", ar: "آسفي" },
    region: { en: "Marrakech-Safi", fr: "Marrakech-Safi", ar: "مراكش آسفي" },
    tagline: {
      en: "Atlantic pottery capital renowned for polychrome & metallic glazes",
      fr: "Capitale atlantique de la poterie polychrome et aux émaux métalliques",
      ar: "عاصمة الفخار المغربي على المحيط الأطلسي بألوانه المعدنية والزاهية",
    },
    description: {
      en: "Perched beside the Atlantic, Safi's Hill of Potters preserves centuries-old double-firing kilns producing emerald, turquoise, and iridescent ceramic masterpieces.",
      fr: "Sur la colline des potiers face à l'Atlantique, Safi perpétue des cuissons ancestrales aux émaux émeraude et turquoise.",
      ar: "تحتضن هضبة الخزافين بآسفي أقدم أفران الفخار لإنتاج تحف خزفية بألوان الفيروز والزمرد.",
    },
    famousFor: [
      { en: "Safi Glazed Tagines", fr: "Tajines Émaillés de Safi", ar: "طواجن وآنية آسفي المزججة" },
      { en: "Turquoise Ceramic Bowls", fr: "Bols Turquoise", ar: "أطباق الفخار الفيروزي" },
      { en: "Polychrome Amphorae", fr: "Amphores Polychromes", ar: "مزهريات متعددة الألوان" },
    ],
    artisanCount: 84,
    accentColor: "#1A6B52",
    mapPoint: { x: 118, y: 205 },
  },
  {
    slug: "essaouira",
    name: { en: "Essaouira", fr: "Essaouira", ar: "الصويرة" },
    region: { en: "Marrakech-Safi", fr: "Marrakech-Safi", ar: "مراكش آسفي" },
    tagline: {
      en: "Wind-swept coastal medina of aromatic Thuya wood marquetry & argan",
      fr: "Médina côtière de la marqueterie de bois de Thuya et de l'huile d'argan",
      ar: "مدينة الرياح المشهورة بنقش خشب العرعار الأصيل وزيت الأركان",
    },
    description: {
      en: "Beneath the Skala bastions, woodcarvers inlay golden-burl Thuya root with lemonwood and mother-of-pearl, alongside women-led argan cooperatives.",
      fr: "Sous les remparts de la Skala, les ébénistes marient la loupe de thuya au citronnier et à la nacre, près des coopératives d'argan.",
      ar: "تحت أسوار الصقالة، يبدع الحرفيون في تطعيم خشب العرعار بالصدف وخشب الليمون، إلى جانب تعاونيات الأركان.",
    },
    famousFor: [
      { en: "Thuya Wood Marquetry", fr: "Marqueterie de Thuya", ar: "خشب العرعار المطعم" },
      { en: "Cold-Pressed Argan", fr: "Argan Pressé à Froid", ar: "زيت الأركان البكر" },
      { en: "Amazigh Silverwork", fr: "Orfèvrerie Amazighe", ar: "الحلي الفضية الأمازيغية" },
    ],
    artisanCount: 76,
    accentColor: "#A6632B",
    mapPoint: { x: 105, y: 245 },
  },
  {
    slug: "chefchaouen",
    name: { en: "Chefchaouen", fr: "Chefchaouen", ar: "شفشاون" },
    region: { en: "Tanger-Tétouan-Al Hoceïma", fr: "Tanger-Tétouan-Al Hoceïma", ar: "طنجة تطوان الحسيمة" },
    tagline: {
      en: "Blue Pearl of the Rif: hand-loomed wool blankets & woven palm hats",
      fr: "Perle bleue du Rif : couvertures tissées main et chapeaux de palme",
      ar: "الجوهرة الزرقاء في الريف: المنديل الجبلي ومنسوجات الصوف والدوم",
    },
    description: {
      en: "Nestled in the Rif mountains, Chefchaouen's ateliers weave striped Riffian mendil cloths, natural indigo wool throws, and palm-leaf basketry.",
      fr: "Nichée dans le Rif, Chefchaouen tisse le mendil rayé, des jetés de laine teints à l'indigo et de la vannerie en palmier nain.",
      ar: "في قلب جبال الريف، تنسج ورشات شفشاون المنديل الجبلي المخطط وأغطية الصوف المصبوغة بالنيلة وسلال الدوم.",
    },
    famousFor: [
      { en: "Riffian Mendil Weaving", fr: "Tissage Mendil du Rif", ar: "المنديل الجبلي المنسوج" },
      { en: "Palm-Leaf Basketry", fr: "Vannerie de Palme", ar: "صناعة السلال والقبعات" },
      { en: "Natural Pigment Dyes", fr: "Teintures Naturelles", ar: "الأصباغ الطبيعية والنيلا" },
    ],
    artisanCount: 62,
    accentColor: "#2C62D6",
    mapPoint: { x: 222, y: 66 },
  },
  {
    slug: "tetouan",
    name: { en: "Tetouan", fr: "Tétouan", ar: "تطوان" },
    region: { en: "Tanger-Tétouan-Al Hoceïma", fr: "Tanger-Tétouan-Al Hoceïma", ar: "طنجة تطوان الحسيمة" },
    tagline: {
      en: "Andalusian-Moroccan heritage of silk embroidery, caftans & taârija",
      fr: "Héritage arabo-andalou : broderie sur soie, caftans et artisanat d'art",
      ar: "حاضرة التراث الأندلسي المغربي في الطرز التطواني والقفطان",
    },
    description: {
      en: "Home to the historic School of Traditional Arts, Tetouan is celebrated for polychrome silk embroidery, sculpted plaster, and bridal caftan tailoring.",
      fr: "Berceau de l'École des Arts Traditionnels, Tétouan brille par sa broderie de soie polychrome et ses caftans de cérémonie.",
      ar: "تتميز تطوان بمدرسة الفنون التقليدية والطرز التطواني بالحرير المتعدد الألوان وخياطة القفطان المغربي.",
    },
    famousFor: [
      { en: "Tetouani Silk Embroidery", fr: "Broderie Tétouanaise", ar: "الطرز التطواني بالحرير" },
      { en: "Haute Couture Caftans", fr: "Caftans Haute Couture", ar: "القفطان المغربي الأصيل" },
      { en: "Painted Cedar Ceilings", fr: "Bois Peint Zouak", ar: "الزواق على الخشب" },
    ],
    artisanCount: 58,
    accentColor: "#8E3249",
    mapPoint: { x: 215, y: 42 },
  },
  {
    slug: "meknes",
    name: { en: "Meknes", fr: "Meknès", ar: "مكناس" },
    region: { en: "Fès-Meknès", fr: "Fès-Meknès", ar: "فاس مكناس" },
    tagline: {
      en: "Imperial city of silver-inlaid damascening & monumental cedar carving",
      fr: "Cité impériale du damasquinage sur fer et de la sculpture sur cèdre",
      ar: "المدينة الإسماعيلية الشهيرة بالتطعيم بالفضة والنقش على خشب الأرز",
    },
    description: {
      en: "Meknes is the last sanctuary of Moroccan damascening—hammering pure silver threads into engraved steel to create timeless trays, jewelry, and boxes.",
      fr: "Meknès perpétue l'art rare du damasquinage : l'incrustation de fils d'argent pur dans l'acier ciselé.",
      ar: "تحتفظ مكناس بفن الدمشقي النادر عبر تطعيم الحديد المنقوش بخيوط الفضة الخالصة.",
    },
    famousFor: [
      { en: "Silver Damascene Steel", fr: "Damasquinage à l'Argent", ar: "التطعيم بالفضة (الدمشقي)" },
      { en: "Middle Atlas Wool Rugs", fr: "Tapis du Moyen Atlas", ar: "زرابي الأطلس المتوسط" },
      { en: "Carved Cedar Doors", fr: "Cèdre Sculpté", ar: "نقش خشب الأرز" },
    ],
    artisanCount: 54,
    accentColor: "#6B4E31",
    mapPoint: { x: 222, y: 122 },
  },
  {
    slug: "rabat",
    name: { en: "Rabat", fr: "Rabat", ar: "الرباط" },
    region: { en: "Rabat-Salé-Kénitra", fr: "Rabat-Salé-Kénitra", ar: "الرباط سلا القنيطرة" },
    tagline: {
      en: "Royal knotted Rbati carpets & Salé reed basketry along the Bou Regreg",
      fr: "Tapis royaux de Rabat et vannerie de Salé au bord du Bouregreg",
      ar: "عاصمة الزربية الرباطية الملكية وصناعة القصب في سلا",
    },
    description: {
      en: "Along the Bou Regreg river, Rabat's master weavers knot floral-medallion city carpets on deep crimson grounds, paired with Salé's riverside basketry.",
      fr: "Sur les rives du Bouregreg, les maîtresses tisserandes nouent le célèbre tapis citadin de Rabat à médaillon central.",
      ar: "على ضفاف أبي رقراق، تُنسج الزربية الرباطية ذات القبة الوسطى والألوان الدافئة إلى جانب سلال القصب السلاوية.",
    },
    famousFor: [
      { en: "Royal Rbati Carpets", fr: "Tapis Royal de Rabat", ar: "الزربية الرباطية الأصيلة" },
      { en: "Salé Pottery & Reed", fr: "Vannerie de Salé", ar: "فخار وقصب سلا" },
      { en: "Gold-Thread Fez Embroidery", fr: "Broderie Fil d'Or", ar: "الطرز الرباطي الأصيل" },
    ],
    artisanCount: 71,
    accentColor: "#B23A48",
    mapPoint: { x: 162, y: 105 },
  },
];

export function getCityBySlug(slug: string): CraftCity | undefined {
  return CRAFT_CITIES.find((c) => c.slug === slug);
}
