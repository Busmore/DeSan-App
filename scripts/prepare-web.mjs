import { cp, mkdir, rm } from 'node:fs/promises';

const rootFiles = [
  'index.html',
  'manifest.json',
  'sw.js',
  'icon-192.png',
  'icon-512.png'
];

await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });

for (const file of rootFiles) {
  await cp(file, `www/${file}`);
}

console.log('DeSan web assets copied to www/.');
