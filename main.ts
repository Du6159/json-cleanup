import { readFileSync } from 'node:fs';

type JsonRecord = { id: number; [key: string]: unknown };

const records = JSON.parse(readFileSync(0, 'utf8')) as JsonRecord[];
const firstById = new Map<number, JsonRecord>();

for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

const result = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(result));
