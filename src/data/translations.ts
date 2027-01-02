import type {
  DishCategoryId,
  GalleryPerspective,
  Language,
  MenuSectionGroupId,
} from '../types/restaurant';

export interface AboutStatItem {
  value: string;
  label: string;
}

export interface HallShowcaseItem {
  id: string;
  name: string;
  capacity: string;
  description: string;
  image: string;
}

export interface PhilosophyPillar {
  number: string;
  title: string;
  description: string;
}

export interface BanquetPackage {
  id: string;
  tier: string;
  title: string;
  guests: string;
  priceHint: string;
  description: string;
  highlights: string[];
}

export interface TranslationBundle {
  code: Language;
  label: string;
  nativeName: string;
  currency: string;
  nav: {
    home: string;
    menu: string;
    about: string;
    banquets: string;
    gallery: string;
    contacts: string;
    reserveCta: string;
    favoritesLabel: string;
    languageLabel: string;
    mobileMenuOpen: string;
    mobileMenuClose: string;
    viewAllMenu: string;
  };
  menuGroups: Record<MenuSectionGroupId, string>;
  dishBadges: Record<DishCategoryId, string>;
  home: {
    heroKicker: string;
    heroTitleLeading: string;
    heroTitleItalic: string;
    heroTitleTrailing: string;
    heroSubtitle: string;
    animatedHero: {
      badgeText: string;
      staticTitle: string;
      rotatingTitles: string[];
      subtitle: string;
    };
    reserveButton: string;
    menuButton: string;
    philosophyKicker: string;
    philosophyTitleLeading: string;
    philosophyTitleItalic: string;
    philosophyBody1: string;
    philosophyBody2: string;
    philosophyLink: string;
    signatureKicker: string;
    signatureTitleLeading: string;
    signatureTitleItalic: string;
    signatureSubtitle: string;
    signatureViewAll: string;
    banquetKicker: string;
    banquetTitleLeading: string;
    banquetTitleItalic: string;
    banquetSubtitle: string;
    banquetButton: string;
    reviewsKicker: string;
    reviewsTitleLeading: string;
    reviewsTitleItalic: string;
    reviewsSubtitle: string;
    reviewsViewAll: string;
  };
  menuPage: {
    kicker: string;
    titleLeading: string;
    titleItalic: string;
    subtitle: string;
    serviceNotice: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearch: string;
    dishesCount: (count: number) => string;
    signatureLabel: string;
    addToFavorites: string;
    removeFromFavorites: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
  };
  favorites: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDescription: string;
    exploreMenu: string;
    itemsCount: (count: number) => string;
    subtotalLabel: string;
    serviceChargeLabel: string;
    estimatedTotalLabel: string;
    infoNote: string;
    reserveWithDishes: string;
    clearAll: string;
    removeItem: string;
    closeDrawer: string;
    notePrefix: string;
  };
  aboutPage: {
    kicker: string;
    titleLeading: string;
    titleItalic: string;
    subtitle: string;
    storyKicker: string;
    storyTitle: string;
    storyParagraphs: string[];
    stats: AboutStatItem[];
    hallsKicker: string;
    hallsTitleLeading: string;
    hallsTitleItalic: string;
    halls: HallShowcaseItem[];
    kitchenKicker: string;
    kitchenTitleLeading: string;
    kitchenTitleItalic: string;
    kitchenPillars: PhilosophyPillar[];
    ctaTitle: string;
    ctaReserve: string;
    ctaMenu: string;
  };
  banquetsPage: {
    kicker: string;
    titleLeading: string;
    titleItalic: string;
    subtitle: string;
    formatsKicker: string;
    formatsTitleLeading: string;
    formatsTitleItalic: string;
    packages: BanquetPackage[];
    tourKicker: string;
    tourTitle: string;
    tourDescription: string;
    tourAdvantages: string[];
    hallsKicker: string;
    hallsTitle: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    prefillNote: string;
  };
  galleryPage: {
    kicker: string;
    titleLeading: string;
    titleItalic: string;
    subtitle: string;
    fanKicker: string;
    fanTitleLeading: string;
    fanTitleItalic: string;
    fanHint: string;
    photosCount: (count: number) => string;
    filters: Record<GalleryPerspective, string>;
    openPhoto: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
    reviewsKicker: string;
    reviewsTitleLeading: string;
    reviewsTitleItalic: string;
    reviewsSubtitle: string;
    averageRatingLabel: string;
    reviewsCount: (count: number) => string;
    formTitle: string;
    formSubtitle: string;
    authorLabel: string;
    authorPlaceholder: string;
    originLabel: string;
    originPlaceholder: string;
    ratingLabel: string;
    starAria: (n: number) => string;
    commentLabel: string;
    commentPlaceholder: string;
    submitButton: string;
    successMessage: string;
    errors: {
      authorRequired: string;
      authorTooShort: string;
      commentRequired: string;
      commentTooShort: string;
    };
  };
  contactsPage: {
    kicker: string;
    titleLeading: string;
    titleItalic: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    socialsLabel: string;
    mapsLabel: string;
    mapLocation: string;
    mapSubtitle: string;
    openMapLabel: string;
    yandexMaps: string;
    googleMaps: string;
    callNow: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    guestsUnit: string;
    notesLabel: string;
    notesPlaceholder: string;
    hoursHint: string;
    submitButton: string;
    submittingButton: string;
    telegramNote: string;
    errors: {
      nameRequired: string;
      nameTooShort: string;
      phoneRequired: string;
      phoneInvalid: string;
      dateRequired: string;
      datePast: string;
      timeRequired: string;
      timeOutsideHours: string;
      guestsInvalid: string;
      serverError: string;
    };
    confirmation: {
      title: string;
      referenceLabel: string;
      guestLabel: string;
      dateTimeLabel: string;
      guestsCountLabel: string;
      sentViaTelegram: string;
      awaitingBotSetup: string;
      newReservation: string;
    };
    scheduler: {
      titleLabel: string;
      timeZoneLabel: string;
      prevWeek: string;
      nextWeek: string;
      zoneLabel: string;
      zones: {
        any: string;
        lowerHall: string;
        enclosedTerrace: string;
        banquet: string;
      };
    };
  };
  cookie: {
    message: string;
    agreementLink: string;
    acceptButton: string;
    modalTitle: string;
    modalBody: string;
    modalClose: string;
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    contactsTitle: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  uz: {
    code: 'uz',
    label: 'UZ',
    nativeName: 'O‘zbekcha',
    currency: 'so‘m',
    nav: {
      home: 'Bosh sahifa',
      menu: 'Menyu',
      about: 'Biz haqimizda',
      banquets: 'Banketlar',
      gallery: 'Galereya',
      contacts: 'Aloqa',
      reserveCta: 'Stol bron qilish',
      favoritesLabel: 'Sevimlilar',
      languageLabel: 'Tilni tanlash',
      mobileMenuOpen: 'Menyuni ochish',
      mobileMenuClose: 'Menyuni yopish',
      viewAllMenu: 'Barcha taomlar',
    },
    menuGroups: {
      all: 'Barchasi',
      mains: 'Asosiy taomlar',
      mangal: 'Shashlik va Mangallar',
      salads_snacks: 'Salatlar va Gazaklar',
      soups: 'Sho‘rvalar',
      desserts: 'Desertlar',
      bar_tea: 'Bar va Choylar',
      breakfast: 'Nonushta',
    },
    dishBadges: {
      cold_snacks: 'Sovuq gazak',
      salads: 'Salat',
      soups: 'Sho‘rva',
      mains: 'Asosiy taom',
      steaks: 'Steyk',
      banquet: 'Banket taomi',
      shashlik: 'Mangal',
      sides_bread: 'Garnir va non',
      desserts: 'Desert',
      drinks: 'Bar va choy',
      breakfast: 'Nonushta',
    },
    home: {
      heroKicker: 'Samarqand · Bibi Xonim 1-berk ko‘chasi, 179V',
      heroTitleLeading: 'Zargaron — Samarqandning',
      heroTitleItalic: 'zamonaviy mehmondo‘stligi',
      heroTitleTrailing: '',
      heroSubtitle:
        'Tarixiy Bibi Xonim masjidi yonida an’anaviy o‘zbek ta’mi, mangal san’ati va nafis Yevropa servisi uyg‘unlashgan restoran.',
      animatedHero: {
        badgeText: 'Samarqand · Bibixonim masjidi ro‘parasida',
        staticTitle: 'Zargaron — bu',
        rotatingTitles: [
          'Samarqand ta’mi',
          'Bibixonim manzarasi',
          'Halol milliy oshxona',
          'Unutilmas banketlar',
        ],
        subtitle:
          '30 kishigacha shinam pastki zal, Bibixonim masjidiga qaragan yopiq terrasa va 100% halol mahsulotlardan tayyorlangan an’anaviy milliy taomlar.',
      },
      reserveButton: 'Stol bron qilish',
      menuButton: 'Menyuni ko‘rish',
      philosophyKicker: 'Restoran falsafasi',
      philosophyTitleLeading: 'An’anaviy Samarqand ta’mi va',
      philosophyTitleItalic: 'zamonaviy servis uyg‘unligi',
      philosophyBody1:
        'Zargaron restoranida har bir taom Samarqandning asrlik oshpazlik an’analariga hurmat va bugungi yuksak restoran madaniyati bilan tayyorlanadi. Biz faqat saralangan halol go‘sht, mahalliy dehqon sabzavotlari va xushbo‘y sharqona ziravorlardan foydalanamiz.',
      philosophyBody2:
        'Ikkinchi qavatdagi panoramali zalimizdan Bibi Xonim gumbazi manzarasi ochiladi — bu yerda oilaviy kechki ovqatlar, muhim uchrashuvlar va Samarqand mehmonlari uchun unutilmas oqshomlar o‘tadi.',
      philosophyLink: 'Batafsil',
      signatureKicker: 'Oshpaz tavsiyasi',
      signatureTitleLeading: 'Zargaronning',
      signatureTitleItalic: 'eng sara taomlari',
      signatureSubtitle:
        'Mehmonlarimiz tomonidan eng ko‘p tanlanadigan milliy va mualliflik taomlari — yoqqanlarini Sevimlilarga saqlab qo‘ying.',
      signatureViewAll: 'To‘liq menyuga o‘tish',
      banquetKicker: 'Banketlar va turistik guruhlar',
      banquetTitleLeading: 'Oilaviy tantanalar va',
      banquetTitleItalic: 'Samarqand tur guruhlari',
      banquetSubtitle:
        'Bibixonim masjidiga qaragan yopiq terrasa, 30 kishigacha sokin pastki zal, oldindan kelishilgan set-menyular hamda sayyohlik guruhlari uchun tezkor sinxron xizmat.',
      banquetButton: 'Batafsil',
      reviewsKicker: 'Mehmonlar fikri',
      reviewsTitleLeading: 'Mehmonlarimiz',
      reviewsTitleItalic: 'taassurotlari',
      reviewsSubtitle:
        'Samarqand aholisi va dunyoning turli shaharlaridan tashrif buyurgan mehmonlarimizning Zargaron haqidagi samimiy fikrlari.',
      reviewsViewAll: 'Barcha sharhlar',
    },
    menuPage: {
      kicker: 'Zargaron Oshxonasi',
      titleLeading: 'Restoran',
      titleItalic: 'menyusi',
      subtitle:
        'Taomlar tarkibi, vazni va so‘mdagi aniq narxlari bilan tanishing. O‘zingizga yoqqan taomlarni Sevimlilar ro‘yxatiga saqlab qo‘yishingiz mumkin.',
      serviceNotice: 'Barcha narxlar so‘mda ko‘rsatilgan. Xizmat haqi — 15%.',
      searchPlaceholder: 'Taom nomi yoki tarkibi bo‘yicha qidirish...',
      searchAria: 'Menyudan qidirish',
      clearSearch: 'Qidiruvni tozalash',
      dishesCount: (count) => `${count} ta taom`,
      signatureLabel: 'Oshpaz tavsiyasi',
      addToFavorites: 'Sevimlilarga qo‘shish',
      removeFromFavorites: 'Sevimlilardan olib tashlash',
      emptyTitle: 'Mos taom topilmadi',
      emptyDescription: 'Boshqa kalit so‘z kiriting yoki barcha toifalarni ko‘ring.',
      resetFilters: 'Barcha taomlarni ko‘rsatish',
    },
    favorites: {
      title: 'Sevimlilar',
      subtitle: 'O‘zingiz tanlab qo‘ygan taomlar ro‘yxati',
      emptyTitle: 'Sevimlilar ro‘yxati hozircha bo‘sh',
      emptyDescription:
        'Menyudan yoqqan taomlaringizdagi yurakcha tugmasini bosing — ularni shu yerda saqlab, stol bron qilishda biriktirishingiz mumkin.',
      exploreMenu: 'Menyuni ko‘rish',
      itemsCount: (count) => `${count} ta taom`,
      subtotalLabel: 'Taomlar yig‘indisi',
      serviceChargeLabel: 'Xizmat haqi (15%)',
      estimatedTotalLabel: 'Taxminiy jami',
      infoNote: 'Hisob-kitob faqat ma’lumot uchun ko‘rsatilgan.',
      reserveWithDishes: 'Ushbu taomlar bilan stol bron qilish',
      clearAll: 'Ro‘yxatni tozalash',
      removeItem: 'O‘chirish',
      closeDrawer: 'Yopish',
      notePrefix: 'Tanlangan taomlar:',
    },
    aboutPage: {
      kicker: 'Biz haqimizda',
      titleLeading: 'Samarqand ruhi va',
      titleItalic: 'dasturxon madaniyati',
      subtitle:
        'Zargaron — tarixiy merosga hurmat, halol mahsulotlar sifati va zamonaviy mehmondo‘stlik standartlari uchrashadigan maskan.',
      storyKicker: 'Tariximiz va tajribamiz',
      storyTitle: 'Bibi Xonim etagida yaratilgan nafis dasturxon',
      storyParagraphs: [
        'Zargaron restorani Samarqandning qadimiy yuragi — Bibi Xonim masjidi va Islom Karimov ko‘chasiga tutash maskanda mehmonlarni qabul qiladi. Bizning maqsadimiz birinchi kundan boshlab aniq bo‘lgan: shahrimiz aholisi va dunyoning turli burchaklaridan keladigan sayyohlarga chinakam Samarqand ta’mini osoyishta, tartibli va yuqori darajadagi muhitda taqdim etish.',
        'Restoranimiz me’morchiligi mahalliy ustalar tomonidan ishlangan yog‘och o‘ymakorligi, koshin naqshlar hamda keng panoramali zamonaviy yechimlarni birlashtiradi. Bu yerda shovqin-suron emas, balki iliq yorug‘lik, sifatli dasturxon va samimiy xizmat ustuvor.',
        'Oshpazlar jamoamiz an’anaviy Samarqand to‘y oshi, sopol ko‘zacha sho‘rvalari va ko‘mir mangal shashliklari bilan bir qatorda, marmar mol go‘shtidan steyklar va mualliflik desertlarini ham mukammal me’yorda tayyorlaydi.',
      ],
      stats: [
        { value: '12+', label: 'Yillik mehmondo‘stlik tajribasi' },
        { value: '100%', label: 'Halol va saralangan mahsulotlar' },
        { value: '85+', label: 'Milliy va Yevropa taomlari' },
        { value: '4.9', label: 'Mehmonlar o‘rtacha bahosi' },
      ],
      hallsKicker: 'Zallarimiz',
      hallsTitleLeading: 'Har bir uchrashuv uchun',
      hallsTitleItalic: 'mos makon',
      halls: [
        {
          id: 'lower-hall',
          name: 'Pastki zal',
          capacity: '30 kishigacha',
          description:
            'Oilaviy va do‘stona uchrashuvlar hamda sokin kechki ovqatlar uchun 30 kishigacha mo‘ljallangan shinam pastki zal.',
          image: '/assets/aistudio/image_ca9e1423.png',
        },
        {
          id: 'enclosed-terrace',
          name: 'Yopiq terrasa',
          capacity: '90 o‘ringacha · 4 fasl',
          description:
            'Yuqori qavatda joylashgan, Bibixonim masjidiga qaragan yopiq terrasa — yozda ham, qishda ham birdek qulay panoramali maskan.',
          image: '/assets/aistudio/image_168e57db.png',
        },
        {
          id: 'banquet-hall',
          name: 'Banket va tadbirlar',
          capacity: '60 – 90 o‘rin',
          description:
            'Oilaviy marosimlar, tug‘ilgan kunlar va korporativ uchrashuvlar uchun maxsus banket xizmati va tantanali dasturxon.',
          image: '/assets/aistudio/image_d4e1b75b.png',
        },
        {
          id: 'kitchen-mangal',
          name: 'Oshxona va Mangal',
          capacity: '100% Halol',
          description:
            'Saralangan 100% halol mahsulotlar va mevali daraxt cho‘g‘ida pishirilgan an’anaviy Samarqand va o‘zbek milliy taomlari.',
          image: '/assets/aistudio/image_b7e0028d.png',
        },
      ],
      kitchenKicker: 'Oshxona falsafasi',
      kitchenTitleLeading: 'Ta’m ortidagi',
      kitchenTitleItalic: 'uch tamoyil',
      kitchenPillars: [
        {
          number: '01',
          title: 'Halol va yangi mahsulotlar',
          description:
            'Har tong saralab olinadigan halol go‘sht, Samarqand bog‘larining mavsumiy sabzavot-mevalari va ishonchli dehqon mahsulotlari.',
        },
        {
          number: '02',
          title: 'Cho‘g‘ va qozon mahorati',
          description:
            'Haqiqiy mevali daraxt ko‘mirida pishiriladigan shashliklar, past olovda dimlangan qo‘y go‘shti va Samarqand qozon oshining asl uslubi.',
        },
        {
          number: '03',
          title: 'E’tiborli mehmondo‘stlik',
          description:
            'O‘zbek, rus, ingliz va boshqa tillarda erkin muloqot qiluvchi jamoa, shoshmasdan, ammo aniq vaqtida xizmat ko‘rsatish madaniyati.',
        },
      ],
      ctaTitle: 'Zargaron dasturxonida sizni kutamiz',
      ctaReserve: 'Stol bron qilish',
      ctaMenu: 'Menyuni ko‘rish',
    },
    banquetsPage: {
      kicker: 'Banketlar va turistik guruhlar',
      titleLeading: 'Tantanali kechalar va',
      titleItalic: 'guruhlar qabuli',
      subtitle:
        'Oilaviy marosimlar, tug‘ilgan kunlar, korporativ kechki ovqatlar hamda Samarqandga tashrif buyuruvchi xalqaro turistik guruhlar uchun mukammal tashkilotchilik.',
      formatsKicker: 'Set-menyular va takliflar',
      formatsTitleLeading: 'Tadbir formatiga mos',
      formatsTitleItalic: 'dasturxon yechimlari',
      packages: [
        {
          id: 'pkg-family',
          tier: '01 · Oilaviy va tug‘ilgan kunlar',
          title: 'Samarqand tantanali dasturxoni',
          guests: '15 – 90 mehmon',
          priceHint: 'Kelishilgan set-menyu',
          description:
            'Yubileylar, oilaviy bayramlar va yaqinlar davrasi uchun boy sovuq gazaklar, milliy taomlar va katta banket laganlari.',
          highlights: [
            'Go‘shtli, pishloqli va mevali assorti dasturxoni',
            'Tandirda pishirilgan qo‘zichoq oyoqlari yoki Asado',
            'Ko‘mir mangal shashliklari va Samarqand patirlari',
            'Shaxsiy banket koordinatori va zal bezagi',
          ],
        },
        {
          id: 'pkg-corporate',
          tier: '02 · Biznes va korporativ',
          title: 'Biznes va korporativ kechki ovqat',
          guests: '10 – 30 mehmon',
          priceHint: 'Individual menyu',
          description:
            'Hamkorlar va rasmiy delegatsiyalar uchun 30 kishigacha mo‘ljallangan sokin pastki zal, mualliflik steyklari va yuqori darajadagi servis.',
          highlights: [
            '30 kishigacha sokin pastki zal yoki yopiq terrasa zonasi',
            'Marmar Ribay va T-bon steyklari tanlovi',
            'Oldindan kelishilgan taom tortish jadvali',
            'Hisob-kitob va korporativ hujjatlar qulayligi',
          ],
        },
        {
          id: 'pkg-tour',
          tier: '03 · Sayyohlik agentliklari',
          title: 'Turistik guruhlar uchun set-menyu',
          guests: '10 – 100 sayyoh',
          priceHint: 'Tezkor tushlik / kechki ovqat',
          description:
            'Bibi Xonim masjidi yonida joylashganimiz sababli ekskursiya yo‘nalishiga ideal tushadi. Guruh kelishi bilan issiq taomlar bir vaqtda tortiladi.',
          highlights: [
            '45–60 daqiqalik ekskursiya grafigiga to‘liq mos sinxron servis',
            '5 tilda menyu (UZ / RU / EN / ES / ZH) va vegetarian tanlovlar',
            'Samarqand oshi, somsa, ko‘zacha sho‘rva va milliy salatlar seti',
            'Gid va haydovchilar uchun alohida qulay sharoitlar',
          ],
        },
      ],
      tourKicker: 'Tur operatorlar va gidlar uchun',
      tourTitle: 'Samarqand marshrutidagi eng qulay bekat',
      tourDescription:
        'Bibi Xonim masjididan bir necha qadam narida joylashgan Zargaron restorani bir vaqtning o‘zida 100 nafargacha mehmonni qabul qila oladi. Oldindan band qilinganda stollar to‘liq bezatilgan, salat va choylar tayyor holda kutib oladi.',
      tourAdvantages: [
        'Bibi Xonim va Siyob bozori yo‘nalishidan piyoda 2 daqiqa',
        'Halol, vegetarian va allergiyasiz muqobil set-menyular',
        'Kattta zallar, konditsioner va qulay sanuzellar',
        'Telegram orqali tezkor kelishuv va zaxiralash',
      ],
      hallsKicker: 'Zallar sig‘imi',
      hallsTitle: 'Tadbirlar uchun zallarimiz',
      ctaTitle: 'Banket yoki tur guruhini rejalashtiryapsizmi?',
      ctaSubtitle:
        'Sana, mehmonlar soni va istaklaringizni yuboring — administratorimiz siz bilan bog‘lanib, mos set-menyu taklif etadi.',
      ctaButton: 'Banket / Guruh uchun ariza qoldirish',
      prefillNote: 'Banket / Turistik guruh uchun ariza: ',
    },
    galleryPage: {
      kicker: 'Galereya va sharhlar',
      titleLeading: 'Zargaron muhiti',
      titleItalic: 'suratlarda',
      subtitle:
        'Restoranimiz interyeri, kechki fasadi, mualliflik taomlari va mehmonlarimiz nigohidagi Samarqand manzaralari.',
      fanKicker: 'Interaktiv ko‘rgazma',
      fanTitleLeading: 'Zargaronning',
      fanTitleItalic: 'besh qirrasi',
      fanHint: 'Kartani bosing yoki yuqoriga suring',
      photosCount: (count) => `${count} ta surat`,
      filters: {
        all: 'Barchasi',
        interior: 'Interyer',
        exterior: 'Tashqi ko‘rinish',
        dishes: 'Taomlar',
        guest_view: 'Mehmonlar',
      },
      openPhoto: 'Suratni kattalashtirib ko‘rish',
      closeLightbox: 'Yopish',
      prevPhoto: 'Oldingi surat',
      nextPhoto: 'Keyingi surat',
      reviewsKicker: 'Mehmonlar fikri',
      reviewsTitleLeading: 'Mehmonlarimiz',
      reviewsTitleItalic: 'otzivlari',
      reviewsSubtitle:
        'Samarqand aholisi va dunyo bo‘ylab kelgan mehmonlarning samimiy fikrlari. O‘z taassurotingizni ham qoldiring.',
      averageRatingLabel: 'O‘rtacha baho',
      reviewsCount: (count) => `${count} ta sharh`,
      formTitle: 'Sharh qoldirish',
      formSubtitle: 'Taomlar, xizmat va muhit haqidagi fikringiz biz uchun qadrli.',
      authorLabel: 'Ismingiz',
      authorPlaceholder: 'Masalan, Madina Karimova',
      originLabel: 'Shahar yoki mamlakat (ixtiyoriy)',
      originPlaceholder: 'Masalan, Samarqand',
      ratingLabel: 'Bahoyingiz',
      starAria: (n) => `${n} ball (5 dan)`,
      commentLabel: 'Izohingiz',
      commentPlaceholder: 'Taomlar, servis va restoran muhiti haqida yozing...',
      submitButton: 'Sharhni joylash',
      successMessage: 'Rahmat! Sharhingiz muvaffaqiyatli qo‘shildi.',
      errors: {
        authorRequired: 'Iltimos, ismingizni kiriting.',
        authorTooShort: 'Ism kamida 2 ta harfdan iborat bo‘lishi kerak.',
        commentRequired: 'Iltimos, fikringizni yozing.',
        commentTooShort: 'Sharh matni kamida 10 ta belgidan iborat bo‘lishi kerak.',
      },
    },
    contactsPage: {
      kicker: 'Aloqa va bron qilish',
      titleLeading: 'Biz bilan bog‘laning va',
      titleItalic: 'stol bron qiling',
      subtitle:
        'Samarqandning tarixiy markazida sizni kutamiz. Onlayn bron so‘rovingiz to‘g‘ridan-to‘g‘ri Zargaron administratorining Telegram botiga yetkaziladi.',
      addressLabel: 'Manzil',
      phoneLabel: 'Telefon',
      hoursLabel: 'Ish vaqti',
      socialsLabel: 'Ijtimoiy tarmoqlar',
      mapsLabel: 'Xaritada ko‘rish',
      mapLocation: 'Zargaron · Bibixonim, Samarqand',
      mapSubtitle: 'Xaritani ochish uchun bosing',
      openMapLabel: 'Xaritada ochish ↗',
      yandexMaps: 'Yandex Maps',
      googleMaps: 'Google Maps',
      callNow: 'Qo‘ng‘iroq qilish',
      formTitle: 'Stol bron qilish',
      formSubtitle: 'Sana, vaqt va mehmonlar sonini kiriting — administrator tasdiqlash uchun bog‘lanadi.',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan, Azizbek Rahimov',
      phoneInputLabel: 'Telefon raqamingiz',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Sana',
      timeLabel: 'Vaqt',
      guestsLabel: 'Mehmonlar soni',
      guestsUnit: 'kishi',
      notesLabel: 'Izoh (ixtiyoriy)',
      notesPlaceholder: 'Masalan: 2-qavat panoramali zal, oilaviy kechki ovqat...',
      hoursHint: 'Ish vaqti: Har kuni 11:00–23:00 (Yakshanba 22:00 gacha)',
      submitButton: 'Bron qilish',
      submittingButton: 'Yuborilmoqda...',
      telegramNote:
        'Bron so‘rovi Zargaron administratorining Telegram botiga yuboriladi. Aloqa raqamingiz to‘g‘riligini tekshiring.',
      errors: {
        nameRequired: 'Iltimos, ismingizni kiriting.',
        nameTooShort: 'Ism kamida 2 ta harfdan iborat bo‘lishi kerak.',
        phoneRequired: 'Telefon raqamingizni kiriting.',
        phoneInvalid: 'To‘g‘ri telefon raqamini kiriting (masalan, +998 90 199 99 88).',
        dateRequired: 'Sanani tanlang.',
        datePast: 'O‘tgan sanani tanlab bo‘lmaydi.',
        timeRequired: 'Vaqtni tanlang.',
        timeOutsideHours: 'Bron vaqti ish soatlariga mos kelishi kerak (Du–Sha 11:00–23:00, Ya 11:00–22:00).',
        guestsInvalid: 'Mehmonlar soni 1 dan 30 gacha bo‘lishi kerak.',
        serverError: 'So‘rovni yuborishda xatolik yuz berdi. Iltimos, qayta urinib ko‘ring yoki +998 90 199 99 88 raqamiga qo‘ng‘iroq qiling.',
      },
      confirmation: {
        title: 'Bron so‘rovingiz qabul qilindi',
        referenceLabel: 'Bron raqami',
        guestLabel: 'Mehmon',
        dateTimeLabel: 'Sana va vaqt',
        guestsCountLabel: 'Mehmonlar',
        sentViaTelegram: 'Ma’lumotlar Zargaron administratorining Telegram botiga muvaffaqiyatli yuborildi.',
        awaitingBotSetup:
          'So‘rovingiz ro‘yxatga olindi. Tezkor tasdiqlash uchun +998 90 199 99 88 raqamiga qo‘ng‘iroq qilishingiz mumkin.',
        newReservation: 'Yangi bron yuborish',
      },
      scheduler: {
        titleLabel: 'Sana va vaqtni tanlang',
        timeZoneLabel: 'Samarqand vaqti (GMT +5)',
        prevWeek: 'Oldingi hafta',
        nextWeek: 'Keyingi hafta',
        zoneLabel: 'Qulay zalni tanlang (ixtiyoriy)',
        zones: {
          any: 'Istalgan zal',
          lowerHall: 'Pastki zal (30 kishigacha)',
          enclosedTerrace: 'Yopiq terrasa (Bibixonim manzarasi)',
          banquet: 'Banket va tadbirlar',
        },
      },
    },
    cookie: {
      message:
        'Sayt cookie fayllaridan foydalanadi. Saytdan foydalanishda davom etish orqali siz shaxsiy ma’lumotlarni qayta ishlashga rozilik bildirasiz.',
      agreementLink: 'Foydalanuvchi kelishuvi',
      acceptButton: 'ROZIMAN',
      modalTitle: 'Foydalanuvchi kelishuvi va Cookie siyosati',
      modalBody:
        'Zargaron Restaurant veb-sayti sizning tanlangan tilingiz, Sevimlilar ro‘yxatingiz va sahifa qulayligini saqlash uchun cookie hamda brauzer xotirasidan (localStorage) foydalanadi. Stol bron qilishda kiritilgan ism va telefon raqami faqat broningizni tasdiqlash maqsadida restoran administratoriga yuboriladi va uchinchi shaxslarga berilmaydi.',
      modalClose: 'Tushunarli',
    },
    footer: {
      tagline: 'Samarqandning tarixiy markazida milliy va Yevropa oshxonasi.',
      navigationTitle: 'Sahifalar',
      contactsTitle: 'Aloqa',
      copyright: '© 2026 Zargaron Restaurant Samarkand. Barcha huquqlar himoyalangan.',
    },
  },

  ru: {
    code: 'ru',
    label: 'RU',
    nativeName: 'Русский',
    currency: 'сум',
    nav: {
      home: 'Главная',
      menu: 'Меню',
      about: 'О нас',
      banquets: 'Банкеты',
      gallery: 'Галерея',
      contacts: 'Контакты',
      reserveCta: 'Забронировать стол',
      favoritesLabel: 'Избранное',
      languageLabel: 'Выбор языка',
      mobileMenuOpen: 'Открыть меню',
      mobileMenuClose: 'Закрыть меню',
      viewAllMenu: 'Всё меню',
    },
    menuGroups: {
      all: 'Все разделы',
      mains: 'Основное',
      mangal: 'Мангал',
      salads_snacks: 'Салаты и закуски',
      soups: 'Супы',
      desserts: 'Десерты',
      bar_tea: 'Бар и Чай',
      breakfast: 'Завтраки',
    },
    dishBadges: {
      cold_snacks: 'Закуска',
      salads: 'Салат',
      soups: 'Суп',
      mains: 'Основное',
      steaks: 'Стейк',
      banquet: 'Банкетное',
      shashlik: 'Мангал',
      sides_bread: 'Гарнир и хлеб',
      desserts: 'Десерт',
      drinks: 'Бар и чай',
      breakfast: 'Завтрак',
    },
    home: {
      heroKicker: 'Самарканд · 1-й тупик Биби-Ханум, 179В',
      heroTitleLeading: 'Zargaron — современное',
      heroTitleItalic: 'гостеприимство Самарканда',
      heroTitleTrailing: '',
      heroSubtitle:
        'Ресторан рядом с мечетью Биби-Ханум, где подлинные традиции узбекской кухни и искусство мангала сочетаются с высоким европейским сервисом.',
      animatedHero: {
        badgeText: 'Самарканд · Напротив мечети Биби-Ханум',
        staticTitle: 'Zargaron — это',
        rotatingTitles: [
          'Вкус Самарканда',
          'Вид на Биби-Ханум',
          'Халяль-кухня и мангал',
          'Тёплые банкеты',
        ],
        subtitle:
          'Уютный нижний зал до 30 гостей, крытая панорамная терраса с видом на мечеть Биби-Ханум и 100% халяльные блюда самаркандской и узбекской кухни.',
      },
      reserveButton: 'Забронировать стол',
      menuButton: 'Смотреть меню',
      philosophyKicker: 'Философия ресторана',
      philosophyTitleLeading: 'Традиционный вкус Самарканда и',
      philosophyTitleItalic: 'современный сервис',
      philosophyBody1:
        'В Zargaron каждое блюдо создаётся с уважением к вековой самаркандской гастрономии и стандартам современной высокой кухни. Мы работаем исключительно с отборным халяльным мясом, фермерскими овощами и ароматными пряностями Востока.',
      philosophyBody2:
        'Из панорамного зала второго этажа открывается вид на величественный купол Биби-Ханум — идеальная атмосфера для семейных ужинов, деловых встреч и незабываемых вечеров в Самарканде.',
      philosophyLink: 'Подробнее',
      signatureKicker: 'Рекомендация шефа',
      signatureTitleLeading: 'Фирменные блюда',
      signatureTitleItalic: 'Zargaron',
      signatureSubtitle:
        'Четыре знаковых блюда нашего меню — сохраняйте понравившиеся позиции в Избранное.',
      signatureViewAll: 'Перейти к полному меню',
      banquetKicker: 'Банкеты и туристические группы',
      banquetTitleLeading: 'Торжества и приём',
      banquetTitleItalic: 'туристических групп',
      banquetSubtitle:
        'Закрытая панорамная терраса с видом на Биби-Ханум, уютный нижний зал до 30 персон, продуманные сет-меню и синхронная подача для туристических групп Самарканда.',
      banquetButton: 'Подробнее',
      reviewsKicker: 'Отзывы гостей',
      reviewsTitleLeading: 'Впечатления',
      reviewsTitleItalic: 'наших гостей',
      reviewsSubtitle:
        'Искренние впечатления жителей Самарканда и путешественников со всего мира о кухне, атмосфере и сервисе Zargaron.',
      reviewsViewAll: 'Все отзывы',
    },
    menuPage: {
      kicker: 'Кухня Zargaron',
      titleLeading: 'Меню',
      titleItalic: 'ресторана',
      subtitle:
        'Познакомьтесь со всеми блюдами, составом и ценами. Сохраняйте понравившиеся позиции в Избранное, чтобы обсудить выбор с официантом или прикрепить к брони.',
      serviceNotice: 'Все цены указаны в сумах. Сервисный сбор — 15%.',
      searchPlaceholder: 'Поиск по названию блюда или ингредиентам...',
      searchAria: 'Поиск по меню',
      clearSearch: 'Очистить поиск',
      dishesCount: (count) => `${count} блюд`,
      signatureLabel: 'Выбор шефа',
      addToFavorites: 'Добавить в избранное',
      removeFromFavorites: 'Убрать из избранного',
      emptyTitle: 'Блюда не найдены',
      emptyDescription: 'Попробуйте другой запрос или выберите другой раздел меню.',
      resetFilters: 'Показать все блюда',
    },
    favorites: {
      title: 'Избранное',
      subtitle: 'Сохранённые вами блюда',
      emptyTitle: 'Список избранного пока пуст',
      emptyDescription:
        'Отмечайте понравившиеся блюда в меню сердечком — они сохранятся здесь, и вы сможете прикрепить их к бронированию стола.',
      exploreMenu: 'Перейти в меню',
      itemsCount: (count) => `${count} поз.`,
      subtotalLabel: 'Сумма выбранных блюд',
      serviceChargeLabel: 'Сервисный сбор (15%)',
      estimatedTotalLabel: 'Ориентировочно итого',
      infoNote: 'Расчёт носит информационный характер.',
      reserveWithDishes: 'Забронировать стол с этими блюдами',
      clearAll: 'Очистить список',
      removeItem: 'Удалить',
      closeDrawer: 'Закрыть',
      notePrefix: 'Избранные блюда:',
    },
    aboutPage: {
      kicker: 'О ресторане',
      titleLeading: 'Дух Самарканда и',
      titleItalic: 'культура дастархана',
      subtitle:
        'Zargaron — место, где бережное отношение к историческому наследию встречается с безупречным качеством продуктов и современным сервисом.',
      storyKicker: 'История и опыт',
      storyTitle: 'Изысканное гостеприимство у подножия Биби-Ханум',
      storyParagraphs: [
        'Ресторан Zargaron расположен в историческом сердце Самарканда — в нескольких шагах от мечети Биби-Ханум и улицы Ислама Каримова. С первого дня мы ставили перед собой ясную цель: подарить жителям города и гостям со всего мира подлинный вкус самаркандской кухни в спокойной, благородной атмосфере.',
        'В интерьере соединились ручная резьба по дереву самаркандских мастеров, традиционные мозаичные орнаменты и светлые панорамные пространства. Здесь царят тёплый свет, безупречная сервировка и искреннее внимание к каждому гостю.',
        'Команда наших поваров одинаково виртуозно готовит классический самаркандский плов, наваристые супы в глиняных горшочках и сочный шашлык на углях, а также стейки из мраморной говядины и авторские десерты.',
      ],
      stats: [
        { value: '12+', label: 'Лет гастрономического опыта' },
        { value: '100%', label: 'Халяльные отборные продукты' },
        { value: '85+', label: 'Национальных и европейских блюд' },
        { value: '4.9', label: 'Средняя оценка гостей' },
      ],
      hallsKicker: 'Наши залы',
      hallsTitleLeading: 'Пространство для',
      hallsTitleItalic: 'любого события',
      halls: [
        {
          id: 'lower-hall',
          name: 'Нижний зал',
          capacity: 'До 30 гостей',
          description:
            'Спокойный и уютный нижний зал вместимостью до 30 гостей — для семейных ужинов и тёплых дружеских встреч.',
          image: '/assets/aistudio/image_ca9e1423.png',
        },
        {
          id: 'enclosed-terrace',
          name: 'Закрытая терраса',
          capacity: 'До 90 гостей · 4 сезона',
          description:
            'Закрытая панорамная терраса на верхнем этаже с видом на мечеть Биби-Ханум — комфортна в любое время года.',
          image: '/assets/aistudio/image_168e57db.png',
        },
        {
          id: 'banquet-hall',
          name: 'Банкеты и мероприятия',
          capacity: '60 – 90 гостей',
          description:
            'Специальное банкетное обслуживание для семейных праздников, дней рождения и корпоративных мероприятий.',
          image: '/assets/aistudio/image_d4e1b75b.png',
        },
        {
          id: 'kitchen-mangal',
          name: 'Кухня и Мангал',
          capacity: '100% Халяль',
          description:
            '100% халяльные продукты и традиционные самаркандские и узбекские блюда, приготовленные на живых углях.',
          image: '/assets/aistudio/image_b7e0028d.png',
        },
      ],
      kitchenKicker: 'Философия кухни',
      kitchenTitleLeading: 'Три принципа',
      kitchenTitleItalic: 'нашей кухни',
      kitchenPillars: [
        {
          number: '01',
          title: '100% Халяль и свежесть',
          description:
            'Ежедневные поставки отборного халяльного мяса, свежих сезонных овощей и фруктов из лучших садов Самарканда.',
        },
        {
          number: '02',
          title: 'Секреты огня и казана',
          description:
            'Приготовление шашлыков на настоящих фруктовых углях, медленное томление в чугунном казане и авторские соусы.',
        },
        {
          number: '03',
          title: 'Внимательный сервис',
          description:
            'Персонал, свободно владеющий узбекским, русским и английским языками, — тактичность, точность и тёплое радушие.',
        },
      ],
      ctaTitle: 'Будем рады видеть вас в Zargaron',
      ctaReserve: 'Забронировать стол',
      ctaMenu: 'Смотреть меню',
    },
    banquetsPage: {
      kicker: 'Банкеты и туристические группы',
      titleLeading: 'Торжества и приём',
      titleItalic: 'гостей Самарканда',
      subtitle:
        'Семейные праздники, дни рождения, корпоративные ужины и организованный приём туристических групп с индивидуальным сет-меню.',
      formatsKicker: 'Форматы и сет-меню',
      formatsTitleLeading: 'Решения под формат',
      formatsTitleItalic: 'вашего мероприятия',
      packages: [
        {
          id: 'pkg-family',
          tier: '01 · Семейные торжества и юбилеи',
          title: 'Праздничный дастархан Zargaron',
          guests: '15 – 90 гостей',
          priceHint: 'Индивидуальный расчёт',
          description:
            'Щедрая подача холодных закусок, фирменные банкетные блюда в стол и уютная атмосфера для ваших близких.',
          highlights: [
            'Мясное, сырное и фруктовое ассорти в стол',
            'Запечённая баранья нога или томлёные рёбра Асадо',
            'Ассорти шашлыков с мангала и горячие самаркандские лепёшки',
            'Персональный координатор банкета и торжественная сервировка',
          ],
        },
        {
          id: 'pkg-corporate',
          tier: '02 · Деловые встречи и корпоративы',
          title: 'Деловой и корпоративный ужин',
          guests: '10 – 30 гостей',
          priceHint: 'Персональное меню',
          description:
            'Безупречный протокол, спокойный нижний зал до 30 гостей, коллекция стейков и выверенная подача блюд без суеты.',
          highlights: [
            'Спокойный нижний зал до 30 гостей или зона закрытой террасы',
            'Стейки Рибай, Ти-бон и авторские горячие блюда',
            'Чёткий тайминг подачи курсов по вашему сценарию',
            'Удобные условия для корпоративных клиентов',
          ],
        },
        {
          id: 'pkg-tour',
          tier: '03 · Туроператорам и гидам',
          title: 'Сет-меню для туристических групп',
          guests: '10 – 100 туристов',
          priceHint: 'Оперативный обед / ужин',
          description:
            'Идеальное расположение у мечети Биби-Ханум и отработанная кухня позволяют накормить группу горячими национальными блюдами точно по расписанию.',
          highlights: [
            'Синхронная подача в рамках 45–60 минутной остановки',
            'Меню на 5 языках (UZ / RU / EN / ES / ZH) и вегетарианские сеты',
            'Самаркандский плов, шурпа, самса, свежие салаты и зелёный чай',
            'Специальные условия для гидов и туроператоров',
          ],
        },
      ],
      tourKicker: 'Для туроператоров и гидов',
      tourTitle: 'Удобнейшая точка на маршруте по Самарканду',
      tourDescription:
        'Всего в двух минутах пешком от Биби-Ханум и Сиабского базара ресторан Zargaron комфортно принимает группы до 100 человек. К приходу гостей столы уже накрыты, а горячие блюда подаются без ожидания.',
      tourAdvantages: [
        '2 минуты пешком от мечети Биби-Ханум и Сиабского базара',
        'Халяль, вегетарианские и индивидуальные сеты по запросу',
        'Просторные залы с климат-контролем и панорамными видами',
        'Быстрое согласование заявки через Telegram-администратора',
      ],
      hallsKicker: 'Вместимость залов',
      hallsTitle: 'Наши площадки для банкетов',
      ctaTitle: 'Планируете банкет или приезд группы?',
      ctaSubtitle:
        'Оставьте заявку с датой и количеством гостей — наш администратор свяжется с вами и подготовит оптимальное предложение.',
      ctaButton: 'Оставить заявку на банкет / группу',
      prefillNote: 'Заявка на банкет / туристическую группу: ',
    },
    galleryPage: {
      kicker: 'Галерея и отзывы',
      titleLeading: 'Атмосфера Zargaron',
      titleItalic: 'в деталях',
      subtitle:
        'Интерьеры панорамного зала, вечерний фасад, авторские блюда и виды Самарканда глазами наших гостей.',
      fanKicker: 'Интерактивный обзор',
      fanTitleLeading: 'Пять граней',
      fanTitleItalic: 'Zargaron',
      fanHint: 'Нажмите на карточку или потяните вверх',
      photosCount: (count) => `${count} фото`,
      filters: {
        all: 'Все',
        interior: 'Интерьер',
        exterior: 'Экстерьер',
        dishes: 'Блюда',
        guest_view: 'Гости',
      },
      openPhoto: 'Открыть фото на весь экран',
      closeLightbox: 'Закрыть',
      prevPhoto: 'Предыдущее фото',
      nextPhoto: 'Следующее фото',
      reviewsKicker: 'Отзывы гостей',
      reviewsTitleLeading: 'Отзывы',
      reviewsTitleItalic: 'о ресторане',
      reviewsSubtitle:
        'Искренние впечатления жителей Самарканда и путешественников со всего мира. Поделитесь и своим мнением.',
      averageRatingLabel: 'Средняя оценка',
      reviewsCount: (count) => `${count} отзывов`,
      formTitle: 'Оставить отзыв',
      formSubtitle: 'Нам важно ваше мнение о кухне, атмосфере и сервисе.',
      authorLabel: 'Ваше имя',
      authorPlaceholder: 'Например, Елена Соколова',
      originLabel: 'Город или страна (необязательно)',
      originPlaceholder: 'Например, Москва',
      ratingLabel: 'Ваша оценка',
      starAria: (n) => `${n} из 5`,
      commentLabel: 'Ваш отзыв',
      commentPlaceholder: 'Расскажите о блюдах, атмосфере и обслуживании...',
      submitButton: 'Опубликовать отзыв',
      successMessage: 'Спасибо! Ваш отзыв опубликован.',
      errors: {
        authorRequired: 'Пожалуйста, укажите ваше имя.',
        authorTooShort: 'Имя должно содержать минимум 2 символа.',
        commentRequired: 'Пожалуйста, напишите текст отзыва.',
        commentTooShort: 'Отзыв должен содержать минимум 10 символов.',
      },
    },
    contactsPage: {
      kicker: 'Контакты и бронирование',
      titleLeading: 'Свяжитесь с нами и',
      titleItalic: 'забронируйте стол',
      subtitle:
        'Ждём вас в историческом центре Самарканда. Заявка на бронь мгновенно отправляется в Telegram администратору ресторана.',
      addressLabel: 'Адрес',
      phoneLabel: 'Телефон',
      hoursLabel: 'Часы работы',
      socialsLabel: 'Социальные сети',
      mapsLabel: 'Как добраться',
      mapLocation: 'Zargaron · Биби-Ханум, Самарканд',
      mapSubtitle: 'Нажмите, чтобы открыть карту',
      openMapLabel: 'Открыть на карте ↗',
      yandexMaps: 'Яндекс Карты',
      googleMaps: 'Google Карты',
      callNow: 'Позвонить',
      formTitle: 'Бронирование стола',
      formSubtitle: 'Укажите дату, время и число гостей — администратор подтвердит бронь.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Тимур Алимов',
      phoneInputLabel: 'Номер телефона',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Дата',
      timeLabel: 'Время',
      guestsLabel: 'Количество гостей',
      guestsUnit: 'гостей',
      notesLabel: 'Пожелания (необязательно)',
      notesPlaceholder: 'Например: панорамный зал 2-го этажа, семейный ужин...',
      hoursHint: 'Часы работы: ежедневно 11:00–23:00 (вс до 22:00)',
      submitButton: 'Забронировать',
      submittingButton: 'Отправка...',
      telegramNote:
        'Заявка поступает напрямую в Telegram-бот администратора Zargaron. Пожалуйста, проверьте номер телефона.',
      errors: {
        nameRequired: 'Пожалуйста, введите ваше имя.',
        nameTooShort: 'Имя должно содержать минимум 2 символа.',
        phoneRequired: 'Введите номер телефона.',
        phoneInvalid: 'Введите корректный номер телефона (например, +998 90 199 99 88).',
        dateRequired: 'Выберите дату.',
        datePast: 'Нельзя выбрать прошедшую дату.',
        timeRequired: 'Выберите время.',
        timeOutsideHours: 'Время брони должно соответствовать часам работы (Пн–Сб 11:00–23:00, Вс 11:00–22:00).',
        guestsInvalid: 'Количество гостей должно быть от 1 до 30.',
        serverError: 'Не удалось отправить бронь. Повторите попытку или позвоните по номеру +998 90 199 99 88.',
      },
      confirmation: {
        title: 'Заявка на бронь принята',
        referenceLabel: 'Номер брони',
        guestLabel: 'Гость',
        dateTimeLabel: 'Дата и время',
        guestsCountLabel: 'Гостей',
        sentViaTelegram: 'Данные успешно отправлены администратору Zargaron в Telegram.',
        awaitingBotSetup:
          'Заявка зарегистрирована. Для мгновенного подтверждения вы можете позвонить по номеру +998 90 199 99 88.',
        newReservation: 'Новое бронирование',
      },
      scheduler: {
        titleLabel: 'Выберите дату и время',
        timeZoneLabel: 'Самарканд (GMT +5)',
        prevWeek: 'Предыдущая неделя',
        nextWeek: 'Следующая неделя',
        zoneLabel: 'Предпочитаемый зал (необязательно)',
        zones: {
          any: 'Любой зал',
          lowerHall: 'Нижний зал (до 30 гостей)',
          enclosedTerrace: 'Закрытая терраса (вид на Биби-Ханум)',
          banquet: 'Банкеты и мероприятия',
        },
      },
    },
    cookie: {
      message:
        'Сайт использует файлы cookie. Продолжая пользоваться сайтом, вы даёте согласие на обработку персональных данных.',
      agreementLink: 'Пользовательское соглашение',
      acceptButton: 'СОГЛАСЕН',
      modalTitle: 'Пользовательское соглашение и политика Cookie',
      modalBody:
        'Сайт Zargaron Restaurant использует файлы cookie и локальное хранилище браузера для сохранения выбранного языка, списка Избранного и корректной работы интерфейса. Контактные данные, указанные при бронировании стола, передаются исключительно администратору ресторана для подтверждения визита.',
      modalClose: 'Закрыть',
    },
    footer: {
      tagline: 'Национальная и европейская кухня в историческом сердце Самарканда.',
      navigationTitle: 'Разделы',
      contactsTitle: 'Контакты',
      copyright: '© 2026 Zargaron Restaurant Samarkand. Все права защищены.',
    },
  },

  en: {
    code: 'en',
    label: 'EN',
    nativeName: 'English',
    currency: 'UZS',
    nav: {
      home: 'Home',
      menu: 'Menu',
      about: 'About',
      banquets: 'Banquets',
      gallery: 'Gallery',
      contacts: 'Contacts',
      reserveCta: 'Reserve a Table',
      favoritesLabel: 'Favorites',
      languageLabel: 'Select language',
      mobileMenuOpen: 'Open navigation',
      mobileMenuClose: 'Close navigation',
      viewAllMenu: 'View Full Menu',
    },
    menuGroups: {
      all: 'All Dishes',
      mains: 'Main Courses',
      mangal: 'Shashlik & Grill',
      salads_snacks: 'Salads & Starters',
      soups: 'Soups',
      desserts: 'Desserts',
      bar_tea: 'Bar & Tea',
      breakfast: 'Breakfast',
    },
    dishBadges: {
      cold_snacks: 'Starter',
      salads: 'Salad',
      soups: 'Soup',
      mains: 'Main Course',
      steaks: 'Steak',
      banquet: 'Banquet',
      shashlik: 'Mangal Grill',
      sides_bread: 'Sides & Bread',
      desserts: 'Dessert',
      drinks: 'Bar & Tea',
      breakfast: 'Breakfast',
    },
    home: {
      heroKicker: 'Samarkand · 179V Bibi-Khanym 1st Lane',
      heroTitleLeading: 'Zargaron — Contemporary',
      heroTitleItalic: 'Samarkand Hospitality',
      heroTitleTrailing: '',
      heroSubtitle:
        'Steps from Bibi-Khanym Mosque, uniting authentic Uzbek culinary heritage, open-ember grilling, and refined European dining service.',
      animatedHero: {
        badgeText: 'Samarkand · Facing Bibi-Khanym Mosque',
        staticTitle: 'Zargaron is',
        rotatingTitles: [
          'Samarkand Flavor',
          'Bibi-Khanym Views',
          'Halal Grill & Kitchen',
          'Memorable Banquets',
        ],
        subtitle:
          'A cozy 30-seat lower hall, a glass-enclosed terrace facing Bibi-Khanym Mosque, and 100% Halal traditional Samarkand and Uzbek cuisine.',
      },
      reserveButton: 'Reserve a Table',
      menuButton: 'Explore Menu',
      philosophyKicker: 'Our Philosophy',
      philosophyTitleLeading: 'Timeless Samarkand flavor,',
      philosophyTitleItalic: 'modern dining craft',
      philosophyBody1:
        'At Zargaron, every dish honors centuries-old Samarkand recipes through disciplined modern execution. We cook exclusively with certified Halal cuts, seasonal orchard produce, and freshly ground Silk Road spices.',
      philosophyBody2:
        'From our second-floor panoramic hall overlooking the turquoise dome of Bibi-Khanym, we welcome families, business leaders, and travelers from around the world.',
      philosophyLink: 'Discover Our Story',
      signatureKicker: 'Chef’s Selection',
      signatureTitleLeading: 'Signature Dishes of',
      signatureTitleItalic: 'Zargaron',
      signatureSubtitle:
        'Our most beloved national classics and grill masterpieces — tap the heart to save favorites for your visit.',
      signatureViewAll: 'View Full Menu',
      banquetKicker: 'Banquets & Tour Groups',
      banquetTitleLeading: 'Private Celebrations &',
      banquetTitleItalic: 'Samarkand Tour Groups',
      banquetSubtitle:
        'Glass-enclosed upper terrace overlooking Bibi-Khanym, a calm lower dining hall for up to 30 guests, tailored set menus, and punctual synchronized service for tour groups.',
      banquetButton: 'Learn More',
      reviewsKicker: 'Guest Impressions',
      reviewsTitleLeading: 'Words From',
      reviewsTitleItalic: 'Our Guests',
      reviewsSubtitle:
        'Genuine impressions from Samarkand locals and international travelers sharing their evenings at Zargaron.',
      reviewsViewAll: 'All Reviews',
    },
    menuPage: {
      kicker: 'Zargaron Kitchen',
      titleLeading: 'The',
      titleItalic: 'Menu',
      subtitle:
        'Explore our complete menu with weights, ingredients, and transparent UZS prices. Save dishes to your Favorites list to reference at your table or attach to a reservation.',
      serviceNotice: 'All prices are in UZS. Service charge — 15%.',
      searchPlaceholder: 'Search dishes or ingredients...',
      searchAria: 'Search menu',
      clearSearch: 'Clear search',
      dishesCount: (count) => `${count} dishes`,
      signatureLabel: 'Chef’s Choice',
      addToFavorites: 'Save to favorites',
      removeFromFavorites: 'Remove from favorites',
      emptyTitle: 'No matching dishes',
      emptyDescription: 'Try a different keyword or browse all menu sections.',
      resetFilters: 'Show All Dishes',
    },
    favorites: {
      title: 'Favorites',
      subtitle: 'Dishes you saved for your table',
      emptyTitle: 'Your favorites list is empty',
      emptyDescription:
        'Tap the heart icon on any dish in the menu to curate your personal selection and attach it directly to your table booking.',
      exploreMenu: 'Browse Menu',
      itemsCount: (count) => `${count} dishes`,
      subtotalLabel: 'Selected dishes subtotal',
      serviceChargeLabel: 'Service charge (15%)',
      estimatedTotalLabel: 'Estimated total',
      infoNote: 'Totals are provided for informational planning only.',
      reserveWithDishes: 'Reserve a Table With These Dishes',
      clearAll: 'Clear list',
      removeItem: 'Remove',
      closeDrawer: 'Close',
      notePrefix: 'Saved dishes:',
    },
    aboutPage: {
      kicker: 'About Zargaron',
      titleLeading: 'The Spirit of Samarkand,',
      titleItalic: 'Served With Grace',
      subtitle:
        'Where architectural heritage, 100% Halal ingredients, and attentive contemporary hospitality come together in the heart of the Silk Road.',
      storyKicker: 'Heritage & Experience',
      storyTitle: 'A Refined Table Beside Historic Bibi-Khanym',
      storyParagraphs: [
        'Zargaron Restaurant welcomes guests just steps from Samarkand’s iconic Bibi-Khanym Mosque and Islam Karimov Street. From our very first evening, our vision has remained unwavering: to present the true depth of Samarkand gastronomy in a calm, impeccably appointed setting.',
        'Our interiors pair hand-carved timber doors and intricate Samarkand ceiling artistry with expansive panoramic windows. Every detail — warm lighting, crisp linens, unhurried pacing — is composed for genuine conversation and pleasure.',
        'In the kitchen, seasoned masters craft layered Samarkand wedding plov, clay-pot shurpa, and fruitwood charcoal shashlik alongside marbled ribeye steaks and house-baked Basque desserts.',
      ],
      stats: [
        { value: '12+', label: 'Years of culinary hospitality' },
        { value: '100%', label: 'Certified Halal ingredients' },
        { value: '85+', label: 'National & European dishes' },
        { value: '4.9', label: 'Average guest rating' },
      ],
      hallsKicker: 'Our Spaces',
      hallsTitleLeading: 'Dining Rooms for',
      hallsTitleItalic: 'Every Occasion',
      halls: [
        {
          id: 'lower-hall',
          name: 'Lower Hall',
          capacity: 'Up to 30 guests',
          description:
            'A calm, welcoming ground-floor hall seating up to 30 guests — tailored for family dinners and friendly gatherings.',
          image: '/assets/aistudio/image_ca9e1423.png',
        },
        {
          id: 'enclosed-terrace',
          name: 'Enclosed Terrace',
          capacity: 'Up to 90 guests · All-Season',
          description:
            'Upper-floor glass-enclosed terrace facing Bibi-Khanym Mosque — climate-controlled for comfort in every season.',
          image: '/assets/aistudio/image_168e57db.png',
        },
        {
          id: 'banquet-hall',
          name: 'Banquets & Events',
          capacity: '60 – 90 guests',
          description:
            'Dedicated banquet hosting for family celebrations, birthdays, corporate dinners, and international tour groups.',
          image: '/assets/aistudio/image_d4e1b75b.png',
        },
        {
          id: 'kitchen-mangal',
          name: 'Kitchen & Mangal',
          capacity: '100% Halal',
          description:
            '100% Halal certified ingredients and authentic Samarkand and Uzbek classics grilled fresh over glowing charcoal embers.',
          image: '/assets/aistudio/image_b7e0028d.png',
        },
      ],
      kitchenKicker: 'Kitchen Philosophy',
      kitchenTitleLeading: 'Three Pillars of',
      kitchenTitleItalic: 'Our Craft',
      kitchenPillars: [
        {
          number: '01',
          title: '100% Halal & Seasonal Sourcing',
          description:
            'Daily morning deliveries of certified Halal lamb and beef, sun-ripened Samarkand produce, and mountain honey.',
        },
        {
          number: '02',
          title: 'Open Fire & Cast-Iron Mastery',
          description:
            'Charcoal mangal grilling over fruitwood embers, slow cast-iron kazans, and balanced house marinades.',
        },
        {
          number: '03',
          title: 'Multilingual Hospitality',
          description:
            'Warm, composed service in Uzbek, Russian, and English, supported by full 5-language menus for global travelers.',
        },
      ],
      ctaTitle: 'We look forward to welcoming you at Zargaron',
      ctaReserve: 'Reserve a Table',
      ctaMenu: 'Explore Menu',
    },
    banquetsPage: {
      kicker: 'Banquets & Tour Groups',
      titleLeading: 'Celebrations &',
      titleItalic: 'Group Dining',
      subtitle:
        'Tailored hosting for family milestones, corporate dinners, and international tour groups exploring historic Samarkand.',
      formatsKicker: 'Curated Set Menus',
      formatsTitleLeading: 'Designed Around',
      formatsTitleItalic: 'Your Gathering',
      packages: [
        {
          id: 'pkg-family',
          tier: '01 · Family Milestones & Birthdays',
          title: 'Grand Samarkand Banquet Table',
          guests: '15 – 90 guests',
          priceHint: 'Bespoke set menu',
          description:
            'Abundant cold platters, centerpiece roasted banquet dishes, and gracious service for unforgettable family occasions.',
          highlights: [
            'Artisanal meat, cheese, and orchard fruit platters',
            'Slow-roasted whole lamb leg or braised Asado ribs',
            'Charcoal shashlik assortment and warm Samarkand flatbreads',
            'Dedicated event coordinator and ceremonial table styling',
          ],
        },
        {
          id: 'pkg-corporate',
          tier: '02 · Business & Delegations',
          title: 'Executive Corporate Dinner',
          guests: '10 – 30 guests',
          priceHint: 'Tailored course menu',
          description:
            'Calm lower dining hall seating up to 30 guests, prime steaks, discreet service, and timed course delivery for business partners and delegations.',
          highlights: [
            'Calm lower hall (up to 30 guests) or reserved enclosed terrace section',
            'Marbled Ribeye, T-Bone steaks, and signature Uzbek classics',
            'Precise course timing aligned with your schedule',
            'Seamless invoicing and coordinator support',
          ],
        },
        {
          id: 'pkg-tour',
          tier: '03 · Tour Operators & Guides',
          title: 'Samarkand Tour Group Set Menu',
          guests: '10 – 100 travelers',
          priceHint: 'Express lunch / dinner',
          description:
            'Located steps from Bibi-Khanym Mosque, our kitchen delivers piping-hot Uzbek tasting courses right on schedule for bus groups.',
          highlights: [
            'Synchronized 45–60 minute service tailored to itinerary timing',
            '5-language menus (UZ / RU / EN / ES / ZH) & vegetarian options',
            'Samarkand plov, clay-pot soup, samsa, fresh salads, and green tea',
            'Dedicated hospitality arrangements for tour guides and drivers',
          ],
        },
      ],
      tourKicker: 'For Travel Agencies & Guides',
      tourTitle: 'The Premier Culinary Stop Beside Bibi-Khanym',
      tourDescription:
        'Just a two-minute walk from Bibi-Khanym Mosque and Siab Bazaar, Zargaron comfortably seats up to 100 guests simultaneously. Pre-booked tables greet arriving groups with chilled starters, fresh tea, and immediate hot service.',
      tourAdvantages: [
        '2-minute walk from Bibi-Khanym Mosque & Siab Bazaar',
        'Halal, vegetarian, and allergy-conscious set menu options',
        'Climate-controlled halls with panoramic monument views',
        'Fast direct confirmation via our Telegram reservations desk',
      ],
      hallsKicker: 'Hall Capacities',
      hallsTitle: 'Event Spaces at Zargaron',
      ctaTitle: 'Planning a Banquet or Tour Group?',
      ctaSubtitle:
        'Share your preferred date and party size — our manager will respond promptly with custom menu proposals.',
      ctaButton: 'Request a Banquet / Group Booking',
      prefillNote: 'Banquet / Tour Group Inquiry: ',
    },
    galleryPage: {
      kicker: 'Gallery & Reviews',
      titleLeading: 'Inside Zargaron,',
      titleItalic: 'Frame by Frame',
      subtitle:
        'Explore our panoramic dining room, evening architecture, real dishes, and sunset views captured by our guests.',
      fanKicker: 'Interactive Showcase',
      fanTitleLeading: 'Five Signatures of',
      fanTitleItalic: 'Zargaron',
      fanHint: 'Click or pull any card upward',
      photosCount: (count) => `${count} photos`,
      filters: {
        all: 'All',
        interior: 'Interior',
        exterior: 'Exterior',
        dishes: 'Dishes',
        guest_view: 'Guests',
      },
      openPhoto: 'View full-size photograph',
      closeLightbox: 'Close',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      reviewsKicker: 'Guest Reviews',
      reviewsTitleLeading: 'What Our Guests',
      reviewsTitleItalic: 'Remember',
      reviewsSubtitle:
        'Authentic impressions from Samarkand locals and international visitors. We invite you to share your own experience.',
      averageRatingLabel: 'Average rating',
      reviewsCount: (count) => `${count} reviews`,
      formTitle: 'Leave a Review',
      formSubtitle: 'Tell us about the dishes, atmosphere, and service during your visit.',
      authorLabel: 'Your Name',
      authorPlaceholder: 'e.g., Sarah Jenkins',
      originLabel: 'City or Country (optional)',
      originPlaceholder: 'e.g., London',
      ratingLabel: 'Your Rating',
      starAria: (n) => `${n} out of 5`,
      commentLabel: 'Your Review',
      commentPlaceholder: 'Share your thoughts on the food, view, and hospitality...',
      submitButton: 'Publish Review',
      successMessage: 'Thank you! Your review has been published.',
      errors: {
        authorRequired: 'Please enter your name.',
        authorTooShort: 'Name must be at least 2 characters.',
        commentRequired: 'Please write your review.',
        commentTooShort: 'Review must be at least 10 characters.',
      },
    },
    contactsPage: {
      kicker: 'Contacts & Reservations',
      titleLeading: 'Visit Us &',
      titleItalic: 'Reserve a Table',
      subtitle:
        'Find us in the historic center of Samarkand. Online bookings are transmitted directly to Zargaron’s Telegram reservations desk.',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      hoursLabel: 'Opening Hours',
      socialsLabel: 'Social Media',
      mapsLabel: 'Directions',
      mapLocation: 'Zargaron · Bibi-Khanym, Samarkand',
      mapSubtitle: 'Click to expand interactive map',
      openMapLabel: 'Open in Maps ↗',
      yandexMaps: 'Yandex Maps',
      googleMaps: 'Google Maps',
      callNow: 'Call Restaurant',
      formTitle: 'Table Reservation',
      formSubtitle: 'Select your date, time, and guest count — our host will confirm shortly.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g., David Miller',
      phoneInputLabel: 'Phone Number',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Date',
      timeLabel: 'Time',
      guestsLabel: 'Guests',
      guestsUnit: 'guests',
      notesLabel: 'Special Requests (optional)',
      notesPlaceholder: 'e.g., 2nd-floor panoramic window table, celebration...',
      hoursHint: 'Open daily 11:00–23:00 (Sunday until 22:00)',
      submitButton: 'Reserve Table',
      submittingButton: 'Sending...',
      telegramNote:
        'Your reservation is routed directly to our administrator’s Telegram bot. Please double-check your phone number.',
      errors: {
        nameRequired: 'Please enter your name.',
        nameTooShort: 'Name must be at least 2 characters.',
        phoneRequired: 'Please enter a phone number.',
        phoneInvalid: 'Please enter a valid phone number (e.g. +998 90 199 99 88).',
        dateRequired: 'Please select a date.',
        datePast: 'Date cannot be in the past.',
        timeRequired: 'Please select a time.',
        timeOutsideHours: 'Time must be within opening hours (Mon–Sat 11:00–23:00, Sun 11:00–22:00).',
        guestsInvalid: 'Guests must be between 1 and 30.',
        serverError: 'Could not submit reservation. Please try again or call +998 90 199 99 88.',
      },
      confirmation: {
        title: 'Reservation Request Received',
        referenceLabel: 'Reference Code',
        guestLabel: 'Guest',
        dateTimeLabel: 'Date & Time',
        guestsCountLabel: 'Party Size',
        sentViaTelegram: 'Your booking details were delivered directly to Zargaron via Telegram.',
        awaitingBotSetup:
          'Your booking is recorded. For immediate confirmation, please call +998 90 199 99 88.',
        newReservation: 'Make Another Reservation',
      },
      scheduler: {
        titleLabel: 'Select Date & Time',
        timeZoneLabel: 'Samarkand (GMT +5)',
        prevWeek: 'Previous week',
        nextWeek: 'Next week',
        zoneLabel: 'Preferred Dining Area (optional)',
        zones: {
          any: 'Any area',
          lowerHall: 'Lower Hall (up to 30 guests)',
          enclosedTerrace: 'Enclosed Terrace (Bibi-Khanym view)',
          banquet: 'Banquets & Events',
        },
      },
    },
    cookie: {
      message:
        'This website uses cookies. By continuing to browse the site, you consent to the processing of personal data.',
      agreementLink: 'User Agreement',
      acceptButton: 'I AGREE',
      modalTitle: 'User Agreement & Cookie Policy',
      modalBody:
        'Zargaron Restaurant uses cookies and browser storage solely to remember your preferred language, saved Favorites list, and site preferences. Contact details submitted in the table reservation form are used strictly to confirm your booking with our restaurant host.',
      modalClose: 'Close',
    },
    footer: {
      tagline: 'Uzbek and European fine dining in the historic heart of Samarkand.',
      navigationTitle: 'Navigation',
      contactsTitle: 'Contacts',
      copyright: '© 2026 Zargaron Restaurant Samarkand. All rights reserved.',
    },
  },

  es: {
    code: 'es',
    label: 'ES',
    nativeName: 'Español',
    currency: 'UZS',
    nav: {
      home: 'Inicio',
      menu: 'Menú',
      about: 'Nosotros',
      banquets: 'Banquetes',
      gallery: 'Galería',
      contacts: 'Contacto',
      reserveCta: 'Reservar mesa',
      favoritesLabel: 'Favoritos',
      languageLabel: 'Seleccionar idioma',
      mobileMenuOpen: 'Abrir menú',
      mobileMenuClose: 'Cerrar menú',
      viewAllMenu: 'Ver todo el menú',
    },
    menuGroups: {
      all: 'Todos',
      mains: 'Platos principales',
      mangal: 'Brasas y Shashlik',
      salads_snacks: 'Ensaladas y Entrantes',
      soups: 'Sopas',
      desserts: 'Postres',
      bar_tea: 'Bar y Tés',
      breakfast: 'Desayunos',
    },
    dishBadges: {
      cold_snacks: 'Entrante',
      salads: 'Ensalada',
      soups: 'Sopa',
      mains: 'Principal',
      steaks: 'Corte a la brasa',
      banquet: 'Banquete',
      shashlik: 'Mangal',
      sides_bread: 'Guarnición y pan',
      desserts: 'Postre',
      drinks: 'Bar y té',
      breakfast: 'Desayuno',
    },
    home: {
      heroKicker: 'Samarcanda · 1.er callejón Bibi-Khanym, 179V',
      heroTitleLeading: 'Zargaron — Hospitalidad',
      heroTitleItalic: 'contemporánea de Samarcanda',
      heroTitleTrailing: '',
      heroSubtitle:
        'A pasos de la mezquita Bibi-Khanym, uniendo la cocina tradicional uzbeka, el arte del carbón y un servicio europeo impecable.',
      animatedHero: {
        badgeText: 'Samarcanda · Frente a la mezquita Bibi-Khanym',
        staticTitle: 'Zargaron es',
        rotatingTitles: [
          'Sabor de Samarcanda',
          'Vistas a Bibi-Khanym',
          'Cocina Halal al carbón',
          'Banquetes inolvidables',
        ],
        subtitle:
          'Salón inferior acogedor para 30 personas, terraza acristalada frente a la mezquita Bibi-Khanym y cocina tradicional uzbeka 100% Halal.',
      },
      reserveButton: 'Reservar mesa',
      menuButton: 'Ver el menú',
      philosophyKicker: 'Nuestra filosofía',
      philosophyTitleLeading: 'Sabor tradicional de Samarcanda y',
      philosophyTitleItalic: 'servicio contemporáneo',
      philosophyBody1:
        'En Zargaron cada plato honra recetas centenarias de Samarcanda con una ejecución serena y precisa. Cocinamos exclusivamente con carnes certificadas Halal, productos frescos de temporada y especias de la Ruta de la Seda.',
      philosophyBody2:
        'Desde nuestro salón panorámico del segundo piso se contempla la cúpula de Bibi-Khanym: un escenario inolvidable para cenas familiares, reuniones y viajeros.',
      philosophyLink: 'Conocer más',
      signatureKicker: 'Selección del chef',
      signatureTitleLeading: 'Platos emblemáticos de',
      signatureTitleItalic: 'Zargaron',
      signatureSubtitle:
        'Nuestros clásicos más apreciados — guarda tus platos favoritos con el corazón para tu próxima visita.',
      signatureViewAll: 'Ir al menú completo',
      banquetKicker: 'Banquetes y grupos turísticos',
      banquetTitleLeading: 'Celebraciones privadas y',
      banquetTitleItalic: 'grupos turísticos',
      banquetSubtitle:
        'Terraza cerrada con vistas a Bibi-Khanym, acogedor salón inferior para hasta 30 invitados, menús cerrados y servicio puntual para agencias de viaje.',
      banquetButton: 'Más información',
      reviewsKicker: 'Opiniones',
      reviewsTitleLeading: 'Experiencias de',
      reviewsTitleItalic: 'nuestros huéspedes',
      reviewsSubtitle:
        'Impresiones reales de comensales locales y viajeros internacionales que disfrutaron su velada en Zargaron.',
      reviewsViewAll: 'Todas las reseñas',
    },
    menuPage: {
      kicker: 'Cocina Zargaron',
      titleLeading: 'Nuestro',
      titleItalic: 'menú',
      subtitle:
        'Descubre todos nuestros platos, ingredientes, gramajes y precios en UZS. Guarda tus preferidos en Favoritos para adjuntarlos a tu reserva.',
      serviceNotice: 'Todos los precios están en UZS. Cargo por servicio — 15%.',
      searchPlaceholder: 'Buscar por plato o ingrediente...',
      searchAria: 'Buscar en el menú',
      clearSearch: 'Limpiar búsqueda',
      dishesCount: (count) => `${count} platos`,
      signatureLabel: 'Recomendación del chef',
      addToFavorites: 'Añadir a favoritos',
      removeFromFavorites: 'Quitar de favoritos',
      emptyTitle: 'No se encontraron platos',
      emptyDescription: 'Prueba con otro término o revisa todas las secciones.',
      resetFilters: 'Mostrar todos los platos',
    },
    favorites: {
      title: 'Favoritos',
      subtitle: 'Tu selección personal de platos',
      emptyTitle: 'Tu lista de favoritos está vacía',
      emptyDescription:
        'Pulsa el corazón en cualquier plato del menú para guardarlo aquí y adjuntarlo al reservar tu mesa.',
      exploreMenu: 'Explorar menú',
      itemsCount: (count) => `${count} platos`,
      subtotalLabel: 'Subtotal de platos',
      serviceChargeLabel: 'Servicio (15%)',
      estimatedTotalLabel: 'Total estimado',
      infoNote: 'Importe orientativo solo para consulta.',
      reserveWithDishes: 'Reservar mesa con estos platos',
      clearAll: 'Vaciar lista',
      removeItem: 'Eliminar',
      closeDrawer: 'Cerrar',
      notePrefix: 'Platos favoritos:',
    },
    aboutPage: {
      kicker: 'Sobre nosotros',
      titleLeading: 'El alma de Samarcanda',
      titleItalic: 'en cada mesa',
      subtitle:
        'Donde la herencia arquitectónica, ingredientes 100% Halal y una hospitalidad atenta convergen en el corazón de la Ruta de la Seda.',
      storyKicker: 'Historia y experiencia',
      storyTitle: 'Hospitalidad refinada junto a Bibi-Khanym',
      storyParagraphs: [
        'Zargaron Restaurant recibe a sus invitados a pocos pasos de la histórica mezquita Bibi-Khanym y la calle Islam Karimov. Desde nuestra apertura, nuestro propósito ha sido claro: ofrecer la autenticidad culinaria de Samarcanda en un entorno sereno y cuidado.',
        'La arquitectura combina madera tallada a mano por artesanos locales, azulejos clásicos y amplios ventanales panorámicos. Luz cálida, mantelería impecable y un ritmo pausado definen cada velada.',
        'Nuestros chefs dominan tanto el plov tradicional de Samarcanda, las sopas en vasija de barro y el shashlik al carbón como los cortes de ternera a la brasa y la repostería artesanal.',
      ],
      stats: [
        { value: '12+', label: 'Años de trayectoria gastronómica' },
        { value: '100%', label: 'Ingredientes certificados Halal' },
        { value: '85+', label: 'Platos nacionales y europeos' },
        { value: '4.9', label: 'Valoración media de clientes' },
      ],
      hallsKicker: 'Nuestros salones',
      hallsTitleLeading: 'Espacios para',
      hallsTitleItalic: 'cada encuentro',
      halls: [
        {
          id: 'lower-hall',
          name: 'Salón inferior',
          capacity: 'Hasta 30 personas',
          description:
            'Tranquilo y acogedor salón en la planta baja para hasta 30 personas, ideal para cenas familiares y reuniones con amigos.',
          image: '/assets/aistudio/image_ca9e1423.png',
        },
        {
          id: 'enclosed-terrace',
          name: 'Terraza cerrada',
          capacity: 'Hasta 90 personas · Todo el año',
          description:
            'Terraza acristalada en la planta superior frente a la mezquita Bibi-Khanym, climatizada y confortable en cualquier estación.',
          image: '/assets/aistudio/image_168e57db.png',
        },
        {
          id: 'banquet-hall',
          name: 'Banquetes y eventos',
          capacity: '60 – 90 personas',
          description:
            'Servicio dedicado de banquetes para celebraciones familiares, cumpleaños, cenas corporativas y grupos turísticos.',
          image: '/assets/aistudio/image_d4e1b75b.png',
        },
        {
          id: 'kitchen-mangal',
          name: 'Cocina y Mangal',
          capacity: '100% Halal',
          description:
            'Ingredientes 100% Halal y platos tradicionales de Samarcanda y Uzbekistán asados al carbón vivo.',
          image: '/assets/aistudio/image_b7e0028d.png',
        },
      ],
      kitchenKicker: 'Filosofía culinaria',
      kitchenTitleLeading: 'Tres pilares de',
      kitchenTitleItalic: 'nuestra cocina',
      kitchenPillars: [
        {
          number: '01',
          title: '100% Halal y producto fresco',
          description:
            'Selección diaria de carnes Halal de primera calidad y frutas y verduras recién cosechadas de Samarcanda.',
        },
        {
          number: '02',
          title: 'Brasas y caldero tradicional',
          description:
            'Shashlik sobre carbón de madera frutal, cocciones lentas en kazán de hierro y salsas caseras.',
        },
        {
          number: '03',
          title: 'Hospitalidad multilingüe',
          description:
            'Equipo atento que da la bienvenida a visitantes de todo el mundo con cartas en 5 idiomas.',
        },
      ],
      ctaTitle: 'Será un honor recibirle en Zargaron',
      ctaReserve: 'Reservar mesa',
      ctaMenu: 'Ver el menú',
    },
    banquetsPage: {
      kicker: 'Banquetes y grupos turísticos',
      titleLeading: 'Eventos privados y',
      titleItalic: 'grupos organizados',
      subtitle:
        'Celebraciones familiares, cenas corporativas y acogida especializada para grupos turísticos que visitan Samarcanda.',
      formatsKicker: 'Propuestas y menús cerrados',
      formatsTitleLeading: 'A la medida de',
      formatsTitleItalic: 'tu celebración',
      packages: [
        {
          id: 'pkg-family',
          tier: '01 · Celebraciones familiares',
          title: 'Gran Mesa de Banquete Zargaron',
          guests: '15 – 90 invitados',
          priceHint: 'Menú personalizado',
          description:
            'Generosos entrantes para compartir, piezas principales al horno y servicio dedicado para momentos inolvidables.',
          highlights: [
            'Tablas de carnes frías, quesos y fruta de temporada',
            'Pierna de cordero al horno o costillas Asado braseadas',
            'Surtido de brochetas a la brasa y pan tradicional caliente',
            'Coordinador dedicado y montaje ceremonial de mesa',
          ],
        },
        {
          id: 'pkg-corporate',
          tier: '02 · Empresas y delegaciones',
          title: 'Cena Ejecutiva y Corporativa',
          guests: '10 – 30 invitados',
          priceHint: 'Menú por tiempos',
          description:
            'Tranquilidad en nuestro salón inferior para hasta 30 personas, cortes selectos a la brasa y servicio coordinado para socios y clientes.',
          highlights: [
            'Salón inferior tranquilo (hasta 30 personas) o zona en terraza cerrada',
            'Ribeye, T-Bone y clásicos selectos de cocina uzbeka',
            'Ritmo de servicio adaptado a su agenda',
            'Gestión directa y atención personalizada',
          ],
        },
        {
          id: 'pkg-tour',
          tier: '03 · Agencias de viaje y guías',
          title: 'Menú Especial para Grupos Turísticos',
          guests: '10 – 100 viajeros',
          priceHint: 'Almuerzo / cena puntual',
          description:
            'Ubicación inmejorable junto a Bibi-Khanym con cocina preparada para servir platos calientes de forma sincronizada.',
          highlights: [
            'Servicio ágil adaptado a escalas de 45–60 minutos',
            'Carta en 5 idiomas (UZ / RU / EN / ES / ZH) y opciones vegetarianas',
            'Plov de Samarcanda, sopa tradicional, samsa, ensaladas y té verde',
            'Atención preferente para guías y conductores',
          ],
        },
      ],
      tourKicker: 'Para operadores turísticos',
      tourTitle: 'La mejor parada gastronómica junto a Bibi-Khanym',
      tourDescription:
        'A dos minutos a pie de la mezquita Bibi-Khanym y el bazar Siab, Zargaron acoge hasta 100 comensales a la vez. Con reserva previa, las mesas reciben al grupo listas y sin esperas.',
      tourAdvantages: [
        'A 2 minutos a pie de Bibi-Khanym y el bazar Siab',
        'Opciones Halal, vegetarianas y menús adaptados',
        'Salones climatizados con vistas monumentales',
        'Confirmación rápida vía Telegram con administración',
      ],
      hallsKicker: 'Capacidad de salones',
      hallsTitle: 'Espacios disponibles',
      ctaTitle: '¿Organizas un banquete o un grupo turístico?',
      ctaSubtitle:
        'Envíanos fecha y número de asistentes para recibir una propuesta de menú a medida.',
      ctaButton: 'Solicitar reserva para banquete / grupo',
      prefillNote: 'Solicitud de banquete / grupo turístico: ',
    },
    galleryPage: {
      kicker: 'Galería y reseñas',
      titleLeading: 'El universo Zargaron',
      titleItalic: 'en imágenes',
      subtitle:
        'Explora nuestros salones, la fachada iluminada, nuestros platos reales y las vistas capturadas por nuestros invitados.',
      fanKicker: 'Colección interactiva',
      fanTitleLeading: 'Cinco esencias de',
      fanTitleItalic: 'Zargaron',
      fanHint: 'Pulsa o desliza hacia arriba una tarjeta',
      photosCount: (count) => `${count} fotos`,
      filters: {
        all: 'Todas',
        interior: 'Interior',
        exterior: 'Exterior',
        dishes: 'Platos',
        guest_view: 'Huéspedes',
      },
      openPhoto: 'Ampliar fotografía',
      closeLightbox: 'Cerrar',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
      reviewsKicker: 'Opiniones de clientes',
      reviewsTitleLeading: 'Reseñas de',
      reviewsTitleItalic: 'nuestros invitados',
      reviewsSubtitle:
        'Experiencias reales de visitantes locales e internacionales. Te invitamos a dejar tu valoración.',
      averageRatingLabel: 'Nota media',
      reviewsCount: (count) => `${count} reseñas`,
      formTitle: 'Dejar una reseña',
      formSubtitle: 'Cuéntanos qué te parecieron nuestros platos y el servicio.',
      authorLabel: 'Tu nombre',
      authorPlaceholder: 'Ej. Lucía Fernández',
      originLabel: 'Ciudad o país (opcional)',
      originPlaceholder: 'Ej. Madrid',
      ratingLabel: 'Tu puntuación',
      starAria: (n) => `${n} de 5`,
      commentLabel: 'Tu comentario',
      commentPlaceholder: 'Comparte tu experiencia en Zargaron...',
      submitButton: 'Publicar reseña',
      successMessage: '¡Gracias! Tu reseña ha sido publicada.',
      errors: {
        authorRequired: 'Por favor, escribe tu nombre.',
        authorTooShort: 'El nombre debe tener al menos 2 caracteres.',
        commentRequired: 'Por favor, escribe tu comentario.',
        commentTooShort: 'El comentario debe tener al menos 10 caracteres.',
      },
    },
    contactsPage: {
      kicker: 'Contacto y reservas',
      titleLeading: 'Contáctanos y',
      titleItalic: 'reserva tu mesa',
      subtitle:
        'Te esperamos en el centro histórico de Samarcanda. Tu solicitud se envía al instante al Telegram de nuestro equipo.',
      addressLabel: 'Dirección',
      phoneLabel: 'Teléfono',
      hoursLabel: 'Horario',
      socialsLabel: 'Redes sociales',
      mapsLabel: 'Cómo llegar',
      mapLocation: 'Zargaron · Bibi-Khanym, Samarcanda',
      mapSubtitle: 'Pulsa para abrir el mapa',
      openMapLabel: 'Abrir en el mapa ↗',
      yandexMaps: 'Yandex Maps',
      googleMaps: 'Google Maps',
      callNow: 'Llamar ahora',
      formTitle: 'Reservar una mesa',
      formSubtitle: 'Indica fecha, hora y comensales; confirmaremos tu mesa cuanto antes.',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Ej. Carlos Mendoza',
      phoneInputLabel: 'Teléfono',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Fecha',
      timeLabel: 'Hora',
      guestsLabel: 'Comensales',
      guestsUnit: 'personas',
      notesLabel: 'Notas (opcional)',
      notesPlaceholder: 'Ej. Mesa panorámica en la 2.ª planta, celebración...',
      hoursHint: 'Abierto todos los días 11:00–23:00 (domingo hasta 22:00)',
      submitButton: 'Confirmar reserva',
      submittingButton: 'Enviando...',
      telegramNote:
        'La reserva se envía directamente al Telegram del administrador de Zargaron. Verifica tu teléfono.',
      errors: {
        nameRequired: 'Por favor, introduce tu nombre.',
        nameTooShort: 'El nombre debe tener al menos 2 caracteres.',
        phoneRequired: 'Introduce tu número de teléfono.',
        phoneInvalid: 'Introduce un teléfono válido (ej. +998 90 199 99 88).',
        dateRequired: 'Selecciona una fecha.',
        datePast: 'La fecha no puede ser anterior a hoy.',
        timeRequired: 'Selecciona una hora.',
        timeOutsideHours: 'La hora debe estar dentro del horario (Lun–Sáb 11:00–23:00, Dom 11:00–22:00).',
        guestsInvalid: 'El número de personas debe ser entre 1 y 30.',
        serverError: 'Error al enviar la reserva. Inténtalo de nuevo o llama al +998 90 199 99 88.',
      },
      confirmation: {
        title: 'Solicitud de reserva recibida',
        referenceLabel: 'Código de reserva',
        guestLabel: 'Huésped',
        dateTimeLabel: 'Fecha y hora',
        guestsCountLabel: 'Comensales',
        sentViaTelegram: 'Los datos se enviaron correctamente al equipo de Zargaron por Telegram.',
        awaitingBotSetup:
          'Tu solicitud ha quedado registrada. Para confirmación inmediata llama al +998 90 199 99 88.',
        newReservation: 'Hacer otra reserva',
      },
      scheduler: {
        titleLabel: 'Selecciona fecha y hora',
        timeZoneLabel: 'Samarcanda (GMT +5)',
        prevWeek: 'Semana anterior',
        nextWeek: 'Semana siguiente',
        zoneLabel: 'Zona preferida (opcional)',
        zones: {
          any: 'Cualquier zona',
          lowerHall: 'Salón inferior (hasta 30 personas)',
          enclosedTerrace: 'Terraza cerrada (vista a Bibi-Khanym)',
          banquet: 'Banquetes y eventos',
        },
      },
    },
    cookie: {
      message:
        'Este sitio utiliza cookies. Al continuar navegando, aceptas el tratamiento de datos personales.',
      agreementLink: 'Acuerdo de usuario',
      acceptButton: 'ACEPTO',
      modalTitle: 'Acuerdo de usuario y política de Cookies',
      modalBody:
        'Zargaron Restaurant utiliza cookies y almacenamiento local únicamente para guardar tu idioma preferido, tu lista de Favoritos y tus preferencias de navegación. Los datos ingresados en el formulario de reserva solo se utilizan para confirmar tu mesa con el restaurante.',
      modalClose: 'Cerrar',
    },
    footer: {
      tagline: 'Alta cocina uzbeka y europea en el corazón histórico de Samarcanda.',
      navigationTitle: 'Navegación',
      contactsTitle: 'Contacto',
      copyright: '© 2026 Zargaron Restaurant Samarkand. Todos los derechos reservados.',
    },
  },

  zh: {
    code: 'zh',
    label: 'ZH',
    nativeName: '中文',
    currency: '苏姆',
    nav: {
      home: '首页',
      menu: '菜单',
      about: '关于我们',
      banquets: '宴会与团队',
      gallery: '画廊',
      contacts: '联系与预订',
      reserveCta: '预订餐桌',
      favoritesLabel: '收藏夹',
      languageLabel: '选择语言',
      mobileMenuOpen: '打开导航',
      mobileMenuClose: '关闭导航',
      viewAllMenu: '查看全部菜单',
    },
    menuGroups: {
      all: '全部菜品',
      mains: '主菜与热食',
      mangal: '炭火烤肉',
      salads_snacks: '沙拉与冷盘',
      soups: '汤品',
      desserts: '甜点',
      bar_tea: '茶饮与吧台',
      breakfast: '精选早餐',
    },
    dishBadges: {
      cold_snacks: '冷盘',
      salads: '沙拉',
      soups: '汤品',
      mains: '主菜',
      steaks: '牛排',
      banquet: '宴会硬菜',
      shashlik: '炭火烤肉',
      sides_bread: '配菜与馕',
      desserts: '甜点',
      drinks: '茶饮',
      breakfast: '早餐',
    },
    home: {
      heroKicker: '撒马尔罕 · 比比哈努姆1巷179V号',
      heroTitleLeading: 'Zargaron — 撒马尔罕的',
      heroTitleItalic: '当代待客之道',
      heroTitleTrailing: '',
      heroSubtitle:
        '毗邻比比哈努姆清真寺，将地道乌兹别克传统风味、明火烤肉艺术与典雅欧式服务融为一体。',
      animatedHero: {
        badgeText: '撒马尔罕 · 比比哈努姆清真寺正对面',
        staticTitle: 'Zargaron — 品味',
        rotatingTitles: [
          '地道撒马尔罕风味',
          '比比哈努姆全景',
          '清真炭火美食',
          '难忘尊享宴会',
        ],
        subtitle:
          '可容纳30人的温馨一楼大厅、直望比比哈努姆清真寺的四季封闭观景露台，以及100%清真传统撒马尔罕与乌兹别克佳肴。',
      },
      reserveButton: '预订餐桌',
      menuButton: '浏览菜单',
      philosophyKicker: '餐厅理念',
      philosophyTitleLeading: '传承撒马尔罕古韵，',
      philosophyTitleItalic: '演绎现代精致餐饮',
      philosophyBody1:
        '在 Zargaron，每一道菜肴都致敬撒马尔罕百年烹饪传承，并以当代高端餐厅的标准精工细作。我们坚持选用100%清真优质食材、本地时令蔬果与天然香料。',
      philosophyBody2:
        '二楼全景大厅直望比比哈努姆清真寺穹顶，无论是家庭聚宴、商务会谈还是丝路旅途晚宴，皆能享受从容优雅的用餐时光。',
      philosophyLink: '了解更多',
      signatureKicker: '主厨甄选',
      signatureTitleLeading: 'Zargaron',
      signatureTitleItalic: '招牌名菜',
      signatureSubtitle: '宾客口碑精选代表菜品——点击心形图标收藏您喜爱的美味。',
      signatureViewAll: '查看完整菜单',
      banquetKicker: '宴会与旅游团队',
      banquetTitleLeading: '私享庆典与',
      banquetTitleItalic: '撒马尔罕旅行团接待',
      banquetSubtitle:
        '直望比比哈努姆清真寺的全景室内露台、可容纳30人的安静一楼大厅、定制宴会套餐及专为国际旅行团打造的高效同步出餐服务。',
      banquetButton: '了解详情',
      reviewsKicker: '宾客口碑',
      reviewsTitleLeading: '来自世界各地宾客的',
      reviewsTitleItalic: '真实评价',
      reviewsSubtitle:
        '来自撒马尔罕本地食客与全球丝路旅行者对 Zargaron 美食、观景露台与贴心服务的真实口碑。',
      reviewsViewAll: '查看全部评价',
    },
    menuPage: {
      kicker: 'Zargaron 臻味菜单',
      titleLeading: '餐厅',
      titleItalic: '正式菜单',
      subtitle:
        '浏览全部菜品的分量、配料与透明苏姆标价。您可以将喜爱的菜品加入“收藏夹”，方便到店点餐或随餐桌预订一并备注。',
      serviceNotice: '所有价格均以乌兹别克斯坦苏姆标示。服务费 — 15%。',
      searchPlaceholder: '搜索菜名或食材...',
      searchAria: '搜索菜单',
      clearSearch: '清除搜索',
      dishesCount: (count) => `共 ${count} 道菜品`,
      signatureLabel: '主厨推荐',
      addToFavorites: '加入收藏',
      removeFromFavorites: '取消收藏',
      emptyTitle: '未找到相关菜品',
      emptyDescription: '请尝试其他关键词或切换菜单分类。',
      resetFilters: '显示全部菜品',
    },
    favorites: {
      title: '收藏夹',
      subtitle: '您收藏的心仪菜品清单',
      emptyTitle: '收藏夹暂无菜品',
      emptyDescription: '点击菜单中菜品右上角的心形按钮即可收藏，并在预订餐桌时一键附带您的喜好。',
      exploreMenu: '浏览菜单',
      itemsCount: (count) => `${count} 道菜品`,
      subtotalLabel: '菜品参考小计',
      serviceChargeLabel: '服务费 (15%)',
      estimatedTotalLabel: '参考总计',
      infoNote: '金额仅供参考，不构成在线下单扣款。',
      reserveWithDishes: '附带以上菜品预订餐桌',
      clearAll: '清空收藏',
      removeItem: '移除',
      closeDrawer: '关闭',
      notePrefix: '心仪菜品：',
    },
    aboutPage: {
      kicker: '关于 Zargaron',
      titleLeading: '撒马尔罕之魂，',
      titleItalic: '典雅款待之道',
      subtitle: '在丝绸之路历史核心区，将建筑艺术、100%清真甄选食材与当代精致服务融为一体。',
      storyKicker: '品牌故事与积淀',
      storyTitle: '比比哈努姆清真寺旁的雅致食府',
      storyParagraphs: [
        'Zargaron 餐厅坐落于撒马尔罕历史核心区，距比比哈努姆清真寺与伊斯兰·卡里莫夫步行街仅数步之遥。自创立伊始，我们便致力于为本地食客与全球旅人呈现从容、高雅且地道纯正的撒马尔罕美食体验。',
        '建筑空间融汇本地匠人手工木雕、传统彩釉瓷砖与通透全景玻璃设计。柔和灯光、考究餐桌礼仪与不疾不徐的款待节奏，成就难忘的相聚时光。',
        '后厨团队既精通传统撒马尔罕大锅手抓饭、陶罐炖汤与果木炭火烤肉，也擅长大理石纹肋眼牛排与手工甜点，满足多元味蕾需求。',
      ],
      stats: [
        { value: '12+', label: '年高端餐饮待客经验' },
        { value: '100%', label: '清真认证新鲜食材' },
        { value: '85+', label: '道乌兹别克与欧式菜品' },
        { value: '4.9', label: '宾客综合好评评分' },
      ],
      hallsKicker: '用餐空间',
      hallsTitleLeading: '为不同相聚打造的',
      hallsTitleItalic: '优雅厅堂',
      halls: [
        {
          id: 'lower-hall',
          name: '一楼雅致大厅',
          capacity: '最多容纳 30 位宾客',
          description: '安静舒适的一楼用餐大厅，可容纳多达30位宾客，适合家庭聚餐与温馨亲友小聚。',
          image: '/assets/aistudio/image_ca9e1423.png',
        },
        {
          id: 'enclosed-terrace',
          name: '全景室内露台',
          capacity: '最多容纳 90 位宾客 · 四季恒温',
          description: '位于二楼的全玻璃室内露台，直望比比哈努姆清真寺穹顶，无论寒暑皆舒适宜人。',
          image: '/assets/aistudio/image_168e57db.png',
        },
        {
          id: 'banquet-hall',
          name: '宴会与活动接待',
          capacity: '60 – 90 位宾客',
          description: '专为家庭庆典、生日晚宴、企业活动与国际旅行团打造的定制宴会服务。',
          image: '/assets/aistudio/image_d4e1b75b.png',
        },
        {
          id: 'kitchen-mangal',
          name: '传统厨房与炭火烤肉',
          capacity: '100% 清真',
          description: '严选100%清真认证食材，果木明火炭烤地道撒马尔罕与乌兹别克传统佳肴。',
          image: '/assets/aistudio/image_b7e0028d.png',
        },
      ],
      kitchenKicker: '烹饪哲学',
      kitchenTitleLeading: '美味背后的',
      kitchenTitleItalic: '三大坚持',
      kitchenPillars: [
        {
          number: '01',
          title: '100% 清真与每日鲜选',
          description: '每日清晨严选清真牛羊肉、撒马尔罕本地果蔬与高山蜂蜜，坚守本味纯净。',
        },
        {
          number: '02',
          title: '炭火与铁锅匠艺',
          description: '果木明火炭烤串烧、传统铸铁大锅慢火烹制，锁住肉汁与香料层次。',
        },
        {
          number: '03',
          title: '多语种贴心服务',
          description: '专业团队提供五语菜单支持与细心款待，让每位远道而来的贵宾宾至如归。',
        },
      ],
      ctaTitle: '期待在 Zargaron 迎接您的光临',
      ctaReserve: '预订餐桌',
      ctaMenu: '浏览菜单',
    },
    banquetsPage: {
      kicker: '宴会与旅游团队',
      titleLeading: '盛大宴请与',
      titleItalic: '旅行团专属接待',
      subtitle: '承接家庭庆典、生日晚宴、企业团建以及到访撒马尔罕的国际旅游团队定制餐饮服务。',
      formatsKicker: '定制方案与套餐',
      formatsTitleLeading: '契合您的',
      formatsTitleItalic: '活动规格',
      packages: [
        {
          id: 'pkg-family',
          tier: '01 · 家庭庆典与生日宴',
          title: '撒马尔罕华美宴席',
          guests: '15 – 90 位宾客',
          priceHint: '定制宴会套餐',
          description: '丰盛冷盘拼盘、整只烤羊腿等宴会大菜与典雅布席，为重要纪念日增添仪式感。',
          highlights: [
            '精选中亚肉类、芝士与时令鲜果拼盘',
            '整只烤小羊腿或慢炖阿萨多牛肋排主菜',
            '炭火烤肉拼盘与现烤撒马尔罕热馕',
            '专属宴会统筹与精致餐桌布置',
          ],
        },
        {
          id: 'pkg-corporate',
          tier: '02 · 商务宴请与企业活动',
          title: '高端商务与企业晚宴',
          guests: '10 – 30 位宾客',
          priceHint: '按需定制菜单',
          description: '安静舒适的一楼大厅（最多30人）、顶级炭烤牛排与精准分餐礼仪，助力重要商务交流。',
          highlights: [
            '安静一楼大厅（最多30人）或全景室内露台专属区域',
            '大理石纹肋眼牛排、T骨牛排与精选招牌热菜',
            '严格按会议行程安排的上菜节奏',
            '专人对接与灵活结算支持',
          ],
        },
        {
          id: 'pkg-tour',
          tier: '03 · 旅行社与专业导游',
          title: '旅游团队专属定制套餐',
          guests: '10 – 100 位游客',
          priceHint: '高效午宴 / 晚宴',
          description: '紧邻比比哈努姆清真寺景区，提前备餐实现团队抵店即享热气腾腾的乌兹别克风味。',
          highlights: [
            '契合 45–60 分钟景区游览节奏的同步出餐服务',
            '五语菜单 (UZ / RU / EN / ES / ZH) 及素食/清淡选项',
            '撒马尔罕手抓饭、陶罐汤、烤包子、鲜蔬沙拉与绿茶',
            '为领队、导游与司机提供贴心礼遇',
          ],
        },
      ],
      tourKicker: '致旅行社与导游伙伴',
      tourTitle: '撒马尔罕经典游览线路上的理想美食驿站',
      tourDescription:
        '距比比哈努姆清真寺与西亚布集市仅步行2分钟，Zargaron 可同时舒适接待多达100位宾客。提前预约后，凉菜与热茶提前就位，热菜随团即刻上桌。',
      tourAdvantages: [
        '步行2分钟直达比比哈努姆清真寺与西亚布集市',
        '100%清真、素食及定制过敏原替代套餐',
        '宽敞空调大厅与古迹全景视野',
        '通过 Telegram 管理员快速确认档期与菜单',
      ],
      hallsKicker: '厅堂容量',
      hallsTitle: '可供预订的宴会空间',
      ctaTitle: '正在筹备宴会或旅行团用餐？',
      ctaSubtitle: '提交日期与人数，我们的餐厅经理将尽快为您定制专属套餐方案。',
      ctaButton: '提交宴会 / 团队预订申请',
      prefillNote: '宴会 / 旅游团队预订咨询：',
    },
    galleryPage: {
      kicker: '画廊与宾客评价',
      titleLeading: 'Zargaron',
      titleItalic: '光影画廊',
      subtitle: '感受全景大厅、夜色建筑、实拍臻味菜品以及宾客镜头下的撒马尔罕日落。',
      fanKicker: '互动展陈',
      fanTitleLeading: 'Zargaron',
      fanTitleItalic: '五大风貌',
      fanHint: '点击卡片或向上轻拉切换',
      photosCount: (count) => `共 ${count} 张照片`,
      filters: {
        all: '全部',
        interior: '室内空间',
        exterior: '建筑外观',
        dishes: '精致菜品',
        guest_view: '宾客视角',
      },
      openPhoto: '查看大图',
      closeLightbox: '关闭',
      prevPhoto: '上一张',
      nextPhoto: '下一张',
      reviewsKicker: '宾客口碑',
      reviewsTitleLeading: '宾客真实',
      reviewsTitleItalic: '评价',
      reviewsSubtitle: '来自撒马尔罕本地食客与国际旅人的真实反馈，欢迎分享您的用餐体验。',
      averageRatingLabel: '综合评分',
      reviewsCount: (count) => `共 ${count} 条评价`,
      formTitle: '发表评价',
      formSubtitle: '欢迎分享您对菜品、氛围与服务的感受。',
      authorLabel: '您的姓名',
      authorPlaceholder: '例如：林伟',
      originLabel: '城市或国家（选填）',
      originPlaceholder: '例如：上海',
      ratingLabel: '您的评分',
      starAria: (n) => `${n} 分（满分5分）`,
      commentLabel: '评价内容',
      commentPlaceholder: '请分享您的用餐感受...',
      submitButton: '提交评价',
      successMessage: '感谢您的宝贵评价，已成功发布！',
      errors: {
        authorRequired: '请输入您的姓名。',
        authorTooShort: '姓名至少需要 2 个字符。',
        commentRequired: '请输入评价内容。',
        commentTooShort: '评价内容至少需要 10 个字符。',
      },
    },
    contactsPage: {
      kicker: '联系与在线预订',
      titleLeading: '联系我们并',
      titleItalic: '预订餐桌',
      subtitle: '期待在撒马尔罕历史中心迎接您。在线预订信息将直达 Zargaron 餐厅管理员的 Telegram。',
      addressLabel: '地址',
      phoneLabel: '电话',
      hoursLabel: '营业时间',
      socialsLabel: '社交媒体',
      mapsLabel: '地图导航',
      mapLocation: 'Zargaron · 撒马尔罕比比哈努姆',
      mapSubtitle: '点击展开互动地图',
      openMapLabel: '在地图中打开 ↗',
      yandexMaps: 'Yandex 地图',
      googleMaps: 'Google 地图',
      callNow: '立即致电',
      formTitle: '在线预订餐桌',
      formSubtitle: '请填写日期、时间与人数，餐厅接待将尽快为您确认。',
      nameLabel: '您的姓名',
      namePlaceholder: '例如：陈明',
      phoneInputLabel: '联系电话',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: '日期',
      timeLabel: '时间',
      guestsLabel: '用餐人数',
      guestsUnit: '位',
      notesLabel: '备注（选填）',
      notesPlaceholder: '例如：二楼全景窗边座、家庭聚餐...',
      hoursHint: '每日营业 11:00–23:00（周日至 22:00）',
      submitButton: '提交预订',
      submittingButton: '正在提交...',
      telegramNote: '您的预订将直接发送至 Zargaron 管理员 Telegram，请确保联系电话准确。',
      errors: {
        nameRequired: '请输入您的姓名。',
        nameTooShort: '姓名至少需要 2 个字符。',
        phoneRequired: '请输入联系电话。',
        phoneInvalid: '请输入有效的电话号码（如 +998 90 199 99 88）。',
        dateRequired: '请选择日期。',
        datePast: '不能选择过去的日期。',
        timeRequired: '请选择时间。',
        timeOutsideHours: '预订时间须在营业时间内（周一至周六 11:00–23:00，周日 11:00–22:00）。',
        guestsInvalid: '用餐人数须为 1 至 30 人。',
        serverError: '提交失败，请稍后重试或致电 +998 90 199 99 88。',
      },
      confirmation: {
        title: '预订申请已收到',
        referenceLabel: '预订编号',
        guestLabel: '宾客姓名',
        dateTimeLabel: '日期与时间',
        guestsCountLabel: '用餐人数',
        sentViaTelegram: '预订详情已通过 Telegram 成功发送至 Zargaron 管理员。',
        awaitingBotSetup: '预订信息已登记，如需即时确认请致电 +998 90 199 99 88。',
        newReservation: '提交新的预订',
      },
      scheduler: {
        titleLabel: '选择日期与时间',
        timeZoneLabel: '撒马尔罕时间 (GMT +5)',
        prevWeek: '上一周',
        nextWeek: '下一周',
        zoneLabel: '偏好用餐区域（选填）',
        zones: {
          any: '任意区域',
          lowerHall: '一楼雅致大厅（最多30人）',
          enclosedTerrace: '全景室内露台（直望比比哈努姆）',
          banquet: '宴会与活动接待',
        },
      },
    },
    cookie: {
      message: '本网站使用 Cookie。继续浏览即表示您同意我们按相关协议处理个人数据。',
      agreementLink: '用户协议',
      acceptButton: '同意',
      modalTitle: '用户协议与 Cookie 政策',
      modalBody:
        'Zargaron Restaurant 仅使用 Cookie 与浏览器本地存储保存您的语言偏好、收藏夹菜品列表与浏览体验。您在餐桌预订表单中填写的联系方式仅用于餐厅管理员确认您的预订，绝不向第三方泄露。',
      modalClose: '关闭',
    },
    footer: {
      tagline: '坐落于撒马尔罕历史核心区的乌兹别克与欧式精致餐厅。',
      navigationTitle: '网站导航',
      contactsTitle: '联系方式',
      copyright: '© 2026 Zargaron Restaurant Samarkand. 保留所有权利。',
    },
  },
};

export const LANGUAGE_LIST: Language[] = ['uz', 'ru', 'en', 'es', 'zh'];
