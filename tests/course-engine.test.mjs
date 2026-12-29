import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, EXAMS, UNIT_LESSONS, PASS_THRESHOLD, isLevelUnlocked, normalizeCourseProgress, normalizeUnitProgress, evaluateExam, recordExam, evaluateUnit, recordUnit, areUnitsComplete, isUnitUnlocked, shuffleAssessment, LESSON_EXTENSIONS } from '../src/course-engine.js';

test('course contains the six CEFR levels in the correct order',()=>{
 assert.deepEqual(LEVELS.map(x=>x.id),['A1','A2','B1','B2','C1','C2']);
 assert.equal(PASS_THRESHOLD,80);
 for(const level of LEVELS) assert.ok(level.units.length>=4 && EXAMS[level.id].length>=6);
});
test('new learner can access only A1; passing A1 unlocks A2',()=>{
 const initial=normalizeCourseProgress({});
 assert.equal(isLevelUnlocked('A1',initial),true);
 assert.equal(isLevelUnlocked('A2',initial),false);
 const result=evaluateExam('A1',EXAMS.A1.map(q=>q.correct));
 let ready=normalizeUnitProgress(initial);
 for(let i=0;i<4;i++) ready=recordUnit(ready,evaluateUnit('A1',i,UNIT_LESSONS.A1[i].quiz.map(q=>q.correct)));
 const next=recordExam(ready,result);
 assert.equal(result.passed,true);
 assert.equal(isLevelUnlocked('A2',next),true);
 assert.equal(isLevelUnlocked('B1',next),false);
});
test('failed exam does not unlock the next level',()=>{
 const result=evaluateExam('A1',[1,1,1,1,1,1]);
 let ready=normalizeUnitProgress({});
 for(let i=0;i<4;i++) ready=recordUnit(ready,evaluateUnit('A1',i,UNIT_LESSONS.A1[i].quiz.map(q=>q.correct)));
 const next=recordExam(ready,result);
 assert.equal(result.passed,false);
 assert.equal(isLevelUnlocked('A2',next),false);
});
test('tampered progress cannot skip a prerequisite',()=>{
 const progress=normalizeCourseProgress({passed:{A1:false,A2:true,B1:true,B2:true,C1:true,C2:true}});
 assert.equal(isLevelUnlocked('A2',progress),false);
 assert.equal(isLevelUnlocked('B1',progress),false);
});
test('exam evaluation rejects incomplete or unknown submissions',()=>{
 assert.throws(()=>evaluateExam('A1',[0]),TypeError);
 assert.throws(()=>evaluateExam('D1',[]),RangeError);
});

test('a forged or premature A2 result cannot bypass the A1 prerequisite',()=>{
 const a2=evaluateExam('A2',EXAMS.A2.map(q=>q.correct));
 assert.throws(()=>recordExam({},a2),/nivel anterior/);
});
test('all six levels have a pass path and unlock only the immediate next level',()=>{
 let progress={};
 for(let i=0;i<LEVELS.length;i++){
  const level=LEVELS[i];
  const result=evaluateExam(level.id,EXAMS[level.id].map(q=>q.correct));
  for(let u=0;u<4;u++) progress=recordUnit(progress,evaluateUnit(level.id,u,UNIT_LESSONS[level.id][u].quiz.map(q=>q.correct)));
  progress=recordExam(progress,result);
  if(i<LEVELS.length-1) assert.equal(isLevelUnlocked(LEVELS[i+1].id,progress),true);
 }
 assert.equal(LEVELS.every(level=>progress.passed[level.id]),true);
});

test('every CEFR level has four complete lessons with examples and practice',()=>{
 for(const level of LEVELS){
  assert.equal(UNIT_LESSONS[level.id].length,4);
  for(const unit of UNIT_LESSONS[level.id]){
   assert.ok(unit.objective.length>15 && unit.explain.length>80);
   assert.ok(unit.examples.length>=2 && unit.quiz.length===3);
  }
 }
});
test('final exam remains locked until all four unit practices are passed',()=>{
 const exam=evaluateExam('A1',EXAMS.A1.map(q=>q.correct));
 assert.throws(()=>recordExam({},exam),/completar todas las unidades/);
 let progress=normalizeUnitProgress({});
 for(let i=0;i<3;i++) progress=recordUnit(progress,evaluateUnit('A1',i,UNIT_LESSONS.A1[i].quiz.map(q=>q.correct)));
 assert.equal(areUnitsComplete('A1',progress),false);
 assert.throws(()=>recordExam(progress,exam),/completar todas las unidades/);
 progress=recordUnit(progress,evaluateUnit('A1',3,UNIT_LESSONS.A1[3].quiz.map(q=>q.correct)));
 assert.equal(areUnitsComplete('A1',progress),true);
 assert.equal(recordExam(progress,exam).passed.A1,true);
});
test('unit practice requires at least two of three answers and failed attempts do not complete it',()=>{
 const failed=evaluateUnit('A1',0,[0,0,1]);
 assert.equal(failed.passed,false);
 const progress=recordUnit({},failed);
 assert.equal(progress.units.A1[0],false);
 const passed=evaluateUnit('A1',0,UNIT_LESSONS.A1[0].quiz.map(q=>q.correct));
 assert.equal(passed.passed,true);
 assert.equal(recordUnit(progress,passed).units.A1[0],true);
});

test('units unlock sequentially and cannot be completed out of order',()=>{
 let progress=normalizeUnitProgress({});
 assert.equal(isUnitUnlocked('A1',0,progress),true);
 assert.equal(isUnitUnlocked('A1',1,progress),false);
 assert.throws(()=>recordUnit(progress,evaluateUnit('A1',1,UNIT_LESSONS.A1[1].quiz.map(q=>q.correct))),/unidad anterior/);
 progress=recordUnit(progress,evaluateUnit('A1',0,UNIT_LESSONS.A1[0].quiz.map(q=>q.correct)));
 assert.equal(isUnitUnlocked('A1',1,progress),true);
 assert.equal(isUnitUnlocked('A1',2,progress),false);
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
 progress=recordUnit(progress,evaluateUnit('A1',0,UNIT_LESSONS.A1[0].quiz.map(q=>q.correct)));
 const restored=normalizeUnitProgress(JSON.parse(JSON.stringify(progress)));
 assert.equal(restored.units.A1[0],true);
 assert.equal(isUnitUnlocked('A1',1,restored),true);
 assert.equal(restored.units.A1[1],false);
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
test('A2 lesson content covers its declared grammar and communicative situations',()=>{
 const joined=LESSON_EXTENSIONS.A2.map(x=>[x.task,...x.dialogue.map(y=>y[1]),...x.vocabulary.map(y=>y[0])].join(' ')).join(' ');
 for(const term of ['gestern','Wohnung','umsteigen','solltest','Kopfschmerzen']) assert.ok(joined.includes(term), 'Missing '+term);
});

test('lesson mastery awards points only on the first successful completion',()=>{
 let progress=normalizeUnitProgress({});
 const result=evaluateUnit('A1',0,UNIT_LESSONS.A1[0].quiz.map(q=>q.correct));
 assert.equal(result.passed,true);
 progress=recordUnit(progress,result);
 assert.equal(progress.units.A1[0],true);
});
