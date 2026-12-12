import { BRANCHES, type Branch } from "@/data/bakeryData";

export function slugify(text: string): string {
  const map: Record<string, string> = {
    ç: "c",
    Ç: "c",
    ğ: "g",
    Ğ: "g",
    ı: "i",
    İ: "i",
    ö: "o",
    Ö: "o",
    ş: "s",
    Ş: "s",
    ü: "u",
    Ü: "u",
  };
  return text
    .split("")
    .map((ch) => map[ch] ?? ch)
    .join("")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  enName: string;
  category: string;
  price: number;
  showPrice?: boolean;
  tag: string;
  description: string;
  enDescription: string;
  ingredients?: string;
  allergens: string[];
  pairing: string;
  image: string;
  photo: string;
  featuredOnShelf: boolean;
  available: boolean;
}

export interface HeroCopyOverride {
  line1: string;
  line2: string;
  subcopy: string;
}

export interface AboutBlock {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  photo: string;
}

export interface AboutContent {
  headline: string;
  intro: string;
  blocks: AboutBlock[];
}

export interface ContactContent {
  hqPhone: string;
  email: string;
  hqAddress: string;
  factoryAddress: string;
  instagram: string;
}

export interface FranchisePillar {
  title: string;
  desc: string;
}

export interface FranchiseContent {
  headline: string;
  subheadline: string;
  pillars: FranchisePillar[];
}

export interface CmsContent {
  hero: HeroCopyOverride;
  about: AboutContent;
  contact: ContactContent;
  franchise: FranchiseContent;
  products: ProductItem[];
  branches: Branch[];
  updatedAt: string;
}

export interface FormSubmission {
  id: string;
  type: "franchise" | "kariyer" | "iletisim";
  name: string;
  phone: string;
  email: string;
  extra?: string;
  city?: string;
  budget?: string;
  experience?: string;
  storeStatus?: string;
  position?: string;
  preferredBranch?: string;
  subject?: string;
  message?: string;
  status: "yeni" | "incelendi";
  createdAt: string;
}

