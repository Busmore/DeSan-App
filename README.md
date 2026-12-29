# DeSan

DeSan es una aplicación de aprendizaje de alemán para público general, con progresión orientada al MCER (A1–C2), práctica contextual y repaso espaciado.

## Componentes principales

- `index.html`: interfaz y lógica de la aplicación.
- `manifest.json`: metadatos de instalación PWA.
- `sw.js`: caché y soporte offline.
- `tailwind.config.cjs`, `src/tailwind.css`: compilación local de estilos para no depender del CDN.
- `vendor/tailwind.css`: estilos compilados e incluidos en PWA y APK.
- `icon-192.png`, `icon-512.png`: identidad visual de DeSan.
- `src/fsrs-adapter.js`: adaptador del planificador FSRS-7.
- `src/course-engine.js`: currículo A1–C2, lecciones, prácticas y reglas de desbloqueo.
- `course-ui.js`: interfaz del curso y reproducción de pronunciación alemana.
- `src/tts-adapter.js`: adaptador de voz nativa Android mediante Capacitor Text-to-Speech, con fallback Web Speech en navegador.
- `vendor/tts-adapter.js`: bundle de voz generado durante la preparación web.
- `vendor/fsrs-adapter.js`: bundle de navegador generado durante el build.
- `vendor/course-engine.js`: bundle de navegador del currículo generado durante el build.
- `tests/`: pruebas automatizadas de integridad, contenido y motor de repetición.

## Motor pedagógico

La vista **Curso por niveles** establece una progresión secuencial A1 → A2 → B1 → B2 → C1 → C2. El motor de evaluación exige un 80 % para aprobar y bloquea el nivel siguiente hasta registrar el aprobado del nivel previo. Cada nivel contiene cuatro lecciones con objetivos, explicación, ejemplos y práctica formativa. En A1 y A2 se incluyen vocabulario contextual traducido, diálogos situacionales con audio sintético y desafíos comunicativos guiados con listas de autoevaluación; estas tareas orales/escritas son prácticas guiadas y todavía no se califican automáticamente. Es obligatorio completar las cuatro unidades antes de habilitar el examen final. Cada práctica de unidad exige al menos dos respuestas correctas de tres; el examen de nivel requiere al menos un 80 %. Esta primera capa es un control de progreso, no un examen oficial ni una certificación MCER; todavía requiere ampliar tareas auténticas de comprensión auditiva, expresión oral, mediación y escritura antes de considerarse una evaluación integral. Los ejemplos, palabras y diálogos usan el motor nativo de texto a voz de Android con locale `de-DE`; si no está disponible, se utiliza Web Speech como alternativa. Si el dispositivo no tiene datos de voz alemana instalados, DeSan solicita instalarlos. La calidad y variedad de voces dependen del motor de voz y de los paquetes instalados en Android.

El repaso utiliza `ts-fsrs` con el modelo FSRS-7, retención deseada inicial de 90 %, pasos de aprendizaje y registro de revisiones. Los intervalos se calculan a partir de la tarjeta y de la valoración del estudiante; no son multiplicadores fijos.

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

## Seguridad de IA

No se incluye ninguna clave de Gemini en el código ni en el APK. La integración utiliza el modelo estable `gemini-3.5-flash` mediante `generateContent`. Si el usuario introduce su propia clave, se utiliza directamente desde el dispositivo y solo se mantiene en memoria durante esa sesión; no se guarda en el progreso. Para ofrecer IA a todos los usuarios sin que cada uno gestione su clave, hace falta un backend con autenticación, límites de uso, control de costes y protección de secretos.

## Estado de calidad

Las pruebas automatizadas y el arranque en emulador son controles necesarios, pero no sustituyen la validación en teléfonos Android físicos, pruebas de accesibilidad, evaluación de contenidos por docentes de alemán, verificación de audio/dictado y pruebas prolongadas de persistencia y funcionamiento offline. No se debe publicar como producto final hasta completar esas verificaciones.
