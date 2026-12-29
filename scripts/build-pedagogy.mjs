import { mkdir } from 'node:fs/promises';
import { build } from 'esbuild';

await mkdir('vendor', { recursive: true });
await build({
  entryPoints: ['src/fsrs-adapter.js'],
  outfile: 'vendor/fsrs-adapter.js',
  bundle: true,
  platform: 'browser',
  format: 'iife',
  target: ['es2020'],
  minify: true,
  legalComments: 'none'
});
await build({
  entryPoints: ['src/course-engine.js'],
  outfile: 'vendor/course-engine.js',
  bundle: true,
  platform: 'browser',
  format: 'iife',
  globalName: 'DeSanCourse',
  target: ['es2020'],
  minify: true,
  legalComments: 'none'
});
console.log('DeSan FSRS-7 and CEFR course bundles generated.');
