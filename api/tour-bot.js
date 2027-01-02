/**
 * Vercel Serverless Function: POST /api/tour-bot
 *
 * Stateless Telegram Bot Webhook for Zargaron Restaurant (Samarkand)
 * supporting tour agencies, guides, and the admin group with Google Sheets sync.
 *
 * Environment variables:
 *   TELEGRAM_BOT_TOKEN         - Telegram Bot API token
 *   ADMIN_GROUP_ID             - Telegram admin group chat ID (e.g. -100...)
 *   GOOGLE_SHEETS_WEBHOOK_URL  - HTTPS Google Apps Script Web App URL
 *   GEMINI_API_KEY             - Optional Google Gemini API key (gemini-2.5-flash parser)
 *   TELEGRAM_WEBHOOK_SECRET    - Optional webhook secret token header check
 */

import crypto from 'node:crypto';

const MAX_BODY_BYTES = 32 * 1024;
const OUTBOUND_TIMEOUT_MS = 8000;
const GEMINI_TIMEOUT_MS = 6500;
const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
const SAMARKAND_OFFSET_MS = 5 * 60 * 60 * 1000; // Asia/Tashkent (UTC+5)

export function getSamarkandDateIso(offsetDays = 0, now = new Date()) {
  const shifted = new Date(
    now.getTime() + SAMARKAND_OFFSET_MS + offsetDays * 86400 * 1000,
  );
  const year = shifted.getUTCFullYear();
  const month = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const day = String(shifted.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function escapeTelegramHtml(raw) {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function isSafeHttpsUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function timingSafeEquals(a, b) {
  const bufA = Buffer.from(String(a ?? ''), 'utf8');
  const bufB = Buffer.from(String(b ?? ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

const SEP_START = '(?:^|[\\s,;:.!?()\\-])';
const SEP_END = '(?=$|[\\s,;:.!?()\\-])';

export function formatTelegramSenderName(from) {
  if (!from || typeof from !== 'object') return 'Mehmon / Tur-guruh';
  const first = String(from.first_name ?? '').trim();
  const last = String(from.last_name ?? '').trim();
  const fullName = [first, last].filter(Boolean).join(' ');
  const username = String(from.username ?? '').trim().replace(/^@+/, '');
  if (fullName && username) return `${fullName} (@${username})`;
  if (fullName) return fullName;
  if (username) return `@${username}`;
  return 'Mehmon / Tur-guruh';
}

function buildIsoDate(year, month, day) {
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function replaceMatchWithComma(text, match) {
  const start = match.index;
  const end = start + match[0].length;
  return `${text.slice(0, start)} , ${text.slice(end)}`;
}

function extractPhone(working) {
  // Match international/local phone numbers (+998901234567, +998 90 555 44 33, 998901234567, 90 123 45 67)
  // Exclude dots (.) so dates like 05.01.2027 and dot-times like 21.00 are never consumed as phones.
  const phoneRegex = /(?<!\d)(?:\+?\d[\d\s()-]{7,18}\d)(?!\d)/g;
  let match;
  while ((match = phoneRegex.exec(working)) !== null) {
    const raw = match[0].trim();
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(raw)) continue;
    // Skip non-plus space-separated sequences that contain a 4-digit year (e.g. "05 01 2027 21 00")
    if (!raw.startsWith('+') && /\b20\d{2}\b/.test(raw)) continue;
    const digits = raw.replace(/\D/g, '');
    if (digits.length >= 9 && digits.length <= 15) {
      return {
        phone: raw,
        working: replaceMatchWithComma(working, match),
      };
    }
  }
  return { phone: null, working };
}

function extractDate(working, now = new Date()) {
  // 1. ISO date: YYYY-MM-DD
  const isoRegex = new RegExp(`(?<!\\d)(\\d{4})-(\\d{1,2})-(\\d{1,2})(?!\\d)`);
  const isoMatch = isoRegex.exec(working);
  if (isoMatch) {
    const iso = buildIsoDate(
      Number(isoMatch[1]),
      Number(isoMatch[2]),
      Number(isoMatch[3]),
    );
    if (iso) {
      return { date: iso, working: replaceMatchWithComma(working, isoMatch) };
    }
  }

  // 2. Full DD.MM.YYYY or DD/MM/YYYY
  const dmyFullRegex = /(?<!\d)(\d{1,2})[./](\d{1,2})[./](\d{2,4})(?!\d)/;
  const dmyFullMatch = dmyFullRegex.exec(working);
  if (dmyFullMatch) {
    const rawYear = Number(dmyFullMatch[3]);
    const year = rawYear < 100 ? 2000 + rawYear : rawYear;
    const iso = buildIsoDate(year, Number(dmyFullMatch[2]), Number(dmyFullMatch[1]));
    if (iso) {
      return { date: iso, working: replaceMatchWithComma(working, dmyFullMatch) };
    }
  }

  // 3. Relative words in UZ / RU / EN
  const relPatterns = [
    {
      offset: 2,
      regex: new RegExp(
        `${SEP_START}(?:indinga|indini|indin|послезавтра|day\\s+after\\s+tomorrow)${SEP_END}`,
        'i',
      ),
    },
    {
      offset: 1,
      regex: new RegExp(
        `${SEP_START}(?:ertaga|ertangi|завтра|tomorrow)${SEP_END}`,
        'i',
      ),
    },
    {
      offset: 0,
      regex: new RegExp(
        `${SEP_START}(?:bugunga|bugungi|bugun|сегодня|today)${SEP_END}`,
        'i',
      ),
    },
  ];

  for (const { offset, regex } of relPatterns) {
    const relMatch = regex.exec(working);
    if (relMatch) {
      return {
        date: getSamarkandDateIso(offset, now),
        working: replaceMatchWithComma(working, relMatch),
      };
    }
  }

  // 4. Short DD.MM or DD/MM (guard against time expressions like "soat 21.00" or "21.00 ga")
  const dmyShortRegex = /(?<!\d)(\d{1,2})[./](\d{1,2})(?!\d)/g;
  const currentYear = Number(getSamarkandDateIso(0, now).slice(0, 4));
  let shortMatch;
  while ((shortMatch = dmyShortRegex.exec(working)) !== null) {
    const day = Number(shortMatch[1]);
    const month = Number(shortMatch[2]);
    // Month must be 1..12 (this automatically skips 21.00, 19.30, 18.45, etc.)
    if (month < 1 || month > 12 || day < 1 || day > 31) continue;

    const before = working.slice(0, shortMatch.index).trimEnd().toLowerCase();
    const after = working
      .slice(shortMatch.index + shortMatch[0].length)
      .trimStart()
      .toLowerCase();
    if (/(?:^|\s)(?:soat|в|во|к|ко|at)$/.test(before)) continue;
    if (/^(?:da|ga|dan|gacha)(?:$|[\s,;:.!?])/.test(after)) continue;

    const iso = buildIsoDate(currentYear, month, day);
    if (iso) {
      return { date: iso, working: replaceMatchWithComma(working, shortMatch) };
    }
  }

  return { date: null, working };
}

function normalizeHourMinute(hourNum, minStr, meridiem) {
  let h = hourNum;
  const m = String(meridiem ?? '').toLowerCase();
  if (m === 'pm' && h >= 1 && h <= 11) h += 12;
  if (m === 'am' && h === 12) h = 0;
  if (h < 0 || h > 23) return null;
  return `${String(h).padStart(2, '0')}:${minStr}`;
}

function extractTime(working) {
  const prep = '(?:(?:soat|в|во|к|ко|at)\\s+)?';
  const suffix = '(?:\\s*(?:da|ga|dan|gacha|часов|часа|ч\\.?)?)?';

  // 1. Standard HH:MM (e.g. "13:00", "soat 21:00 ga", "в 19:30", "7:30 pm")
  const colonRegex = new RegExp(
    `(?:^|[\\s,;])(${prep}([01]?\\d|2[0-3]):([0-5]\\d)(?:\\s*(am|pm))?${suffix})(?=$|[\\s,;:.!?])`,
    'i',
  );
  const colonMatch = colonRegex.exec(working);
  if (colonMatch) {
    const formatted = normalizeHourMinute(Number(colonMatch[2]), colonMatch[3], colonMatch[4]);
    if (formatted) {
      const start = colonMatch.index + colonMatch[0].indexOf(colonMatch[1]);
      const end = start + colonMatch[1].length;
      return {
        time: formatted,
        working: `${working.slice(0, start)} , ${working.slice(end)}`,
      };
    }
  }

  // 2. Dot-separated HH.MM (e.g. "21.00", "soat 19.30 ga", "в 20.00")
  const dotRegex = new RegExp(
    `(?:^|[\\s,;])(${prep}([01]?\\d|2[0-3])\\.([0-5]\\d)(?:\\s*(am|pm))?${suffix})(?=$|[\\s,;:.!?])`,
    'i',
  );
  const dotMatch = dotRegex.exec(working);
  if (dotMatch) {
    const formatted = normalizeHourMinute(Number(dotMatch[2]), dotMatch[3], dotMatch[4]);
    if (formatted) {
      const start = dotMatch.index + dotMatch[0].indexOf(dotMatch[1]);
      const end = start + dotMatch[1].length;
      return {
        time: formatted,
        working: `${working.slice(0, start)} , ${working.slice(end)}`,
      };
    }
  }

  // 3. Space-separated HH MM (e.g. "soat 21 00 ga", "19 30 da", "в 20 00")
  const spaceRegex = new RegExp(
    `(?:^|[\\s,;])(${prep}([01]?\\d|2[0-3])\\s+([0-5]\\d)${suffix})(?=$|[\\s,;:.!?])`,
    'ig',
  );
  let spaceMatch;
  while ((spaceMatch = spaceRegex.exec(working)) !== null) {
    const fullEnd =
      spaceMatch.index + spaceMatch[0].indexOf(spaceMatch[1]) + spaceMatch[1].length;
    const after = working.slice(fullEnd).trimStart().toLowerCase();
    // Guard against matching a number immediately preceding a guest unit
    if (/^(?:ta|kishi|nafar|mehmon|odam|чел|гост|персон|pax|guest|people|person)/i.test(after)) {
      continue;
    }
    const hh = String(Number(spaceMatch[2])).padStart(2, '0');
    const mm = spaceMatch[3];
    const start = spaceMatch.index + spaceMatch[0].indexOf(spaceMatch[1]);
    return {
      time: `${hh}:${mm}`,
      working: `${working.slice(0, start)} , ${working.slice(fullEnd)}`,
    };
  }

  // 4. Hour-only with AM/PM (e.g. "8 pm", "at 7pm")
  const amPmHourRegex = new RegExp(
    `(?:^|[\\s,;])(${prep}(1[0-2]|[1-9])\\s*(am|pm))(?=$|[\\s,;:.!?])`,
    'i',
  );
  const amPmHourMatch = amPmHourRegex.exec(working);
  if (amPmHourMatch) {
    const formatted = normalizeHourMinute(Number(amPmHourMatch[2]), '00', amPmHourMatch[3]);
    if (formatted) {
      const start = amPmHourMatch.index + amPmHourMatch[0].indexOf(amPmHourMatch[1]);
      const end = start + amPmHourMatch[1].length;
      return {
        time: formatted,
        working: `${working.slice(0, start)} , ${working.slice(end)}`,
      };
    }
  }

  // 5. Hour-only with preposition (e.g. "soat 21", "soat 21 ga", "в 21", "к 19", "at 20")
  const hourPrepRegex = new RegExp(
    `(?:^|[\\s,;])((?:soat|в|во|к|ко|at)\\s+([01]?\\d|2[0-3])(?:\\s*(?:da|ga|dan|gacha|часов|часа|ч\\.?)?)?)(?=$|[\\s,;:.!?])`,
    'i',
  );
  const hourPrepMatch = hourPrepRegex.exec(working);
  if (hourPrepMatch) {
    const hh = String(Number(hourPrepMatch[2])).padStart(2, '0');
    const start = hourPrepMatch.index + hourPrepMatch[0].indexOf(hourPrepMatch[1]);
    const end = start + hourPrepMatch[1].length;
    return {
      time: `${hh}:00`,
      working: `${working.slice(0, start)} , ${working.slice(end)}`,
    };
  }

  // 6. Uzbek hour-only with -ga/-da suffix (e.g. "21 ga", "19 da") for hours 8..23
  const hourSuffixRegex = /(?:^|[\s,;])((?:[89]|1\d|2[0-3])\s*(?:da|ga))(?=$|[\s,;:.!?])/i;
  const hourSuffixMatch = hourSuffixRegex.exec(working);
  if (hourSuffixMatch) {
    const hourNum = Number(hourSuffixMatch[1].replace(/\D/g, ''));
    const hh = String(hourNum).padStart(2, '0');
    const start = hourSuffixMatch.index + hourSuffixMatch[0].indexOf(hourSuffixMatch[1]);
    const end = start + hourSuffixMatch[1].length;
    return {
      time: `${hh}:00`,
      working: `${working.slice(0, start)} , ${working.slice(end)}`,
    };
  }

  return { time: null, working };
}

function extractGuests(working) {
  // 0. Group composition sums like "5+1", "10+2", "20+1 kishi" -> total guests + preserve ratio note
  const plusRegex = new RegExp(
    `(?:^|[\\s,;])((?:(?:на|for)\\s+)?(\\d{1,3})\\s*\\+\\s*(\\d{1,2})(?:\\s*(?:ta\\s+)?(?:kishi(?:ga|lik|dan)?|nafar(?:ga|lik)?|mehmon(?:ga|lar)?|odam(?:ga|lar)?|чел(?:овек(?:а|у|ам)?)?\\.?|гост(?:ь|я|ей|ю)?|персон(?:а|ы|у)?|pax|guests?|people|persons?))?)(?=$|[\\s,;:.!?])`,
    'i',
  );
  const plusMatch = plusRegex.exec(working);
  if (plusMatch) {
    const a = Number(plusMatch[2]);
    const b = Number(plusMatch[3]);
    const total = a + b;
    if (a >= 1 && b >= 1 && total <= 300) {
      const start = plusMatch.index + plusMatch[0].indexOf(plusMatch[1]);
      const end = start + plusMatch[1].length;
      return {
        guests: total,
        guestNote: `${a}+${b}`,
        working: `${working.slice(0, start)} , ${working.slice(end)}`,
      };
    }
  }

  // 1. Explicit guest expressions: "3 kishi", "3 kishiga", "5 ta odam", "4 человека", "6 guests", "10 pax"
  const explicitRegex = new RegExp(
    `(?:^|[\\s,;])((?:(?:на|for)\\s+)?(\\d{1,3})\\s*(?:ta\\s+)?(?:kishi(?:ga|lik|dan)?|nafar(?:ga|lik)?|mehmon(?:ga|lar)?|odam(?:ga|lar)?|чел(?:овек(?:а|у|ам)?)?\\.?|гост(?:ь|я|ей|ю)?|персон(?:а|ы|у)?|pax|guests?|people|persons?))(?=$|[\\s,;:.!?])`,
    'i',
  );
  const explicitMatch = explicitRegex.exec(working);
  if (explicitMatch) {
    const count = Number(explicitMatch[2]);
    if (count >= 1 && count <= 300) {
      const start = explicitMatch.index + explicitMatch[0].indexOf(explicitMatch[1]);
      const end = start + explicitMatch[1].length;
      return {
        guests: count,
        guestNote: '',
        working: `${working.slice(0, start)} , ${working.slice(end)}`,
      };
    }
  }

  // 2. Uzbek count classifier without noun: "3 ta", "5 taga", "4 talik"
  const taRegex = /(?:^|[\s,;])((\d{1,3})\s*ta(?:ga|lik)?)(?=$|[\s,;:.!?])/i;
  const taMatch = taRegex.exec(working);
  if (taMatch) {
    const count = Number(taMatch[2]);
    if (count >= 1 && count <= 300) {
      const start = taMatch.index + taMatch[0].indexOf(taMatch[1]);
      const end = start + taMatch[1].length;
      return {
        guests: count,
        guestNote: '',
        working: `${working.slice(0, start)} , ${working.slice(end)}`,
      };
    }
  }

  // 3. Standalone integer inside a comma/semicolon/newline segment (e.g. "2027-01-05, 19:00, 18, Pastki zal")
  const segments = working.split(/([,;\n]+)/);
  for (let i = 0; i < segments.length; i += 2) {
    const trimmed = segments[i].trim();
    if (/^\d{1,3}$/.test(trimmed)) {
      const count = Number(trimmed);
      if (count >= 1 && count <= 300) {
        segments[i] = '';
        return {
          guests: count,
          working: segments.join(''),
        };
      }
    }
  }

  return { guests: null, working };
}

function extractZone(working) {
  const zoneMatchers = [
    {
      label: 'Yopiq terrasa',
      regex:
        /(?:^|[\s,;])((?:yopiq\s+)?ter+as[a-z'‘’]*|(?:закрыт\p{L}*\s+)?террас\p{L}*|(?:enclosed\s+)?terrace|2[-\s]*qavat\p{L}*|panoram\p{L}*(?:\s+zal\p{L}*)?)(?=$|[\s,;:.!?])/iu,
    },
    {
      label: 'Pastki zal',
      regex:
        /(?:^|[\s,;])(pastki(?:\s+zal\p{L}*)?|1[-\s]*qavat\p{L}*|нижн\p{L}*(?:\s+зал\p{L}*)?|lower\s+hall|asosiy\s+zal\p{L}*)(?=$|[\s,;:.!?])/iu,
    },
    {
      label: 'Banket',
      regex: /(?:^|[\s,;])(banket\p{L}*|банкет\p{L}*|banquet\p{L}*)(?=$|[\s,;:.!?])/iu,
    },
  ];

  for (const { label, regex } of zoneMatchers) {
    const match = regex.exec(working);
    if (match) {
      const start = match.index + match[0].indexOf(match[1]);
      const end = start + match[1].length;
      return {
        zone: label,
        working: `${working.slice(0, start)} , ${working.slice(end)}`,
      };
    }
  }

  return { zone: null, working };
}

const FILLER_PHRASE_PATTERNS = [
  /assalomu\s+alaykum/giu,
  /ozod\s+aka\p{L}*/giu,
  /добр(?:ый|ое|ого)\s+(?:день|вечер|утро|времени)/giu,
  /bron\s+qilib\s+bering\p{L}*/giu,
  /bron\s+qilmoqchi\p{L}*/giu,
  /bron\s+qiling\p{L}*/giu,
  /bron\s+qil\p{L}*/giu,
  /band\s+qilib\s+bering\p{L}*/giu,
  /band\s+qiling\p{L}*/giu,
  /band\s+qil\p{L}*/giu,
  /joy\s+band\p{L}*/giu,
  /stol\s+bron\p{L}*/giu,
  /забронир\p{L}*\s+стол\p{L}*/giu,
  /брон\p{L}*\s+стол\p{L}*/giu,
  /(?:book|reserve)\s+(?:a\s+)?table/giu,
  /thank\s+you/giu,
];

const FILLER_WORDS = new Set([
  // Uzbek conversational fillers
  'iltimos',
  'iltmos',
  'soat',
  'ga',
  'da',
  'dan',
  'gacha',
  'uchun',
  'bron',
  'bronga',
  'qiling',
  'qilinglar',
  'qilib',
  'bering',
  'beringlar',
  "qo'ying",
  'qo‘ying',
  'qoying',
  'qilamiz',
  'qilmoqchiman',
  'qilmoqchimiz',
  'qilmoqchi',
  'stol',
  'stoli',
  'stolga',
  'stolik',
  'joy',
  'joyga',
  'band',
  'bilan',
  'va',
  'ham',
  'kerak',
  'edi',
  'mumkinmi',
  'salom',
  'rahmat',
  'raxmat',
  'aka',
  'opa',
  // Russian conversational fillers
  'пожалуйста',
  'плиз',
  'здравствуйте',
  'привет',
  'в',
  'во',
  'на',
  'к',
  'ко',
  'для',
  'бронь',
  'бронирование',
  'бронировать',
  'забронируйте',
  'забронировать',
  'забронируй',
  'стол',
  'столик',
  'место',
  'места',
  'нужен',
  'нужно',
  'хочу',
  'хотим',
  'можно',
  'спасибо',
  'часов',
  'часа',
  // English conversational fillers
  'please',
  'pls',
  'hello',
  'hi',
  'book',
  'booking',
  'reserve',
  'reservation',
  'table',
  'for',
  'at',
  'on',
  'in',
  'to',
  'a',
  'an',
  'the',
  'we',
  'i',
  'need',
  'want',
  'would',
  'like',
  'thanks',
  'thank',
  'you',
]);

function cleanLeftoverSegment(segment) {
  let s = String(segment ?? '');
  for (const pattern of FILLER_PHRASE_PATTERNS) {
    s = s.replace(pattern, ' ');
  }

  const tokens = s
    .split(/\s+/)
    .map((tok) => tok.replace(/^[.,!?;:()\-–—]+|[.,!?;:()\-–—]+$/g, ''))
    .filter((tok) => {
      if (!tok) return false;
      const lower = tok.toLowerCase();
      return !FILLER_WORDS.has(lower);
    });

  return tokens.join(' ').trim();
}

/**
 * Smart parser for both structured shorthand and natural UZ/RU/EN conversational bookings.
 * Examples:
 *   "bugun, 13:00, 22 kishi, Yopiq terrasa, Silk Road Travel, +998901234567, Set-1"
 *   "2027-01-05, 19:00, 18, Pastki zal, Samarkand Tour, +998901234567, Mangal"
 *   "Iltimos ertaga soat 21 00 ga 3 kishiga bron qiling"
 *   "bugun 19 30 da 5 ta odam"
 *   "завтра в 20 00 на 4 человека"
 */
export function parseQuickBooking(rawText, now = new Date(), senderOrFallback = null) {
  if (typeof rawText !== 'string') return null;
  let working = rawText
    .replace(/^\/bron(?:@[a-zA-Z0-9_]+)?\s*/i, '')
    .trim();
  if (!working) return null;

  const phoneRes = extractPhone(working);
  const phone = phoneRes.phone;
  working = phoneRes.working;

  const dateRes = extractDate(working, now);
  const date = dateRes.date;
  working = dateRes.working;

  const timeRes = extractTime(working);
  const time = timeRes.time;
  working = timeRes.working;

  const guestsRes = extractGuests(working);
  const guests = guestsRes.guests;
  const guestNote = guestsRes.guestNote || '';
  working = guestsRes.working;

  const zoneRes = extractZone(working);
  const zone = zoneRes.zone;
  working = zoneRes.working;

  // Require at least time and guests to treat a message as a booking
  if (!time || guests === null) {
    return null;
  }

  const leftovers = working
    .split(/[,;\n]+/)
    .map(cleanLeftoverSegment)
    .filter(Boolean);

  const fallbackName =
    typeof senderOrFallback === 'string' && senderOrFallback.trim()
      ? senderOrFallback.trim()
      : formatTelegramSenderName(senderOrFallback);

  const resolvedDate = date || getSamarkandDateIso(0, now);
  const name = (leftovers[0] || fallbackName).slice(0, 120);
  const noteParts = [...leftovers.slice(1)];
  if (guestNote && !noteParts.some((part) => part.includes(guestNote))) {
    noteParts.unshift(guestNote);
  }
  const notes = noteParts.join(', ').slice(0, 400);

  return {
    date: resolvedDate,
    time,
    guests,
    zone: zone || "Ko'rsatilmagan",
    name,
    phone: phone || '—',
    notes,
  };
}

function normalizeGeminiZone(rawZone) {
  const s = String(rawZone ?? '').trim();
  if (!s || /^(?:null|none|unknown|ko['’‘]?rsatilmagan|не\s*указан\p{L}*|-|—)$/iu.test(s)) {
    return "Ko'rsatilmagan";
  }
  if (/(?:ter+as|террас|terrace|2[-\s]*qavat|panoram)/iu.test(s)) {
    return 'Yopiq terrasa';
  }
  if (/(?:pastki|1[-\s]*qavat|нижн|lower\s*hall|asosiy\s*zal)/iu.test(s)) {
    return 'Pastki zal';
  }
  if (/(?:banket|банкет|banquet)/iu.test(s)) {
    return 'Banket';
  }
  return s.slice(0, 60);
}

function normalizeGeminiTime(rawTime) {
  const s = String(rawTime ?? '').trim();
  const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(s);
  if (!m) return null;
  return `${String(Number(m[1])).padStart(2, '0')}:${m[2]}`;
}

function normalizeGeminiDate(rawDate, now) {
  const s = String(rawDate ?? '').trim();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return getSamarkandDateIso(0, now);
  return buildIsoDate(Number(m[1]), Number(m[2]), Number(m[3])) || getSamarkandDateIso(0, now);
}

function sanitizeClientName(rawCandidate) {
  const s = String(rawCandidate ?? '').trim();
  if (!s) return '';
  if (
    /^(?:null|none|unknown|n\/a|-|—|mehmon|client|guest|ozod(?:\s+aka\p{L}*)?|assalomu\s+alaykum|salom|iltimos|rahmat|raxmat)$/iu.test(
      s,
    )
  ) {
    return '';
  }
  return s.slice(0, 120);
}

export function buildGeminiBookingPrompt(now = new Date()) {
  const todayIso = getSamarkandDateIso(0, now);
  const tomorrowIso = getSamarkandDateIso(1, now);
  const dayAfterIso = getSamarkandDateIso(2, now);

  return [
    'Sen Samarqanddagi "Zargaron Restaurant" uchun Telegram bron matnini tahlil qiluvchi AI parsersan.',
    'Faqat va faqat yaroqli JSON obyekt qaytar (hech qanday tushuntirish yoki markdown belgisiz).',
    '',
    `Bugungi Samarqand sanasi (UTC+5): ${todayIso}.`,
    `Ertaga: ${tomorrowIso}. Indinga: ${dayAfterIso}.`,
    'Restoran ish vaqti: 11:00–23:00.',
    '',
    'QATʼIY QOIDALAR:',
    '1. Agar xabar umuman stol yoki guruh bron qilish haqida bo‘lmasa (oddiy salomlashish, savol, rahmat, chat), {"isBooking": false} qaytar.',
    '2. Restoran egasi — Ozod aka. "Ozod aka", "Ozod", "assalomu alaykum", "salom", "iltimos", "rahmat" kabi murojaat va salomlashish so‘zlari HECH QACHON mijoz yoki firma nomi (company/name) emas!',
    '3. Sanani doim "YYYY-MM-DD" formatiga o‘gir. "bugun"/"сегодня"/"today" -> bugungi sana; "ertaga"/"завтра"/"tomorrow" -> ertangi sana; "indinga"/"послезавтра" -> indingi sana. Sana aytilmagan bo‘lsa bugungi sanani ol.',
    '4. Jonli o‘zbekcha/ruscha/inglizcha vaqtlarni aniq 24-soatlik "HH:MM" formatiga o‘gir:',
    '   - "kechki 7 yarim" / "kechqurun 7 yarim" -> "19:30"',
    '   - "kechki 8" / "вечером в 8" -> "20:00"',
    '   - "obedga 1 ga" / "obed 1" / "в обед в 1" -> "13:00"',
    '   - "obedga 12 yarim" -> "12:30"',
    '   - "soat 21 00" / "21.00" / "soat 21" / "в 21" -> "21:00"',
    '   - Restoran 11:00–23:00 ishlashi sababli 1..10 soatlar kunduzgi/kechki vaqt sifatida (13:00–22:00) hisoblansin.',
    '   - Vaqt umuman ko‘rsatilmagan bo‘lsa time: null.',
    '5. Odam sonini (guests — butun son) to‘g‘ri hisobla:',
    '   - "5+1" -> guests: 6 (va notes ga "5+1" deb yozib qoldir)',
    '   - "10+2" -> guests: 12 (va notes ga "10+2" deb yozib qoldir)',
    '   - "20+1 gid" -> guests: 21 (va notes ga "20+1 gid" deb yoz)',
    '   - "3 kishi", "3 kishiga", "5 ta odam", "4 человека", "6 pax", "3 guests" -> aniq butun son.',
    '   - Odam soni umuman ko‘rsatilmagan bo‘lsa guests: null.',
    '6. Zona (zone): Zargaronda faqat "Yopiq terrasa", "Pastki zal" va "Banket" mavjud. Ko‘rsatilmagan bo‘lsa "Ko\'rsatilmagan".',
    '7. Firma / Mijoz nomi: tur-firma nomini (masalan "Advan tour", "Silk Road Travel") company maydoniga, jismoniy shaxs ismini name maydoniga yoz. Agar yozilmagan bo‘lsa (yoki faqat Ozod akaga murojaat bo‘lsa) company: null, name: null qaytar.',
    '8. Telefon raqami (phone): bor bo‘lsa yoz, bo‘lmasa null.',
    '9. Izoh (notes): to‘lov turi ("perechesleniya", "naqd", "karta", "terminal"), menyu ("Set-1", "mangal", "osh", "vegetarian"), tarkib ("5+1", "10+2") va qo‘shimcha istaklarni ixcham yoz. Salomlashish va yordamchi so‘zlarni yozma.',
  ].join('\n');
}

export function normalizeGeminiBooking(data, rawText, now = new Date(), senderOrFallback = null) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { status: 'error', booking: null };
  }

  if (data.isBooking === false) {
    return { status: 'not_booking', booking: null };
  }

  const time = normalizeGeminiTime(data.time);
  const guestsNum = Number(data.guests);
  const guests =
    Number.isFinite(guestsNum) && guestsNum >= 1 && guestsNum <= 300
      ? Math.round(guestsNum)
      : null;

  if (!time || guests === null) {
    return { status: 'error', booking: null };
  }

  const date = normalizeGeminiDate(data.date, now);
  const zone = normalizeGeminiZone(data.zone);

  const fallbackName =
    typeof senderOrFallback === 'string' && senderOrFallback.trim()
      ? senderOrFallback.trim()
      : formatTelegramSenderName(senderOrFallback);

  const companyCandidate = sanitizeClientName(data.company);
  const nameCandidate = sanitizeClientName(data.name);
  const name = companyCandidate || nameCandidate || fallbackName;

  const rawPhone = String(data.phone ?? '').trim();
  const phone =
    rawPhone && !/^(?:null|none|unknown|-|—)$/i.test(rawPhone)
      ? rawPhone.slice(0, 40)
      : '—';

  const rawNotes = String(data.notes ?? '').trim();
  let notes =
    rawNotes && !/^(?:null|none|unknown|-|—)$/i.test(rawNotes) ? rawNotes : '';

  // Ensure group composition formulas like "5+1" or "10+2" from user text are always kept in notes
  const ratioMatch = /(?<!\d)(\d{1,3})\s*\+\s*(\d{1,2})(?!\d)/.exec(String(rawText ?? ''));
  if (ratioMatch) {
    const ratioStr = `${ratioMatch[1]}+${ratioMatch[2]}`;
    if (!notes.includes(ratioStr)) {
      notes = notes ? `${ratioStr}, ${notes}` : ratioStr;
    }
  }

  return {
    status: 'booking',
    booking: {
      date,
      time,
      guests,
      zone,
      name: name.slice(0, 120),
      phone,
      notes: notes.slice(0, 400),
    },
  };
}

export async function parseBookingWithGemini(
  rawText,
  now = new Date(),
  senderOrFallback = null,
  apiKey = process.env.GEMINI_API_KEY,
) {
  const cleanKey = String(apiKey ?? '').trim();
  if (!cleanKey) {
    return { status: 'disabled', booking: null };
  }
  if (typeof rawText !== 'string') {
    return { status: 'error', booking: null };
  }

  const cleanedText = rawText
    .replace(/^\/bron(?:@[a-zA-Z0-9_]+)?\s*/i, '')
    .trim();
  if (!cleanedText) {
    return { status: 'not_booking', booking: null };
  }

  try {
    const payload = {
      systemInstruction: {
        parts: [{ text: buildGeminiBookingPrompt(now) }],
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: cleanedText }],
        },
      ],
      generationConfig: {
        temperature: 0,
        responseMimeType: 'application/json',
        thinkingConfig: { thinkingBudget: 0 },
        responseSchema: {
          type: 'object',
          properties: {
            isBooking: { type: 'boolean' },
            date: { type: 'string', nullable: true },
            time: { type: 'string', nullable: true },
            guests: { type: 'integer', nullable: true },
            zone: { type: 'string', nullable: true },
            company: { type: 'string', nullable: true },
            name: { type: 'string', nullable: true },
            phone: { type: 'string', nullable: true },
            notes: { type: 'string', nullable: true },
          },
          required: ['isBooking'],
        },
      },
    };

    const res = await fetchWithTimeout(
      GEMINI_ENDPOINT,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': cleanKey,
          'User-Agent': 'aistudio-build',
        },
        body: JSON.stringify(payload),
      },
      GEMINI_TIMEOUT_MS,
    );

    if (!res.ok) {
      return { status: 'error', booking: null };
    }

    const body = await res.json().catch(() => null);
    const parts = body?.candidates?.[0]?.content?.parts;
    if (!Array.isArray(parts) || parts.length === 0) {
      return { status: 'error', booking: null };
    }

    const rawJsonText = parts
      .filter((p) => p && typeof p.text === 'string' && !p.thought)
      .map((p) => p.text)
      .join('')
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    if (!rawJsonText) {
      return { status: 'error', booking: null };
    }

    const parsedJson = JSON.parse(rawJsonText);
    return normalizeGeminiBooking(parsedJson, cleanedText, now, senderOrFallback);
  } catch {
    return { status: 'error', booking: null };
  }
}

export async function parseBookingSmart(
  rawText,
  now = new Date(),
  senderOrFallback = null,
) {
  const geminiKey = (process.env.GEMINI_API_KEY ?? '').trim();
  if (geminiKey) {
    const aiResult = await parseBookingWithGemini(rawText, now, senderOrFallback, geminiKey);
    if (aiResult.status === 'booking') {
      return { booking: aiResult.booking, isExplicitNonBooking: false, parser: 'gemini' };
    }
    if (aiResult.status === 'not_booking') {
      return { booking: null, isExplicitNonBooking: true, parser: 'gemini' };
    }
  }

  const fallbackBooking = parseQuickBooking(rawText, now, senderOrFallback);
  return {
    booking: fallbackBooking,
    isExplicitNonBooking: false,
    parser: 'fallback',
  };
}

export function normalizeBookingRow(row) {
  if (!row || typeof row !== 'object') return null;
  const dateRaw = String(row.date ?? row.sana ?? row.Date ?? '').trim();
  const timeRaw = String(row.time ?? row.vaqt ?? row.Time ?? '').trim();
  const guestsRaw = Number(row.guests ?? row.kishi ?? row.people ?? row.Guests ?? 0);
  const zoneRaw = String(row.zone ?? row.zona ?? row.Zone ?? 'Istalgan zal').trim();
  const nameRaw = String(
    row.name ?? row.company ?? row.firma ?? row.ism ?? row.Name ?? 'Mehmon',
  ).trim();
  const phoneRaw = String(row.phone ?? row.telefon ?? row.Phone ?? '—').trim();
  const notesRaw = String(row.notes ?? row.izoh ?? row.menu ?? row.Notes ?? '').trim();
  const statusRaw = String(row.status ?? row.holat ?? row.Status ?? 'Kutilmoqda').trim();
  const sourceRaw = String(row.source ?? row.manba ?? row.Source ?? '').trim();
  const idRaw = String(row.id ?? row.ID ?? row.referenceCode ?? '').trim();

  if (!dateRaw && !timeRaw && !nameRaw) return null;

  return {
    id: idRaw,
    date: dateRaw.slice(0, 10),
    time: timeRaw.slice(0, 5) || '—',
    guests: Number.isFinite(guestsRaw) && guestsRaw > 0 ? Math.round(guestsRaw) : 0,
    zone: zoneRaw || 'Istalgan zal',
    name: nameRaw || 'Mehmon',
    phone: phoneRaw || '—',
    notes: notesRaw,
    status: statusRaw || 'Kutilmoqda',
    source: sourceRaw,
  };
}

export function isRejectedStatus(status) {
  return /(rad|cancel|отмен|отклон|reject)/i.test(String(status ?? ''));
}

export function formatDaySchedule(dateIso, headingLabel, rawRows) {
  const rows = (Array.isArray(rawRows) ? rawRows : [])
    .map(normalizeBookingRow)
    .filter((r) => r && (!r.date || r.date === dateIso))
    .filter((r) => !isRejectedStatus(r.status))
    .sort((a, b) => a.time.localeCompare(b.time));

  const totalGroups = rows.length;
  const totalGuests = rows.reduce((sum, r) => sum + r.guests, 0);

  const lines = [
    `<b>${escapeTelegramHtml(headingLabel)} (${escapeTelegramHtml(dateIso)})</b>`,
    `Jami: <b>${totalGroups} ta bron</b> · <b>${totalGuests} kishi</b>`,
  ];

  if (rows.length === 0) {
    lines.push('<i>Hozircha bronlar yo‘q.</i>');
    return lines.join('\n');
  }

  lines.push('');
  rows.forEach((r, idx) => {
    const statusIcon = /tasdiq|confirm/i.test(r.status) ? '✅' : '⏳';
    const notePart = r.notes ? ` · ${escapeTelegramHtml(r.notes)}` : '';
    const phonePart = r.phone && r.phone !== '—' ? ` · <code>${escapeTelegramHtml(r.phone)}</code>` : '';
    const sourcePart = r.source ? ` [${escapeTelegramHtml(r.source)}]` : '';
    lines.push(
      `${idx + 1}. ${statusIcon} <b>${escapeTelegramHtml(r.time)}</b> — <b>${r.guests} kishi</b> · ${escapeTelegramHtml(r.zone)}\n` +
        `    ${escapeTelegramHtml(r.name)}${phonePart}${notePart}${sourcePart}`,
    );
  });

  return lines.join('\n');
}

async function fetchWithTimeout(url, options = {}, timeoutMs = OUTBOUND_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function callTelegramApi(botToken, method, body) {
  const endpoint = `https://api.telegram.org/bot${encodeURIComponent(botToken)}/${method}`;
  const res = await fetchWithTimeout(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok && Boolean(data?.ok), status: res.status, data };
}

export async function fetchSheetBookings(sheetsUrl, datesArray) {
  if (!isSafeHttpsUrl(sheetsUrl)) {
    return { ok: false, rows: [], error: 'Google Sheets URL not configured' };
  }
  const url = new URL(sheetsUrl.trim());
  url.searchParams.set('dates', datesArray.join(','));

  const res = await fetchWithTimeout(url.toString(), { method: 'GET' });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    return { ok: false, rows: [], error: `Sheets HTTP ${res.status}` };
  }

  const rawRows = Array.isArray(data)
    ? data
    : Array.isArray(data.bookings)
      ? data.bookings
      : Array.isArray(data.rows)
        ? data.rows
        : Array.isArray(data.data)
          ? data.data
          : Array.isArray(data.items)
            ? data.items
            : Array.isArray(data.reservations)
              ? data.reservations
              : [];

  return { ok: true, rows: rawRows };
}

export async function postToSheets(sheetsUrl, payload) {
  if (!isSafeHttpsUrl(sheetsUrl)) {
    return { ok: false, error: 'Google Sheets URL not configured' };
  }
  const res = await fetchWithTimeout(sheetsUrl.trim(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
}

function parseJsonObject(raw) {
  if (!raw) return null;
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? parsed
        : null;
    } catch {
      return null;
    }
  }
  if (Buffer.isBuffer(raw)) {
    return parseJsonObject(raw.toString('utf8'));
  }
  if (typeof raw === 'object' && !Array.isArray(raw)) {
    return raw;
  }
  return null;
}

async function readRequestBody(req) {
  if (req.body !== undefined) {
    return parseJsonObject(req.body);
  }
  if (typeof req[Symbol.asyncIterator] === 'function') {
    let total = 0;
    const chunks = [];
    for await (const chunk of req) {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      total += buf.length;
      if (total > MAX_BODY_BYTES) return null;
      chunks.push(buf);
    }
    return parseJsonObject(Buffer.concat(chunks).toString('utf8'));
  }
  return null;
}

function sendJson(res, statusCode, payload) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.end(JSON.stringify(payload));
}

function getStartKeyboard() {
  return {
    inline_keyboard: [
      [{ text: '➕ Yangi bron', callback_data: 'cmd:new' }],
      [
        { text: '📅 Bugungi bronlar', callback_data: 'cmd:today' },
        { text: '📆 Ertangi bronlar', callback_data: 'cmd:tomorrow' },
      ],
      [{ text: '📍 Manzil', callback_data: 'cmd:address' }],
    ],
  };
}

function getNewBookingGuideText() {
  return [
    '<b>➕ Tezkor bron kiritish</b>',
    '',
    'Ma’lumotlarni vergul bilan bitta xabarda yuboring:',
    '<code>bugun, 13:00, 22 kishi, Yopiq terrasa, Silk Road Travel, +998901234567, Set-1</code>',
    '',
    'Yoki aniq sana bilan:',
    '<code>2027-01-05, 19:00, 18, Pastki zal, Samarkand Tour, +998901234567, Mangal</code>',
    '',
    '<i>Zonalar: Yopiq terrasa (Bibixonim manzarasi) yoki Pastki zal (30 kishigacha).</i>',
  ].join('\n');
}

function getAddressText() {
  return [
    '<b>📍 Zargaron Restaurant — Samarqand</b>',
    '',
    'Manzil: <b>Samarqand, Bibi Xonim 1-berk ko‘chasi, 179V</b>',
    'Mo‘ljal: Islom Karimov ko‘chasi, 10 (Bibixonim masjidi ro‘parasi)',
    'Ish vaqti: <b>Har kuni 11:00 – 23:00</b> (Yakshanba 22:00 gacha)',
    'Telefon: <code>+998 90 199 99 88</code>',
    '',
    '<a href="https://www.google.com/maps/search/?api=1&query=39.6606,66.9792">Google Maps’da ochish ↗</a>',
  ].join('\n');
}

function formatBookingCardHtml(booking, id, statusLabel, senderInfo) {
  const lines = [
    `<b>Zargaron Restaurant — Yangi bron</b>`,
    `ID: <code>${escapeTelegramHtml(id)}</code> · Holat: <b>${escapeTelegramHtml(statusLabel)}</b>`,
    '',
    `📅 Sana: <b>${escapeTelegramHtml(booking.date)}</b>`,
    `🕒 Vaqt: <b>${escapeTelegramHtml(booking.time)}</b>`,
    `👥 Mehmonlar: <b>${booking.guests} kishi</b>`,
    `🏛 Zona: <b>${escapeTelegramHtml(booking.zone)}</b>`,
    `🏢 Firma / Ism: <b>${escapeTelegramHtml(booking.name)}</b>`,
    `📞 Telefon: <code>${escapeTelegramHtml(booking.phone)}</code>`,
    `📝 Izoh: ${escapeTelegramHtml(booking.notes || '—')}`,
  ];
  if (senderInfo) {
    lines.push(`👤 Yuboruvchi: ${escapeTelegramHtml(senderInfo)}`);
  }
  return lines.join('\n');
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    sendJson(res, 200, { ok: true, service: 'zargaron-tour-bot' });
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, GET');
    sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
    return;
  }

  const webhookSecret = (process.env.TELEGRAM_WEBHOOK_SECRET ?? '').trim();
  if (webhookSecret) {
    const incomingSecret = req.headers?.['x-telegram-bot-api-secret-token'] ?? '';
    if (!timingSafeEquals(incomingSecret, webhookSecret)) {
      sendJson(res, 401, { ok: false, error: 'Unauthorized webhook request' });
      return;
    }
  }

  const update = await readRequestBody(req);
  if (!update) {
    sendJson(res, 400, { ok: false, error: 'Invalid Telegram update payload' });
    return;
  }

  const botToken = (process.env.TELEGRAM_BOT_TOKEN ?? '').trim();
  const adminGroupId = (process.env.ADMIN_GROUP_ID ?? '').trim();
  const sheetsUrl = (process.env.GOOGLE_SHEETS_WEBHOOK_URL ?? '').trim();

  if (!botToken) {
    sendJson(res, 200, { ok: true, mode: 'awaiting_bot_config' });
    return;
  }

  try {
    // 1. Handle Inline Button Callbacks
    if (update.callback_query) {
      const cb = update.callback_query;
      const cbId = String(cb.id ?? '');
      const cbData = String(cb.data ?? '').trim();
      const cbChatId = cb.message?.chat?.id !== undefined ? String(cb.message.chat.id) : '';
      const cbMessageId = cb.message?.message_id;
      const actorName = [cb.from?.first_name, cb.from?.last_name]
        .filter(Boolean)
        .join(' ') || cb.from?.username || 'Admin';

      if (cbData === 'cmd:new' && cbChatId) {
        await callTelegramApi(botToken, 'answerCallbackQuery', { callback_query_id: cbId });
        await callTelegramApi(botToken, 'sendMessage', {
          chat_id: cbChatId,
          text: getNewBookingGuideText(),
          parse_mode: 'HTML',
        });
        sendJson(res, 200, { ok: true, handled: 'cmd:new' });
        return;
      }

      if (cbData === 'cmd:address' && cbChatId) {
        await callTelegramApi(botToken, 'answerCallbackQuery', { callback_query_id: cbId });
        await callTelegramApi(botToken, 'sendMessage', {
          chat_id: cbChatId,
          text: getAddressText(),
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        });
        sendJson(res, 200, { ok: true, handled: 'cmd:address' });
        return;
      }

      if ((cbData === 'cmd:today' || cbData === 'cmd:tomorrow') && cbChatId) {
        await callTelegramApi(botToken, 'answerCallbackQuery', { callback_query_id: cbId });
        const offset = cbData === 'cmd:today' ? 0 : 1;
        const targetIso = getSamarkandDateIso(offset);
        const label = offset === 0 ? '📅 BUGUNGI BRONLAR' : '📆 ERTANGI BRONLAR';
        const result = await fetchSheetBookings(sheetsUrl, [targetIso]);
        const text = result.ok
          ? formatDaySchedule(targetIso, label, result.rows)
          : `⚠️ Google Sheets ma’lumotlarini olishda xatolik: ${escapeTelegramHtml(result.error)}`;
        await callTelegramApi(botToken, 'sendMessage', {
          chat_id: cbChatId,
          text,
          parse_mode: 'HTML',
        });
        sendJson(res, 200, { ok: true, handled: cbData });
        return;
      }

      // Admin confirm / reject callback: confirm:ID:CHAT_ID or reject:ID:CHAT_ID
      const actionMatch = /^(confirm|reject):([A-Za-z0-9_-]{3,32}):(-?\d{1,20})$/.exec(
        cbData,
      );
      if (actionMatch) {
        if (!adminGroupId || cbChatId !== adminGroupId) {
          await callTelegramApi(botToken, 'answerCallbackQuery', {
            callback_query_id: cbId,
            text: 'Faqat administratorlar tasdiqlashi mumkin.',
            show_alert: true,
          });
          sendJson(res, 200, { ok: true, handled: 'unauthorized_callback' });
          return;
        }

        const decision = actionMatch[1];
        const bookingId = actionMatch[2];
        const requesterChatId = actionMatch[3];
        const newStatus = decision === 'confirm' ? 'Tasdiqlangan' : 'Rad etildi';
        const badge =
          decision === 'confirm'
            ? `✅ <b>TASDIQLANDI</b> (${escapeTelegramHtml(actorName)})`
            : `❌ <b>RAD ETILDI</b> (${escapeTelegramHtml(actorName)})`;

        await postToSheets(sheetsUrl, {
          action: 'updateStatus',
          id: bookingId,
          status: newStatus,
        });

        await callTelegramApi(botToken, 'answerCallbackQuery', {
          callback_query_id: cbId,
          text: decision === 'confirm' ? 'Bron tasdiqlandi!' : 'Bron rad etildi.',
        });

        if (cbMessageId) {
          const originalText = cb.message?.text ?? `Bron ID: ${bookingId}`;
          await callTelegramApi(botToken, 'editMessageText', {
            chat_id: cbChatId,
            message_id: cbMessageId,
            text: `${escapeTelegramHtml(originalText)}\n\n━━━━━━━━━━━━━━\n${badge}`,
            parse_mode: 'HTML',
            reply_markup: { inline_keyboard: [] },
          });
        }

        const userNotice =
          decision === 'confirm'
            ? `✅ <b>Broningiz tasdiqlandi!</b>\n\nBron raqami: <code>${escapeTelegramHtml(bookingId)}</code>\nZargaron Restaurant siz va mehmonlaringizni kutib qoladi.\n📞 +998 90 199 99 88`
            : `❌ <b>Bron so‘rovingiz rad etildi.</b>\n\nBron raqami: <code>${escapeTelegramHtml(bookingId)}</code>\nBoshqa vaqt yoki tafsilotlar uchun administrator bilan bog‘laning:\n📞 +998 90 199 99 88`;

        await callTelegramApi(botToken, 'sendMessage', {
          chat_id: requesterChatId,
          text: userNotice,
          parse_mode: 'HTML',
        });

        sendJson(res, 200, { ok: true, handled: decision, bookingId, status: newStatus });
        return;
      }

      await callTelegramApi(botToken, 'answerCallbackQuery', { callback_query_id: cbId });
      sendJson(res, 200, { ok: true, handled: 'callback_noop' });
      return;
    }

    // 2. Handle Incoming Messages
    const msg = update.message;
    if (!msg || typeof msg.text !== 'string') {
      sendJson(res, 200, { ok: true, handled: 'ignored_non_text' });
      return;
    }

    const chatId = String(msg.chat?.id ?? '');
    const text = msg.text.trim();
    const isAdminGroup = Boolean(adminGroupId && chatId === adminGroupId);
    const isPrivateChat = msg.chat?.type === 'private';

    if (/^\/start(?:@[a-zA-Z0-9_]+)?(?:\s|$)/i.test(text) || /^\/help(?:@[a-zA-Z0-9_]+)?(?:\s|$)/i.test(text)) {
      const welcomeText = [
        '<b>Assalomu alaykum! Zargaron Restaurant (Samarqand)</b>',
        '',
        'Tur-firmalar, gidlar va administratorlar uchun tezkor bron va kunlik jadval boti.',
        'Kerakli bo‘limni tanlang yoki to‘g‘ridan-to‘g‘ri bron ma’lumotlarini yuboring:',
      ].join('\n');

      await callTelegramApi(botToken, 'sendMessage', {
        chat_id: chatId,
        text: welcomeText,
        parse_mode: 'HTML',
        reply_markup: getStartKeyboard(),
      });
      sendJson(res, 200, { ok: true, handled: 'start' });
      return;
    }

    if (/^\/bugun(?:@[a-zA-Z0-9_]+)?(?:\s|$)/i.test(text)) {
      const todayIso = getSamarkandDateIso(0);
      const result = await fetchSheetBookings(sheetsUrl, [todayIso]);
      const reply = result.ok
        ? formatDaySchedule(todayIso, '📅 BUGUNGI BRONLAR', result.rows)
        : `⚠️ Google Sheets ma’lumotlarini olishda xatolik: ${escapeTelegramHtml(result.error)}`;
      await callTelegramApi(botToken, 'sendMessage', {
        chat_id: chatId,
        text: reply,
        parse_mode: 'HTML',
      });
      sendJson(res, 200, { ok: true, handled: 'bugun', date: todayIso });
      return;
    }

    if (/^\/ertaga(?:@[a-zA-Z0-9_]+)?(?:\s|$)/i.test(text)) {
      const tomorrowIso = getSamarkandDateIso(1);
      const result = await fetchSheetBookings(sheetsUrl, [tomorrowIso]);
      const reply = result.ok
        ? formatDaySchedule(tomorrowIso, '📆 ERTANGI BRONLAR', result.rows)
        : `⚠️ Google Sheets ma’lumotlarini olishda xatolik: ${escapeTelegramHtml(result.error)}`;
      await callTelegramApi(botToken, 'sendMessage', {
        chat_id: chatId,
        text: reply,
        parse_mode: 'HTML',
      });
      sendJson(res, 200, { ok: true, handled: 'ertaga', date: tomorrowIso });
      return;
    }

    // Quick booking attempt (/bron ... or natural-language / free-text booking via Gemini + fallback)
    const isExplicitBronCmd = /^\/bron(?:@[a-zA-Z0-9_]+)?(?:\s|$)/i.test(text);
    const senderName = formatTelegramSenderName(msg.from);
    const { booking: parsedBooking, isExplicitNonBooking } = await parseBookingSmart(
      text,
      new Date(),
      msg.from,
    );

    if (!parsedBooking) {
      if (isExplicitBronCmd || isPrivateChat) {
        const prefix = isExplicitNonBooking
          ? 'ℹ️ Stol yoki guruh bron qilish uchun sana, vaqt va odam sonini oddiy matnda yozib yuboring.'
          : '⚠️ Bron formatini tushunmadim. Kamida <b>vaqt</b> va <b>odam soni</b>ni kiriting.';
        await callTelegramApi(botToken, 'sendMessage', {
          chat_id: chatId,
          text: `${prefix}\n\n${getNewBookingGuideText()}`,
          parse_mode: 'HTML',
        });
      }
      sendJson(res, 200, { ok: true, handled: 'unparsed_text' });
      return;
    }

    const bookingId = `ZRG-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const status = isAdminGroup ? 'Tasdiqlangan' : 'Kutilmoqda';
    const source = isAdminGroup ? 'Admin guruh' : 'Tur-firma bot';

    await postToSheets(sheetsUrl, {
      action: 'add',
      id: bookingId,
      ...parsedBooking,
      status,
      source,
      chatId,
    });

    if (isAdminGroup) {
      await callTelegramApi(botToken, 'sendMessage', {
        chat_id: chatId,
        text:
          `✅ <b>Bron saqlandi va tasdiqlandi!</b>\n` +
          `ID: <code>${escapeTelegramHtml(bookingId)}</code>\n` +
          `📅 ${escapeTelegramHtml(parsedBooking.date)} · 🕒 ${escapeTelegramHtml(parsedBooking.time)} · 👥 <b>${parsedBooking.guests} kishi</b>\n` +
          `🏛 ${escapeTelegramHtml(parsedBooking.zone)} · 🏢 ${escapeTelegramHtml(parsedBooking.name)}` +
          (parsedBooking.phone !== '—' ? ` · <code>${escapeTelegramHtml(parsedBooking.phone)}</code>` : '') +
          (parsedBooking.notes ? `\n📝 ${escapeTelegramHtml(parsedBooking.notes)}` : ''),
        parse_mode: 'HTML',
      });
      sendJson(res, 200, { ok: true, handled: 'admin_booking_saved', bookingId, status });
      return;
    }

    // Private chat (tour agency / guide): notify sender + send approval card to ADMIN_GROUP_ID
    await callTelegramApi(botToken, 'sendMessage', {
      chat_id: chatId,
      text:
        `⏳ <b>Bron so‘rovingiz qabul qilindi!</b>\n\n` +
        `ID: <code>${escapeTelegramHtml(bookingId)}</code>\n` +
        `📅 ${escapeTelegramHtml(parsedBooking.date)} · 🕒 ${escapeTelegramHtml(parsedBooking.time)} · 👥 <b>${parsedBooking.guests} kishi</b>\n` +
        `🏛 ${escapeTelegramHtml(parsedBooking.zone)}\n\n` +
        `Administrator tasdiqlashi bilan sizga javob yuboriladi.`,
      parse_mode: 'HTML',
    });

    if (adminGroupId) {
      await callTelegramApi(botToken, 'sendMessage', {
        chat_id: adminGroupId,
        text: formatBookingCardHtml(parsedBooking, bookingId, 'Kutilmoqda', senderName),
        parse_mode: 'HTML',
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: '✅ Tasdiqlash',
                callback_data: `confirm:${bookingId}:${chatId}`,
              },
              {
                text: '❌ Rad etish',
                callback_data: `reject:${bookingId}:${chatId}`,
              },
            ],
          ],
        },
      });
    }

    sendJson(res, 200, { ok: true, handled: 'partner_booking_submitted', bookingId, status });
  } catch {
    sendJson(res, 500, { ok: false, error: 'Failed to process Telegram update' });
  }
}
