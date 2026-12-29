(function () {
  const course = window.DeSanCourse;
  const $ = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (label, cls, action) => {
    const node = $('button', cls, label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  };
  function renderCourse(root, appState, save) {
    let progress = course.normalizeCourseProgress(appState.courseProgress || {});
    let session = null;
    const draw = () => {
      root.replaceChildren();
      const wrap = $('div', 'space-y-5');
      const hero = $('section', 'card-panel p-5 sm:p-7 space-y-3');
      hero.append($('div', 'badge bg-gold/15 text-gold border border-gold/30', 'Ruta de aprendizaje · MCER'));
      hero.append($('h2', 'font-de font-extrabold text-2xl sm:text-3xl', 'Un nivel cada vez.'));
      hero.append($('p', 'text-sm text-muted leading-relaxed', 'Avanza de A1 a C2. Cada evaluación comprueba los objetivos del nivel. Necesitas al menos ' + course.PASS_THRESHOLD + '% para aprobar; el nivel siguiente no se desbloquea antes.'));
      const completed = course.LEVELS.filter(level => progress.passed[level.id]).length;
      hero.append($('div', 'text-xs text-muted', completed + ' de 6 niveles aprobados'));
      const track = $('div', 'h-2 rounded-full bg-surface2 overflow-hidden');
      const fill = $('div', 'h-full bg-emerald rounded-full');
      fill.style.width = (completed / 6 * 100) + '%';
      track.append(fill); hero.append(track); wrap.append(hero);
      course.LEVELS.forEach((level, index) => {
        const unlocked = course.isLevelUnlocked(level.id, progress);
        const passed = progress.passed[level.id];
        const attempts = progress.attempts[level.id] || [];
        const card = $('section', 'card-panel p-4 sm:p-5 space-y-3');
        if (!unlocked) card.style.opacity = '.62';
        const head = $('div', 'flex items-start justify-between gap-3');
        const info = $('div');
        info.append($('div', 'text-xs font-mono text-gold', 'NIVEL ' + (index + 1)));
        info.append($('h3', 'font-de font-bold text-xl', level.id + ' · ' + level.name));
        info.append($('p', 'text-sm text-muted mt-1', level.goal));
        head.append(info, $('span', 'badge ' + (passed ? 'bg-emerald/15 text-emerald' : unlocked ? 'bg-gold/15 text-gold' : 'bg-surface2 text-muted'), passed ? 'Aprobado' : unlocked ? 'Disponible' : 'Bloqueado'));
        card.append(head);
        const units = $('div', 'grid sm:grid-cols-2 gap-2');
        level.units.forEach((unit, i) => {
          const item = $('div', 'card-soft p-3 text-sm');
          item.append($('div', 'text-xs text-muted', 'Unidad ' + (i + 1)), $('div', 'font-semibold mt-1', unit));
          units.append(item);
        });
        card.append(units);
        const footer = $('div', 'flex flex-wrap items-center justify-between gap-2');
        const last = attempts[attempts.length - 1];
        footer.append($('span', 'text-xs text-muted', attempts.length ? 'Intentos: ' + attempts.length + ' · Último resultado: ' + last.score + '%' : course.EXAMS[level.id].length + ' preguntas de evaluación'));
        footer.append(button(passed ? 'Repetir evaluación' : 'Iniciar evaluación', unlocked ? 'btn-primary px-4 py-2.5 text-xs' : 'btn-ghost px-4 py-2.5 text-xs opacity-50', () => {
          if (!unlocked) return;
          session = { level: level.id, index: 0, answers: Array(course.EXAMS[level.id].length).fill(null) };
          drawExam();
        }));
        footer.lastChild.disabled = !unlocked;
        card.append(footer); wrap.append(card);
      });
      wrap.append($('p', 'text-xs text-muted leading-relaxed', 'Las evaluaciones son controles internos de progreso de DeSan, no certificados oficiales. El curso se ampliará con tareas completas de escucha, expresión oral, escritura e interacción; una prueba de opción múltiple por sí sola no certifica dominio MCER.'));
      root.append(wrap);
    };
    const drawExam = () => {
      root.replaceChildren();
      const questions = course.EXAMS[session.level];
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
        option.setAttribute('aria-pressed', String(session.answers[session.index] === i));\n        panel.append(option);
      });
      const controls = $('div', 'flex justify-between gap-3 pt-2');
      const back = button('Anterior', 'btn-ghost px-4 py-2.5 text-xs', () => { session.index--; drawExam(); });
      back.disabled = session.index === 0;
      controls.append(back);
      const next = button(session.index === questions.length - 1 ? 'Entregar evaluación' : 'Siguiente', 'btn-primary px-5 py-2.5 text-xs', () => {
        if (session.answers[session.index] === null) return;
        if (session.index < questions.length - 1) { session.index++; drawExam(); return; }
        const result = course.evaluateExam(session.level, session.answers);
        progress = course.recordExam(progress, result);
        appState.courseProgress = progress; save();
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