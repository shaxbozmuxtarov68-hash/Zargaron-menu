export type Language = 'uz' | 'ru' | 'en';

export type MenuCategoryId =
  | 'all'
  | 'national'
  | 'european'
  | 'shashlik'
  | 'salads'
  | 'drinks'
  | 'desserts';

export type DishCategoryId = Exclude<MenuCategoryId, 'all'>;

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export type CulinaryArtworkKey =
  | 'plov'
  | 'manti'
  | 'lagman'
  | 'steak'
  | 'salmon'
  | 'pasta'
  | 'shashlik'
  | 'lyulya'
  | 'chicken_grill'
  | 'achichuk'
  | 'caesar'
  | 'greek'
  | 'tea'
  | 'pomegranate'
  | 'lemonade'
  | 'baklava'
  | 'chakchak'
  | 'halva';

export interface MenuItem {
  id: string;
  category: DishCategoryId;
  name: LocalizedText;
  ingredients: LocalizedText;
  portion: LocalizedText;
  priceUzs: number;
  image?: string;
  imagePosition?: string;
  artworkKey: CulinaryArtworkKey;
  signature?: boolean;
}

export interface TableSelectionItem {
  itemId: string;
  quantity: number;
}

export interface ReservationFormValues {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes: string;
}

export interface ReservationValidationErrors {
  name?: 'required' | 'too_short';
  phone?: 'required' | 'invalid';
  date?: 'required' | 'past';
  time?: 'required' | 'outside_hours';
  guests?: 'invalid_range';
}

export interface ReservationApiResponse {
  ok: boolean;
  referenceCode: string;
  telegramDelivered: boolean;
  mode: 'telegram_sent' | 'awaiting_bot_config';
  formattedMessage: string;
  error?: string;
}
