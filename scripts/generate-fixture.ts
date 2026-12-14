import {writeFileSync} from 'node:fs';
import {simulate,defaults,summarize,exportRows} from '../src/engine';
const run=simulate({...defaults,n:20,k:5});
writeFileSync('tests/fixtures/baseline.json',JSON.stringify({config:run.config,draws:run.people.map(p=>({id:p.id,dimensions:p.dimensions,work:p.work,interview:p.interview,tie:p.tie,appraisal:p.appraisal,selected:p.selected})),expected:summarize(run,'work','reveal'),employer:exportRows(run,'employer')},null,2)+'\n');
