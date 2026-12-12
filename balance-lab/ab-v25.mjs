import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {writeFileSync,readFileSync} from 'node:fs';
import {interval,paired} from './analysis.mjs';
import {engine,rng,sample,run} from './core.mjs';
const data=JSON.parse(readFileSync(new URL('../v25-results.json',import.meta.url)));
if(engine!==data.engine)throw Error('Version mismatch');
const keys=['魏','蜀','吴','B01','B02','B03','B04','B05','B06'];
if(!isMainThread){
 const rows=[];
 for(let i=workerData;i<data.rows.length;i+=8){
  const {a,b,map,seed,ai,flip,results}=data.rows[i];
  const r=rng(seed);
  const c=paired({level:1,seed,map,ai,decks:[sample(data.rosters[a],r),sample(data.rosters[b],r)],factions:[data.countries[a],data.countries[b]]})[Number(flip)];
  const [,dealt,taken,triggers]=results[3];
  if(i%40===0){const check=run(c).result;if((check.own-check.foe)*(flip?-1:1)!==dealt-taken)throw Error('Sample mismatch')}
  const changes={};
  for(const key of new Set(triggers.map(t=>t.split(':')[1]))){
   const {result}=run({...c,flags:{[key]:false}});
   const net=(result.own-result.foe)*(flip?-1:1);
   changes[key]=dealt-taken-net;
  }
  rows.push({seed,i,changes});
 }
 parentPort.postMessage(rows);
}else{
 const rows=(await Promise.all(Array.from({length:8},(_,i)=>new Promise((resolve,reject)=>{
  const w=new Worker(new URL(import.meta.url),{workerData:i});w.on('message',resolve);w.on('error',reject);
 })))).flat().sort((a,b)=>a.i-b.i);
 const summary={};
 for(const key of keys){
  const country=Math.floor(keys.indexOf(key)<3?keys.indexOf(key):(keys.indexOf(key)-3)/2);
  const delta=[],triggered=[];
  for(const {i,changes} of rows){
   const {a,b}=data.rows[i];if(a!==country&&b!==country)continue;
   const d=(changes[key]||0)*(a===country?1:-1);
   delta.push(d);if(key in changes)triggered.push(d);
  }
  const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;
  summary[key]={n:delta.length,triggered:triggered.length,delta:mean(delta),conditional:mean(triggered),ci:interval(delta.filter((_,i)=>!(i%2)).map((d,i)=>(d+delta[i*2+1])/2))};
 }
 console.log(summary);writeFileSync('v25-ab.json',JSON.stringify({engine,summary,rows}));
}
