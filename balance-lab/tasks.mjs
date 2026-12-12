import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {battle,cards,civilizations,arenas,activeCards,isActiveCard} from '../battle.js';
import {engine,fixture,run} from './core.mjs';
import {matrix,scenario,synergy,paired,civDeck} from './analysis.mjs';
import {testCampaign} from './campaign.mjs';
import {optimize,compare} from './optimize.mjs';
import {batch} from './batch.mjs';
export function replay(dir,id,frames=false){
 const m=JSON.parse(readFileSync(join(dir,'manifest.json'))),r=JSON.parse(readFileSync(join(dir,'replays',id+'.json')));
 if(m.engine!==engine)throw Error('Replay requires original engine '+m.engine);
 if(r.error)throw Error('Failed fixture: '+r.error);
 const change=m.change,card=change&&cards[change.id],original=card?.[change?.key],trace=[];
 try{
  if(change)card[change.key]=change.value;
  const again=run(r.config,r.commands,frames?f=>trace.push(f):undefined);
  if(again.hash!==r.hash||again.eventHash!==r.eventHash)throw Error('Replay diverged');
  return {id,hash:r.hash,result:r.result,frames:trace,commands:r.commands,config:r.config};
 }finally{if(change)card[change.key]=original}
}
export async function execute(cmd,o){
 const dir=o.dir||'reports/lab';
 const num=(key,fallback,min,max)=>{const value=Number(o[key]??fallback);if(!Number.isInteger(value)||value<min||value>max)throw Error('Invalid '+key);return value};
 const seed=num('seed',42,0,2**30),pairs=num('pairs',5,1,5000),workers=num('workers',2,1,32);
 const a=num('a',0,0,cards.length-1),b=num('b',4,0,cards.length-1),map=num('map',0,0,arenas.length-1),ai=o.ai||'tactical';
 if(!['random','tactical','strategic'].includes(ai))throw Error('Unknown AI');
 if(cmd==='replay')return replay(dir,num('id',0,0,1e7));
 if(cmd==='compare')return compare(dir,o.candidate);
 mkdirSync(dir,{recursive:true});
 if(cmd==='matrix'){
  const civs=o.civ?[o.civ]:civilizations;if(!civs.every(c=>civilizations.includes(c)))throw Error('Unknown civilization');
  return (await matrix(pairs,dir,workers,seed,civs,ai,num('heroes',3,3,5),o.map==null?undefined:map,num('level',1,1,10))).summary;
 }
 if(cmd==='synergy')return synergy(a,b,dir,seed,pairs,workers,o.c?num('c',0,0,cards.length-1):null);
 if(cmd==='optimize')return optimize(dir,a,o.key||'hp',pairs,seed,workers);
 if(cmd==='counter'){
  const rows=activeCards.map(c=>scenario(a,c.id,map,o.mode||'duel'));
  const matrix=rows.map((r,i)=>({opponent:activeCards[i].id,name:activeCards[i].name,status:r.status,reason:r.reason,
   deploymentHpLoss:r.runs?r.runs.reduce((sum,x)=>sum+x.plays.reduce((s,p,i)=>s+(p.side===x.side?(x.combat[i]?.effectiveDamage||0):0),0),0)/r.runs.length:null,details:r}));
  writeFileSync(join(dir,'counter.json'),JSON.stringify(matrix));return {cases:rows.length,available:rows.filter(r=>r.status==='ok').length};
 }
 if(cmd==='campaign'||cmd==='scenario'){
  const result=cmd==='campaign'?testCampaign(seed):scenario(a,b,map,o.mode);
  writeFileSync(join(dir,cmd+'.json'),JSON.stringify(result));return result;
 }
 if(cmd!=='sim')throw Error('Unknown experiment');
 const configs=Array.from({length:pairs},(_,i)=>{
  const c=fixture(seed+i,map);
  if(o.policy==='fixed'){
   const formal=battle(null,arenas[map]);c.decks=[formal.teams[1].order,formal.teams[-1].order];
  }else if(o.civ){if(!civilizations.includes(o.civ))throw Error('Unknown civilization');c.decks[0]=civDeck(o.civ,seed+i,o.style||'random')}
  if(o.level)c.level=num('level',1,1,10);
  return paired({...c,ai:[ai,ai]});
 }).flat();
 const {summary}=await batch(dir,configs,workers);if(summary.failures)throw Error('Failed matches. See '+dir);return summary;
}
