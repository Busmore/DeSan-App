import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
const prepare = await readFile(new URL('../scripts/prepare-web.mjs', import.meta.url), 'utf8');

test('service worker pre-caches all critical local app assets', () => {
  for (const asset of ['./index.html', './manifest.json', './vendor/fsrs-adapter.js', './vendor/course-engine.js', './vendor/tts-adapter.js', './vendor/ai-config.js', './brand-mark.svg', './course-ui.js', './vendor/tailwind.css']) {
    assert.ok(sw.includes(asset), 'Missing offline asset: ' + asset);
  }
  assert.match(sw, /desan-pwa-v12/);
});

test('Android web packaging includes the course UI and engine',()=>{
  assert.ok(prepare.includes('course-ui.js'));
  assert.ok(prepare.includes('vendor/course-engine.js'));
  assert.ok(prepare.includes('vendor/tts-adapter.js'));
  assert.ok(prepare.includes('vendor/ai-config.js'));
  assert.ok(prepare.includes('brand-mark.svg'));
});

test('navigation uses the cached app shell when the server responds with an error',()=>{
 assert.match(sw,/return \(await caches\.match\('\.\/index\.html'\)\) \|\| response;/);
});
