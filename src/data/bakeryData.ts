export type Lang = "tr" | "en";

export interface HeroTheme {
  id: string;
  chipLabel: string;
  eyebrow: Record<Lang, string>;
  headlineLines: Record<Lang, [string, string]>;
  subcopy: Record<Lang, string>;
  floorTag: Record<Lang, string>;
  bg: string;
  textColor: string;
  floorBg: string;
  floorText: string;
  accentPillBg: string;
  accentPillText: string;
  featuredCutout: string;
  featuredAlt: string;
  physicsCutouts: string[];
}

export const HERO_THEMES: HeroTheme[] = [
  {
    id: "eksi-maya",
    chipLabel: "Ekşi Maya",
    eyebrow: {
      tr: "◆ BERLİN ART BAKERY · İSTANBUL",
      en: "◆ BERLIN ART BAKERY · ISTANBUL",
    },
    headlineLines: {
      tr: ["Sınırları olmayan", "fırın."],
      en: ["The bakery", "without borders."],
    },
    subcopy: {
      tr: "İyi ekmek zaman ister. 48 saat sabırla mayalanan ekşi maya, Alman disiplini ve İstanbul sıcaklığı.",
      en: "Good bread takes time. 48-hour naturally fermented sourdough, German discipline, and Istanbul warmth.",
    },
    floorTag: {
      tr: "BERLİN EKŞİ MAYA · 48 SAAT FERMANTASYON",
      en: "BERLIN SOURDOUGH · 48H FERMENTATION",
    },
    bg: "#E87722",
    textColor: "#FAF5EE",
    floorBg: "#FAF5EE",
    floorText: "#231710",
    accentPillBg: "#9CC3BC",
    accentPillText: "#231710",
    featuredCutout: "/media/cutouts/sourdough.png",
    featuredAlt: "Ekşi Maya Ekmek",
    physicsCutouts: [
      "/media/cutouts/brezel.png",
      "/media/cutouts/croissant.png",
      "/media/cutouts/sourdough.png",
      "/media/cutouts/simit.png",
    ],
  },
  {
    id: "berliner",
    chipLabel: "Berliner",
    eyebrow: {
      tr: "◆ TATLI SANAT · GÜNLÜK TAZE",
      en: "◆ SWEET CRAFT · BAKED FRESH DAILY",
    },
    headlineLines: {
      tr: ["Pudra şekerli", "bir Berlin klasiği."],
      en: ["A sugar-dusted", "Berlin classic."],
    },
    subcopy: {
      tr: "İçi gerçek meyve reçelli, dışı pamuk gibi Berliner’ler ve tereyağlı Fransız kruvasanları her sabah fırından çıkar.",
      en: "Pillow-soft Berliners bursting with real fruit jam and flaky French butter croissants fresh every morning.",
    },
    floorTag: {
      tr: "BERLİNER & KRUVASAN · HER SABAH TAZE",
      en: "BERLINER & CROISSANT · FRESH EVERY MORNING",
    },
    bg: "#D9383A",
    textColor: "#FAF5EE",
    floorBg: "#F5C443",
    floorText: "#231710",
    accentPillBg: "#FAF5EE",
    accentPillText: "#231710",
    featuredCutout: "/media/cutouts/berliner.png",
    featuredAlt: "Berlin Berliner",
    physicsCutouts: [
      "/media/cutouts/berliner.png",
      "/media/cutouts/croissant.png",
      "/media/cutouts/coffee.png",
      "/media/cutouts/brezel.png",
    ],
  },
  {
    id: "bretzel",
    chipLabel: "Bretzel",
    eyebrow: {
      tr: "◆ ALMAN FIRIN GELENEĞİ",
      en: "◆ GERMAN BAKING HERITAGE",
    },
    headlineLines: {
      tr: ["Bir düğümden", "çok daha fazlası."],
      en: ["Much more than", "just a knot."],
    },
    subcopy: {
      tr: "Parlak maun kabuk, iri deniz tuzu ve yumuşacık iç doku. Yanında özel kavrum Berlin kahvesiyle.",
      en: "Glossy mahogany crust, coarse sea salt, and pillowy crumb. Paired with our signature Berlin specialty roast.",
    },
    floorTag: {
      tr: "ORİJİNAL BAVYERA BRETZEL & SPECIALTY KAHVE",
      en: "AUTHENTIC BAVARIAN BRETZEL & SPECIALTY COFFEE",
    },
    bg: "#231710",
    textColor: "#FAF5EE",
    floorBg: "#9CC3BC",
    floorText: "#231710",
    accentPillBg: "#E87722",
    accentPillText: "#FAF5EE",
    featuredCutout: "/media/cutouts/brezel.png",
    featuredAlt: "Alman Bretzel",
    physicsCutouts: [
      "/media/cutouts/brezel.png",
      "/media/cutouts/coffee.png",
      "/media/cutouts/simit.png",
      "/media/cutouts/sourdough.png",
    ],
  },
];

