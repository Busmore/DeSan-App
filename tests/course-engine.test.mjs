import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, EXAMS, PASS_THRESHOLD, isLevelUnlocked, normalizeCourseProgress, evaluateExam, recordExam } from '../src/course-engine.js';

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
 const next=recordExam(initial,result);
 assert.equal(result.passed,true);
 assert.equal(isLevelUnlocked('A2',next),true);
 assert.equal(isLevelUnlocked('B1',next),false);
});
test('failed exam does not unlock the next level',()=>{
 const result=evaluateExam('A1',[1,1,1,1,1,1]);
 const next=recordExam({},result);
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
  progress=recordExam(progress,result);
  if(i<LEVELS.length-1) assert.equal(isLevelUnlocked(LEVELS[i+1].id,progress),true);
 }
 assert.equal(LEVELS.every(level=>progress.passed[level.id]),true);
});
