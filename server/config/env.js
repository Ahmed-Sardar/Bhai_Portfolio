import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const parseOrigins = (value) =>
  String(value || 'http://127.0.0.1:5173,http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

const nodeEnv = process.env.NODE_ENV || 'development';

export const env = {
  nodeEnv,
  host: process.env.HOST || (nodeEnv === 'production' ? '0.0.0.0' : '127.0.0.1'),
  port: Number(process.env.PORT) || 5000,
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
  contactToEmail: 'saud.sardar20689@gmail.com',
  googleAppsScript: {
    url: (process.env.GOOGLE_APPS_SCRIPT_URL || '').trim(),
    sharedSecret: (process.env.APPS_SCRIPT_SHARED_SECRET || '').trim(),
  },
};

export const isGoogleAppsScriptConfigured = () =>
  Boolean(env.googleAppsScript.url && env.contactToEmail);
