'use strict';

const fs = require('node:fs');

const records = JSON.parse(fs.readFileSync(0, 'utf8'));
const firstById = new Map();

for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

const result = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(result));
