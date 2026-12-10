import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {activeCards} from '../battle.js';
import {run,sample,rng} from './core.mjs';
const factions=['魏','蜀','吴'];
if(isMainThread){
 await Promise.all(factions.flatMap((a,i)=>factions.slice(i).map(b=>new Promise((resolve,reject)=>{
  const w=new Worker(new URL(import.meta.url),{workerData:[a,b]});
  w.on('message',console.log);w.on('error',reject);w.on('exit',code=>code?reject(Error(String(code))):resolve());
 }))));
}else{
 const [a,b]=workerData, rounds=a===b?50:100,wins=[0,0,0],unavailable=[0,0];
 for(let seed=0;seed<rounds;seed++){
  const random=rng(Math.imul(seed+91281,2654435761));
  const neutral=sample(activeCards.filter(c=>!c.hero),random).slice(0,4);
  const decks=[a,b].map(f=>sample([...neutral,...sample(activeCards.filter(c=>c.civilization===f),random).slice(0,4)],random).map(c=>c.id));
  if(a===b)decks[1]=decks[0].slice();
  for(const flipped of [false,true]){
   const match=run({seed,map:seed%3,decks:flipped?decks.slice().reverse():decks,flipped,level:1,ai:['strategic','strategic']});
   match.openingUnavailable.forEach((v,i)=>unavailable[flipped?1-i:i]+=v);
   const winner=match.result.winner*(flipped?-1:1);wins[winner===1?0:winner===-1?1:2]++;
  }
 }
 parentPort.postMessage({a,b,games:rounds*2,wins,unavailable:unavailable.map(v=>+(v/(rounds*2)).toFixed(2)),score:(wins[0]+wins[2]/2)/(rounds*2)});
}
