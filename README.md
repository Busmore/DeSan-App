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
- `api/tutor.js`: función serverless que conecta el tutor pedagógico DeSan con Gemini sin exponer la clave en el cliente.
- `scripts/build-ai-config.mjs`: genera el endpoint público del servidor sin incorporar credenciales.
- `vendor/tts-adapter.js`: bundle de voz generado durante la preparación web.
- `vendor/fsrs-adapter.js`: bundle de navegador generado durante el build.
- `vendor/course-engine.js`: bundle de navegador del currículo generado durante el build.
- `tests/`: pruebas automatizadas de integridad, contenido y motor de repetición.

## Motor pedagógico

La vista **Curso por niveles** establece una progresión secuencial A1 → A2 → B1 → B2 → C1 → C2. La pantalla inicial muestra únicamente el nivel actual y permite desplegar los demás niveles cuando el estudiante lo desee. Las prácticas muestran retroalimentación inmediata y otorgan puntos DeSan al completar por primera vez cada unidad. Las explicaciones extensas, conversaciones y retos complementarios se mantienen plegados para reducir la carga inicial. La navegación principal prioriza Curso, Repaso y Tutor; las herramientas avanzadas quedan agrupadas aparte. El motor de evaluación exige un 80 % para aprobar y bloquea el nivel siguiente hasta registrar el aprobado del nivel previo. Cada nivel contiene cuatro lecciones con objetivos, explicación, ejemplos y práctica formativa. En A1 y A2 se incluyen vocabulario contextual traducido, diálogos situacionales con audio sintético y desafíos comunicativos guiados con listas de autoevaluación; estas tareas orales/escritas son prácticas guiadas y todavía no se califican automáticamente. Es obligatorio completar las cuatro unidades antes de habilitar el examen final. Cada práctica de unidad exige al menos dos respuestas correctas de tres; el examen de nivel requiere al menos un 80 %. Esta primera capa es un control de progreso, no un examen oficial ni una certificación MCER; todavía requiere ampliar tareas auténticas de comprensión auditiva, expresión oral, mediación y escritura antes de considerarse una evaluación integral. Los ejemplos, palabras y diálogos usan el motor nativo de texto a voz de Android con locale `de-DE`; si no está disponible, se utiliza Web Speech como alternativa. Si el dispositivo no tiene datos de voz alemana instalados, DeSan solicita instalarlos. La calidad y variedad de voces dependen del motor de voz y de los paquetes instalados en Android.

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

## Tutor IA propio de DeSan

La aplicación prioriza el endpoint de DeSan (`window.DeSanAI.endpoint`) y conserva la clave introducida en Ajustes únicamente como modo temporal de desarrollo. La función `api/tutor.js` mantiene `GEMINI_API_KEY` en el servidor, aplica una instrucción pedagógica fija, valida el tamaño de las consultas, restringe orígenes y usa Upstash Redis para limitar a 20 consultas por minuto y dirección IP. La clave maestra nunca debe guardarse en GitHub, en el APK ni en variables públicas del frontend.

### Despliegue requerido antes de publicar IA para todos

1. Importar el repositorio en Vercel y desplegarlo como proyecto Node.js. La carpeta `api/` se publica como función serverless.
2. Crear una base Redis en Upstash y configurar en Vercel las variables privadas `GEMINI_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` y `DESAN_ALLOWED_ORIGINS`.
3. En `DESAN_ALLOWED_ORIGINS`, incluir el dominio HTTPS de la web y los orígenes de la app Android (`https://localhost` y, si se utiliza, `capacitor://localhost`).
4. Configurar reglas adicionales de protección contra abuso en Vercel (rate limiting/WAF) y límites de gasto/cuotas en Google AI Studio. La limitación Redis del endpoint es la protección principal por IP, pero no sustituye la supervisión de consumo.
5. Copiar la URL HTTPS del endpoint, por ejemplo `https://TU-PROYECTO.vercel.app/api/tutor`, a GitHub → Settings → Secrets and variables → Actions → Variables, con el nombre `DESAN_AI_ENDPOINT`. No es una clave secreta; es la URL pública del servicio.
6. Volver a ejecutar el workflow **Android APK**. El APK resultante llamará al servidor de DeSan y los estudiantes no tendrán que introducir claves.

Si el endpoint no está configurado en una compilación Android, el modo de prueba de Ajustes sigue aceptando una clave de sesión. No presentar esa alternativa como la experiencia pública final. El backend requiere desplegarse y verificarse con sus variables privadas antes de que el tutor funcione sin clave del usuario.

## Estado de calidad

Las pruebas automatizadas y el arranque en emulador son controles necesarios, pero no sustituyen la validación en teléfonos Android físicos, pruebas de accesibilidad, evaluación de contenidos por docentes de alemán, verificación de audio/dictado y pruebas prolongadas de persistencia y funcionamiento offline. No se debe publicar como producto final hasta completar esas verificaciones.
