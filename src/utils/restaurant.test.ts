import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/menuItems';
import {
  buildSelectionNoteSummary,
  calculateSelectionTotals,
  filterMenuItems,
  formatPriceUzs,
  updateSelectionQuantity,
} from './menuLogic';
import {
  escapeTelegramHtml,
  formatTelegramReservationMessage,
  isTimeWithinOpeningHours,
  validateReservation,
} from './reservationLogic';

test('formatPriceUzs formats Som amounts with space grouping', () => {
  assert.equal(formatPriceUzs(85000), '85 000');
  assert.equal(formatPriceUzs(245000), '245 000');
  assert.equal(formatPriceUzs(1200000), '1 200 000');
  assert.equal(formatPriceUzs(-50), '0');
});

test('filterMenuItems filters by category and multilingual search query', () => {
  const shashliks = filterMenuItems(MENU_ITEMS, 'shashlik', '');
  assert.equal(shashliks.length, 3);
  assert.ok(shashliks.every((d) => d.category === 'shashlik'));

  const plovMatches = filterMenuItems(MENU_ITEMS, 'all', 'zig‘ir');
  assert.equal(plovMatches.length, 1);
  assert.equal(plovMatches[0].id, 'samarqand-oshi');

  const ruMatches = filterMenuItems(MENU_ITEMS, 'all', 'рибай');
  assert.equal(ruMatches.length, 1);
  assert.equal(ruMatches[0].id, 'ribeye-steak');

  const emptyMatches = filterMenuItems(MENU_ITEMS, 'desserts', 'steak');
  assert.equal(emptyMatches.length, 0);
});

test('table selection updates quantities and calculates accurate UZS totals', () => {
  let sel = updateSelectionQuantity([], 'samarqand-oshi', 2);
  sel = updateSelectionQuantity(sel, 'kok-choy-zargaron', 1);
  const totals = calculateSelectionTotals(sel, MENU_ITEMS);
  assert.equal(totals.totalItems, 3);
  assert.equal(totals.totalUzs, 85000 * 2 + 24000);

  const note = buildSelectionNoteSummary(sel, MENU_ITEMS, 'uz');
  assert.ok(note.includes('Samarqand zig‘ir oshi ×2'));
  assert.ok(note.includes('Samarqand ko‘k choyi (choynak) ×1'));

  sel = updateSelectionQuantity(sel, 'kok-choy-zargaron', -1);
  assert.equal(sel.length, 1);
});

test('isTimeWithinOpeningHours enforces Mon-Sat 11:00-23:00 and Sunday 11:00-22:00', () => {
  // 2026-12-30 is Wednesday
  assert.equal(isTimeWithinOpeningHours('2026-12-30', '11:00'), true);
  assert.equal(isTimeWithinOpeningHours('2026-12-30', '22:45'), true);
  assert.equal(isTimeWithinOpeningHours('2026-12-30', '10:30'), false);

  // 2027-01-03 is Sunday
  assert.equal(isTimeWithinOpeningHours('2027-01-03', '22:00'), true);
  assert.equal(isTimeWithinOpeningHours('2027-01-03', '22:30'), false);
});

test('validateReservation rejects invalid fields and accepts valid reservations', () => {
  const emptyErrors = validateReservation(
    { name: '', phone: '', date: '', time: '', guests: 0, notes: '' },
    '2026-12-30',
  );
  assert.equal(emptyErrors.name, 'required');
  assert.equal(emptyErrors.phone, 'required');
  assert.equal(emptyErrors.date, 'required');
  assert.equal(emptyErrors.time, 'required');
  assert.equal(emptyErrors.guests, 'invalid_range');

  const validErrors = validateReservation(
    {
      name: 'Azizbek Rahimov',
      phone: '+998 90 199 99 88',
      date: '2026-12-31',
      time: '19:30',
      guests: 4,
      notes: 'Terasa stoli',
    },
    '2026-12-30',
  );
  assert.deepEqual(validErrors, {});
});

test('escapeTelegramHtml and formatTelegramReservationMessage neutralize HTML tags', () => {
  assert.equal(escapeTelegramHtml('<script>a & b</script>'), '&lt;script&gt;a &amp; b&lt;/script&gt;');
  const msg = formatTelegramReservationMessage(
    {
      name: 'Alisher <Admin>',
      phone: '+998 90 123 45 67',
      date: '2026-12-31',
      time: '20:00',
      guests: 3,
      notes: 'Bibi Xonim view & tea',
    },
    'ZRG-12345',
    'uz',
  );
  assert.ok(msg.includes('Alisher &lt;Admin&gt;'));
  assert.ok(msg.includes('Bibi Xonim view &amp; tea'));
  assert.ok(msg.includes('ZRG-12345'));
});

test('Vercel serverless /api/reservations.js handler validates methods, payloads, and returns confirmation', async () => {
  const { default: reservationsHandler } = await import('../../api/reservations.js');

  const createMockRes = () => {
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
  };

  // 1. Rejects non-POST methods with 405
  const getRes = createMockRes();
  await reservationsHandler({ method: 'GET' }, getRes);
  assert.equal(getRes.getResult().statusCode, 405);

  // 2. Rejects invalid payload with 400
  const badRes = createMockRes();
  await reservationsHandler({ method: 'POST', body: { name: '', phone: '' } }, badRes);
  assert.equal(badRes.getResult().statusCode, 400);

  // 3. Accepts valid POST payload (and stringified JSON body)
  const prevToken = process.env.TELEGRAM_BOT_TOKEN;
  const prevChat = process.env.TELEGRAM_CHAT_ID;
  delete process.env.TELEGRAM_BOT_TOKEN;
  delete process.env.TELEGRAM_CHAT_ID;

  try {
    const okRes = createMockRes();
    await reservationsHandler(
      {
        method: 'POST',
        body: JSON.stringify({
          name: 'Dilshod <VIP>',
          phone: '+998 90 199 99 88',
          date: '2026-12-31',
          time: '19:30',
          guests: 4,
          notes: 'Terasa & choy',
          lang: 'uz',
        }),
      },
      okRes,
    );

    const result = okRes.getResult();
    assert.equal(result.statusCode, 200);
    const body = result.jsonBody as {
      ok: boolean;
      referenceCode: string;
      mode: string;
      formattedMessage: string;
    };
    assert.equal(body.ok, true);
    assert.ok(body.referenceCode.startsWith('ZRG-'));
    assert.equal(body.mode, 'awaiting_bot_config');
    assert.ok(body.formattedMessage.includes('Dilshod &lt;VIP&gt;'));
  } finally {
    if (prevToken !== undefined) process.env.TELEGRAM_BOT_TOKEN = prevToken;
    if (prevChat !== undefined) process.env.TELEGRAM_CHAT_ID = prevChat;
  }
});