export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: "pretzel",
    slug: "pretzel",
    name: "Pretzel",
    enName: "Bavarian Pretzel",
    category: "Simitler & Pretzel",
    price: 115,
    showPrice: false,
    tag: "ALMAN SİMGESİ",
    description:
      "Geleneksel alkali banyosuyla çıtır maun kabuk, iri kaya tuzu ve pamuksu iç doku. Her sabah taş fırından sıcak çıkar.",
    enDescription:
      "Traditional lye-dipped mahogany crust, coarse sea salt, and pillowy interior baked fresh every morning.",
    ingredients: "Taş değirmen buğday unu, Alman kaya tuzu, tereyağı, doğal maya",
    allergens: ["Gluten", "Susam"],
    pairing: "Filtre Kahve veya Soğuk Brew",
    image: "/media/cutouts/brezel.png",
    photo: "/media/photos/photo-03.jpg",
    featuredOnShelf: true,
    available: true,
  },
  {
    id: "kruvasan",
    slug: "kruvasan",
    name: "Kruvasan",
    enName: "Artisan Butter Croissant",
    category: "Kruvasanlar",
    price: 135,
    showPrice: false,
    tag: "FRANSIZ LAMİNASYON",
    description:
      "Yüksek yağlı Fransız tereyağı ile 72 saat soğuk katlamadan geçen, çıtır petek dokulu el yapımı klasik kruvasan.",
    enDescription:
      "72-hour cold-laminated handmade butter croissant with crisp honeycomb layers.",
    ingredients: "Fransız kültür tereyağı, özel pasta unu, taze süt, deniz tuzu",
    allergens: ["Gluten", "Süt", "Yumurta"],
    pairing: "Flat White veya Cortado",
    image: "/media/cutouts/croissant.png",
    photo: "/media/photos/photo-02.jpg",
    featuredOnShelf: true,
    available: true,
  },
  {
    id: "frambuazli-berliner",
    slug: "frambuazli-berliner",
    name: "Frambuazlı Berliner",
    enName: "Raspberry Berliner",
    category: "Berlinerler",
    price: 145,
    showPrice: false,
    tag: "BERLİN KLASİĞİ",
    description:
      "Gerçek frambuaz marmeladı ile doldurulmuş, ince pudra şekeri kaplı pamuk gibi Berlin klasiği.",
    enDescription:
      "Pillow-soft Berlin doughnut generously filled with real raspberry jam and dusted with powdered sugar.",
    ingredients: "Frambuaz marmeladı, tereyağlı brioche hamuru, pudra şekeri",
    allergens: ["Gluten", "Süt", "Yumurta"],
    pairing: "Caffè Latte",
    image: "/media/cutouts/berliner.png",
    photo: "/media/photos/photo-04.jpg",
    featuredOnShelf: true,
    available: true,
  },
  {
    id: "eksi-maya-ekmek",
    slug: "eksi-maya-ekmek",
    name: "Ekşi Maya Köy Ekmeği",
    enName: "48h Natural Sourdough",
    category: "Simitler & Pretzel",
    price: 190,
    showPrice: false,
    tag: "48 SAAT SABIR",
    description:
      "Taş değirmen unları ve canlı ana mayamızla 48 saat fermente edilen, çıtır karamelize kabuklu ekşi maya ekmeği.",
    enDescription:
      "Stone-milled flour and our living mother starter fermented for 48 hours and stone-baked.",
    ingredients: "Taş değirmen buğday unu, canlı ekşi maya, içme suyu, kaya tuzu",
    allergens: ["Gluten"],
    pairing: "Taze Tereyağı & Kahvaltı Tabağı",
    image: "/media/cutouts/sourdough.png",
    photo: "/media/photos/photo-05.jpg",
    featuredOnShelf: true,
    available: true,
  },
  {
    id: "caffe-latte",
    slug: "caffe-latte",
    name: "Caffè Latte",
    enName: "Caffè Latte",
    category: "Sıcak & Soğuk Kahveler",
    price: 150,
    showPrice: false,
    tag: "ÖZEL KAVRUM",
    description:
      "Fırın ürünlerine kusursuz eşlik etmesi için dengelenmiş çift shot espresso ve kadifemsi süt köpüğü.",
    enDescription:
      "Double-shot specialty espresso roasted to pair with warm pastries, finished with velvety microfoam.",
    ingredients: "100% Arabica özel kavrum espresso, taze günlük süt",
    allergens: ["Süt (Yulaf/Badem sütü opsiyonlu)"],
    pairing: "Kruvasan veya Frambuazlı Berliner",
    image: "/media/cutouts/coffee.png",
    photo: "/media/photos/photo-07.jpg",
    featuredOnShelf: true,
    available: true,
  },
  {
    id: "sokak-simidi",
    slug: "sokak-simidi",
    name: "Sokak Simidi",
    enName: "Istanbul Street Simit",
    category: "Simitler & Pretzel",
    price: 65,
    showPrice: false,
    tag: "İSTANBUL DOKUNUŞU",
    description:
      "Doğal üzüm pekmezine batırılıp kavrulmuş bol susamla kaplanan, Berlin’le buluşan İstanbul klasiği.",
    enDescription:
      "Grape-molasses dipped and roasted-sesame crusted Istanbul classic meets Berlin craft.",
    ingredients: "Kavrulmuş susam, doğal üzüm pekmezi, özel simit unu",
    allergens: ["Gluten", "Susam"],
    pairing: "Taze Demleme Çay",
    image: "/media/cutouts/simit.png",
    photo: "/media/photos/photo-06.jpg",
    featuredOnShelf: true,
    available: true,
  },
  {
    id: "berlin-breakfast",
    slug: "berlin-breakfast",
    name: "Berlin Breakfast",
    enName: "Berlin Breakfast Plate",
    category: "Kahvaltılar",
    price: 420,
    showPrice: false,
    tag: "SABAH FAVORİSİ",
    description:
      "Ekşi maya ekmek dilimleri, yumurta, taze avokado, seçkin peynir çeşitleri, ev yapımı reçel ve yeşilliklerle dolu zengin kahvaltı.",
    enDescription:
      "Sourdough slices, egg, fresh avocado, artisan cheeses, house-made jam, and fresh greens.",
    ingredients: "Ekşi maya ekmek, seçkin peynirler, ev yapımı reçel, avokado, yeşillikler",
    allergens: ["Gluten", "Süt", "Yumurta"],
    pairing: "Filtre Kahve veya Taze Portakal Suyu",
    image: "/media/cutouts/croissant.png",
    photo: "/media/photos/photo-01.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "avokado-egg-benedict",
    slug: "avokado-egg-benedict",
    name: "Avokado Egg Benedict",
    enName: "Avocado Egg Benedict",
    category: "Kahvaltılar",
    price: 360,
    showPrice: false,
    tag: "POŞE & HOLLANDAISE",
    description:
      "Kızarmış ekşi maya taban üzerinde ezilmiş avokado, iki poşe yumurta ve taze hollandaise sos.",
    enDescription:
      "Toasted sourdough topped with smashed avocado, two poached eggs, and silky hollandaise.",
    ingredients: "Ekşi maya ekmek, poşe yumurta, olgun avokado, hollandaise sos",
    allergens: ["Gluten", "Yumurta", "Süt"],
    pairing: "Flat White",
    image: "/media/cutouts/sourdough.png",
    photo: "/media/photos/photo-05.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "cilbir",
    slug: "cilbir",
    name: "Çılbır",
    enName: "Turkish Cilbir",
    category: "Kahvaltılar",
    price: 310,
    showPrice: false,
    tag: "YEREL DOKUNUŞ",
    description:
      "Süzme yoğurt yatağında poşe yumurta, tereyağlı pul biber sosu ve sıcak ekşi maya ekmek dilimleri.",
    enDescription:
      "Poached eggs over whipped yogurt with spiced brown butter and warm sourdough slices.",
    ingredients: "Süzme yoğurt, poşe yumurta, tereyağı, pul biber, ekşi maya ekmek",
    allergens: ["Süt", "Yumurta", "Gluten"],
    pairing: "Taze Demleme Çay",
    image: "/media/cutouts/sourdough.png",
    photo: "/media/photos/photo-06.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "avokado-scramble-kruvasan",
    slug: "avokado-scramble-kruvasan",
    name: "Avokado & Scramble Kruvasan",
    enName: "Avocado & Scramble Croissant",
    category: "Kruvasan Sandviçler",
    price: 295,
    showPrice: false,
    tag: "BRUNCH FAVORİSİ",
    description:
      "Kat kat çıtır kruvasan içinde yumuşak çırpılmış yumurta, avokado ve taze yeşillikler.",
    enDescription:
      "Crispy laminated croissant filled with soft scrambled eggs, avocado, and fresh greens.",
    ingredients: "Tereyağlı kruvasan, çırpılmış yumurta, avokado, yeşillik",
    allergens: ["Gluten", "Süt", "Yumurta"],
    pairing: "Cortado",
    image: "/media/cutouts/croissant.png",
    photo: "/media/photos/photo-01.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "dana-jambonlu-kruvasan",
    slug: "dana-jambonlu-kruvasan",
    name: "Dana Jambonlu Kruvasan",
    enName: "Smoked Beef Ham Croissant",
    category: "Kruvasan Sandviçler",
    price: 320,
    showPrice: false,
    tag: "ŞEF SEÇİMİ",
    description:
      "Taze pişmiş tereyağlı kruvasan arasında dana jambon, eritilmiş peynir, hardallı sos ve roka.",
    enDescription:
      "Flaky butter croissant filled with beef ham, melted cheese, mustard dressing, and arugula.",
    ingredients: "Tereyağlı kruvasan, dana jambon, kaşar peyniri, roka",
    allergens: ["Gluten", "Süt", "Yumurta"],
    pairing: "Iced Americano",
    image: "/media/cutouts/croissant.png",
    photo: "/media/photos/photo-02.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "antep-fistikli-roll",
    slug: "antep-fistikli-roll",
    name: "Antep Fıstıklı Roll",
    enName: "Pistachio Croissant Roll",
    category: "Kruvasanlar",
    price: 185,
    showPrice: false,
    tag: "FISTIKLI İMZA",
    description:
      "Yuvarlak katmanlı kruvasan hamuru içinde yoğun Antep fıstığı kreması ve kavrulmuş fıstık parçaları.",
    enDescription:
      "Flaky round croissant roll piped generously with roasted Antep pistachio cream.",
    ingredients: "Kruvasan hamuru, Antep fıstığı kreması, beyaz çikolata, file fıstık",
    allergens: ["Gluten", "Süt", "Yumurta", "Sert Kabuklu Yemişler"],
    pairing: "Espresso veya Americano",
    image: "/media/cutouts/croissant.png",
    photo: "/media/photos/photo-08.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "bademli-kruvasan",
    slug: "bademli-kruvasan",
    name: "Bademli Kruvasan",
    enName: "Almond Croissant",
    category: "Kruvasanlar",
    price: 165,
    showPrice: false,
    tag: "FRANSIZ KLASİĞİ",
    description:
      "İçi badem frangipane kremasıyla doldurulmuş, üzeri fırınlanmış file badem ve pudra şekeri kaplı kruvasan.",
    enDescription:
      "Twice-baked croissant filled with almond frangipane and topped with toasted flaked almonds.",
    ingredients: "Tereyağlı kruvasan, badem kreması, file badem, pudra şekeri",
    allergens: ["Gluten", "Süt", "Yumurta", "Badem"],
    pairing: "Cappuccino",
    image: "/media/cutouts/croissant.png",
    photo: "/media/photos/photo-02.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "hindi-fume-kasarli-bagel",
    slug: "hindi-fume-kasarli-bagel",
    name: "Hindi Füme & Kaşarlı Bagel Sandviç",
    enName: "Smoked Turkey & Cheese Bagel",
    category: "Bretzel Sandviçler",
    price: 295,
    showPrice: false,
    tag: "ÖĞLE FAVORİSİ",
    description:
      "Çıtır bagel/bretzel ekmeği arasında hindi füme, kaşar peyniri, krem peynir ve taze yeşillikler.",
    enDescription:
      "Chewy pretzel bagel layered with smoked turkey, aged kashar cheese, cream cheese, and greens.",
    ingredients: "Bagel/bretzel ekmeği, hindi füme, kaşar peyniri, krem peynir, roka",
    allergens: ["Gluten", "Süt", "Susam"],
    pairing: "Soğuk Demleme Çay veya Cold Brew",
    image: "/media/cutouts/brezel.png",
    photo: "/media/photos/photo-03.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "bavyera-kremali-berliner",
    slug: "bavyera-kremali-berliner",
    name: "Bavyera Kremalı Berliner",
    enName: "Bavarian Cream Berliner",
    category: "Berlinerler",
    price: 145,
    showPrice: false,
    tag: "VANİLYA KREMALI",
    description:
      "Kadifemsi vanilyalı Bavyera kremasıyla dolu, dışı yumuşacık mayalı Berlin çöreği.",
    enDescription:
      "Soft yeast doughnut filled with silky vanilla Bavarian pastry cream.",
    ingredients: "Bavyera vanilya kreması, tereyağlı hamur, pudra şekeri",
    allergens: ["Gluten", "Süt", "Yumurta"],
    pairing: "Filtre Kahve",
    image: "/media/cutouts/berliner.png",
    photo: "/media/photos/photo-04.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "lotus-berliner",
    slug: "lotus-berliner",
    name: "Lotus Berliner",
    enName: "Lotus Biscoff Berliner",
    category: "Berlinerler",
    price: 160,
    showPrice: false,
    tag: "KARAMELİZE BİSKÜVİLİ",
    description:
      "Karamelize Biscoff kreması dolgulu ve üzerinde çıtır Lotus bisküvi kırıntılarıyla servis edilen Berliner.",
    enDescription:
      "Fluffy Berliner filled with Lotus Biscoff cream and topped with caramelized biscuit crumble.",
    ingredients: "Lotus Biscoff krema, bisküvi kırıntısı, brioche hamuru",
    allergens: ["Gluten", "Süt", "Yumurta", "Soya"],
    pairing: "Iced Americano",
    image: "/media/cutouts/berliner.png",
    photo: "/media/photos/photo-04.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "san-sebastian-cheesecake",
    slug: "san-sebastian-cheesecake",
    name: "San Sebastian Cheesecake",
    enName: "San Sebastian Cheesecake",
    category: "Pastalar & Tatlılar",
    price: 230,
    showPrice: false,
    tag: "ŞEFİN TATLISI",
    description:
      "Dışı karamelize, içi akışkan kremamsı doku; isteğe bağlı sıcak Belçika çikolata sosuyla.",
    enDescription:
      "Caramelized top with a molten creamy center, optionally served with warm Belgian chocolate sauce.",
    ingredients: "Taze krema peyniri, krema, vanilya, yumurta",
    allergens: ["Süt", "Yumurta", "Gluten"],
    pairing: "Double Espresso",
    image: "/media/cutouts/berliner.png",
    photo: "/media/photos/photo-08.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "cilekli-magnolia",
    slug: "cilekli-magnolia",
    name: "Çilekli Magnolia",
    enName: "Strawberry Magnolia",
    category: "Pastalar & Tatlılar",
    price: 195,
    showPrice: false,
    tag: "SÜTLÜ TATLI",
    description:
      "Hafif sütlü vanilya muhallebisi, taze mevsim çilekleri ve çıtır bisküvi katmanları.",
    enDescription:
      "Light vanilla milk pudding layered with fresh strawberries and crisp biscuit crumbs.",
    ingredients: "Günlük süt, taze çilek, vanilya, tereyağlı bisküvi",
    allergens: ["Süt", "Gluten", "Yumurta"],
    pairing: "Americano",
    image: "/media/cutouts/berliner.png",
    photo: "/media/photos/photo-08.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "spanish-latte",
    slug: "spanish-latte",
    name: "Spanish Latte",
    enName: "Spanish Latte",
    category: "Sıcak & Soğuk Kahveler",
    price: 165,
    showPrice: false,
    tag: "KREMALI ESPRESSO",
    description:
      "Yoğunlaştırılmış süt ile yumuşatılmış çift shot özel kavrum sıcak espresso latte.",
    enDescription:
      "Double shot espresso steamed with milk and sweetened condensed milk for rich creaminess.",
    ingredients: "Özel kavrum espresso, günlük süt, yoğunlaştırılmış süt",
    allergens: ["Süt"],
    pairing: "Bademli Kruvasan",
    image: "/media/cutouts/coffee.png",
    photo: "/media/photos/photo-07.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "iced-spanish-latte",
    slug: "iced-spanish-latte",
    name: "Iced Spanish Latte",
    enName: "Iced Spanish Latte",
    category: "Sıcak & Soğuk Kahveler",
    price: 170,
    showPrice: false,
    tag: "SOĞUK FAVORİ",
    description:
      "Buz üzerinde çift shot özel kavrum espresso, soğuk süt ve yoğunlaştırılmış süt ile dengeli lezzet.",
    enDescription:
      "Double shot specialty espresso poured over ice with cold milk and sweetened condensed milk.",
    ingredients: "Özel kavrum espresso, süt, yoğunlaştırılmış süt, buz",
    allergens: ["Süt"],
    pairing: "Kruvasan veya Frambuazlı Berliner",
    image: "/media/cutouts/coffee.png",
    photo: "/media/photos/photo-07.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "tereyagli-simit",
    slug: "tereyagli-simit",
    name: "Tereyağlı Simit",
    enName: "Butter Simit",
    category: "Simitler & Pretzel",
    price: 85,
    showPrice: false,
    tag: "SICAK FIRIN",
    description:
      "Susamlı çıtır dış kabuk ve bol tereyağıyla yoğrulan yumuşacık iç dokulu simit.",
    enDescription:
      "Golden sesame-crusted simit enriched with pure butter for an extra tender crumb.",
    ingredients: "Buğday unu, tereyağı, kavrulmuş susam, pekmez",
    allergens: ["Gluten", "Süt", "Susam"],
    pairing: "Taze Demleme Çay",
    image: "/media/cutouts/simit.png",
    photo: "/media/photos/photo-06.jpg",
    featuredOnShelf: false,
    available: true,
  },
  {
    id: "dereotlu-pogaca",
    slug: "dereotlu-pogaca",
    name: "Dereotlu Poğaça",
    enName: "Dill & Cheese Pogaca",
    category: "Simitler & Pretzel",
    price: 90,
    showPrice: false,
    tag: "SABAH KLASİĞİ",
    description:
      "Taze dereotu, beyaz peynir dolgusu ve ağızda dağılan kıyır kıyır tereyağlı hamur.",
    enDescription:
      "Flaky butter pastry baked with fresh dill and creamy white cheese.",
    ingredients: "Taze dereotu, beyaz peynir, tereyağı, buğday unu",
    allergens: ["Gluten", "Süt", "Yumurta"],
    pairing: "Filtre Kahve veya Çay",
    image: "/media/cutouts/simit.png",
    photo: "/media/photos/photo-06.jpg",
    featuredOnShelf: false,
    available: true,
  },
];

