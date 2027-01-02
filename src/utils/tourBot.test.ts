import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  default as tourBotHandler,
  formatDaySchedule,
  getSamarkandDateIso,
  parseQuickBooking,
} from '../../api/tour-bot.js';
import {
  default as dailyReportHandler,
  formatDailyReport,
} from '../../api/daily-report.js';
import reservationsHandler from '../../api/reservations.js';

function createMockRes() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let jsonBody: unknown = null;
  const res = {
    setHeader(name: string, value: string) {
      headers[name] = value;
    },
    status(code: number) {
      statusCode = code;
      return res;
    },
    json(payload: unknown) {
      jsonBody = payload;
    },
    end() {},
    getResult() {
      return { statusCode, jsonBody, headers };
    },
  };
  return res;
}

test('getSamarkandDateIso calculates Asia/Tashkent (UTC+5) date across UTC midnight', () => {
  // 2027-01-05 20:30 UTC is 2027-01-06 01:30 in Samarkand (UTC+5)
  const utcLateNight = new Date('2027-01-05T20:30:00Z');
  assert.equal(getSamarkandDateIso(0, utcLateNight), '2027-01-06');
  assert.equal(getSamarkandDateIso(1, utcLateNight), '2027-01-07');

  // 2027-01-05 04:00 UTC is 2027-01-05 09:00 in Samarkand
  const cronMorning = new Date('2027-01-05T04:00:00Z');
  assert.equal(getSamarkandDateIso(0, cronMorning), '2027-01-05');
  assert.equal(getSamarkandDateIso(1, cronMorning), '2027-01-06');
});

test('parseQuickBooking parses all tour-agency and admin shorthand formats and ignores casual chat', () => {
  const refNow = new Date('2027-01-02T06:00:00Z'); // 2027-01-02 11:00 Samarkand

  const b1 = parseQuickBooking(
    'bugun, 13:00, 22 kishi, Yopiq terrasa, Silk Road Travel, +998901234567, Set-1',
    refNow,
  );
  assert.deepEqual(b1, {
    date: '2027-01-02',
    time: '13:00',
    guests: 22,
    zone: 'Yopiq terrasa',
    name: 'Silk Road Travel',
    phone: '+998901234567',
    notes: 'Set-1',
  });

  const b2 = parseQuickBooking(
    '2027-01-05, 19:00, 18, Pastki zal, Samarkand Tour, +998901234567, Mangal',
    refNow,
  );
  assert.deepEqual(b2, {
    date: '2027-01-05',
    time: '19:00',
    guests: 18,
    zone: 'Pastki zal',
    name: 'Samarkand Tour',
    phone: '+998901234567',
    notes: 'Mangal',
  });

  const b3 = parseQuickBooking(
    '/bron ertaga 14:30, 15 чел, terrasa, Orient Voyages, +998 90 555 44 33, Milliy set',
    refNow,
  );
  assert.deepEqual(b3, {
    date: '2027-01-03',
    time: '14:30',
    guests: 15,
    zone: 'Yopiq terrasa',
    name: 'Orient Voyages',
    phone: '+998 90 555 44 33',
    notes: 'Milliy set',
  });

  const b4 = parseQuickBooking('08.01, 20:00, 12 kishi, Pastki zal, Azizbek', refNow);
  assert.equal(b4?.date, '2027-01-08');
  assert.equal(b4?.time, '20:00');
  assert.equal(b4?.guests, 12);
  assert.equal(b4?.zone, 'Pastki zal');
  assert.equal(b4?.name, 'Azizbek');

  // Casual chatter in admin group must return null
  assert.equal(parseQuickBooking('Salom hammaga, bugun ishlar yaxshimi?', refNow), null);
  assert.equal(parseQuickBooking('Rahmat!', refNow), null);
});