export const STATS = [
  {
    index: "01",
    value: "48sa",
    enValue: "48h",
    label: {
      tr: "Sabırla soğuk fermantasyonda dinlenen gerçek ekşi maya süresi.",
      en: "Patient cold fermentation time for our signature natural sourdough.",
    },
  },
  {
    index: "02",
    value: "6+2",
    enValue: "6+2",
    label: {
      tr: "İstanbul’un seçkin semtlerinde 6 aktif, 2 yakında açılacak şube.",
      en: "6 active neighborhood bakeries across Istanbul, plus 2 opening soon.",
    },
  },
  {
    index: "03",
    value: "29",
    enValue: "29",
    label: {
      tr: "Kahvaltıdan Berliner’e, ekşi mayadan özel kahveye menü kategorisi.",
      en: "Menu categories spanning breakfasts, Berliners, sourdough, and coffee.",
    },
  },
  {
    index: "04",
    value: "%100",
    enValue: "100%",
    label: {
      tr: "Katkısız, her sabah gün doğmadan taş fırında günlük taze üretim.",
      en: "Additive-free, stone-oven baked fresh before sunrise every single day.",
    },
  },
];

export interface VitrinItem {
  id: string;
  name: Record<Lang, string>;
  tag: Record<Lang, string>;
  desc: Record<Lang, string>;
  image: string;
  tilt: string;
  scale: string;
}

export const VITRIN_ITEMS: VitrinItem[] = [
  {
    id: "brezel",
    name: { tr: "Bretzel", en: "Bavarian Brezel" },
    tag: { tr: "ALMAN SİMGESİ", en: "GERMAN ICON" },
    desc: {
      tr: "Geleneksel alkali banyosuyla çıtır maun kabuk, iri kaya tuzu ve pamuksu iç doku.",
      en: "Traditional lye-dipped mahogany crust, coarse sea salt, and tender interior.",
    },
    image: "/media/cutouts/brezel.png",
    tilt: "-rotate-6",
    scale: "w-32 sm:w-40 md:w-44",
  },
  {
    id: "croissant",
    name: { tr: "Kruvasan", en: "Butter Croissant" },
    tag: { tr: "FRANSIZ LAMİNASYON", en: "FRENCH LAMINATION" },
    desc: {
      tr: "Yüksek yağlı tereyağı ile 3 günde katlanan çıtır petek dokulu el yapımı kruvasan.",
      en: "3-day cold-laminated handmade butter croissant with crisp honeycomb layers.",
    },
    image: "/media/cutouts/croissant.png",
    tilt: "rotate-3",
    scale: "w-36 sm:w-44 md:w-48",
  },
  {
    id: "berliner",
    name: { tr: "Berliner", en: "Classic Berliner" },
    tag: { tr: "BERLİN KLASİĞİ", en: "BERLIN CLASSIC" },
    desc: {
      tr: "Gerçek frambuaz, kayısı veya pastacı kreması dolgulu, pudra şekerli imza tatlı.",
      en: "Signature fluffy doughnut filled with real raspberry, apricot, or pastry cream.",
    },
    image: "/media/cutouts/berliner.png",
    tilt: "-rotate-3",
    scale: "w-32 sm:w-40 md:w-44",
  },
  {
    id: "sourdough",
    name: { tr: "Ekşi Maya", en: "Artisan Sourdough" },
    tag: { tr: "48 SAAT SABIR", en: "48H FERMENTATION" },
    desc: {
      tr: "Taş değirmen unları ve kendi canlı mayamızla kabuk bağlayan karamelize köy ekmeği.",
      en: "Stone-milled flour and our living mother starter baked to a blistered crust.",
    },
    image: "/media/cutouts/sourdough.png",
    tilt: "rotate-2",
    scale: "w-36 sm:w-44 md:w-48",
  },
  {
    id: "coffee",
    name: { tr: "Berlin Kahve", en: "Berlin Coffee" },
    tag: { tr: "ÖZEL KAVRUM", en: "SPECIALTY ROAST" },
    desc: {
      tr: "Fırın ürünlerine kusursuz eşlik etmesi için dengelenmiş taze kavrum espresso & filtre.",
      en: "Freshly roasted espresso and filter coffee balanced to pair with warm pastries.",
    },
    image: "/media/cutouts/coffee.png",
    tilt: "-rotate-6",
    scale: "w-24 sm:w-28 md:w-32",
  },
  {
    id: "simit",
    name: { tr: "Çıtır Simit", en: "Sesame Simit" },
    tag: { tr: "İSTANBUL DOKUNUŞU", en: "ISTANBUL TOUCH" },
    desc: {
      tr: "Üzüm pekmezine batırılıp kavrulmuş bol susamla kaplanan, Berlin’le buluşan İstanbul klasiği.",
      en: "Grape-molasses dipped and roasted-sesame crusted Istanbul classic meets Berlin craft.",
    },
    image: "/media/cutouts/simit.png",
    tilt: "rotate-6",
    scale: "w-32 sm:w-40 md:w-44",
  },
];

