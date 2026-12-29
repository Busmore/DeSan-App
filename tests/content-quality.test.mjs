import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const manifest = JSON.parse(await readFile(new URL('../manifest.json', import.meta.url), 'utf8'));

test('DeSan uses a generic product identity, not creator-specific copy', () => {
  assert.match(html, /<title>DeSan/);
  const productCopy = html.replace(/<div class="splash-by">[^<]*<\/div>/i, '');
  assert.match(html, /class="splash-by">BY SANTIAGO BUSTAMANTE<\/div>/);
  assert.doesNotMatch(productCopy, /Santiago|Mecatrónica|Karate\/Fútbol|Bundesliga|Shotokan-Karate/i);
  assert.doesNotMatch(manifest.description, /Santiago|personal/i);
});

test('the default vocabulary bank has broad CEFR coverage', () => {
  const start = html.indexOf('const INITIAL_CARDS = [');
  const end = html.indexOf('const PHONEMES = [', start);
  assert.ok(start >= 0 && end > start, 'vocabulary bank should be present');
  const bank = html.slice(start, end);
  const ids = [...bank.matchAll(/\{ id: '(?:g\d+|d\d+)'/g)];
  assert.ok(ids.length >= 80, `expected at least 80 core cards, got ${ids.length}`);
  for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
    assert.match(bank, new RegExp(`lvl: '${level}(?:'|/)`), `missing CEFR level ${level}`);
  }
  assert.doesNotMatch(bank, /Ingeniería\/Tech|Karate\/Fútbol/);
});

test('dialogue scenarios and reading materials are general-purpose', () => {
  assert.match(html, /Ein Gespräch über den Alltag/);
  assert.match(html, /Unterwegs mit öffentlichen Verkehrsmitteln/);
  assert.match(html, /Digitale Medien und Privatsphäre/);
  assert.match(html, /Nachhaltigkeit im städtischen Raum/);
  assert.doesNotMatch(html, /Entrevista Mecatrónica|Dojo Karate|Gegenpressing: Taktik/);
});

test('the app loads the bundled scheduler and does not persist Gemini keys', () => {
  assert.match(html, /vendor\/fsrs-adapter\.js/);
  assert.match(html, /window\.DeSanFSRS\.review/);
  assert.doesNotMatch(html, /state\.userApiKey|localStorage[^\n]*userApiKey/i);
  assert.doesNotMatch(html, /sessionApiKey|userApiKey|Gemini|callGemini/);
});
