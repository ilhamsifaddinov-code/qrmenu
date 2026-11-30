import dotenv from 'dotenv';

// Load local environment variables from .env if present
try {
  dotenv.config();
} catch {}

export const DATABASE_URL = process.env.DATABASE_URL || '';
export const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
export const ADMIN_ID = process.env.ADMIN_ID || '';
export const WEB_APP_URL =
  process.env.WEB_APP_URL || 'https://qrmenu-sigma-gold.vercel.app';
export const ADMIN_AUTH_TOKEN =
  process.env.ADMIN_AUTH_TOKEN || 'cb_auth_session_token';
