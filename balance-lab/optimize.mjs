import {readFileSync,writeFileSync} from 'node:fs';
import {cards,isActiveCard,activeCards} from '../battle.js';
import {batch} from './batch.mjs';import {fixture,digest} from './core.mjs';import {interval,paired} from './analysis.mjs';
const read=(dir,file)=>JSON.parse(readFileSync(dir+'/'+file));
function results(dir){return readFileSync(dir+'/matches.jsonl','utf8').trim().split('\n').map(s=>JSON.parse(s))}
export function compare(base,candidate){
 const a=read(base,'manifest.json'),b=read(candidate,'manifest.json');
 if(digest(a.configs)!==digest(b.configs))throw Error('Match definitions or seeds differ');
 const baseRows=results(base),newRows=results(candidate),blocks=new Map(),baseScores=[],scores=[];
 if(baseRows.length!==a.configs.length||newRows.length!==baseRows.length)throw Error('Incomplete report');
 for(let i=0;i<baseRows.length;i++){
  const x=baseRows[i],y=newRows[i];if(x.id!==i||y.id!==i||x.error||y.error)throw Error('Invalid comparison pair '+i);
  const sign=x.config.flipped?-1:1,old=.5+x.result.winner*sign/2,score=.5+y.result.winner*sign/2;
  baseScores.push(old);scores.push(score);
  const group=blocks.get(x.config.seed)||[];group.push(score-old);blocks.set(x.config.seed,group);
 }
 const mean=a=>a.reduce((s,v)=>s+v,0)/a.length,groups=[...blocks.values()].map(mean);
 return {baselineEngine:a.engine,candidateEngine:b.engine,change:b.change,n:scores.length,seeds:groups.length,base:mean(baseScores),candidate:mean(scores),delta:mean(groups),interval:interval(groups),lowConfidence:groups.length<50};
}
export async function optimize(dir,id,key,pairs,seed,workers){
 if(!isActiveCard(id)||!['hp','dmg'].includes(key)||!(cards[id][key]>0))throw Error('Expected active card and positive hp or dmg');
 function fixtures(start){return Array.from({length:pairs},(_,i)=>{
  const c=fixture(start+i);
  const other=activeCards.find(x=>!c.decks[1].includes(x.id)&&x.id!==id).id;
  c.decks=[[id,...c.decks[0].filter(n=>n!==id)].slice(0,8),c.decks[1].map(n=>n===id?other:n)];
  c.ai=['tactical','tactical'];return paired(c);
 }).flat()}
 const training=fixtures(seed),base=dir+'/base';await batch(base,training,workers);
 const options=[];
 for(const factor of [.9,.95,1.05,1.1]){
  const change={id,key,value:Math.round(cards[id][key]*factor)},path=dir+'/candidate-'+factor;
  await batch(path,training,workers,change);options.push(compare(base,path));
 }
 const best=[...options].sort((a,b)=>Math.abs(a.candidate-.5)-Math.abs(b.candidate-.5))[0];
 const validationSeed=seed+pairs+1000,checks=fixtures(validationSeed);
 await batch(dir+'/validation-base',checks,workers);await batch(dir+'/validation-candidate',checks,workers,best.change);
 const report={id,key,original:cards[id][key],objective:'探索性：该固定替换位与抽样对手的得分率距 0.5 的距离',options,validation:{seed:validationSeed,...compare(dir+'/validation-base',dir+'/validation-candidate')}};
 writeFileSync(dir+'/optimization.json',JSON.stringify(report));return report;
}
