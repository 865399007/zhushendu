import {writeFileSync} from 'node:fs';
import {activeCards,cards,battle,arenas,play,step} from '../battle.js';
import {engine} from './core.mjs';
import {bonds} from '../synergy.js';
const heroes=activeCards.filter(c=>c.hero);
function scenario(ids,def,side,map,flank,enabled=false){
 const deck=[...new Set([...ids,...activeCards.map(c=>c.id)])].slice(0,8);
 const g=battle({deck,enemyDeck:deck,flags:{enableHeroBonds:enabled}},arenas[map]);
 g.ai=Infinity;
 const x=g.arena.bridge*flank;
 function place(id,s,z,offset=0){
  const t=g.teams[s];t.energy=10;const slot=t.reservedSlot===0?1:0;t.hand[slot]=id;
  const p={x:x+offset,z:(id===102?-2.4:z)*s};
  if(!play(g,s,slot,p))throw Error(JSON.stringify({id,s,p,map}));
 }
 let first=null,hits=0;
 for(let i=0;i<900&&!g.result;i++){
  if(i%20===0&&ids[i/20]!=null)place(ids[i/20],side,1.9+.3*i/20,-flank*.32*i/20);
  if(i===27&&def!=null)place(def,-side,3.4,cards[def].stationary?flank:0);
  step(g,1/30);
  for(const e of g.events)if(e.damage&&e.target.building&&e.target.side===-side){
   first??=g.elapsed;hits++;
  }
  g.events.length=0;
 }
 const damage=s=>g.buildings.filter(b=>b.side===s).reduce((a,b)=>a+b.max-b.hp,0);
 const dealt=damage(-side),taken=damage(side);
 const cost=s=>g.plays.filter(p=>p.side===s).reduce((a,b)=>a+b.cost,0);
 return {ids,def,side,map,flank,enabled,first,hits,dealt,taken,net:dealt-taken,perEnergy:dealt/cost(side),cost:cost(side),defCost:cost(-side),survivors:g.units.map(u=>[u.side*side,u.id,u.hp]),triggers:g.triggers.map(t=>t.key),end:g.result?.reason||'30s'};
}
const singles=[],defense=[],combos=[],coverage=[];
for(const side of [1,-1])for(const flank of [1,-1])for(const map of [0,1,2]){
 for(const c of heroes){
  const base=scenario([c.id],null,side,map,flank);singles.push(base);
  for(const d of activeCards.filter(d=>d.hp&&!d.hero&&d.cost<=c.cost&&d.id!==22)){
   const test=scenario([c.id],d.id,side,map,flank);
   coverage.push({...test,saved:base.dealt-test.dealt});
  }
 }
 for(const [,name,ids] of bonds)for(const order of [ids.slice(0,3),ids.slice(0,3).reverse()]){
  for(const enabled of [false,true])combos.push({name,...scenario(order,10,side,map,flank,enabled)});
 }
 for(const id of [92,1,89,102,100,75,82,104]){
  const base=scenario([id],null,side,map,flank);
  for(const d of [...heroes,cards[85],cards[2],cards[21]]){
   const test=scenario([id],d.id,side,map,flank);
   defense.push({...test,saved:base.dealt-test.dealt});
  }
 }
}
const avg=(rows,k)=>rows.reduce((s,r)=>s+r[k],0)/rows.length;
const table=heroes.map(c=>{
 const attack=singles.filter(r=>r.ids[0]===c.id),defend=defense.filter(r=>r.def===c.id);
 return [c.name,c.duty,c.cost,...[avg(attack,'dealt'),avg(attack,'perEnergy'),avg(defend,'saved'),avg(defend,'taken')].map(n=>n.toFixed(1)),c.counterCards.map(i=>cards[i].name).join('、')].join('|');
});
writeFileSync('v25-siege.json',JSON.stringify({engine,singles,defense,combos,coverage}));
writeFileSync('V25-siege.md','# 一级攻防实测\n\n3图 × 双侧 × 双路，30秒，塔正常还击。防守在0.9秒投入一张牌，对手为重骑、轻步、黄月英、甘宁、吕蒙、赵云、马超、黄盖。组合脚本按规定时刻补能，测配合上限，不计入自然对局。末列为配置建议。\n\n英雄|职责|星能|推塔伤害|每费塔伤|防守止损|反推塔伤|建议反制\n---|---|---|---|---|---|---|---\n'+table.join('\n')+'\n');
console.log(singles.length,defense.length,combos.length);

const counters=heroes.map(c=>{
 const rows=coverage.filter(r=>r.ids[0]===c.id);
 const ranked=[...new Set(rows.map(t=>t.def))].map(id=>[cards[id].name,cards[id].cost,avg(rows.filter(t=>t.def===id),'saved')]).sort((a,b)=>b[2]-a[2]);
 return c.name+'|'+ranked.slice(0,3).map(([name,cost,saved])=>name+' '+cost+'费 / '+saved.toFixed(1)).join('|');
});
writeFileSync('V25-counters.md','# 同费及更低费中立防守实测\n\n按平均止损排序。数值为减少的实际塔伤，非胜率。三图双路换边各一次，不含法术、烽火台，统一0.9秒下牌，部署建筑偏外一格。\n\n进攻|第一|第二|第三\n---|---|---|---\n'+counters.join('\n')+'\n');
