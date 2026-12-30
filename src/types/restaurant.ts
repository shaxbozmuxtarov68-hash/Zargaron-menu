export type Language = 'uz' | 'ru' | 'en' | 'es' | 'zh';

export type MenuCategoryId =
  | 'all'
  | 'cold_snacks'
  | 'salads'
  | 'soups'
  | 'mains'
  | 'steaks'
  | 'banquet'
  | 'shashlik'
  | 'sides_bread'
  | 'desserts'
  | 'drinks';

export type DishCategoryId = Exclude<MenuCategoryId, 'all'>;

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
  es: string;
  zh: string;
}

export type CulinaryArtworkKey =
  | 'plov'
  | 'manti'
  | 'lagman'
  | 'soup'
  | 'steak'
  | 'banquet'
  | 'shashlik'
  | 'grill_veg'
  | 'salad'
  | 'cold_snack'
  | 'bread'
  | 'tea'
  | 'dessert';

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

export type GalleryPerspective = 'all' | 'exterior' | 'interior' | 'guest_view';

export interface GalleryPhoto {
  id: string;
  src: string;
  perspective: Exclude<GalleryPerspective, 'all'>;
  title: LocalizedText;
  caption: LocalizedText;
  featured?: boolean;
}

export interface GuestReview {
  id: string;
  author: string;
  origin: string;
  rating: number;
  comment: string;
  date: string;
  lang: Language;
}

export interface ReviewFormValues {
  author: string;
  origin: string;
  rating: number;
  comment: string;
}

export interface ReviewValidationErrors {
  author?: 'required' | 'too_short';
  rating?: 'invalid_range';
  comment?: 'required' | 'too_short';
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