export interface ProcessStep {
  num: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  body: Record<Lang, string>;
  bg: string;
  pillBg: string;
  pillText: string;
  video: string;
  poster: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: { tr: "Mayala.", en: "Ferment." },
    subtitle: { tr: "ALMAN DİSİPLİNİ", en: "GERMAN DISCIPLINE" },
    body: {
      tr: "Her şey canlı ekşi mayamızla başlar. Hassas ısı kontrolü, standart reçeteler ve 48 saatlik soğuk fermantasyonla hamur kendi karakterini bulur.",
      en: "Everything starts with our living sourdough starter. Precision temperature control and 48 hours of cold fermentation let the dough develop deep aroma.",
    },
    bg: "#9CC3BC",
    pillBg: "#FAF5EE",
    pillText: "#231710",
    video: "/media/videos/ekim-1.mp4",
    poster: "/media/photos/photo-01.jpg",
  },
  {
    num: "02",
    title: { tr: "Şekillendir.", en: "Craft." },
    subtitle: { tr: "FRANSIZ USTALIĞI", en: "FRENCH CRAFT" },
    body: {
      tr: "Kruvasanlar kat kat tereyağıyla açılır, Bretzel’ler tek tek elde düğümlenir, Berliner’ler taze reçellerle doldurulur. Her parça bir zanaat eseridir.",
      en: "Croissants are laminated layer by layer with cultured butter, Brezels hand-knotted one by one, and Berliners piped with real fruit jam.",
    },
    bg: "#F5C443",
    pillBg: "#231710",
    pillText: "#FAF5EE",
    video: "/media/videos/berlin-1.mp4",
    poster: "/media/photos/photo-03.jpg",
  },
  {
    num: "03",
    title: { tr: "Pişir & Paylaş.", en: "Bake & Share." },
    subtitle: { tr: "İTALYAN AROMASI & İSTANBUL SICAKLIĞI", en: "ITALIAN AROMA & ISTANBUL WARMTH" },
    body: {
      tr: "Gün doğmadan taş fırından çıkan ekmeklerin kokusu taze çekilmiş kahveyle buluşur. Mahallenin içini ısıtan o masada gün başlar.",
      en: "Stone-oven crust crackles before dawn as freshly pulled espresso fills the room. A warm neighborhood table where the city wakes up.",
    },
    bg: "#E87722",
    pillBg: "#FAF5EE",
    pillText: "#231710",
    video: "/media/videos/berlin-2.mp4",
    poster: "/media/photos/photo-05.jpg",
  },
];

