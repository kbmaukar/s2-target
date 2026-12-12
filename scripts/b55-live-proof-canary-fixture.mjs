import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const target = process.argv[2];
if (target === undefined || target === '') {
  throw new Error('Usage: node scripts/b55-live-proof-canary-fixture.mjs <output-path>.');
}
const canary = ['jonin-b55-public-nonsecret-', 'canary-v1-', '20261211-', 'credential-scan'].join(
  '',
);
const output = resolve(target);
await mkdir(dirname(output), { recursive: true });
await writeFile(output, `${canary}\n`, { mode: 0o600 });
