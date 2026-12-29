import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');

test('service worker pre-caches all critical local app assets', () => {
  for (const asset of ['./index.html', './manifest.json', './vendor/fsrs-adapter.js', './vendor/course-engine.js', './course-ui.js', './vendor/tailwind.css']) {
    assert.ok(sw.includes(asset), 'Missing offline asset: ' + asset);
  }
  assert.match(sw, /desan-pwa-v5/);
});
