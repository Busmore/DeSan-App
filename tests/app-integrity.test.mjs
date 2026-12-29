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

test('course runtime scripts parse without syntax errors', () => {
  assert.doesNotThrow(() => transformSync(courseUi, { loader: 'js', target: 'es2020' }));
  assert.doesNotThrow(() => transformSync(courseEngine, { loader: 'js', target: 'es2020' }));
});

test('inline JavaScript parses without syntax errors', () => {
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)]
    .map(match => match[1])
    .filter(source => source.trim());
  assert.ok(scripts.length > 0, 'Expected at least one inline application script');
  for (const source of scripts) {
    assert.doesNotThrow(() => transformSync(source, { loader: 'js', target: 'es2020' }));
  }
});

test('application content is generic and no longer creator-specific', () => {
  const genericProductCopy = html.replace(/<div class="splash-by">BY SANTIAGO BUSTAMANTE<\/div>/i, '');
  for (const personalTerm of ['Santiago', 'Mecatrónica', 'Bundesliga', 'Siemens', 'BMW']) {
    assert.equal(genericProductCopy.toLowerCase().includes(personalTerm.toLowerCase()), false, 'Found personal content: ' + personalTerm);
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

test('the CEFR course engine and course interface are loaded', () => {
  assert.ok(html.includes('vendor/course-engine.js'));
  assert.ok(html.includes('course-ui.js'));
  assert.match(html, /renderDeSanCourse/);
});

test('offline UI styles are bundled locally and not loaded from a CDN', () => {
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

test('all CEFR unit lessons are structured for learning before assessment', () => {
  assert.match(courseEngine, /export const UNIT_LESSONS/);
  assert.match(courseEngine, /export function evaluateUnit/);
  assert.match(courseEngine, /export function areUnitsComplete/);
  assert.match(courseUi, /Practicar esta unidad/);
  assert.match(courseUi, /speechSynthesis/);
  assert.match(courseUi, /Desafío comunicativo/);
  assert.match(courseUi, /Escuchar una conversación/);
  assert.match(courseUi, /Palabras para aprender/);
  assert.match(courseUi, /de-DE/);
  assert.match(courseUi, /Prueba final/);
  assert.ok(html.includes('courseProgress: window.DeSanCourse.normalizeUnitProgress'));
});
test('service worker caches the course engine and interface for offline use', async () => {
  const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  assert.match(sw, /vendor\/course-engine\.js/);
  assert.match(sw, /course-ui\.js/);
  assert.match(sw, /desan-pwa-v/);
  assert.match(html, /serviceWorker\.register/);
});

test('course UI renders user-facing content with safe DOM APIs and keyboard-operable buttons', async()=>{
  const ui=await readFile(new URL('../course-ui.js',import.meta.url),'utf8');
  assert.match(ui,/document\.createElement/);
  assert.match(ui,/node\.textContent = text/);
  assert.match(ui,/addEventListener\('click'/);
  assert.match(ui,/aria-pressed/);
  assert.doesNotMatch(ui,/\.innerHTML\s*=/);
 });


test('audio controls have descriptive accessible names and unavailable audio is disabled', async()=>{
  const ui=await readFile(new URL('../course-ui.js',import.meta.url),'utf8');
  assert.match(ui,/setAttribute\('aria-label', ariaLabel\)/);
  assert.match(ui,/Escuchar pronunciación de /);
  assert.match(ui,/Escuchar pronunciación del ejemplo:/);
  assert.match(ui,/Escuchar diálogo:/);
  assert.match(ui,/audio\.disabled = !speechAvailable/);
  assert.match(ui,/setAttribute\('aria-live',\s*'polite'\)/);
});

test('Android course audio uses the native TTS adapter with German locale and browser fallback', async () => {
  const adapter = await readFile(new URL('../src/tts-adapter.js', import.meta.url), 'utf8');
  const builder = await readFile(new URL('../scripts/build-audio.mjs', import.meta.url), 'utf8');
  const prep = await readFile(new URL('../scripts/prepare-web.mjs', import.meta.url), 'utf8');
  const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  assert.match(adapter, /@capacitor-community\/text-to-speech/);
  assert.match(adapter, /isLanguageSupported/);
  assert.match(adapter, /openInstall/);
  assert.match(adapter, /lang: options\.lang \|\| 'de-DE'/);
  assert.match(adapter, /speechSynthesis/);
  assert.match(builder, /src\/tts-adapter\.js/);
  assert.match(prep, /vendor\/tts-adapter\.js/);
  assert.match(sw, /vendor\/tts-adapter\.js/);
  assert.match(html, /vendor\/tts-adapter\.js/);
  assert.ok(html.indexOf('vendor/tts-adapter.js') < html.indexOf('course-ui.js'));
});

test('Gemini uses a stable model and reports missing or invalid credentials clearly', () => {
  assert.match(html, /gemini-3\.5-flash:generateContent/);
  assert.match(html, /El servidor propio de IA de DeSan todavía no está conectado/);
  assert.match(html, /La clave de Gemini no es válida/);
  assert.doesNotMatch(html, /gemini-3-flash-preview/);
});

test('branded startup and beginner-first navigation are present', () => {
  assert.match(html, /id="desanSplash"/);
  assert.match(html, /BY SANTIAGO BUSTAMANTE/);
  assert.match(html, /brand-mark\.svg/);
  assert.match(html, /activeView: 'course'/);
  assert.match(html, /mobilePrimary = \['course', 'fsrs', 'tutor', 'lexicon'\]/);
  assert.match(courseUi, /¡Vamos paso a paso!/);
  assert.match(courseUi, /Ver todos los niveles/);
  assert.match(courseUi, /Ver explicación sencilla/);
});

test('AI client prefers the DeSan server endpoint and keeps developer-key fallback separate', () => {
  assert.match(html, /window\.DeSanAI\?\.endpoint/);
  assert.match(html, /prompt: userPrompt, systemInstruction, jsonSchema/);
  assert.match(html, /Tutor inteligente DeSan/);
  assert.match(html, /Modo de prueba para desarrolladores/);
  assert.match(html, /vendor\/ai-config\.js/);
});

test('server-side tutor proxy protects Gemini credentials and requires distributed rate limiting', async () => {
  const api = await readFile(new URL('../api/tutor.js', import.meta.url), 'utf8');
  assert.match(api, /process\.env\.GEMINI_API_KEY/);
  assert.match(api, /@upstash\/redis/);
  assert.match(api, /@upstash\/ratelimit/);
  assert.match(api, /slidingWindow\(20, '1 m'\)/);
  assert.match(api, /DESAN_ALLOWED_ORIGINS/);
  assert.doesNotMatch(api, /AIza[0-9A-Za-z_-]{20,}/);
  assert.match(api, /maxOutputTokens: 1200/);
  assert.doesNotMatch(api, /Santiago|Mecatrónica|Bundesliga/);
  assert.doesNotThrow(() => transformSync(api, { loader: 'js', target: 'es2022', format: 'esm' }));
});

test('AI endpoint build config never embeds an API secret', async () => {
  const builder = await readFile(new URL('../scripts/build-ai-config.mjs', import.meta.url), 'utf8');
  assert.match(builder, /DESAN_AI_ENDPOINT/);
  assert.match(builder, /window\.DeSanAI/);
  assert.doesNotMatch(builder, /GEMINI_API_KEY/);
});

test('beginner practice gives immediate explanations and first-time learning points', () => {
  assert.match(courseUi, /¡Muy bien!/);
  assert.match(courseUi, /Casi\. Aprende de este intento/);
  assert.match(courseUi, /if \(result\.passed && !wasCompleted\) appState\.courseXP/);
  assert.match(html, /courseXP: 0/);
});

test('Vercel deployment builds the web endpoint configuration', async () => {
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  const vercel = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.equal(pkg.scripts.build, 'npm run build:ai');
  assert.equal(vercel.buildCommand, 'npm run build');
  assert.equal(vercel.outputDirectory, '.');
  assert.equal(vercel.functions['api/tutor.js'].maxDuration, 30);
});

test('review vocabulary follows the learner unlocked CEFR level', () => {
  assert.match(html, /INITIAL_CARDS\.filter\(c => c\.lvl === 'A1'\)/);
  assert.match(html, /function syncUnlockedCourseCards/);
  assert.match(html, /unlockedLevels\.includes\(card\.lvl\)/);
  assert.match(courseUi, /onLevelPassed/);
});
test('tutor chat includes recent context and is capped for beginner-friendly turns', () => {
  assert.match(html, /conversationContext/);
  assert.match(html, /slice\(-8\)/);
  assert.match(html, /maxlength="1000"/);
  assert.match(html, /getCurrentLearningLevel\(\)/);
});

test('advanced writing practice does not claim official exam authority', () => {
  assert.doesNotMatch(html, /Eres examinador oficial Goethe|Goethe C2|TestDaF/);
  assert.match(html, /no es un examen oficial ni una certificación/);
  assert.match(html, /Evaluar con guía de nivel avanzado/);
});

test('DeSan brand mark is used by the welcome screen and installable PWA icon', async () => {
  const logo = await readFile(new URL('../brand-mark.svg', import.meta.url), 'utf8');
  const manifest = JSON.parse(await readFile(new URL('../manifest.json', import.meta.url), 'utf8'));
  assert.match(html, /id="desanSplash"/);
  assert.match(html, /DeSan/);
  assert.match(html, /BY SANTIAGO BUSTAMANTE/);
  assert.match(logo, /<title id="title">DeSan<\/title>/);
  assert.ok(manifest.icons.some(icon => icon.src === 'brand-mark.svg' && icon.type === 'image/svg+xml'));
});
