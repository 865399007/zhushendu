import {teamState,members,trigger,record,national,advance,partnerWindow,firstHit,shieldAllies} from './synergy.js';
import {activeCards} from './cards.js';
import {mobile,mounted,flying,byDistance,reach,status,strongest,selectTarget,mitigate,levelScale} from './combat-rules.js';
export {activeCards};
export const rarityName={common:'普通',rare:'稀有',epic:'史诗',legendary:'传说'};
export const cards=[];
for(const card of activeCards)cards[card.id]=card;
export const isActiveCard=id=>Number.isInteger(id)&&Boolean(cards[id]);
const rainId=113;
export const civilizations=[...new Set(activeCards.map(c=>c.civilization).filter(Boolean))];
export const cardCivilizationName=c=>c.civilization||'中立';
export const cardType=c=>c.stationary?'building':c.hp?(c.hero?'hero':'troop'):'consumable';
export const cardTypeName=c=>c.stationary?'建筑卡':c.hp?(c.hero?'英雄卡':'兵种卡'):'消耗卡';
export const starterDeck=[59,81,113,111,8,74,20,85];
export function repairDeck(order,levels){
 const owned=id=>isActiveCard(id)&&(!levels||levels[id]>0);
 const used=new Set();
 const slots=Array.from({length:8},(_,i)=>{const id=order?.[i];if(owned(id)&&!used.has(id)){used.add(id);return id}return null});
 const choices=[...new Set([...starterDeck,...activeCards.map(c=>c.id)])].filter(id=>owned(id)&&!used.has(id));
 return slots.map(id=>id===null?choices.shift():id).filter(id=>id!==undefined);
}
export const isHan=id=>cards[id]?.civilization==='蜀';
export const startsUnlocked=isActiveCard;
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const nearest=(a,targets)=>targets.reduce((pick,b)=>!pick||distance(a,b)<distance(a,pick)?b:pick,null);
export const arenas=[
 {name:'赤壁江渡',bridge:3,tower:3,depth:5.7,tip:'木桥正对箭塔，适合前排掩护弩手推进。'},
 {name:'玉门沙关',bridge:4.7,tower:3.7,depth:6.3,tip:'双桥分居外翼，换路支援距离较长。'},
 {name:'霜柱神殿',bridge:1.9,tower:3.7,depth:5.3,tip:'双桥靠近中轴，远程兵更容易支援邻桥。'}
];
export const lane=(g,x)=>x<0?-g.arena.bridge:g.arena.bridge;
const deck=(order=starterDeck,levels=[])=>({order:order.slice(),energy:6,unaffordableTime:0,hand:order.slice(0,4),queue:order.slice(4),levels});
export function battle(profile,arena=arenas[0]){
 const rivalPools=[
  [69,75,2,0,110,113,20,34],
  [6,12,57,111,112,73,74,35],
  [97,102,1,104,107,92,85,33]
 ];
 const rival=rivalPools[Math.max(0,arenas.indexOf(arena))];
 const buildings=[];
 for(const side of [1,-1])for(const x of [0,-arena.tower,arena.tower]){
 const core=x===0,hp=core?1450:620;
 buildings.push({side,x,z:side*(core?8:arena.depth),uid:buildings.length,attackCount:0,canTargetAir:true,attackType:"Projectile",interval:1,core,building:true,hp,max:hp,range:4.1,dmg:core?35:26,cd:0});
 }
 const flags={flight:true,deathBlast:true,charge:true,jump:true,dash:true,airdrop:true,burrow:true,enableFactionBonus:true,enableHeroBonds:true,...profile?.flags};
 const synergy={1:teamState(repairDeck(profile?.deck||starterDeck),profile?.selectedFaction,flags),'-1':teamState(profile?.enemyDeck||rival,profile?.enemyFaction,flags)};
 return {flags,synergy,triggers:[],crossings:[],nextId:6,drops:[],arena,buildings,units:[],groundSkills:[],pendingRain:[],plays:[],exchanges:[],engagements:new Map(),winds:[],events:[],teams:{1:deck(repairDeck(profile?.deck||starterDeck),profile?.pve?profile.levels:[]),'-1':deck(profile?.enemyDeck||rival)},time:120,elapsed:0,overtime:false,ai:1,result:null};
}
export const hordeUpgrades={
 pierce:['贯穿箭','远程普攻穿透至后方一名敌军；再次选择提升贯穿伤害。'],
 volley:['分裂箭','远程普攻向射程内另一名敌军补射；再次选择提升副箭伤害。'],
 supply:['军粮补给','星能每秒额外恢复 0.18 点。'],
 forge:['淬刃','己方普攻伤害提高 15%。'],
 repair:['修城','所有尚存的己方城防恢复 25% 耐久。'],
 frost:['寒铁箭头','远程普攻使目标减速 1 秒；再次选择延长减速时间。']
};
export function hordeBattle(profile){
 const g=battle({...profile,pve:true});
 g.buildings=g.buildings.filter(b=>b.side===1);
 g.time=480;g.ai=Infinity;
 g.horde={wave:0,nextWave:1,level:1,xp:0,need:5,kills:0,perks:{},choices:[],boss:null};
 return g;
}
export function chooseHordeUpgrade(g,key){
 const h=g.horde;
 if(!h||g.result||!h.choices.includes(key))return false;
 h.perks[key]=(h.perks[key]||0)+1;
 if(key==='repair')for(const b of g.buildings)if(b.hp)b.hp=Math.min(b.max,b.hp+Math.ceil(b.max*.25));
 h.level++;h.xp-=h.need;h.need=5+3*h.level;h.choices=[];
 return true;
}
function spawnHorde(g){
 const h=g.horde,tier=Math.min(7,Math.floor(g.elapsed/60));
 const boss=!h.boss&&g.elapsed>=450;
 if(!boss&&(g.elapsed<h.nextWave||g.elapsed>=480))return;
 h.wave++;h.nextWave=g.elapsed+Math.max(3.7,6.5-tier*.35);
 const elite=h.wave%6===0;
 const flank=h.wave%2?1:-1,count=boss?1:2+Math.floor(tier*.7);
 for(let i=0;i<count;i++){
  const id=boss?110:elite&&i===0?10:tier>=2&&i===1?8:tier>=1&&i===2?74:1;
  const bridge=g.arena.bridge*(tier>0&&i%2?-flank:flank);
  const x=bridge+(i%3-1)*.48,z=-8.8+Math.floor(i/3)*.48;
  const factor=boss?3.2:(.70+tier*.16)*(elite&&i===0?1.65:1);
  const playIndex=g.plays.push({time:g.elapsed,side:-1,id,cost:0,level:tier+1,x,z})-1;
  const u=summon(g,cards[id],-1,x,z,bridge,factor,playIndex);
  u.undead=true;u.elite=boss||elite&&i===0;
  if(boss){h.boss=u;u.hp=u.max=3200;u.dmg=125;u.speed=.72}
 }
}
function finishHordeTick(g){
 const h=g.horde,core=g.buildings.find(b=>b.core);
 if(!core.hp||h.boss&&h.boss.hp<=0){
  g.result={winner:core.hp?1:-1,reason:core.hp?'最终攻城车已摧毁':'主城陷落',own:core.hp,foe:h.boss?.hp||0};
 }else if(h.xp>=h.need&&!h.choices.length){
  const pool=Object.keys(hordeUpgrades).filter(k=>k!=='repair'||g.buildings.some(b=>b.hp&&b.hp<b.max));
  while(h.choices.length<3)h.choices.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 }
}