test('formatDaySchedule and formatDailyReport sort by time, sum guests, exclude rejected, and escape HTML', () => {
  const rows = [
    {
      date: '2027-01-02',
      time: '19:30',
      guests: 18,
      zone: 'Pastki zal',
      name: 'Samarkand <Tour>',
      phone: '+998901112233',
      notes: 'Mangal & Choy',
      status: 'Tasdiqlangan',
      source: 'Admin guruh',
    },
    {
      date: '2027-01-02',
      time: '13:00',
      guests: 22,
      zone: 'Yopiq terrasa',
      name: 'Silk Road Travel',
      phone: '+998901234567',
      notes: 'Set-1',
      status: 'Kutilmoqda',
      source: 'Tur-firma bot',
    },
    {
      date: '2027-01-02',
      time: '15:00',
      guests: 30,
      zone: 'Yopiq terrasa',
      name: 'Cancelled Group',
      phone: '+998900000000',
      notes: '',
      status: 'Rad etildi',
    },
    {
      date: '2027-01-03',
      time: '12:30',
      guests: 14,
      zone: 'Yopiq terrasa',
      name: 'Bukhara Express',
      phone: '+998907778899',
      notes: 'Plov',
      status: 'Tasdiqlangan',
    },
  ];

  const dayText = formatDaySchedule('2027-01-02', '📅 BUGUN', rows);
  assert.ok(dayText.includes('2 ta bron'));
  assert.ok(dayText.includes('40 kishi'));
  assert.ok(dayText.indexOf('13:00') < dayText.indexOf('19:30'));
  assert.ok(dayText.includes('Samarkand &lt;Tour&gt;'));
  assert.ok(dayText.includes('Mangal &amp; Choy'));
  assert.equal(dayText.includes('Cancelled Group'), false);

  const report = formatDailyReport('2027-01-02', '2027-01-03', rows);
  assert.equal(report.todayCount, 2);
  assert.equal(report.todayGuests, 40);
  assert.equal(report.tomorrowCount, 1);
  assert.equal(report.tomorrowGuests, 14);
  assert.ok(report.message.includes('Xayrli tong! Zargaron Restaurant'));
  assert.ok(report.message.includes('BUGUN (2027-01-02)'));
  assert.ok(report.message.includes('ERTAGA (2027-01-03)'));
});

