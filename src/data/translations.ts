import type { DishCategoryId, Language, MenuCategoryId } from '../types/restaurant';

export interface TranslationBundle {
  nav: {
    menu: string;
    qrMenu: string;
    reserve: string;
    location: string;
    reserveCta: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    exploreMenu: string;
    openQrMenu: string;
    callNow: string;
    hoursLabel: string;
    addressLabel: string;
    phoneLabel: string;
    viewLabel: string;
    viewValue: string;
  };
  menu: {
    sectionTitle: string;
    sectionSubtitle: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearch: string;
    categories: Record<MenuCategoryId, string>;
    currency: string;
    signatureLabel: string;
    ingredientsLabel: string;
    addToOrder: string;
    inSelection: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    dishesCount: (count: number) => string;
    qrButton: string;
  };
  selection: {
    barTitle: string;
    itemsLabel: (count: number) => string;
    viewList: string;
    drawerTitle: string;
    drawerSubtitle: string;
    totalLabel: string;
    clearAll: string;
    attachToReservation: string;
    close: string;
    emptyNote: string;
  };
  qrModal: {
    title: string;
    subtitle: string;
    scanHint: string;
    copyLink: string;
    copied: string;
    printCard: string;
    close: string;
  };
  reservation: {
    sectionTitle: string;
    sectionSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    guestsUnit: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitButton: string;
    submittingButton: string;
    hoursHint: string;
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
      sentViaTelegram: string;
      awaitingBotSetup: string;
      newReservation: string;
      guestLabel: string;
      dateTimeLabel: string;
      guestsCountLabel: string;
    };
  };
  location: {
    sectionTitle: string;
    sectionSubtitle: string;
    addressTitle: string;
    hoursTitle: string;
    phoneTitle: string;
    yandexMaps: string;
    googleMaps: string;
    callButton: string;
    landmarkNote: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
  categoryShort: Record<DishCategoryId, string>;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  uz: {
    nav: {
      menu: 'Menyu',
      qrMenu: 'QR-Menyu',
      reserve: 'Bron qilish',
      location: 'Manzil',
      reserveCta: 'Stol bron qilish',
    },
    hero: {
      kicker: 'Samarqand · Bibi Xonim yonida',
      headline: 'Sharqona mehmondo‘stlik va zamonaviy ta’m uyg‘unligi',
      subheadline:
        'Bibi Xonim masjidi manzarasida milliy o‘zbek taomlari, cho‘g‘da pishgan shashliklar va saralangan yevropa oshxonasi.',
      exploreMenu: 'Menyuni ko‘rish',
      openQrMenu: 'QR-Menyu kodi',
      callNow: 'Qo‘ng‘iroq qilish',
      hoursLabel: 'Ish vaqti',
      addressLabel: 'Manzil',
      phoneLabel: 'Telefon',
      viewLabel: 'Muhit',
      viewValue: 'Bibi Xonim terasasi',
    },
    menu: {
      sectionTitle: 'Interaktiv QR-Menyu',
      sectionSubtitle:
        'Kategoriyani tanlang yoki taom nomi va tarkibi bo‘yicha tezkor qidiring. Barcha narxlar so‘mda ko‘rsatilgan.',
      searchPlaceholder: 'Taom nomi yoki masalliq bo‘yicha qidirish...',
      searchAria: 'Menyudan qidirish',
      clearSearch: 'Qidiruvni tozalash',
      categories: {
        all: 'Hammasi',
        national: 'Milliy taomlar',
        european: 'Yevropa taomlari',
        shashlik: 'Shashliklar',
        salads: 'Salatlar',
        drinks: 'Ichimliklar',
        desserts: 'Desertlar',
      },
      currency: 'so‘m',
      signatureLabel: 'Bosh oshpaz tavsiyasi',
      ingredientsLabel: 'Tarkibi',
      addToOrder: 'Tanlash',
      inSelection: 'Tanlangan',
      emptyTitle: 'Hech qanday taom topilmadi',
      emptySubtitle: 'Boshqa so‘z bilan qidiring yoki barcha kategoriyalarni ko‘ring.',
      resetFilters: 'Barcha taomlarni ko‘rsatish',
      dishesCount: (count) => `${count} ta taom`,
      qrButton: 'QR-kodni ko‘rish',
    },
    selection: {
      barTitle: 'Stol uchun tanlangan taomlar',
      itemsLabel: (count) => `${count} ta pozitsiya`,
      viewList: 'Ro‘yxatni ochish',
      drawerTitle: 'Tanlangan taomlar',
      drawerSubtitle: 'Ofitsiantga ko‘rsating yoki bron izohiga biriktiring.',
      totalLabel: 'Taxminiy jami',
      clearAll: 'Tozalash',
      attachToReservation: 'Bron izohiga qo‘shish',
      close: 'Yopish',
      emptyNote: 'Hozircha taom tanlanmagan.',
    },
    qrModal: {
      title: 'Zargaron QR-Menyu',
      subtitle: 'Stoldagi mehmonlar ushbu QR-kod orqali menyuni uch tilda ochishlari mumkin.',
      scanHint: 'Kamera bilan skanerlang yoki havolani nusxalang',
      copyLink: 'Havolani nusxalash',
      copied: 'Havola nusxalandi',
      printCard: 'Chop etish',
      close: 'Yopish',
    },
    reservation: {
      sectionTitle: 'Stol bron qilish',
      sectionSubtitle:
        'Kechki ovqat, oilaviy uchrashuv yoki sayohatchilar guruhi uchun oldindan joy band qiling. So‘rov administrator Telegramiga yuboriladi.',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan, Azizbek Rahimov',
      phoneLabel: 'Telefon raqamingiz',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Sana',
      timeLabel: 'Vaqt',
      guestsLabel: 'Mehmonlar soni',
      guestsUnit: 'kishi',
      notesLabel: 'Qo‘shimcha izoh (ixtiyoriy)',
      notesPlaceholder: 'Terasadan joy, bolalar stulchasi yoki maxsus istaklar...',
      submitButton: 'Bron qilish',
      submittingButton: 'Yuborilmoqda...',
      hoursHint: 'Dushanba–Shanba 11:00–23:00 · Yakshanba 11:00–22:00',
      telegramNote: 'Bron ma’lumotlari Zargaron administratorining Telegram botiga yuboriladi.',
      errors: {
        nameRequired: 'Iltimos, ismingizni kiriting.',
        nameTooShort: 'Ism kamida 2 ta harfdan iborat bo‘lishi kerak.',
        phoneRequired: 'Iltimos, telefon raqamingizni kiriting.',
        phoneInvalid: 'To‘g‘ri telefon raqamini kiriting (masalan, +998 90 123 45 67).',
        dateRequired: 'Iltimos, sanani tanlang.',
        datePast: 'O‘tib ketgan sanani tanlab bo‘lmaydi.',
        timeRequired: 'Iltimos, tashrif vaqtini tanlang.',
        timeOutsideHours: 'Tanlangan vaqt restoran ish soatlaridan tashqarida.',
        guestsInvalid: 'Mehmonlar soni 1 dan 30 gacha bo‘lishi kerak.',
        serverError: 'So‘rovni yuborishda xatolik yuz berdi. Iltimos, qayta urinib ko‘ring.',
      },
      confirmation: {
        title: 'Bron so‘rovi qabul qilindi',
        referenceLabel: 'Bron raqami',
        sentViaTelegram: 'So‘rov Telegram orqali administratorga muvaffaqiyatli yuborildi.',
        awaitingBotSetup:
          'So‘rov saqlandi. Jonli Telegram xabari uchun server sozlamalariga TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID kiriting.',
        newReservation: 'Yangi bron qilish',
        guestLabel: 'Mehmon',
        dateTimeLabel: 'Sana va vaqt',
        guestsCountLabel: 'Mehmonlar',
      },
    },
    location: {
      sectionTitle: 'Manzil va aloqa',
      sectionSubtitle:
        'Samarqandning qoq tarixiy markazida, Bibi Xonim masjidi va piyodalar xiyoboni yonida joylashganmiz.',
      addressTitle: 'Restoran manzili',
      hoursTitle: 'Ish vaqti',
      phoneTitle: 'Aloqa va bron',
      yandexMaps: 'Yandex Xaritalarda ochish',
      googleMaps: 'Google Xaritalarda ochish',
      callButton: 'To‘g‘ridan-to‘g‘ri qo‘ng‘iroq',
      landmarkNote: 'Islom Karimov piyodalar ko‘chasidan 1 daqiqalik piyoda yo‘l.',
    },
    footer: {
      tagline: 'Samarqand · Milliy va Yevropa oshxonasi',
      rights: 'Zargaron Restaurant. Barcha huquqlar himoyalangan.',
    },
    categoryShort: {
      national: 'Milliy',
      european: 'Yevropa',
      shashlik: 'Shashlik',
      salads: 'Salat',
      drinks: 'Ichimlik',
      desserts: 'Desert',
    },
  },
  ru: {
    nav: {
      menu: 'Меню',
      qrMenu: 'QR-Меню',
      reserve: 'Бронь стола',
      location: 'Контакты',
      reserveCta: 'Забронировать',
    },
    hero: {
      kicker: 'Самарканд · Рядом с мечетью Биби-Ханум',
      headline: 'Восточное гостеприимство и изысканная кухня Самарканда',
      subheadline:
        'Национальные узбекские блюда, шашлыки на углях и классика европейской кухни с видом на исторический центр.',
      exploreMenu: 'Смотреть меню',
      openQrMenu: 'QR-код меню',
      callNow: 'Позвонить',
      hoursLabel: 'Часы работы',
      addressLabel: 'Адрес',
      phoneLabel: 'Телефон',
      viewLabel: 'Атмосфера',
      viewValue: 'Терраса у Биби-Ханум',
    },
    menu: {
      sectionTitle: 'Интерактивное QR-Меню',
      sectionSubtitle:
        'Выберите категорию или воспользуйтесь быстрым поиском по названию и ингредиентам. Цены указаны в сумах.',
      searchPlaceholder: 'Поиск блюда или ингредиента...',
      searchAria: 'Поиск по меню',
      clearSearch: 'Очистить поиск',
      categories: {
        all: 'Все блюда',
        national: 'Национальные блюда',
        european: 'Европейская кухня',
        shashlik: 'Шашлыки',
        salads: 'Салаты',
        drinks: 'Напитки',
        desserts: 'Десерты',
      },
      currency: 'сум',
      signatureLabel: 'Выбор шефа',
      ingredientsLabel: 'Состав',
      addToOrder: 'Выбрать',
      inSelection: 'В списке',
      emptyTitle: 'Блюда не найдены',
      emptySubtitle: 'Попробуйте изменить поисковый запрос или сбросить фильтр категории.',
      resetFilters: 'Показать всё меню',
      dishesCount: (count) => `${count} блюд`,
      qrButton: 'Показать QR-код',
    },
    selection: {
      barTitle: 'Выбранные блюда для стола',
      itemsLabel: (count) => `${count} поз.`,
      viewList: 'Открыть список',
      drawerTitle: 'Ваш выбор',
      drawerSubtitle: 'Покажите официанту или добавьте в комментарий к бронированию.',
      totalLabel: 'Итого ориентировочно',
      clearAll: 'Очистить',
      attachToReservation: 'Добавить к брони',
      close: 'Закрыть',
      emptyNote: 'Вы пока не выбрали блюда.',
    },
    qrModal: {
      title: 'QR-Меню Zargaron',
      subtitle: 'Гости за столиком могут отсканировать код и открыть меню на узбекском, русском или английском.',
      scanHint: 'Отсканируйте камерой телефона или скопируйте ссылку',
      copyLink: 'Копировать ссылку',
      copied: 'Ссылка скопирована',
      printCard: 'Печать',
      close: 'Закрыть',
    },
    reservation: {
      sectionTitle: 'Бронирование стола',
      sectionSubtitle:
        'Забронируйте столик для ужина, семейной встречи или туристической группы. Заявка отправляется администратору в Telegram.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Азизбек Рахимов',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Дата',
      timeLabel: 'Время',
      guestsLabel: 'Количество гостей',
      guestsUnit: 'чел.',
      notesLabel: 'Комментарий (необязательно)',
      notesPlaceholder: 'Столик на террасе, детский стульчик или особые пожелания...',
      submitButton: 'Забронировать стол',
      submittingButton: 'Отправка...',
      hoursHint: 'Пн–Сб 11:00–23:00 · Вс 11:00–22:00',
      telegramNote: 'Данные бронирования отправляются в Telegram-бот администратора Zargaron.',
      errors: {
        nameRequired: 'Пожалуйста, укажите ваше имя.',
        nameTooShort: 'Имя должно содержать минимум 2 символа.',
        phoneRequired: 'Пожалуйста, укажите номер телефона.',
        phoneInvalid: 'Введите корректный номер телефона (например, +998 90 123 45 67).',
        dateRequired: 'Пожалуйста, выберите дату.',
        datePast: 'Нельзя выбрать прошедшую дату.',
        timeRequired: 'Пожалуйста, выберите время.',
        timeOutsideHours: 'Выбранное время вне часов работы ресторана.',
        guestsInvalid: 'Количество гостей должно быть от 1 до 30.',
        serverError: 'Ошибка при отправке заявки. Пожалуйста, попробуйте снова.',
      },
      confirmation: {
        title: 'Заявка на бронь принята',
        referenceLabel: 'Номер брони',
        sentViaTelegram: 'Заявка успешно доставлена администратору в Telegram.',
        awaitingBotSetup:
          'Заявка оформлена. Для отправки в Telegram укажите TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID в настройках сервера.',
        newReservation: 'Новая бронь',
        guestLabel: 'Гость',
        dateTimeLabel: 'Дата и время',
        guestsCountLabel: 'Гостей',
      },
    },
    location: {
      sectionTitle: 'Расположение и контакты',
      sectionSubtitle:
        'Мы находимся в самом сердце исторического Самарканда, в шаге от мечети Биби-Ханум и пешеходной улицы.',
      addressTitle: 'Адрес ресторана',
      hoursTitle: 'Режим работы',
      phoneTitle: 'Телефон и бронь',
      yandexMaps: 'Открыть в Яндекс Картах',
      googleMaps: 'Открыть в Google Картах',
      callButton: 'Позвонить напрямую',
      landmarkNote: 'В 1 минуте пешком от пешеходной улицы Ислама Каримова.',
    },
    footer: {
      tagline: 'Самарканд · Национальная и Европейская кухня',
      rights: 'Zargaron Restaurant. Все права защищены.',
    },
    categoryShort: {
      national: 'Национальная',
      european: 'Европейская',
      shashlik: 'Шашлык',
      salads: 'Салат',
      drinks: 'Напиток',
      desserts: 'Десерт',
    },
  },
  en: {
    nav: {
      menu: 'Menu',
      qrMenu: 'QR Menu',
      reserve: 'Reserve',
      location: 'Location',
      reserveCta: 'Reserve Table',
    },
    hero: {
      kicker: 'Samarkand · Steps from Bibi-Khanym',
      headline: 'Oriental hospitality meets refined Samarkand dining',
      subheadline:
        'Authentic Uzbek heritage cuisine, charcoal-grilled shashlik, and curated European classics near the historic Bibi-Khanym Mosque.',
      exploreMenu: 'Explore Menu',
      openQrMenu: 'QR Menu Code',
      callNow: 'Call Restaurant',
      hoursLabel: 'Opening Hours',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      viewLabel: 'Setting',
      viewValue: 'Bibi-Khanym Terrace',
    },
    menu: {
      sectionTitle: 'Interactive QR Menu',
      sectionSubtitle:
        'Browse by category or search instantly by dish name and ingredients. All prices are shown in Uzbek Som (UZS).',
      searchPlaceholder: 'Search dish or ingredient...',
      searchAria: 'Search menu',
      clearSearch: 'Clear search',
      categories: {
        all: 'All Dishes',
        national: 'National Dishes',
        european: 'European Cuisine',
        shashlik: 'Shashlik',
        salads: 'Salads',
        drinks: 'Drinks',
        desserts: 'Desserts',
      },
      currency: 'UZS',
      signatureLabel: 'Chef Signature',
      ingredientsLabel: 'Ingredients',
      addToOrder: 'Select',
      inSelection: 'Selected',
      emptyTitle: 'No matching dishes found',
      emptySubtitle: 'Try a different keyword or view all menu categories.',
      resetFilters: 'Show Full Menu',
      dishesCount: (count) => `${count} dishes`,
      qrButton: 'View QR Code',
    },
    selection: {
      barTitle: 'Selected Dishes for Your Table',
      itemsLabel: (count) => `${count} items`,
      viewList: 'Open List',
      drawerTitle: 'Your Selection',
      drawerSubtitle: 'Show this list to your waiter or attach it to your table reservation.',
      totalLabel: 'Estimated Total',
      clearAll: 'Clear',
      attachToReservation: 'Attach to Reservation',
      close: 'Close',
      emptyNote: 'No dishes selected yet.',
    },
    qrModal: {
      title: 'Zargaron QR Menu',
      subtitle: 'Guests at the table can scan this QR code to open the digital menu in UZ, RU, or EN.',
      scanHint: 'Scan with your phone camera or copy the direct link',
      copyLink: 'Copy Menu Link',
      copied: 'Link Copied',
      printCard: 'Print Card',
      close: 'Close',
    },
    reservation: {
      sectionTitle: 'Reserve a Table',
      sectionSubtitle:
        'Book ahead for evening dining, family gatherings, or travel groups. Your request is forwarded to our manager via Telegram.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Azizbek Rahimov',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Date',
      timeLabel: 'Time',
      guestsLabel: 'Guests',
      guestsUnit: 'guests',
      notesLabel: 'Special Notes (optional)',
      notesPlaceholder: 'Terrace seating, high chair, or celebration request...',
      submitButton: 'Reserve Table',
      submittingButton: 'Sending...',
      hoursHint: 'Mon–Sat 11:00–23:00 · Sun 11:00–22:00',
      telegramNote: 'Reservation details are delivered directly to the Zargaron Telegram bot.',
      errors: {
        nameRequired: 'Please enter your name.',
        nameTooShort: 'Name must be at least 2 characters.',
        phoneRequired: 'Please enter your phone number.',
        phoneInvalid: 'Enter a valid phone number (e.g. +998 90 123 45 67).',
        dateRequired: 'Please choose a date.',
        datePast: 'Date cannot be in the past.',
        timeRequired: 'Please choose a dining time.',
        timeOutsideHours: 'Selected time is outside our opening hours.',
        guestsInvalid: 'Number of guests must be between 1 and 30.',
        serverError: 'Could not send reservation. Please try again.',
      },
      confirmation: {
        title: 'Reservation Request Received',
        referenceLabel: 'Booking Reference',
        sentViaTelegram: 'Your reservation was delivered to our manager via Telegram.',
        awaitingBotSetup:
          'Request recorded. Add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in server secrets to enable live Telegram dispatch.',
        newReservation: 'Make Another Reservation',
        guestLabel: 'Guest',
        dateTimeLabel: 'Date & Time',
        guestsCountLabel: 'Party Size',
      },
    },
    location: {
      sectionTitle: 'Location & Contact',
      sectionSubtitle:
        'Located in the historic heart of Samarkand, right off the Islam Karimov pedestrian promenade near Bibi-Khanym Mosque.',
      addressTitle: 'Address',
      hoursTitle: 'Opening Hours',
      phoneTitle: 'Direct Contact',
      yandexMaps: 'Open in Yandex Maps',
      googleMaps: 'Open in Google Maps',
      callButton: 'Call Directly',
      landmarkNote: '1-minute walk from Islam Karimov pedestrian boulevard.',
    },
    footer: {
      tagline: 'Samarkand · National & European Cuisine',
      rights: 'Zargaron Restaurant. All rights reserved.',
    },
    categoryShort: {
      national: 'National',
      european: 'European',
      shashlik: 'Shashlik',
      salads: 'Salad',
      drinks: 'Drink',
      desserts: 'Dessert',
    },
  },
};
