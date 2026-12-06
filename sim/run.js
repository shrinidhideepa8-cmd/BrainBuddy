// node sim/run.js  → writes web/src/data/evidence.json
import { writeFileSync, mkdirSync } from 'node:fs';
import * as difficulty from './difficulty.js';
import * as memory from './memory.js';
import * as trend from './trend.js';

const t0 = Date.now();
const evidence = { generated: new Date().toISOString().slice(0, 10) };
evidence.difficulty = difficulty.run(); console.log('difficulty', evidence.difficulty);
evidence.memory = memory.run(); console.log('memory', evidence.memory);
evidence.trend = trend.run(); console.log('trend', JSON.stringify(evidence.trend));
evidence.seconds = Math.round((Date.now() - t0) / 1000);
mkdirSync(new URL('../web/src/data/', import.meta.url), { recursive: true });
writeFileSync(new URL('../web/src/data/evidence.json', import.meta.url), JSON.stringify(evidence, null, 2));
console.log('done in', evidence.seconds, 's');
