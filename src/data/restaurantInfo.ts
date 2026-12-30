import type { LocalizedText } from '../types/restaurant';

export const RESTAURANT_INFO = {
  name: 'Zargaron Restaurant',
  shortName: 'Zargaron',
  city: {
    uz: 'Samarqand',
    ru: 'Самарканд',
    en: 'Samarkand',
  } as LocalizedText,
  address: {
    uz: 'Samarqand, Bibi Xonim 1-berk ko‘chasi, 179V (Islom Karimov ko‘chasi, 10)',
    ru: 'Самарканд, 1-й тупик Биби-Ханум, 179В (ул. Ислама Каримова, 10)',
    en: 'Samarkand, 179V Bibi-Khanym 1st Lane (10 Islam Karimov Street)',
  } as LocalizedText,
  hoursMonSat: {
    uz: 'Dushanba–Shanba: 11:00–23:00',
    ru: 'Понедельник–Суббота: 11:00–23:00',
    en: 'Monday–Saturday: 11:00–23:00',
  } as LocalizedText,
  hoursSun: {
    uz: 'Yakshanba: 11:00–22:00',
    ru: 'Воскресенье: 11:00–22:00',
    en: 'Sunday: 11:00–22:00',
  } as LocalizedText,
  phoneDisplay: '+998 90 199 99 88',
  phoneHref: 'tel:+998901999988',
  maps: {
    yandex:
      'https://yandex.uz/maps/?text=Zargaron%20Restaurant%20Samarqand%20Bibi%20Xonim%20179V',
    google:
      'https://www.google.com/maps/search/?api=1&query=Zargaron+Restaurant+Samarkand+10+Islam+Karimov+Street',
  },
  heroImage: '/src/assets/images/hero_zargaron_samarkand_1798656494918.jpg',
} as const;