test('api/tour-bot.js handles /start, partner booking approval flow, admin booking, and callback authorization', async () => {
  const prevEnv = {
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    ADMIN_GROUP_ID: process.env.ADMIN_GROUP_ID,
    GOOGLE_SHEETS_WEBHOOK_URL: process.env.GOOGLE_SHEETS_WEBHOOK_URL,
    TELEGRAM_WEBHOOK_SECRET: process.env.TELEGRAM_WEBHOOK_SECRET,
  };
  const originalFetch = globalThis.fetch;
  const calls: { url: string; method: string; body: unknown }[] = [];

  globalThis.fetch = (async (input: string | URL, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method ?? 'GET';
    const body = typeof init?.body === 'string' ? JSON.parse(init.body) : null;
    calls.push({ url, method, body });
    return new Response(JSON.stringify({ ok: true, result: { message_id: 101 } }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  process.env.TELEGRAM_BOT_TOKEN = 'test-token';
  process.env.ADMIN_GROUP_ID = '-100999888';
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/test/exec';
  delete process.env.TELEGRAM_WEBHOOK_SECRET;

  try {
    // 1. /start sends inline keyboard
    const startRes = createMockRes();
    await tourBotHandler(
      {
        method: 'POST',
        body: {
          message: { chat: { id: 555001, type: 'private' }, text: '/start' },
        },
      },
      startRes,
    );
    assert.equal(startRes.getResult().statusCode, 200);
    const startCall = calls.find((c) => c.url.endsWith('/sendMessage'));
    assert.ok(startCall);
    assert.ok(JSON.stringify(startCall.body).includes('Yangi bron'));
    assert.ok(JSON.stringify(startCall.body).includes('Bugungi bronlar'));

    // 2. Partner private booking saves Kutilmoqda and sends confirm/reject buttons to ADMIN_GROUP_ID
    calls.length = 0;
    const partnerRes = createMockRes();
    await tourBotHandler(
      {
        method: 'POST',
        body: {
          message: {
            chat: { id: 555001, type: 'private' },
            from: { first_name: 'Sardor' },
            text: 'bugun, 13:00, 22 kishi, Yopiq terrasa, Silk Road Travel, +998901234567, Set-1',
          },
        },
      },
      partnerRes,
    );
    const partnerBody = partnerRes.getResult().jsonBody as {
      ok: boolean;
      bookingId: string;
      status: string;
    };
    assert.equal(partnerBody.status, 'Kutilmoqda');
    const sheetAdd = calls.find((c) => c.url.includes('script.google.com'));
    assert.equal((sheetAdd?.body as Record<string, unknown>)?.action, 'add');
    assert.equal((sheetAdd?.body as Record<string, unknown>)?.status, 'Kutilmoqda');
    const adminAlert = calls.find(
      (c) =>
        c.url.endsWith('/sendMessage') &&
        (c.body as Record<string, unknown>)?.chat_id === '-100999888',
    );
    assert.ok(adminAlert);
    assert.ok(
      JSON.stringify(adminAlert.body).includes(`confirm:${partnerBody.bookingId}:555001`),
    );

    // 3. Unauthorized private user attempting confirm callback is blocked
    calls.length = 0;
    const unauthCb = createMockRes();
    await tourBotHandler(
      {
        method: 'POST',
        body: {
          callback_query: {
            id: 'cb-bad',
            from: { first_name: 'Mallory' },
            message: { chat: { id: 555001 }, message_id: 42, text: 'Fake' },
            data: `confirm:${partnerBody.bookingId}:555001`,
          },
        },
      },
      unauthCb,
    );
    assert.equal(
      (unauthCb.getResult().jsonBody as Record<string, unknown>)?.handled,
      'unauthorized_callback',
    );
    assert.equal(
      calls.some((c) => c.url.includes('script.google.com')),
      false,
    );

    // 4. Authorized admin group confirm callback updates Google Sheets, edits message, and notifies partner
    calls.length = 0;
    const adminCb = createMockRes();
    await tourBotHandler(
      {
        method: 'POST',
        body: {
          callback_query: {
            id: 'cb-ok',
            from: { first_name: 'Admin' },
            message: { chat: { id: -100999888 }, message_id: 77, text: 'Yangi bron' },
            data: `confirm:${partnerBody.bookingId}:555001`,
          },
        },
      },
      adminCb,
    );
    assert.equal(
      (adminCb.getResult().jsonBody as Record<string, unknown>)?.status,
      'Tasdiqlangan',
    );
    const sheetUpdate = calls.find((c) => c.url.includes('script.google.com'));
    assert.equal((sheetUpdate?.body as Record<string, unknown>)?.action, 'updateStatus');
    assert.equal((sheetUpdate?.body as Record<string, unknown>)?.status, 'Tasdiqlangan');
    assert.ok(calls.some((c) => c.url.endsWith('/editMessageText')));
    assert.ok(
      calls.some(
        (c) =>
          c.url.endsWith('/sendMessage') &&
          (c.body as Record<string, unknown>)?.chat_id === '555001',
      ),
    );

    // 5. Admin group direct booking saves immediately as Tasdiqlangan
    calls.length = 0;
    const adminBookRes = createMockRes();
    await tourBotHandler(
      {
        method: 'POST',
        body: {
          message: {
            chat: { id: -100999888, type: 'supergroup' },
            from: { first_name: 'Manager' },
            text: '2027-01-05, 19:00, 18, Pastki zal, Samarkand Tour, +998901234567, Mangal',
          },
        },
      },
      adminBookRes,
    );
    assert.equal(
      (adminBookRes.getResult().jsonBody as Record<string, unknown>)?.status,
      'Tasdiqlangan',
    );
  } finally {
    globalThis.fetch = originalFetch;
    for (const [k, v] of Object.entries(prevEnv)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
});

test('api/daily-report.js sends morning briefing to ADMIN_GROUP_ID and checks CRON_SECRET', async () => {
  const prevEnv = {
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    ADMIN_GROUP_ID: process.env.ADMIN_GROUP_ID,
    GOOGLE_SHEETS_WEBHOOK_URL: process.env.GOOGLE_SHEETS_WEBHOOK_URL,
    CRON_SECRET: process.env.CRON_SECRET,
  };
  const originalFetch = globalThis.fetch;

  process.env.TELEGRAM_BOT_TOKEN = 'test-token';
  process.env.ADMIN_GROUP_ID = '-100999888';
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/test/exec';
  process.env.CRON_SECRET = 'super-cron-secret';

  const todayIso = getSamarkandDateIso(0);
  const tomorrowIso = getSamarkandDateIso(1);
  let sentTelegramText = '';

  globalThis.fetch = (async (input: string | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.includes('script.google.com')) {
      return new Response(
        JSON.stringify({
          bookings: [
            {
              date: todayIso,
              time: '13:00',
              guests: 20,
              zone: 'Yopiq terrasa',
              name: 'Silk Road Travel',
              status: 'Tasdiqlangan',
            },
            {
              date: tomorrowIso,
              time: '19:00',
              guests: 10,
              zone: 'Pastki zal',
              name: 'Family Dinner',
              status: 'Kutilmoqda',
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }
    const parsed = JSON.parse(String(init?.body ?? '{}')) as { text?: string };
    sentTelegramText = parsed.text ?? '';
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }) as typeof fetch;

  try {
    const unauthRes = createMockRes();
    await dailyReportHandler({ method: 'GET', headers: {} }, unauthRes);
    assert.equal(unauthRes.getResult().statusCode, 401);

    const okRes = createMockRes();
    await dailyReportHandler(
      { method: 'GET', headers: { authorization: 'Bearer super-cron-secret' } },
      okRes,
    );
    const result = okRes.getResult();
    assert.equal(result.statusCode, 200);
    const body = result.jsonBody as {
      ok: boolean;
      todayCount: number;
      tomorrowCount: number;
      telegramDelivered: boolean;
    };
    assert.equal(body.ok, true);
    assert.equal(body.todayCount, 1);
    assert.equal(body.tomorrowCount, 1);
    assert.equal(body.telegramDelivered, true);
    assert.ok(sentTelegramText.includes('Xayrli tong!'));
    assert.ok(sentTelegramText.includes('Silk Road Travel'));
    assert.ok(sentTelegramText.includes('Family Dinner'));
  } finally {
    globalThis.fetch = originalFetch;
    for (const [k, v] of Object.entries(prevEnv)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
});

test('api/reservations.js syncs website bookings to Google Sheets with source Sayt and status Kutilmoqda', async () => {
  const prevEnv = {
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID,
    GOOGLE_SHEETS_WEBHOOK_URL: process.env.GOOGLE_SHEETS_WEBHOOK_URL,
  };
  const originalFetch = globalThis.fetch;
  const captured: { body: Record<string, unknown> | null } = { body: null };

  delete process.env.TELEGRAM_BOT_TOKEN;
  delete process.env.TELEGRAM_CHAT_ID;
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/test/exec';

  globalThis.fetch = (async (_input: string | URL, init?: RequestInit) => {
    captured.body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }) as typeof fetch;

  try {
    const futureDate = new Date(Date.now() + 2 * 86400_000).toISOString().slice(0, 10);
    const res = createMockRes();
    await reservationsHandler(
      {
        method: 'POST',
        body: {
          name: 'Azizbek',
          phone: '+998 90 199 99 88',
          date: futureDate,
          time: '19:00',
          guests: 4,
          notes: '[Yopiq terrasa] Oilaviy kechki ovqat',
          lang: 'uz',
        },
      },
      res,
    );
    assert.equal(res.getResult().statusCode, 200);
    assert.ok(captured.body);
    assert.equal(captured.body.action, 'add');
    assert.equal(captured.body.source, 'Sayt');
    assert.equal(captured.body.status, 'Kutilmoqda');
    assert.equal(captured.body.zone, 'Yopiq terrasa');
    assert.equal(captured.body.notes, 'Oilaviy kechki ovqat');
  } finally {
    globalThis.fetch = originalFetch;
    for (const [k, v] of Object.entries(prevEnv)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
});

test('vercel.json includes daily-report cron at 04:00 UTC alongside existing rewrites', () => {
  const cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8')) as {
    buildCommand: string;
    outputDirectory: string;
    rewrites: unknown[];
    crons: { path: string; schedule: string }[];
  };
  assert.equal(cfg.buildCommand, 'npm run build');
  assert.equal(cfg.outputDirectory, 'dist');
  assert.ok(Array.isArray(cfg.rewrites) && cfg.rewrites.length >= 1);
  assert.deepEqual(cfg.crons, [{ path: '/api/daily-report', schedule: '0 4 * * *' }]);
});
