import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {cards,activeCards,arenas,battle,play,valid,step,decide,starterDeck,isActiveCard} from '../battle.js';
export const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
export const engine=digest(['battle','combat-rules','cards','synergy'].map(name=>readFileSync(new URL('../'+name+'.js',import.meta.url),'utf8').replaceAll('\r','')));
export function rng(seed){
 let x=seed>>>0;
 return ()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296};
}
export function sample(items,r){
 const a=items.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
export function fixture(seed,map=seed%arenas.length){
 const r=rng(seed);
 return {seed,map,decks:[0,1].map(()=>sample(activeCards,r).slice(0,8).map(c=>c.id)),ai:['random','random'],level:1};
}
export function decision(g,side,type,r){
 if(type==='tactical'){decide(g,side);return}
 const t=g.teams[side],foes=g.units.filter(u=>u.side!==side),friends=g.units.filter(u=>u.side===side);
 const points=[...foes,...friends];
 for(const x of [-g.arena.bridge,g.arena.bridge])for(const z of [-2.6,0,2.2,4.2,6.4])points.push({x,z:z*side});
 const actions=[];
 for(const [slot,id] of t.hand.entries()){
  const c=cards[id];if(t.energy<c.cost)continue;
  for(const p of points){
   if(!valid(g,side,id,p))continue;
   actions.push({slot,p});
  }
 }
 if(!actions.length)return;
 if(type==='strategic'){
  const team=g.teams[side],city=g.buildings.find(b=>b.side===side&&b.core);
  const enemySpend=g.plays.filter(p=>p.side!==side&&g.elapsed-p.time<5).reduce((sum,p)=>sum+p.cost,0);
  let best=null,high=0;
  for(const action of actions){
   const c=cards[team.hand[action.slot]],x=Math.sign(action.p.x),laneFriends=friends.filter(u=>Math.sign(u.x)===x);
   const threats=foes.filter(u=>Math.sign(u.x)===x&&u.z*side>0);
   const hits=foes.filter(u=>Math.hypot(u.x-action.p.x,u.z-action.p.z)<2).length;
   const urgent=threats.some(u=>Math.hypot(u.x-city.x,u.z-city.z)<5);
   const nextHand=team.hand.map((id,i)=>i===action.slot?team.queue[0]:id);
   const followup=Math.max(0,...nextHand.map(id=>{const next=cards[id];
    if(next.cost>team.energy-c.cost+1)return 0;
    return Number(next.range>2&&c.hp>200)+Number(next.hp>0&&c.range>2);
   }));
   let value=c.hp?1+Number(urgent)*3+Math.min(2,laneFriends.length)*Number(c.range>2):hits*1.6;
   if(c.stationary&&!threats.length)value-=2;
   if(c.structuresOnly&&!threats.length)value+=Math.min(2,enemySpend/4);
   value+=followup*.7-Math.abs(action.p.z*side-(urgent?5:2.2))*.2;
   if(team.energy-c.cost<2&&!urgent)value-=1.5;
   if(value>high){best=action;high=value}
  }
  if(best)play(g,side,best.slot,best.p);
  return;
 }
 if(type!=='random')throw Error('Unknown AI '+type);
 const action=actions[Math.floor(r()*(actions.length+1))];
 if(action)play(g,side,action.slot,action.p);
}
export function run(config,replay,onFrame){
 const {seed,map,decks,ai,level}=config;
 if(!Number.isInteger(seed)||!Number.isInteger(level)||level<1||level>10||!ai.every(v=>['random','strategic','tactical'].includes(v))||!arenas[map]||decks.length!==2||!decks.every(d=>d.length===8&&new Set(d).size===8&&d.every(isActiveCard)))throw Error('Illegal fixture');
 const g=battle({pve:true,enemyDeck:decks[1],selectedFaction:config.factions?.[0],enemyFaction:config.factions?.[1],flags:config.flags,deck:decks[0],levels:Array.from({length:cards.length},()=>level)},arenas[map]);
 g.ai=Infinity;
 const enemy=g.teams[-1];Object.assign(enemy,{order:decks[1].slice(),hand:decks[1].slice(0,4),queue:decks[1].slice(4),levels:Array.from({length:cards.length},()=>level)});
 const random=[rng(seed),rng(seed^0x54b31)],commands=[],events={},eventDigest=createHash('sha256');
 const metrics={},entityIds=new WeakMap(),contacts=new Map(),trace=[];
 let nextId=0;
 const identity=entity=>{if(!entity)return null;if(!entityIds.has(entity))entityIds.set(entity,nextId++);return entityIds.get(entity)};
 const metric=i=>metrics[i]??={hits:0,damage:0,overflow:0,absorbed:0,tower:0,firstHit:null,healing:0,unitTicks:0,slowTicks:0,pushTicks:0,noTargetTicks:0};
 g.observeHeal=(i,target,amount)=>{if(i!=null)metric(i).healing+=amount;
  if(onFrame)trace.push({at:g.elapsed,kind:'heal',playIndex:i,target:identity(target),amount});
 };
 g.observeStrike=hit=>{
  const index=hit.playIndex;
  if(onFrame)trace.push({at:g.elapsed,kind:hit.kind,ownerCardId:g.plays[index]?.id??null,playIndex:index,source:identity(hit.source),target:identity(hit.target),damage:hit.damage,overflow:hit.overflow,absorbed:hit.absorbed,ability:hit.source?.ability??null});
  if(index==null)return;
  const record=metric(index);
  record.hits++;record.damage+=hit.damage;record.overflow+=hit.overflow;record.absorbed+=hit.absorbed;
  if(hit.target.building)record.tower+=hit.damage;
  if(hit.damage&&record.firstHit===null)record.firstHit=g.elapsed;
 };
 const openingUnavailable=[0,0];
 let ticks=0,cursor=0;
 while(!g.result){
  if(ticks>=5402)throw Error('TICK_LIMIT');
  const beforeEnergy=[g.teams[1].energy,g.teams[-1].energy],firstPlay=g.plays.length,regen=.74*(g.overtime?2:1)/30;
  if(replay){
   while(cursor<replay.length&&replay[cursor].tick===ticks){
    const a=replay[cursor++],slot=g.teams[a.side].hand.indexOf(a.id);
    if(!play(g,a.side,slot,a))throw Error('REPLAY_ILLEGAL tick '+ticks);
   }
  }else if(ticks%30===0){
   for(const [i,side] of [1,-1].entries()){
    g.onCommand=cmd=>commands.push({tick:ticks,...cmd});
    decision(g,side,ai[i],random[config.flipped?1-i:i]);
    g.onCommand=null;
   }
  }
  step(g,1/30);
  if(ticks<2700)for(const [i,side] of [1,-1].entries())openingUnavailable[i]=g.teams[side].unaffordableTime;
  for(const e of g.events){
   events[e.kind]=(events[e.kind]||0)+1;
   eventDigest.update(JSON.stringify([ticks,e.kind,e.source?.playIndex,e.target?.playIndex,e.to,e.hp,e.damage,e.amount]));
  }
  if(g.events.length>4096||g.units.length>1024||g.units.some(u=>!Number.isFinite(u.hp+u.x+u.z)))throw Error('INVALID_STATE tick '+ticks);
  for(const [i,side] of [1,-1].entries()){
   let expected=beforeEnergy[i];
   for(let j=firstPlay;j<g.plays.length;j++)if(g.plays[j].side===side)if(g.plays[j].id!==102||!g.flags.airdrop)expected-=g.plays[j].cost;
   expected=Math.min(10,expected+regen)-g.plays.slice(firstPlay).filter(p=>p.side===side&&p.id===102&&g.flags.airdrop).length*5;
   const energy=g.teams[side].energy;
   if(!(energy>=0&&energy<=10)||Math.abs(energy-expected)>1e-8)throw Error('ENERGY_ACCOUNTING tick '+ticks);
  }
  for(const u of g.units){
   const m=metric(u.playIndex);m.unitTicks++;if(u.slow>0||Math.max(u.slow20||0,u.slow25||0,u.slow30||0)>g.elapsed)m.slowTicks++;if(!u.lock)m.noTargetTicks++;
   if(u.push){m.pushTicks++;const duration=(contacts.get(u)||0)+1;contacts.set(u,duration);if(duration>300)throw Error('CONTINUOUS_PUSH tick '+ticks)}
   else contacts.delete(u);
  }
  if(onFrame&&(ticks%15===0||g.result))onFrame({tick:ticks+1,towers:g.buildings.map(b=>[b.x,b.z,b.side,b.hp]),units:g.units.map(u=>[u.x,u.z,u.side,u.id,identity(u)]),events:trace.splice(0)});
  g.events.length=0;ticks++;
 }
 if(replay&&cursor!==replay.length)throw Error('REPLAY_TRAILING_COMMANDS');
 const towers=g.buildings.map(b=>b.hp);
 return {config,engine,triggers:g.triggers,openingUnavailable,configHash:digest([activeCards,arenas]),aiVersion:1,ticks,metrics,result:g.result,towers,events,eventHash:eventDigest.digest('hex'),hash:digest([g.result,towers,g.plays,g.units.map(u=>[u.id,u.hp,u.x,u.z]),g.teams]),commands:replay??commands,plays:g.plays,exchanges:g.exchanges};
}
