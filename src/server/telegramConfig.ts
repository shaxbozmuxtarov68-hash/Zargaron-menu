/**
 * Zargaron Restaurant — Telegram Bot API Configuration
 *
 * Configure credentials securely via server environment variables (AI Studio Secrets or .env):
 *   TELEGRAM_BOT_TOKEN=123456:ABC-DEF...
 *   TELEGRAM_CHAT_ID=-1001234567890
 *
 * Never expose TELEGRAM_BOT_TOKEN in client-side code or VITE_* variables.
 */

export interface TelegramConfig {
  botToken: string;
  chatId: string;
  isConfigured: boolean;
}

export function getTelegramConfig(): TelegramConfig {
  const botToken = (process.env.TELEGRAM_BOT_TOKEN ?? '').trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID ?? '').trim();

  return {
    botToken,
    chatId,
    isConfigured: botToken.length > 0 && chatId.length > 0,
  };
}

export interface TelegramSendResult {
  delivered: boolean;
  mode: 'telegram_sent' | 'awaiting_bot_config';
  errorMessage?: string;
}

export async function sendTelegramMessage(htmlText: string): Promise<TelegramSendResult> {
  const config = getTelegramConfig();

  if (!config.isConfigured) {
    return {
      delivered: false,
      mode: 'awaiting_bot_config',
    };
  }

  const endpoint = `https://api.telegram.org/bot${encodeURIComponent(config.botToken)}/sendMessage`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: config.chatId,
      text: htmlText,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    // Do not include botToken in error messages
    return {
      delivered: false,
      mode: 'awaiting_bot_config',
      errorMessage: `Telegram API returned HTTP ${response.status}`,
    };
  }

  const data = (await response.json()) as { ok?: boolean; description?: string };
  if (!data.ok) {
    return {
      delivered: false,
      mode: 'awaiting_bot_config',
      errorMessage: data.description ?? 'Telegram API rejected message',
    };
  }

  return {
    delivered: true,
    mode: 'telegram_sent',
  };
}
