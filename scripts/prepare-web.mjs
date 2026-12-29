import { cp, mkdir, rm } from 'node:fs/promises';

const rootFiles = [
  'index.html',
  'course-ui.js',
  'manifest.json',
  'sw.js',
  'icon-192.png',
  'icon-512.png',
  'brand-mark.svg'
];

await rm('www', { recursive: true, force: true });
await mkdir('www/vendor', { recursive: true });

for (const file of rootFiles) {
  await cp(file, `www/${file}`);
}

await cp('vendor/fsrs-adapter.js', 'www/vendor/fsrs-adapter.js');
await cp('vendor/tts-adapter.js', 'www/vendor/tts-adapter.js');
await cp('vendor/ai-config.js', 'www/vendor/ai-config.js');
await cp('vendor/course-engine.js', 'www/vendor/course-engine.js');
await cp('vendor/tailwind.css', 'www/vendor/tailwind.css');
console.log('DeSan web assets, FSRS-7, CEFR course engine and native audio adapter copied to www/.');
