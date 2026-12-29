(function () {
  const course = window.DeSanCourse;
  const $ = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const speechAvailable = Boolean(window.DeSanTTS?.speak) ||
    ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window);
  const playFeedbackSound = correct => {
    const AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext)return;let context;
    try{context=new AudioContext();const notes=correct?[659.25,783.99,987.77]:[220];
      notes.forEach((frequency,index)=>{const oscillator=context.createOscillator(),gain=context.createGain(),start=context.currentTime+index*.085;
        oscillator.type='sine';oscillator.frequency.setValueAtTime(frequency,start);gain.gain.setValueAtTime(.0001,start);
        gain.gain.exponentialRampToValueAtTime(correct?.035:.025,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+.12);
        oscillator.connect(gain);gain.connect(context.destination);oscillator.start(start);oscillator.stop(start+.13);});
      window.setTimeout(()=>context.close().catch(()=>{}),correct?430:180);
    }catch(_){if(context)context.close().catch(()=>{});}
  };
  const speakText = (text, lang = 'de-DE') => {
    const spoken = String(text || '').trim();
    if (!speechAvailable || !spoken) return;
    if (window.DeSanTTS?.speak) {
      window.DeSanTTS.speak({ text: spoken, lang, rate: lang === 'de-DE' ? 0.88 : 0.94 })
        .catch(error => window.dispatchEvent(new CustomEvent('desan:audio-error', { detail: error.message })));
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(spoken);
    utterance.lang = lang; utterance.rate = lang === 'de-DE' ? 0.88 : 0.94;
    window.speechSynthesis.speak(utterance);
  };
  const speakGerman = text => speakText(text, 'de-DE');
  const LETTER_NAMES = {A:'Ah',B:'Beh',C:'Tseh',D:'Deh',E:'Eh',F:'Eff',G:'Geh',H:'Hah',I:'Ih',J:'Jott',K:'Kah',L:'Ell',M:'Emm',N:'Enn',O:'Oh',P:'Peh',Q:'Kuh',R:'Err',S:'Ess',T:'Teh',U:'Uh',V:'Fau',W:'Weh',X:'Iks',Y:'Ypsilon',Z:'Zett',Ä:'Äh',Ö:'Öh',Ü:'Üh','ẞ':'Eszett','ß':'Eszett',SS:'Eszett'};
  const speakLetter = letter => speakGerman(LETTER_NAMES[String(letter).toLocaleUpperCase('de-DE')] || letter);
  const speakOption = (question, choice, index) => {
    const upper = String(choice).toLocaleUpperCase('de-DE');
    const isSingleLetter = /^[A-ZÄÖÜẞß]$/u.test(String(choice).trim());
    const spoken = question.aAudio?.[index] || LETTER_NAMES[upper] || choice;
    const germanPattern = /[äöüß]|\b(ich|du|der|die|das|und|ist|bin|habe|haben|heiße|heißt|kommen|komme|wo|wie|bitte|danke|wasser|straße|müde|schön|deutsch|schule|buch|haus|jott|zett|tseh|we[h]?|fau|ess|beh|tse[t]?)\b/i;
    const lang = question.aLang || (isSingleLetter || LETTER_NAMES[upper] ? 'de-DE' : germanPattern.test(String(choice)) ? 'de-DE' : 'es-ES');
    speakText(spoken, lang);
  };
  const createEagleMascot = (message, mood = 'calm') => {
    const wrap = $('div', 'desan-eagle-guide ' + (mood === 'happy' ? 'is-happy' : mood === 'thinking' ? 'is-thinking' : ''));
    const avatar = $('div', 'desan-eagle-avatar');
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox','0 0 120 120'); svg.setAttribute('role','img'); svg.setAttribute('aria-label','Eddi, el águila guía de DeSan');
    const shape=(tag,attrs)=>{const el=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));svg.append(el);};
    shape('ellipse',{cx:60,cy:77,rx:34,ry:31,fill:'#8d4d2d'});
    shape('path',{d:'M34 74 Q8 58 17 39 Q39 44 48 63 M86 74 Q112 58 103 39 Q81 44 72 63',fill:'#6f3927',stroke:'#512719','stroke-width':3,'stroke-linejoin':'round'});
    shape('ellipse',{cx:60,cy:47,rx:31,ry:34,fill:'#f4eee1',stroke:'#d7c8ac','stroke-width':2});
    shape('path',{d:'M34 32 Q40 8 60 12 Q80 8 86 32 Q73 25 60 27 Q47 25 34 32',fill:'#8d4d2d'});
    shape('ellipse',{cx:49,cy:47,rx:4.5,ry:6,fill:'#252a34'});shape('ellipse',{cx:71,cy:47,rx:4.5,ry:6,fill:'#252a34'});
    shape('circle',{cx:50.5,cy:45,r:1.4,fill:'#fff'});shape('circle',{cx:72.5,cy:45,r:1.4,fill:'#fff'});
    shape('path',{d:'M53 58 L60 68 L67 58 Q60 61 53 58',fill:'#e6a72e',stroke:'#bd781d','stroke-width':2,'stroke-linejoin':'round'});
    shape('path',{d:'M37 82 Q60 94 83 82 L78 96 Q60 105 42 96 Z',fill:'#c73c3c'});
    shape('path',{d:'M52 94 L60 106 L68 94',fill:'#f4eee1'});
    avatar.append(svg);
    const copy=$('div','desan-eagle-copy');copy.append($('div','desan-eagle-name','EDDI · TU ÁGUILA GUÍA'),$('p','desan-eagle-message',message));
    wrap.append(avatar,copy);return wrap;
  };
  const button = (label, cls, action, ariaLabel) => {
    const node = $('button', cls, label);
    node.type = 'button';
    if (ariaLabel) node.setAttribute('aria-label', ariaLabel);
    node.addEventListener('click', action);
    return node;
  };
  function renderCourse(root, appState, save, onLevelPassed = null) {
    let progress = course.normalizeUnitProgress(appState.courseProgress || {});
    let session = null;
    const draw = () => {
      root.replaceChildren();
      const wrap = $('div', 'learning-route-shell space-y-5');
      const completedLevels = course.LEVELS.filter(level => progress.passed[level.id]).length;
      const currentLevel = course.LEVELS.find(level => course.isLevelUnlocked(level.id, progress) && !progress.passed[level.id]) || course.LEVELS[course.LEVELS.length - 1];
      const levelIndex = course.LEVELS.findIndex(level => level.id === currentLevel.id);
      const unitDone = progress.units[currentLevel.id] || [];
      const unitsComplete = course.areUnitsComplete(currentLevel.id, progress);
      const attempts = progress.attempts[currentLevel.id] || [];
      const lastAttempt = attempts[attempts.length - 1];

      const heading = $('section', 'route-heading space-y-2');
      heading.append($('div', 'route-eyebrow', 'TU CURSO DE ALEMÁN'));
      heading.append($('h2', 'font-de font-extrabold text-3xl sm:text-4xl tracking-tight', 'Tu camino'));
      heading.append($('p', 'text-sm text-muted leading-relaxed', 'Una lección a la vez. Completa cada paso y el siguiente se abrirá automáticamente.'));
      const stats = $('div', 'route-summary');
      stats.append($('span', 'route-summary-count', completedLevels + ' / ' + course.LEVELS.length + ' etapas'));
      stats.append($('span', 'route-summary-xp', '★ ' + (appState.courseXP || 0) + ' XP'));
      heading.append(stats);
      wrap.append(heading);

      const levelCard = $('section', 'route-level-card');
      const levelTop = $('div', 'flex items-center justify-between gap-3');
      const levelIdentity = $('div', 'min-w-0');
      levelIdentity.append($('div', 'route-eyebrow', 'ETAPA ' + (levelIndex + 1) + ' DE ' + course.LEVELS.length));
      levelIdentity.append($('h3', 'font-de font-extrabold text-2xl mt-1', currentLevel.name));
      levelTop.append(levelIdentity, $('span', 'route-level-code', currentLevel.id.replace('_', ' ')));
      levelCard.append(levelTop);
      levelCard.append($('p', 'text-sm text-muted mt-2', currentLevel.goal));
      const progressTrack = $('div', 'route-progress-track mt-4');
      const progressFill = $('div', 'route-progress-fill');
      progressFill.style.width = (unitDone.filter(Boolean).length / currentLevel.units.length * 100) + '%';
      progressTrack.append(progressFill);
      levelCard.append(progressTrack);
      levelCard.append($('div', 'text-xs text-muted mt-2', unitDone.filter(Boolean).length + ' de ' + currentLevel.units.length + ' lecciones completadas'));
      wrap.append(levelCard);

      const routeTitle = $('div', 'flex items-center justify-between gap-3 pt-2');
      routeTitle.append($('h3', 'font-bold text-lg', 'Sigue la ruta'));
      routeTitle.append($('span', 'text-xs text-muted', 'Desbloqueo paso a paso'));
      wrap.append(routeTitle);

      const path = $('div', 'learning-path');
      currentLevel.units.forEach((unit, i) => {
        const done = Boolean(unitDone[i]);
        const unlocked = course.isUnitUnlocked(currentLevel.id, i, progress);
        const isCurrent = !done && unlocked;
        const row = $('div', 'path-row');
        const nodeWrap = $('div', 'path-node-wrap');
        const node = button('', 'path-node ' + (done ? 'is-complete' : isCurrent ? 'is-current' : 'is-locked'), () => startUnit(currentLevel.id, i), (done ? 'Repasar' : 'Empezar') + ' lección ' + (i + 1) + ': ' + unit);
        node.disabled = !unlocked;
        if (isCurrent) node.setAttribute('aria-current', 'step');
        node.append($('span', 'path-node-icon', done ? '✓' : isCurrent ? '▶' : '🔒'));
        nodeWrap.append(node);
        nodeWrap.append($('div', 'path-node-label ' + (isCurrent ? 'is-current-label' : ''), unit));
        nodeWrap.append($('div', 'path-node-status', done ? 'COMPLETADA' : isCurrent ? 'SIGUIENTE LECCIÓN' : 'BLOQUEADA'));
        nodeWrap.style.transform = 'translateX(' + (i % 2 === 0 ? '-42px' : '42px') + ')';
        row.append(nodeWrap);
        path.append(row);
      });
      wrap.append(path);

      const examCard = $('section', 'route-exam-card');
      const examIcon = $('div', 'route-exam-icon', unitsComplete ? '🏆' : '🔒');
      const examCopy = $('div', 'min-w-0 flex-1');
      examCopy.append($('div', 'font-bold', 'Evaluación de etapa'));
      examCopy.append($('p', 'text-xs text-muted mt-1', unitsComplete ? 'Has completado las lecciones. Demuestra lo que aprendiste.' : 'Se desbloquea al completar las cuatro lecciones.'));
      examCard.append(examIcon, examCopy);
      const examButton = button(unitsComplete ? 'Empezar' : 'Bloqueada', unitsComplete ? 'btn-primary px-4 py-3 text-xs shrink-0' : 'btn-ghost px-4 py-3 text-xs shrink-0 opacity-60', () => {
        if (!unitsComplete) return;
        session = { level: currentLevel.id, index: 0, questions: course.shuffleAssessment(course.EXAMS[currentLevel.id]), answers: Array(course.EXAMS[currentLevel.id].length).fill(null) };
        drawExam();
      });
      examButton.disabled = !unitsComplete;
      examCard.append(examButton);
      wrap.append(examCard);

      if (lastAttempt) {
        wrap.append($('p', 'text-xs text-muted text-center', 'Última evaluación: ' + lastAttempt.score + '% · ' + (lastAttempt.passed ? 'Etapa superada' : 'Sigue practicando')));
      }
      if (progress.passed.C2) {
        wrap.append($('section', 'route-finish-card', '¡Has completado el recorrido DeSan! Has llegado al final del nivel C2.'));
      }
      wrap.append($('p', 'text-xs text-muted text-center leading-relaxed', 'No tienes que elegir qué estudiar: sigue el camino de arriba hacia abajo. Cada lección prepara la siguiente.'));
      root.append(wrap);
    };
    const startUnit = (levelId, unitIndex) => {
      if (!course.isUnitUnlocked(levelId, unitIndex, progress)) return;
      const questions = course.shuffleAssessment(course.UNIT_LESSONS[levelId][unitIndex].quiz);
      session = {
        type: 'unit', level: levelId, unitIndex, questionIndex: 0,
        questions, answers: Array(questions.length).fill(null),
        hintVisible: false, buildState: null, streak: 0, intro: true
      };
      drawUnit();
    };
    const visualForChoice = value => {
      const text = String(value || '').toLocaleLowerCase('de-DE');
      const visuals = [
        [/wasser|water|trinken|regen|wasser/,'💧'],[/haus|wohnung|zimmer|wohnen/,'🏠'],[/bahn|zug|bahnhof|gleis|bus|verkehr/,'🚆'],
        [/hotel|rezeption|buchung|unterkunft/,'🏨'],[/essen|brot|apfel|restaurant|küche|mahlzeit/,'🍎'],[/familie|vater|mutter|bruder|schwester/,'👨‍👩‍👧‍👦'],
        [/buch|lesen|text|schrift|brief/,'📖'],[/schule|studium|universität|vorlesung/,'🎓'],[/arzt|krank|gesund|schmerz|apotheke/,'🩺'],
        [/arbeit|beruf|büro|bewerbung|kollege/,'💼'],[/reise|flug|urlaub|tourismus|stadt/,'🧳'],[/zeit|uhr|montag|morgen|gestern/,'⏰'],
        [/sprechen|sagen|dialog|frage|antwort/,'💬'],[/geld|kosten|preis|rechnung|kaufen/,'🛍️'],[/straße|links|rechts|weg|karte/,'🗺️'],
        [/freund|hallo|name|person|mensch/,'👋'],[/sonne|wetter|warm|kalt/,'☀️']
      ];
      return visuals.find(([pattern])=>pattern.test(text))?.[1] || '✨';
    };
    const normalizePhrase = value => String(value || '')
      .toLocaleLowerCase('de-DE').replace(/[.,!?;:¿¡]/g, '').replace(/\s+/g, ' ').trim();
    const drawUnit = () => {
      root.replaceChildren();
      const lesson = course.UNIT_LESSONS[session.level][session.unitIndex];
      const extension = course.LESSON_EXTENSIONS?.[session.level]?.[session.unitIndex];
      const questions = session.questions;
      const qi = session.questionIndex;
      const q = questions[qi];
      const answer = session.answers[qi];
      if (session.intro) {
        const intro = $('section', 'card-panel max-w-3xl mx-auto p-5 sm:p-7 space-y-5 lesson-intro');
        const levelIndex = course.LEVELS.findIndex(item => item.id === session.level);
        intro.append($('div', 'route-eyebrow', 'ETAPA ' + (levelIndex + 1) + ' · LECCIÓN ' + (session.unitIndex + 1) + ' DE 4'));
        intro.append($('h2', 'font-de font-extrabold text-3xl leading-tight', lesson.title));
        intro.append($('p', 'text-sm text-muted leading-relaxed', lesson.objective));
        intro.append(createEagleMascot('¡Hallo! Soy Eddi. Te acompañaré paso a paso: escucha, observa y prueba sin miedo.'));
        const guide = $('div', 'lesson-guide-card');
        guide.append($('div', 'text-xs font-bold tracking-widest text-gold', 'HOY VAS A APRENDER'));
        guide.append($('p', 'text-sm leading-relaxed', lesson.explain || 'Aprenderás con ejemplos sencillos y práctica guiada.'));
        intro.append(guide);
        if (lesson.examples?.length) {
          const examples = $('section', 'space-y-2');
          examples.append($('div', 'text-xs font-bold tracking-widest text-muted', 'MIRA Y ESCUCHA ESTOS EJEMPLOS'));
          lesson.examples.slice(0, 3).forEach(([de, es]) => {
            const item = $('div', 'lesson-example-row');
            const copy = $('div', 'min-w-0');
            copy.append($('div', 'font-de font-bold', de), $('div', 'text-xs text-muted mt-1', es));
            const play = button('🔊', 'btn-ghost px-3 py-2', () => speakGerman(de), 'Escuchar ' + de);
            play.disabled = !speechAvailable;
            item.append(copy, play); examples.append(item);
          });
          intro.append(examples);
        }
        if (Array.isArray(lesson.alphabet) && lesson.alphabet.length) {
          const alphabet = $('section', 'space-y-2');
          alphabet.append($('div', 'text-xs font-bold tracking-widest text-muted', 'ESCUCHA LAS LETRAS'));
          alphabet.append($('p', 'text-xs text-muted', 'Pulsa una letra para escuchar su nombre en alemán.'));
          const grid = $('div', 'grid grid-cols-5 sm:grid-cols-7 gap-2');
          lesson.alphabet.forEach(([letter, ipa]) => {
            const tile = button('', 'rounded-xl border border-borderc bg-surface2/70 p-2 min-h-14 flex flex-col items-center justify-center gap-1', () => speakLetter(letter), 'Escuchar letra ' + letter);
            tile.append($('span', 'font-de text-lg font-extrabold', letter), $('span', 'text-[10px] text-muted', ipa));
            tile.disabled = !speechAvailable; grid.append(tile);
          });
          alphabet.append(grid); intro.append(alphabet);
        }
        if (extension) {
          const details = $('details', 'rounded-2xl border border-sky-400/20 bg-sky-400/5 p-4 space-y-3');
          details.append($('summary', 'cursor-pointer font-bold text-sm', 'Explorar la situación real (opcional)'));
          if (extension.vocabulary?.length) {
            details.append($('div', 'text-xs font-bold tracking-widest text-muted', 'PALABRAS ÚTILES'));
            const vocab = $('div', 'grid grid-cols-2 sm:grid-cols-4 gap-2');
            extension.vocabulary.slice(0, 8).forEach(([de, es]) => {
              const item = $('div', 'rounded-xl bg-surface2 border border-borderc p-2');
              item.append($('div', 'font-de font-bold text-sm', de), $('div', 'text-xs text-muted mt-1', es));
              const play = button('🔊', 'text-xs text-gold mt-1', () => speakGerman(de), 'Escuchar ' + de);
              play.disabled = !speechAvailable; item.append(play); vocab.append(item);
            });
            details.append(vocab);
          }
          if (extension.dialogue?.length) {
            details.append($('div', 'text-xs font-bold tracking-widest text-muted', 'DIÁLOGO'));
            const dialogue = $('div', 'space-y-2');
            extension.dialogue.slice(0, 4).forEach(([speaker, line], index) => {
              const bubble = $('div', 'rounded-xl p-3 ' + (index % 2 ? 'bg-surface2 ml-4' : 'bg-gold/10 mr-4'));
              bubble.append($('div', 'text-[10px] font-bold text-muted mb-1', speaker));
              const row = $('div', 'flex items-start justify-between gap-2');
              row.append($('p', 'font-de text-sm leading-relaxed', line));
              const play = button('🔊', 'btn-ghost px-2 py-1 text-xs', () => speakGerman(line), 'Escuchar diálogo');
              play.disabled = !speechAvailable; row.append(play); bubble.append(row); dialogue.append(bubble);
            });
            details.append(dialogue);
          }
          if (extension.task) {
            details.append($('div', 'rounded-xl bg-surface2 border border-borderc p-3 space-y-1'));
            details.lastChild.append($('div', 'text-xs font-bold text-gold', 'TU MISIÓN'), $('p', 'text-sm leading-relaxed', extension.task));
            extension.selfCheck?.slice(0, 3).forEach(item => details.lastChild.append($('p', 'text-xs text-muted', '• ' + item)));
          }
          intro.append(details);
        }
        const steps = $('div', 'lesson-steps-grid');
        [['1','Aprende','Lee la explicación y escucha los ejemplos.'],['2','Practica','Resuelve retos cortos con pistas y correcciones.'],['3','Aprueba','Necesitas al menos 67 % para desbloquear el siguiente paso.']].forEach(([n,title,desc]) => {
          const item = $('div', 'lesson-step-card');
          item.append($('span', 'lesson-step-number', n), $('div', 'font-bold text-sm', title), $('p', 'text-xs text-muted mt-1', desc));
          steps.append(item);
        });
        intro.append(steps);
        intro.append(button('Empezar esta lección →', 'btn-primary w-full py-3.5', () => { session.intro = false; drawUnit(); }));
        intro.append(button('Volver a mi camino', 'btn-ghost w-full py-2', () => { session = null; draw(); }));
        root.append(intro);
        return;
      }
      const answerText = q.a[q.correct];
      const answerWords = answerText.trim().split(/\s+/).filter(Boolean);
      const mode = q.mode === 'build' && answerWords.length > 1 ? 'build' : q.audio ? 'listen' : q.mode === 'visual' ? 'visual' : 'choice';
      const panel = $('section', 'card-panel max-w-3xl mx-auto p-5 sm:p-7 space-y-4');
      const top = $('div', 'flex items-center justify-between gap-3');
      top.append(button('← Salir', 'text-xs text-muted', () => { session = null; draw(); }));
      top.append($('span', 'badge bg-gold/15 text-gold', session.level + ' · MISIÓN ' + (qi + 1) + '/' + questions.length));
      panel.append(top);
      const progressTrack = $('div', 'h-2 rounded-full bg-surface2 overflow-hidden');
      const progressFill = $('div', 'h-full bg-gold rounded-full transition-all');
      progressFill.style.width = ((qi + (answer !== null ? 1 : 0)) / questions.length * 100) + '%';
      progressTrack.append(progressFill);
      panel.append(progressTrack);
      const correctSoFar = session.answers.filter((value, index) => value !== null && value === questions[index].correct).length;
      const scoreLine = $('div', 'lesson-live-stats');
      scoreLine.append($('span', '', 'Pregunta ' + (qi + 1) + ' de ' + questions.length));
      scoreLine.append($('span', '', '✓ ' + correctSoFar + ' aciertos'));
      scoreLine.append($('span', '', '🔥 ' + session.streak + ' seguidos'));
      panel.append(scoreLine);
      panel.append($('div', 'text-xs font-semibold tracking-widest text-gold', mode === 'listen' ? 'RETO DE OÍDO' : mode === 'build' ? 'CONSTRUYE LA FRASE' : mode === 'visual' ? 'RETO VISUAL' : 'RETO RÁPIDO'));
      panel.append($('h2', 'font-de font-extrabold text-2xl leading-tight', lesson.title));
      panel.append($('p', 'text-sm text-muted', 'Objetivo: ' + lesson.objective));

      // La explicación y el contexto ya se presentaron en la introducción; aquí solo se practica.



      panel.append($('div', 'rounded-2xl bg-surface2/70 border border-borderc p-4 space-y-2'));
      const challenge = panel.lastChild;
      challenge.append($('div', 'text-xs text-muted', mode === 'listen'
        ? 'Escucha la expresión en alemán y elige la opción que corresponde.'
        : mode === 'build' ? 'Ordena las palabras para formar la respuesta correcta.'
        : 'Elige la opción que resuelve el reto.'));
      challenge.append($('h3', 'font-semibold text-lg leading-relaxed', q.q));
      const promptListen = button('🔊 Escuchar la pregunta', 'btn-ghost w-full py-2.5', () => speakText(q.promptAudio || q.q, q.promptLang || 'es-ES'), 'Escuchar la consigna en español');
      promptListen.disabled = !speechAvailable; challenge.append(promptListen);
      if (mode === 'listen') {
        const listen = button('🔊 Escuchar en alemán', 'btn-ghost w-full py-3', () => speakGerman(q.audio));
        listen.disabled = !speechAvailable;
        challenge.append(listen);
        if (!speechAvailable) challenge.append($('p', 'text-xs text-muted', 'El audio no está disponible en este dispositivo. Puedes continuar leyendo las opciones.'));
        challenge.append($('p', 'text-xs text-muted', 'Escucha primero; después selecciona la respuesta.'));
      }
      if (mode === 'build') {
        if (!session.buildState) {
          const distractor = q.a.find((value, index) => index !== q.correct) || '';
          const tokens = [...answerWords, ...distractor.trim().split(/\s+/).filter(Boolean).slice(0, 2)]
            .map((word, id) => ({ word, id }));
          for (let i = tokens.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [tokens[i], tokens[j]] = [tokens[j], tokens[i]];
          }
          session.buildState = { tokens, selected: [] };
        }
        const state = session.buildState;
        const assembled = $('div', 'min-h-14 rounded-xl border border-dashed border-gold/50 bg-gold/5 p-3 flex flex-wrap gap-2 items-center');
        if (!state.selected.length) assembled.append($('span', 'text-xs text-muted', 'Tu frase aparecerá aquí…'));
        state.selected.forEach(id => {
          const token = state.tokens.find(item => item.id === id);
          assembled.append(button(token.word + ' ×', 'rounded-lg bg-gold/15 text-gold px-3 py-2 text-sm', () => {
            state.selected = state.selected.filter(item => item !== id); drawUnit();
          }));
        });
        challenge.append(assembled);
        const bank = $('div', 'flex flex-wrap gap-2');
        state.tokens.forEach(token => {
          const used = state.selected.includes(token.id), tokenRow = $('div','flex items-center gap-1');
          const wordButton = button(token.word, 'rounded-xl border px-3 py-2.5 text-sm font-semibold ' + (used ? 'opacity-30 border-borderc' : 'border-borderc bg-surface2'), () => {
            if (used) return; state.selected.push(token.id); drawUnit();
          });
          wordButton.disabled = used;
          const audio=button('🔊','rounded-lg border border-borderc px-2 py-2.5 text-xs',()=>speakGerman(token.word),'Escuchar '+token.word);
          audio.disabled=!speechAvailable;tokenRow.append(wordButton,audio);bank.append(tokenRow);
        });
        challenge.append(bank);
        challenge.append(button('Borrar selección', 'text-xs text-muted underline', () => { state.selected = []; drawUnit(); }));
        challenge.append(button('Comprobar frase', 'btn-primary w-full py-3', () => {
          const phrase = state.selected.map(id => state.tokens.find(item => item.id === id).word).join(' ');
          const matched = q.a.findIndex(value => normalizePhrase(value) === normalizePhrase(phrase));
          session.answers[qi] = matched >= 0 ? matched : q.a.findIndex((_, index) => index !== q.correct);
          session.streak = session.answers[qi] === q.correct ? session.streak + 1 : 0;
          if (appState.soundEffects !== false) playFeedbackSound(session.answers[qi] === q.correct);
          drawUnit();
        }));
        challenge.lastChild.disabled = state.selected.length === 0 || answer !== null;
      } else {
        const options = $('div', mode === 'visual' ? 'grid grid-cols-2 sm:grid-cols-3 gap-3' : 'space-y-2');
        q.a.forEach((choice, i) => {
          const selected = answer === i;
          const visualContent = mode === 'visual' ? visualForChoice(choice) + '  ' + choice : choice;
          const optionRow=$('div','flex items-stretch gap-2');
          const option = button(visualContent, 'flex-1 min-w-0 w-full text-left p-3.5 rounded-xl border text-sm font-semibold ' +
            (mode === 'visual' ? 'min-h-24 flex flex-col items-center justify-center gap-2 text-center text-base ' : '') +
            (selected ? (i === q.correct ? 'border-emerald bg-emerald/10' : 'border-crimson bg-crimson/10') : 'border-borderc bg-surface2/50'), () => {
                if (session.answers[qi] !== null) return;
                session.answers[qi] = i; session.streak = i === q.correct ? session.streak + 1 : 0;
                if (appState.soundEffects !== false) playFeedbackSound(i === q.correct); drawUnit();
              });
          option.disabled=answer!==null;option.setAttribute('aria-pressed',String(selected));
          const optionAudio=button('🔊','option-audio rounded-xl border border-borderc bg-surface2/70 px-3 text-sm',()=>speakOption(q,choice,i),'Escuchar respuesta '+(i+1)+': '+choice);
          optionAudio.disabled=!speechAvailable;optionRow.append(option,optionAudio);options.append(optionRow);
        });
        challenge.append(options);
      }
      if (answer !== null) {
        const correct = answer === q.correct;
        const feedback = $('div', 'rounded-xl p-4 space-y-2 ' + (correct ? 'bg-emerald/10 border border-emerald/30' : 'bg-gold/10 border border-gold/30'));
        feedback.append($('div', 'font-bold text-sm ' + (correct ? 'text-emerald' : 'text-gold'), correct ? '¡Correcto! Buen trabajo.' : 'Casi. Así también se aprende.'));
        if (!correct) feedback.append($('p', 'text-sm font-semibold', 'Respuesta: ' + answerText));
        const correctAudio=button('🔊 Escuchar la respuesta correcta','btn-ghost px-3 py-2 text-xs',()=>speakOption(q,answerText,q.correct));
        correctAudio.disabled=!speechAvailable;feedback.append(correctAudio);
        feedback.append(createEagleMascot(correct?'Sehr gut! ¡Lo has conseguido! Cada acierto fortalece tu alemán.':'Kein Problem. Escucha la respuesta, fíjate en el detalle y vuelve a intentarlo.',correct?'happy':'thinking'));
        feedback.append($('p', 'text-xs leading-relaxed text-muted', q.why || 'Fíjate en el contexto y vuelve a intentarlo.'));
        if (correct && session.streak > 1) feedback.append($('p', 'text-xs font-semibold text-gold', '🔥 Racha de ' + session.streak + ' aciertos'));
        panel.append(feedback);
        panel.append(button(qi === questions.length - 1 ? 'Terminar misión' : 'Siguiente reto →', 'btn-primary w-full py-3', () => {
          if (qi < questions.length - 1) {
            session.questionIndex++; session.hintVisible = false; session.buildState = null; drawUnit(); return;
          }
          const ordered = Array(questions.length);
          questions.forEach((question, i) => { ordered[question.originalIndex] = question.optionMap[session.answers[i]]; });
          const result = course.evaluateUnit(session.level, session.unitIndex, ordered);
          if (result.passed && typeof window.markLearningActivity === 'function') window.markLearningActivity();
          const wasCompleted = Boolean(progress.units[session.level]?.[session.unitIndex]);
          progress = course.recordUnit(progress, result); appState.courseProgress = progress;
          let earnedXP = 0;
          if (result.passed && !wasCompleted) {
            earnedXP = result.correct * 5 + 10;
            appState.courseXP = (appState.courseXP || 0) + earnedXP;
          }
          const completedLevel = session.level;
          const completedUnit = session.unitIndex;
          save(); session = null; drawUnitResult(result, lesson, earnedXP, completedLevel, completedUnit);
        }));
      } else {
        const hint = button(session.hintVisible ? 'Ocultar pista' : 'Necesito una pista', 'text-xs text-muted underline underline-offset-4', () => {
          session.hintVisible = !session.hintVisible; drawUnit();
        });
        panel.append(hint);
        if (session.hintVisible) panel.append($('p', 'rounded-xl bg-gold/5 border border-gold/20 p-3 text-xs leading-relaxed text-muted', q.why || 'Lee de nuevo la frase y busca la pista gramatical.'));
      }
      if (extension?.dialogue?.length && qi === questions.length - 1) {
        const audioNote = $('p', 'text-xs text-muted', 'Al terminar podrás escuchar un diálogo de esta situación y practicarlo en voz alta.');
        panel.append(audioNote);
      }
      root.append(panel);
    };
    const drawUnitResult = (result, lesson, earnedXP = 0, levelId, unitIndex) => {
      root.replaceChildren();
      const wrap = $('div', 'max-w-3xl mx-auto space-y-4');
      const summary = $('section', 'card-panel p-6 text-center space-y-3');
      summary.setAttribute('role', 'status'); summary.setAttribute('aria-live', 'polite');
      summary.append(createEagleMascot(result.passed?'Wunderbar! Has completado esta misión. ¡A por el siguiente reto!':'Buen intento. Los errores también forman parte del aprendizaje.',result.passed?'happy':'thinking'));
      summary.append($('div', 'text-4xl', result.passed ? '🏆' : '✨'));
      summary.append($('h2', 'font-de font-bold text-2xl', result.passed ? '¡Misión completada!' : '¡Buen intento!'));
      summary.append($('div', 'font-extrabold text-3xl', result.score + '%'));
      summary.append($('p', 'text-sm text-muted', result.correct + ' de ' + result.total + ' retos correctos.'));
      if (earnedXP) summary.append($('div', 'badge bg-gold/15 text-gold', '★ +' + earnedXP + ' XP DeSan'));
      summary.append($('p', 'text-sm', result.passed ? '¡Aprobaste esta lección! El siguiente paso ya está disponible.' : 'Todavía no está aprobada. Revisa las correcciones y vuelve a intentarlo. Necesitas 67 % o más.'));
      if (result.passed) summary.append($('p', 'text-xs text-muted', 'Objetivo conseguido: ya puedes continuar sin saltarte ninguna base.'));
      wrap.append(summary);
      const review = $('section', 'card-panel p-5 space-y-3');
      review.append($('h3', 'font-bold', 'Lo que acabas de aprender'));
      result.feedback.forEach((item, i) => {
        const row = $('div', 'border-b border-borderc pb-3');
        row.append($('div', 'text-sm font-semibold', (i + 1) + '. ' + item.expected));
        row.append($('p', 'text-xs text-muted mt-1', item.why));
        review.append(row);
      });
      wrap.append(review);
      if (result.passed) {
        const nextIndex = unitIndex + 1;
        if (nextIndex < course.UNIT_LESSONS[levelId].length) {
          wrap.append(button('Continuar automáticamente · Siguiente unidad →', 'btn-primary w-full py-3', () => startUnit(levelId, nextIndex)));
        } else {
          wrap.append(button('Ir a la evaluación del nivel →', 'btn-primary w-full py-3', () => {
            const questions = course.EXAMS[levelId];
            session = { level: levelId, index: 0, questions: course.shuffleAssessment(questions), answers: Array(questions.length).fill(null) };
            drawExam();
          }));
        }
      } else {
        wrap.append(button('Reintentar misión', 'btn-primary w-full py-3', () => startUnit(levelId, unitIndex)));
      }
      wrap.append(button('Ver mi ruta de aprendizaje', 'btn-ghost w-full py-3', draw));
      root.append(wrap);
    };
    const drawExam = () => {
      root.replaceChildren();
      const questions = session.questions;
      const q = questions[session.index];
      const panel = $('section', 'card-panel max-w-3xl mx-auto p-5 sm:p-7 space-y-4');
      panel.append(button('← Volver al curso', 'text-xs text-muted', () => { session = null; draw(); }));
      panel.append($('div', 'badge bg-gold/15 text-gold', session.level + ' · Evaluación'));
      panel.append($('div', 'text-xs text-muted', 'Pregunta ' + (session.index + 1) + ' de ' + questions.length));
      const track = $('div', 'h-1.5 rounded-full bg-surface2 overflow-hidden');
      const fill = $('div', 'h-full bg-gold rounded-full');
      fill.style.width = ((session.index + 1) / questions.length * 100) + '%';
      track.append(fill); panel.append(track);
      panel.append($('div', 'text-xs text-muted', q.skill), $('h2', 'font-de font-bold text-xl leading-relaxed', q.q));
      const examPromptAudio=button('🔊 Escuchar la pregunta','btn-ghost w-full py-2.5',()=>speakText(q.promptAudio||q.q,q.promptLang||'es-ES'));
      examPromptAudio.disabled=!speechAvailable;panel.append(examPromptAudio);
      q.a.forEach((answer,i)=>{
        const row=$('div','flex items-stretch gap-2');
        const option=button(String.fromCharCode(65+i)+'. '+answer,'flex-1 min-w-0 w-full text-left p-4 rounded-xl border text-sm '+(session.answers[session.index]===i?'border-gold bg-gold/10':'border-borderc bg-surface2/50'),()=>{session.answers[session.index]=i;drawExam();});
        option.setAttribute('aria-pressed',String(session.answers[session.index]===i));
        const optionAudio=button('🔊','option-audio rounded-xl border border-borderc bg-surface2/70 px-3 text-sm',()=>speakOption(q,answer,i),'Escuchar respuesta '+(i+1));
        optionAudio.disabled=!speechAvailable;row.append(option,optionAudio);panel.append(row);
      });
      const controls = $('div', 'flex justify-between gap-3 pt-2');
      const back = button('Anterior', 'btn-ghost px-4 py-2.5 text-xs', () => { session.index--; drawExam(); });
      back.disabled = session.index === 0;
      controls.append(back);
      const next = button(session.index === questions.length - 1 ? 'Entregar evaluación' : 'Siguiente', 'btn-primary px-5 py-2.5 text-xs', () => {
        if (session.answers[session.index] === null) return;
        if (session.index < questions.length - 1) { session.index++; drawExam(); return; }
        const orderedAnswers = Array(questions.length);
        questions.forEach((question, i) => { orderedAnswers[question.originalIndex] = question.optionMap[session.answers[i]]; });
        const result = course.evaluateExam(session.level, orderedAnswers);
        if (typeof window.markLearningActivity === 'function') window.markLearningActivity();
        const wasPassed = Boolean(progress.passed[result.level]);
        progress = course.recordExam(progress, result);
        let earnedXP = 0;
        if (result.passed && !wasPassed) {
          earnedXP = result.correct * 5 + 20;
          appState.courseXP = (appState.courseXP || 0) + earnedXP;
        }
        appState.courseProgress = progress; save();
        if (result.passed && typeof onLevelPassed === 'function') onLevelPassed(result.level);
        session = null; drawResult(result, earnedXP);
      });
      next.disabled = session.answers[session.index] === null;
      controls.append(next); panel.append(controls);
      root.append(panel);
    };
    const drawResult = (result, earnedXP = 0) => {
      root.replaceChildren();
      const wrap = $('div', 'max-w-3xl mx-auto space-y-5');
      const summary = $('section', 'card-panel p-6 sm:p-8 text-center space-y-3');
      summary.append($('div', 'text-4xl', result.passed ? '✓' : '↻'));
      summary.append($('div', 'badge ' + (result.passed ? 'bg-emerald/15 text-emerald' : 'bg-crimson/15 text-crimson'), result.passed ? 'Nivel aprobado' : 'Aún no aprobado'));
      summary.append($('h2', 'font-de font-extrabold text-3xl', result.score + '%'));
      summary.append($('p', 'text-sm text-muted', result.correct + ' de ' + result.total + ' respuestas correctas. Se requiere ' + course.PASS_THRESHOLD + '%.'));
      summary.append($('p', 'text-sm', result.passed ? (result.level === 'C2' ? 'Has completado los niveles de DeSan.' : '¡Aprobaste! El siguiente nivel ya está desbloqueado.') : 'El siguiente nivel sigue bloqueado. Revisa las explicaciones y vuelve a intentarlo.'));
      if (earnedXP) summary.append($('div', 'badge bg-gold/15 text-gold', '★ +' + earnedXP + ' XP DeSan'));
      wrap.append(summary);
      const review = $('section', 'card-panel p-5 space-y-3');
      review.append($('h3', 'font-bold', 'Revisión de respuestas'));
      result.feedback.forEach(item => {
        const row = $('div', 'border-b border-borderc pb-3');
        row.append($('div', 'text-xs ' + (item.correct ? 'text-emerald' : 'text-crimson'), (item.correct ? 'Correcta' : 'Revisar') + ' · ' + item.skill));
        row.append($('div', 'text-sm font-semibold mt-1', item.expected));
        row.append($('p', 'text-xs text-muted mt-1', item.why));
        review.append(row);
      });
      wrap.append(review);
      if (result.passed) {
        const levelIndex = course.LEVELS.findIndex(level => level.id === result.level);
        const nextLevel = course.LEVELS[levelIndex + 1];
        if (nextLevel) {
          wrap.append(button('¡Siguiente nivel! Empezar ' + nextLevel.id + ' →', 'btn-primary w-full py-3', () => startUnit(nextLevel.id, 0)));
        } else {
          wrap.append(button('¡Curso completado! Ver mi recorrido', 'btn-primary w-full py-3', draw));
        }
      } else {
        wrap.append(button('Volver a practicar este nivel', 'btn-primary w-full py-3', draw));
      }
      wrap.append(button('Volver a la ruta', 'btn-ghost w-full py-3', draw));
      root.append(wrap);
    };
    draw();
  }
  window.renderDeSanCourse = renderCourse;
})();