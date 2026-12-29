# DeSan

DeSan es una aplicación de aprendizaje de alemán para público general, con progresión orientada al MCER (A1–C2), práctica contextual y repaso espaciado.

## Componentes principales

- `index.html`: interfaz y lógica de la aplicación.
- `manifest.json`: metadatos de instalación PWA.
- `sw.js`: caché y soporte offline.
- `tailwind.config.cjs`, `src/tailwind.css`: compilación local de estilos para no depender del CDN.
- `vendor/tailwind.css`: estilos compilados e incluidos en PWA y APK.
- `icon-192.png`, `icon-512.png`, `brand-mark.svg`: identidad visual de DeSan y pantalla de bienvenida.
- `src/fsrs-adapter.js`: adaptador del planificador FSRS-7.
- `src/course-engine.js`: currículo A1–C2, lecciones, prácticas y reglas de desbloqueo.
- `course-ui.js`: interfaz del curso y reproducción de pronunciación alemana.
- `src/tts-adapter.js`: adaptador de voz nativa Android mediante Capacitor Text-to-Speech, con fallback Web Speech en navegador.
- `vendor/tts-adapter.js`: bundle de voz generado durante la preparación web.
- `vendor/fsrs-adapter.js`: bundle de navegador generado durante el build.
- `vendor/course-engine.js`: bundle de navegador del currículo generado durante el build.
- `tests/`: pruebas automatizadas de integridad, contenido y motor de repetición.

## Motor pedagógico

La vista **Curso por niveles** establece una progresión secuencial A1 → A2 → B1 → B2 → C1 → C2. La pantalla inicial muestra únicamente el nivel actual y permite desplegar los demás niveles cuando el estudiante lo desee. Las prácticas muestran retroalimentación inmediata y otorgan puntos DeSan al completar por primera vez cada unidad. Las explicaciones extensas, conversaciones y retos complementarios se mantienen plegados para reducir la carga inicial. La navegación principal prioriza Curso y Repaso; las herramientas complementarias quedan agrupadas aparte. El motor de evaluación exige un 80 % para aprobar y bloquea el nivel siguiente hasta registrar el aprobado del nivel previo. Cada nivel contiene cuatro lecciones con objetivos, explicación, ejemplos y práctica formativa. En A1 y A2 se incluyen vocabulario contextual traducido, diálogos situacionales con audio sintético y desafíos comunicativos guiados con listas de autoevaluación; estas tareas orales/escritas son prácticas guiadas y todavía no se califican automáticamente. Es obligatorio completar las cuatro unidades antes de habilitar el examen final. Cada práctica de unidad exige al menos dos respuestas correctas de tres; el examen de nivel requiere al menos un 80 %. Esta primera capa es un control de progreso, no un examen oficial ni una certificación MCER; todavía requiere ampliar tareas auténticas de comprensión auditiva, expresión oral, mediación y escritura antes de considerarse una evaluación integral. Los ejemplos, palabras y diálogos usan el motor nativo de texto a voz de Android con locale `de-DE`; si no está disponible, se utiliza Web Speech como alternativa. Si el dispositivo no tiene datos de voz alemana instalados, DeSan solicita instalarlos. La calidad y variedad de voces dependen del motor de voz y de los paquetes instalados en Android.

El mazo de repaso comienza con vocabulario A1; al aprobar cada nivel se habilitan las tarjetas del siguiente nivel. El repaso utiliza `ts-fsrs` con el modelo FSRS-7, retención deseada inicial de 90 %, pasos de aprendizaje y registro de revisiones. Los intervalos se calculan a partir de la tarjeta y de la valoración del estudiante; no son multiplicadores fijos.

El plan pedagógico combina recuperación activa, repetición espaciada, exposición contextual y retroalimentación inmediata; las tareas comunicativas guiadas de A1 proponen producción oral, pero aún no realizan reconocimiento de voz ni corrección automática de producción. Los niveles A1–C2 deben validarse progresivamente con tareas alineadas al MCER; la etiqueta de nivel de una actividad no constituye por sí sola una certificación.

## Desarrollo local

Requisitos: Node.js 24, Java 21 y Android SDK.

```bash
npm install
npm test
npm run prepare:web
npx cap add android
npm run android:build
```

El APK de depuración se genera en `android/app/build/outputs/apk/debug/app-debug.apk`.

