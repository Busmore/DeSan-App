export const LEVELS = [
  { id:'A1', name:'Principiante', goal:'Comprender y utilizar expresiones cotidianas y presentarse.', units:['Saludos y presentación','Datos personales y familia','Números, hora y rutina','Comida, compras y direcciones'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] },
  { id:'A2', name:'Elemental', goal:'Resolver intercambios sencillos sobre asuntos habituales.', units:['Pasado y experiencias','Vivienda y entorno','Viajes y servicios','Salud, planes y comparaciones'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] },
  { id:'B1', name:'Intermedio', goal:'Desenvolverse en situaciones habituales y expresar experiencias y opiniones.', units:['Narrar experiencias','Trabajo y formación','Opiniones y argumentos','Problemas y soluciones'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] },
  { id:'B2', name:'Intermedio alto', goal:'Comprender textos complejos e interactuar con fluidez y espontaneidad.', units:['Argumentación','Medios y sociedad','Registro y matices','Textos formales'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] },
  { id:'C1', name:'Avanzado', goal:'Usar el idioma con flexibilidad, precisión y eficacia en contextos exigentes.', units:['Discurso académico','Inferencia y pragmática','Estilo y cohesión','Comunicación profesional'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] },
  { id:'C2', name:'Maestría', goal:'Comprender prácticamente todo y expresar matices con precisión.', units:['Matices semánticos','Ironía e implícitos','Síntesis de fuentes','Producción y mediación complejas'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] }
];

