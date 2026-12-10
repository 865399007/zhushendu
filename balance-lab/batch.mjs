import {Worker} from 'node:worker_threads';
import {mkdirSync,readFileSync,writeFileSync,existsSync,renameSync} from 'node:fs';
import {join} from 'node:path';
import {performance} from 'node:perf_hooks';
import {digest,engine} from './core.mjs';
export async function batch(dir,configs,workers=1,change=null){
 if(!Number.isInteger(workers)||workers<1||workers>32||!configs.length)throw Error('Invalid worker or match count');
 mkdirSync(join(dir,'replays'),{recursive:true});
 const signature=digest([engine,configs,change,readFileSync(new URL('./core.mjs',import.meta.url),'utf8')]);
 const manifest=join(dir,'manifest.json');
 if(existsSync(manifest)&&JSON.parse(readFileSync(manifest)).signature!==signature)throw Error('Output directory belongs to another experiment');
 const save=(file,data)=>{writeFileSync(file+'.tmp',JSON.stringify(data));renameSync(file+'.tmp',file)};
 save(manifest,{signature,engine,change,configs,workers});
 const rows=[],pending=[];
 configs.forEach((config,id)=>{
  const file=join(dir,'replays',id+'.json');
  const previous=existsSync(file)&&JSON.parse(readFileSync(file));
  if(previous&&!previous.error)rows[id]=previous;else pending.push(id);
 });
 const start=performance.now();let cursor=0,peak=process.memoryUsage().rss;
 const memory=setInterval(()=>{peak=Math.max(peak,process.memoryUsage().rss)},25);
 try{await Promise.all(Array.from({length:Math.min(workers,pending.length)},async()=>{
  const w=new Worker(new URL('./worker.mjs',import.meta.url),{execArgv:[]});
  try{while(cursor<pending.length){
   const id=pending[cursor++];
   let row;try{row=await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>error(Error("MATCH_TIMEOUT "+id)),60000);
    function clean(){clearTimeout(timer);w.off('message',message);w.off('error',error)}
    function message(x){clean();resolve(x)}function error(e){clean();reject(e)}
    w.once('message',message);w.once('error',error);w.postMessage({id,config:configs[id],change});
   });
   }catch(e){row={id,config:configs[id],error:String(e.stack)};save(join(dir,'replays',id+'.json'),row);throw e}
   save(join(dir,'replays',id+'.json'),row);rows[id]=row;
   if((id+1)%50===0)console.error('Completed match',id+1,'of',configs.length);
  }}finally{await w.terminate()}
 }))}finally{clearInterval(memory)}
 const elapsed=(performance.now()-start)/1000;
 const compact=rows.map(({commands,plays,exchanges,...row})=>row);
 writeFileSync(join(dir,'matches.jsonl'),compact.map(x=>JSON.stringify(x)).join('\n')+'\n');
 const valid=rows.filter(r=>!r.error);
 const summary={games:rows.length,valid:valid.length,failures:rows.length-valid.length,ticks:valid.reduce((s,r)=>s+r.ticks,0),executed:pending.length,seconds:elapsed,gamesPerSecond:pending.length/elapsed,peakSampledRss:peak};
 save(join(dir,'summary.json'),summary);return {rows,summary};
}

