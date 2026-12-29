# DeSan

Aplicación para aprender alemán, creada por Santiago.

## Aplicación web

La aplicación principal se mantiene en la raíz del repositorio:
- `index.html`: interfaz y lógica de la aplicación.
- `manifest.json`: metadatos de instalación PWA.
- `sw.js`: caché y fallback offline.
- `icon-192.png`, `icon-512.png`: iconos de la aplicación.

## Android (Capacitor)

El proyecto Android se genera durante la compilación automatizada. Los recursos web de la raíz se copian a `www/` mediante `npm run prepare:web`.

Requisitos para compilar localmente: Node.js 20, Java 17 y Android SDK.

```bash
npm install
npm run prepare:web
npx cap add android
npm run android:build
```

El APK de depuración se genera en `android/app/build/outputs/apk/debug/app-debug.apk`.

También se puede ejecutar el workflow **Android APK** desde GitHub Actions. El APK se publica como artifact de la ejecución.

## Seguridad

No se debe incluir una clave privada de Gemini en el código fuente, en el repositorio ni en un APK distribuido. La versión actual permite que el usuario introduzca una clave en su propio dispositivo y la guarda en almacenamiento local del navegador. Esto no equivale a un backend seguro: para una distribución pública se debe migrar la llamada de IA a un servicio backend con autenticación, límites de uso y protección de secretos.

## Estado de calidad

La compilación automatizada es una primera base de empaquetado, no una certificación de calidad. Antes de publicar se deben ejecutar pruebas funcionales en navegador y dispositivos Android reales, validar el modo offline, comprobar la persistencia de progreso y verificar las funciones de IA y voz.
