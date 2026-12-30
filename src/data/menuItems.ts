import type { MenuItem } from '../types/restaurant';

export const MENU_ITEMS: MenuItem[] = [
  // 1. Milliy taomlar (National Dishes)
  {
    id: 'samarqand-oshi',
    category: 'national',
    signature: true,
    name: {
      uz: 'Samarqand zig‘ir oshi',
      ru: 'Самаркандский плов на зигирном масле',
      en: 'Samarkand Zigir Plov',
    },
    ingredients: {
      uz: 'Sariq sabzi, yumshoq qo‘y go‘shti, alanga guruchi, no‘xat, mayiz, bedana tuxumi, anor donachalari',
      ru: 'Жёлтая морковь, томлёная баранина, рис аланга, нут, изюм, перепелиное яйцо, зёрна граната',
      en: 'Yellow carrots, slow-braised lamb, Alanga rice, chickpeas, raisins, quail egg, pomegranate jewels',
    },
    portion: { uz: '380 g', ru: '380 г', en: '380 g' },
    priceUzs: 85000,
    image: '/src/assets/images/dish_samarkand_plov_1798656496194.jpg',
    artworkKey: 'plov',
  },
  {
    id: 'qozon-kabob-samarqand',
    category: 'national',
    name: {
      uz: 'Zargaron qozon kabobi',
      ru: 'Казан-кебаб «Заргарон»',
      en: 'Zargaron Kazan Kebab',
    },
    ingredients: {
      uz: 'Qovurilgan qo‘y qovurg‘asi, tillarang kartoshka, zira, sarimsoq, yangi ko‘katlar va piyoz',
      ru: 'Обжаренные бараньи рёбрышки, золотистый картофель, зира, чеснок, свежая зелень и лук',
      en: 'Pan-seared lamb ribs, golden baby potatoes, cumin, garlic, fresh herbs, marinated onion',
    },
    portion: { uz: '420 g', ru: '420 г', en: '420 g' },
    priceUzs: 125000,
    artworkKey: 'plov',
  },
  {
    id: 'tugma-manti',
    category: 'national',
    name: {
      uz: 'Qo‘lda tugilgan manti (5 dona)',
      ru: 'Манты ручной лепки (5 шт.)',
      en: 'Hand-Folded Steamed Manti (5 pcs)',
    },
    ingredients: {
      uz: 'Yupqa xamir, mayda to‘g‘ralgan mol go‘shti, shirin piyoz, qora murch, suzma qaylasi',
      ru: 'Тонкое тесто, рубленая говядина, сладкий лук, чёрный перец, соус из сузьмы',
      en: 'Delicate hand-rolled dough, diced beef, sweet onion, cracked black pepper, strained yogurt dip',
    },
    portion: { uz: '340 g', ru: '340 г', en: '340 g' },
    priceUzs: 68000,
    artworkKey: 'manti',
  },
  {
    id: 'uygur-lagmon',
    category: 'national',
    name: {
      uz: 'Qo‘lda cho‘zilgan lag‘mon',
      ru: 'Лагман ручной тяжки',
      en: 'Hand-Pulled Samarkand Lagman',
    },
    ingredients: {
      uz: 'Yangi cho‘zilgan ugra, mol go‘shti, bolgar qalampiri, selderey, pomidor va sharq ziravorlari',
      ru: 'Свежая тянутая лапша, говядина, болгарский перец, сельдерей, томаты и восточные специи',
      en: 'Fresh hand-pulled noodles, tender beef, bell peppers, celery, vine tomatoes, aromatic spices',
    },
    portion: { uz: '400 g', ru: '400 г', en: '400 g' },
    priceUzs: 72000,
    artworkKey: 'lagman',
  },

  // 2. Yevropa taomlari (European Dishes)
  {
    id: 'ribeye-steak',
    category: 'european',
    signature: true,
    name: {
      uz: 'Ribay steyki (Medium Rare)',
      ru: 'Стейк Рибай (Medium Rare)',
      en: 'Chargrilled Ribeye Steak',
    },
    ingredients: {
      uz: 'Marmar mol go‘shti, rozmarinli sariyog‘, gril sparja, pishirilgan sarimsoq, demi-glas qaylasi',
      ru: 'Мраморная говядина, сливочное масло с розмарином, спаржа на гриле, печёный чеснок, соус демиглас',
      en: 'Marbled beef ribeye, rosemary herb butter, charred asparagus, roasted garlic, demi-glace',
    },
    portion: { uz: '350 g', ru: '350 г', en: '350 g' },
    priceUzs: 245000,
    image: '/src/assets/images/dish_european_steak_1798656496303.jpg',
    artworkKey: 'steak',
  },
  {
    id: 'losos-file',
    category: 'european',
    name: {
      uz: 'Qaymoqli qayla bilan losos filesi',
      ru: 'Филе лосося в сливочном соусе',
      en: 'Pan-Seared Salmon Fillet',
    },
    ingredients: {
      uz: 'Norvegiya lososi, limon-qaymoqli qayla, brokkoli, cheri pomidorlari va mikrokok‘atlar',
      ru: 'Норвежский лосось, сливочно-лимонный соус, брокколи, томаты черри и микрозелень',
      en: 'Norwegian salmon, lemon-cream velouté, steamed broccoli, cherry tomatoes, microgreens',
    },
    portion: { uz: '290 g', ru: '290 г', en: '290 g' },
    priceUzs: 195000,
    artworkKey: 'salmon',
  },
  {
    id: 'fettuccine-truffle',
    category: 'european',
    name: {
      uz: 'Qo‘ziqorinli va parmezanli fettuchini',
      ru: 'Феттуччине с лесными грибами и пармезаном',
      en: 'Wild Mushroom & Parmesan Fettuccine',
    },
    ingredients: {
      uz: 'Italiya pastasi, shampinyon va o‘rmon qo‘ziqorinlari, qaymoq, 24 oylik parmezan, timyan',
      ru: 'Итальянская паста, шампиньоны и лесные грибы, сливки, пармезан 24 мес., тимьян',
      en: 'Artisan fettuccine, wild mushrooms, rich cream sauce, aged Parmesan, fresh thyme',
    },
    portion: { uz: '310 g', ru: '310 г', en: '310 g' },
    priceUzs: 98000,
    artworkKey: 'pasta',
  },

  // 3. Shashliklar (Shashlik / Charcoal Grill)
  {
    id: 'qoy-goshti-shashlik',
    category: 'shashlik',
    signature: true,
    name: {
      uz: 'Samarqand qo‘y go‘shti shashlik',
      ru: 'Самаркандский шашлык из баранины',
      en: 'Samarkand Lamb Charcoal Shashlik',
    },
    ingredients: {
      uz: 'O‘rik cho‘g‘ida pishgan qo‘y go‘shti, sumaxli qizil piyoz, gril pomidor va tandir noni',
      ru: 'Баранина на углях урюка, красный лук с сумахом, томаты гриль и самаркандская лепёшка',
      en: 'Apricot-wood grilled lamb, sumac red onion rings, charred tomatoes, warm tandoor bread',
    },
    portion: { uz: '220 g', ru: '220 г', en: '220 g' },
    priceUzs: 64000,
    image: '/src/assets/images/dish_shashlik_platter_1798656494175.jpg',
    artworkKey: 'shashlik',
  },
  {
    id: 'qiyma-shashlik',
    category: 'shashlik',
    name: {
      uz: 'Zargaron qiyma shashlik',
      ru: 'Люля-кебаб «Заргарон»',
      en: 'Zargaron Minced Lyulya Kebab',
    },
    ingredients: {
      uz: 'Sersuv mol va qo‘y go‘shti qiymasi, kashnich urug‘i, lavash, tomatli o‘tkir qayla',
      ru: 'Сочный фарш из говядины и баранины, кориандр, тонкий лаваш, томатный соус',
      en: 'Juicy spiced beef and lamb mince, ground coriander, warm flatbread, roasted tomato relish',
    },
    portion: { uz: '190 g', ru: '190 г', en: '190 g' },
    priceUzs: 48000,
    artworkKey: 'lyulya',
  },
  {
    id: 'tovuq-shashlik',
    category: 'shashlik',
    name: {
      uz: 'Ziravorli tovuq shashlik',
      ru: 'Куриный шашлык в пряном маринаде',
      en: 'Spiced Chicken Shashlik',
    },
    ingredients: {
      uz: 'Qatiq va za’faronda marinadlangan tovuq filesi, limon bo‘lagi, ko‘katlar',
      ru: 'Куриное филе в маринаде из кефира и шафрана, долька лимона, свежая зелень',
      en: 'Saffron and yogurt marinated chicken thigh, fresh lemon wedge, garden herbs',
    },
    portion: { uz: '200 g', ru: '200 г', en: '200 g' },
    priceUzs: 44000,
    artworkKey: 'chicken_grill',
  },

  // 4. Salatlar (Salads)
  {
    id: 'achichuk-salati',
    category: 'salads',
    signature: true,
    name: {
      uz: 'Samarqand achichuk salati',
      ru: 'Самаркандский салат Ачичук',
      en: 'Heirloom Samarkand Achichuk',
    },
    ingredients: {
      uz: 'Yupqa to‘g‘ralgan qizil va sariq pomidorlar, shirin oq piyoz, yangi rayhon, achchiq qalampir',
      ru: 'Тонко нарезанные красные и жёлтые томаты, сладкий белый лук, свежий базилик, чили',
      en: 'Paper-thin red and yellow heirloom tomatoes, sweet white onion, fresh basil, green chili',
    },
    portion: { uz: '240 g', ru: '240 г', en: '240 g' },
    priceUzs: 36000,
    image: '/src/assets/images/dish_salad_achichuk_1798656497325.jpg',
    artworkKey: 'achichuk',
  },
  {
    id: 'tsezar-tovuqli',
    category: 'salads',
    name: {
      uz: 'Gril tovuqli Tsezar salati',
      ru: 'Салат Цезарь с курицей гриль',
      en: 'Grilled Chicken Caesar Salad',
    },
    ingredients: {
      uz: 'Aysberg va romen barglari, gril tovuq, cheri pomidor, parmezan, uy quritilgan noni, anshousli qayla',
      ru: 'Салат романо и айсберг, курица гриль, томаты черри, пармезан, хрустящие крутоны, соус Цезарь',
      en: 'Crisp romaine, chargrilled chicken, cherry tomatoes, shaved Parmesan, house croutons, Caesar dressing',
    },
    portion: { uz: '270 g', ru: '270 г', en: '270 g' },
    priceUzs: 68000,
    artworkKey: 'caesar',
  },
  {
    id: 'yunoncha-salat',
    category: 'salads',
    name: {
      uz: 'Zaytun moyli Yunoncha salat',
      ru: 'Греческий салат с сыром Фета',
      en: 'Classic Greek Salad',
    },
    ingredients: {
      uz: 'Feta pishlog‘i, Kalamata zaytunlari, bodring, pomidor, qizil piyoz, oregano va sovuq zaytun moyi',
      ru: 'Сыр фета, оливки каламата, огурцы, томаты, красный лук, орегано и оливковое масло',
      en: 'Creamy feta cheese, Kalamata olives, crisp cucumber, tomatoes, red onion, oregano, extra-virgin olive oil',
    },
    portion: { uz: '260 g', ru: '260 г', en: '260 g' },
    priceUzs: 58000,
    artworkKey: 'greek',
  },

  // 5. Ichimliklar (Drinks)
  {
    id: 'kok-choy-zargaron',
    category: 'drinks',
    signature: true,
    name: {
      uz: 'Samarqand ko‘k choyi (choynak)',
      ru: 'Самаркандский зелёный чай (чайник)',
      en: 'Samarkand Green Tea Service (Pot)',
    },
    ingredients: {
      uz: '95-raqamli oliy navli ko‘k choy, limon bo‘laklari, yalpiz va tog‘ o‘tlari',
      ru: 'Отборный зелёный чай №95, дольки лимона, свежая мята и горные травы',
      en: 'Fine No. 95 loose-leaf green tea steeped with fresh mint, lemon, and mountain herbs',
    },
    portion: { uz: '700 ml', ru: '700 мл', en: '700 ml' },
    priceUzs: 24000,
    image: '/src/assets/images/dish_oriental_tea_sweets_1798656498316.jpg',
    imagePosition: 'object-left',
    artworkKey: 'tea',
  },
  {
    id: 'anor-sharbati',
    category: 'drinks',
    name: {
      uz: 'Yangi siqilgan anor sharbati',
      ru: 'Свежевыжатый гранатовый сок',
      en: 'Freshly Pressed Pomegranate Juice',
    },
    ingredients: {
      uz: '100% tabiiy Surxondaryo shirin anorlaridan tayyorlangan yangi sharbat',
      ru: '100% натуральный сок из сладкого узбекского граната без добавления сахара',
      en: '100% pure cold-pressed Uzbek ruby pomegranates with zero added sugar',
    },
    portion: { uz: '300 ml', ru: '300 мл', en: '300 ml' },
    priceUzs: 45000,
    artworkKey: 'pomegranate',
  },
  {
    id: 'sitrus-limonad',
    category: 'drinks',
    name: {
      uz: 'Reyxon va tarxunli uy limonadi',
      ru: 'Домашний лимонад с тархуном и базиликом',
      en: 'Tarragon & Basil House Lemonade',
    },
    ingredients: {
      uz: 'Yangi tarxun, qizil rayhon, laym, shakar qiyomi va gazlangan tog‘ suvi',
      ru: 'Свежий тархун, фиолетовый базилик, лайм, тростниковый сироп и газированная вода',
      en: 'Fresh tarragon, purple basil, zesty lime, light cane syrup, sparkling spring water',
    },
    portion: { uz: '1000 ml', ru: '1000 мл', en: '1000 ml' },
    priceUzs: 54000,
    artworkKey: 'lemonade',
  },

  // 6. Desertlar (Desserts)
  {
    id: 'sharq-shirinliklari',
    category: 'desserts',
    signature: true,
    name: {
      uz: 'Zargaron sharq shirinliklari to‘plami',
      ru: 'Восточное ассорти «Заргарон»',
      en: 'Zargaron Oriental Sweets Platter',
    },
    ingredients: {
      uz: 'Pista va yong‘oqli paxlava, asalli chak-chak, Samarqand pistali holvasi',
      ru: 'Медовая пахлава с фисташкой и грецким орехом, чак-чак, самаркандская халва',
      en: 'Honey walnut & pistachio baklava, crisp golden chak-chak, artisan Samarkand pistachio halva',
    },
    portion: { uz: '280 g', ru: '280 г', en: '280 g' },
    priceUzs: 78000,
    image: '/src/assets/images/dish_oriental_tea_sweets_1798656498316.jpg',
    imagePosition: 'object-right',
    artworkKey: 'baklava',
  },
  {
    id: 'asalli-chak-chak',
    category: 'desserts',
    name: {
      uz: 'Tog‘ asali va bodomli chak-chak',
      ru: 'Чак-чак с горным мёдом и миндалём',
      en: 'Mountain Honey & Almond Chak-Chak',
    },
    ingredients: {
      uz: 'Qarsildoq xamir tayoqchalari, tabiiy tog‘ asali, qovurilgan bodom va pista',
      ru: 'Хрустящее медовое тесто, натуральный горный мёд, обжаренный миндаль и фисташки',
      en: 'Crisp golden pastry ribbons glazed in wild mountain honey with toasted almonds',
    },
    portion: { uz: '160 g', ru: '160 г', en: '160 g' },
    priceUzs: 42000,
    artworkKey: 'chakchak',
  },
  {
    id: 'samarqand-holva-tiramisu',
    category: 'desserts',
    name: {
      uz: 'Pistali Samarqand holvasi',
      ru: 'Фисташковая самаркандская халва',
      en: 'Samarkand Pistachio Halva',
    },
    ingredients: {
      uz: 'Qaymoqli sutli holva, yashil pista, yong‘oq va kardamon hidi',
      ru: 'Нежная молочная халва, зелёные фисташки, грецкий орех и тонкий аромат кардамона',
      en: 'Silky milk halva studded with green pistachios, walnuts, and subtle cardamom',
    },
    portion: { uz: '150 g', ru: '150 г', en: '150 g' },
    priceUzs: 46000,
    artworkKey: 'halva',
  },
];
