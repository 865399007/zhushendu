import {chapters} from '../campaign-stages.js';
import {stageBattle,starterDeck,step} from '../battle.js';
import {decision,rng} from './core.mjs';

export function campaign(){
 return chapters.flatMap(ch=>ch.stages.map(s=>({id:s.id,chapter:ch.name,
  status:s.config?'playable':'N/A',name:s.config?.name,reason:s.config?undefined:'正式关卡尚无可执行配置',
  n:0,rate:null,byAI:{random:null,tactical:null,strategic:null}})));
}
export function testCampaign(seed=42){
 const reports=campaign();
 const decks=[starterDeck,[0,2,3,113,6,10,20,22],[8,1,85,74,92,73,35,113]];
 for(const stage of chapters.flatMap(ch=>ch.stages).map(s=>s.config).filter(Boolean)){
  const report=reports.find(r=>r.id===stage.id);report.matches=[];
  for(const policy of ['random','tactical','strategic']){
   for(const deck of (stage.loan?[stage.loan]:decks)){
    const attempts=policy==='random'?5:1;
    for(let i=0;i<attempts;i++){
     const g=stageBattle({deck},stage),random=rng(seed+i);
     let ticks=0;
     while(!g.result){
      if(ticks>=5402)throw Error('Campaign tick limit '+stage.id);
      if(ticks%30===0)decision(g,1,policy,random);
      step(g,1/30);g.events.length=0;ticks++;
     }
     report.matches.push({policy,deck,seed:seed+i,ticks,winner:g.result.winner,openingPlayed:g.openingIndex});
    }
   }
   const runs=report.matches.filter(m=>m.policy===policy);
   report.byAI[policy]=runs.filter(m=>m.winner===1).length/runs.length;
  }
  report.n=report.matches.length;report.rate=report.matches.filter(m=>m.winner===1).length/report.n;
 }
 return reports;
}
