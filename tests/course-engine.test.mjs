import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, EXAMS, UNIT_LESSONS, PASS_THRESHOLD, isLevelUnlocked, normalizeCourseProgress, normalizeUnitProgress, evaluateExam, recordExam, evaluateUnit, recordUnit, areUnitsComplete, isUnitUnlocked, shuffleAssessment, LESSON_EXTENSIONS } from '../src/course-engine.js';

function passAllUnits(levelId, progress = {}) {
 let next = normalizeUnitProgress(progress);
 for (let i = 0; i < UNIT_LESSONS[levelId].length; i++) {
  next = recordUnit(next, evaluateUnit(levelId, i, UNIT_LESSONS[levelId][i].quiz.map(q => q.correct)));
 }
 return next;
}
function passLevel(levelId, progress = {}) {
 const ready = passAllUnits(levelId, progress);
 return recordExam(ready, evaluateExam(levelId, EXAMS[levelId].map(q => q.correct)));
}

test('course starts at PRE-A1 and then contains all six CEFR levels in order',()=>{
 assert.deepEqual(LEVELS.map(x=>x.id),['PRE_A1','A1','A2','B1','B2','C1','C2']);
 assert.equal(PASS_THRESHOLD,80);
 for(const level of LEVELS) assert.equal(level.units.length,4);
 for(const level of LEVELS) assert.ok(EXAMS[level.id].length>=6);
});
test('a new learner starts at PRE-A1; passing it unlocks A1 but not A2',()=>{
 const initial=normalizeCourseProgress({});
 assert.equal(isLevelUnlocked('PRE_A1',initial),true);
 assert.equal(isLevelUnlocked('A1',initial),false);
 assert.equal(isLevelUnlocked('A2',initial),false);
 const next=passLevel('PRE_A1',initial);
 assert.equal(next.passed.PRE_A1,true);
 assert.equal(isLevelUnlocked('A1',next),true);
 assert.equal(isLevelUnlocked('A2',next),false);
});
test('failed PRE-A1 exam does not unlock A1',()=>{
 const ready=passAllUnits('PRE_A1',{});
 const result=evaluateExam('PRE_A1',EXAMS.PRE_A1.map(()=>1));
 const next=recordExam(ready,result);
 assert.equal(result.passed,false);
 assert.equal(isLevelUnlocked('A1',next),false);
});
test('a fresh learner cannot unlock A1 before passing PRE-A1',()=>{
 const progress=normalizeCourseProgress({passed:{PRE_A1:false}});
 assert.equal(isLevelUnlocked('PRE_A1',progress),true);
 assert.equal(isLevelUnlocked('A1',progress),false);
 assert.equal(isLevelUnlocked('A2',progress),false);
});
test('account history never bypasses PRE-A1 or unlocks later levels',()=>{
 const migrated=normalizeCourseProgress({passed:{A1:true,A2:true},units:{A1:[true,true,true,true],A2:[true,true,true,true]},attempts:{C2:[{score:100,passed:true}]}});
 assert.equal(migrated.passed.PRE_A1,false);
 assert.equal(isLevelUnlocked('PRE_A1',migrated),true);
 assert.equal(isLevelUnlocked('A1',migrated),false);
 assert.equal(isLevelUnlocked('A2',migrated),false);
});
test('exam evaluation rejects incomplete or unknown submissions',()=>{
 assert.throws(()=>evaluateExam('PRE_A1',[0]),TypeError);
 assert.throws(()=>evaluateExam('D1',[]),RangeError);
});
test('a forged or premature A2 result cannot bypass the A1 prerequisite',()=>{
 const a2=evaluateExam('A2',EXAMS.A2.map(q=>q.correct));
 assert.throws(()=>recordExam({},a2),/nivel anterior/);
});
test('all seven stages have a pass path and unlock only the immediate next stage',()=>{
 let progress={};
 for(let i=0;i<LEVELS.length;i++){
  const level=LEVELS[i];
  progress=passLevel(level.id,progress);
  if(i<LEVELS.length-1) assert.equal(isLevelUnlocked(LEVELS[i+1].id,progress),true);
 }
 assert.equal(LEVELS.every(level=>progress.passed[level.id]),true);
});
test('every stage has four complete lessons with explanations, examples and practice',()=>{
 for(const level of LEVELS){
  assert.equal(UNIT_LESSONS[level.id].length,4);
  for(const unit of UNIT_LESSONS[level.id]){
   assert.ok(unit.objective.length>15 && unit.explain.length>80);
   assert.ok(unit.examples.length>=2 && unit.quiz.length>=3);
  }
 }
});
test('every lesson has an explicit German audio prompt and build tasks are valid',()=>{
 for(const level of LEVELS){
  for(const [index,lesson] of UNIT_LESSONS[level.id].entries()){
   const audio=lesson.quiz.filter(question=>typeof question.audio==='string' && question.audio.trim().length>0);
   assert.ok(audio.length>=1, level.id+' unit '+index+' needs a real German audio prompt');
   for(const question of lesson.quiz.filter(item=>item.mode==='build')){
    assert.ok(question.a[question.correct].trim().split(/\s+/).length>1, level.id+' build task needs a multiword answer');
   }
  }
 }
});
test('PRE-A1 introduces 26 basic letters plus Ä, Ö, Ü and ß in its first lesson',()=>{
 const alphabet=UNIT_LESSONS.PRE_A1[0].alphabet;
 assert.equal(alphabet.length,30);
 assert.equal(alphabet.slice(0,26).map(x=>x[0]).join(''),'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
 assert.deepEqual(alphabet.slice(26).map(x=>x[0]),['Ä','Ö','Ü','ß']);
 assert.match(UNIT_LESSONS.PRE_A1[2].explain,/ä, ö y ü/);
 assert.match(UNIT_LESSONS.PRE_A1[2].explain,/ß/);
 assert.match(UNIT_LESSONS.PRE_A1[3].explain,/ei/);
});
test('final exam remains locked until all four unit practices are passed',()=>{
 const exam=evaluateExam('PRE_A1',EXAMS.PRE_A1.map(q=>q.correct));
 assert.throws(()=>recordExam({},exam),/completar todas las unidades/);
 let progress=normalizeUnitProgress({});
 for(let i=0;i<3;i++) progress=recordUnit(progress,evaluateUnit('PRE_A1',i,UNIT_LESSONS.PRE_A1[i].quiz.map(q=>q.correct)));
 assert.equal(areUnitsComplete('PRE_A1',progress),false);
 assert.throws(()=>recordExam(progress,exam),/completar todas las unidades/);
 progress=recordUnit(progress,evaluateUnit('PRE_A1',3,UNIT_LESSONS.PRE_A1[3].quiz.map(q=>q.correct)));
 assert.equal(areUnitsComplete('PRE_A1',progress),true);
 assert.equal(recordExam(progress,exam).passed.PRE_A1,true);
});
test('unit practice requires a passing score and failed attempts do not complete it',()=>{
 const initial=passLevel('PRE_A1',{});
 const failed=evaluateUnit('A1',0,[0,0,1]);
 assert.equal(failed.passed,false);
 const progress=recordUnit(initial,failed);
 assert.equal(progress.units.A1[0],false);
 const passed=evaluateUnit('A1',0,UNIT_LESSONS.A1[0].quiz.map(q=>q.correct));
 assert.equal(passed.passed,true);
 assert.equal(recordUnit(progress,passed).units.A1[0],true);
});
test('units unlock sequentially and cannot be completed out of order',()=>{
 let progress=normalizeUnitProgress({});
 assert.equal(isUnitUnlocked('PRE_A1',0,progress),true);
 assert.equal(isUnitUnlocked('PRE_A1',1,progress),false);
 assert.throws(()=>recordUnit(progress,evaluateUnit('PRE_A1',1,UNIT_LESSONS.PRE_A1[1].quiz.map(q=>q.correct))),/unidad anterior/);
 progress=recordUnit(progress,evaluateUnit('PRE_A1',0,UNIT_LESSONS.PRE_A1[0].quiz.map(q=>q.correct)));
 assert.equal(isUnitUnlocked('PRE_A1',1,progress),true);
 assert.equal(isUnitUnlocked('PRE_A1',2,progress),false);
});
test('assessment shuffling preserves the answer key and original question mapping',()=>{
 const original=EXAMS.A1;
 const shuffled=shuffleAssessment(original,()=>0);
 assert.deepEqual(shuffled.map(q=>q.originalIndex),[1,2,3,4,5,0]);
 shuffled.forEach(q=>{
  assert.equal(q.a[q.correct],original[q.originalIndex].a[original[q.originalIndex].correct]);
  assert.equal(q.optionMap[q.correct],original[q.originalIndex].correct);
 });
 assert.deepEqual(original,EXAMS.A1);
});
test('completed unit progress survives serialization and reload',()=>{
 let progress=normalizeUnitProgress({});
 progress=recordUnit(progress,evaluateUnit('PRE_A1',0,UNIT_LESSONS.PRE_A1[0].quiz.map(q=>q.correct)));
 const restored=normalizeUnitProgress(JSON.parse(JSON.stringify(progress)));
 assert.equal(restored.units.PRE_A1[0],true);
 assert.equal(isUnitUnlocked('PRE_A1',1,restored),true);
 assert.equal(restored.units.PRE_A1[1],false);
});
test('A1 lessons include contextual vocabulary, dialogue and communicative production tasks',()=>{
 assert.equal(LESSON_EXTENSIONS.A1.length,4);
 for(const lesson of LESSON_EXTENSIONS.A1){
  assert.ok(lesson.vocabulary.length>=8);
  assert.ok(lesson.dialogue.length>=4);
  assert.ok(lesson.task.length>30);
  assert.ok(lesson.selfCheck.length>=3);
 }
});
test('A2 lessons provide contextual vocabulary, dialogue and communicative tasks',()=>{
 assert.equal(LESSON_EXTENSIONS.A2.length,4);
 for(const lesson of LESSON_EXTENSIONS.A2){
  assert.ok(lesson.vocabulary.length>=8);
  assert.ok(lesson.dialogue.length>=6);
  assert.ok(lesson.task.length>35);
  assert.ok(lesson.selfCheck.length>=3);
 }
});
test('all seven stages include four contextual missions with vocabulary, dialogue and production tasks',()=>{
 for(const level of LEVELS){
  assert.equal(LESSON_EXTENSIONS[level.id].length,4, level.id + ' contextual missions');
  for(const mission of LESSON_EXTENSIONS[level.id]){
   assert.ok(mission.vocabulary.length>=8, level.id + ' vocabulary');
   assert.ok(mission.dialogue.length>=4, level.id + ' dialogue');
   assert.ok(mission.task.length>35, level.id + ' task');
   assert.ok(mission.selfCheck.length>=3, level.id + ' self-check');
  }
 }
});
test('advanced contextual missions include tourism, professional and nuanced communication',()=>{
 const all=LEVELS.flatMap(level=>LESSON_EXTENSIONS[level.id]).map(x=>[x.task,...x.dialogue.map(y=>y.join(' ')),...x.vocabulary.map(y=>y[0])].join(' ')).join(' ');
 for(const term of ['Anschlussflug','Erlebnis','Verhandlung','Forschungsfrage','Ironie','Vermittlerin','Deutsch']) assert.ok(all.includes(term), 'Missing contextual topic: '+term);
});

test('A2 lesson content covers its declared grammar and communicative situations',()=>{
 const joined=LESSON_EXTENSIONS.A2.map(x=>[x.task,...x.dialogue.map(y=>y[1]),...x.vocabulary.map(y=>y[0])].join(' ')).join(' ');
 for(const term of ['gestern','Wohnung','umsteigen','solltest','Kopfschmerzen']) assert.ok(joined.includes(term), 'Missing '+term);
});
test('unit mastery is recorded after a successful PRE-A1 lesson attempt',()=>{
 let progress=normalizeUnitProgress({});
 const result=evaluateUnit('PRE_A1',0,UNIT_LESSONS.PRE_A1[0].quiz.map(q=>q.correct));
 assert.equal(result.passed,true);
 progress=recordUnit(progress,result);
 assert.equal(progress.units.PRE_A1[0],true);
});


test('every real-life mission is explicitly aligned with its lesson objective',()=>{
 for(const level of LEVELS){
  assert.equal(LESSON_EXTENSIONS[level.id].length,4,level.id+' must have four contextual missions');
  for(let i=0;i<4;i++){
   assert.equal(LESSON_EXTENSIONS[level.id][i].title,UNIT_LESSONS[level.id][i].title,
    level.id+' unit '+(i+1)+' contextual mission must match its lesson title');
   assert.ok(LESSON_EXTENSIONS[level.id][i].task.length>40,
    level.id+' unit '+(i+1)+' needs an actionable real-life task');
   assert.ok(LESSON_EXTENSIONS[level.id][i].vocabulary.length>=6,
    level.id+' unit '+(i+1)+' needs contextual vocabulary');
  }
 }
});