export const DEFAULT_CMS_CONTENT: CmsContent = {
  hero: {
    line1: "Sınırları olmayan",
    line2: "fırın.",
    subcopy:
      "İyi ekmek zaman ister. 48 saat sabırla mayalanan ekşi maya, Alman disiplini ve İstanbul sıcaklığı.",
  },
  about: {
    headline: "Berlin’den ilham alan bir fırın kültürü.",
    intro:
      "Gelenekten ilham alıyor, lezzeti yeniden yorumluyoruz. Berlin’in çok kültürlü ruhunu İstanbul’un mahalle sıcaklığıyla buluşturuyoruz.",
    blocks: [
      {
        id: "berlin-spirit",
        eyebrow: "01 · ÇOK KÜLTÜRLÜ RUH",
        title: "Berlin’den İstanbul’a uzanan bir keşif.",
        body: "Berlin Art Bakery, köklerini Berlin sokaklarının yaratıcı, sınır tanımayan fırın kültüründen alır. Her sabah gün doğmadan başlayan üretimde şehir yaşamına samimi, taze ve yüksek kaliteli bir buluşma noktası sunuyoruz.",
        photo: "/media/photos/photo-01.jpg",
      },
      {
        id: "german-discipline",
        eyebrow: "02 · ALMAN DİSİPLİNİ",
        title: "48 saatlik sabır ve teknik hassasiyet.",
        body: "İyi ekmek aceleye gelmez. Canlı ekşi mayamızı taş değirmen unlarıyla buluşturup 48 saat soğuk fermantasyonda dinlendiriyoruz. Alman fırıncılık standartları, her ekmekte aynı çıtır kabuk ve aromayı garanti eder.",
        photo: "/media/photos/photo-05.jpg",
      },
      {
        id: "french-italian",
        eyebrow: "03 · FRANSIZ & İTALYAN DOKUNUŞU",
        title: "Kat kat tereyağı, sıcak İtalyan aroması.",
        body: "Alman tekniğini Fransız laminasyon ustalığıyla harmanlayıp petek dokulu kruvasanlar hazırlıyoruz; ciabatta’larda ve özel kavrum kahvelerimizde ise İtalyan mutfağının yalın sadeliğini yaşatıyoruz.",
        photo: "/media/photos/photo-02.jpg",
      },
      {
        id: "neighborhood",
        eyebrow: "04 · MAHALLE SICAKLIĞI",
        title: "İçimizi ısıtan bir buluşma alanı.",
        body: "Üsküdar’dan Acarkent’e, Ethem Efendi’den Zekeriyaköy, Riva ve Ömerli’ye kadar 6 aktif şubemiz ve yakında açılacak Göktürk ile Pendik noktalarımızla her gün kapılarımızı taze kokularla açıyoruz.",
        photo: "/media/photos/photo-07.jpg",
      },
    ],
  },
  contact: {
    hqPhone: "+90 532 173 17 08",
    email: "info@berlinbakerytr.com",
    hqAddress: "Mimar Sinan Mah. Balaban Cad. No:2, Üsküdar / İstanbul",
    factoryAddress: "Bulgurlu Mh. Kısacık Sk. No:2, Üsküdar / İstanbul",
    instagram: "https://www.instagram.com/berlinbakerytr/",
  },
  franchise: {
    headline: "Güçlü bir markanın geleceğine ortak olun.",
    subheadline:
      "Standartlaşmış merkezi üretim gücü, oturmuş reçete disiplini ve yüksek marka bilinirliğiyle kârlı bir Berlin Art Bakery şubesi açın.",
    pillars: [
      {
        title: "Merkezi Üretim & Lojistik Gücü",
        desc: "Bulgurlu üretim tesisimizden tüm şubelere günlük taze ve yarı mamul tedarik desteği; mutfakta hata payını sıfıra indirir.",
      },
      {
        title: "Alman Standartlarında Reçeteler",
        desc: "Ekşi maya ekmeklerden Berliner ve Kruvasanlara kadar tüm ürünlerde milimetrik kalite sürekliliği.",
      },
      {
        title: "Mimari & Mağaza Kurulum Desteği",
        desc: "Lokasyon analizinden konsept iç mimari projeye, ekipman yerleşiminden açılış gününe uçtan uca rehberlik.",
      },
      {
        title: "Barista & Operasyon Akademisi",
        desc: "Açılış öncesi ve sonrasında şube müdüründen baristaya tüm ekibe yerinde uygulamalı eğitim programı.",
      },
      {
        title: "Güçlü Dijital & Pazarlama Desteği",
        desc: "Marka kimliği, sezonluk kampanya içerikleri, dijital menü ve yerel açılış lansman desteği.",
      },
    ],
  },
  products: DEFAULT_PRODUCTS,
  branches: BRANCHES,
  updatedAt: new Date().toISOString(),
};
