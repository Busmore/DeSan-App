import { mkdir, writeFile } from 'node:fs/promises';

const configured = (process.env.DESAN_AI_ENDPOINT || '').trim();
const endpoint = configured || (process.env.CAPACITOR_BUILD === 'true' ? '' : '/api/tutor');
if (endpoint && !/^https:\/\//i.test(endpoint) && endpoint !== '/api/tutor') {
  throw new Error('DESAN_AI_ENDPOINT must be an HTTPS URL or /api/tutor.');
}
await mkdir('vendor', { recursive: true });
const safeEndpoint = JSON.stringify(endpoint);
await writeFile('vendor/ai-config.js', `/* Generated at build time. Never place API secrets here. */
window.DeSanAI = Object.freeze({ endpoint: ${safeEndpoint} });
`, 'utf8');
console.log('DeSan AI endpoint configured:', endpoint || '(not configured for Android)');
