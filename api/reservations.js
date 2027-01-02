/**
 * Vercel Serverless Function: POST /api/reservations
 *
 * Pure ESM JavaScript (zero TypeScript/external bundler dependencies on Vercel).
 * Reads TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID from server-side process.env
 * and forwards validated table reservations to Telegram Bot API (sendMessage).
 */

const MAX_BODY_BYTES = 16 * 1024;

function getTodayIsoDate(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isTimeWithinOpeningHours(dateStr, timeStr) {
  const timeMatch = /^(\d{2}):(\d{2})$/.exec(timeStr.trim());
  if (!timeMatch) return false;

  const hours = Number(timeMatch[1]);
  const minutes = Number(timeMatch[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return false;

  let isSunday = false;
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (dateMatch) {
    const utcDay = new Date(
      Date.UTC(Number(dateMatch[1]), Number(dateMatch[2]) - 1, Number(dateMatch[3])),
    ).getUTCDay();
    isSunday = utcDay === 0;
  }

  const totalMinutes = hours * 60 + minutes;
  const openMinutes = 11 * 60;
  const closeMinutes = isSunday ? 22 * 60 : 23 * 60;
  return totalMinutes >= openMinutes && totalMinutes <= closeMinutes;
}

function validateReservationPayload(values, todayIso = getTodayIsoDate()) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedDate = values.date.trim();
  const trimmedTime = values.time.trim();
  const phoneDigits = trimmedPhone.replace(/\D/g, '');

  if (!trimmedName) {
    errors.name = 'required';
  } else if (trimmedName.length < 2) {
    errors.name = 'too_short';
  }

  if (!trimmedPhone) {
    errors.phone = 'required';
  } else if (phoneDigits.length < 9 || phoneDigits.length > 15) {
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

function escapeTelegramHtml(raw) {
  return String(raw)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatTelegramMessage(values, referenceCode, lang) {
  return [
    `<b>Zargaron Restaurant — Yangi stol broni</b>`,
    `Bron raqami: <code>${escapeTelegramHtml(referenceCode)}</code>`,
    ``,
    `Ism: <b>${escapeTelegramHtml(values.name.trim())}</b>`,
    `Telefon: <code>${escapeTelegramHtml(values.phone.trim())}</code>`,
    `Sana: <b>${escapeTelegramHtml(values.date.trim())}</b>`,
    `Vaqt: <b>${escapeTelegramHtml(values.time.trim())}</b>`,
    `Mehmonlar soni: <b>${values.guests}</b>`,
    `Izoh: ${escapeTelegramHtml(values.notes.trim() || '—')}`,
    `Til: ${lang.toUpperCase()}`,
  ].join('\n');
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

function extractZoneFromNotes(notes) {
  const trimmed = String(notes ?? '').trim();
  const bracketMatch = /^\[([^\]]+)\]/.exec(trimmed);
  if (bracketMatch) {
    return {
      zone: bracketMatch[1].trim().slice(0, 80),
      cleanNotes: trimmed.slice(bracketMatch[0].length).trim(),
    };
  }
  return { zone: 'Istalgan zal', cleanNotes: trimmed };
}

async function syncReservationToGoogleSheets(payload, referenceCode, lang) {
  const sheetsUrl = (process.env.GOOGLE_SHEETS_WEBHOOK_URL ?? '').trim();
  if (!isSafeHttpsUrl(sheetsUrl)) return false;

  const { zone, cleanNotes } = extractZoneFromNotes(payload.notes);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const response = await fetch(sheetsUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        action: 'add',
        id: referenceCode,
        date: payload.date.trim(),
        time: payload.time.trim(),
        guests: payload.guests,
        zone,
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        notes: cleanNotes,
        status: 'Kutilmoqda',
        source: 'Sayt',
        lang: lang.toUpperCase(),
      }),
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function parseJsonObject(raw) {
  if (!raw) return null;
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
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
      if (total > MAX_BODY_BYTES) {
        return null;
      }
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

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    if (typeof res.status === 'function') {
      res.status(204).end();
    } else {
      res.statusCode = 204;
      res.end();
    }
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
    return;
  }

  const body = await readRequestBody(req);
  if (!body) {
    sendJson(res, 400, { ok: false, error: 'Invalid request payload' });
    return;
  }

  const rawLang = typeof body.lang === 'string' ? body.lang : 'uz';
  const lang =
    rawLang === 'ru' ||
    rawLang === 'en' ||
    rawLang === 'es' ||
    rawLang === 'zh' ||
    rawLang === 'uz'
      ? rawLang
      : 'uz';

  const payload = {
    name: typeof body.name === 'string' ? body.name.slice(0, 120) : '',
    phone: typeof body.phone === 'string' ? body.phone.slice(0, 40) : '',
    date: typeof body.date === 'string' ? body.date.slice(0, 20) : '',
    time: typeof body.time === 'string' ? body.time.slice(0, 10) : '',
    guests: typeof body.guests === 'number' ? body.guests : Number(body.guests),
    notes: typeof body.notes === 'string' ? body.notes.slice(0, 600) : '',
  };

  const validationErrors = validateReservationPayload(payload);
  if (Object.keys(validationErrors).length > 0) {
    sendJson(res, 400, {
      ok: false,
      error: 'Validation failed',
      validationErrors,
    });
    return;
  }

  const referenceCode = `ZRG-${String(Date.now()).slice(-5)}`;
  const formattedMessage = formatTelegramMessage(payload, referenceCode, lang);

  const botToken = (process.env.TELEGRAM_BOT_TOKEN ?? '').trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID ?? '').trim();

  if (!botToken || !chatId) {
    const sheetsSynced = await syncReservationToGoogleSheets(payload, referenceCode, lang);
    sendJson(res, 200, {
      ok: true,
      referenceCode,
      telegramDelivered: false,
      sheetsSynced,
      mode: 'awaiting_bot_config',
      formattedMessage,
    });
    return;
  }

  try {
    const endpoint = `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`;
    const [tgResponse, sheetsSynced] = await Promise.all([
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: formattedMessage,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      }),
      syncReservationToGoogleSheets(payload, referenceCode, lang),
    ]);

    const tgData = await tgResponse.json().catch(() => null);

    if (!tgResponse.ok || !tgData?.ok) {
      sendJson(res, 502, {
        ok: false,
        error: tgData?.description
          ? `Telegram API error: ${tgData.description}`
          : `Telegram API returned HTTP ${tgResponse.status}`,
      });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      referenceCode,
      telegramDelivered: true,
      sheetsSynced,
      mode: 'telegram_sent',
      formattedMessage,
    });
  } catch {
    sendJson(res, 502, {
      ok: false,
      error: 'Could not reach Telegram Bot API',
    });
  }
}