export interface MenuCategory {
  id: string;
  name: Record<Lang, string>;
  count: number;
  previewCutout: string;
  previewPhoto: string;
  items: string[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "kahvaltilar",
    name: { tr: "Kahvaltılar", en: "Breakfasts" },
    count: 10,
    previewCutout: "/media/cutouts/croissant.png",
    previewPhoto: "/media/photos/photo-01.jpg",
    items: [
      "Berlin Breakfast",
      "Avokado Egg Benedict",
      "Dana Bacon Egg Benedict",
      "Klasik Egg Benedict",
      "Meyveli Kruvasan Kahvaltı",
      "Berlin Fast",
      "Çılbır",
    ],
  },
  {
    id: "kruvasan-sandvic",
    name: { tr: "Kruvasan Sandviçler", en: "Croissant Sandwiches" },
    count: 4,
    previewCutout: "/media/cutouts/croissant.png",
    previewPhoto: "/media/photos/photo-02.jpg",
    items: [
      "Avokado & Scramble Kruvasan",
      "Dana Jambonlu Kruvasan",
      "Beyaz Peynirli Kruvasan",
      "Mihaliç Peynirli Hindi Fümeli Kruvasan",
    ],
  },
  {
    id: "kruvasanlar",
    name: { tr: "Kruvasanlar", en: "Croissants" },
    count: 15,
    previewCutout: "/media/cutouts/croissant.png",
    previewPhoto: "/media/photos/photo-02.jpg",
    items: [
      "Kruvasan",
      "Antep Fıstıklı Roll",
      "Bademli Kruvasan",
      "Pain Suisse",
      "Çikolatalı Kruvasan Roll",
      "Vişneli Danish",
    ],
  },
  {
    id: "bretzel-sandvic",
    name: { tr: "Bretzel Sandviçler", en: "Bretzel Sandwiches" },
    count: 4,
    previewCutout: "/media/cutouts/brezel.png",
    previewPhoto: "/media/photos/photo-03.jpg",
    items: [
      "Hindi Füme & Kaşarlı Bagel Sandviç",
      "Jambon & Kaşarlı Bagel Sandviç",
      "Beyaz Peynirli Bagel Sandviç",
      "Kaşarlı Bagel Sandviç",
    ],
  },
  {
    id: "berlinerler",
    name: { tr: "Berlinerler", en: "Berliners" },
    count: 7,
    previewCutout: "/media/cutouts/berliner.png",
    previewPhoto: "/media/photos/photo-04.jpg",
    items: [
      "Frambuazlı Berliner",
      "Bavyera Kremalı Berliner",
      "Lotus Berliner",
      "Çikolatalı Berliner Double",
      "Orman Meyveli Berliner",
      "Çilekli Berliner",
    ],
  },
  {
    id: "simit-pogaca",
    name: { tr: "Simitler & Pretzel", en: "Simits & Pretzels" },
    count: 10,
    previewCutout: "/media/cutouts/simit.png",
    previewPhoto: "/media/photos/photo-06.jpg",
    items: [
      "Pretzel",
      "Susamlı Pretzel",
      "Sokak Simidi",
      "Tereyağlı Simit",
      "Kaşarlı Simit",
      "Dereotlu Poğaça",
    ],
  },
  {
    id: "pastalar",
    name: { tr: "Pastalar & Tatlılar", en: "Cakes & Desserts" },
    count: 10,
    previewCutout: "/media/cutouts/berliner.png",
    previewPhoto: "/media/photos/photo-08.jpg",
    items: [
      "San Sebastian Cheesecake",
      "Orman Meyveli Cheesecake",
      "Çilekli Magnolia",
      "Antep Fıstıklı Soslu Pasta",
      "Çilekli Choux",
      "Mozaik Pasta",
    ],
  },
  {
    id: "kahveler",
    name: { tr: "Sıcak & Soğuk Kahveler", en: "Hot & Iced Coffees" },
    count: 21,
    previewCutout: "/media/cutouts/coffee.png",
    previewPhoto: "/media/photos/photo-07.jpg",
    items: [
      "Caffè Latte",
      "Spanish Latte",
      "Flat White",
      "Cortado",
      "Iced Spanish Latte",
      "Iced Americano",
    ],
  },
];

