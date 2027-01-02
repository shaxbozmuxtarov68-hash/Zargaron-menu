import type { GalleryPhoto, GuestReview, LocalizedText } from '../types/restaurant';

export interface HeroSlide {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface FanGalleryCardData {
  id: string;
  src: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const RESTAURANT_INFO = {
  name: 'Zargaron Restaurant',
  shortName: 'Zargaron',
  serviceChargePercent: 15,
  logos: {
    main: '/assets/zargaron-logo-transparent.png',
    rosette: '/assets/zargaron-rosette-transparent.png',
    crest: '/assets/zargaron-rosette-transparent.png',
    fullEmblem: '/assets/zargaron-logo-transparent.png',
  },
  city: {
    uz: 'Samarqand',
    ru: 'Самарканд',
    en: 'Samarkand',
    es: 'Samarcanda',
    zh: '撒马尔罕',
  } as LocalizedText,
  address: {
    uz: 'Samarqand, Bibi Xonim 1-berk ko‘chasi, 179V',
    ru: 'Самарканд, 1-й тупик Биби-Ханум, 179В',
    en: 'Samarkand, 179V Bibi-Khanym 1st Lane',
    es: 'Samarcanda, 1.er callejón Bibi-Khanym, 179V',
    zh: '撒马尔罕，比比哈努姆1巷179V号',
  } as LocalizedText,
  addressLandmark: {
    uz: 'Islom Karimov ko‘chasi, 10 · Bibi Xonim masjidi yonida',
    ru: 'ул. Ислама Каримова, 10 · рядом с мечетью Биби-Ханум',
    en: '10 Islam Karimov St · Steps from Bibi-Khanym Mosque',
    es: 'C/ Islam Karimov, 10 · Junto a la Mezquita Bibi-Khanym',
    zh: '伊斯兰·卡里莫夫街10号 · 毗邻比比哈努姆清真寺',
  } as LocalizedText,
  hoursDaily: {
    uz: 'Har kuni: 11:00 – 23:00',
    ru: 'Ежедневно: 11:00 – 23:00',
    en: 'Daily: 11:00 – 23:00',
    es: 'Todos los días: 11:00 – 23:00',
    zh: '每日营业：11:00 – 23:00',
  } as LocalizedText,
  hoursMonSat: {
    uz: 'Dushanba–Shanba: 11:00–23:00',
    ru: 'Понедельник–Суббота: 11:00–23:00',
    en: 'Monday–Saturday: 11:00–23:00',
    es: 'Lunes–Sábado: 11:00–23:00',
    zh: '周一至周六：11:00–23:00',
  } as LocalizedText,
  hoursSun: {
    uz: 'Yakshanba: 11:00–22:00',
    ru: 'Воскресенье: 11:00–22:00',
    en: 'Sunday: 11:00–22:00',
    es: 'Domingo: 11:00–22:00',
    zh: '周日：11:00–22:00',
  } as LocalizedText,
  phoneDisplay: '+998 90 199 99 88',
  phoneHref: 'tel:+998901999988',
  socials: {
    instagramHandle: '@zargaron.restaurant',
    instagramUrl: 'https://instagram.com/zargaron.restaurant',
    telegramHandle: '@zargaron_restaurant',
    telegramUrl: 'https://t.me/zargaron_restaurant',
  },
  maps: {
    yandex:
      'https://yandex.uz/maps/?text=Zargaron%20Restaurant%20Samarqand%20Bibi%20Xonim%20179V',
    google:
      'https://www.google.com/maps/search/?api=1&query=Zargaron+Restaurant+Samarkand+10+Islam+Karimov+Street',
  },
  heroImage: '/assets/aistudio/photo_2026-12-31_01-15-10_8f0aa8fa.jpg',
  heroSecondaryImage: '/assets/aistudio/photo_2026-12-31_01-14-55_96323b7c.jpg',
  banquetBannerImage: '/assets/aistudio/photo_2026-12-31_01-15-21_6dab5217.jpg',
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-enclosed-terrace-hero',
    src: '/assets/aistudio/image_168e57db.png',
    alt: {
      uz: 'Bibixonim masjidiga qaragan Zargaron yopiq terrasasi',
      ru: 'Закрытая панорамная терраса Zargaron с видом на Биби-Ханум',
      en: 'Zargaron glass-enclosed upper terrace overlooking Bibi-Khanym Mosque',
      es: 'Terraza cerrada panorámica de Zargaron con vistas a Bibi-Khanym',
      zh: '直望比比哈努姆清真寺的 Zargaron 全景室内露台',
    },
    caption: {
      uz: 'Bibixonim manzarali yopiq terrasa',
      ru: 'Закрытая терраса с видом на Биби-Ханум',
      en: 'Enclosed Terrace Overlooking Bibi-Khanym',
      es: 'Terraza Cerrada Frente a Bibi-Khanym',
      zh: '比比哈努姆全景室内露台',
    },
  },
  {
    id: 'slide-grand-banquet-hero',
    src: '/assets/aistudio/image_d4e1b75b.png',
    alt: {
      uz: 'Zargaron Samarqand naqshli tantanali banket zali',
      ru: 'Торжественный банкетный зал Zargaron с самаркандской росписью',
      en: 'Zargaron grand banquet hall with traditional Samarkand ceiling',
      es: 'Gran salón de banquetes Zargaron con techo artesanal de Samarcanda',
      zh: 'Zargaron 撒马尔罕彩绘穹顶宴会大厅',
    },
    caption: {
      uz: 'Samarqand naqshli banket zali',
      ru: 'Торжественный банкетный зал',
      en: 'Grand Samarkand Banquet Hall',
      es: 'Gran Salón de Banquetes',
      zh: '撒马尔罕彩绘宴会大厅',
    },
  },
  {
    id: 'slide-evening-facade',
    src: '/assets/aistudio/photo_2026-12-31_01-14-55_96323b7c.jpg',
    alt: {
      uz: 'Zargaron kechki yoritilgan fasadi va yopiq terrasasi',
      ru: 'Вечерний фасад и закрытая терраса ресторана Zargaron',
      en: 'Illuminated evening facade and enclosed terrace of Zargaron',
      es: 'Fachada iluminada y terraza cerrada de Zargaron',
      zh: 'Zargaron 夜景建筑立面与室内露台',
    },
    caption: {
      uz: 'Kechki yoritilgan fasad',
      ru: 'Вечерний фасад ресторана',
      en: 'Illuminated Evening Facade',
      es: 'Fachada Nocturna Iluminada',
      zh: '夜景灯光建筑立面',
    },
  },
  {
    id: 'slide-sunset-dome',
    src: '/assets/aistudio/photo_2026-12-31_01-14-36_e6c491b4.jpg',
    alt: {
      uz: 'Yopiq terrasadan Bibi Xonim gumbazi ustida quyosh botishi',
      ru: 'Закат над куполом Биби-Ханум из закрытой террасы Zargaron',
      en: 'Sunset over Bibi-Khanym dome from Zargaron enclosed terrace',
      es: 'Atardecer sobre Bibi-Khanym desde la terraza cerrada de Zargaron',
      zh: '全景室内露台视角：比比哈努姆清真寺日落',
    },
    caption: {
      uz: 'Bibi Xonim quyosh botishi manzarasi',
      ru: 'Закат над куполом Биби-Ханум',
      en: 'Sunset Over Bibi-Khanym',
      es: 'Atardecer en Bibi-Khanym',
      zh: '比比哈努姆落日美景',
    },
  },
];

const SLIDE_CARVED_DOORS: HeroSlide = {
  id: 'slide-carved-doors',
  src: '/assets/aistudio/photo_2026-12-31_01-14-51_b6241d17.jpg',
  alt: {
    uz: 'O‘ymakor yog‘och darvoza va Samarqand koshin bezaklari',
    ru: 'Резные деревянные двери и самаркандская майолика',
    en: 'Hand-carved timber doors and Samarkand tilework',
    es: 'Puertas talladas a mano y azulejos de Samarcanda',
    zh: '手工木雕大门与传统蓝釉瓷砖',
  },
  caption: {
    uz: 'Samarqand yog‘och o‘ymakorligi',
    ru: 'Самаркандская резьба и майолика',
    en: 'Samarkand Craftsmanship & Tilework',
    es: 'Artesanía y cerámica de Samarcanda',
    zh: '撒马尔罕木雕与蓝釉瓷艺',
  },
};

const SLIDE_BIBI_PORTAL: HeroSlide = {
  id: 'slide-bibi-portal',
  src: '/assets/aistudio/photo_2026-12-31_01-15-17_4e108db9.jpg',
  alt: {
    uz: 'Bibi Xonim masjidi fonidagi Zargaron kirish arkasi',
    ru: 'Входной портал Zargaron на фоне мечети Биби-Ханум',
    en: 'Zargaron entrance arch facing Bibi-Khanym Mosque',
    es: 'Arco de entrada de Zargaron frente a Bibi-Khanym',
    zh: '背靠比比哈努姆清真寺的入口拱门',
  },
  caption: {
    uz: 'Bibi Xonim masjidi fonidagi kirish',
    ru: 'Входной портал у мечети Биби-Ханум',
    en: 'Portal Steps from Bibi-Khanym',
    es: 'Portal junto a Bibi-Khanym',
    zh: '比比哈努姆清真寺入口拱门',
  },
};

const SLIDE_DAY_TERRACE: HeroSlide = {
  id: 'slide-day-terrace',
  src: '/assets/aistudio/photo_2026-12-31_01-15-21_6dab5217.jpg',
  alt: {
    uz: 'Zargaron 2 qavatli binosi va panoramali shisha ayvoni',
    ru: 'Двухэтажное здание Zargaron и панорамная терраса',
    en: 'Two-story Zargaron building and panoramic glass terrace',
    es: 'Edificio de dos plantas y terraza acristalada de Zargaron',
    zh: '两层建筑与全景玻璃露台',
  },
  caption: {
    uz: '2 qavatli bino va panoramali zal',
    ru: 'Панорамная терраса 2-го этажа',
    en: 'Two-Story Panoramic Terrace',
    es: 'Terraza panorámica de dos plantas',
    zh: '二层全景玻璃宴会厅',
  },
};

const SLIDE_PHOTOZONE: HeroSlide = {
  id: 'slide-photozone',
  src: '/assets/aistudio/photo_2026-12-31_01-15-06_4d44f188.jpg',
  alt: {
    uz: 'Zargaron gulli kirish fotozonasi',
    ru: 'Фирменная цветочная фотозона Zargaron',
    en: 'Zargaron floral welcome photozone',
    es: 'Zona floral de bienvenida Zargaron',
    zh: 'Zargaron 鲜花迎宾打卡墙',
  },
  caption: {
    uz: 'Zargaron kechki fotozonasi',
    ru: 'Вечерняя фотозона у входа',
    en: 'Evening Welcome Photozone',
    es: 'Rincón de bienvenida iluminado',
    zh: '夜色鲜花迎宾区',
  },
};

const SLIDE_SILK_ROAD: HeroSlide = {
  id: 'slide-silk-road',
  src: '/assets/aistudio/photo_2026-12-31_01-14-58_821c1611.jpg',
  alt: {
    uz: 'Buyuk Ipak yo‘li devoriy bezagi',
    ru: 'Вечернее панно «Великий Шёлковый путь»',
    en: 'Evening Silk Road courtyard mural',
    es: 'Mural nocturno de la Ruta de la Seda',
    zh: '丝绸之路夜景壁画庭院',
  },
  caption: {
    uz: 'Buyuk Ipak yo‘li hovli panno bezagi',
    ru: 'Панно «Великий Шёлковый путь»',
    en: 'Silk Road Courtyard Mural',
    es: 'Mural de la Ruta de la Seda',
    zh: '丝绸之路壁画庭院',
  },
};

const SLIDE_MANGAL_FIRE: HeroSlide = {
  id: 'slide-mangal-fire',
  src: '/assets/aistudio/image_98a31094.png',
  alt: {
    uz: 'Zargaron oshxonasi va cho‘g‘da pishgan mangal taomlari',
    ru: 'Кухня Zargaron и фирменные блюда с мангала',
    en: 'Zargaron kitchen and charcoal mangal platters',
    es: 'Cocina de Zargaron y bandejas de mangal al carbón',
    zh: 'Zargaron 厨房与炭火现烤肉串拼盘',
  },
  caption: {
    uz: 'Oshxona va Mangal mahorati',
    ru: 'Кухня и искусство мангала',
    en: 'Kitchen & Mangal Mastery',
    es: 'Cocina y Maestría del Mangal',
    zh: '传统厨房与炭火烤肉匠艺',
  },
};

const SLIDE_STEAK_VIEW: HeroSlide = {
  id: 'slide-steak-view',
  src: '/assets/aistudio/image_cab0bc31.png',
  alt: {
    uz: 'Bibixonim gumbazi fonida tortilgan Zargaron mualliflik taomlari',
    ru: 'Фирменные блюда Zargaron с видом на купол Биби-Ханум',
    en: 'Signature Zargaron dishes served overlooking Bibi-Khanym dome',
    es: 'Platos de autor de Zargaron frente a la cúpula de Bibi-Khanym',
    zh: '比比哈努姆穹顶相伴的 Zargaron 招牌美味',
  },
  caption: {
    uz: 'Bibixonim fonidagi dasturxon',
    ru: 'Гастрономия с видом на Биби-Ханум',
    en: 'Fine Dining Facing Bibi-Khanym',
    es: 'Gastronomía frente a Bibi-Khanym',
    zh: '穹顶相伴的精致美食',
  },
};

const SLIDE_LOWER_HALL: HeroSlide = {
  id: 'slide-lower-hall',
  src: '/assets/aistudio/image_ca9e1423.png',
  alt: {
    uz: '30 kishigacha mo‘ljallangan sokin va shinam Pastki zal',
    ru: 'Спокойный и уютный нижний зал до 30 гостей',
    en: 'Calm and cozy lower hall seating up to 30 guests',
    es: 'Tranquilo salón inferior para hasta 30 comensales',
    zh: '可容纳30人的安静舒适一楼大厅',
  },
  caption: {
    uz: 'Pastki zal · 30 kishigacha',
    ru: 'Нижний зал · до 30 гостей',
    en: 'Lower Hall · Up to 30 Guests',
    es: 'Salón Inferior · Hasta 30 Personas',
    zh: '一楼雅致大厅 · 最多30人',
  },
};

const SLIDE_WINTER_TERRACE: HeroSlide = {
  id: 'slide-winter-terrace',
  src: '/assets/aistudio/image_47e3d8fa.png',
  alt: {
    uz: 'Qishki qorda ham iliq va qulay yopiq panoramali terrasa',
    ru: 'Тёплая закрытая панорамная терраса с видом на заснеженный Биби-Ханум',
    en: 'Warm glass-enclosed terrace overlooking snow-dusted Bibi-Khanym in winter',
    es: 'Cálida terraza acristalada frente a Bibi-Khanym en invierno',
    zh: '冬日雪景下温暖舒适的全景玻璃露台',
  },
  caption: {
    uz: '4 faslda qulay yopiq terrasa',
    ru: 'Комфортная закрытая терраса в любой сезон',
    en: 'Four-Season Enclosed Terrace',
    es: 'Terraza Cerrada Todo el Año',
    zh: '四季皆宜的全景玻璃露台',
  },
};

const SLIDE_NIGHT_COURTYARD: HeroSlide = {
  id: 'slide-night-courtyard',
  src: '/assets/aistudio/image_fa986dba.png',
  alt: {
    uz: 'Tungi yoritilgan hovli va Bibixonim gumbazi',
    ru: 'Ночной дворик Zargaron и купол Биби-Ханум',
    en: 'Illuminated night courtyard beneath Bibi-Khanym dome',
    es: 'Patio nocturno iluminado bajo la cúpula Bibi-Khanym',
    zh: '夜色灯光庭院与比比哈努姆穹顶',
  },
  caption: {
    uz: 'Tungi hovli va tarixiy gumbaz',
    ru: 'Ночной дворик у мечети Биби-Ханум',
    en: 'Night Courtyard & Historic Dome',
    es: 'Patio Nocturno y Cúpula Histórica',
    zh: '夜色庭院与古迹穹顶',
  },
};

const SLIDE_EVENING_COURTYARD_ENTRANCE: HeroSlide = {
  id: 'slide-evening-courtyard-entrance',
  src: '/assets/aistudio/photo_2026-12-31_01-15-02_0b3d113b.jpg',
  alt: {
    uz: 'Zargaron tungi hovli va kirish maydoni',
    ru: 'Вечерний дворик и входная группа Zargaron',
    en: 'Zargaron evening courtyard and main entrance',
    es: 'Patio nocturno y entrada principal de Zargaron',
    zh: 'Zargaron 夜色庭院与主入口',
  },
  caption: {
    uz: 'Tungi hovli atmosferasi',
    ru: 'Атмосфера вечернего дворика',
    en: 'Evening Courtyard Atmosphere',
    es: 'Ambiente del Patio Nocturno',
    zh: '夜色庭院氛围',
  },
};

const SLIDE_GUEST_CELEBRATION: HeroSlide = {
  id: 'slide-guest-celebration',
  src: '/assets/aistudio/image_4acf5a19.png',
  alt: {
    uz: 'Zargaron kechki bayramona muhiti va mehmonlar',
    ru: 'Праздничная атмосфера и тёплые вечера гостей Zargaron',
    en: 'Joyful evening celebrations at Zargaron',
    es: 'Celebraciones llenas de alegría en Zargaron',
    zh: 'Zargaron 欢聚共舞的节日夜晚',
  },
  caption: {
    uz: 'Mehmonlar va bayramona muhit',
    ru: 'Праздничные вечера гостей',
    en: 'Joyful Guest Evenings',
    es: 'Veladas con Huéspedes',
    zh: '宾客欢聚时光',
  },
};

export const PAGE_BANNER_SLIDES = {
  menu: [SLIDE_STEAK_VIEW, SLIDE_MANGAL_FIRE, HERO_SLIDES[0]],
  about: [SLIDE_BIBI_PORTAL, SLIDE_CARVED_DOORS, SLIDE_LOWER_HALL],
  banquets: [HERO_SLIDES[1], SLIDE_DAY_TERRACE, SLIDE_GUEST_CELEBRATION],
  gallery: [SLIDE_WINTER_TERRACE, SLIDE_PHOTOZONE, SLIDE_SILK_ROAD],
  contacts: [SLIDE_NIGHT_COURTYARD, HERO_SLIDES[2], SLIDE_EVENING_COURTYARD_ENTRANCE],
} as const;

export const SECTION_BG_SLIDES = {
  signature: [SLIDE_MANGAL_FIRE, SLIDE_STEAK_VIEW, HERO_SLIDES[0]],
  zones: [SLIDE_LOWER_HALL, SLIDE_WINTER_TERRACE, HERO_SLIDES[1]],
  banquetsBanner: [HERO_SLIDES[1], SLIDE_DAY_TERRACE, SLIDE_GUEST_CELEBRATION],
  aboutStats: [SLIDE_CARVED_DOORS, SLIDE_SILK_ROAD, SLIDE_BIBI_PORTAL],
  tourGroups: [SLIDE_DAY_TERRACE, SLIDE_EVENING_COURTYARD_ENTRANCE, SLIDE_BIBI_PORTAL],
  galleryFan: [SLIDE_NIGHT_COURTYARD, SLIDE_WINTER_TERRACE, SLIDE_SILK_ROAD],
} as const;

export const FAN_GALLERY_CARDS: readonly FanGalleryCardData[] = [
  {
    id: 'yopiq-terrasa',
    src: '/assets/aistudio/image_168e57db.png',
    title: {
      uz: 'Yopiq terrasa',
      ru: 'Закрытая терраса',
      en: 'Enclosed Terrace',
      es: 'Terraza cerrada',
      zh: '全景室内露台',
    },
    description: {
      uz: 'Bibixonim masjidiga qaragan yuqori qavatdagi yopiq va shinam terrasa.',
      ru: 'Уютная закрытая терраса на верхнем этаже с видом на мечеть Биби-Ханум.',
      en: 'A cozy glass-enclosed upper-floor terrace overlooking Bibi-Khanym Mosque.',
      es: 'Acogedora terraza acristalada en la planta superior con vistas a la mezquita Bibi-Khanym.',
      zh: '位于二楼、可直望比比哈努姆清真寺的雅致全景玻璃露台。',
    },
  },
  {
    id: 'pastki-zal',
    src: '/assets/aistudio/image_ca9e1423.png',
    title: {
      uz: 'Pastki zal',
      ru: 'Нижний зал',
      en: 'Lower Hall',
      es: 'Salón inferior',
      zh: '一楼雅致大厅',
    },
    description: {
      uz: '30 kishigacha mo‘ljallangan sokin va qulay pastki zal.',
      ru: 'Спокойный и уютный нижний зал вместимостью до 30 гостей.',
      en: 'A calm and comfortable ground-floor dining hall welcoming up to 30 guests.',
      es: 'Tranquilo y acogedor salón en la planta baja con capacidad para hasta 30 personas.',
      zh: '安静舒适的一楼用餐大厅，可容纳多达30位宾客。',
    },
  },
  {
    id: 'banketlar',
    src: '/assets/aistudio/image_d4e1b75b.png',
    title: {
      uz: 'Banketlar',
      ru: 'Банкеты',
      en: 'Banquets',
      es: 'Banquetes',
      zh: '宴会接待',
    },
    description: {
      uz: 'Oilaviy marosimlar va korporativ uchrashuvlar uchun maxsus banket xizmati.',
      ru: 'Особое банкетное обслуживание для семейных торжеств и корпоративных встреч.',
      en: 'Dedicated banquet hosting for family celebrations and corporate gatherings.',
      es: 'Servicio especial de banquetes para celebraciones familiares y reuniones corporativas.',
      zh: '专为家庭庆典与商务企业聚会打造的高品质宴会服务。',
    },
  },
  {
    id: 'samarqand-oshxonasi',
    src: '/assets/aistudio/image_80bbdab3.png',
    title: {
      uz: 'Samarqand oshxonasi',
      ru: 'Самаркандская кухня',
      en: 'Samarkand Cuisine',
      es: 'Cocina de Samarcanda',
      zh: '撒马尔罕美食',
    },
    description: {
      uz: 'Halol mahsulotlardan tayyorlangan an’anaviy milliy taomlar.',
      ru: 'Традиционные национальные блюда из отборных халяльных продуктов.',
      en: 'Traditional national dishes crafted from certified Halal ingredients.',
      es: 'Platos nacionales tradicionales elaborados con ingredientes Halal seleccionados.',
      zh: '甄选清真食材精心烹制的传统撒马尔罕特色名菜。',
    },
  },
  {
    id: 'mangal-kaboblar',
    src: '/assets/aistudio/image_98a31094.png',
    title: {
      uz: 'Mangal va kaboblar',
      ru: 'Мангал и кебабы',
      en: 'Mangal & Kebabs',
      es: 'Mangal y kebabs',
      zh: '炭火烤肉与串烧',
    },
    description: {
      uz: 'Cho‘g‘da pishirilgan xushbo‘y go‘shtli taomlar.',
      ru: 'Ароматные мясные блюда, приготовленные на живых углях.',
      en: 'Aromatic charcoal-grilled meats seared fresh over glowing embers.',
      es: 'Aromáticas carnes asadas a la brasa sobre carbón vivo.',
      zh: '果木炭火现烤、香气四溢的精选烤肉佳肴。',
    },
  },
] as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'interior-enclosed-terrace',
    src: '/assets/aistudio/image_168e57db.png',
    perspective: 'interior',
    featured: true,
    title: {
      uz: 'Yopiq panoramali terrasa',
      ru: 'Закрытая панорамная терраса',
      en: 'Enclosed Panoramic Terrace',
      es: 'Terraza panorámica acristalada',
      zh: '全景玻璃室内露台',
    },
    caption: {
      uz: 'Bibixonim masjidi gumbaziga to‘g‘ridan-to‘g‘ri ochiluvchi yuqori qavatdagi yopiq va shinam terrasa',
      ru: 'Уютная остеклённая терраса второго этажа с прямым панорамным видом на купола Биби-Ханум',
      en: 'Sunlit glass-enclosed upper terrace framing uninterrupted views of the Bibi-Khanym domes',
      es: 'Luminosa terraza acristalada superior con vistas directas a las cúpulas de Bibi-Khanym',
      zh: '采光充沛的二楼全玻璃露台，直面比比哈努姆清真寺蔚蓝穹顶',
    },
  },
  {
    id: 'interior-grand-banquet-hall',
    src: '/assets/aistudio/image_d4e1b75b.png',
    perspective: 'interior',
    featured: true,
    title: {
      uz: 'Tantanali banket zali',
      ru: 'Торжественный банкетный зал',
      en: 'Grand Banquet Hall',
      es: 'Gran salón de banquetes',
      zh: '典雅宴会大厅',
    },
    caption: {
      uz: 'Oilaviy tantanalar, korporativ kechalar va turistik guruhlar uchun bezatilgan asosiy zal',
      ru: 'Основной зал с самаркандской росписью потолка для банкетов, юбилеев и корпоративных ужинов',
      en: 'Main Samarkand-ceiling dining hall dressed for family banquets and corporate dinners',
      es: 'Salón principal con techo artesanal preparado para banquetes familiares y cenas de empresa',
      zh: '饰以撒马尔罕彩绘穹顶的主宴会厅，适合家庭庆典与团队盛宴',
    },
  },
  {
    id: 'dishes-mangal-platters',
    src: '/assets/aistudio/image_98a31094.png',
    perspective: 'dishes',
    featured: true,
    title: {
      uz: 'Cho‘g‘da pishgan mangal laganlari',
      ru: 'Ассорти с мангала на деревянных подносах',
      en: 'Charcoal Mangal Platter Service',
      es: 'Bandejas de mangal al carbón',
      zh: '炭火现烤肉串拼盘',
    },
    caption: {
      uz: 'Oshpazlarimiz tomonidan issiq ko‘mirdan to‘g‘ri yog‘och laganlarda tortiladigan shashlik va kaboblar',
      ru: 'Свежеприготовленные на углях шашлыки и люля-кебабы в фирменной подаче с печёным картофелем',
      en: 'Freshly grilled lula kebabs and shashlik plated hot off the coals with roasted baby potatoes',
      es: 'Brochetas y kebabs recién salidos de las brasas servidos con patatas doradas y verduras frescas',
      zh: '炭火刚出炉的鲜嫩烤串与烤土豆，以特色木盘热腾腾呈现',
    },
  },
  {
    id: 'exterior-night-bibi-courtyard',
    src: '/assets/aistudio/image_fa986dba.png',
    perspective: 'exterior',
    title: {
      uz: 'Tungi hovli va Bibixonim gumbazi',
      ru: 'Ночной дворик и купол Биби-Ханум',
      en: 'Night Courtyard & Bibi-Khanym Dome',
      es: 'Patio nocturno y cúpula Bibi-Khanym',
      zh: '夜色庭院与比比哈努姆穹顶',
    },
    caption: {
      uz: 'Tungi moviy chiroqlar bilan bezatilgan zina va ustidan ko‘rinib turgan ulug‘vor tarixiy gumbaz',
      ru: 'Подсвеченная вечерняя лестница и величественный ночной силуэт мечети Биби-Ханум',
      en: 'Illuminated courtyard staircase set directly beneath the glowing turquoise dome at night',
      es: 'Escalera iluminada del patio bajo la imponente silueta nocturna de Bibi-Khanym',
      zh: '夜色灯光阶梯之上，比比哈努姆清真寺蔚蓝穹顶庄严矗立',
    },
  },
  {
    id: 'guest-romantic-terrace',
    src: '/assets/aistudio/image_0bf42ab0.png',
    perspective: 'guest_view',
    title: {
      uz: 'Bibixonim fonidagi romantik tushlik',
      ru: 'Романтическая встреча с видом на Биби-Ханум',
      en: 'Romantic Dining Overlooking Bibi-Khanym',
      es: 'Encuentro romántico frente a Bibi-Khanym',
      zh: '穹顶相伴的浪漫用餐时光',
    },
    caption: {
      uz: 'Yopiq terrasa derazasi yonida Samarqandning eng go‘zal manzarasi bilan unutilmas daqiqalar',
      ru: 'Тёплые моменты наших гостей за столиком у панорамного окна с видом на исторический купол',
      en: 'Unforgettable window-side dining moments shared right beside Samarkand’s iconic turquoise dome',
      es: 'Momentos inolvidables junto al ventanal panorámico con vistas a la cúpula histórica',
      zh: '全景窗边落座，在撒马尔罕古迹美景陪伴下共度温馨时刻',
    },
  },
  {
    id: 'guest-zargaron-team',
    src: '/assets/aistudio/image_0d9d350b.png',
    perspective: 'guest_view',
    title: {
      uz: 'Zargaron mehmondo‘st jamoasi',
      ru: 'Команда гостеприимства Zargaron',
      en: 'The Zargaron Hospitality Team',
      es: 'Equipo de hospitalidad Zargaron',
      zh: 'Zargaron 专业款待团队',
    },
    caption: {
      uz: 'Har bir mehmonni samimiy tabassum va yuksak servis bilan kutib oluvchi jamoamiz',
      ru: 'Внимательный персонал в фирменной форме, создающий атмосферу подлинного восточного радушия',
      en: 'Our dedicated hospitality professionals greeting every table with warmth and precision',
      es: 'Nuestro equipo de sala recibiendo a cada invitado con calidez y atención al detalle',
      zh: '身着定制制服的专业服务团队，以细致礼遇迎接每位贵宾',
    },
  },
  {
    id: 'guest-evening-celebration',
    src: '/assets/aistudio/image_4acf5a19.png',
    perspective: 'guest_view',
    title: {
      uz: 'Kechki bayram va xushkayfiyat',
      ru: 'Праздничная атмосфера вечера',
      en: 'Joyful Evening Celebrations',
      es: 'Celebraciones llenas de alegría',
      zh: '欢聚共舞的难忘夜晚',
    },
    caption: {
      uz: 'Dunyoning turli mamlakatlaridan kelgan mehmonlarimiz Zargaron oqshomlarida quvonchli lahzalarni baham ko‘rishadi',
      ru: 'Гости со всего мира отмечают тёплые вечера, танцы и живое общение в залах Zargaron',
      en: 'Travelers and families celebrating lively Samarkand evenings beneath our carved ceilings',
      es: 'Viajeros y familias celebrando veladas inolvidables bajo nuestros techos artesanales',
      zh: '来自五湖四海的宾客在雕花穹顶下欢聚共舞，共享撒马尔罕之夜',
    },
  },
  {
    id: 'interior-panoramic-hall',
    src: '/assets/aistudio/photo_2026-12-31_01-15-10_8f0aa8fa.jpg',
    perspective: 'interior',
    featured: true,
    title: {
      uz: '2-qavat panoramali zali',
      ru: 'Панорамный зал 2-го этажа',
      en: '2nd-Floor Panoramic Dining Hall',
      es: 'Salón panorámico de la 2.ª planta',
      zh: '二楼全景宴会厅',
    },
    caption: {
      uz: 'Samarqand naqshli shift, hashamatli dasturxon va derazadan Bibi Xonim gumbazi manzarasi',
      ru: 'Резной самаркандский потолок, торжественная сервировка и вид на купол Биби-Ханум',
      en: 'Carved Samarkand ceiling, refined table settings, and direct view of the Bibi-Khanym dome',
      es: 'Techo tallado de Samarcanda, mesas vestidas con elegancia y vistas a Bibi-Khanym',
      zh: '精雕撒马尔罕穹顶、典雅餐桌布艺，窗外直望比比哈努姆清真寺圆顶',
    },
  },
  {
    id: 'exterior-night-facade',
    src: '/assets/aistudio/photo_2026-12-31_01-14-55_96323b7c.jpg',
    perspective: 'exterior',
    featured: true,
    title: {
      uz: 'Kechki yoritilgan fasad va terasa',
      ru: 'Вечерняя подсветка фасада и террасы',
      en: 'Illuminated Evening Facade & Terrace',
      es: 'Fachada iluminada y terraza nocturna',
      zh: '夜景灯光立面与二楼露台',
    },
    caption: {
      uz: 'Koshinkor arkalar, issiq oltin chiroqlar va ikkinchi qavatdagi yopiq panoramali terrasa',
      ru: 'Мозаичные арки, тёплое освещение и уютная закрытая терраса второго этажа',
      en: 'Mosaic arches, warm architectural lighting, and the glowing glass-enclosed upper terrace',
      es: 'Arcos de mosaico, iluminación cálida y luminosa terraza cerrada en la planta superior',
      zh: '马赛克拱门、暖色建筑灯光与宽敞的二层全景室内露台',
    },
  },
  {
    id: 'guest-sunset-dome',
    src: '/assets/aistudio/photo_2026-12-31_01-14-36_e6c491b4.jpg',
    perspective: 'guest_view',
    featured: true,
    title: {
      uz: 'Terasadan quyosh botishi manzarasi',
      ru: 'Закат над куполом Биби-Ханум с террасы',
      en: 'Sunset Over Bibi-Khanym Dome',
      es: 'Atardecer sobre la cúpula Bibi-Khanym',
      zh: '露台视角：比比哈努姆日落',
    },
    caption: {
      uz: 'Mehmonlarimizning sevimli kechki manzarasi — tarixiy gumbaz ustida olovli quyosh botishi',
      ru: 'Любимый вечерний вид наших гостей — закат прямо над историческим куполом',
      en: 'Our guests’ favorite golden-hour view overlooking the historic Samarkand skyline',
      es: 'La vista favorita de nuestros invitados al caer el sol sobre la silueta histórica',
      zh: '宾客最爱的日落时刻——历史穹顶在金色晚霞中熠熠生辉',
    },
  },
  {
    id: 'dish-samarkand-pilaf',
    src: '/assets/menu/samarkand-pilaf.png',
    perspective: 'dishes',
    isDishCutout: true,
    title: {
      uz: 'Samarqandcha to‘y oshi',
      ru: 'Самаркандский праздничный плов',
      en: 'Signature Samarkand Plov',
      es: 'Plov tradicional de Samarcanda',
      zh: '撒马尔罕招牌手抓饭',
    },
    caption: {
      uz: 'Sariq sabzi, no‘xat, mayiz va yumshoq mol go‘shti bilan qozonda pishirilgan klassik Samarqand oshi',
      ru: 'Классический самаркандский плов с жёлтой морковью, нутом, изюмом и нежной говядиной',
      en: 'Layered traditional Samarkand plov with yellow carrots, chickpeas, raisins, and tender beef',
      es: 'Plov tradicional preparado en capas con zanahoria amarilla, garbanzos, pasas y ternera',
      zh: '传统分层撒马尔罕手抓饭，配黄胡萝卜、鹰嘴豆、葡萄干与慢炖牛肉',
    },
  },
  {
    id: 'dish-ribeye-steak',
    src: '/assets/menu/ribeye-steak-corn.png',
    perspective: 'dishes',
    isDishCutout: true,
    title: {
      uz: 'Makkajo‘xorili Ribay steyki',
      ru: 'Стейк Рибай на гриле с кукурузой',
      en: 'Chargrilled Ribeye Steak & Corn',
      es: 'Chuletón Ribeye a la brasa con maíz',
      zh: '炭烤肋眼牛排配甜玉米',
    },
    caption: {
      uz: 'Olovda qovurilgan marmar mol go‘shti, shirin makkajo‘xori va mualliflik sousi',
      ru: 'Мраморная говядина прожарки на углях со сладкой кукурузой и фирменным соусом',
      en: 'Marbled prime beef seared over open embers with grilled sweet corn and chef’s jus',
      es: 'Ternera marmoleada a la brasa con maíz dulce asado y salsa del chef',
      zh: '明火炭烤大理石纹牛肉，配烤甜玉米与主厨秘制酱汁',
    },
  },
  {
    id: 'exterior-evening-courtyard',
    src: '/assets/aistudio/photo_2026-12-31_01-15-02_0b3d113b.jpg',
    perspective: 'exterior',
    title: {
      uz: 'Tungi hovli va kirish maydoni',
      ru: 'Вечерний дворик и входная группа',
      en: 'Evening Courtyard & Entrance',
      es: 'Patio nocturno y entrada principal',
      zh: '夜色庭院与主入口',
    },
    caption: {
      uz: 'Keng yoritilgan hovli, palma daraxtlari va oilaviy kechki ovqat uchun qulay muhit',
      ru: 'Просторный освещённый дворик, пальмы и уютная атмосфера для вечернего ужина',
      en: 'Spacious illuminated courtyard framed by palms and traditional Samarkand brickwork',
      es: 'Amplio patio iluminado con palmeras y arquitectura tradicional de ladrillo',
      zh: '宽敞明亮的庭院与棕榈树影，适合家庭与朋友晚宴聚会',
    },
  },
  {
    id: 'exterior-day-terrace',
    src: '/assets/aistudio/photo_2026-12-31_01-15-21_6dab5217.jpg',
    perspective: 'exterior',
    title: {
      uz: 'Kunduzgi 2 qavatli bino va shisha ayvon',
      ru: 'Дневной фасад и панорамная стеклянная терраса',
      en: 'Daytime Facade & Panoramic Glass Terrace',
      es: 'Fachada diurna y terraza acristalada',
      zh: '日间双层建筑与全景玻璃露台',
    },
    caption: {
      uz: 'Panoramali oynalar bilan jihozlangan 2-qavat zali hamda keng zina',
      ru: 'Двухэтажное здание Zargaron с панорамным остеклением и просторной лестницей',
      en: 'Two-story Zargaron residence featuring panoramic terrace glass and grand stairs',
      es: 'Edificio de dos plantas con cristalera panorámica y amplia escalera de acceso',
      zh: '两层Zargaron建筑外观，配全景玻璃露台与宽阔阶梯',
    },
  },
  {
    id: 'dish-san-sebastian',
    src: '/assets/menu/cheesecake-san-sebastian.png',
    perspective: 'dishes',
    isDishCutout: true,
    title: {
      uz: '«San-Sebastyan» chizkeyki',
      ru: 'Чизкейк «Сан-Себастьян» с шоколадом',
      en: 'San Sebastián Cheesecake',
      es: 'Tarta de queso San Sebastián',
      zh: '巴斯克焦糖芝士蛋糕',
    },
    caption: {
      uz: 'Mayin qaymoqli krem-chiz, karamellashgan qobiq va issiq shokolad sousi',
      ru: 'Нежный сливочный чизкейк с карамельной корочкой и тёплым бельгийским шоколадом',
      en: 'Velvety caramelized Basque cheesecake served with warm dark chocolate glaze',
      es: 'Tarta vasca cremosa de superficie caramelizada servida con chocolate caliente',
      zh: '丝滑焦糖巴斯克芝士蛋糕，淋上温热黑巧克力酱',
    },
  },
  {
    id: 'dish-kazan-kebab',
    src: '/assets/menu/kazan-kebab-lamb.png',
    perspective: 'dishes',
    isDishCutout: true,
    title: {
      uz: 'Qo‘y go‘shtli qozon kabob',
      ru: 'Казан-кебаб из баранины',
      en: 'Lamb Kazan Kebab',
      es: 'Kazan Kebab de cordero',
      zh: '羊肉铁锅烤肉（卡赞烤肉）',
    },
    caption: {
      uz: 'Qozonda tillarang qilib qovurilgan qo‘y qovurg‘alari, qarsildoq kartoshka va piyoz',
      ru: 'Томлёная баранина в казане с румяным картофелем и маринованным луком',
      en: 'Slow-braised lamb seared in cast iron with golden baby potatoes and fresh herbs',
      es: 'Cordero estofado al caldero con patatas doradas y cebolla fresca',
      zh: '铸铁大锅慢煎鲜嫩羊排，配金黄小土豆与鲜洋葱',
    },
  },
  {
    id: 'exterior-bibi-portal',
    src: '/assets/aistudio/photo_2026-12-31_01-15-17_4e108db9.jpg',
    perspective: 'exterior',
    title: {
      uz: 'Bibi Xonim masjidi fonidagi kirish arkasi',
      ru: 'Входной портал на фоне мечети Биби-Ханум',
      en: 'Entrance Arch Facing Bibi-Khanym',
      es: 'Arco de entrada frente a Bibi-Khanym',
      zh: '背靠比比哈努姆清真寺的入口拱门',
    },
    caption: {
      uz: 'Samarqandning eng mashhur obidasidan bir necha qadam masofada joylashgan kirish qismi',
      ru: 'Вход в ресторан в нескольких шагах от главной жемчужины Самарканда',
      en: 'Welcoming portal just steps away from Samarkand’s iconic mosque dome',
      es: 'Acceso principal a pocos pasos de la icónica cúpula de Samarcanda',
      zh: '距离撒马尔罕标志性清真寺圆顶仅数步之遥的迎宾大门',
    },
  },
  {
    id: 'guest-photozone-welcome',
    src: '/assets/aistudio/photo_2026-12-31_01-15-06_4d44f188.jpg',
    perspective: 'guest_view',
    title: {
      uz: 'Zargaron kirish fotozonasi',
      ru: 'Фирменная фотозона у входа Zargaron',
      en: 'Zargaron Welcome Photozone',
      es: 'Zona de fotos en la entrada de Zargaron',
      zh: 'Zargaron 迎宾打卡墙',
    },
    caption: {
      uz: 'Gullarga burkangan va kechki chiroqlar bilan bezatilgan esdalik suratlar burchagi',
      ru: 'Украшенный цветами и огнями уголок для памятных фотографий гостей',
      en: 'Floral-framed golden-lit backdrop where guests capture memories of Samarkand',
      es: 'Rincón floral iluminado donde nuestros huéspedes capturan recuerdos de su visita',
      zh: '鲜花与暖灯点缀的专属拍照区，记录您的撒马尔罕美好回忆',
    },
  },
  {
    id: 'guest-carved-doors',
    src: '/assets/aistudio/photo_2026-12-31_01-14-51_b6241d17.jpg',
    perspective: 'interior',
    title: {
      uz: 'O‘ymakor yog‘och darvoza va koshin bezaklari',
      ru: 'Резные деревянные двери и самаркандская майолика',
      en: 'Hand-Carved Doors & Samarkand Tilework',
      es: 'Puertas talladas a mano y azulejos tradicionales',
      zh: '手工木雕大门与传统蓝釉瓷砖',
    },
    caption: {
      uz: 'Samarqand ustalari qo‘li bilan ishlangan sharqona yog‘och o‘ymakorligi va moviy naqshlar',
      ru: 'Тонкая ручная резьба по дереву и синяя мозаика от самаркандских мастеров',
      en: 'Intricate hand-carved timber doors framed by classic Samarkand tilework',
      es: 'Puertas de madera tallada artesanalmente enmarcadas en cerámica de Samarcanda',
      zh: '撒马尔罕匠人手雕木门与经典釉面瓷砖相映成趣',
    },
  },
  {
    id: 'guest-silk-road-mural',
    src: '/assets/aistudio/photo_2026-12-31_01-14-58_821c1611.jpg',
    perspective: 'guest_view',
    title: {
      uz: 'Buyuk Ipak yo‘li hovli panno bezagi',
      ru: 'Вечернее панно «Великий Шёлковый путь»',
      en: 'Evening Silk Road Courtyard Mural',
      es: 'Mural nocturno de la Ruta de la Seda',
      zh: '丝绸之路夜景壁画庭院',
    },
    caption: {
      uz: 'Karvonlar va Sharq me’morchiligi aks etgan tungi yoritilgan hovli devoriy surati',
      ru: 'Атмосферная роспись каравана Великого Шёлкового пути в вечерней подсветке',
      en: 'Illuminated Silk Road caravan artwork welcoming travelers from around the world',
      es: 'Mural iluminado de caravanas de la Ruta de la Seda que da la bienvenida a viajeros',
      zh: '灯光映照下的丝路驼队壁画，热情迎候来自世界各地的贵宾',
    },
  },
  {
    id: 'interior-winter-enclosed-terrace',
    src: '/assets/aistudio/image_47e3d8fa.png',
    perspective: 'interior',
    title: {
      uz: 'Qishki Samarqand va issiq yopiq terrasa',
      ru: 'Зимний Самарканд из тёплой закрытой террасы',
      en: 'Four-Season Enclosed Terrace in Winter',
      es: 'Terraza acristalada en invierno frente a Bibi-Khanym',
      zh: '冬日暖阳中的全景玻璃室内露台',
    },
    caption: {
      uz: 'Yopiq panoramali terrasa yilning barcha fasllarida — yozgi jaziramada ham, qishki qorda ham qulay',
      ru: 'Закрытая остеклённая терраса дарит уют и вид на Биби-Ханум круглый год — и летом, и снежной зимой',
      en: 'Our climate-controlled glass-enclosed terrace offers warmth and Bibi-Khanym views in every season',
      es: 'Nuestra terraza acristalada climatizada ofrece calidez y vistas a Bibi-Khanym las cuatro estaciones',
      zh: '恒温全景玻璃室内露台，无论盛夏还是飞雪冬日，皆可舒适远眺比比哈努姆清真寺',
    },
  },
  {
    id: 'dishes-ribeye-bibi-view',
    src: '/assets/aistudio/image_cab0bc31.png',
    perspective: 'dishes',
    title: {
      uz: 'Bibixonim fonida mualliflik steyki va ko‘zacha sho‘rva',
      ru: 'Стейк и шурпа в горшочке с видом на Биби-Ханум',
      en: 'Signature Steak & Clay-Pot Soup Facing Bibi-Khanym',
      es: 'Corte a la brasa y sopa tradicional frente a Bibi-Khanym',
      zh: '穹顶相伴的招牌炭烤牛排与陶罐炖汤',
    },
    caption: {
      uz: 'Yuqori qavatdagi yopiq terrasada issiq steyk va sopol ko‘zacha sho‘rvadan bahramand bo‘ling',
      ru: 'Фирменный стейк на гриле и традиционный суп в горшочке у панорамного окна Zargaron',
      en: 'Chargrilled steak and traditional clay-pot soup served beside our panoramic Bibi-Khanym windows',
      es: 'Chuletón a la brasa y sopa tradicional en vasija servidos junto al ventanal panorámico',
      zh: '在二楼全景窗边品尝现烤牛排与地道陶罐汤，尽赏古迹风光',
    },
  },
];

