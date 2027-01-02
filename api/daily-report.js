/**
 * Vercel Serverless Function (Cron): GET /api/daily-report
 *
 * Scheduled at 04:00 UTC (09:00 Asia/Tashkent / Samarkand) via vercel.json.
 * Fetches today's and tomorrow's reservations from GOOGLE_SHEETS_WEBHOOK_URL
 * and posts a formatted morning briefing to ADMIN_GROUP_ID.
 */

import crypto from 'node:crypto';
import {
  callTelegramApi,
  fetchSheetBookings,
  formatDaySchedule,
  getSamarkandDateIso,
  isRejectedStatus,
  normalizeBookingRow,
} from './tour-bot.js';

function timingSafeEquals(a, b) {
  const bufA = Buffer.from(String(a ?? ''), 'utf8');
  const bufB = Buffer.from(String(b ?? ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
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

export function formatDailyReport(todayIso, tomorrowIso, rawRows) {
  const normalized = (Array.isArray(rawRows) ? rawRows : [])
    .map(normalizeBookingRow)
    .filter((r) => r && !isRejectedStatus(r.status));

  const todayRows = normalized.filter((r) => r.date === todayIso);
  const tomorrowRows = normalized.filter((r) => r.date === tomorrowIso);

  const todayBlock = formatDaySchedule(todayIso, '📅 BUGUN', todayRows);
  const tomorrowBlock = formatDaySchedule(tomorrowIso, '📆 ERTAGA', tomorrowRows);

  return {
    todayCount: todayRows.length,
    todayGuests: todayRows.reduce((sum, r) => sum + r.guests, 0),
    tomorrowCount: tomorrowRows.length,
    tomorrowGuests: tomorrowRows.reduce((sum, r) => sum + r.guests, 0),
    message: [
      '☀️ <b>Xayrli tong! Zargaron Restaurant — Kunlik jadval</b>',
      '',
      todayBlock,
      '',
      '━━━━━━━━━━━━━━',
      '',
      tomorrowBlock,
    ].join('\n'),
  };
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
    return;
  }

  // Optional Vercel Cron secret verification when CRON_SECRET is configured
  const cronSecret = (process.env.CRON_SECRET ?? '').trim();
  if (cronSecret) {
    const authHeader = String(req.headers?.authorization ?? '');
    if (!timingSafeEquals(authHeader, `Bearer ${cronSecret}`)) {
      sendJson(res, 401, { ok: false, error: 'Unauthorized cron request' });
      return;
    }
  }

  const botToken = (process.env.TELEGRAM_BOT_TOKEN ?? '').trim();
  const adminGroupId = (process.env.ADMIN_GROUP_ID ?? '').trim();
  const sheetsUrl = (process.env.GOOGLE_SHEETS_WEBHOOK_URL ?? '').trim();

  const todayIso = getSamarkandDateIso(0);
  const tomorrowIso = getSamarkandDateIso(1);

  if (!botToken || !adminGroupId) {
    sendJson(res, 200, {
      ok: true,
      todayIso,
      tomorrowIso,
      telegramDelivered: false,
      mode: 'awaiting_bot_config',
    });
    return;
  }

  try {
    const sheetResult = await fetchSheetBookings(sheetsUrl, [todayIso, tomorrowIso]);
    const report = formatDailyReport(
      todayIso,
      tomorrowIso,
      sheetResult.ok ? sheetResult.rows : [],
    );

    const tgResult = await callTelegramApi(botToken, 'sendMessage', {
      chat_id: adminGroupId,
      text: report.message,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    });

    if (!tgResult.ok) {
      sendJson(res, 502, {
        ok: false,
        error: tgResult.data?.description
          ? `Telegram API error: ${tgResult.data.description}`
          : `Telegram API returned HTTP ${tgResult.status}`,
      });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      todayIso,
      tomorrowIso,
      todayCount: report.todayCount,
      todayGuests: report.todayGuests,
      tomorrowCount: report.tomorrowCount,
      tomorrowGuests: report.tomorrowGuests,
      sheetsSynced: sheetResult.ok,
      telegramDelivered: true,
    });
  } catch {
    sendJson(res, 502, {
      ok: false,
      error: 'Could not deliver daily report to Telegram',
    });
  }
}