El workflow **Android APK** ejecuta las pruebas, compila localmente Tailwind, prepara los recursos offline, compila el APK y realiza una prueba de arranque en un emulador Android. La interfaz no depende del CDN de Tailwind ni de Google Fonts para renderizarse; utiliza fuentes de sistema. El build instala el plugin nativo `@capacitor-community/text-to-speech` compatible con Capacitor 7. El APK se publica como artifact de GitHub Actions.

## Enfoque sin IA

DeSan no utiliza modelos generativos, claves API ni servicios de inteligencia artificial. El contenido didáctico, las explicaciones, las actividades y las correcciones de ejercicios se preparan mediante reglas y materiales estructurados dentro de la aplicación. La pronunciación se conserva mediante el motor de texto a voz de Android y Web Speech en navegadores compatibles. Las funciones de audio no requieren Gemini ni claves externas.

## Estado de calidad

Las pruebas automatizadas y el arranque en emulador son controles necesarios, pero no sustituyen la validación en teléfonos Android físicos, pruebas de accesibilidad, evaluación de contenidos por docentes de alemán, verificación de audio/dictado y pruebas prolongadas de persistencia y funcionamiento offline. No se debe publicar como producto final hasta completar esas verificaciones.


## Distribución web gratuita\n\nEl workflow `.github/workflows/deploy-pages.yml` prepara la versión web, ejecuta `npm test` y publica `www/` en GitHub Pages desde la rama `desan-android`. Para habilitar el primer despliegue, entra en **Settings → Pages** del repositorio y selecciona **GitHub Actions** como Build and deployment source. Una vez completado el workflow, la URL pública será `https://busmore.github.io/DeSan-App/`. En Android, abre ese enlace en Chrome y usa **Instalar aplicación** o **Añadir a pantalla de inicio**. El icono se genera desde el logotipo original `brand-mark.svg`; no se redibuja ni reemplaza.\n\nLa versión web es la vía gratuita para el lanzamiento público inicial. El APK de Actions del workflow Android es de depuración y sirve para pruebas; no debe anunciarse como APK oficial de producción. Para publicar un APK de producción firmado, configura primero la clave privada de lanzamiento en GitHub Actions Secrets siguiendo las instrucciones siguientes.\n\n## Lanzamiento público de Android

El workflow `.github/workflows/public-release.yml` genera dos entregables firmados a partir de una etiqueta `vX.Y.Z` o de una ejecución manual:

- **APK firmado**: distribución directa mediante GitHub Releases.
- **AAB firmado**: paquete para cargar en Google Play Console.
- **SHA256SUMS.txt**: comprobación de integridad de ambos archivos.

### Firma de producción

La clave de firma es privada y debe conservarse de forma segura. No se debe subir al repositorio, adjuntar a incidencias ni compartir por chat. Genera una única clave de lanzamiento y conserva una copia de respaldo cifrada. Perderla puede impedir actualizar la aplicación publicada con la misma identidad de firma.

Configura estos cuatro GitHub Actions secrets en el repositorio:

- `ANDROID_KEYSTORE_BASE64`: archivo keystore codificado en Base64.
- `ANDROID_KEYSTORE_PASSWORD`: contraseña del keystore.
- `ANDROID_KEY_ALIAS`: alias de la clave.
- `ANDROID_KEY_PASSWORD`: contraseña de la clave.

El workflow falla de forma explícita si falta alguno. La clave se restaura en el runner temporal y no se incorpora al APK, al AAB ni al repositorio.

### Publicar una versión

1. Configura los cuatro secrets de firma.
2. Ejecuta las pruebas y revisa la compilación Android.
3. Crea una etiqueta de versión, por ejemplo `v1.1.0`, sobre el commit aprobado de `desan-android`. También se puede ejecutar manualmente el workflow desde GitHub Actions cuando esté disponible en la rama predeterminada.
4. El workflow genera el APK y el AAB firmados, verifica las firmas y crea un borrador de GitHub Release.
5. Instala y prueba el APK en dispositivos Android reales antes de publicar el borrador.
6. Sube el AAB a Google Play Console y completa las declaraciones, ficha de tienda, política de privacidad, clasificación de contenido y pruebas que solicite Play Console.

Cada actualización debe incrementar `versionCode`; no reutilices un código ya publicado. La primera publicación pública debe considerarse bloqueada hasta completar pruebas físicas, revisión de accesibilidad, validación de contenido y revisión de privacidad. La compilación automatizada no equivale a aprobación de Google Play ni a certificación lingüística.