export interface Branch {
  id: string;
  name: string;
  district: string;
  address: string;
  phone?: string;
  status: "active" | "soon";
  mapsUrl: string;
  hours: string;
}

export const BRANCHES: Branch[] = [
  {
    id: "acarkent",
    name: "Acarkent",
    district: "Beykoz",
    address: "Acarkent Mah. 9. Cad. No:5C, Beykoz / İstanbul",
    phone: "0216 485 27 56",
    status: "active",
    mapsUrl: "https://maps.google.com/?q=Berlin+Bakery+Acarkent",
    hours: "07:30 – 22:30",
  },
  {
    id: "ethem-efendi",
    name: "Ethem Efendi",
    district: "Erenköy · Kadıköy",
    address: "Ethem Efendi Cad. No:98, Erenköy, Kadıköy / İstanbul",
    phone: "0216 411 27 56",
    status: "active",
    mapsUrl: "https://maps.google.com/?q=Berlin+Bakery+Ethem+Efendi+Erenkoy",
    hours: "07:30 – 23:00",
  },
  {
    id: "uskudar",
    name: "Üsküdar",
    district: "Mimar Sinan",
    address: "Mimar Sinan Mah. Balaban Cad. No:2 (Valide-i Cedid İmarethanesi)",
    phone: "0532 590 26 07",
    status: "active",
    mapsUrl: "https://maps.google.com/?q=Berlin+Bakery+Uskudar+Balaban",
    hours: "07:30 – 23:00",
  },
  {
    id: "riva",
    name: "Riva Düşler Vadisi",
    district: "Beykoz",
    address: "Riva Mah. Mareşal Mustafa Kemal Cad., Düşler Vadisi Ticari Alan",
    phone: "0501 689 93 70",
    status: "active",
    mapsUrl: "https://maps.google.com/?q=Berlin+Bakery+Riva+Dusler+Vadisi",
    hours: "08:00 – 22:00",
  },
  {
    id: "zekeriyakoy",
    name: "Zekeriyaköy",
    district: "Sarıyer",
    address: "Zekeriyaköy Mah. Prof. Dr. Oktay Sinanoğlu Cd. No:6A, Sarıyer",
    phone: "0533 306 53 87",
    status: "active",
    mapsUrl: "https://maps.google.com/?q=Berlin+Bakery+Zekeriyakoy",
    hours: "07:30 – 22:30",
  },
  {
    id: "omerli",
    name: "Ömerli Minimall AVM",
    district: "Çekmeköy",
    address: "Ömerli Mah. Kadirova Cad. No:1, Çekmeköy / İstanbul",
    phone: "0552 120 89 88",
    status: "active",
    mapsUrl: "https://maps.google.com/?q=Berlin+Bakery+Omerli+Minimall",
    hours: "08:00 – 22:00",
  },
  {
    id: "gokturk",
    name: "Göktürk",
    district: "Eyüpsultan",
    address: "Göktürk Merkez — Yeni şubemiz çok yakında kapılarını açıyor.",
    status: "soon",
    mapsUrl: "https://maps.google.com/?q=Gokturk+Istanbul",
    hours: "Yakında",
  },
  {
    id: "pendik",
    name: "Pendik",
    district: "Pendik Sahil",
    address: "Pendik — Yeni şubemiz çok yakında sizlerle.",
    status: "soon",
    mapsUrl: "https://maps.google.com/?q=Pendik+Istanbul",
    hours: "Yakında",
  },
];

export const GALLERY_PHOTOS = [
  { src: "/media/photos/photo-01.jpg", caption: "Sabah Fırınından · 06:30" },
  { src: "/media/photos/photo-02.jpg", caption: "Laminasyon & Tereyağı" },
  { src: "/media/photos/photo-03.jpg", caption: "Zanaat & Detay" },
  { src: "/media/photos/photo-04.jpg", caption: "Tatlı Vitrin" },
  { src: "/media/photos/photo-05.jpg", caption: "Kahvaltı Masası" },
  { src: "/media/photos/photo-06.jpg", caption: "Taş Fırın Dokusu" },
  { src: "/media/photos/photo-07.jpg", caption: "Özel Kavrum Kahve" },
  { src: "/media/photos/photo-08.jpg", caption: "Berlin’den İstanbul’a" },
];
