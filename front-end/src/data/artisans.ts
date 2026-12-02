import type { Artisan } from "@/types/craft";

export const ARTISANS: Artisan[] = [
  {
    id: 1,
    slug: "maalem-driss-benjelloun",
    name: {
      en: "Maâlem Driss Benjelloun",
      fr: "Maâlem Driss Benjelloun",
      ar: "المعلم إدريس بنجلون",
    },
    title: {
      en: "Master Zellige & Cobalt Ceramicist",
      fr: "Maître Zelligeur & Céramiste de Fès",
      ar: "معلم الزليج الفاسي والخزف الأزرق",
    },
    citySlug: "fes",
    categorySlug: "zellige-mosaic",
    yearsExperience: 34,
    rating: 4.96,
    reviewCount: 128,
    verified: true,
    avatar: "/images/artisans/driss.svg",
    coverImage: "/images/crafts/zellige.svg",
    workshopImages: ["/images/crafts/zellige.svg", "/images/crafts/pottery.svg"],
    quote: {
      en: "Every eight-pointed star begins with silence, clay, and forty years of steady hands.",
      fr: "Chaque étoile à huit branches naît du silence, de l'argile et de la patience des mains.",
      ar: "كل نجمة ثمانية تبدأ بالسكينة والطين وأربعين عاماً من الصبر والإتقان.",
    },
    story: {
      en: "Third-generation zellige master in Fes el-Bali's Seffarine quarter. Learned the menqach chisel at fourteen beside his father, restoring courtyard fountains across Fes and Meknes before founding a family cooperative mentoring young apprentices.",
      fr: "Maître zelligeur de troisième génération au quartier Seffarine de Fès el-Bali. Formé dès 14 ans au menqach, il restaure des fontaines historiques tout en formant de jeunes apprentis.",
      ar: "معلم زليج من الجيل الثالث بحي الصفارين في فاس البالي. تعلم النحت بالمنقاش في سن الرابعة عشرة وساهم في ترميم سقايات فاس ومكناس، ويدير اليوم ورشة عائلية لتلقين الصنعة.",
    },
    specialties: [
      { en: "16-Point Khatam Stars", fr: "Étoiles Khatam 16 branches", ar: "النجوم الفاسية السداسية عشرة" },
      { en: "Olive-Pit Kiln Glazes", fr: "Émaux cuits aux noyaux d'olive", ar: "التزجيج في أفران الفيتور" },
      { en: "Architectural Fountains", fr: "Fontaines Architecturales", ar: "السقايات المغربية التقليدية" },
    ],
  },
  {
    id: 2,
    slug: "lalla-fatima-ait-ouahmane",
    name: {
      en: "Lalla Fatima Aït Ouahmane",
      fr: "Lalla Fatima Aït Ouahmane",
      ar: "للا فاطمة أيت واحمان",
    },
    title: {
      en: "Master Amazigh Rug Weaver",
      fr: "Maîtresse Tisserande Amazighe",
      ar: "معلمة نسج الزرابي الأمازيغية",
    },
    citySlug: "marrakech",
    categorySlug: "berber-rugs",
    yearsExperience: 28,
    rating: 4.98,
    reviewCount: 94,
    verified: true,
    avatar: "/images/artisans/fatima.svg",
    coverImage: "/images/crafts/rug.svg",
    workshopImages: ["/images/crafts/rug.svg", "/images/crafts/caftan.svg"],
    quote: {
      en: "A loom is a diary written in mountain wool, pomegranate dye, and memory.",
      fr: "Le métier à tisser est un journal écrit en laine de montagne, grenadier et mémoire.",
      ar: "المنسج كتاب تُسطّر فيه حكايات الجبل بصوف الغنم وألوان الطبيعة.",
    },
    story: {
      en: "Leading a collective of 18 women weavers bridging the High Atlas valleys and Marrakech, Lalla Fatima shears, cards, and spins raw Siroua wool by hand, dyeing skeins with wild saffron, madder root, and henna.",
      fr: "À la tête d'un collectif de 18 tisserandes entre le Haut Atlas et Marrakech, elle file la laine du Siroua à la main et la teint au safran, à la garance et au henné.",
      ar: "تترأس للا فاطمة تعاونية تضم ثماني عشرة نساجة بين الأطلس الكبير ومراكش، حيث يُغزل صوف سيروا يدوياً ويُصبغ بالزعفران والفوة والحناء.",
    },
    specialties: [
      { en: "Beni Ourain Knots", fr: "Nœuds Beni Ouarain", ar: "عقد زرابي بني وراين" },
      { en: "Botanical Wool Dyeing", fr: "Teinture Végétale", ar: "الصباغة النباتية الطبيعية" },
      { en: "Azilal Storytelling Motifs", fr: "Motifs Narratifs d'Azilal", ar: "زخارف زرابي أزيلال" },
    ],
  },
  {
    id: 3,
    slug: "maalem-abdelkader-serghini",
    name: {
      en: "Maâlem Abdelkader Serghini",
      fr: "Maâlem Abdelkader Serghini",
      ar: "المعلم عبد القادر السرغيني",
    },
    title: {
      en: "Master Ceramicist of Safi",
      fr: "Maître Potier de Safi",
      ar: "معلم الفخار بآسفي",
    },
    citySlug: "safi",
    categorySlug: "pottery-ceramics",
    yearsExperience: 26,
    rating: 4.93,
    reviewCount: 77,
    verified: true,
    avatar: "/images/artisans/abdelkader.svg",
    coverImage: "/images/crafts/pottery.svg",
    workshopImages: ["/images/crafts/pottery.svg", "/images/crafts/zellige.svg"],
    quote: {
      en: "Safi clay carries the salt of the Atlantic and the warmth of summer sun.",
      fr: "L'argile de Safi porte le sel de l'Atlantique et la chaleur du soleil d'été.",
      ar: "طين آسفي يحمل نسيم المحيط الأطلسي ودفء الشمس المغربية.",
    },
    story: {
      en: "Working atop Safi's historic Colline des Potiers, Abdelkader crafts hand-thrown tagines, turquoise dinnerware, and polychrome amphorae using lead-free mineral glazes perfected over three decades.",
      fr: "Sur la Colline des Potiers de Safi, Abdelkader façonne tajines tournés, vaisselle turquoise et amphores aux émaux minéraux sans plomb.",
      ar: "في هضبة الخزافين بآسفي، يبدع المعلم عبد القادر الطواجن والأواني الفيروزية بألوان معدنية خالية من الرصاص ومستوحاة من البحر.",
    },
    specialties: [
      { en: "Turquoise Copper Glaze", fr: "Émail Turquoise au Cuivre", ar: "التزجيج الفيروزي النحاسي" },
      { en: "Hand-Painted Fez Motifs", fr: "Motifs Peints à la Main", ar: "الزخرفة اليدوية بالريشة" },
      { en: "Lead-Free Culinary Clay", fr: "Terre Culinaire Sans Plomb", ar: "فخار الطهي الآمن صحياً" },
    ],
  },
  {
    id: 4,
    slug: "maalem-rachid-ouazzani",
    name: {
      en: "Maâlem Rachid Ouazzani",
      fr: "Maâlem Rachid Ouazzani",
      ar: "المعلم رشيد الوزاني",
    },
    title: {
      en: "Brass Dinandier & Lantern Architect",
      fr: "Maître Dinandier & Sculpteur de Lumière",
      ar: "معلم النقش على النحاس والفوانيس",
    },
    citySlug: "marrakech",
    categorySlug: "copper-lanterns",
    yearsExperience: 22,
    rating: 4.95,
    reviewCount: 112,
    verified: true,
    avatar: "/images/artisans/rachid.svg",
    coverImage: "/images/crafts/lantern.svg",
    workshopImages: ["/images/crafts/lantern.svg", "/images/crafts/jewelry.svg"],
    quote: {
      en: "We do not merely pierce brass; we carve the shadows that warm a Moroccan night.",
      fr: "Nous ne perçons pas le laiton : nous sculptons les ombres d'une nuit marocaine.",
      ar: "نحن لا نثقب النحاس فحسب، بل ننحت الظلال التي تضيء ليالي المغرب.",
    },
    story: {
      en: "From his sunlit courtyard off Place des Ferblantiers, Rachid designs architectural brass pendants, hand-hammered tea trays, and pierced lanterns prized by riads from Marrakech to Kyoto.",
      fr: "Depuis son atelier près de la Place des Ferblantiers, Rachid crée suspensions en laiton ciselé et plateaux martelés prisés des riads.",
      ar: "في ورشته قرب ساحة الصفارين بمراكش، يصمم المعلم رشيد الفوانيس المخرمة والصواني النحاسية التي تزين أعرق الرياضات.",
    },
    specialties: [
      { en: "Pierced Filigree Brass", fr: "Laiton Ajouré au Burin", ar: "النحاس المخرم بالإزميل" },
      { en: "Hammered Tea Trays", fr: "Plateaux à Thé Martelés", ar: "صواني الشاي المنقوشة" },
      { en: "Custom Riad Chandeliers", fr: "Lustres de Riad Sur Mesure", ar: "ثريات الرياضات الفاخرة" },
    ],
  },
  {
    id: 5,
    slug: "maalem-hassan-el-amrani",
    name: {
      en: "Maâlem Hassan El-Amrani",
      fr: "Maâlem Hassan El-Amrani",
      ar: "المعلم حسن العمراني",
    },
    title: {
      en: "Master Thuya Marquetry Artisan",
      fr: "Maître Ébéniste en Bois de Thuya",
      ar: "معلم النقش على خشب العرعار",
    },
    citySlug: "essaouira",
    categorySlug: "thuya-wood",
    yearsExperience: 31,
    rating: 4.94,
    reviewCount: 68,
    verified: true,
    avatar: "/images/artisans/hassan.svg",
    coverImage: "/images/crafts/thuya.svg",
    workshopImages: ["/images/crafts/thuya.svg", "/images/crafts/basketry.svg"],
    quote: {
      en: "Thuya wood breathes for decades; every swirl hides a thousand coastal winds.",
      fr: "Le bois de thuya respire pendant des décennies ; chaque veinure garde l'écho des vents marins.",
      ar: "خشب العرعار يظل عطراً لعقود، وفي كل تموج فيه أثر رياح الصويرة.",
    },
    story: {
      en: "Under the cedar beams of Essaouira's Skala workshops, Hassan selects wind-fallen Thuya burl and inlays hairline threads of lemonwood, ebony, and Atlantic mother-of-pearl into jewelry coffrets and chessboards.",
      fr: "Sous les remparts de la Skala à Essaouira, Hassan marie loupe de thuya, citronnier, ébène et nacre pour créer coffrets et échiquiers d'art.",
      ar: "تحت أسوار الصقالة بالصويرة، يبدع المعلم حسن صناديق المجوهرات ولوحات الشطرنج بتطعيم خشب العرعار بالصدف وخشب الليمون.",
    },
    specialties: [
      { en: "Mother-of-Pearl Inlay", fr: "Incrustation de Nacre", ar: "التطعيم بالصدف الطبيعي" },
      { en: "Burl Jewelry Coffrets", fr: "Coffrets en Loupe de Thuya", ar: "صناديق العرعار المزخرفة" },
      { en: "Organic Lemon-Oil Polish", fr: "Finition Huile de Citronnier", ar: "الصقل بزيت الليمون واللكر" },
    ],
  },
  {
    id: 6,
    slug: "lalla-khadija-tazi",
    name: {
      en: "Lalla Khadija Tazi",
      fr: "Lalla Khadija Tazi",
      ar: "للا خديجة التازي",
    },
    title: {
      en: "Master Silk Embroiderer & Caftan Maker",
      fr: "Maîtresse Brodeuse & Couturière de Caftans",
      ar: "معلمة الطرز التطواني وخياطة القفطان",
    },
    citySlug: "tetouan",
    categorySlug: "caftans-embroidery",
    yearsExperience: 29,
    rating: 4.99,
    reviewCount: 83,
    verified: true,
    avatar: "/images/artisans/khadija.svg",
    coverImage: "/images/crafts/caftan.svg",
    workshopImages: ["/images/crafts/caftan.svg", "/images/crafts/leather.svg"],
    quote: {
      en: "Patience is stitched invisibly between every sabra silk thread and hand-knotted aakad.",
      fr: "La patience se coud invisiblement entre chaque fil de soie sabra et chaque bouton aakad.",
      ar: "الصبر يُخاط بين كل خيط من حرير الصابرة وكل عقدة تقليدية متقنة.",
    },
    story: {
      en: "Trained at Tetouan's historic School of Traditional Arts, Khadija preserves Andalusian-Moroccan silk needlework, crafting heirloom caftans, cushions, and table linens finished with braided sfifa.",
      fr: "Formée à l'École des Arts Traditionnels de Tétouan, Khadija perpétue la broderie arabo-andalouse sur soie et les finitions sfifa et aakad.",
      ar: "خريجة مدرسة الفنون التقليدية بتطوان، تحافظ للا خديجة على فن الطرز التطواني والفاسي وتصمم قفاطين ومفروشات فاخرة بالسفيفة والعقاد.",
    },
    specialties: [
      { en: "Tetouani Polychrome Silk", fr: "Broderie Polychrome de Tétouan", ar: "الطرز التطواني بالحرير" },
      { en: "Hand-Braided Sfifa", fr: "Passementerie Sfifa Main", ar: "ضفائر السفيفة اليدوية" },
      { en: "Heirloom Velvet Caftans", fr: "Caftans en Velours", ar: "قفاطين المخمل المطرزة" },
    ],
  },
];

export function getArtisanById(id: number): Artisan | undefined {
  return ARTISANS.find((a) => a.id === id);
}

export function getArtisanBySlug(slug: string): Artisan | undefined {
  return ARTISANS.find((a) => a.slug === slug);
}
