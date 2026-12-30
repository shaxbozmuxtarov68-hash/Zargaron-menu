import type {
  Language,
  ReservationFormValues,
  ReservationValidationErrors,
} from '../types/restaurant';

/**
 * Returns opening and closing hours in minutes since midnight for a YYYY-MM-DD date.
 * Mon-Sat: 11:00 - 23:00 (660..1380)
 * Sunday:  11:00 - 22:00 (660..1320)
 */
export function getOpeningHoursForDate(dateStr: string): {
  openMinutes: number;
  closeMinutes: number;
  isSunday: boolean;
} {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) {
    return { openMinutes: 11 * 60, closeMinutes: 23 * 60, isSunday: false };
  }

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const utcDay = new Date(Date.UTC(year, month, day)).getUTCDay();
  const isSunday = utcDay === 0;

  return {
    openMinutes: 11 * 60,
    closeMinutes: isSunday ? 22 * 60 : 23 * 60,
    isSunday,
  };
}

export function isTimeWithinOpeningHours(dateStr: string, timeStr: string): boolean {
  const match = /^(\d{2}):(\d{2})$/.exec(timeStr.trim());
  if (!match) {
    return false;
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return false;
  }

  const totalMinutes = hours * 60 + minutes;
  const { openMinutes, closeMinutes } = getOpeningHoursForDate(dateStr);
  return totalMinutes >= openMinutes && totalMinutes <= closeMinutes;
}

export function validatePhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateReservation(
  values: ReservationFormValues,
  todayIso: string = getTodayIsoDate(),
): ReservationValidationErrors {
  const errors: ReservationValidationErrors = {};
  const trimmedName = values.name.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedDate = values.date.trim();
  const trimmedTime = values.time.trim();

  if (!trimmedName) {
    errors.name = 'required';
  } else if (trimmedName.length < 2) {
    errors.name = 'too_short';
  }

  if (!trimmedPhone) {
    errors.phone = 'required';
  } else if (!validatePhone(trimmedPhone)) {
    errors.phone = 'invalid';
  }

  if (!trimmedDate) {
    errors.date = 'required';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmedDate) || trimmedDate < todayIso) {
    errors.date = 'past';
  }

  if (!trimmedTime) {
    errors.time = 'required';
  } else if (!isTimeWithinOpeningHours(trimmedDate || todayIso, trimmedTime)) {
    errors.time = 'outside_hours';
  }

  if (!Number.isInteger(values.guests) || values.guests < 1 || values.guests > 30) {
    errors.guests = 'invalid_range';
  }

  return errors;
}

/**
 * Escapes HTML special characters for safe Telegram Bot API HTML parse_mode.
 */
export function escapeTelegramHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function generateReservationRef(now: Date = new Date()): string {
  const suffix = String(now.getTime()).slice(-5);
  return `ZRG-${suffix}`;
}

export function formatTelegramReservationMessage(
  values: ReservationFormValues,
  referenceCode: string,
  lang: Language = 'uz',
): string {
  const safeName = escapeTelegramHtml(values.name.trim());
  const safePhone = escapeTelegramHtml(values.phone.trim());
  const safeDate = escapeTelegramHtml(values.date.trim());
  const safeTime = escapeTelegramHtml(values.time.trim());
  const safeNotes = escapeTelegramHtml(values.notes.trim() || '—');
  const safeRef = escapeTelegramHtml(referenceCode);
  const langLabel = lang.toUpperCase();

  return [
    `<b>Zargaron Restaurant — Yangi stol broni</b>`,
    `Bron raqami: <code>${safeRef}</code>`,
    ``,
    `Ism: <b>${safeName}</b>`,
    `Telefon: <code>${safePhone}</code>`,
    `Sana: <b>${safeDate}</b>`,
    `Vaqt: <b>${safeTime}</b>`,
    `Mehmonlar soni: <b>${values.guests}</b>`,
    `Izoh: ${safeNotes}`,
    `Til: ${langLabel}`,
  ].join('\n');
}
