/** Illustrative synthetic model. No parameter is an empirical estimate. */
export const VERSION = '1.0.0';
export type Policy = 'live' | 'private' | 'structured' | 'random' | 'best';
export interface Config {
  version: string; seed: number; n: number; k: number; policy: Policy;
  threshold: number; disclosure: number; hearsay: number; visibility: number;
  documentation: number; noise: number; correlation: number; burden: boolean;
  safeguards: boolean; help: boolean; obstruction: boolean; forced: boolean;
}
export const defaults: Config = {version: VERSION, seed: 1729, n: 10000, k: 500, policy: 'live', threshold: 75, disclosure: 0, hearsay: 0, visibility: 0, documentation: 0, noise: 1, correlation: 0, burden: false, safeguards: false, help: false, obstruction: false, forced: false};
export const policies: Record<Policy,string> = {live:'Live interview', private:'Private + debrief', structured:'Structured interview', random:'Random hiring', best:'Highest work score'};
export function validate(input: unknown): Config {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw Error('Scenario must be an object.');
  const o = input as Record<string,unknown>;
  for (const key of Object.keys(o)) if (!Object.hasOwn(defaults,key)) throw Error(`Unknown setting: ${key}`);
  const c = {...defaults,...o} as Config;
  if (c.version !== VERSION) throw Error('Unsupported scenario version.');
  for (const key of ['seed','n','k'] as const) if (!Number.isSafeInteger(c[key])) throw Error(`${key} must be an integer.`);
  if(c.seed < 0 || c.seed > 4294967295 || c.n < 20 || c.n > 10000 || c.k < 1 || c.k > c.n) throw Error('Use 20–10,000 candidates and 1–N seats; seed must be an unsigned 32-bit integer.');
  if(typeof c.policy!=='string' || !Object.hasOwn(policies,c.policy)) throw Error('Unknown hiring policy.');
  for(const [key,min,max] of [['threshold',0,100],['disclosure',-6,6],['hearsay',-8,8],['visibility',0,4],['documentation',0,4],['noise',0,2],['correlation',-.5,.5]] as const) if(typeof c[key] !== 'number' || !Number.isFinite(c[key]) || c[key] < min || c[key] > max) throw Error(`Invalid ${key}.`);
  for(const key of ['burden','safeguards','help','obstruction','forced'] as const) if(typeof c[key] !== 'boolean') throw Error(`Invalid ${key}.`);
  return c;
}
// FNV-1a key mixing + Mulberry32. Each named stream is independent of loop order.
export function rng(seed: number, key: string): () => number {
  let a = (2166136261 ^ seed) >>> 0;
  for(let i=0;i<key.length;i++) a = Math.imul(a ^ key.charCodeAt(i),16777619) >>> 0;
  return () => {a = (a + 0x6D2B79F5) >>> 0; let t=a; t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
}
function normal(r:()=>number) {return Math.sqrt(-2*Math.log(Math.max(r(),1e-15)))*Math.cos(2*Math.PI*r());}
const clip = (x:number,min=0,max=100) => Math.max(min,Math.min(max,x));
const weights=[.35,.25,.2,.2];
export function workScore(d: number[]) { return 25*d.reduce((sum,x,i)=>sum+x*weights[i],0); }
export function qualifies(w:number,correctness:number,threshold:number) {return w>=threshold && correctness>=3;}
export interface Candidate {id: number; dimensions: number[]; work: number; skill: number; interview: number; interviewCenter: number; selected: boolean; qualified: boolean; appraisal: number; unclipped: number; recognized: boolean; category: string; rank: number|null; tie: number; disclosure: boolean; criticism: boolean; visibility: number; documentation: number; terms: number[];}
export interface Run {config: Config; people: Candidate[]; hash: string; workHash: string;}
function hash(s:string) {let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0');}
export function allocate(n:number): number[] {
  const quotas=[.2*n,.7*n,.1*n], counts=quotas.map(Math.floor);
  // Equal remainders: high, middle, low.
  const order=[0,1,2].sort((a,b)=>(quotas[b]-counts[b])-(quotas[a]-counts[a]) || a-b);
  const remainder=n-counts.reduce((a,b)=>a+b,0);
  for(let j=0;j<remainder;j++) counts[order[j]]++;
  return counts;
}
export function simulate(input:Config): Run {
  const c=validate(input), people: Candidate[]=[];
  const q=Array.from({length:50},(_,i)=>normal(rng(c.seed,`question:${i}`))*5*c.noise);
  const raters=Array.from({length:40},(_,i)=>normal(rng(c.seed,`interviewer:${i}`))*(c.policy==='structured'?2:4)*c.noise);
  for(let id=0;id<c.n;id++) {
    const r=rng(c.seed,`person:${id}`), g=normal(r);
    const base=weights.map(()=>clip(2.6+.65*(.65*g+Math.sqrt(1-.65**2)*normal(r)),0,4));
    const fluency=c.correlation*g+Math.sqrt(1-c.correlation**2)*normal(r), visibility=normal(r), documentation=normal(r), sensitivity=normal(r);
    const disclosure=r()<.5, criticism=r()<.2;
    const exposure=[r()<.5,r()<.5,r()<.5,r()<.5];
    const d=[...base];
    if(c.burden && exposure[0]) d[0]=clip(d[0]-.25,0,4);
    if(c.safeguards && exposure[1]) d[1]=clip(d[1]+.25,0,4);
    if(c.obstruction && exposure[2]) d[1]=clip(d[1]-.25,0,4);
    if(c.help && exposure[3]) d[3]=clip(d[3]+.25,0,4);
    const skill=workScore(base),work=workScore(d), tie=rng(c.seed,`tie:${id}`)();
    const attempt=rng(c.seed,`attempt:0:${id}`);
    const interviewCenter=.8*skill+13+5*fluency-(c.policy==='private'?0:5)*sensitivity;
    const interview=clip(interviewCenter+q[Math.floor(attempt()*q.length)]+raters[Math.floor(attempt()*raters.length)]+3*c.noise*normal(attempt));
    const review=rng(c.seed,`review:${id}`);
    const terms=[work,c.visibility*visibility,c.documentation*documentation,c.disclosure*Number(disclosure),c.hearsay*Number(criticism),4*c.noise*normal(rng(c.seed,`reviewer:${id%40}`)),4*c.noise*normal(review)];
    const unclipped=terms.reduce((a,b)=>a+b,0), appraisal=clip(unclipped);
    people.push({id,dimensions:d,work,skill,interview,interviewCenter,selected:false,qualified:qualifies(work,d[0],c.threshold),appraisal,unclipped,recognized:appraisal>=75,category:appraisal>=75?'High':'Below 75',rank:null,tie,disclosure,criticism,visibility,documentation,terms});
  }
  const score=(p:Candidate)=>c.policy==='best'?p.work:c.policy==='random'?rng(c.seed,`random:${p.id}`)():p.interview;
  const selected=[...people].sort((a,b)=>score(b)-score(a)||a.tie-b.tie).slice(0,c.k);
  selected.forEach(p=>p.selected=true);
  // Peer membership is preassigned by a score-independent seeded order of hires.
  const peers=[...selected].sort((a,b)=>a.tie-b.tie);
  for(let i=0;i<peers.length;i+=20) {
    const group=peers.slice(i,i+20).sort((a,b)=>b.appraisal-a.appraisal||a.tie-b.tie), [high,middle]=allocate(group.length);
    group.forEach((p,j)=>{p.rank=j+1;if(c.forced)p.category=j<high?'High':j<high+middle?'Middle':'Low';});
  }
  return {config:c,people,hash:hash(JSON.stringify(c)),workHash:hash(JSON.stringify(people.map(p=>[p.id,p.dimensions])))};
}
export type Metric = {value:number|null;reason?:string};
const ratio=(n:number,d:number):Metric=>d?{value:n/d}:{value:null,reason:'Undefined: denominator is zero.'};
export function summarize(run:Run, criterion:'work'|'recognition'='work',view:'employer'|'reveal'='employer') {
  const ps=run.people, selected=ps.filter(p=>p.selected), pass=(p:Candidate)=>criterion==='work'?p.qualified:p.recognized;
  const tp=selected.filter(pass).length, fp=selected.length-tp;
  const fn=view==='reveal'?ps.filter(p=>!p.selected&&pass(p)).length:null;
  const tn=fn===null?null:ps.length-selected.length-fn;
  const recall=fn===null?{value:null,reason:'Unknown: rejected candidates have no observed outcomes.'}:ratio(tp,tp+fn);
  const sorted=[...ps].sort((a,b)=>b.work-a.work||a.tie-b.tie);
  const mean=(xs:Candidate[])=>xs.reduce((s,p)=>s+p.work,0)/xs.length;
  const q=fn===null?null:tp+fn;
  return {tp,fp,fn,tn,precision:ratio(tp,tp+fp),recall,fnr:recall.value===null?recall:{value:1-recall.value},accuracy:fn===null?{value:null,reason:recall.reason}:ratio(tp+tn!,ps.length),avoidable:q===null?null:Math.min(selected.length,q)-tp,unavoidable:q===null?null:Math.max(0,q-selected.length),regret:view==='reveal'?Math.max(0,mean(sorted.slice(0,selected.length))-mean([...selected].sort((a,b)=>b.work-a.work||a.tie-b.tie))):null,selectedMean:mean(selected),poolMean:view==='reveal'?mean(ps):null,recallLower:ratio(tp,tp+ps.length-selected.length),recognitionGap:view==='reveal'?ratio(ps.filter(p=>p.qualified&&!p.recognized).length,ps.filter(p=>p.qualified).length):ratio(selected.filter(p=>p.qualified&&!p.recognized).length,selected.filter(p=>p.qualified).length)};
}
export function compare(a:Run,b:Run,mode:'review'|'interview'|'workplace') {
  if(new Set(a.people.map(p=>p.id)).size!==a.people.length || new Set(b.people.map(p=>p.id)).size!==b.people.length)throw Error('Duplicate candidate IDs.');
  if(a.config.seed!==b.config.seed || a.people.length!==b.people.length || a.people.some((p,i)=>p.id!==b.people[i].id)) throw Error('Comparison requires matching candidate IDs and draws.');
  const allowed=mode==='review'?['disclosure','hearsay','visibility','documentation','forced']:mode==='interview'?['policy']:['burden','safeguards','help','obstruction'];
  for(const key of Object.keys(a.config) as (keyof Config)[]) if(a.config[key]!==b.config[key]&&!allowed.includes(key))throw Error(`Cannot change ${key} in a ${mode} comparison.`);
  if(mode==='review' && (a.workHash!==b.workHash || a.people.some((p,i)=>p.selected!==b.people[i].selected))) throw Error('Review comparison must preserve work and hiring decisions.');
  if(mode==='interview' && a.workHash!==b.workHash) throw Error('Interview comparison must preserve work.');
  return {changedDecisions:a.people.filter((p,i)=>p.selected!==b.people[i].selected).length,changedRecognition:a.people.filter((p,i)=>p.recognized!==b.people[i].recognized).length,meanRatingChange:a.people.reduce((s,p,i)=>s+b.people[i].appraisal-p.appraisal,0)/a.people.length};
}
export function exportRows(run:Run,view:'employer'|'reveal') {
  return run.people.map(p=>({id:`S-${String(p.id+1).padStart(5,'0')}`,selected:p.selected,interview:p.interview,work:view==='reveal'||p.selected?p.work:null,correctness:view==='reveal'||p.selected?p.dimensions[0]:null,qualified:view==='reveal'||p.selected?p.qualified:null,appraisal:view==='reveal'||p.selected?p.appraisal:null,category:p.selected?p.category:null,rank:p.selected?p.rank:null}));
}
export interface Replay {id:number;probability:number;question:number;rater:number;disagreement:number;}
export function replay(run:Run,ids:number[],repeats=1000):Replay[] {
  if(!Number.isSafeInteger(repeats) || repeats<1 || repeats>1000 || ids.length>100 || ids.some(id=>!Number.isSafeInteger(id)))throw Error('Replay is limited to 100 people and 1,000 attempts.');
  const c=run.config;
  const competitors=[...run.people].sort((a,b)=>b.interview-a.interview||a.tie-b.tie);
  return ids.map(id=>{
    const p=run.people[id];if(!p)throw Error('Unknown candidate.');
    const other=competitors.filter(x=>x.id!==id),cut=other[c.k-1];
    if(!cut)return {id,probability:1,question:1,rater:1,disagreement:0};
    const draw=rng(c.seed,`replay:${id}`), base=rng(c.seed,`attempt:0:${id}`);
    const qi=Math.floor(base()*50),ri=Math.floor(base()*40);
    const fixedQ=normal(rng(c.seed,`question:${qi}`))*5*c.noise;
    const fixedR=normal(rng(c.seed,`interviewer:${ri}`))*(c.policy==='structured'?2:4)*c.noise;
    const fixedE=3*c.noise*normal(base), center=p.interviewCenter;
    let all=0,question=0,rater=0,disagree=0,last=false;
    const wins=(score:number)=>score>cut.interview||(score===cut.interview&&p.tie<cut.tie);
    for(let i=0;i<repeats;i++) {
      const q=5*c.noise*normal(draw),r=(c.policy==='structured'?2:4)*c.noise*normal(draw),e=3*c.noise*normal(draw);
      const win=wins(clip(center+q+r+e)); all+=Number(win);question+=Number(wins(clip(center+q+fixedR+fixedE)));rater+=Number(wins(clip(center+fixedQ+r+fixedE)));if(i&&win!==last)disagree++;last=win;
    }
    return {id,probability:all/repeats,question:question/repeats,rater:rater/repeats,disagreement:disagree/Math.max(1,repeats-1)};
  });
}