export const EXAMS = {
 A1:[
  {skill:'Comprensión lectora',q:'Du liest: „Der Zug fährt um 8:15 Uhr ab.“ Wann fährt der Zug?',a:['Um Viertel nach acht','Um Viertel vor acht','Um halb neun'],correct:0,why:'8:15 Uhr significa las ocho y cuarto.'},
  {skill:'Comprensión lectora',q:'„Marias Bruder ist 20 Jahre alt.“ Wie alt ist Marias Bruder?',a:['Zwölf','Zwanzig','Dreißig'],correct:1,why:'20 se expresa como zwanzig.'},
  {skill:'Gramática y vocabulario',q:'Completa: Ich ___ aus Spanien.',a:['komme','kommt','kommen'],correct:0,why:'Con ich, kommen se conjuga komme.'},
  {skill:'Gramática y vocabulario',q:'Welcher Artikel ist richtig? ___ Mädchen spielt.',a:['Der','Die','Das'],correct:2,why:'Mädchen es neutro: das Mädchen.'},
  {skill:'Interacción',q:'Alguien dice „Wie geht es Ihnen?“. ¿Cuál es una respuesta adecuada?',a:['Danke, gut. Und Ihnen?','Ich heiße gut.','Auf Wiedersehen gestern.'],correct:0,why:'La respuesta devuelve la cortesía y mantiene el intercambio.'},
  {skill:'Producción escrita',q:'Elige la frase correcta para decir «Vivo en Berlín».',a:['Ich wohne in Berlin.','Ich wohnen Berlin.','Ich bin wohnen in Berlin.'],correct:0,why:'wohnen se conjuga con ich y la ciudad usa in.'}
 ],
 A2:[
  {skill:'Comprensión lectora',q:'„Letzte Woche bin ich nach Köln gefahren.“ Wann war die Reise?',a:['Nächste Woche','Letzte Woche','Jeden Tag'],correct:1,why:'Letzte Woche indica la semana pasada.'},
  {skill:'Gramática y vocabulario',q:'Gestern ___ ich lange gearbeitet.',a:['habe','bin','werde'],correct:0,why:'El Perfekt de arbeiten se forma con haben.'},
  {skill:'Gramática y vocabulario',q:'Ich fahre ___ dem Bus.',a:['mit','für','ohne'],correct:0,why:'mit rige dativo y expresa el medio de transporte.'},
  {skill:'Interacción',q:'En una tienda: „Kann ich Ihnen helfen?“',a:['Ja, ich suche eine Jacke.','Ich bin gestern.','Es regnet blau.'],correct:0,why:'Es una respuesta natural para expresar qué se busca.'},
  {skill:'Comprensión lectora',q:'„Wegen Krankheit bleibt die Praxis heute geschlossen.“ Was ist passiert?',a:['La consulta está cerrada por enfermedad.','La consulta abre más temprano.','El médico está de vacaciones un mes.'],correct:0,why:'wegen Krankheit expresa la causa del cierre.'},
  {skill:'Producción escrita',q:'Elige una invitación correcta.',a:['Hast du am Samstag Zeit?','Du Zeit Samstag hast?','Hast Zeit du am?'],correct:0,why:'La pregunta sí/no coloca el verbo conjugado en primera posición.'}
 ],
 B1:[
  {skill:'Comprensión lectora',q:'„Obwohl es stark regnete, fand das Konzert statt.“ Was bedeutet das?',a:['El concierto se canceló.','El concierto tuvo lugar a pesar de la lluvia.','No llovió durante el concierto.'],correct:1,why:'obwohl introduce una concesión.'},
  {skill:'Gramática y vocabulario',q:'Wenn ich mehr Zeit hätte, ___ ich öfter lesen.',a:['würde','werde','bin'],correct:0,why:'Konjunktiv II expresa una situación hipotética.'},
  {skill:'Interacción',q:'¿Cómo expresas desacuerdo de forma respetuosa?',a:['Ich sehe das etwas anders.','Das ist immer dumm.','Du musst schweigen.'],correct:0,why:'La fórmula suaviza el desacuerdo.'},
  {skill:'Comprensión lectora',q:'„Die Stelle setzt Berufserfahrung voraus.“ Was braucht man?',a:['Berufserfahrung','Einen Führerschein zwingend','Ein Sprachzertifikat C2'],correct:0,why:'voraussetzen significa requerir o presuponer.'},
  {skill:'Gramática y vocabulario',q:'Er sagte, dass er später ___.',a:['kommt','kommen würde','gekommen'],correct:1,why:'En estilo indirecto y contexto hipotético, el verbo conjugado va al final.'},
  {skill:'Producción escrita',q:'Selecciona el conector causal correcto: ___ des schlechten Wetters blieben wir zu Hause.',a:['Wegen','Trotz','Während'],correct:0,why:'wegen expresa causa y rige genitivo en el registro estándar formal.'}
 ],
 B2:[
  {skill:'Comprensión lectora',q:'„Die Maßnahme ist umstritten, zumal ihre Finanzierung ungeklärt bleibt.“ ¿Qué añade zumal?',a:['Una razón adicional relevante','Una consecuencia temporal','Una comparación'],correct:0,why:'zumal introduce una justificación adicional.'},
  {skill:'Gramática y vocabulario',q:'Die Entscheidung, ___ lange diskutiert wurde, steht nun fest.',a:['über die','deren','womit'],correct:0,why:'diskutieren über requiere über; el relativo refiere a die Entscheidung.'},
  {skill:'Interacción',q:'En un debate formal, ¿qué frase introduce una objeción matizada?',a:['Dabei sollte jedoch berücksichtigt werden, dass …','Das ist Quatsch.','Egal, weiter.'],correct:0,why:'Introduce una reserva argumentativa con registro formal.'},
  {skill:'Comprensión lectora',q:'„Die Nachfrage ging zurück, während das Angebot zunahm.“ ¿Qué relación hay?',a:['Contraste simultáneo','Causa directa','Finalidad'],correct:0,why:'während marca simultaneidad y contraste en este contexto.'},
  {skill:'Gramática y vocabulario',q:'Er tat so, als ___ er nichts davon gewusst.',a:['hätte','hat','wird'],correct:0,why:'als ob/als introduce una comparación irreal con Konjunktiv II.'},
  {skill:'Producción escrita',q:'¿Qué formulación es más adecuada para un informe?',a:['Die Ergebnisse weisen auf einen deutlichen Zusammenhang hin.','Die Sache ist mega krass.','Ich find das halt so.'],correct:0,why:'La primera mantiene registro académico y precisión.'}
 ],
 C1:[
  {skill:'Comprensión lectora',q:'„Die These lässt sich nicht ohne Weiteres auf sämtliche Fälle übertragen.“ ¿Qué implica?',a:['La generalización requiere cautela.','La tesis se aplica siempre.','La tesis carece de autor.'],correct:0,why:'nicht ohne Weiteres limita la transferencia automática.'},
  {skill:'Gramática y vocabulario',q:'Kaum ___ die Sitzung begonnen, kam es zu Einwänden.',a:['hatte','hat','hätte'],correct:0,why:'La construcción kaum …, da/als suele usar inversión con pluscuamperfecto.'},
  {skill:'Interacción',q:'¿Qué expresión permite discrepar diplomáticamente en una reunión?',a:['Ich würde gern einen etwas anderen Aspekt in den Vordergrund rücken.','Das ist völliger Unsinn.','Reden wir nicht darüber.'],correct:0,why:'Reformula el foco sin atacar a la persona.'},
  {skill:'Comprensión lectora',q:'„Die Befunde legen nahe, dass weitere Untersuchungen erforderlich sind.“ ¿Qué grado de certeza expresa?',a:['Indicio razonable, no prueba definitiva','Certeza absoluta','Negación de los resultados'],correct:0,why:'nahelegen sugiere una inferencia respaldada, no certeza concluyente.'},
  {skill:'Gramática y vocabulario',q:'Nicht nur die Kosten, ___ auch der Zeitaufwand sprechen dagegen.',a:['sondern','aber','denn'],correct:0,why:'La correlación es nicht nur …, sondern auch …'},
  {skill:'Producción escrita',q:'¿Qué conector expresa una concesión formal?',a:['Ungeachtet dessen','Infolgedessen','Zwecks'],correct:0,why:'ungeachtet dessen significa a pesar de ello.'}
 ],
 C2:[
  {skill:'Comprensión lectora',q:'„Seine Antwort war von entwaffnender Nüchternheit.“ ¿Qué matiz transmite?',a:['Una sobriedad tan franca que desarma','Una respuesta agresiva','Una respuesta confusa'],correct:0,why:'entwaffnend es metafórico: desarma por su efecto; Nüchternheit es sobriedad.'},
  {skill:'Gramática y vocabulario',q:'„Er tat, als wäre ihm die Tragweite entgangen.“ ¿Qué comunica?',a:['Aparentaba no haber comprendido el alcance.','Comprendió todo de inmediato.','Se negó a responder.'],correct:0,why:'als wäre … entgangen construye una apariencia irreal.'},
  {skill:'Interacción',q:'En una negociación compleja, ¿qué fórmula mantiene firmeza y apertura?',a:['Unter diesen Voraussetzungen wäre ein Kompromiss denkbar, sofern …','Das kommt nie infrage, Ende.','Machen wir einfach irgendwas.'],correct:0,why:'Condiciona el acuerdo sin cerrar el diálogo.'},
  {skill:'Comprensión lectora',q:'„Der Text arbeitet mit einer bewusst gebrochenen Chronologie.“ ¿Qué significa?',a:['La secuencia temporal se altera deliberadamente.','El texto carece de fechas.','El texto está incompleto por error.'],correct:0,why:'gebrochene Chronologie alude a una estructura temporal no lineal.'},
  {skill:'Gramática y vocabulario',q:'Welche Wendung bedeutet „etwas nur andeutungsweise sagen“?',a:['etwas durch die Blume sagen','etwas in Kauf nehmen','etwas auf die lange Bank schieben'],correct:0,why:'durch die Blume sagen significa insinuar o decir indirectamente.'},
  {skill:'Producción escrita',q:'¿Qué frase sintetiza una postura con cautela epistemológica?',a:['Die vorliegenden Daten erlauben allenfalls eine vorläufige Einordnung.','Damit ist endgültig alles bewiesen.','Das ist halt die Wahrheit.'],correct:0,why:'allenfalls y vorläufig limitan prudentemente el alcance de la conclusión.'}
 ]
};

