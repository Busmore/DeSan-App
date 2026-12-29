import { cp, mkdir, rm } from 'node:fs/promises';

const rootFiles = [
  'index.html',
  'manifest.json',
  'sw.js',
  'icon-192.png',
  'icon-512.png'
];

await rm('www', { recursive: true, force: true });
await mkdir('www/vendor', { recursive: true });

for (const file of rootFiles) {
  await cp(file, `www/${file}`);
}

await cp('vendor/fsrs-adapter.js', 'www/vendor/fsrs-adapter.js');
await cp('vendor/tailwind.css', 'www/vendor/tailwind.css');
console.log('DeSan web assets and the FSRS-7 engine copied to www/.');
