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
  assert.match(html, /IMMERSION_TEXTS/);
  assert.match(html, /Viajes/);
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

test('CEFR lessons support short interactive missions, audio and progression checks', () => {
  assert.match(courseEngine, /export const UNIT_LESSONS/);
  assert.match(courseEngine, /export const LESSON_EXTENSIONS/);
  assert.match(courseEngine, /export function evaluateUnit/);
  assert.match(courseEngine, /export function areUnitsComplete/);
  assert.match(courseUi, /RETO DE OÍDO/);
  assert.match(courseUi, /CONSTRUYE LA FRASE/);
  assert.match(courseUi, /Escuchar en alemán/);
  assert.match(courseUi, /speechSynthesis/);
  assert.match(courseUi, /de-DE/);
  assert.match(courseUi, /Evaluación de etapa/);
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


test('mission listening controls are accessible and unavailable audio is disabled', async()=>{
  const ui=await readFile(new URL('../course-ui.js',import.meta.url),'utf8');
  assert.match(ui,/setAttribute\('aria-label', ariaLabel\)/);
  assert.match(ui,/Escuchar en alemán/);
  assert.match(ui,/listen\.disabled = !speechAvailable/);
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

test('branded startup and beginner-first navigation are present', () => {
  assert.match(html, /id="desanSplash"/);
  assert.match(html, /BY SANTIAGO BUSTAMANTE/);
  assert.match(html, /brand-mark\.svg/);
  assert.match(html, /activeView: 'course'/);
  assert.match(html, /mobilePrimary = \['course', 'fsrs', 'lexicon'\]/);
  assert.match(courseUi, /Tu camino/);
  assert.match(courseUi, /Sigue la ruta/);
  assert.match(courseUi, /path-node/);
  assert.doesNotMatch(courseUi, /Ver todos los niveles/);
  assert.match(courseUi, /Necesito una pista/);
});

test('beginner missions reward correct answers and teach through immediate feedback', () => {
  assert.match(courseUi, /¡Correcto! Buen trabajo/);
  assert.match(courseUi, /Casi\. Así también se aprende/);
  assert.match(courseUi, /if \(result\.passed && !wasCompleted\)/);
  assert.match(courseUi, /earnedXP = result\.correct \* 5 \+ 10/);
  assert.match(courseUi, /RETO DE OÍDO/);
  assert.match(courseUi, /CONSTRUYE LA FRASE/);
  assert.match(html, /courseXP: 0/);
  assert.match(html, /soundEffects: true/);
});

test('review vocabulary follows the learner unlocked CEFR level', () => {
  assert.match(html, /INITIAL_CARDS\.filter\(c => c\.lvl === 'A1'\)/);
  assert.match(html, /function syncUnlockedCourseCards/);
  assert.match(html, /unlockedLevels\.includes\(card\.lvl\)/);
  assert.match(courseUi, /onLevelPassed/);
});
test('DeSan brand mark is used by the welcome screen and installable PWA icon', async () => {
  const logo = await readFile(new URL('../brand-mark.svg', import.meta.url), 'utf8');
  const manifest = JSON.parse(await readFile(new URL('../manifest.json', import.meta.url), 'utf8'));
  assert.match(html, /id="desanSplash"/);
  assert.match(html, /DeSan/);
  assert.match(html, /BY SANTIAGO BUSTAMANTE/);
  assert.match(logo, /<title id="title">DeSan<\/title>/);
  assert.ok(manifest.icons.some(icon => icon.src === 'icon-192.png' && icon.type === 'image/png'));
});


test('Android and PWA launcher icons are generated from the exact in-app DeSan logo', async () => {
  const script = await readFile(new URL('../scripts/build-brand-assets.mjs', import.meta.url), 'utf8');
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  assert.match(script, /brand-mark\.svg/);
  assert.match(script, /ic_launcher\.png/);
  assert.match(script, /mipmap-anydpi-v26/);
  assert.match(script, /ic_launcher_round/);
  assert.equal(pkg.scripts['build:brand'], 'node scripts/build-brand-assets.mjs');
});
test('course units launch into playable missions instead of reading-first lessons', () => {
  assert.match(courseUi, /RETO DE OÍDO/);
  assert.match(courseUi, /CONSTRUYE LA FRASE/);
  assert.match(courseUi, /Necesito una pista/);
  assert.match(courseUi, /¡Misión completada!/);
  assert.doesNotMatch(courseUi, /Hoy vas a aprender:/);
});
test('DeSan runs without generative AI, Gemini credentials, or remote AI endpoints', async () => {
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  const prep = await readFile(new URL('../scripts/prepare-web.mjs', import.meta.url), 'utf8');
  const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /Gemini|callGemini|DeSanAI|Tutor IA|api\/tutor/i);
  assert.doesNotMatch(prep, /ai-config|build:ai/i);
  assert.doesNotMatch(sw, /ai-config|api\/tutor/i);
  assert.equal(pkg.scripts.build, 'npm run prepare:web');
  assert.equal(pkg.scripts['prepare:web'].includes('build:ai'), false);
  assert.equal('build:ai' in pkg.scripts, false);
});

test('grammar practice is pre-authored, offline and provides immediate explanations', () => {
  assert.match(html, /GRAMMAR_PRACTICE/);
  assert.match(html, /function checkDrillOpt/);
  assert.match(html, /function renderGrammarDrill/);
  assert.match(html, /Ejercicios preparados; funcionan sin conexión/);
  assert.match(html, /\['practice', 'Práctica'\]/);
});


test('progress migration retains every bundled vocabulary card and streak requires learning activity', () => {
  assert.equal(html.includes('/^d(?:1[3-9]|2[0-9]|3[7-9]|[4-6][0-9])$/'), false);
  assert.match(html, /INITIAL_CARDS\.forEach\(s =>/);
  assert.match(html, /function markLearningActivity\(\)/);
  assert.match(html, /markLearningActivity\(\);/);
  assert.match(courseUi, /markLearningActivity/);
});

test('Android microphone permissions are injected into the generated manifest', async () => {
  const script = await readFile(new URL('../scripts/patch-android-manifest.mjs', import.meta.url), 'utf8');
  assert.match(script, /android\.permission\.RECORD_AUDIO/);
  assert.match(script, /android\.permission\.MODIFY_AUDIO_SETTINGS/);
  assert.match(script, /<uses-permission/);
  const workflow = await readFile(new URL('../.github/workflows/android-build.yml', import.meta.url), 'utf8');
  assert.match(workflow, /patch-android-manifest\.mjs/);
});

test('Android backup export has native share and safe copy fallbacks', () => {
  assert.match(html, /async function exportBackup\(\)/);
  assert.match(html, /navigator\.canShare\?\.\(\{ files: \[file\] \}\)/);
  assert.match(html, /navigator\.clipboard\?\.writeText/);
  assert.match(html, /function showBackupCopyDialog\(json\)/);
  assert.match(html, /Se inició la descarga del respaldo JSON/);
});

test('Wechselpräpositionen grammar item keys the preposition without duplicating the article', () => {
  assert.match(html, /prompt: 'Ich lege das Buch ___ den Tisch\.', options: \['auf', 'auf dem', 'auf den'\], ans: 0/);
  assert.match(html, /auf den Tisch expresa dirección y acusativo/);
});


test('zero-beginner curriculum starts with German alphabet and phonetics before A1', () => {
  assert.match(courseEngine, /id:'PRE_A1', name:'Desde cero'/);
  assert.match(courseEngine, /PRE_A1:\[/);
  assert.match(courseEngine, /El alfabeto alemán/);
  assert.match(courseEngine, /Vocales y sonidos básicos/);
  assert.match(courseEngine, /Umlauts y letra ß/);
  assert.match(courseEngine, /Combina sonidos y lee tus primeras palabras/);
  assert.match(courseEngine, /alphabet:\[\['A','aː'\]/);
  assert.match(courseEngine, /'ä, ö, ü'/);
});

test('new learners must pass foundations before A1 while existing learners retain progress', () => {
  assert.match(courseEngine, /if \(!passed\[LEVELS\[i-1\]\.id\]\) passed\[LEVELS\[i\]\.id\]=false/);
  assert.match(courseEngine, /Progress is course-earned only/);
  assert.doesNotMatch(courseEngine, /hadLegacyProgress/);
});

test('learner flow offers a direct next mission and next level after mastery', () => {
  assert.match(courseUi, /Continuar automáticamente · Siguiente unidad/);
  assert.match(courseUi, /Ir a la evaluación del nivel/);
  assert.match(courseUi, /¡Siguiente nivel! Empezar/);
  assert.match(courseUi, /completedLevels \+ ' \/ ' \+ course\.LEVELS\.length/);
  assert.doesNotMatch(courseUi, /completed \/ 6/);
});
test('Duolingo-style learning route has a single next step and a visible locked path', () => {
  assert.match(courseUi, /Tu camino/);
  assert.match(courseUi, /Sigue la ruta/);
  assert.match(courseUi, /SIGUIENTE LECCIÓN/);
  assert.match(courseUi, /is-current/);
  assert.match(courseUi, /is-locked/);
  assert.match(courseUi, /Evaluación de etapa/);
  assert.match(html, /\.learning-path::before/);
  assert.match(html, /\.path-node\.is-current/);
});
test('premium visual course interface includes glass surfaces and responsive illustrated scenes', () => {
  assert.match(html, /premium iOS glass interfaces/);
  assert.match(courseUi, /Explorar la situación real/);
  assert.match(courseUi, /lesson-intro/);
  assert.match(courseUi, /lesson-steps-grid/);
});
test('Android release workflow deliberately skips emulator smoke tests', async () => {
  const workflow = await readFile(new URL('../.github/workflows/android-build.yml', import.meta.url), 'utf8');
  assert.doesNotMatch(workflow, /connectedAndroidTest|smoke.?test|emulator.*test/i);
  assert.match(workflow, /npm test/);
  assert.match(workflow, /Build debug APK/);
});

test('lesson practice includes a visual recognition challenge with illustrated choices', () => {
  assert.match(courseUi, /RETO VISUAL/);
  assert.match(courseUi, /visualForChoice/);
  assert.match(courseUi, /grid grid-cols-2 sm:grid-cols-3 gap-3/);
  assert.match(courseUi, /'💧'/);
  assert.match(courseUi, /'🗺️'/);
});
test('real-life missions show visual scenes, vocabulary, guided dialogues and learner tasks', () => {
  assert.match(courseUi, /Explorar la situación real/);
  assert.match(courseUi, /PALABRAS ÚTILES/);
  assert.match(courseUi, /DIÁLOGO/);
  assert.match(courseUi, /TU MISIÓN/);
  assert.match(courseUi, /speakGerman\(line\)/);
  assert.match(courseUi, /extension\.selfCheck\?\.slice/);
});

test('every course lesson teaches first and offers tap-to-hear examples', () => {
  assert.match(courseUi, /HOY VAS A APRENDER/);
  assert.match(courseUi, /lesson\.explain/);
  assert.match(courseUi, /lesson\.alphabet/);
  assert.match(courseUi, /speakLetter\(letter\)/);
  assert.match(courseUi, /LETTER_NAMES/);
  assert.match(courseUi, /speakGerman\(de\)/);
  assert.match(courseUi, /speakGerman\(q\.audio\)/);
  assert.match(courseUi, /speakLetter\(letter\)/);
  assert.match(courseUi, /course\.LEVELS\.length/);
});


test('every question and every answer option can be listened to, including assessments', async () => {
  const ui=await readFile(new URL('../course-ui.js',import.meta.url),'utf8');
  assert.match(ui,/Escuchar la pregunta/);
  assert.match(ui,/speakText\(q\.promptAudio \|\| q\.q, q\.promptLang \|\| 'es-ES'\)/);
  assert.match(ui,/speakOption\(q,choice,i\)/);
  assert.match(ui,/speakOption\(q,answer,i\)/);
  assert.match(ui,/Escuchar la respuesta correcta/);
  assert.match(ui,/optionAudio\.disabled=!speechAvailable/);
});

test('Eddi is an original SVG eagle companion with reduced-motion support', () => {
  assert.match(courseUi,/createEagleMascot/);
  assert.match(courseUi,/Eddi/);
  assert.match(html,/\.desan-eagle-avatar/);
  assert.match(html,/prefers-reduced-motion:reduce/);
});

test('guided lesson flow explains the goal before practice and shows live progress', () => {
  assert.match(courseUi, /session\.intro/);
  assert.match(courseUi, /HOY VAS A APRENDER/);
  assert.match(courseUi, /Empezar esta lección/);
  assert.match(courseUi, /Necesitas al menos 67 %/);
  assert.match(courseUi, /lesson-live-stats/);
  assert.match(courseUi, /Pregunta ' \+ \(qi \+ 1\)/);
});
test('level assessments reward first-time mastery with persistent course XP', () => {
  assert.match(courseUi, /const wasPassed = Boolean\(progress\.passed\[result\.level\]\)/);
  assert.match(courseUi, /earnedXP = result\.correct \* 5 \+ 20/);
  assert.match(courseUi, /drawResult\(result, earnedXP\)/);
});


test('lesson explanations and context are shown once before practice, not repeated per question', () => {
  assert.ok(courseUi.includes('Explorar la situación real'));
  assert.ok(courseUi.includes('lesson.explain'));
  assert.ok(courseUi.includes("const mode = q.mode === 'build'"));
  assert.ok(courseUi.includes('speakGerman(q.audio)'));
  assert.ok(courseUi.includes('speakText(q.promptAudio || q.q, q.promptLang || \'es-ES\')'));
  assert.ok(!courseUi.includes('sceneByUnit'));
  assert.ok(!courseUi.includes('PRIMERO APRENDE'));
});

test('question interaction modes are explicit and listening never reads the translated answer', () => {
  assert.ok(courseUi.includes("q.audio ? 'listen'"));
  assert.ok(courseUi.includes('speakGerman(q.audio)'));
  assert.ok(courseUi.includes('speakOption(q,choice,i)'));
  assert.ok(courseUi.includes('speakText(q.promptAudio || q.q, q.promptLang || \'es-ES\')'));
  assert.ok(!courseUi.includes('speakGerman(answerText)'));
  assert.ok(courseEngine.includes("mode:'build'"));
});