export const PASS_THRESHOLD = 80;
export function normalizeCourseProgress(progress = {}) {
 progress = progress && typeof progress === 'object' ? progress : {};
 const attempts = progress.attempts && typeof progress.attempts === 'object' ? progress.attempts : {};
 const passed = {};
 for (const level of LEVELS) passed[level.id] = progress.passed?.[level.id] === true;
 for (let i=1;i<LEVELS.length;i++) if (!passed[LEVELS[i-1].id]) passed[LEVELS[i].id]=false;
 return {passed, attempts};
}
export function isLevelUnlocked(levelId, progress = {}) {
 const p=normalizeCourseProgress(progress), i=LEVELS.findIndex(x=>x.id===levelId);
 return i===0 || (i>0 && p.passed[LEVELS[i-1].id]);
}
export function evaluateExam(levelId, answers) {
 const questions=EXAMS[levelId];
 if (!questions) throw new RangeError('Nivel no válido');
 if (!Array.isArray(answers) || answers.length!==questions.length) throw new TypeError('La evaluación está incompleta');
 let correct=0; const skills={};
 questions.forEach((q,i)=>{ const ok=Number(answers[i])===q.correct; if(ok) correct++; skills[q.skill] ||= {correct:0,total:0}; skills[q.skill].total++; if(ok) skills[q.skill].correct++; });
 const score=Math.round(correct/questions.length*100);
 return {level:levelId,correct,total:questions.length,score,passed:score>=PASS_THRESHOLD,skills,feedback:questions.map((q,i)=>({skill:q.skill,correct:Number(answers[i])===q.correct,expected:q.a[q.correct],why:q.why}))};
}
export function recordExam(progress, result) {
 const next=normalizeCourseProgress(progress);
 if (!result || !LEVELS.some(level => level.id === result.level)) throw new RangeError('Nivel no válido');
 if (!isLevelUnlocked(result.level, next)) throw new Error('Debes aprobar el nivel anterior');
 if (!Number.isFinite(result.score) || result.score < 0 || result.score > 100 || result.passed !== (result.score >= PASS_THRESHOLD)) throw new TypeError('Resultado de evaluación no válido');
 next.attempts[result.level]=[...(next.attempts[result.level]||[]),{score:result.score,passed:result.passed,at:new Date().toISOString()}].slice(-20);
 if(result.passed) next.passed[result.level]=true;
 return next;
}
