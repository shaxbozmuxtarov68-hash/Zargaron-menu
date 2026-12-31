import type { GalleryPhoto, GuestReview, LocalizedText } from '../types/restaurant';

export interface HeroSlide {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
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
    id: 'slide-panoramic-hall',
    src: '/assets/aistudio/photo_2026-12-31_01-15-10_8f0aa8fa.jpg',
    alt: {
      uz: 'Zargaron 2-qavat panoramali zali',
      ru: 'Панорамный зал 2-го этажа Zargaron',
      en: 'Zargaron 2nd-floor panoramic dining hall',
      es: 'Salón panorámico de Zargaron',
      zh: 'Zargaron 二楼全景大厅',
    },
    caption: {
      uz: '2-qavat panoramali zali',
      ru: 'Панорамный зал 2-го этажа',
      en: '2nd-Floor Panoramic Hall',
      es: 'Salón Panorámico 2.ª Planta',
      zh: '二楼全景宴会厅',
    },
  },
  {
    id: 'slide-evening-facade',
    src: '/assets/aistudio/photo_2026-12-31_01-14-55_96323b7c.jpg',
    alt: {
      uz: 'Zargaron kechki yoritilgan fasadi va terasasi',
      ru: 'Вечерний фасад и терраса ресторана Zargaron',
      en: 'Illuminated evening facade and terrace of Zargaron',
      es: 'Fachada iluminada y terraza nocturna de Zargaron',
      zh: 'Zargaron 夜景建筑立面与露台',
    },
    caption: {
      uz: 'Kechki fasad va terasa',
      ru: 'Вечерний фасад и терраса',
      en: 'Evening Facade & Terrace',
      es: 'Fachada y Terraza Nocturna',
      zh: '夜景立面与露台',
    },
  },
  {
    id: 'slide-sunset-dome',
    src: '/assets/aistudio/photo_2026-12-31_01-14-36_e6c491b4.jpg',
    alt: {
      uz: 'Terasadan Bibi Xonim gumbazi ustida quyosh botishi',
      ru: 'Закат над куполом Биби-Ханум с террасы Zargaron',
      en: 'Sunset over Bibi-Khanym dome from Zargaron terrace',
      es: 'Atardecer sobre Bibi-Khanym desde la terraza Zargaron',
      zh: '露台视角：比比哈努姆清真寺日落',
    },
    caption: {
      uz: 'Bibi Xonim quyosh botishi manzarasi',
      ru: 'Закат над куполом Биби-Ханум',
      en: 'Sunset Over Bibi-Khanym',
      es: 'Atardecer en Bibi-Khanym',
      zh: '比比哈努姆落日美景',
    },
  },
  {
    id: 'slide-evening-courtyard',
    src: '/assets/aistudio/photo_2026-12-31_01-15-02_0b3d113b.jpg',
    alt: {
      uz: 'Zargaron tungi hovli va kirish maydoni',
      ru: 'Вечерний дворик ресторана Zargaron',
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

export const PAGE_BANNER_SLIDES = {
  menu: [HERO_SLIDES[0], HERO_SLIDES[3], HERO_SLIDES[2]],
  about: [SLIDE_BIBI_PORTAL, SLIDE_CARVED_DOORS, SLIDE_SILK_ROAD],
  banquets: [SLIDE_DAY_TERRACE, HERO_SLIDES[0], HERO_SLIDES[1]],
  gallery: [HERO_SLIDES[2], SLIDE_PHOTOZONE, SLIDE_SILK_ROAD],
  contacts: [HERO_SLIDES[1], HERO_SLIDES[3], SLIDE_BIBI_PORTAL],
} as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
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
      uz: 'Koshinkor arkalar, issiq oltin chiroqlar va ikkinchi qavatdagi ochiq ayvon',
      ru: 'Мозаичные арки, тёплое освещение и просторная терраса второго этажа',
      en: 'Mosaic arches, warm architectural lighting, and the glowing upper-floor terrace',
      es: 'Arcos de mosaico, iluminación cálida y amplia terraza superior',
      zh: '马赛克拱门、暖色建筑灯光与宽敞的二层观景露台',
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
