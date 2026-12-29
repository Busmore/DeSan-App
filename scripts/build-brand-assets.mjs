import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';

const svg = await readFile(new URL('../brand-mark.svg', import.meta.url), 'utf8');
const render = (source, size) => new Resvg(source, {
  fitTo: { mode: 'width', value: size }
}).render().asPng();

for (const size of [192, 512]) {
  await writeFile(new URL('../icon-' + size + '.png', import.meta.url), render(svg, size));
}

const androidRes = new URL('../android/app/src/main/res/', import.meta.url);
try {
  await access(androidRes);
  const densities = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
  for (const [density, size] of Object.entries(densities)) {
    const dir = new URL('../android/app/src/main/res/mipmap-' + density + '/', import.meta.url);
    await mkdir(dir, { recursive: true });
    const png = render(svg, size);
    await writeFile(new URL('ic_launcher.png', dir), png);
    await writeFile(new URL('ic_launcher_round.png', dir), png);
  }
  const foreground = svg
    .replace(/<rect width="128" height="128" rx="30" fill="#0B0E14"\/>/, '')
    .replace(/<rect x="5" y="5" width="118" height="118" rx="26" fill="none" stroke="#293243" stroke-width="2"\/>/, '');
  const drawable = new URL('../android/app/src/main/res/drawable-nodpi/', import.meta.url);
  await mkdir(drawable, { recursive: true });
  await writeFile(new URL('desan_launcher_foreground.png', drawable), render(foreground, 432));
  const adaptive = new URL('../android/app/src/main/res/mipmap-anydpi-v26/', import.meta.url);
  await mkdir(adaptive, { recursive: true });
  const adaptiveXml = '<?xml version="1.0" encoding="utf-8"?>\n' +
    '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n' +
    '  <background android:drawable="@color/desan_icon_background"/>\n' +
    '  <foreground android:drawable="@drawable/desan_launcher_foreground"/>\n' +
    '</adaptive-icon>\n';
  await writeFile(new URL('ic_launcher.xml', adaptive), adaptiveXml);
  await writeFile(new URL('ic_launcher_round.xml', adaptive), adaptiveXml);
  const values = new URL('../android/app/src/main/res/values/', import.meta.url);
  await mkdir(values, { recursive: true });
  await writeFile(new URL('desan_icon_colors.xml', values),
    '<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="desan_icon_background">#0B0E14</color></resources>\n');
  console.log('DeSan Android launcher icons generated from brand-mark.svg.');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  console.log('Android project not present; generated PWA icons only.');
}
