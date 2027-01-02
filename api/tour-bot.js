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
 *   TELEGRAM_WEBHOOK_SECRET    - Optional webhook secret token header check
 */

import crypto from 'node:crypto';

const MAX_BODY_BYTES = 32 * 1024;
const OUTBOUND_TIMEOUT_MS = 8000;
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

function parseDateToken(token, now = new Date()) {
  const t = token.trim().toLowerCase();
  if (!t) return null;

  if (/^(bugun|сегодня|today)$/i.test(t)) {
    return getSamarkandDateIso(0, now);
  }
  if (/^(ertaga|завтра|tomorrow)$/i.test(t)) {
    return getSamarkandDateIso(1, now);
  }
  if (/^(indin|послезавтра)$/i.test(t)) {
    return getSamarkandDateIso(2, now);
  }

  const isoMatch = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }

  const dmyMatch = /^(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?$/.exec(t);
  if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const month = Number(dmyMatch[2]);
    const currentYear = Number(getSamarkandDateIso(0, now).slice(0, 4));
    let year = currentYear;
    if (dmyMatch[3]) {
      const rawYear = Number(dmyMatch[3]);
      year = rawYear < 100 ? 2000 + rawYear : rawYear;
    }
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }

  return null;
}

function parseTimeToken(token) {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(token.trim());
  if (!match) return null;
  return `${String(Number(match[1])).padStart(2, '0')}:${match[2]}`;
}

function parseZoneToken(token) {
  const lower = token.trim().toLowerCase();
  if (!lower) return null;
  if (/(yopiq\s*ter+as|ter+as|террас|terrace|2[-\s]*qavat|panoram)/i.test(lower)) {
    return 'Yopiq terrasa';
  }
  if (/(pastki|1[-\s]*qavat|нижн|lower\s*hall|asosiy\s*zal)/i.test(lower)) {
    return 'Pastki zal';
  }
  if (/(banket|банкет|banquet)/i.test(lower)) {
    return 'Banket';
  }
  return null;
}

function parsePhoneToken(token) {
  const trimmed = token.trim();
  if (!trimmed) return null;
  // Avoid mistaking YYYY-MM-DD or DD.MM.YYYY for a phone number
  if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(trimmed)) return null;
  if (/^\d{1,2}[./]\d{1,2}[./]\d{2,4}$/.test(trimmed)) return null;

  const digits = trimmed.replace(/\D/g, '');
  if (digits.length >= 9 && digits.length <= 15 && /^[\d+\s().-]+$/.test(trimmed)) {
    return trimmed;
  }
  return null;
}

function parseGuestsToken(token) {
  const trimmed = token.trim();
  // Matches "22 kishi", "18", "15 чел", "20 pax", "12 mehmon", "10 guests", "10 человек"
  const explicitMatch =
    /^(\d{1,3})\s*(kishi|nafar|mehmon|odam|чел(?:овек)?|гост(?:ей|я|ь)?|pax|guests?|people|pers(?:onas)?)\.?$/i.exec(
      trimmed,
    );
  if (explicitMatch) {
    const count = Number(explicitMatch[1]);
    if (count >= 1 && count <= 300) return count;
  }

  const pureIntMatch = /^(\d{1,3})$/.exec(trimmed);
  if (pureIntMatch) {
    const count = Number(pureIntMatch[1]);
    if (count >= 1 && count <= 300) return count;
  }

  return null;
}

/**
 * Smart parser for quick tour-agency & admin text bookings.
 * Examples:
 *   "bugun, 13:00, 22 kishi, Yopiq terrasa, Silk Road Travel, +998901234567, Set-1"
 *   "2027-01-05, 19:00, 18, Pastki zal, Samarkand Tour, +998901234567, Mangal"
 *   "/bron ertaga 14:30, 15 kishi, Yopiq terrasa, Orient Tour, +998 90 123 45 67"
 */
export function parseQuickBooking(rawText, now = new Date()) {
  if (typeof rawText !== 'string') return null;
  const cleaned = rawText
    .replace(/^\/bron(?:@[a-zA-Z0-9_]+)?\s*/i, '')
    .trim();
  if (!cleaned) return null;

  // Split by commas, semicolons, or newlines
  const rawParts = cleaned
    .split(/[,;\n]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (rawParts.length === 0) return null;

  // Expand a segment if someone wrote "bugun 13:00" or "2027-01-05 19:00" without a comma
  const parts = [];
  for (const part of rawParts) {
    const dateTimeSplit = /^(\S+)\s+([01]?\d|2[0-3]):([0-5]\d)$/.exec(part);
    if (dateTimeSplit && parseDateToken(dateTimeSplit[1], now)) {
      parts.push(dateTimeSplit[1]);
      parts.push(`${dateTimeSplit[2]}:${dateTimeSplit[3]}`);
      continue;
    }
    parts.push(part);
  }

  let date = null;
  let time = null;
  let guests = null;
  let zone = null;
  let phone = null;
  const leftovers = [];

  for (const segment of parts) {
    if (!date) {
      const maybeDate = parseDateToken(segment, now);
      if (maybeDate) {
        date = maybeDate;
        continue;
      }
    }

    if (!time) {
      const maybeTime = parseTimeToken(segment);
      if (maybeTime) {
        time = maybeTime;
        continue;
      }
    }

    if (!phone) {
      const maybePhone = parsePhoneToken(segment);
      if (maybePhone) {
        phone = maybePhone;
        continue;
      }
    }

    if (guests === null) {
      const maybeGuests = parseGuestsToken(segment);
      if (maybeGuests !== null) {
        guests = maybeGuests;
        continue;
      }
    }

    if (!zone) {
      const maybeZone = parseZoneToken(segment);
      if (maybeZone) {
        zone = maybeZone;
        continue;
      }
    }

    leftovers.push(segment);
  }

  // Require at least time and guests (or explicit date + time) to count as a valid booking
  if (!time || guests === null) {
    return null;
  }

  const resolvedDate = date || getSamarkandDateIso(0, now);
  const name = (leftovers[0] || 'Mehmon / Tur-guruh').slice(0, 120);
  const notes = leftovers.slice(1).join(', ').slice(0, 400);

  return {
    date: resolvedDate,
    time,
    guests,
    zone: zone || 'Istalgan zal',
    name,
    phone: phone || '—',
    notes,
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

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), OUTBOUND_TIMEOUT_MS);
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

    // Quick booking attempt (/bron ... or free-text booking)
    const isExplicitBronCmd = /^\/bron(?:@[a-zA-Z0-9_]+)?(?:\s|$)/i.test(text);
    const parsedBooking = parseQuickBooking(text);

    if (!parsedBooking) {
      if (isExplicitBronCmd || isPrivateChat) {
        await callTelegramApi(botToken, 'sendMessage', {
          chat_id: chatId,
          text: `⚠️ Bron formatini tushunmadim. Kamida <b>vaqt</b> va <b>odam soni</b>ni kiriting.\n\n${getNewBookingGuideText()}`,
          parse_mode: 'HTML',
        });
      }
      sendJson(res, 200, { ok: true, handled: 'unparsed_text' });
      return;
    }

    const bookingId = `ZRG-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const senderName =
      [msg.from?.first_name, msg.from?.last_name].filter(Boolean).join(' ') ||
      (msg.from?.username ? `@${msg.from.username}` : 'Foydalanuvchi');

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
