import fs from 'node:fs';

const gradlePath = 'android/app/build.gradle';
if (!fs.existsSync(gradlePath)) {
  throw new Error(`No existe ${gradlePath}; genera primero el proyecto Android con Capacitor.`);
}

const versionName = process.env.DESAN_VERSION_NAME || '1.1.0';
const versionCode = Number.parseInt(process.env.DESAN_VERSION_CODE || '2', 10);
if (!/^\\d+\\.\\d+\\.\\d+$/.test(versionName)) throw new Error('DESAN_VERSION_NAME debe tener formato semver, por ejemplo 1.1.0.');
if (!Number.isInteger(versionCode) || versionCode < 1) throw new Error('DESAN_VERSION_CODE debe ser un entero positivo.');

let gradle = fs.readFileSync(gradlePath, 'utf8');
if (!/defaultConfig\\s*\\{/.test(gradle) || !/buildTypes\\s*\\{/.test(gradle)) {
  throw new Error('El archivo Gradle generado no tiene la estructura Android esperada; no se modificó.');
}
gradle = gradle.replace(/versionCode\\s+\\d+/, `versionCode ${versionCode}`);
gradle = gradle.replace(/versionName\\s+["'][^"']+["']/, `versionName "${versionName}"`);

const hasSigning = ['ANDROID_KEYSTORE_PATH', 'ANDROID_KEYSTORE_PASSWORD', 'ANDROID_KEY_ALIAS', 'ANDROID_KEY_PASSWORD']
  .every((key) => Boolean(process.env[key]));
if (hasSigning) {
  if (!gradle.includes('signingConfigs {')) {
    gradle = gradle.replace(/buildTypes\\s*\\{/, `signingConfigs {
        release {
            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }

    buildTypes {`);
  }
  gradle = gradle.replace(/release\\s*\\{/, 'release {\\n            signingConfig signingConfigs.release');
} else {
  throw new Error('Faltan credenciales de firma. Configura ANDROID_KEYSTORE_PATH, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS y ANDROID_KEY_PASSWORD.');
}

fs.writeFileSync(gradlePath, gradle);
console.log(`Configurada compilación Android release ${versionName} (versionCode ${versionCode}) con firma.`);
