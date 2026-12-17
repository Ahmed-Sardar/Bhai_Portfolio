import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../data');
const messagesFile = path.join(dataDir, 'messages.jsonl');

export async function saveMessage(record) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.appendFile(messagesFile, `${JSON.stringify(record)}\n`, 'utf8');
}