export function stageBattle(profile,stage){
 const game=battle({...(stage.loan?{deck:stage.loan}:{...profile,pve:true}),enemyDeck:stage.enemy},arenas[stage.map]);
 game.teams[-1]=deck(stage.enemy);
 game.stage=stage;
 game.openingIndex=0;
 game.ai=stage.delay;
 return game;
}
function enemyTurn(g){
 const stage=g.stage;
 if(stage && g.openingIndex<stage.opening.length){
  const id=stage.opening[g.openingIndex];
  const slot=g.teams[-1].hand.indexOf(id);
  const flank=id===stage.flankCard?-stage.lane:stage.lane;
  if(play(g,-1,slot,{x:flank*g.arena.bridge,z:-3.8}))g.openingIndex++;
 }else decide(g);
}
export function chain(g,side,p){
 const pool=g.units.filter(u=>u.hp>0&&!u.stealth&&u.side!==side),first=nearest(p,pool);
 if(!first||distance(p,first)>.86)return [];
 const hits=[first];
 while(hits.length<3){const last=hits.at(-1),next=nearest(last,pool.filter(u=>!hits.includes(u)&&distance(last,u)<=2.2));if(!next)break;hits.push(next)}
 return hits;
}
const bridgeHalfWidth=.88;
export const fieldLimits={minZ:-9.42,maxZ:9.42};
function walkable(g,p,air=false){
 if(Math.abs(p.x)>6.38||p.z<fieldLimits.minZ||p.z>fieldLimits.maxZ)return false;
 if(!air&&Math.abs(p.z)<1.55&&Math.abs(p.x-lane(g,p.x))>bridgeHalfWidth)return false;
 return !g.buildings.some(b=>b.hp>0&&Math.abs(b.x-p.x)<(b.core?1.55:.63)&&Math.abs(b.z-p.z)<(b.core?.98:.63));
}
// A fallen arrow tower opens its bridge and the forward deployment area on that bank.
export function deploymentZones(g,side,id){
 if(id===102&&g.flags.airdrop)return [{xmin:-6.38,xmax:6.38,zmin:side===1?-g.arena.depth:1.55,zmax:side===1?-1.55:g.arena.depth}];
 const fixed=cards[id].stationary,xmax=fixed?5.92:6.38,zmax=(side===1?fieldLimits.maxZ:-fieldLimits.minZ)-(fixed?.42:0),bank=fixed?2.1:1.65;
 const zones=[{xmin:-xmax,xmax,zmin:side===1?bank:-zmax,zmax:side===1?zmax:-bank}];
 for(const tower of g.buildings){
  if(tower.side!==-side||tower.core||tower.hp>0)continue;
  const bridge=lane(g,tower.x);
  zones.push({xmin:bridge-bridgeHalfWidth,xmax:bridge+bridgeHalfWidth,zmin:-bank,zmax:bank});
  const depth=bank+(Math.abs(tower.z)-bank)*0.5;
  zones.push({xmin:tower.x<0?-xmax:0,xmax:tower.x<0?0:xmax,zmin:side===1?-depth:bank,zmax:side===1?-bank:depth});
 }
 return zones;
}
const lightningDamage=[85,55,35];
export const spellRadii={34:2,35:2.2,36:2.2,37:2.4,38:2,[rainId]:2.8};
const spellMode=id=>cards[id]?.spell||({34:'fire',35:'slow',36:'heal',37:'haste',38:'shield',39:'push'})[id];
const allySpell=id=>['heal','haste','shield'].includes(spellMode(id));
export function spellTargets(g,side,id,p){
 const mode=spellMode(id),ally=allySpell(id);
 const pool=(mode==='fire'||mode==='rain')?[...g.units,...g.buildings]:g.units;
 const targets=pool.filter(u=>u.hp>0&&u.side===(ally?side:-side)&&distance(u,p)<=spellRadii[id]&&
  (mode==='heal'?!u.stationary&&u.hp<u.max:['haste','shield','push'].includes(mode)?!u.stationary:true));
 return mode==='shield'?targets.sort((a,b)=>distance(a,p)-distance(b,p)).slice(0,4):targets;
}
export function valid(g,side,id,p){
 if(!isActiveCard(id)||!p||!Number.isFinite(p.x)||!Number.isFinite(p.z))return false;
 if(spellRadii[id])return Math.abs(p.x)<=6.38&&p.z>=fieldLimits.minZ&&p.z<=fieldLimits.maxZ&&(id===rainId||spellTargets(g,side,id,p).length>0);
 if(id===4)return Math.abs(p.x)<=6.38&&Math.abs(p.z)<=9.42&&chain(g,side,p).length>0;
 if(id===5)return Math.abs(p.x-lane(g,p.x))<=1.22&&Math.abs(p.z)<=1.65;
 const fixed=cards[id].stationary;
 if(id===102&&g.flags.airdrop&&(!p.x||g.buildings.some(v=>v.hp&&v.side!==side&&(v.core?Math.abs(p.x)<2.1&&Math.abs(p.z-v.z)<1.5:distance(v,p)<1.5))))return false;
 const zones=deploymentZones(g,side,id);
 if(g.units.some(u=>u.hp&&(fixed||u.stationary)&&distance(u,p)<(fixed&&u.stationary?1.12:.9)))return false;
 if(fixed&&g.buildings.some(b=>b.hp&&Math.abs(p.x-b.x)<(b.core?2.1:1.2)&&Math.abs(p.z-b.z)<(b.core?1.5:1.2)))return false;
 return Array.from({length:cards[id].count},(_,i)=>({x:p.x+((i-(cards[id].count-1)/2)*.54),z:p.z})).every(q=>
  zones.some(r=>q.x>=r.xmin&&q.x<=r.xmax&&q.z>=r.zmin&&q.z<=r.zmax)&&walkable(g,q)&&!g.units.some(v=>v.hp&&v.stationary&&distance(v,q)<.9));
}
const point=u=>({x:u.x,z:u.z});
const nearAllies=(g,u,r)=>g.units.filter(v=>v.side===u.side&&mobile(v)&&distance(v,u)<=r);
function restore(g,u,amount,source=u){const n=Math.min(u.max-u.hp,Math.round(amount));if(n<=0)return;u.hp+=n;g.observeHeal?.(source.playIndex,u,n);g.events.push({kind:'heal',source,target:u,to:point(u),hp:u.hp,amount:n,side:u.side})}
// Group interacting deployments, counting a multi-unit card only once.
function trackExchange(g,source,target){
 const ids=[source?.playIndex??g.spellPlay,target.playIndex].filter(id=>id!=null);
 if(!ids.length)return;
 let group=g.engagements.get(ids[0])||new Set();
 for(const id of ids){
  const previous=g.engagements.get(id);
  if(previous&&previous!==group)for(const member of previous){group.add(member);g.engagements.set(member,group)}
  group.add(id);g.engagements.set(id,group);
 }
 if(group.defender===undefined)group.defender=Math.sign(target.z);
}
function finishExchanges(g){
 for(const group of new Set(g.engagements.values())){
  const sides=new Set(g.units.filter(u=>group.has(u.playIndex)).map(u=>u.side));
  if(sides.size===2)continue;
  const defender=group.defender;
  let attack=0,defense=0;
  for(const id of group){
   const play=g.plays[id];
   if(play.accounted)continue;
   if(play.side===defender)defense+=play.cost;else attack+=play.cost;
  }
  if(attack&&defense&&!sides.has(-defender)&&g.buildings.some(b=>b.side===defender&&b.core&&b.hp>0)){
   const plays=[...group].filter(id=>!g.plays[id].accounted);
   const survivors=g.units.filter(u=>group.has(u.playIndex)).map(u=>({id:u.id,hp:u.hp,side:u.side}));
   g.exchanges.push({time:g.elapsed,defender,attack,defense,net:attack-defense,plays,survivors});
   for(const id of plays)g.plays[id].accounted=true;
  }
  for(const id of group)g.engagements.delete(id);
 }
}
export const statusNames={poison:'中毒',frozen:'冰冻',stunned:'眩晕',silenced:'沉默'};
function heroSkill(g,skill,caster,recipient){
 g.events.push({kind:'heroSkill',skill,caster,recipient});
}
function cue(g,u,v=u){
 if(u.skill)heroSkill(g,u.skill.fx,u,v);
}
function shield(u,end=0){
 if(u.shield)return false;
 u.shield=true;u.shieldEnd=end;return true;
}
function strike(g,source,target,kind,power,from,delay=0,feedback='',basic=false){
 if(!target.hp)return 0;
 const normal=basic&&source&&!source.building&&!source.stationary;
 const projectile=normal&&source.attackType==='Projectile';
 const before=target.hp;
 if(normal&&source.hero&&mobile(target)&&!(projectile&&target.shield))power+=firstHit(g,source,target);
 const guardActive=target.homeReady||target.id===10;
 const wei=target.z*target.side>0&&national(g,target,'魏');
 const {blocked,amount:incoming}=mitigate(g,target,power,normal,projectile,wei?.08:0);
 if(wei&&incoming)record(g,target,'魏');
 const damage=Math.min(incoming,before);
 const playIndex=source?.playIndex??g.spellPlay;
 g.observeStrike?.({source,target,playIndex,kind,damage,overflow:incoming-damage,absorbed:blocked?Math.round(power):0});
 if(!g.horde)trackExchange(g,source,target);
 target.hp-=damage;
 if(target.role==='focus'&&!source&&g.interrupting){target.lock=null;target.focusHits=0}
 const play=g.plays[playIndex];
 if(play){
  if(target.building)play.towerDamage=(play.towerDamage||0)+damage;
  if(!target.hp)play.kills=(play.kills||0)+1;
 }
 if(g.practiceLife&&!target.hp&&!target.building&&!target.stationary){
  if(target.id===104&&g.flags.deathBlast&&!target.exploded){
   target.exploded=true;target.partners=[];zone(g,target,'blast',target,target.skill.params[2]);
  }
  target.hp=target.max;
 }
 if(blocked&&target.hero)heroSkill(g,'homeGuard',target,target);
 if(normal&&damage&&guardActive&&!target.guardShown){
  target.guardShown=true;cue(g,target);
 }
 g.events.push({kind,source,target,from,to:point(target),side:-target.side,stage:source?.role==='focus'?(source.focusHits<=2?0:source.focusHits<=4?1:2):0,delay,damage,hp:target.hp,blocked,feedback});
 if(!target.hp){
  target.motion=null;target.stealth=target.charging=false;
  if(target.id===100||target.id===102){
   if(!members(g,target,target.id).length)for(const v of members(g,target,202-target.id))v.windowEnd=0;
  }
  if(g.horde&&target.side===-1){g.horde.kills++;g.horde.xp+=target.elite?4:1}
  if(target.id===104&&g.flags.deathBlast&&!target.exploded){
   target.exploded=true;target.partners=members(g,target,98).map(v=>v.uid);
   zone(g,target,'blast',target,target.skill.params[2]);
  }
 }else if(damage){
  if([65,69,70].includes(target.id)&&before>=target.max/2&&target.hp<target.max/2&&!target.crossed){
   target.crossed=true;g.crossings.push(target);
  }
  const [value,duration,threshold]=target.skill?.key==='low'?target.skill.params:[0,0,0];
  const limit=target.max*threshold;
  if(before>=limit&&target.hp<limit&&!target.lowTriggered){
   target.lowTriggered=true;cue(g,target);
   if(target.id===3)status(g,target,'guard',value,duration);
   if(target.id===103)status(g,target,'guard',value,Infinity);
   if(target.id===83)status(g,target,'rapid',value,duration);
   if(target.id===56){retreat(g,target,duration);restore(g,target,value*target.factor)}
  }
  if(target.id===11&&normal&&!projectile&&source.hp){
   target.meleeHits=(target.meleeHits||0)+1;
   if(target.meleeHits%target.skill.params[1]===0){cue(g,target,source);strike(g,target,source,'hit',target.dmg*target.skill.params[0],point(target),0,'反击')}
  }
 }
 return damage;
}
function zone(g,source,kind,p,delay){
 const effect={source,kind,...point(p),next:g.elapsed+delay,ticks:1};
 g.groundSkills.push(effect);
 return effect;
}
function stop(g,u,time,stun=false){
 const key=stun?'stunnedUntil':'rootUntil';
 u[key]=Math.max(u[key]||0,g.elapsed+time);
 if(u.motion)land(g,u,false);
 u.charging=false;
}
function resolveZones(g){
 const pending=g.groundSkills;g.groundSkills=[];
 for(const z of pending){
  if(g.elapsed+1e-9<z.next){g.groundSkills.push(z);continue}
  const u=z.source;
  const foes=g.units.filter(v=>v.hp&&v.side!==u.side);
  if(z.kind==='rune'){
   const v=foes.filter(v=>mobile(v)&&!flying(v)&&distance(z,v)<=u.skill.params[2]).sort(byDistance(z))[0];
   if(v){strike(g,u,v,'bolt',u.skill.params[0]*u.factor,z);stop(g,v,.5)}
   else if(g.elapsed<z.next+4)g.groundSkills.push(z);
  }else if(z.kind==='blast'){
   const [unit,building,,radius]=u.skill.params;heroSkill(g,'lastBlast',u,z);
   for(const v of [...foes,...g.buildings])if(v.side!==u.side&&distance(z,v)<=radius)strike(g,u,v,'bolt',(mobile(v)?unit:building)*u.factor,z);
   if(trigger(g,u,'B05'))zone(g,u,'embers',z,.5).ticks=2;
  }else if(z.kind==='embers'){
   for(const v of foes)if(mobile(v)&&!flying(v)&&distance(z,v)<=1.3)strike(g,u,v,'bolt',8,z);
   if(--z.ticks){z.next+=.5;g.groundSkills.push(z)}
  }else if(z.kind==='fire'){
   for(const v of foes){
    const x=v.x-z.x,y=v.z-z.z;
    if(flying(v)||Math.abs(x*z.dx+y*z.dz)>1.25||Math.abs(x*z.dz-y*z.dx)>.4)continue;
    const amount=u.skill.params[v.stationary?1:0]*u.factor;
    const prior=z.totals[v.uid]||0;
    strike(g,u,v,'bolt',Math.round(prior+amount)-Math.round(prior),z);
    z.totals[v.uid]=prior+amount;
   }
   if(--z.ticks){z.next+=.5;g.groundSkills.push(z)}
  }
 }
}
function enter(g,u){
 u.ready=true;advance(g,u);if(u.id===102)partnerWindow(g,u);
 u.homeReady=u.id===91&&u.z*u.side>0;
 if([51,59].includes(u.id)||u.id===109&&u.z*u.side>0)shield(u);
 if(u.id===92)u.charging=true;
 if(u.id===65||u.id===97){
  cue(g,u);if(u.id===65)shield(u);
  for(const v of friends(g,u).slice(0,u.skill.params.at(-1))){
   if(u.id===65)shield(v);else status(g,v,'haste',...u.skill.params);
  }
 }
 if(u.id===100&&g.flags.burrow)startMotion(g,u,'burrow');
}
function friends(g,u){
 return nearAllies(g,u,2.5).filter(v=>v!==u&&v.ready).sort(byDistance(u));
}
function collaborate(g,u,v){
 if(!u.hero||!u.hp)return;
 if(u.id===57&&!u.granted){
  const list=friends(g,u).filter(a=>a.hero).slice(0,u.skill.params[2]);
  if(list.length){u.granted=true;cue(g,u,list[0]);for(const a of list)status(g,a,'rapid',...u.skill.params)}
 }
 if(v.building||v.stationary)for(const cao of friends(g,u).filter(a=>a.id===0&&!a.granted)){
  cao.granted=true;cue(g,cao,u);const [bonus,base,count]=cao.skill.params,duration=base+(trigger(g,cao,'B01')?.5:0);
  for(const a of friends(g,cao).filter(a=>a.hero).slice(0,count))status(g,a,'tower',bonus,duration);
 }
}
function path(g,u,dx,dz){
 const p=point(u),n=Math.ceil(Math.hypot(dx,dz)/.08);
 for(let i=1;i<=n;i++){
  const q={x:u.x+dx*i/n,z:u.z+dz*i/n};
  if(!walkable(g,q)||g.units.some(v=>v.stationary&&v.hp&&distance(q,v)<.65))break;
  Object.assign(p,q);
 }
 return p;
}
function retreat(g,u,d){
 const p=path(g,u,0,d*u.side);
 if(d!==.25||distance(u,p)>=d-1e-8)Object.assign(u,p);
}
function startMotion(g,u,kind){
 const charge=kind==='charge',jump=kind==='jump';
 const foes=g.units.concat(charge?g.buildings:[]).filter(v=>v.hp&&v.side!==u.side&&!v.stealth&&!flying(v)&&(!v.stationary||charge)&&v.x*u.lane>=0&&(u.z-v.z)*u.side>0);
 const target=foes.filter(v=>charge?distance(u,v)<=2.5:Math.abs(v.x-u.x)<=.55&&Math.abs(v.z-u.z)<=1.2).sort(byDistance(u))[0];
 if(!target&&kind!=='burrow')return false;
 const d=target?distance(u,target):1;
 const dx=charge?(target.x-u.x)/d:0,dz=charge?(target.z-u.z)/d:-u.side;
 const length=charge?2.5:target?Math.abs(target.z-u.z)+.8:1.2;
 const end=path(g,u,dx*length,dz*length);
 if(jump&&distance(u,end)<length-1e-8)return false;
 if(charge&&distance(u,end)+reach(u,target)<d)return false;
 u.motion={kind,target,dx,dz,end,start:g.elapsed+(jump?u.skill.params[1]:0),duration:charge?1.5:jump?u.skill.params[2]:u.skill.params[1],remaining:distance(u,end)};
 cue(g,u,target||u);u.motionUsed=true;u.stealth=kind==='burrow';u.charging=charge;
 return true;
}
function land(g,u,success){
 const {kind,target}=u.motion;
 u.motion=null;u.stealth=u.charging=false;u.cd=u.interval;
 if(success&&kind==='burrow')partnerWindow(g,u);
 if(success&&kind!=='charge'&&mobile(target||{})&&!target.stealth&&!flying(target)&&(u.z-target.z)*u.side<=0&&distance(u,target)<=.9)strike(g,u,target,'hit',u.dmg*u.skill.params[0],point(u));
}
function travel(g,u,dt){
 const m=u.motion,age=g.elapsed-m.start;
 if(age<=0)return;
 const charge=m.kind==='charge';
 const amount=Math.min(m.remaining,charge?u.skill.params[2]*(1-strongest(g,u,'slow'))*dt:m.remaining*dt/Math.max(dt,m.duration-age+dt));
 const p=path(g,u,m.dx*amount,m.dz*amount);
 m.remaining-=amount;
 if(distance(p,u)<amount-1e-7){m.remaining=0;m.end=p}
 Object.assign(u,p);
 if(charge){
  const v=g.units.concat(g.buildings).filter(v=>v.hp&&v.side!==u.side&&!v.stealth&&!flying(v)&&distance(u,v)<=reach(u,v)).sort(byDistance(u))[0];
  if(v){
   strike(g,u,v,'hit',u.dmg*u.skill.params[mobile(v)?0:1],point(u));
   if(mobile(v))stop(g,v,.25,true);
   land(g,u,true);return;
  }
 }
 if(age+1e-9>=m.duration||charge&&m.remaining<=1e-8)land(g,u,true);
}
export function play(g,side,slot,p){
 if(!p?.requestId)return commitPlay(g,side,slot,p,false);
 const key=side+':'+p.requestId;
 const receipts=g.receipts??=new Map();
 if(!receipts.has(key))receipts.set(key,commitPlay(g,side,slot,p,false));
 return receipts.get(key);
}
function commitPlay(g,side,slot,p,landing){
 const team=g.teams[side],id=team.hand[slot],c=cards[id];
 if(g.result||!c||(!landing&&team.reservedSlot===slot)||team.energy-(team.reserved||0)<c.cost||!valid(g,side,id,p))return false;
 if(!landing)g.onCommand?.({side,id,...point(p)});
 if(id===102&&g.flags.airdrop&&!landing){
  team.reserved=c.cost;team.reservedSlot=slot;
  g.drops.push({...point(p),side,slot,at:g.elapsed+c.skill.params[1]});
  return true;
 }
 const factor=levelScale(team.levels[id]||1);
 g.plays.push({time:g.elapsed,side,id,level:team.levels[id]||1,cost:c.cost,...point(p)});
 team.energy-=c.cost;team.hand[slot]=team.queue.shift();team.queue.push(id);
 g.spellPlay=c.hp?null:g.plays.length-1;
 g.interrupting=id===4||spellMode(id)==='slow';
 if(id===4){let last={x:p.x-.5,z:p.z-1};chain(g,side,p).forEach((u,i)=>{strike(g,null,u,'bolt',lightningDamage[i]*factor,last,i*.09);last=point(u)})}
 else if(id===5){const x=lane(g,p.x);g.winds=g.winds.filter(w=>w.side!==side||w.x!==x);g.winds.push({x,z:0,side,left:6*factor})}
 else if(id===rainId)g.pendingRain.push({...point(p),side,factor,playIndex:g.spellPlay,left:.6});
 else if(spellRadii[id]){
  const mode=spellMode(id),targets=spellTargets(g,side,id,p);
  g.events.push({kind:'spell',spell:id,to:point(p),radius:spellRadii[id]});
  for(const u of targets){
   if(mode==='heal'){const amount=Math.min(u.max-u.hp,Math.round(85*factor));u.hp+=amount;g.observeHeal?.(g.spellPlay,u,amount);g.events.push({kind:'heal',target:u,to:point(u),hp:u.hp,amount,side})}
   else if(mode==='haste')status(g,u,'haste',.3,4);
   else if(mode==='shield')shield(u);
   else{
    strike(g,null,u,'bolt',((mode==='fire'?(u.building?35:115):45)*factor),p,0);
    if(mode==='slow'&&mobile(u))status(g,u,'slow',.35,2.5);
    if(mode==='push'&&!u.stationary&&u.hp){const dx=u.x-p.x,dz=u.z-p.z,d=Math.hypot(dx,dz);u.push={x:d?dx/d:0,z:d?dz/d:-side,left:1.2}}
   }
  }
 }
 else for(let i=0;i<c.count;i++)summon(g,c,side,p.x+(i-(c.count-1)/2)*.54,p.z,lane(g,p.x),factor,g.plays.length-1);
 if(landing){
  const u=g.units.at(-1);u.deployTime=0;enter(g,u);cue(g,u);u.cd=u.interval;
  for(const v of g.units)if(v.side!==side&&mobile(v)&&!flying(v)&&distance(p,v)<=c.skill.params[2])strike(g,u,v,'hit',c.skill.params[0]*factor,p);
 }
 shieldAllies(g,shield);g.spellPlay=null;g.interrupting=false;
 return true;
}
function summon(g,c,side,x,z,bridge,factor,playIndex){
 const unit={...c,moveType:g.flags.flight?c.moveType:'Ground',uid:g.nextId++,marched:0,playIndex,x,z,side,factor,deployTime:c.stationary ? .7 : .5,hp:Math.round(c.hp*factor),max:Math.round(c.hp*factor),dmg:c.dmg*factor,cd:0,life:c.lifetime,lane:bridge,used:false,shield:false,haste:0,attackCount:0,momentum:0,facing:{x:0,z:-side}};
 if(g.horde&&side===1)unit.structuresOnly=false;
 g.units.push(unit);return unit;
}
export function downwind(g,u){return (u.id===2||u.id===7)&&g.winds.some(w=>w.side===u.side&&distance(u,w)<=3)}
function slide(g,u,dx,dz){
 if(u.practiceStandby)return false;
 for(const [x,z] of [[dx,dz],[dx,0],[0,dz]])if((x||z)&&walkable(g,{x:u.x+x,z:u.z+z},flying(u))&&! (flying(u)&&g.units.some(v=>v.hp&&v.stationary&&distance(v,{x:u.x+x,z:u.z+z})<.65))){u.x+=x;u.z+=z;return true}return false;
}
function lineVictims(source,target,enemies,length,limit){
 const dx=target.x-source.x,dz=target.z-source.z,d=Math.hypot(dx,dz);
 if(d<.001)return [];
 return enemies.filter(v=>v!==target&&v.hp>0).map(v=>{
  const x=v.x-target.x,z=v.z-target.z;return {v,along:(x*dx+z*dz)/d,across:Math.abs(x*dz-z*dx)/d}
 }).filter(x=>x.along>0&&x.along<=length&&x.across<=.55).sort((a,b)=>a.along-b.along).slice(0,limit).map(x=>x.v);
}
function nearbyBeacon(g,u){return g.units.some(v=>v.id===22&&v.side===u.side&&v.hp>0&&v.deployTime<=0&&distance(v,u)<=v.range)}

