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

## DeSan 4.2 · Audio accesible y acompañamiento de Eddi

La rama `german-audio-mascot-v6` incorpora mejoras de interacción para que escuchar no sea una función limitada a los ejemplos:

- Cada consigna de práctica y evaluación tiene un control para escucharla; cada alternativa tiene su propio botón de audio y también se puede reproducir la respuesta correcta al revisar la explicación.
- La pronunciación de opciones distingue entre texto en español y contenido alemán, con etiquetas de voz y nombres de letras explícitos para el alfabeto.
- La primera lección presenta las 26 letras básicas y, por separado, Ä, Ö, Ü y ß. La ß se enseña como carácter ortográfico propio, no como una letra adicional del alfabeto básico.
- Eddi, un águila guía ilustrada creada para DeSan, acompaña la introducción, el feedback de aciertos/errores y el cierre de las misiones. Incluye movimiento moderado y respeta la preferencia del sistema por reducir animaciones.
- Los aciertos usan una breve secuencia sonora; las respuestas incorrectas reciben un tono distinto. El sonido se mantiene sujeto a la preferencia de efectos de la aplicación.

La voz depende del motor TTS y de los paquetes alemanes disponibles en el dispositivo. DeSan ofrece controles para escuchar, no reconocimiento automático ni puntuación de pronunciación. Esta versión no debe declararse validada en teléfonos físicos hasta completar las pruebas reales de instalación, reproducción de audio, navegación y persistencia.

## Nueva ruta pedagógica desde cero (v2)

La rama `pedagogical-v2` incorpora una etapa obligatoria **PRE-A1 · Desde cero**, anterior al nivel A1. Está diseñada para estudiantes que nunca han estudiado alemán:

1. **El alfabeto alemán:** reconocimiento de las 26 letras, nombre de cada letra, transcripción fonética y botones para escucharla.
2. **Vocales y sonidos básicos:** vocales, longitud vocálica y sonidos de J, W y H.
3. **Umlauts y ß:** reconocimiento y práctica de ä, ö, ü y Eszett.
4. **Lectura inicial:** combinaciones ei, ie, eu, äu, sch y primeras palabras.

Cada unidad presenta primero una explicación breve y ejemplos traducidos con audio reproducible; después propone una misión con retroalimentación inmediata y evaluación. Las unidades se desbloquean en orden y la evaluación de etapa debe aprobarse antes de A1. El mismo formato de explicación previa y ejemplos con audio se aplica al resto de las lecciones A1–C2.

La migración conserva el acceso de estudiantes que ya tenían progreso A1 o superior antes de esta ruta. Los nuevos estudiantes comienzan obligatoriamente en PRE-A1. La pronunciación de las letras y ejemplos se reproduce con el motor de texto a voz del dispositivo; la voz disponible depende de los paquetes de idioma instalados. Esta versión ofrece escucha y práctica guiada, pero no debe confundirse con reconocimiento automático de la pronunciación del estudiante.

## Motor pedagógico

La vista **Curso por niveles** establece una progresión secuencial A1 → A2 → B1 → B2 → C1 → C2. La ruta actual muestra el nivel y las unidades que corresponden al progreso del estudiante; la navegación mantiene el orden obligatorio. Las prácticas muestran retroalimentación inmediata y otorgan puntos DeSan al completar por primera vez cada unidad. Las explicaciones extensas, conversaciones y retos complementarios se mantienen plegados para reducir la carga inicial. La navegación principal prioriza Curso y Repaso; las herramientas complementarias quedan agrupadas aparte. El motor de evaluación exige un 80 % para aprobar y bloquea el nivel siguiente hasta registrar el aprobado del nivel previo. Cada nivel contiene cuatro lecciones con objetivos, explicación, ejemplos y práctica formativa. En A1 y A2 se incluyen vocabulario contextual traducido, diálogos situacionales con audio sintético y desafíos comunicativos guiados con listas de autoevaluación; estas tareas orales/escritas son prácticas guiadas y todavía no se califican automáticamente. Es obligatorio completar las cuatro unidades antes de habilitar el examen final. Cada práctica de unidad exige al menos un 67 % de respuestas correctas; el examen de nivel requiere al menos un 80 %. Esta primera capa es un control de progreso, no un examen oficial ni una certificación MCER; todavía requiere ampliar tareas auténticas de comprensión auditiva, expresión oral, mediación y escritura antes de considerarse una evaluación integral. Los ejemplos, palabras y diálogos usan el motor nativo de texto a voz de Android con locale `de-DE`; si no está disponible, se utiliza Web Speech como alternativa. Si el dispositivo no tiene datos de voz alemana instalados, DeSan solicita instalarlos. La calidad y variedad de voces dependen del motor de voz y de los paquetes instalados en Android.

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

