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
  const speakGerman = (text) => {
    if (!speechAvailable) return;
    if (window.DeSanTTS?.speak) {
      window.DeSanTTS.speak({ text, lang: 'de-DE', rate: 0.88 })
        .catch(error => window.dispatchEvent(new CustomEvent('desan:audio-error', { detail: error.message })));
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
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
    let showAllLevels = false;
    const draw = () => {
      root.replaceChildren();
      const wrap = $('div', 'space-y-5');
      const hero = $('section', 'card-panel p-5 sm:p-7 space-y-3');
      hero.append($('div', 'badge bg-gold/15 text-gold border border-gold/30', 'Tu aventura con el alemán'));
      hero.append($('h2', 'font-de font-extrabold text-2xl sm:text-3xl', '¡Vamos paso a paso!'));
      hero.append($('p', 'text-sm text-muted leading-relaxed', 'Aprende con lecciones cortas, escucha cómo suenan las palabras y practica jugando. Empiezas por lo más sencillo y avanzas cuando estés preparado.'));
      const completed = course.LEVELS.filter(level => progress.passed[level.id]).length;
      hero.append($('div', 'text-xs text-muted', completed + ' de 6 niveles aprobados'));
      hero.append($('div', 'badge bg-gold/15 text-gold border border-gold/30', '★ ' + (appState.courseXP || 0) + ' puntos DeSan'));
      const track = $('div', 'h-2 rounded-full bg-surface2 overflow-hidden');
      const fill = $('div', 'h-full bg-emerald rounded-full');
      fill.style.width = (completed / 6 * 100) + '%';
      track.append(fill); hero.append(track); wrap.append(hero);
      const currentLevel = course.LEVELS.find(level => course.isLevelUnlocked(level.id, progress) && !progress.passed[level.id]) || course.LEVELS[course.LEVELS.length - 1];
      wrap.append(button(showAllLevels ? 'Ocultar otros niveles' : 'Ver todos los niveles', 'text-xs text-muted underline underline-offset-4 justify-self-center', () => { showAllLevels = !showAllLevels; draw(); }));
      const levelsToShow = showAllLevels ? course.LEVELS : [currentLevel];
      levelsToShow.forEach(level => {
        const index = course.LEVELS.findIndex(item => item.id === level.id);
        const unlocked = course.isLevelUnlocked(level.id, progress);
        const passed = progress.passed[level.id];
        const attempts = progress.attempts[level.id] || [];
        const unitDone = progress.units[level.id];
        const unitsComplete = course.areUnitsComplete(level.id, progress);
        const card = $('section', 'card-panel p-4 sm:p-5 space-y-3');
        if (!unlocked) card.style.opacity = '.62';
        const head = $('div', 'flex items-start justify-between gap-3');
        const info = $('div');
        info.append($('div', 'text-xs font-mono text-gold', 'NIVEL ' + (index + 1)));
        info.append($('h3', 'font-de font-bold text-xl', level.id + ' · ' + level.name));
        info.append($('p', 'text-sm text-muted mt-1', level.goal));
        head.append(info, $('span', 'badge ' + (passed ? 'bg-emerald/15 text-emerald' : unlocked ? 'bg-gold/15 text-gold' : 'bg-surface2 text-muted'), passed ? 'Aprobado' : unlocked ? 'Disponible' : 'Bloqueado'));
        card.append(head);
        const units = $('div', 'grid sm:grid-cols-1 gap-2');
        level.units.forEach((unit, i) => {
          const unitUnlocked = course.isUnitUnlocked(level.id, i, progress);
          const item = button('', 'card-soft p-3 text-left text-sm flex items-center justify-between gap-3', () => startUnit(level.id, i));
          const label = $('div');
          label.append($('div', 'text-xs text-muted', 'Unidad ' + (i + 1)), $('div', 'font-semibold mt-1', unit));
          item.append(label, $('span', 'text-xs ' + (unitDone[i] ? 'text-emerald' : unlocked ? 'text-gold' : 'text-muted'), unitDone[i] ? 'Completada ✓' : unitUnlocked ? 'Estudiar →' : 'Bloqueada'));
          item.disabled = !unitUnlocked;
          units.append(item);
        });
        card.append(units);
        const footer = $('div', 'flex flex-wrap items-center justify-between gap-2');
        const last = attempts[attempts.length - 1];
        footer.append($('span', 'text-xs text-muted', unitDone.filter(Boolean).length + '/4 unidades completadas · ' + (attempts.length ? 'Intentos de examen: ' + attempts.length + ' · Último: ' + last.score + '%' : course.EXAMS[level.id].length + ' preguntas finales')));
        footer.append(button(passed ? 'Repetir prueba' : 'Prueba final', unlocked && unitsComplete ? 'btn-primary px-4 py-2.5 text-xs' : 'btn-ghost px-4 py-2.5 text-xs opacity-50', () => {
          if (!unlocked || !unitsComplete) return;
          session = { level: level.id, index: 0, questions: course.shuffleAssessment(course.EXAMS[level.id]), answers: Array(course.EXAMS[level.id].length).fill(null) };
          drawExam();
        }));
        footer.lastChild.disabled = !unlocked || !unitsComplete;
        card.append(footer); wrap.append(card);
      });
      wrap.append($('p', 'text-xs text-muted leading-relaxed', 'Completa las cuatro unidades para habilitar la evaluación final. Las prácticas y evaluaciones son controles internos de progreso, no certificados oficiales. La evaluación integral deberá incluir escucha, habla, escritura e interacción además de lectura y gramática.'));
      root.append(wrap);
    };
    const startUnit = (levelId, unitIndex) => {
      if (!course.isLevelUnlocked(levelId, progress)) return;
      session = { type: 'unit', level: levelId, unitIndex, questionIndex: -1, questions: course.shuffleAssessment(course.UNIT_LESSONS[levelId][unitIndex].quiz), answers: [] };
      drawUnit();
    };
    const drawUnit = () => {
      root.replaceChildren();
      const lesson = course.UNIT_LESSONS[session.level][session.unitIndex];
      const questions = session.questions;
      const panel = $('section', 'card-panel max-w-3xl mx-auto p-5 sm:p-7 space-y-4');
      panel.append(button('← Volver al curso', 'text-xs text-muted', () => { session = null; draw(); }));
      panel.append($('div', 'badge bg-gold/15 text-gold', session.level + ' · Unidad ' + (session.unitIndex + 1)));
      panel.append($('h2', 'font-de font-bold text-2xl', lesson.title));
      panel.append($('p', 'text-sm text-muted', 'Hoy vas a aprender: ' + lesson.objective));
      const explanation = $('details', 'card-soft p-3');
      explanation.append($('summary', 'font-semibold text-sm cursor-pointer', 'Ver explicación sencilla'));
      explanation.append($('p', 'text-sm leading-relaxed whitespace-pre-line mt-3', lesson.explain));
      panel.append($('h3', 'font-bold', 'Palabras para aprender'));
      const extension = course.LESSON_EXTENSIONS?.[session.level]?.[session.unitIndex];
      if (extension?.vocabulary) {
        const vocabulary = $('div', 'grid sm:grid-cols-2 gap-2');
        extension.vocabulary.forEach(([word, meaning]) => {
          const row = $('div', 'card-soft p-3 flex items-center justify-between gap-2');
          const audio = button(speechAvailable ? '🔊' : '—', 'text-xs text-gold shrink-0', () => speakGerman(word), 'Escuchar pronunciación de ' + word);
          audio.disabled = !speechAvailable;
          row.append($('div', 'min-w-0', word), audio);
          row.append($('span', 'text-xs text-muted text-right', meaning));
          vocabulary.append(row);
        });
        panel.append(vocabulary);
      }
      panel.append($('h3', 'font-bold', 'Ejemplos'));
      lesson.examples.forEach(pair => {
        const example = $('div', 'card-soft p-3');
        const exampleText = $('div', 'font-semibold text-sm', pair[0]);
        const translation = $('div', 'text-xs text-muted mt-1', pair[1]);
        const exampleHead = $('div', 'flex items-center justify-between gap-2');
        const audioButton=button(speechAvailable?'🔊 Escuchar':'Audio no disponible','text-xs text-gold shrink-0',()=>speakGerman(pair[0]),'Escuchar pronunciación del ejemplo: '+pair[0]);
        audioButton.disabled=!speechAvailable;
        exampleHead.append(exampleText,audioButton);
        example.append(exampleHead, translation);
        panel.append(example);
      });
      if (extension?.dialogue) {
        const dialogueDetails = $('details', 'card-soft p-3');
        dialogueDetails.append($('summary', 'font-semibold text-sm cursor-pointer', 'Escuchar una conversación'));
        const dialogue = $('div', 'space-y-2 mt-3');
        extension.dialogue.forEach(([speaker, line]) => {
          const turn = $('div', 'card-soft p-3 flex items-start justify-between gap-2');
          const speakerLabel = $('div', 'min-w-0');
          speakerLabel.append($('span', 'text-xs text-gold block mb-1', speaker));
          turn.append(speakerLabel, $('p', 'text-sm leading-relaxed', line));
          const audio = button(speechAvailable ? '🔊' : '—', 'text-xs text-gold shrink-0', () => speakGerman(line), 'Escuchar diálogo: ' + line);
          audio.disabled = !speechAvailable;
          turn.append(audio);
          dialogue.append(turn);
        });
        dialogueDetails.append(dialogue);
        panel.append(dialogueDetails);
      }
      panel.append(explanation);
      if (extension?.task) {
        const task = $('details', 'card-soft p-4 space-y-2');
        task.append($('summary', 'font-semibold text-sm cursor-pointer', 'Reto opcional para practicar'));
        task.append($('h3', 'font-bold', 'Desafío comunicativo'), $('p', 'text-sm leading-relaxed', extension.task));
        (extension.selfCheck || []).forEach(item => task.append($('p', 'text-xs text-muted', '□ ' + item)));
        panel.append(task);
      }
      if (session.questionIndex < 0) {
        panel.append(button('Practicar esta unidad', 'btn-primary w-full py-3', () => { session.questionIndex = 0; session.answers = Array(questions.length).fill(null); drawUnit(); }));
      } else {
        const q = questions[session.questionIndex];
        panel.append($('div', 'text-xs text-muted', 'Práctica ' + (session.questionIndex + 1) + ' de ' + questions.length));
        const practiceTrack = $('div', 'h-1.5 rounded-full bg-surface2 overflow-hidden');
        const practiceFill = $('div', 'h-full bg-gold rounded-full transition-all');
        practiceFill.style.width = ((session.questionIndex + 1) / questions.length * 100) + '%';
        practiceTrack.append(practiceFill);
        panel.append(practiceTrack);
        panel.append($('h3', 'font-semibold text-lg', q.q));
        q.a.forEach((answer,i) => {
          const option = button(String.fromCharCode(65+i)+'. '+answer,'w-full text-left p-3 rounded-xl border text-sm '+(session.answers[session.questionIndex]===i?'border-gold bg-gold/10':'border-borderc bg-surface2/50'),()=>{
            session.answers[session.questionIndex]=i;drawUnit();
          });
          option.setAttribute('aria-pressed',String(session.answers[session.questionIndex]===i));
          panel.append(option);
        });
        if (session.answers[session.questionIndex] !== null) {
          const isCorrect = session.answers[session.questionIndex] === q.correct;
          const feedback = $('div', 'rounded-xl p-3 space-y-1 ' + (isCorrect ? 'bg-emerald/10 border border-emerald/30' : 'bg-gold/10 border border-gold/30'));
          feedback.append($('div', 'text-sm font-bold ' + (isCorrect ? 'text-emerald' : 'text-gold'), isCorrect ? '¡Muy bien!' : 'Casi. Aprende de este intento.'));
          feedback.append($('p', 'text-xs leading-relaxed text-muted', q.why || 'Vuelve a leer la frase y fíjate en el contexto.'));
          panel.append(feedback);
        }
        const next=button(session.questionIndex===questions.length-1?'Comprobar unidad':'Continuar','btn-primary w-full py-3',()=>{
          if(session.answers[session.questionIndex]===null)return;
          if(session.questionIndex<questions.length-1){session.questionIndex++;drawUnit();return;}
          const ordered=Array(questions.length);
          questions.forEach((question,i)=>{ordered[question.originalIndex]=question.optionMap[session.answers[i]];});
          const result=course.evaluateUnit(session.level,session.unitIndex,ordered);
          const wasCompleted = Boolean(progress.units[session.level]?.[session.unitIndex]);
          progress=course.recordUnit(progress,result);appState.courseProgress=progress;
          if (result.passed && !wasCompleted) appState.courseXP = (appState.courseXP || 0) + 10;
          save();
          session=null;drawUnitResult(result,lesson);
        });
        next.disabled=session.answers[session.questionIndex]===null;panel.append(next);
      }
      root.append(panel);
    };
    const drawUnitResult = (result,lesson) => {
      root.replaceChildren();
      const wrap=$('div','max-w-3xl mx-auto space-y-4');
      const summary=$('section','card-panel p-6 text-center space-y-3');summary.setAttribute('role','status');summary.setAttribute('aria-live','polite');
      summary.append($('h2','font-de font-bold text-2xl',result.passed?'Unidad completada':'Necesitas repasar'));
      summary.append($('div','font-extrabold text-3xl',result.score+'%'));
      summary.append($('p','text-sm text-muted',result.correct+' de '+result.total+' respuestas correctas. Necesitas al menos 67%.'));
      summary.append($('p','text-sm',result.passed?'La unidad queda registrada como completada.':'Repasa la explicación y vuelve a intentarlo. La unidad sigue pendiente.'));
      wrap.append(summary);
      const review=$('section','card-panel p-5 space-y-3');review.append($('h3','font-bold','Corrección'));
      result.feedback.forEach((f,i)=>{const row=$('div','border-b border-borderc pb-3');row.append($('div','text-sm font-semibold',String(i+1)+'. '+f.expected),$('p','text-xs text-muted mt-1',f.why));review.append(row);});
      wrap.append(review,button('Volver a las unidades','btn-primary w-full py-3',draw));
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
      q.a.forEach((answer, i) => {
        const option = button(String.fromCharCode(65 + i) + '. ' + answer, 'w-full text-left p-4 rounded-xl border text-sm ' + (session.answers[session.index] === i ? 'border-gold bg-gold/10' : 'border-borderc bg-surface2/50'), () => {
          session.answers[session.index] = i; drawExam();
        });
        option.setAttribute('aria-pressed', String(session.answers[session.index] === i));
        panel.append(option);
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
        progress = course.recordExam(progress, result);
        appState.courseProgress = progress; save();
        if (result.passed && typeof onLevelPassed === 'function') onLevelPassed(result.level);
        session = null; drawResult(result);
      });
      next.disabled = session.answers[session.index] === null;
      controls.append(next); panel.append(controls);
      root.append(panel);
    };
    const drawResult = result => {
      root.replaceChildren();
      const wrap = $('div', 'max-w-3xl mx-auto space-y-5');
      const summary = $('section', 'card-panel p-6 sm:p-8 text-center space-y-3');
      summary.append($('div', 'text-4xl', result.passed ? '✓' : '↻'));
      summary.append($('div', 'badge ' + (result.passed ? 'bg-emerald/15 text-emerald' : 'bg-crimson/15 text-crimson'), result.passed ? 'Nivel aprobado' : 'Aún no aprobado'));
      summary.append($('h2', 'font-de font-extrabold text-3xl', result.score + '%'));
      summary.append($('p', 'text-sm text-muted', result.correct + ' de ' + result.total + ' respuestas correctas. Se requiere ' + course.PASS_THRESHOLD + '%.'));
      summary.append($('p', 'text-sm', result.passed ? (result.level === 'C2' ? 'Has completado los niveles de DeSan.' : 'El siguiente nivel ya está desbloqueado.') : 'El siguiente nivel sigue bloqueado. Revisa las explicaciones y vuelve a intentarlo.'));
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
      wrap.append(review, button('Volver a la ruta', 'btn-primary w-full py-3', draw));
      root.append(wrap);
    };
    draw();
  }
  window.renderDeSanCourse = renderCourse;
})();