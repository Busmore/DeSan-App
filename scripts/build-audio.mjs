import { mkdir } from 'node:fs/promises';
import { build } from 'esbuild';

await mkdir('vendor', { recursive: true });
await build({
  entryPoints: ['src/tts-adapter.js'],
  outfile: 'vendor/tts-adapter.js',
  bundle: true,
  platform: 'browser',
  format: 'iife',
  target: ['es2020'],
  minify: true,
  legalComments: 'none'
});
console.log('DeSan native/browser TTS adapter generated.');
