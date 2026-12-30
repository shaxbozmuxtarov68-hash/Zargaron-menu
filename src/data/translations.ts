import type {
  DishCategoryId,
  GalleryPerspective,
  Language,
  MenuCategoryId,
} from '../types/restaurant';

export interface TranslationBundle {
  nav: {
    menu: string;
    gallery: string;
    reviews: string;
    reserve: string;
    location: string;
    reserveCta: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    exploreMenu: string;
    reserveTable: string;
    openQrMenu: string;
    scrollDown: string;
    addressLabel: string;
    hoursLabel: string;
    phoneLabel: string;
    viewLabel: string;
    viewValue: string;
    emblemCaption: string;
  };
  menu: {
    sectionTitle: string;
    sectionSubtitle: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearch: string;
    serviceNotice: string;
    dishesCount: (count: number) => string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    addToOrder: string;
    currency: string;
    signatureLabel: string;
    qrButton: string;
    categories: Record<MenuCategoryId, string>;
  };
  categoryShort: Record<DishCategoryId, string>;
  gallery: {
    sectionTitle: string;
    sectionSubtitle: string;
    perspectives: Record<GalleryPerspective, string>;
    openPhoto: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
    photosCount: (count: number) => string;
  };
  reviews: {
    sectionTitle: string;
    sectionSubtitle: string;
    averageLabel: string;
    reviewsCount: (count: number) => string;
    formTitle: string;
    formSubtitle: string;
    authorLabel: string;
    authorPlaceholder: string;
    originLabel: string;
    originPlaceholder: string;
    ratingLabel: string;
    commentLabel: string;
    commentPlaceholder: string;
    submitButton: string;
    successMessage: string;
    starAria: (star: number) => string;
    errors: {
      authorRequired: string;
      authorTooShort: string;
      ratingInvalid: string;
      commentRequired: string;
      commentTooShort: string;
    };
  };
  selection: {
    barTitle: string;
    itemsLabel: (count: number) => string;
    viewList: string;
    drawerTitle: string;
    drawerSubtitle: string;
    emptyNote: string;
    totalLabel: string;
    subtotalLabel: string;
    serviceChargeLabel: string;
    grandTotalLabel: string;
    serviceHint: string;
    showToWaiter: string;
    receiptTitle: string;
    receiptSubtitle: string;
    backToCart: string;
    printReceipt: string;
    attachToReservation: string;
    clearAll: string;
    close: string;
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
  };
  location: {
    sectionTitle: string;
    sectionSubtitle: string;
    addressTitle: string;
    hoursTitle: string;
    phoneTitle: string;
    socialsTitle: string;
    yandexMaps: string;
    googleMaps: string;
    callButton: string;
    landmarkNote: string;
    instagramLabel: string;
    telegramLabel: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  uz: {
    nav: {
      menu: 'Menyu',
      gallery: 'Galereya',
      reviews: 'Sharhlar',
      reserve: 'Bron qilish',
      location: 'Manzil',
      reserveCta: 'Stol bron qilish',
    },
    hero: {
      kicker: 'Samarqand · Bibi Xonim masjidi yonida',
      headline: 'Samarqand mehmondo‘stligi va nafis Sharq taomlari',
      subheadline:
        'Bibi Xonim masjidi manzarali 2-qavat panoramali zali, an’anaviy o‘zbek va yevropa oshxonasi, ko‘p tilli QR-menyu hamda tezkor stol bron qilish.',
      exploreMenu: 'Menyuni ko‘rish',
      reserveTable: 'Stol bron qilish',
      openQrMenu: 'QR-menyu',
      scrollDown: 'SCROLL DOWN · PASTGA · ',
      addressLabel: 'Manzil',
      hoursLabel: 'Ish vaqti',
      phoneLabel: 'Telefon',
      viewLabel: 'Muhit',
      viewValue: 'Bibi Xonim gumbaziga panoramali zal va terasa',
      emblemCaption: 'Samarqand · Zargaron Restaurant',
    },
    menu: {
      sectionTitle: 'Rasmiy menyu',
      sectionSubtitle:
        'Barcha taomlar, vazn va aniq so‘mdagi narxlar. Taomlarni tanlab, stol broningizga biriktirishingiz mumkin.',
      searchPlaceholder: 'Taom yoki tarkib bo‘yicha qidirish (masalan: osh, shashlik, steyk)...',
      searchAria: 'Menyudan qidirish',
      clearSearch: 'Qidiruvni tozalash',
      serviceNotice: 'Xizmat ko‘rsatish haqi: 15%',
      dishesCount: (count) => `${count} ta taom`,
      emptyTitle: 'Mos taom topilmadi',
      emptySubtitle: 'Boshqa kalit so‘z kiriting yoki barcha kategoriyalarni ko‘ring.',
      resetFilters: 'Filtrni tiklash',
      addToOrder: 'Tanlash',
      currency: 'so‘m',
      signatureLabel: 'Tavsiya',
      qrButton: 'QR-menyu',
      categories: {
        all: 'Barchasi',
        cold_snacks: 'Sovuq gazaklar',
        salads: 'Salatlar',
        soups: 'Sho‘rvalar',
        mains: 'Asosiy taomlar',
        steaks: 'Steyklar',
        banquet: 'Banket menyusi',
        shashlik: 'Shashliklar',
        sides_bread: 'Garnir va non',
        desserts: 'Desertlar',
        drinks: 'Ichimliklar',
      },
    },
    categoryShort: {
      cold_snacks: 'Gazak',
      salads: 'Salat',
      soups: 'Sho‘rva',
      mains: 'Asosiy taom',
      steaks: 'Steyk',
      banquet: 'Banket (4–6 kishi)',
      shashlik: 'Shashlik',
      sides_bread: 'Garnir / Non',
      desserts: 'Desert',
      drinks: 'Ichimlik',
    },
    gallery: {
      sectionTitle: 'Restoran muhiti va galereya',
      sectionSubtitle:
        'Zargaron restoranining tashqi me’morchiligi, Samarqand naqshli panoramali zali va mehmonlarimiz nigohidagi manzaralar.',
      perspectives: {
        all: 'Barcha suratlar',
        exterior: 'Tashqaridan',
        interior: 'Ichkaridan',
        guest_view: 'Mehmonlar nazaridan',
      },
      openPhoto: 'Suratni kattalashtirib ko‘rish',
      closeLightbox: 'Yopish',
      prevPhoto: 'Oldingi surat',
      nextPhoto: 'Keyingi surat',
      photosCount: (count) => `${count} ta surat`,
    },
    reviews: {
      sectionTitle: 'Mehmonlarimiz sharhlari',
      sectionSubtitle:
        'Samarqand aholisi va dunyo bo‘ylab tashrif buyurgan mehmonlarning taassurotlari. O‘z fikringizni ham qoldiring.',
      averageLabel: 'O‘rtacha baho',
      reviewsCount: (count) => `${count} ta sharh`,
      formTitle: 'Sharh qoldirish',
      formSubtitle: 'Taomlar, xizmat va muhit haqidagi taassurotlaringiz biz uchun muhim.',
      authorLabel: 'Ismingiz',
      authorPlaceholder: 'Masalan, Madina Karimova',
      originLabel: 'Shahar yoki mamlakat (ixtiyoriy)',
      originPlaceholder: 'Masalan, Samarqand',
      ratingLabel: 'Bahoyingiz',
      commentLabel: 'Sharhingiz',
      commentPlaceholder: 'Taomlar, xizmat va restoran muhiti haqida yozing...',
      submitButton: 'Sharhni joylash',
      successMessage: 'Rahmat! Sharhingiz muvaffaqiyatli qo‘shildi.',
      starAria: (star) => `${star} ball (5 dan)`,
      errors: {
        authorRequired: 'Iltimos, ismingizni kiriting.',
        authorTooShort: 'Ism kamida 2 ta harfdan iborat bo‘lishi kerak.',
        ratingInvalid: '1 dan 5 gacha baho tanlang.',
        commentRequired: 'Iltimos, sharhingizni yozing.',
        commentTooShort: 'Sharh kamida 10 ta belgidan iborat bo‘lishi kerak.',
      },
    },
    selection: {
      barTitle: 'Tanlangan taomlar',
      itemsLabel: (count) => `${count} ta pozitsiya`,
      viewList: 'Ro‘yxatni ko‘rish',
      drawerTitle: 'Stol uchun tanlangan taomlar',
      drawerSubtitle:
        'Ofitsiantga ko‘rsatishingiz yoki stol bron qilish izohiga biriktirishingiz mumkin.',
      emptyNote: 'Hozircha taom tanlanmagan.',
      totalLabel: 'Jami (15% bilan)',
      subtotalLabel: 'Taomlar summasi',
      serviceChargeLabel: 'Xizmat haqi (15%)',
      grandTotalLabel: 'Jami to‘lov',
      serviceHint: '15% xizmat haqi kiritilgan',
      showToWaiter: 'Ofitsiantga ko‘rsatish',
      receiptTitle: 'Buyurtma cheki',
      receiptSubtitle: 'Ushbu ekranni ofitsiantga ko‘rsating — buyurtmangiz darhol oshxonaga uzatiladi.',
      backToCart: 'Savatchaga qaytish',
      printReceipt: 'Chekni chop etish',
      attachToReservation: 'Stol broniga biriktirish',
      clearAll: 'Tozalash',
      close: 'Yopish',
    },
    qrModal: {
      title: 'Zargaron QR-menyu',
      subtitle:
        'Mehmonlar telefon kamerasi orqali ushbu kodni skanerlab, 5 tildagi menyuni darhol ochishi mumkin.',
      scanHint: 'Skanerlash yoki havolani nusxalash',
      copyLink: 'Havolani nusxalash',
      copied: 'Nusxalandi',
      printCard: 'Chop etish',
      close: 'Yopish',
    },
    reservation: {
      sectionTitle: 'Stol bron qilish',
      sectionSubtitle:
        'Sana, vaqt va mehmonlar sonini kiriting — so‘rovingiz to‘g‘ridan-to‘g‘ri Zargaron administratorining Telegram botiga yuboriladi.',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan, Azizbek Rahimov',
      phoneLabel: 'Telefon raqamingiz',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Sana',
      timeLabel: 'Vaqt',
      guestsLabel: 'Mehmonlar soni',
      guestsUnit: 'kishi',
      notesLabel: 'Izoh (ixtiyoriy)',
      notesPlaceholder: 'Masalan: 2-qavat panoramali zal, oilaviy kechki ovqat...',
      hoursHint: 'Ish vaqti: Du–Sha 11:00–23:00 · Ya 11:00–22:00',
      submitButton: 'Bron qilish',
      submittingButton: 'Yuborilmoqda...',
      telegramNote:
        'Administrator tasdiqlashi uchun aloqa raqamingiz to‘g‘ri kiritilganiga ishonch hosil qiling.',
      errors: {
        nameRequired: 'Iltimos, ismingizni kiriting.',
        nameTooShort: 'Ism kamida 2 ta harfdan iborat bo‘lishi kerak.',
        phoneRequired: 'Iltimos, telefon raqamingizni kiriting.',
        phoneInvalid: 'To‘g‘ri telefon raqamini kiriting (masalan, +998 90 199 99 88).',
        dateRequired: 'Sanani tanlang.',
        datePast: 'O‘tgan sanani tanlab bo‘lmaydi.',
        timeRequired: 'Vaqtni tanlang.',
        timeOutsideHours: 'Tanlangan vaqt ish vaqtidan tashqarida (Du–Sha 11:00–23:00, Ya 11:00–22:00).',
        guestsInvalid: 'Mehmonlar soni 1 dan 30 gacha bo‘lishi kerak.',
        serverError: 'So‘rov yuborishda xatolik yuz berdi. Qayta urinib ko‘ring yoki qo‘ng‘iroq qiling.',
      },
      confirmation: {
        title: 'Bron so‘rovingiz qabul qilindi',
        referenceLabel: 'Bron raqami',
        guestLabel: 'Mehmon',
        dateTimeLabel: 'Sana va vaqt',
        guestsCountLabel: 'Mehmonlar soni',
        sentViaTelegram: 'So‘rov Telegram orqali Zargaron administratoriga muvaffaqiyatli yuborildi.',
        awaitingBotSetup:
          'So‘rov qabul qilindi. Telegram bot tokeni sozlangach, xabarlar avtomatik ravishda administratorga yetib boradi.',
        newReservation: 'Yangi bron yaratish',
      },
    },
    location: {
      sectionTitle: 'Joylashuv va ijtimoiy tarmoqlar',
      sectionSubtitle:
        'Samarqandning qoq markazida, Bibi Xonim masjidi yaqinida joylashganmiz. Yangiliklarimizni Instagram va Telegramda kuzating.',
      addressTitle: 'Manzil',
      hoursTitle: 'Ish vaqti',
      phoneTitle: 'Aloqa va tezkor bron',
      socialsTitle: 'Ijtimoiy tarmoqlar',
      yandexMaps: 'Yandex Xaritalar',
      googleMaps: 'Google Xaritalar',
      callButton: 'Qo‘ng‘iroq qilish',
      landmarkNote: 'Mo‘ljal: Bibi Xonim masjidi va Islom Karimov ko‘chasi, 10',
      instagramLabel: 'Instagram',
      telegramLabel: 'Telegram',
    },
    footer: {
      tagline: 'Samarqand · Milliy va Yevropa oshxonasi · Rasmiy QR-menyu',
      rights: 'Zargaron Restaurant. Barcha huquqlar himoyalangan.',
    },
  },
  ru: {
    nav: {
      menu: 'Меню',
      gallery: 'Галерея',
      reviews: 'Отзывы',
      reserve: 'Бронь',
      location: 'Контакты',
      reserveCta: 'Забронировать',
    },
    hero: {
      kicker: 'Самарканд · Рядом с мечетью Биби-Ханум',
      headline: 'Восточное гостеприимство в самом сердце Самарканда',
      subheadline:
        'Панорамный зал 2-го этажа с видом на Биби-Ханум, традиционная узбекская и европейская кухня, интерактивное QR-меню на 5 языках и мгновенное бронирование.',
      exploreMenu: 'Смотреть меню',
      reserveTable: 'Забронировать стол',
      openQrMenu: 'QR-меню',
      scrollDown: 'SCROLL DOWN · ВНИЗ · ',
      addressLabel: 'Адрес',
      hoursLabel: 'Часы работы',
      phoneLabel: 'Телефон',
      viewLabel: 'Атмосфера',
      viewValue: 'Панорамный зал и терраса с видом на Биби-Ханум',
      emblemCaption: 'Самарканд · Zargaron Restaurant',
    },
    menu: {
      sectionTitle: 'Официальное меню',
      sectionSubtitle:
        'Полное меню ресторана Zargaron с точными ценами в сумах. Добавьте блюда в список, чтобы прикрепить их к бронированию.',
      searchPlaceholder: 'Поиск по блюду или составу (например: плов, шашлык, стейк)...',
      searchAria: 'Поиск по меню',
      clearSearch: 'Очистить поиск',
      serviceNotice: 'Обслуживание: 15%',
      dishesCount: (count) => `${count} блюд`,
      emptyTitle: 'Блюда не найдены',
      emptySubtitle: 'Попробуйте другое название или сбросьте выбранные фильтры.',
      resetFilters: 'Сбросить фильтры',
      addToOrder: 'Выбрать',
      currency: 'сум',
      signatureLabel: 'Хит',
      qrButton: 'QR-меню',
      categories: {
        all: 'Все',
        cold_snacks: 'Холодные закуски',
        salads: 'Салаты',
        soups: 'Супы',
        mains: 'Вторые блюда',
        steaks: 'Стейки',
        banquet: 'Банкетное меню',
        shashlik: 'Шашлык',
        sides_bread: 'Гарниры и хлеб',
        desserts: 'Десерты',
        drinks: 'Напитки',
      },
    },
    categoryShort: {
      cold_snacks: 'Закуска',
      salads: 'Салат',
      soups: 'Суп',
      mains: 'Горячее',
      steaks: 'Стейк',
      banquet: 'Банкет (4–6 перс.)',
      shashlik: 'Шашлык',
      sides_bread: 'Гарнир / Хлеб',
      desserts: 'Десерт',
      drinks: 'Напиток',
    },
    gallery: {
      sectionTitle: 'Галерея ресторана',
      sectionSubtitle:
        'Посмотрите на Zargaron снаружи, изнутри панорамного зала и глазами наших гостей на закате.',
      perspectives: {
        all: 'Все фото',
        exterior: 'Снаружи',
        interior: 'Внутри',
        guest_view: 'Глазами гостей',
      },
      openPhoto: 'Открыть фото в полном размере',
      closeLightbox: 'Закрыть',
      prevPhoto: 'Предыдущее фото',
      nextPhoto: 'Следующее фото',
      photosCount: (count) => `${count} фото`,
    },
    reviews: {
      sectionTitle: 'Отзывы гостей',
      sectionSubtitle:
        'Впечатления жителей Самарканда и путешественников со всего мира. Будем рады и вашему отзыву.',
      averageLabel: 'Средняя оценка',
      reviewsCount: (count) => `${count} отзывов`,
      formTitle: 'Оставить отзыв',
      formSubtitle: 'Поделитесь впечатлениями о кухне, сервисе и атмосфере Zargaron.',
      authorLabel: 'Ваше имя',
      authorPlaceholder: 'Например, Алексей Смирнов',
      originLabel: 'Город или страна (необязательно)',
      originPlaceholder: 'Например, Самарканд',
      ratingLabel: 'Ваша оценка',
      commentLabel: 'Ваш отзыв',
      commentPlaceholder: 'Расскажите о понравившихся блюдах и обслуживании...',
      submitButton: 'Опубликовать отзыв',
      successMessage: 'Спасибо! Ваш отзыв успешно опубликован.',
      starAria: (star) => `${star} из 5 звёзд`,
      errors: {
        authorRequired: 'Пожалуйста, укажите ваше имя.',
        authorTooShort: 'Имя должно содержать минимум 2 символа.',
        ratingInvalid: 'Выберите оценку от 1 до 5.',
        commentRequired: 'Пожалуйста, напишите текст отзыва.',
        commentTooShort: 'Отзыв должен содержать минимум 10 символов.',
      },
    },
    selection: {
      barTitle: 'Выбранные блюда',
      itemsLabel: (count) => `${count} поз.`,
      viewList: 'Открыть список',
      drawerTitle: 'Ваш выбор блюд',
      drawerSubtitle:
        'Покажите список официанту или добавьте его в комментарий к бронированию стола.',
      emptyNote: 'Вы ещё не выбрали блюда.',
      totalLabel: 'Итого (с 15%)',
      subtotalLabel: 'Сумма блюд',
      serviceChargeLabel: 'Обслуживание (15%)',
      grandTotalLabel: 'К оплате',
      serviceHint: 'Включая 15% за обслуживание',
      showToWaiter: 'Показать официанту',
      receiptTitle: 'Чек для официанта',
      receiptSubtitle: 'Покажите этот экран официанту для быстрого оформления вашего заказа.',
      backToCart: 'Вернуться в корзину',
      printReceipt: 'Печать чека',
      attachToReservation: 'Добавить к брони стола',
      clearAll: 'Очистить',
      close: 'Закрыть',
    },
    qrModal: {
      title: 'QR-меню Zargaron',
      subtitle:
        'Отсканируйте код камерой смартфона, чтобы открыть официальное меню на 5 языках прямо за столом.',
      scanHint: 'Наведите камеру или скопируйте ссылку',
      copyLink: 'Копировать ссылку',
      copied: 'Скопировано',
      printCard: 'Печать',
      close: 'Закрыть',
    },
    reservation: {
      sectionTitle: 'Бронирование стола',
      sectionSubtitle:
        'Выберите дату, время и количество гостей — заявка мгновенно отправляется администратору в Telegram.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Тимур Каримов',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Дата',
      timeLabel: 'Время',
      guestsLabel: 'Гостей',
      guestsUnit: 'чел.',
      notesLabel: 'Пожелания (необязательно)',
      notesPlaceholder: 'Например: панорамный зал 2-го этажа, семейный ужин...',
      hoursHint: 'Часы работы: Пн–Сб 11:00–23:00 · Вс 11:00–22:00',
      submitButton: 'Забронировать стол',
      submittingButton: 'Отправка...',
      telegramNote:
        'Укажите актуальный номер телефона, чтобы администратор оперативно подтвердил бронь.',
      errors: {
        nameRequired: 'Пожалуйста, укажите ваше имя.',
        nameTooShort: 'Имя должно содержать минимум 2 символа.',
        phoneRequired: 'Укажите номер телефона.',
        phoneInvalid: 'Введите корректный номер (например, +998 90 199 99 88).',
        dateRequired: 'Выберите дату визита.',
        datePast: 'Нельзя выбрать прошедшую дату.',
        timeRequired: 'Выберите время визита.',
        timeOutsideHours: 'Время вне графика работы (Пн–Сб 11:00–23:00, Вс 11:00–22:00).',
        guestsInvalid: 'Количество гостей должно быть от 1 до 30.',
        serverError: 'Не удалось отправить заявку. Попробуйте снова или позвоните нам.',
      },
      confirmation: {
        title: 'Заявка на бронь принята',
        referenceLabel: 'Номер брони',
        guestLabel: 'Гость',
        dateTimeLabel: 'Дата и время',
        guestsCountLabel: 'Количество гостей',
        sentViaTelegram: 'Заявка успешно доставлена администратору Zargaron в Telegram.',
        awaitingBotSetup:
          'Заявка оформлена. После подключения токена Telegram-бота уведомления будут приходить автоматически.',
        newReservation: 'Оформить ещё одну бронь',
      },
    },
    location: {
      sectionTitle: 'Как нас найти и соцсети',
      sectionSubtitle:
        'Мы находимся в историческом центре Самарканда, рядом с мечетью Биби-Ханум. Подписывайтесь на нас в Instagram и Telegram.',
      addressTitle: 'Адрес',
      hoursTitle: 'Режим работы',
      phoneTitle: 'Телефон для связи',
      socialsTitle: 'Мы в соцсетях',
      yandexMaps: 'Яндекс Карты',
      googleMaps: 'Google Карты',
      callButton: 'Позвонить',
      landmarkNote: 'Ориентир: мечеть Биби-Ханум, ул. Ислама Каримова, 10',
      instagramLabel: 'Instagram',
      telegramLabel: 'Telegram',
    },
    footer: {
      tagline: 'Самарканд · Национальная и европейская кухня · Официальное QR-меню',
      rights: 'Zargaron Restaurant. Все права защищены.',
    },
  },
  en: {
    nav: {
      menu: 'Menu',
      gallery: 'Gallery',
      reviews: 'Reviews',
      reserve: 'Reserve',
      location: 'Location',
      reserveCta: 'Reserve Table',
    },
    hero: {
      kicker: 'Samarkand · Steps from Bibi-Khanym Mosque',
      headline: 'Timeless Samarkand hospitality and refined Eastern cuisine',
      subheadline:
        'Panoramic 2nd-floor dining hall overlooking Bibi-Khanym, authentic Uzbek & European cuisine, interactive 5-language QR menu, and instant table reservations.',
      exploreMenu: 'Explore Menu',
      reserveTable: 'Reserve a Table',
      openQrMenu: 'QR Menu',
      scrollDown: 'SCROLL DOWN · EXPLORE · ',
      addressLabel: 'Address',
      hoursLabel: 'Opening Hours',
      phoneLabel: 'Phone',
      viewLabel: 'Setting',
      viewValue: 'Panoramic dining hall & terrace facing Bibi-Khanym',
      emblemCaption: 'Samarkand · Zargaron Restaurant',
    },
    menu: {
      sectionTitle: 'Official Menu',
      sectionSubtitle:
        'Complete Zargaron Restaurant menu with exact UZS prices. Build a table list or attach your favorite dishes to a reservation.',
      searchPlaceholder: 'Search by dish or ingredient (e.g. pilaf, kebab, ribeye)...',
      searchAria: 'Search menu',
      clearSearch: 'Clear search',
      serviceNotice: 'Service charge: 15%',
      dishesCount: (count) => `${count} dishes`,
      emptyTitle: 'No matching dishes',
      emptySubtitle: 'Try a different keyword or reset your category filter.',
      resetFilters: 'Reset filters',
      addToOrder: 'Add',
      currency: 'UZS',
      signatureLabel: 'Signature',
      qrButton: 'QR Menu',
      categories: {
        all: 'All',
        cold_snacks: 'Cold Snacks',
        salads: 'Salads',
        soups: 'Soups',
        mains: 'Main Courses',
        steaks: 'Steaks',
        banquet: 'Banquet Menu',
        shashlik: 'Shashlik',
        sides_bread: 'Sides & Bread',
        desserts: 'Desserts',
        drinks: 'Drinks',
      },
    },
    categoryShort: {
      cold_snacks: 'Cold Snack',
      salads: 'Salad',
      soups: 'Soup',
      mains: 'Main Course',
      steaks: 'Steak',
      banquet: 'Banquet (4–6 ppl)',
      shashlik: 'Shashlik',
      sides_bread: 'Side / Bread',
      desserts: 'Dessert',
      drinks: 'Drink',
    },
    gallery: {
      sectionTitle: 'Atmosphere & Photo Gallery',
      sectionSubtitle:
        'Explore Zargaron Restaurant from the illuminated facade, inside our carved Samarkand dining hall, and through our guests’ eyes.',
      perspectives: {
        all: 'All Photos',
        exterior: 'Exterior',
        interior: 'Interior',
        guest_view: 'Guest View',
      },
      openPhoto: 'Open full-size photo',
      closeLightbox: 'Close',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      photosCount: (count) => `${count} photos`,
    },
    reviews: {
      sectionTitle: 'Guest Reviews',
      sectionSubtitle:
        'Stories from Samarkand locals and travelers from across the globe. Share your own dining experience below.',
      averageLabel: 'Average Rating',
      reviewsCount: (count) => `${count} reviews`,
      formTitle: 'Leave a Review',
      formSubtitle: 'Tell future guests about your favorite dishes, service, and evening view.',
      authorLabel: 'Your Name',
      authorPlaceholder: 'e.g. Elena Ross',
      originLabel: 'City or Country (optional)',
      originPlaceholder: 'e.g. London',
      ratingLabel: 'Your Rating',
      commentLabel: 'Your Review',
      commentPlaceholder: 'Share your impressions of the food, atmosphere, and hospitality...',
      submitButton: 'Post Review',
      successMessage: 'Thank you! Your review has been published.',
      starAria: (star) => `${star} out of 5 stars`,
      errors: {
        authorRequired: 'Please enter your name.',
        authorTooShort: 'Name must be at least 2 characters.',
        ratingInvalid: 'Please select a rating between 1 and 5.',
        commentRequired: 'Please write your review.',
        commentTooShort: 'Review must be at least 10 characters.',
      },
    },
    selection: {
      barTitle: 'Table Selection',
      itemsLabel: (count) => `${count} items`,
      viewList: 'View List',
      drawerTitle: 'Your Table Selection',
      drawerSubtitle:
        'Show this list to your waiter or attach it directly to your reservation notes.',
      emptyNote: 'No dishes selected yet.',
      totalLabel: 'Total (incl. 15%)',
      subtotalLabel: 'Subtotal',
      serviceChargeLabel: 'Service charge (15%)',
      grandTotalLabel: 'Grand Total',
      serviceHint: 'Includes 15% service charge',
      showToWaiter: 'Show to Waiter',
      receiptTitle: 'Waiter Order Check',
      receiptSubtitle: 'Present this screen to your server to place your table order effortlessly.',
      backToCart: 'Back to Cart',
      printReceipt: 'Print Receipt',
      attachToReservation: 'Attach to Reservation',
      clearAll: 'Clear',
      close: 'Close',
    },
    qrModal: {
      title: 'Zargaron QR Menu',
      subtitle:
        'Guests can scan this code at the table to browse the full 5-language menu instantly.',
      scanHint: 'Scan with phone camera or copy link',
      copyLink: 'Copy Link',
      copied: 'Copied',
      printCard: 'Print Card',
      close: 'Close',
    },
    reservation: {
      sectionTitle: 'Reserve a Table',
      sectionSubtitle:
        'Choose your date, time, and party size — your booking request is sent straight to the Zargaron host team via Telegram.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Azizbek Rahimov',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Date',
      timeLabel: 'Time',
      guestsLabel: 'Guests',
      guestsUnit: 'guests',
      notesLabel: 'Special Requests (optional)',
      notesPlaceholder: 'e.g. 2nd-floor panoramic window table, celebration dinner...',
      hoursHint: 'Hours: Mon–Sat 11:00–23:00 · Sun 11:00–22:00',
      submitButton: 'Book Table',
      submittingButton: 'Sending...',
      telegramNote:
        'Please double-check your phone number so our host team can promptly confirm your table.',
      errors: {
        nameRequired: 'Please enter your name.',
        nameTooShort: 'Name must be at least 2 characters.',
        phoneRequired: 'Please enter your phone number.',
        phoneInvalid: 'Enter a valid phone number (e.g. +998 90 199 99 88).',
        dateRequired: 'Please choose a date.',
        datePast: 'Date cannot be in the past.',
        timeRequired: 'Please choose a time.',
        timeOutsideHours: 'Selected time is outside opening hours (Mon–Sat 11:00–23:00, Sun 11:00–22:00).',
        guestsInvalid: 'Party size must be between 1 and 30 guests.',
        serverError: 'Unable to submit right now. Please try again or call us directly.',
      },
      confirmation: {
        title: 'Reservation Request Received',
        referenceLabel: 'Booking Reference',
        guestLabel: 'Guest',
        dateTimeLabel: 'Date & Time',
        guestsCountLabel: 'Party Size',
        sentViaTelegram: 'Your reservation was delivered to the Zargaron host team via Telegram.',
        awaitingBotSetup:
          'Your booking request is logged. Once the Telegram bot credentials are configured, requests will deliver automatically.',
        newReservation: 'Make Another Reservation',
      },
    },
    location: {
      sectionTitle: 'Location & Socials',
      sectionSubtitle:
        'Located in the heart of historic Samarkand beside Bibi-Khanym Mosque. Follow us on Instagram and Telegram.',
      addressTitle: 'Address',
      hoursTitle: 'Opening Hours',
      phoneTitle: 'Direct Reservations',
      socialsTitle: 'Follow Zargaron',
      yandexMaps: 'Yandex Maps',
      googleMaps: 'Google Maps',
      callButton: 'Call Restaurant',
      landmarkNote: 'Landmark: Bibi-Khanym Mosque & 10 Islam Karimov Street',
      instagramLabel: 'Instagram',
      telegramLabel: 'Telegram',
    },
    footer: {
      tagline: 'Samarkand · Uzbek & European Cuisine · Official QR Menu',
      rights: 'Zargaron Restaurant. All rights reserved.',
    },
  },
  es: {
    nav: {
      menu: 'Menú',
      gallery: 'Galería',
      reviews: 'Reseñas',
      reserve: 'Reservar',
      location: 'Ubicación',
      reserveCta: 'Reservar mesa',
    },
    hero: {
      kicker: 'Samarcanda · Junto a la Mezquita Bibi-Khanym',
      headline: 'Hospitalidad de Samarcanda y alta cocina oriental',
      subheadline:
        'Salón panorámico en la 2.ª planta con vistas a Bibi-Khanym, cocina tradicional uzbeka y europea, menú QR en 5 idiomas y reserva de mesa al instante.',
      exploreMenu: 'Ver el menú',
      reserveTable: 'Reservar mesa',
      openQrMenu: 'Menú QR',
      scrollDown: 'SCROLL DOWN · BAJAR · ',
      addressLabel: 'Dirección',
      hoursLabel: 'Horario',
      phoneLabel: 'Teléfono',
      viewLabel: 'Entorno',
      viewValue: 'Salón panorámico y terraza frente a Bibi-Khanym',
      emblemCaption: 'Samarcanda · Zargaron Restaurant',
    },
    menu: {
      sectionTitle: 'Menú Oficial',
      sectionSubtitle:
        'Carta completa de Zargaron Restaurant con precios exactos en UZS. Selecciona tus platos y añádelos a tu reserva.',
      searchPlaceholder: 'Buscar por plato o ingrediente (ej. plov, shashlik, ribeye)...',
      searchAria: 'Buscar en el menú',
      clearSearch: 'Limpiar búsqueda',
      serviceNotice: 'Cargo por servicio: 15%',
      dishesCount: (count) => `${count} platos`,
      emptyTitle: 'No se encontraron platos',
      emptySubtitle: 'Prueba con otra palabra clave o restablece los filtros.',
      resetFilters: 'Restablecer filtros',
      addToOrder: 'Añadir',
      currency: 'UZS',
      signatureLabel: 'Recomendado',
      qrButton: 'Menú QR',
      categories: {
        all: 'Todos',
        cold_snacks: 'Entrantes fríos',
        salads: 'Ensaladas',
        soups: 'Sopas',
        mains: 'Platos principales',
        steaks: 'Carnes y Steaks',
        banquet: 'Menú banquete',
        shashlik: 'Shashlik a la brasa',
        sides_bread: 'Guarniciones y pan',
        desserts: 'Postres',
        drinks: 'Bebidas',
      },
    },
    categoryShort: {
      cold_snacks: 'Entrante',
      salads: 'Ensalada',
      soups: 'Sopa',
      mains: 'Principal',
      steaks: 'Steak',
      banquet: 'Banquete (4–6 pers.)',
      shashlik: 'Shashlik',
      sides_bread: 'Guarnición / Pan',
      desserts: 'Postre',
      drinks: 'Bebida',
    },
    gallery: {
      sectionTitle: 'Ambiente y Galería',
      sectionSubtitle:
        'Descubre Zargaron desde su fachada iluminada, dentro de nuestro salón panorámico de Samarcanda y a través de la mirada de nuestros huéspedes.',
      perspectives: {
        all: 'Todas las fotos',
        exterior: 'Exterior',
        interior: 'Interior',
        guest_view: 'Vista de huéspedes',
      },
      openPhoto: 'Ver foto a tamaño completo',
      closeLightbox: 'Cerrar',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
      photosCount: (count) => `${count} fotos`,
    },
    reviews: {
      sectionTitle: 'Opiniones de Huéspedes',
      sectionSubtitle:
        'Experiencias reales de visitantes locales e internacionales en Samarcanda. Comparte también tu reseña.',
      averageLabel: 'Valoración media',
      reviewsCount: (count) => `${count} reseñas`,
      formTitle: 'Dejar una reseña',
      formSubtitle: 'Cuéntanos qué te parecieron nuestros platos, el servicio y el ambiente.',
      authorLabel: 'Tu nombre',
      authorPlaceholder: 'Ej. María González',
      originLabel: 'Ciudad o país (opcional)',
      originPlaceholder: 'Ej. Madrid',
      ratingLabel: 'Tu puntuación',
      commentLabel: 'Tu opinión',
      commentPlaceholder: 'Escribe tu experiencia sobre la comida y la atención...',
      submitButton: 'Publicar reseña',
      successMessage: '¡Gracias! Tu reseña se ha publicado correctamente.',
      starAria: (star) => `${star} de 5 estrellas`,
      errors: {
        authorRequired: 'Por favor, introduce tu nombre.',
        authorTooShort: 'El nombre debe tener al menos 2 caracteres.',
        ratingInvalid: 'Selecciona una puntuación entre 1 y 5.',
        commentRequired: 'Por favor, escribe tu comentario.',
        commentTooShort: 'El comentario debe tener al menos 10 caracteres.',
      },
    },
    selection: {
      barTitle: 'Selección de mesa',
      itemsLabel: (count) => `${count} platos`,
      viewList: 'Ver lista',
      drawerTitle: 'Tu selección de platos',
      drawerSubtitle:
        'Muestra esta lista al camarero o adjúntala directamente a las notas de tu reserva.',
      emptyNote: 'Todavía no has seleccionado platos.',
      totalLabel: 'Total (con 15%)',
      subtotalLabel: 'Subtotal',
      serviceChargeLabel: 'Servicio (15%)',
      grandTotalLabel: 'Total final',
      serviceHint: 'Incluye 15% de servicio',
      showToWaiter: 'Mostrar al camarero',
      receiptTitle: 'Comanda para el camarero',
      receiptSubtitle: 'Muestra esta pantalla a tu camarero para confirmar tu pedido en mesa.',
      backToCart: 'Volver al carrito',
      printReceipt: 'Imprimir recibo',
      attachToReservation: 'Adjuntar a la reserva',
      clearAll: 'Vaciar',
      close: 'Cerrar',
    },
    qrModal: {
      title: 'Menú QR Zargaron',
      subtitle:
        'Escanea este código desde tu mesa para explorar el menú completo en 5 idiomas al instante.',
      scanHint: 'Escanea con la cámara o copia el enlace',
      copyLink: 'Copiar enlace',
      copied: 'Copiado',
      printCard: 'Imprimir',
      close: 'Cerrar',
    },
    reservation: {
      sectionTitle: 'Reservar una Mesa',
      sectionSubtitle:
        'Elige fecha, hora y número de comensales — enviaremos tu solicitud directamente al equipo de Zargaron por Telegram.',
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Ej. Carlos Mendoza',
      phoneLabel: 'Número de teléfono',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: 'Fecha',
      timeLabel: 'Hora',
      guestsLabel: 'Comensales',
      guestsUnit: 'personas',
      notesLabel: 'Comentarios (opcional)',
      notesPlaceholder: 'Ej. mesa junto a la ventana en la 2.ª planta, cena familiar...',
      hoursHint: 'Horario: Lun–Sáb 11:00–23:00 · Dom 11:00–22:00',
      submitButton: 'Confirmar reserva',
      submittingButton: 'Enviando...',
      telegramNote:
        'Verifica tu número de teléfono para que nuestro equipo confirme tu mesa rápidamente.',
      errors: {
        nameRequired: 'Por favor, indica tu nombre.',
        nameTooShort: 'El nombre debe tener al menos 2 caracteres.',
        phoneRequired: 'Por favor, indica tu teléfono.',
        phoneInvalid: 'Introduce un teléfono válido (ej. +998 90 199 99 88).',
        dateRequired: 'Selecciona una fecha.',
        datePast: 'La fecha no puede ser anterior a hoy.',
        timeRequired: 'Selecciona una hora.',
        timeOutsideHours: 'Hora fuera del horario de apertura (Lun–Sáb 11:00–23:00, Dom 11:00–22:00).',
        guestsInvalid: 'El número de comensales debe estar entre 1 y 30.',
        serverError: 'No se pudo enviar la solicitud. Inténtalo de nuevo o llámanos.',
      },
      confirmation: {
        title: 'Solicitud de reserva recibida',
        referenceLabel: 'Código de reserva',
        guestLabel: 'Huésped',
        dateTimeLabel: 'Fecha y hora',
        guestsCountLabel: 'Comensales',
        sentViaTelegram: 'Tu reserva fue enviada con éxito al equipo de Zargaron por Telegram.',
        awaitingBotSetup:
          'Tu solicitud ha sido registrada. Cuando se configure el bot de Telegram, llegará automáticamente.',
        newReservation: 'Hacer otra reserva',
      },
    },
    location: {
      sectionTitle: 'Ubicación y Redes Sociales',
      sectionSubtitle:
        'En el corazón histórico de Samarcanda, junto a la Mezquita Bibi-Khanym. Síguenos en Instagram y Telegram.',
      addressTitle: 'Dirección',
      hoursTitle: 'Horario de apertura',
      phoneTitle: 'Reservas directas',
      socialsTitle: 'Redes oficiales',
      yandexMaps: 'Yandex Maps',
      googleMaps: 'Google Maps',
      callButton: 'Llamar al restaurante',
      landmarkNote: 'Referencia: Mezquita Bibi-Khanym y C/ Islam Karimov, 10',
      instagramLabel: 'Instagram',
      telegramLabel: 'Telegram',
    },
    footer: {
      tagline: 'Samarcanda · Cocina uzbeka y europea · Menú QR oficial',
      rights: 'Zargaron Restaurant. Todos los derechos reservados.',
    },
  },
  zh: {
    nav: {
      menu: '菜单',
      gallery: '环境图集',
      reviews: '宾客评价',
      reserve: '在线预订',
      location: '地址联系',
      reserveCta: '预订餐桌',
    },
    hero: {
      kicker: '撒马尔罕 · 紧邻比比哈努姆清真寺',
      headline: '撒马尔罕传统待客之道与精致东方美馔',
      subheadline:
        '二楼全景大厅直望比比哈努姆穹顶，甄选地道乌兹别克与欧洲佳肴，支持五语扫码点单与快捷在线订座。',
      exploreMenu: '浏览菜单',
      reserveTable: '预订餐桌',
      openQrMenu: '扫码菜单',
      scrollDown: 'SCROLL DOWN · 向下浏览 · ',
      addressLabel: '地址',
      hoursLabel: '营业时间',
      phoneLabel: '联系电话',
      viewLabel: '用餐环境',
      viewValue: '俯瞰比比哈努姆清真寺的二楼全景大厅与露台',
      emblemCaption: '撒马尔罕 · Zargaron Restaurant',
    },
    menu: {
      sectionTitle: '官方菜单',
      sectionSubtitle:
        'Zargaron 餐厅完整菜品与苏姆（UZS）实价明细。您可以提前勾选心仪菜品并附在订座备注中。',
      searchPlaceholder: '按菜名或食材搜索（如：手抓饭、烤肉、牛排）...',
      searchAria: '搜索菜单',
      clearSearch: '清除搜索',
      serviceNotice: '服务费：15%',
      dishesCount: (count) => `共 ${count} 道菜品`,
      emptyTitle: '未找到相关菜品',
      emptySubtitle: '请尝试其他关键词或重置分类筛选。',
      resetFilters: '重置筛选',
      addToOrder: '加入清单',
      currency: 'UZS',
      signatureLabel: '招牌推荐',
      qrButton: '扫码菜单',
      categories: {
        all: '全部菜品',
        cold_snacks: '冷盘前菜',
        salads: '精选沙拉',
        soups: '特色汤品',
        mains: '经典主菜',
        steaks: '精选牛排',
        banquet: '宴会大菜',
        shashlik: '炭火烤肉',
        sides_bread: '配菜与馕饼',
        desserts: '精致甜点',
        drinks: '茶饮果汁',
      },
    },
    categoryShort: {
      cold_snacks: '冷盘',
      salads: '沙拉',
      soups: '汤品',
      mains: '主菜',
      steaks: '牛排',
      banquet: '宴会菜（4–6人）',
      shashlik: '烤肉',
      sides_bread: '配菜 / 馕',
      desserts: '甜点',
      drinks: '饮品',
    },
    gallery: {
      sectionTitle: '餐厅环境与实景图集',
      sectionSubtitle:
        '从璀璨建筑外观、撒马尔罕精雕全景大厅到宾客视角下的金色日落，全方位感受 Zargaron 的典雅氛围。',
      perspectives: {
        all: '全部照片',
        exterior: '餐厅外观',
        interior: '室内大厅',
        guest_view: '宾客视角',
      },
      openPhoto: '查看大图',
      closeLightbox: '关闭',
      prevPhoto: '上一张',
      nextPhoto: '下一张',
      photosCount: (count) => `${count} 张实景照片`,
    },
    reviews: {
      sectionTitle: '宾客真实评价',
      sectionSubtitle:
        '来自撒马尔罕本地食客与世界各地旅客的真实用餐体验，也欢迎您留下宝贵评价。',
      averageLabel: '综合评分',
      reviewsCount: (count) => `${count} 条评价`,
      formTitle: '发表评价',
      formSubtitle: '欢迎分享您对 Zargaron 菜品、服务与用餐环境的感受。',
      authorLabel: '您的姓名',
      authorPlaceholder: '例如：林伟',
      originLabel: '城市或国家（选填）',
      originPlaceholder: '例如：上海',
      ratingLabel: '您的评分',
      commentLabel: '评价内容',
      commentPlaceholder: '分享您最喜欢的菜品、服务或露台风景...',
      submitButton: '提交评价',
      successMessage: '感谢您的反馈！您的评价已成功发布。',
      starAria: (star) => `${star} 星评分`,
      errors: {
        authorRequired: '请填写您的姓名。',
        authorTooShort: '姓名至少需要 2 个字符。',
        ratingInvalid: '请选择 1 到 5 星评分。',
        commentRequired: '请填写您的评价内容。',
        commentTooShort: '评价内容至少需要 10 个字符。',
      },
    },
    selection: {
      barTitle: '已选菜品清单',
      itemsLabel: (count) => `已选 ${count} 份`,
      viewList: '查看清单',
      drawerTitle: '您的点菜清单',
      drawerSubtitle: '您可在到店时向服务员展示此清单，或直接附加到订座备注中。',
      emptyNote: '暂未选择菜品。',
      totalLabel: '合计（含15%服务费）',
      subtotalLabel: '菜品小计',
      serviceChargeLabel: '服务费 (15%)',
      grandTotalLabel: '总计金额',
      serviceHint: '已包含 15% 餐厅服务费',
      showToWaiter: '出示给服务员',
      receiptTitle: '服务员点餐单',
      receiptSubtitle: '请直接向服务员展示此点餐小票，厨房将立即为您安排制作。',
      backToCart: '返回点菜清单',
      printReceipt: '打印点餐单',
      attachToReservation: '附加到订座备注',
      clearAll: '清空',
      close: '关闭',
    },
    qrModal: {
      title: 'Zargaron 扫码菜单',
      subtitle: '手机扫描下方二维码，即可在餐桌旁即时浏览五语官方菜单。',
      scanHint: '使用相机扫码或复制菜单链接',
      copyLink: '复制链接',
      copied: '已复制',
      printCard: '打印桌卡',
      close: '关闭',
    },
    reservation: {
      sectionTitle: '在线预订餐桌',
      sectionSubtitle:
        '选择用餐日期、时间与人数，您的预订将通过 Telegram 即时发送至 Zargaron 餐厅前台。',
      nameLabel: '您的姓名',
      namePlaceholder: '例如：张明',
      phoneLabel: '联系电话',
      phonePlaceholder: '+998 90 123 45 67',
      dateLabel: '用餐日期',
      timeLabel: '用餐时间',
      guestsLabel: '用餐人数',
      guestsUnit: '位',
      notesLabel: '特别备注（选填）',
      notesPlaceholder: '例如：二楼观景靠窗座、家庭聚餐...',
      hoursHint: '营业时间：周一至周六 11:00–23:00 · 周日 11:00–22:00',
      submitButton: '确认预订',
      submittingButton: '正在提交...',
      telegramNote: '请核对联系电话，以便前台工作人员尽快与您确认餐桌。',
      errors: {
        nameRequired: '请填写您的姓名。',
        nameTooShort: '姓名至少需要 2 个字符。',
        phoneRequired: '请填写联系电话。',
        phoneInvalid: '请输入有效的电话号码（如 +998 90 199 99 88）。',
        dateRequired: '请选择日期。',
        datePast: '不能选择过去的日期。',
        timeRequired: '请选择时间。',
        timeOutsideHours: '所选时间不在营业时间内（周一至周六 11:00–23:00，周日 11:00–22:00）。',
        guestsInvalid: '用餐人数需在 1 至 30 人之间。',
        serverError: '提交失败，请重试或直接致电餐厅。',
      },
      confirmation: {
        title: '预订申请已收到',
        referenceLabel: '预订编号',
        guestLabel: '宾客姓名',
        dateTimeLabel: '日期与时间',
        guestsCountLabel: '用餐人数',
        sentViaTelegram: '您的预订信息已通过 Telegram 成功发送至 Zargaron 前台。',
        awaitingBotSetup: '预订已记录。配置 Telegram 机器人后，所有预订将自动实时推送。',
        newReservation: '继续预订',
      },
    },
    location: {
      sectionTitle: '餐厅位置与官方社媒',
      sectionSubtitle:
        '坐落于撒马尔罕老城中心，比比哈努姆清真寺旁。欢迎关注我们的官方 Instagram 与 Telegram。',
      addressTitle: '详细地址',
      hoursTitle: '营业时间',
      phoneTitle: '预订热线',
      socialsTitle: '官方社交媒体',
      yandexMaps: 'Yandex 地图',
      googleMaps: 'Google 地图',
      callButton: '立即致电',
      landmarkNote: '地标：比比哈努姆清真寺旁，伊斯兰·卡里莫夫街 10 号',
      instagramLabel: 'Instagram',
      telegramLabel: 'Telegram',
    },
    footer: {
      tagline: '撒马尔罕 · 乌兹别克与欧洲风味料理 · 官方扫码菜单',
      rights: 'Zargaron Restaurant. 保留所有权利。',
    },
  },
};
