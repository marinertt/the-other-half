import {test} from 'node:test';
import assert from 'node:assert/strict';
import {simulate,defaults,summarize,compare,exportRows,validate,allocate,replay,qualifies,workScore,type Run} from '../src/engine';
const config={...defaults,n:1000,k:100};
test('reproduces draws and exactly K decisions',()=>{
 const a=simulate(config),b=simulate(config);assert.deepEqual(a,b);assert.equal(a.people.filter(p=>p.selected).length,100);
});
test('paired review changes preserve work and decisions',()=>{
 const a=simulate(config),b=simulate({...config,disclosure:-6,hearsay:-8,forced:true});
 assert.equal(a.workHash,b.workHash);assert.equal(compare(a,b,'review').changedDecisions,0);
 assert.ok(compare(a,b,'review').changedRecognition>0);
 a.people.forEach((p,i)=>{assert.ok(Math.abs(p.unclipped-b.people[i].unclipped-6*Number(p.disclosure)-8*Number(p.criticism))<1e-10);});
});
test('policy changes preserve work; workplace changes do not',()=>{
 const a=simulate(config),b=simulate({...config,policy:'private'}),c=simulate({...config,burden:true});
 assert.equal(a.workHash,b.workHash);compare(a,b,'interview');assert.notEqual(a.workHash,c.workHash);assert.throws(()=>compare(a,c,'review'));
});
test('highest W gives zero work regret',()=>assert.equal(summarize(simulate({...config,policy:'best'}),'work','reveal').regret,0));
test('mask before computing metrics and exports',()=>{
 const a=simulate(config),s=summarize(a);assert.equal(s.fn,null);assert.equal(s.recall.value,null);assert.equal(s.regret,null);
 const rows=exportRows(a,'employer');assert.ok(rows.filter(p=>!p.selected).every(p=>p.work===null&&p.appraisal===null&&p.qualified===null&&p.correctness===null));
 assert.ok(exportRows(a,'reveal').every(p=>p.work!==null));
});
test('capacity fixture: both stories fit 90 observed successes',()=>{
 const base=simulate(config);
 for(const fn of [10,710]){
  let success=0;const a:Run={...base,people:base.people.map((p,i)=>({...p,selected:i<100,qualified:i<90||(i>=100&&success++<fn)}))};
  const visible=summarize(a),full=summarize(a,'work','reveal');
  assert.equal(visible.precision.value,.9);assert.equal(full.fn,fn);assert.equal(full.avoidable,10);assert.equal(full.recall.value,90/(90+fn));
 }
});
test('all fail and all pass denominators, full-capacity selection',()=>{
 const a=simulate({...config,k:1000});
 a.people.forEach(p=>p.qualified=false);assert.equal(summarize(a,'work','reveal').recall.value,null);
 a.people.forEach(p=>p.qualified=true);const s=summarize(a,'work','reveal');assert.equal(s.recall.value,1);assert.equal(s.fn,0);assert.equal(s.avoidable,0);
});
test('largest remainder sums exactly to every group size',()=>{
 for(let n=1;n<=100;n++){const a=allocate(n);assert.equal(a.reduce((s,x)=>s+x,0),n);assert.ok(a.every(x=>x>=0&&Number.isInteger(x)));}
 assert.deepEqual(allocate(20),[4,14,2]);assert.deepEqual(allocate(2),[1,1,0]);
});
test('forced categories do not change raw appraisal or give rejects ranks',()=>{
 const a=simulate(config),b=simulate({...config,forced:true});a.people.forEach((p,i)=>assert.equal(p.appraisal,b.people[i].appraisal));
 const hires=b.people.filter(p=>p.selected);assert.equal(hires.filter(p=>p.category==='High').length,20);assert.equal(hires.filter(p=>p.category==='Low').length,10);
 assert.ok(b.people.filter(p=>!p.selected).every(p=>p.rank===null));
});
test('disclosure acceptance example and weighted rubric',()=>{
 assert.equal(workScore([4,4,4,4]),100);assert.ok(qualifies(84,4,75));assert.ok(qualifies(80,4,75));
 assert.ok(84-6<80);assert.ok(84+6>80);assert.ok(84-6>=75);
});
test('schema rejects unsafe or unsupported scenarios',()=>{
 for(const c of [{k:0},{k:1001},{version:'x'},{noise:NaN},{seed:-1},{policy:'__proto__'},{n:Infinity},{forced:1},{secret:true}])assert.throws(()=>validate({...config,...c}));
});
test('replay is deterministic, bounded and changes no records',()=>{
 const a=simulate(config),before=JSON.stringify(a);assert.deepEqual(replay(a,[0,1],100),replay(a,[0,1],100));assert.equal(JSON.stringify(a),before);
 assert.throws(()=>replay(a,[0],1001));assert.ok(replay(a,[0],100).every(p=>p.probability>=0&&p.probability<=1));
});
test('golden fixture reproduces the versioned engine output', async()=>{
 const {readFileSync}=await import('node:fs');
 const fixture=JSON.parse(readFileSync(new URL('./fixtures/baseline.json',import.meta.url),'utf8'));
 const a=simulate(fixture.config);assert.deepEqual(summarize(a,'work','reveal'),fixture.expected);assert.deepEqual(exportRows(a,'employer'),fixture.employer);
});
test('comparison rejects changes outside the named operation',()=>{
 const a=simulate(config),b=simulate({...config,correlation:.5});assert.throws(()=>compare(a,b,'review'));
 assert.throws(()=>validate({...config,toString:'bad'}));
});
test('duplicate IDs, invalid policies and malformed replay requests fail',()=>{
 const a=simulate(config),b=simulate(config);b.people[1].id=b.people[0].id;
 assert.throws(()=>compare(a,b,'review'));assert.throws(()=>validate({...config,policy:['live']}));
 for(const count of [NaN,Infinity,1.5])assert.throws(()=>replay(a,[0],count));
});
