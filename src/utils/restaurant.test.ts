import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { MENU_ITEMS } from '../data/menuItems';
import {
  FAN_GALLERY_CARDS,
  GALLERY_PHOTOS,
  HERO_SLIDES,
  INITIAL_GUEST_REVIEWS,
  PAGE_BANNER_SLIDES,
  RESTAURANT_INFO,
  SECTION_BG_SLIDES,
} from '../data/restaurantInfo';
import { TRANSLATIONS } from '../data/translations';
import {
  buildFavoritesNoteSummary,
  calculateFavoritesBreakdown,
  filterMenuBySectionGroup,
  filterMenuItems,
  formatPriceUzs,
  MENU_DROPDOWN_ORDER,
  toggleFavoriteId,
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
import { buildHashRoute, parseHashRoute } from './routerLogic';

test('formatPriceUzs formats Som amounts with space grouping', () => {
  assert.equal(formatPriceUzs(45000), '45 000');
  assert.equal(formatPriceUzs(678000), '678 000');
  assert.equal(formatPriceUzs(1200000), '1 200 000');
  assert.equal(formatPriceUzs(-50), '0');
});

test('official Zargaron menu contains 85 dishes (80 core + 5 breakfast), 22 gallery photos, zero Yulduz/VIP/kabinka mentions, and all image assets exist on disk', () => {
  assert.equal(MENU_ITEMS.length, 85);
  assert.equal(HERO_SLIDES.length, 4);
  assert.equal(GALLERY_PHOTOS.length, 22);
  assert.ok(FAN_GALLERY_CARDS.length >= 4);

  const byId = new Map(MENU_ITEMS.map((item) => [item.id, item]));
  assert.equal(byId.get('samarkand-pilaf')?.priceUzs, 45000);
  assert.equal(byId.get('kazan-kebab-lamb')?.priceUzs, 75000);
  assert.equal(byId.get('banquet-asado-ribs')?.priceUzs, 678000);
  assert.equal(byId.get('cheesecake-san-sebastian')?.priceUzs, 60000);
  assert.equal(byId.get('shashlik-lyulya-beef')?.priceUzs, 30000);
  assert.equal(byId.get('chocolate-fondant')?.priceUzs, 35000);
  assert.equal(byId.get('samarkand-royal-breakfast')?.category, 'breakfast');

  const serialized = JSON.stringify({
    MENU_ITEMS,
    RESTAURANT_INFO,
    HERO_SLIDES,
    GALLERY_PHOTOS,
    FAN_GALLERY_CARDS,
    TRANSLATIONS,
  }).toLowerCase();
  assert.equal(serialized.includes('yulduz'), false);
  assert.equal(serialized.includes('bitch'), false);
  assert.equal(/\bvip\b/i.test(serialized), false, 'Must not contain VIP anywhere');
  assert.equal(serialized.includes('kabin'), false, 'Must not contain kabinka anywhere');
  assert.equal(serialized.includes('кабин'), false, 'Must not contain кабинка anywhere');
  assert.equal(serialized.includes('包间'), false, 'Must not contain 包间 anywhere');
  assert.equal(
    MENU_ITEMS.some((item) => item.image?.startsWith('/src/assets/images/')),
    false,
  );

  // Verify every referenced local asset exists on disk under public/
  const allAssetPaths = new Set<string>([
    ...Object.values(RESTAURANT_INFO.logos),
    ...HERO_SLIDES.map((s) => s.src),
    ...GALLERY_PHOTOS.map((g) => g.src),
    ...FAN_GALLERY_CARDS.map((c) => c.src),
    ...Object.values(PAGE_BANNER_SLIDES).flatMap((list) => list.map((s) => s.src)),
    ...Object.values(SECTION_BG_SLIDES).flatMap((list) => list.map((s) => s.src)),
    ...Object.values(TRANSLATIONS).flatMap((t) =>
      t.aboutPage.halls.map((h) => h.image),
    ),
  ]);

  for (const assetUrl of allAssetPaths) {
    assert.ok(
      assetUrl.startsWith('/assets/'),
      `Asset URL must be local under /assets/: ${assetUrl}`,
    );
    const diskPath = path.join(process.cwd(), 'public', assetUrl.replace(/^\//, ''));
    assert.equal(
      fs.existsSync(diskPath),
      true,
      `Referenced image asset missing on disk: ${diskPath}`,
    );
  }

  // Verify all 5 languages have 4 real zones, animatedHero titles, and complete scheduler translations
  for (const lang of ['uz', 'ru', 'en', 'es', 'zh'] as const) {
    const t = TRANSLATIONS[lang];
    assert.equal(t.aboutPage.halls.length, 4, `${lang} must have 4 real Zargaron zones`);
    assert.equal(t.home.animatedHero.rotatingTitles.length, 4, `${lang} animatedHero must have 4 rotating titles`);
    assert.ok(t.home.animatedHero.badgeText.length > 0, `${lang} animatedHero badgeText missing`);
    assert.ok(t.contactsPage.scheduler.titleLabel.length > 0, `${lang} scheduler title missing`);
    assert.ok(t.contactsPage.scheduler.timeZoneLabel.includes('+5'), `${lang} timezone missing`);
    assert.ok(t.contactsPage.scheduler.zones.enclosedTerrace.length > 0);
  }
});

test('routerLogic parses and builds hash routes for all 6 pages and Menu category deep links', () => {
  assert.deepEqual(parseHashRoute(''), { page: 'home', menuGroup: 'all' });
  assert.deepEqual(parseHashRoute('#home'), { page: 'home', menuGroup: 'all' });
  assert.deepEqual(parseHashRoute('#about'), { page: 'about', menuGroup: 'all' });
  assert.deepEqual(parseHashRoute('#banquets'), { page: 'banquets', menuGroup: 'all' });
  assert.deepEqual(parseHashRoute('#gallery'), { page: 'gallery', menuGroup: 'all' });
  assert.deepEqual(parseHashRoute('#contacts'), { page: 'contacts', menuGroup: 'all' });
  assert.deepEqual(parseHashRoute('#menu?cat=mangal'), {
    page: 'menu',
    menuGroup: 'mangal',
  });
  assert.deepEqual(parseHashRoute('#menu?cat=breakfast'), {
    page: 'menu',
    menuGroup: 'breakfast',
  });
  assert.deepEqual(parseHashRoute('#menu?cat=unknown'), {
    page: 'menu',
    menuGroup: 'all',
  });
  assert.deepEqual(parseHashRoute('#nonexistent'), {
    page: 'home',
    menuGroup: 'all',
  });

  assert.equal(buildHashRoute('home'), '#home');
  assert.equal(buildHashRoute('menu', 'all'), '#menu');
  assert.equal(buildHashRoute('menu', 'desserts'), '#menu?cat=desserts');
  assert.equal(buildHashRoute('contacts'), '#contacts');
});

test('Novikov 7-section menu groups filter all 85 dishes with zero uncovered categories', () => {
  assert.equal(MENU_DROPDOWN_ORDER.length, 7);

  let coveredTotal = 0;
  for (const group of MENU_DROPDOWN_ORDER) {
    const groupDishes = filterMenuBySectionGroup(MENU_ITEMS, group, '');
    assert.ok(groupDishes.length > 0, `Group ${group} must not be empty`);
    coveredTotal += groupDishes.length;
  }
  assert.equal(coveredTotal, MENU_ITEMS.length);

  const mangal = filterMenuBySectionGroup(MENU_ITEMS, 'mangal', '');
  assert.equal(mangal.length, 17);
  assert.ok(mangal.every((item) => item.category === 'shashlik'));

  const breakfasts = filterMenuBySectionGroup(MENU_ITEMS, 'breakfast', '');
  assert.equal(breakfasts.length, 5);

  const zhMatches = filterMenuBySectionGroup(MENU_ITEMS, 'all', '手抓饭');
  assert.equal(zhMatches.length, 1);
  assert.equal(zhMatches[0].id, 'samarkand-pilaf');

  const esMatches = filterMenuItems(MENU_ITEMS, 'all', 'San Sebastián');
  assert.equal(esMatches.length, 1);
  assert.equal(esMatches[0].id, 'cheesecake-san-sebastian');
});

test('Favorites (Sevimlilar) toggles dish IDs, computes 15% informational total, and builds reservation notes', () => {
  let favs = toggleFavoriteId([], 'samarkand-pilaf');
  favs = toggleFavoriteId(favs, 'cheesecake-san-sebastian');
  assert.deepEqual(favs, ['samarkand-pilaf', 'cheesecake-san-sebastian']);

  const breakdown = calculateFavoritesBreakdown(favs, MENU_ITEMS, 15);
  assert.equal(breakdown.count, 2);
  assert.equal(breakdown.subtotalUzs, 45000 + 60000);
  assert.equal(breakdown.serviceChargeUzs, 15750);
  assert.equal(breakdown.grandTotalUzs, 120750);

  const summaryUz = buildFavoritesNoteSummary(favs, MENU_ITEMS, 'uz');
  assert.ok(summaryUz.includes('Samarqandcha'));
  assert.ok(summaryUz.includes('San-Sebastyan'));

  const summaryRu = buildFavoritesNoteSummary(favs, MENU_ITEMS, 'ru');
  assert.ok(summaryRu.toLowerCase().includes('плов'));

  favs = toggleFavoriteId(favs, 'samarkand-pilaf');
  assert.deepEqual(favs, ['cheesecake-san-sebastian']);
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
  assert.equal(
    escapeTelegramHtml('<script>a & b</script>'),
    '&lt;script&gt;a &amp; b&lt;/script&gt;',
  );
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
    const futureDate = new Date(Date.now() + 2 * 86400_000)
      .toISOString()
      .slice(0, 10);
    const okRes = createMockRes();
    await reservationsHandler(
      {
        method: 'POST',
        body: JSON.stringify({
          name: 'Lin Wei <Guest>',
          phone: '+998 90 199 99 88',
          date: futureDate,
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
    assert.ok(body.formattedMessage.includes('Lin Wei &lt;Guest&gt;'));
    assert.ok(body.formattedMessage.includes('Til: ZH'));
  } finally {
    if (prevToken !== undefined) process.env.TELEGRAM_BOT_TOKEN = prevToken;
    if (prevChat !== undefined) process.env.TELEGRAM_CHAT_ID = prevChat;
  }
});
