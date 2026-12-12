import {activeCards,cards,arenas,civilizations,cardType,battle,play,step} from '../battle.js';
import {rng,sample,fixture} from './core.mjs';
import {batch} from './batch.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
const thresholds=JSON.parse(readFileSync(new URL('./thresholds.json',import.meta.url),'utf8'));
export function scoreStats(results){
 const n=results.length,w=results.filter(v=>v===1).length,d=results.filter(v=>v===0).length;
 return {n,w,d,l:n-w-d,win:n?w/n:null,draw:n?d/n:null,score:n?(w+.5*d)/n:null};
}
// Resample whole paired seeds rather than treating swapped seats as independent.
export function interval(values){
 if(values.length<2)return null;
 const r=rng(4531),samples=[];
 for(let i=0;i<1000;i++){let sum=0;for(let j=0;j<values.length;j++)sum+=values[Math.floor(r()*values.length)];samples.push(sum/values.length)}
 samples.sort((a,b)=>a-b);return [samples[24],samples[974]];
}
export function civDeck(civ,seed,style='random',heroCount=3){
 const r=rng(seed),heroes=sample(activeCards.filter(c=>c.hero&&c.civilization===civ),r);
 const neutral=sample(activeCards.filter(c=>!c.civilization),r);
 const weight=c=>({rush:-c.cost,heavy:c.cost,swarm:c.count,building:Number(c.stationary),range:c.range,defense:c.hp/(c.cost||1),split:c.speed}[style]||0);
 if(style!=='random'){heroes.sort((a,b)=>weight(b)-weight(a));neutral.sort((a,b)=>weight(b)-weight(a))}
 return sample([...heroes.slice(0,heroCount),...neutral.slice(0,8-heroCount)],r).map(c=>c.id);
}
export function paired(c){return [c,{...c,decks:[...c.decks].reverse(),ai:[...c.ai].reverse(),...(c.factions?{factions:[...c.factions].reverse()}:{}),flipped:true}]}
export async function matrix(pairs,dir,workers,seed,filter=civilizations,profile='tactical',heroCount=3,map,level=1){
 const configs=[],styles=['random','rush','heavy','swarm','range','defense','building','split'];
 for(let i=0;i<filter.length;i++)for(let j=i;j<filter.length;j++)for(let k=0;k<pairs;k++){
  const s=k+seed,style=styles[k%styles.length],a=filter[i],b=filter[j];
  const c={...fixture(s,map),level,civs:[a,b],factions:[a,b],style,ai:[profile,profile],decks:[civDeck(a,s,style,heroCount),civDeck(b,s,style,heroCount)]};
  configs.push(...paired(c));
 }
 const {rows,summary}=await batch(dir,configs,workers);
 const groups=new Map();
 for(const r of rows){
  const cfg=configs[r.id],key=cfg.civs.join('/');if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(r);
 }
 const result=Array.from(groups,([pair,rows])=>{
  const valid=rows.filter(r=>!r.error),scores=[];
  for(let i=0;i<rows.length;i+=2){const [a,b]=rows.slice(i,i+2);if(!a.error&&!b.error)scores.push(.5+(a.result.winner-b.result.winner)/4)}
  return {pair,...scoreStats(valid.map(r=>r.result.winner*(r.config.flipped?-1:1))),firstSeat:scoreStats(valid.map(r=>r.result.winner)).score,interval:interval(scores),pairs:scores.length,lowConfidence:scores.length<thresholds.minimumPairs,errors:rows.length-valid.length};
 });
 const overall=filter.map(civ=>{
  const opponents=result.filter(r=>r.pair.split('/').includes(civ)&&r.pair!==civ+'/'+civ&&r.score!==null);
  const scores=opponents.map(r=>r.pair.startsWith(civ+'/')?r.score:1-r.score);
  return {civ,opponents:scores.length,equalOpponentScore:scores.length?scores.reduce((a,b)=>a+b)/scores.length:null,mirror:result.find(r=>r.pair===civ+'/'+civ)};
 });
 writeFileSync(dir+'/civilizations.json',JSON.stringify(overall));
 writeFileSync(dir+'/matrix.json',JSON.stringify(result));
 writeFileSync(dir+'/matchups.csv','pair,n,w,d,l,win,draw,score,firstSeat\n'+result.map(r=>[r.pair,r.n,r.w,r.d,r.l,r.win,r.draw,r.score,r.firstSeat].join(',')).join('\n'));
 const totals=new Map(),findings=[];
 for(const r of rows){
  if(r.error){findings.push({severity:'error',id:r.id,error:r.error});continue}
  for(const [index,p] of r.plays.entries()){
   const t=totals.get(p.id)||{count:0,cost:0,towerDamage:0,kills:0,damage:0,overflow:0,absorbed:0,healing:0,unitTicks:0};t.count++;t.cost+=p.cost;t.towerDamage+=p.towerDamage||0;t.kills+=p.kills||0;const hit=r.metrics?.[index];t.damage+=hit?.damage||0;t.overflow+=hit?.overflow||0;t.absorbed+=hit?.absorbed||0;t.healing+=hit?.healing||0;t.unitTicks+=hit?.unitTicks||0;totals.set(p.id,t);
  }
 }
 for(const g of result)if(!g.lowConfidence&&g.interval&&(g.interval[0]>thresholds.high||g.interval[1]<thresholds.low))findings.push({severity:'review',rule:'paired-score',...g,evidence:groups.get(g.pair).slice(0,2).map(r=>r.id)});
 writeFileSync(dir+'/findings.json',JSON.stringify(findings));
 writeFileSync(dir+'/cards.csv','id,name,deployments,cost,towerDamage,kills,towerDamagePerCost,effectiveDamage,overflow,shieldAbsorbed,damagePerCost,healing,unitSeconds,effectiveDpsPerUnitSecond\n'+[...totals].map(([id,t])=>[id,cards[id].name,t.count,t.cost,t.towerDamage,t.kills,t.towerDamage/t.cost,t.damage,t.overflow,t.absorbed,t.damage/t.cost,t.healing,t.unitTicks/30,t.unitTicks?t.damage/(t.unitTicks/30):null].join(',')).join('\n'));
 return {summary,result};
}
export function scenario(a,b,map=0,mode='duel'){
 const modes=['duel','equal-cost','distance','swarm','siege','spell','support','split'];
 if(!modes.includes(mode))throw Error('Unknown scenario');
 if(![a,b].every(id=>activeCards.some(c=>c.id===id)))throw Error('Unknown card');
 if(!arenas[map])throw Error('Unknown map');
 if(mode==='equal-cost'&&cards[a].cost!==cards[b].cost)return {status:'N/A',reason:'部署费用不同'};
 if(mode==='swarm'&&cards[b].count<2)return {status:'N/A',reason:'守方不是多单位卡'};
 if(mode==='siege'&&(!cards[a].hp||!cards[b].stationary))return {status:'N/A',reason:'需要部队对固定建筑'};
 if(mode==='spell'&&cards[a].hp)return {status:'N/A',reason:'攻方不是消耗卡'};
 if(mode==='support'&&![36,37,38].includes(a)&&!['heal','allyBoost','allyTowerHit','protect','march'].includes(cards[a].skill?.key))return {status:'N/A',reason:'需要治疗或增益卡'};
 if(!cards[a].hp&&!cards[b].hp)return {status:'N/A',reason:'没有可供消耗卡交互的部队'};
 const runs=[];
 for(const side of [1,-1])for(const depth of (mode==='distance'?[2.8,4.2]:[3.6]))for(const assisted of (mode==='support'?[false,true]:[false])){
  const g=battle({flags:{enableHeroBonds:false}},arenas[map]);g.ai=Infinity;
  const inputs=mode==='support'?[[b,-side],[a,side]]:[[a,side],[b,-side]].sort((x,y)=>Number(!cards[x[0]].hp)-Number(!cards[y[0]].hp));
  const support=activeCards.filter(c=>c.hp&&!c.stationary&&c.id!==a&&c.id!==b&&(![0,57].includes(a)||c.hero)).sort((x,y)=>x.cost-y.cost)[0].id;
  const joined=mode==='support'||mode==='split';
  const deployLog=[],combat={};
  function measure(index){
   return combat[index]??={effectiveDamage:0,overflow:0,shieldAbsorbed:0,towerDamage:0,healing:0,firstEffectiveHit:null,targets:new Set()};
  }
  g.observeStrike=h=>{
   if(h.playIndex==null)return;
   const m=measure(h.playIndex);m.effectiveDamage+=h.damage;m.overflow+=h.overflow;m.shieldAbsorbed+=h.absorbed;
   if(h.target.building)m.towerDamage+=h.damage;
   if(h.damage){m.firstEffectiveHit??=g.elapsed;m.targets.add(h.target)}
  };
  g.observeHeal=(i,target,n)=>{if(i!=null)measure(i).healing+=n};

  for(const [id,s] of inputs){
   const t=g.teams[s],pool=activeCards.filter(c=>c.id!==id&&c.id!==support).slice(0,6).map(c=>c.id);
   if(joined)t.energy=10;
   t.order=[id,support,...pool];t.hand=t.order.slice(0,4);t.queue=t.order.slice(4);
   if(s===side&&joined){
    if(!play(g,s,1,{x:mode==='split'?-g.arena.bridge:g.arena.bridge,z:s*depth}))return {status:'N/A',reason:'支援单位无法部署'};
    deployLog.push({time:g.elapsed,id:support,side:s});
    if(mode==='support'){
     for(let i=0;i<240&&!g.result;i++){step(g,1/30);g.events.length=0}
     if(!assisted)continue;
    }
   }
   const target=g.units.find(u=>mode==='support'?u.side===s:u.side!==s),p=!cards[id].hp&&target?{x:target.x,z:target.z}:{x:g.arena.bridge,z:s*depth};
   if(id===102)p.z=-s*2.6;
   if(!play(g,s,0,p))return {status:'N/A',reason:'该初始位置或目标不符合正式部署规则'};
   deployLog.push({time:g.elapsed,id,side:s,...p});
  }
  let ticks=0;const firstHit={},damage={},dead={};
  while(!g.result&&(g.units.length||g.drops.length||g.groundSkills.length||g.pendingRain.length)&&ticks<1800){
   step(g,1/30);ticks++;
   for(const e of g.events){
    const s=e.source?.side??e.side;
    if(e.damage>0&&e.source?.building!==true){firstHit[s]??=ticks;damage[s]=(damage[s]||0)+e.damage}
    if(e.damage>0&&!e.target.building&&e.hp===0)dead[e.target.side]??=ticks;
   }
   g.events.length=0;
  }
  for(const [index,m] of Object.entries(combat)){
   m.targets=m.targets.size;m.damagePerEnergy=m.effectiveDamage/g.plays[index].cost;
  }
  runs.push({side,depth,assisted,combat,deployLog,elapsed:g.elapsed,ticks,firstHit,damage,firstDeath:dead,plays:g.plays,remaining:g.units.map(u=>({id:u.id,side:u.side,hp:u.hp})),exchanges:g.exchanges});
 }
 return {status:'ok',a,b,map,mode,level:1,towers:true,timeLimit:60,runs};
}
export async function synergy(a,b,dir,seed,pairs,workers,third=null){
 const ids=third===null?[a,b]:[a,b,third];
 if(!ids.every(id=>activeCards.some(c=>c.id===id)))throw Error('Unknown card');
 const used=new Set(ids);
 const controls=ids.map(id=>{
  const alt=activeCards.find(c=>!used.has(c.id)&&c.cost===cards[id].cost&&cardType(c)===cardType(cards[id]));
  if(alt)used.add(alt.id);return alt?.id;
 });
 if(new Set(ids).size!==ids.length||controls.includes(undefined)){
  const result={status:'N/A',reason:'没有独立的同类型同费替换位'};writeFileSync(dir+'/synergy.json',JSON.stringify(result));return result;
 }
 const variants=2**ids.length,configs=[];
 for(let i=0;i<pairs;i++){
  const c=fixture(seed+i),tail=c.decks[0].filter(id=>!used.has(id)),needed=8-ids.length;
  for(const card of activeCards)if(tail.length<needed&&!used.has(card.id)&&!tail.includes(card.id))tail.push(card.id);
  for(let mask=0;mask<variants;mask++){
   const slots=ids.map((id,j)=>(mask&(1<<j))?id:controls[j]);
   configs.push(...paired({...c,decks:[[...slots,...tail.slice(0,needed)],c.decks[1]],ai:['tactical','tactical']}));
  }
 }
 const {rows}=await batch(dir,configs,workers),effects=[];
 for(let i=0;i<rows.length;i+=variants*2){
  const group=rows.slice(i,i+variants*2);if(group.some(r=>r.error))continue;
  let effect=0;
  for(let mask=0;mask<variants;mask++){
   const score=.5+(group[mask*2].result.winner-group[mask*2+1].result.winner)/4;
   const missing=ids.filter((_,j)=>!(mask&(1<<j))).length;
   effect+=missing%2?-score:score;
  }
  effects.push(effect);
 }
 const report={ids,controls,pairs:effects.length,effect:effects.length?effects.reduce((a,b)=>a+b)/effects.length:null,interval:interval(effects),evidence:'replays/'};
 writeFileSync(dir+'/synergy.json',JSON.stringify(report));return report;
}
