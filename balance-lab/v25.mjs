import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {writeFileSync} from 'node:fs';
import {run,engine,rng,sample} from './core.mjs';
import {paired} from './analysis.mjs';
import {activeCards} from '../battle.js';
const rosters=[[0,57,6,12,2,20,113,85],[65,69,70,76,89,1,113,2],[98,104,100,102,2,113,20,85],[75,6,101,85,113,1,20,2]];
const countries=['魏','蜀','吴',''];
const modes=['baseline','faction_only','bond_only','both'];
const strategies=['strategic','tactical','random'];
const n=Number(process.argv[2]||125);
if(!isMainThread){
 const rows=[];
 for(let i=workerData;i<n*4;i+=8){
  const seed=(i<n*2?250000:550000)+i,r=rng(seed),a=i%4,b=(a+1+Math.floor(i/4)%3)%4;
  const config={seed,level:1,map:Math.floor(i/12)%3,decks:[sample(rosters[a],r),sample(rosters[b],r)],factions:[countries[a],countries[b]],ai:[strategies[i%3],strategies[Math.floor(i/3)%3]]};
  for(const c of paired(config)){
   const results=modes.map((mode,k)=>{
    const m=run({...c,flags:{enableFactionBonus:!!(k&1),enableHeroBonds:!!(k&2)}});
    const {own,foe,winner}=m.result;
    return [c.flipped?-winner:winner,c.flipped?2690-own:2690-foe,c.flipped?2690-foe:2690-own,m.triggers.map(t=>(c.flipped?-t.side:t.side)+':'+t.key)];
   });
   rows.push({seed,a,b,map:c.map,ai:config.ai,flip:!!c.flipped,results});
  }
 }
 parentPort.postMessage(rows);
}else{
 const rows=(await Promise.all(Array.from({length:8},(_,i)=>new Promise((resolve,reject)=>{
  const w=new Worker(new URL(import.meta.url),{workerData:i});w.on('message',resolve);w.on('error',reject);
 })))).flat().sort((a,b)=>a.seed-b.seed);
 const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;
 function summarize(list){
  return modes.map((mode,k)=>{
   const values=list.map(row=>row.results[k]),damage=values.map(v=>v[1]).sort((a,b)=>a-b);
   const wins=values.filter(v=>v[0]===1).length,N=list.length,p=wins/N,z=1.96;
   const err=z*Math.sqrt(p*(1-p)/N+z*z/(4*N*N)),mid=p+z*z/(2*N);
   const triggers={};
   for(const v of values)for(const key of v[3])triggers[key]=(triggers[key]||0)+1;
   const diff=list.map(({results:v})=>v[k][1]-v[k][2]-v[0][1]+v[0][2]);
   const pairedDiff=diff.filter((_,i)=>i%2===0).map((x,i)=>(x+diff[i*2+1])/2);
   const r=rng(25),boots=Array.from({length:500},()=>mean(pairedDiff.map(()=>pairedDiff[Math.floor(r()*pairedDiff.length)]))).sort((a,b)=>a-b);
   return {mode,N,wins,draws:values.filter(v=>!v[0]).length,winWilson95:[mid-err,mid+err].map(x=>x/(1+z*z/N)),avg:mean(damage),median:damage[Math.floor(N/2)],p90:damage[Math.floor(.9*N)],net:mean(values.map(v=>v[1]-v[2])),delta:mean(diff),paired95:[boots[12],boots[487]],triggers};
  });
 }
 const split={};
 for(const holdout of [false,true])for(let a=0;a<4;a++)split[(holdout?'verify':'train')+a]=summarize(rows.filter(v=>v.a===a&&(v.seed>=550000)===holdout));
 const total=summarize(rows);
 writeFileSync('v25-results.json',JSON.stringify({engine,rosters,countries,modes,total,split,rows}));
 console.log(total);
}