function attack(g,u,v,enemies){
 const params=u.skill?.params;
 const id=u.id,move=mobile(v),ranged=move&&v.attackType==='Projectile';
 const third=++u.attackCount%3===0;
 if(move)u.mobileCount=(u.mobileCount||0)+1;
 const rapid=Math.max(strongest(g,u,'rapid'),mobile(u)&&nearbyBeacon(g,u)?.2:0);
 u.cd+=(u.interval||1)*(1-rapid);
 u.delayed=false;
 let mult=1,feedback='';
 const first=!u.used&&((id===6&&ranged)||(id===96&&move&&v.hp<v.max/2)||(id===108&&move&&(mounted(v)||v.charging)));
 if(first){u.used=true;mult=params[0]}
 if(id===92&&u.charging){mult=1.8;u.charging=false}
 if(move){
  if(id===8&&ranged){mult=1.5;feedback='切后排'}
  if(id===17&&ranged&&v.range>params[1])mult=params[0];
  if(id===81&&distance(u,v)>=params[1])mult=params[0];
  if(id===105&&u.attackCount%2===0)mult=params[0];
  if(id===101&&flying(v))mult=params[0];
  if(id===85&&mounted(v)){mult=1.7;feedback='反骑'}
 }else mult*=(u.towerMultiplier??1)*(1+Math.max(id===28?params[0]:0,strongest(g,u,'tower')));
 if(id===112){u.focusHits=(u.focusHits||0)+1;mult=u.focusHits<=2?1:u.focusHits<=4?2:55/15}
 const kind=id===112?'beam':u.attackType==='Projectile'?'shot':'hit';
 const perks=g.horde&&u.side===1?g.horde.perks:null;
 if(u.hero&&(move&&mult>1||id===28&&!move||id===106))cue(g,u,v);
 const hit=strike(g,u,v,kind,u.dmg*mult*(1+.15*(perks?.forge||0)),point(u),0,feedback,true);
 if(!u.hp)return;
 if(hit)collaborate(g,u,v);
 if(first&&id===6&&v.hp&&!v.delayed){v.delayed=true;v.delayAttack=params[1]}
 if(first&&id===108&&v.hp)stop(g,v,params[1]);
 if(move&&v.hp&&(id===33||id===85&&mounted(v)))status(g,v,'slow',.35,1.2);
 if(move&&v.hp&&u.mobileCount%3===0){
  if(id===90||id===99)cue(g,u,v);
  if(id===90)status(g,v,'shred',...params);
  if(id===99&&(!v.burn||v.burn.source.factor<=u.factor))v.burn={source:u,next:v.burn?.next??g.elapsed+1,end:g.elapsed+params[1],total:0};
 }
 if(id===58&&!u.used&&move&&!flying(v)){u.used=true;cue(g,u,v);zone(g,u,'rune',v,params[1])}
 if(id===98&&third&&!v.building&&!flying(v)){
  const d=distance(u,v)||1;
  cue(g,u,v);Object.assign(zone(g,u,'fire',v,params[2]),{dx:(v.x-u.x)/d,dz:(v.z-u.z)/d,ticks:2,totals:{}});
 }
 const others=enemies.filter(a=>a!==v&&mobile(a));
 if(third&&move&&(id===12||id===88)){
  cue(g,u,v);for(const a of lineVictims(u,v,others.filter(a=>!flying(a)),params[2],params[1]))strike(g,u,a,'hit',u.dmg*params[0],point(v),0,'贯穿');
 }
 const area=id===69?[params[1],params[0],params[2]]:id===21?[1.5,.7,Infinity]:third&&id===63?[params[1],params[0],Infinity]:null;
 if(area)for(const a of others.filter(a=>(id!==69||!flying(a))&&distance(a,v)<=area[0]).sort(byDistance(v)).slice(0,area[2])){
  cue(g,u,a);strike(g,u,a,'hit',u.dmg*area[1],point(v),0,'溅射');
  if(id===63&&a.hp)status(g,a,'slow',params[2],params[3]);
 }
 if(id===76&&third){
  const victims=enemies.filter(a=>mobile(a)&&distance(v,a)<=params[2]);
  if(victims.length)cue(g,u,v);
  const duration=params[1]+(victims.length&&trigger(g,u,'B04')?.3:0);
  for(const a of victims)status(g,a,'slow',params[0],duration);
 }
 if(id===106)retreat(g,u,params[0]);
 if(perks&&kind==='shot'&&hit){
  if(perks.frost)status(g,v,'slow',.35,1+.3*(perks.frost-1));
  if(perks.pierce)cue(g,u,v);for(const a of lineVictims(u,v,others,2,1))strike(g,u,a,kind,u.dmg*(.35+.15*perks.pierce),point(v));
  const extra=nearest(u,others.filter(a=>a.hp&&distance(u,a)<=u.range));
  if(perks.volley&&extra)strike(g,u,extra,kind,u.dmg*(.3+.15*perks.volley),point(u));
 }
}
function act(g,u,dt){
 if(u.effects)u.effects=u.effects.filter(e=>e.end>g.elapsed+1e-9);
 u.slow=strongest(g,u,'slow');
 if(u.burn&&u.burn.next<=g.elapsed+1e-9){
  const b=u.burn,n=b.total+b.source.skill.params[0]*b.source.factor;
  strike(g,b.source,u,'bolt',Math.round(n)-Math.round(b.total),point(u));
  b.total=n;b.next++;
  if(b.next>b.end+1e-9)u.burn=null;
  if(!u.hp)return;
 }
 if(u.z*u.side<=0)u.homeReady=false;
 if(u.core&&!u.awake){
  u.awake=u.hp<u.max||g.buildings.some(b=>b.side===u.side&&!b.core&&!b.hp);
  if(!u.awake)return;
 }
 if(u.deployTime>0){
  u.deployTime-=dt;
  if(u.deployTime>1e-9)return;
  u.deployTime=0;enter(g,u);
 }else if(u.stationary){
  u.life-=dt;if(u.life<=1e-9){u.hp=0;u.expired=true;return}
 }
 if(u.practiceStandby||u.id===22)return;
 u.cd=Math.max(-dt,u.cd-dt);
 if(u.push){
  const n=Math.min(u.push.left,dt*5);
  Object.assign(u,path(g,u,u.push.x*n,u.push.z*n));
  u.push.left-=n;if(u.push.left<.001)u.push=null;return;
 }
 if(u.stunnedUntil>g.elapsed)return;
 if(u.motion){travel(g,u,dt);return}
 const rooted=u.rootUntil>g.elapsed;
 if(!rooted&&!u.motionUsed&&g.flags.dash){
  if(u.id===75&&g.flags.jump&&startMotion(g,u,'jump'))return;
  if(u.id===82&&g.flags.charge&&u.marched>=1.5&&startMotion(g,u,'charge'))return;
 }
 const enemies=g.units.filter(v=>v.hp&&v.side!==u.side);
 if(u.id===70&&!u.used){
  const hits=enemies.filter(v=>mobile(v)&&!flying(v)&&distance(u,v)<=2&&((v.x-u.x)*u.facing.x+(v.z-u.z)*u.facing.z)>=distance(u,v)*.5);
  if(hits.length){
   u.used=true;cue(g,u,hits[0]);
   for(const v of hits.sort(byDistance(u)).slice(0,2)){
    const d=distance(u,v)||1;
    strike(g,u,v,'hit',u.skill.params[0]*u.factor,point(u));
    stop(g,v,0);v.push={x:(v.x-u.x)/d,z:(v.z-u.z)/d,left:u.skill.params[1]};
   }
  }
 }
 if(u.skill?.key==='heal'&&u.cd<=1e-9){
  const [amount,period,count]=u.skill.params;
  const allies=nearAllies(g,u,2.8).filter(v=>v.ready&&v!==u&&v.hp<v.max).sort((a,b)=>a.hp/a.max-b.hp/b.max||byDistance(u)(a,b)).slice(0,count);
  if(allies.length){
   if(u.hero)cue(g,u,allies[0]);
   for(const ally of allies)restore(g,ally,amount*u.factor,u);
   u.cd=period;return;
  }
 }
 const target=selectTarget(g,u);
 if(u.lock!==target){u.focusHits=0;u.lock=target;u.attackTarget=null}
 if(target&&distance(u,target)<=reach(u,target)){
  if(u.attackTarget!==target){
   u.attackTarget=target;
   if(!u.building)u.cd=Math.max(u.cd,u.structuresOnly?.45:u.attackType==='Projectile'?.35:.25);
  }
  if(u.delayAttack){u.cd+=u.delayAttack;u.delayAttack=0}
  if(u.cd<=1e-9){attack(g,u,target,enemies);return}
  if(!target.structuresOnly||u.attackType!=='Melee'||distance(u,target)<=.6)return;
 }
 if(u.building||u.stationary||rooted)return;
 let dest=target;
 if(!target&&g.horde&&u.side===1)dest={x:u.lane,z:2.1};
 if(!dest)return;
 if(!flying(u)&&u.z*u.side>=-1.6&&dest.z*u.side<0&&dest.z*u.side< u.z*u.side){
  const aligned=Math.abs(u.x-u.lane)<=bridgeHalfWidth;
  dest={x:aligned?u.x:u.lane,z:u.side*(aligned||u.z*u.side<1.58?-1.75:1.7)};
 }
 const speed=u.speed*(1+strongest(g,u,'haste'))*(1-u.slow);
 const d=distance(u,dest)||1,k=Math.min(d,speed*dt)/d,dx=(dest.x-u.x)*k,dz=(dest.z-u.z)*k;
 const before=point(u);
 if(!slide(g,u,dx,dz)){
  for(const angle of [Math.PI/4,-Math.PI/4,Math.PI/2,-Math.PI/2]){
   if(slide(g,u,dx*Math.cos(angle)-dz*Math.sin(angle),dz*Math.cos(angle)+dx*Math.sin(angle)))break;
  }
 }
 u.marched+=distance(u,before);
 if(dx||dz){const n=Math.hypot(dx,dz);u.facing={x:dx/n,z:dz/n}}
}
export function decide(g,s=-1){
 const t=g.teams[s],foes=g.units.filter(u=>u.side===-s&&u.hp),allies=g.units.filter(u=>u.side===s&&u.hp),city=g.buildings.find(b=>b.core&&b.side===s);
 const threat=nearest(city,foes),urgent=threat&&distance(city,threat)<=4.1;
 function use(id,p,reserve=0){const slot=t.hand.indexOf(id);return slot>=0&&t.energy>=cards[id].cost+reserve&&play(g,s,slot,id===102?{x:p.x,z:-s*2.6}:p)}
 for(const u of foes){if(chain(g,s,u).filter((v,i)=>v.hp<=Math.round(lightningDamage[i]*(1+((t.levels[4]||1)-1)*.05))).length>=2&&use(4,u))return}
 for(const id of t.hand.filter(id=>spellRadii[id])){
  const candidates=allySpell(id)?allies:foes;
  for(const u of candidates)if((spellTargets(g,s,id,u).length>=2||urgent&&!allySpell(id))&&use(id,u))return;
 }
 const pressure=x=>foes.filter(u=>u.lane===x).length;
 const right=g.arena.bridge,left=-right;
 const defended=urgent?lane(g,threat.x):pressure(left)>pressure(right)?left:right;
 const deploy=(x,z=-3.8)=>({x,z:-s*z});
 if(urgent){for(const id of t.hand.filter(id=>cards[id].hp))if(use(id,deploy(defended,-g.arena.depth-.95)))return;if(use(4,threat))return}
 for(const u of allies){if(u.z*s<0&&u.range<2){for(const id of t.hand.filter(id=>cards[id].range>2))if(use(id,deploy(u.lane),2))return}
 if(u.range>2&&Math.abs(u.z)<2.8&&foes.some(v=>distance(u,v)<4.4)&&!downwind(g,u)&&use(5,deploy(u.lane,0),2))return}
 if(pressure(defended)>=2&&!pressure(-defended))for(const id of t.hand)if(mounted(cards[id])&&use(id,deploy(-defended),2))return;
 // When a lane is already screened, pressure the open bridge with a mobile win condition.
 if(!urgent&&pressure(defended)>pressure(-defended)&&allies.some(u=>u.lane===defended&&u.hp>0)){
  for(const id of t.hand){
   if((cards[id].structuresOnly||mounted(cards[id]))&&use(id,deploy(-defended,-2.4)))return;
  }
 }
 const x=foes.length?defended:(Math.floor(g.time/9)%2?right:left);
 for(const id of t.hand.filter(id=>cards[id].hp))if(use(id,deploy(x),2))return;
}
function separateUnits(g,dt){
 const live=g.units.filter(u=>u.hp>0);
 for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){
  const a=live[i],b=live[j],gap=distance(a,b);
  if(a.motion||b.motion||flying(a)!==flying(b))continue;
  const spacing=(a.stationary||b.stationary) ? .78 : .46;
  if(gap>=spacing||a.stationary&&b.stationary)continue;
  const shift=Math.min(spacing-gap,dt*3)/(a.stationary||b.stationary?1:2);
  const dx=gap?(a.x-b.x)/gap:1,dz=gap?(a.z-b.z)/gap:0;
  if(!a.stationary)slide(g,a,dx*shift,dz*shift);
  if(!b.stationary)slide(g,b,-dx*shift,-dz*shift);
 }
}
export function step(g,dt){
 if(g.result||g.horde?.choices.length)return;
 g.elapsed+=dt;
 if(g.horde){spawnHorde(g);g.teams[1].energy+=dt*.18*(g.horde.perks.supply||0)}
 g.time=Math.max(0,g.time-dt);for(const t of Object.values(g.teams)){
  t.energy=Math.min(10,t.energy+dt*.74*(g.overtime?2:1));
  if(t.hand.every(id=>cards[id].cost>t.energy))t.unaffordableTime+=dt;
 }
 g.ai-=dt;if(g.ai<=0){enemyTurn(g);g.ai+=g.stage?.interval??1}
 for(const w of g.winds)w.left-=dt;g.winds=g.winds.filter(w=>w.left>0);
 for(const drop of g.drops.filter(d=>d.at<=g.elapsed+1e-9)){
  const team=g.teams[drop.side];
  team.reserved=0;team.reservedSlot=null;
  if(team.hand[drop.slot]===102)commitPlay(g,drop.side,drop.slot,drop,true);
 }
 g.drops=g.drops.filter(d=>d.at>g.elapsed+1e-9);
 for(const u of g.units)if(u.shieldEnd&&u.shieldEnd<=g.elapsed+1e-9)u.shield=false;
 resolveZones(g);
 for(const rain of g.pendingRain){
  rain.left-=dt;
  if(rain.left>1e-9)continue;
  g.events.push({kind:'spell',spell:rainId,to:point(rain),radius:spellRadii[rainId]});
  g.spellPlay=rain.playIndex;
  for(const target of spellTargets(g,rain.side,rainId,rain)){
   strike(g,null,target,'arrow',(target.building?15:60)*rain.factor,rain,0);
  }
 }
 g.spellPlay=null;
 g.pendingRain=g.pendingRain.filter(r=>r.left>1e-9);
 for(const u of [...g.buildings,...g.units])if(u.hp>0){shieldAllies(g,shield);act(g,u,dt);advance(g,u)}
 shieldAllies(g,shield);
 separateUnits(g,dt);
 g.units=g.units.filter(u=>u.hp>0);
 if(g.horde){finishHordeTick(g);return}
 finishExchanges(g);
 if(g.practiceLife)return;
 const dead=g.buildings.filter(b=>b.core&&!b.hp);
 if(!dead.length&&!g.overtime&&g.time>1e-8)return;
 const standing=side=>g.buildings.filter(b=>b.side===side&&b.hp>0).length;
 const lead=Math.sign(standing(1)-standing(-1));
 if(!dead.length&&!lead){
  if(g.time>1e-8)return;
  if(!g.overtime){g.overtime=true;g.time=60;return}
 }
 const total=side=>g.buildings.filter(b=>b.side===side).reduce((sum,b)=>sum+b.hp,0);
 const own=total(1),foe=total(-1);
 const winner=dead.length===2?0:dead.length?-dead[0].side:lead||Math.sign(own-foe);
 const reason=dead.length?'城池陷落':lead?(g.overtime?'加时破塔':'常规时间结束 · 塔数领先'):'加时结束 · 比较城塔总生命';
 g.result={own,foe,winner,reason};g.drops=[];for(const t of Object.values(g.teams)){t.reserved=0;t.reservedSlot=null}
}

export function cardArtStyle(id){
 return isActiveCard(id)?'background-image:url(./card-art/'+id+'.webp?v=kingdoms-toon4);background-size:cover;background-position:center':'';
}
export const civilizationColors={'魏':'#526fa9','蜀':'#51916a','吴':'#b75949'};
