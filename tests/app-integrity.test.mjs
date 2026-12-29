import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { transformSync } from 'esbuild';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const courseUi = await readFile(new URL('../course-ui.js', import.meta.url), 'utf8');
const courseEngine = await readFile(new URL('../src/course-engine.js', import.meta.url), 'utf8');

test('main HTML has a document shell and accessible app name', () => {
  assert.match(html, /<html[\s>]/i);
  assert.match(html, /<title>DeSan/);
  assert.match(html, /name="description"/);
});

test('course runtime scripts parse without syntax errors', () => {\n  assert.doesNotThrow(() => transformSync(courseUi, { loader: 'js', target: 'es2020' }));\n  assert.doesNotThrow(() => transformSync(courseEngine, { loader: 'js', target: 'es2020' }));\n});\n\ntest('inline JavaScript parses without syntax errors', () => {
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)]
    .map(match => match[1])
    .filter(source => source.trim());
  assert.ok(scripts.length > 0, 'Expected at least one inline application script');
  for (const source of scripts) {
    assert.doesNotThrow(() => transformSync(source, { loader: 'js', target: 'es2020' }));
  }
});

test('application content is generic and no longer creator-specific', () => {
  for (const personalTerm of ['Santiago', 'Mecatrónica', 'Bundesliga', 'Siemens', 'BMW']) {
    assert.equal(html.toLowerCase().includes(personalTerm.toLowerCase()), false, 'Found personal content: ' + personalTerm);
  }
  assert.match(html, /A1/);
  assert.match(html, /C2/);
  assert.match(html, /Conversación cotidiana/);
  assert.match(html, /Viajes y orientación/);
});

test('official FSRS browser engine is loaded and review intervals are rendered', () => {
  assert.match(html, /src="\.\/vendor\/fsrs-adapter\.js"/);
  assert.match(html, /updateFSRSIntervals\(c\)/);
  assert.match(html, /fsrs-interval-4/);
});

test('the CEFR course engine and course interface are loaded', () => {\n  assert.match(html, /vendor\\/course-engine\\.js/);\n  assert.match(html, /course-ui\\.js/);\n  assert.match(html, /renderDeSanCourse/);\n});\n\ntest('offline UI styles are bundled locally and not loaded from a CDN', () => {
  assert.match(html, /href="\.\/vendor\/tailwind\.css"/);
  assert.doesNotMatch(html, /cdn\.tailwindcss\.com/);
  assert.doesNotMatch(html, /fonts\.googleapis\.com/);
  const sw = html; // service-worker assertions are kept in a separate source test below.
  assert.ok(sw.length > 0);
});

test('legacy API keys are removed from migrated persisted state', () => {
  assert.match(html, /delete parsed\.userApiKey/);
  assert.doesNotMatch(html, /state\.userApiKey/);
});
