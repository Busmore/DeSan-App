import { readFile, writeFile } from 'node:fs/promises';

const manifestPath = new URL('../android/app/src/main/AndroidManifest.xml', import.meta.url);
let manifest = await readFile(manifestPath, 'utf8');
const requiredPermissions = [
  'android.permission.RECORD_AUDIO',
  'android.permission.MODIFY_AUDIO_SETTINGS'
];
const missing = requiredPermissions.filter(permission =>
  !manifest.includes(`android:name="${permission}"`)
);
if (missing.length) {
  const applicationTag = /<application\b/;
  if (!applicationTag.test(manifest)) {
    throw new Error('AndroidManifest.xml no contiene la etiqueta <application>.');
  }
  const declarations = missing
    .map(permission => `    <uses-permission android:name="${permission}" />`)
    .join('\\n');
  manifest = manifest.replace(applicationTag, `${declarations}\\n\\n    <application`);
  await writeFile(manifestPath, manifest, 'utf8');
}
console.log('Android microphone permissions verified:', requiredPermissions.join(', '));
