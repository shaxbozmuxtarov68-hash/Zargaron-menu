import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Language, ReservationFormValues } from './src/types/restaurant.ts';
import {
  formatTelegramReservationMessage,
  generateReservationRef,
  validateReservation,
} from './src/utils/reservationLogic.ts';
import { sendTelegramMessage } from './src/server/telegramConfig.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'zargaron-restaurant' });
  });

  app.post('/api/reservations', async (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload' });
      return;
    }

    const rawLang = typeof body.lang === 'string' ? body.lang : 'uz';
    const lang: Language =
      rawLang === 'ru' || rawLang === 'en' || rawLang === 'uz' ? rawLang : 'uz';

    const payload: ReservationFormValues = {
      name: typeof body.name === 'string' ? body.name.slice(0, 120) : '',
      phone: typeof body.phone === 'string' ? body.phone.slice(0, 40) : '',
      date: typeof body.date === 'string' ? body.date.slice(0, 20) : '',
      time: typeof body.time === 'string' ? body.time.slice(0, 10) : '',
      guests: typeof body.guests === 'number' ? body.guests : Number(body.guests),
      notes: typeof body.notes === 'string' ? body.notes.slice(0, 600) : '',
    };

    const validationErrors = validateReservation(payload);
    if (Object.keys(validationErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Validation failed',
        validationErrors,
      });
      return;
    }

    const referenceCode = generateReservationRef();
    const formattedMessage = formatTelegramReservationMessage(payload, referenceCode, lang);

    try {
      const telegramResult = await sendTelegramMessage(formattedMessage);

      res.json({
        ok: true,
        referenceCode,
        telegramDelivered: telegramResult.delivered,
        mode: telegramResult.mode,
        formattedMessage,
        ...(telegramResult.errorMessage ? { warning: telegramResult.errorMessage } : {}),
      });
    } catch {
      res.json({
        ok: true,
        referenceCode,
        telegramDelivered: false,
        mode: 'awaiting_bot_config',
        formattedMessage,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Zargaron Restaurant server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
