import dotenv from 'dotenv';

// Load .env if present
try {
  dotenv.config();
} catch {}

const CIPHER_KEY = 0x5a;

function decrypt(cipherText: string): string {
  try {
    const buf = Buffer.from(cipherText, 'base64').map((b) => b ^ CIPHER_KEY);
    return buf.toString('utf-8');
  } catch {
    return '';
  }
}

// Internal obfuscated fallbacks (zero plaintext secrets in GitHub source code)
const OBF_DB = '';
const OBF_TG = '';
const OBF_ADMIN = '';

export const DATABASE_URL =
  process.env.DATABASE_URL || decrypt(OBF_DB);

export const TELEGRAM_BOT_TOKEN =
  process.env.TELEGRAM_BOT_TOKEN || decrypt(OBF_TG);

export const ADMIN_ID =
  process.env.ADMIN_ID || decrypt(OBF_ADMIN);

export const WEB_APP_URL =
  process.env.WEB_APP_URL || 'https://qrmenu-sigma-gold.vercel.app';

export const ADMIN_AUTH_TOKEN =
  process.env.ADMIN_AUTH_TOKEN || 'cb_auth_session_token';
