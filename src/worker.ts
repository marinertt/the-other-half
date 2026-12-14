import {simulate,replay,type Config} from './engine';
self.onmessage=(event:MessageEvent<{id:number;config:Config;replay?:boolean}>)=>{
  try {
    const run=simulate(event.data.config);
    if(event.data.replay){
      const sorted=[...run.people].sort((a,b)=>b.interview-a.interview||a.tie-b.tie);
      const ids=[sorted[0].id,sorted[Math.max(0,run.config.k-1)].id,sorted[Math.min(sorted.length-1,run.config.k)].id];
      self.postMessage({id:event.data.id,run,replays:replay(run,ids)});
    } else self.postMessage({id:event.data.id,run});
  }catch(error){self.postMessage({id:event.data.id,error:String(error)});}
};