export const INITIAL_GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'Dilnoza Karimova',
    origin: 'Toshkent',
    rating: 5,
    comment:
      'Ikkinchi qavatdagi panoramali zaldan Bibi Xonim gumbazi juda chiroyli ko‘rinadi. Samarqand oshi va qo‘y go‘shtli qozon kabob mazasi og‘izda qoladi, xizmat ko‘rsatish esa juda samimiy.',
    date: '2026-12-18',
    lang: 'uz',
  },
  {
    id: 'rev-2',
    author: 'Алексей Морозов',
    origin: 'Москва',
    rating: 5,
    comment:
      'Потрясающий ужин на закате! Заказывали стейк рибай, салат с хрустящими баклажанами и чизкейк Сан-Себастьян — всё подали горячим и очень красиво. Обязательно вернёмся в Zargaron.',
    date: '2026-12-12',
    lang: 'ru',
  },
  {
    id: 'rev-3',
    author: 'Carlos Mendoza',
    origin: 'Madrid',
    rating: 5,
    comment:
      'Una joya en Samarcanda. El menú en español nos ayudó muchísimo, el shashlik de cordero estaba espectacular y las vistas al atardecer desde la terraza son inolvidables.',
    date: '2026-12-05',
    lang: 'es',
  },
  {
    id: 'rev-4',
    author: 'Lin Wei (林伟)',
    origin: 'Shanghai',
    rating: 5,
    comment:
      '就在比比哈努姆清真寺旁边，二楼全景大厅非常大气。手抓饭、烤肉和焦糖巴斯克芝士蛋糕都很惊艳，中文菜单点餐非常方便！',
    date: '2026-11-29',
    lang: 'zh',
  },
];
