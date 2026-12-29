import fs from 'node:fs';

const gradlePath = 'android/app/build.gradle';
if (!fs.existsSync(gradlePath)) {
  throw new Error(\`No existe \${gradlePath}; genera primero el proyecto Android con Capacitor.\`);
}

const versionName = process.env.DESAN_VERSION_NAME || '1.1.0';
const versionCode = Number.parseInt(process.env.DESAN_VERSION_CODE || '2', 10);
if (!/^\d+\.\d+\.\d+$/.test(versionName)) throw new Error('DESAN_VERSION_NAME debe tener formato semver, por ejemplo 1.1.0.');
if (!Number.isInteger(versionCode) || versionCode < 1) throw new Error('DESAN_VERSION_CODE debe ser un entero positivo.');

let gradle = fs.readFileSync(gradlePath, 'utf8');
if (!/defaultConfig\s*\{/.test(gradle) || !/buildTypes\s*\{/.test(gradle)) {
  throw new Error('El archivo Gradle generado no tiene la estructura Android esperada; no se modificó.');
}
gradle = gradle.replace(/versionCode\s+\d+/, \`versionCode \${versionCode}\`);
gradle = gradle.replace(/versionName\s+["'][^"']+["']/, \`versionName "\${versionName}"\`);

const required = ['ANDROID_KEYSTORE_PATH', 'ANDROID_KEYSTORE_PASSWORD', 'ANDROID_KEY_ALIAS', 'ANDROID_KEY_PASSWORD'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) throw new Error(\`Faltan credenciales de firma: \${missing.join(', ')}.\`);

if (!gradle.includes('signingConfigs {')) {
  gradle = gradle.replace(/buildTypes\s*\{/, \`signingConfigs {
        release {
            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }

    buildTypes {\`);
}
const releaseBlock = /(buildTypes\s*\{\s*release\s*\{)/;
if (!releaseBlock.test(gradle)) throw new Error('No se encontró buildTypes.release en el Gradle generado.');
gradle = gradle.replace(releaseBlock, '$1\\n            signingConfig signingConfigs.release');

fs.writeFileSync(gradlePath, gradle);
console.log(\`Configurada compilación Android release \${versionName} (versionCode \${versionCode}) con firma.\`);
