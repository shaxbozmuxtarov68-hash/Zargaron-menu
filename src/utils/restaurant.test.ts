import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/menuItems';
import { GALLERY_PHOTOS, INITIAL_GUEST_REVIEWS, RESTAURANT_INFO } from '../data/restaurantInfo';
import { TRANSLATIONS } from '../data/translations';
import {
  buildSelectionNoteSummary,
  calculateReceiptBreakdown,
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
import {
  calculateAverageRating,
  createGuestReviewEntry,
  validateGuestReview,
} from './reviewsLogic';

test('formatPriceUzs formats Som amounts with space grouping', () => {
  assert.equal(formatPriceUzs(45000), '45 000');
  assert.equal(formatPriceUzs(678000), '678 000');
  assert.equal(formatPriceUzs(1200000), '1 200 000');
  assert.equal(formatPriceUzs(-50), '0');
});

test('official Zargaron menu contains all 80 dishes, exact UZS prices, and zero Yulduz mentions', () => {
  assert.equal(MENU_ITEMS.length, 80);

  const byId = new Map(MENU_ITEMS.map((item) => [item.id, item]));
  assert.equal(byId.get('samarkand-pilaf')?.priceUzs, 45000);
  assert.equal(byId.get('kazan-kebab-lamb')?.priceUzs, 75000);
  assert.equal(byId.get('banquet-asado-ribs')?.priceUzs, 678000);
  assert.equal(byId.get('cheesecake-san-sebastian')?.priceUzs, 60000);
  assert.equal(byId.get('shashlik-lyulya-beef')?.priceUzs, 30000);
  assert.equal(byId.get('chocolate-fondant')?.priceUzs, 35000);

  // Verify fixed typo in Chocolate Fondant, zero "Yulduz" strings, and zero fake generated image paths
  const serialized = JSON.stringify({ MENU_ITEMS, RESTAURANT_INFO, GALLERY_PHOTOS, TRANSLATIONS }).toLowerCase();
  assert.equal(serialized.includes('yulduz'), false);
  assert.equal(serialized.includes('bitch'), false);
  assert.equal(MENU_ITEMS.some((item) => item.image?.startsWith('/src/assets/images/')), false);
});

test('filterMenuItems filters by category and 5-language search queries (UZ/RU/EN/ES/ZH)', () => {
  const shashliks = filterMenuItems(MENU_ITEMS, 'shashlik', '');
  assert.equal(shashliks.length, 17);
  assert.ok(shashliks.every((d) => d.category === 'shashlik'));

  const uzMatches = filterMenuItems(MENU_ITEMS, 'all', 'qozon kabob');
  assert.equal(uzMatches.length, 2);

  const ruMatches = filterMenuItems(MENU_ITEMS, 'all', 'рибай');
  assert.equal(ruMatches.length, 1);
  assert.equal(ruMatches[0].id, 'ribeye-steak-corn');

  const esMatches = filterMenuItems(MENU_ITEMS, 'all', 'San Sebastián');
  assert.equal(esMatches.length, 1);
  assert.equal(esMatches[0].id, 'cheesecake-san-sebastian');

  const zhMatches = filterMenuItems(MENU_ITEMS, 'all', '手抓饭');
  assert.equal(zhMatches.length, 1);
  assert.equal(zhMatches[0].id, 'samarkand-pilaf');

  const emptyMatches = filterMenuItems(MENU_ITEMS, 'desserts', 'steak');
  assert.equal(emptyMatches.length, 0);
});

test('table selection updates quantities and calculates accurate UZS totals', () => {
  let sel = updateSelectionQuantity([], 'samarkand-pilaf', 2);
  sel = updateSelectionQuantity(sel, 'samarkand-green-tea', 1);
  const totals = calculateSelectionTotals(sel, MENU_ITEMS);
  assert.equal(totals.totalItems, 3);
  assert.equal(totals.totalUzs, 45000 * 2 + 24000);

  const noteEs = buildSelectionNoteSummary(sel, MENU_ITEMS, 'es');
  assert.ok(noteEs.includes('Plov tradicional de Samarcanda ×2'));

  const noteZh = buildSelectionNoteSummary(sel, MENU_ITEMS, 'zh');
  assert.ok(noteZh.includes('撒马尔罕传统手抓饭 ×2'));

  const receipt = calculateReceiptBreakdown(sel, MENU_ITEMS, 15);
  assert.equal(receipt.subtotalUzs, 114000);
  assert.equal(receipt.serviceChargeUzs, 17100);
  assert.equal(receipt.grandTotalUzs, 131100);

  sel = updateSelectionQuantity(sel, 'samarkand-green-tea', -1);
  assert.equal(sel.length, 1);
});

test('reviewsLogic validates form inputs, calculates average rating, and builds review entries', () => {
  const emptyErrors = validateGuestReview({
    author: '',
    origin: '',
    rating: 0,
    comment: 'short',
  });
  assert.equal(emptyErrors.author, 'required');
  assert.equal(emptyErrors.rating, 'invalid_range');
  assert.equal(emptyErrors.comment, 'too_short');

  const validErrors = validateGuestReview({
    author: 'Madina',
    origin: 'Samarqand',
    rating: 5,
    comment: 'Taomlar va muhit juda yoqdi, tavsiya qilaman!',
  });
  assert.deepEqual(validErrors, {});

  assert.equal(calculateAverageRating(INITIAL_GUEST_REVIEWS), 5);
  const created = createGuestReviewEntry(
    {
      author: '  Elena  ',
      origin: '',
      rating: 4,
      comment: 'Wonderful evening dinner overlooking Bibi-Khanym!',
    },
    'en',
    new Date('2026-12-30T12:00:00Z'),
  );
  assert.equal(created.author, 'Elena');
  assert.equal(created.origin, 'Samarkand');
  assert.equal(created.rating, 4);
  assert.equal(calculateAverageRating([...INITIAL_GUEST_REVIEWS, created]), 4.8);
});

test('isTimeWithinOpeningHours enforces Mon-Sat 11:00-23:00 and Sunday 11:00-22:00', () => {
  assert.equal(isTimeWithinOpeningHours('2026-12-30', '11:00'), true);
  assert.equal(isTimeWithinOpeningHours('2026-12-30', '22:45'), true);
  assert.equal(isTimeWithinOpeningHours('2026-12-30', '10:30'), false);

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
    'es',
  );
  assert.ok(msg.includes('Alisher &lt;Admin&gt;'));
  assert.ok(msg.includes('Bibi Xonim view &amp; tea'));
  assert.ok(msg.includes('Til: ES'));
});

test('Vercel serverless /api/reservations.js handler supports es/zh languages and validates methods', async () => {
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

  const getRes = createMockRes();
  await reservationsHandler({ method: 'GET' }, getRes);
  assert.equal(getRes.getResult().statusCode, 405);

  const badRes = createMockRes();
  await reservationsHandler({ method: 'POST', body: { name: '', phone: '' } }, badRes);
  assert.equal(badRes.getResult().statusCode, 400);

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
          name: 'Lin Wei <VIP>',
          phone: '+998 90 199 99 88',
          date: '2026-12-31',
          time: '19:30',
          guests: 4,
          notes: '2nd floor panoramic hall',
          lang: 'zh',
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
    assert.ok(body.formattedMessage.includes('Lin Wei &lt;VIP&gt;'));
    assert.ok(body.formattedMessage.includes('Til: ZH'));
  } finally {
    if (prevToken !== undefined) process.env.TELEGRAM_BOT_TOKEN = prevToken;
    if (prevChat !== undefined) process.env.TELEGRAM_CHAT_ID = prevChat;
  }
});