El workflow **Android APK** ejecuta las pruebas, compila localmente Tailwind, prepara los recursos offline, compila el APK y realiza una prueba de arranque en un emulador Android. La interfaz no depende del CDN de Tailwind ni de Google Fonts para renderizarse; utiliza fuentes de sistema. El build instala el plugin nativo `@capacitor-community/text-to-speech` compatible con Capacitor 7. Cuando las pruebas y el arranque en emulador terminan correctamente, el workflow publica automáticamente el APK como una versión preliminar descargable en [GitHub Releases](https://github.com/Busmore/DeSan-App/releases). El archivo se llama `DeSan.apk`.

## Enfoque sin IA

DeSan no utiliza modelos generativos, claves API ni servicios de inteligencia artificial. El contenido didáctico, las explicaciones, las actividades y las correcciones de ejercicios se preparan mediante reglas y materiales estructurados dentro de la aplicación. La pronunciación se conserva mediante el motor de texto a voz de Android y Web Speech en navegadores compatibles. Las funciones de audio no requieren Gemini ni claves externas.

## Estado de calidad

Las pruebas automatizadas y el arranque en emulador son controles necesarios, pero no sustituyen la validación en teléfonos Android físicos, pruebas de accesibilidad, evaluación de contenidos por docentes de alemán, verificación de audio/dictado y pruebas prolongadas de persistencia y funcionamiento offline. No se debe publicar como producto final hasta completar esas verificaciones.


## Descarga pública

- **APK Android:** [Descargar DeSan desde GitHub Releases](https://github.com/Busmore/DeSan-App/releases).
- **Versión web instalable:** [Abrir DeSan](https://busmore.github.io/DeSan-App/).

El workflow Android publica el APK como una versión preliminar después de que las pruebas automatizadas, la compilación y el arranque en emulador hayan terminado correctamente. En la página de Releases, abre la versión más reciente y descarga `DeSan.apk`; en Android, abre el archivo y autoriza la instalación desde el navegador o gestor de archivos si el sistema lo solicita.

**Firma de esta distribución inicial:** el APK se firma con la clave de depuración temporal de GitHub Actions. Por eso, al instalar una actualización posterior firmada con otra clave, Android puede pedir desinstalar la versión anterior antes de instalar la nueva. Para actualizaciones permanentes sin desinstalar, se debe configurar una clave de lanzamiento privada y estable mediante GitHub Actions Secrets. No compartas esa clave ni la subas al repositorio.

El workflow `.github/workflows/deploy-pages.yml` prepara la versión web, ejecuta `npm test` y publica `www/` en GitHub Pages desde la rama `desan-android`. En **Settings → Pages**, selecciona **GitHub Actions** como fuente de publicación. El icono de la PWA y los iconos Android se generan desde el logotipo original `brand-mark.svg`; no se redibuja ni reemplaza.

## Lanzamiento firmado de producción

El workflow `.github/workflows/public-release.yml` puede generar un APK y un AAB firmados a partir de una etiqueta `vX.Y.Z` o de una ejecución manual. Para ello, configura estos cuatro GitHub Actions secrets:

- `ANDROID_KEYSTORE_BASE64`: archivo keystore codificado en Base64.
- `ANDROID_KEYSTORE_PASSWORD`: contraseña del keystore.
- `ANDROID_KEY_ALIAS`: alias de la clave.
- `ANDROID_KEY_PASSWORD`: contraseña de la clave.

La clave de firma es privada y debe conservarse con una copia de respaldo cifrada. No se debe subir al repositorio ni compartir por chat. Perderla puede impedir actualizar la aplicación publicada con la misma identidad de firma.

La distribución directa por GitHub es gratuita. La versión web también puede instalarse desde Chrome con **Instalar aplicación** o **Añadir a pantalla de inicio**.


## Revisión pedagógica 4.1

La rama `linear-pedagogy-v5` separa la enseñanza de la evaluación: la explicación, los ejemplos, el alfabeto y el contexto se presentan antes de empezar la práctica, y no vuelven a ocupar toda la pantalla con cada pregunta. El contexto adicional queda plegado para quien quiera explorarlo.

Las actividades ya no se asignan por la posición de la pregunta. Cada unidad declara un estímulo auditivo alemán (`audio`) y las actividades de construcción se marcan explícitamente (`mode: 'build'`). El audio reproduce el texto alemán indicado y no la traducción que aparece entre las respuestas. El resto utiliza selección de respuesta. Las pruebas comprueban que cada unidad tenga al menos un estímulo auditivo y que las actividades de construcción tengan respuestas de varias palabras.

La ruta se mantiene como curso guiado, con práctica de recuperación, retroalimentación inmediata y repaso espaciado. Esto no equivale a una validación docente ni a una certificación MCER. Para evaluar competencia A1 de forma integral también se necesitan tareas reales de comprensión auditiva, lectura, escritura e interacción oral, como describe el Goethe-Institut ([competencias A1](https://www.goethe.de/ins/de/en/m/uun/dln/da1.html)).
