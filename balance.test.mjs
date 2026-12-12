import assert from 'node:assert/strict';
import {activeCards,arenas,battle,cards,cardType,valid,play,step,repairDeck,starterDeck} from './battle.js';
assert.deepEqual(Object.values(cards),activeCards);
assert.equal(cards[5],undefined);

assert.deepEqual(['hero','troop','building','consumable'].map(type=>activeCards.filter(c=>cardType(c)===type).length),[40,10,5,7]);
assert.deepEqual(repairDeck(starterDeck),starterDeck);
function deploy(g,side,id,x,z){
 const team=g.teams[side];
 team.hand[0]=id;team.energy=10;
 assert.ok(play(g,side,0,{x,z}),cards[id].name+' @ '+x+','+z);
 return g.units.at(-1);
}
function tick(g,n){
 for(let i=0;i<n;i++)step(g,1/30);
}
for(const arena of arenas){
 for(const side of [1,-1])for(const id of [110,111]){
  const g=battle(null,arena);g.ai=Infinity;
  const siege=deploy(g,side,id,arena.bridge,side*3);
  const lure=deploy(g,-side,22,arena.bridge*.7,-side*2.6);
  deploy(g,-side,1,arena.bridge,-side*4.2);
  // Allow the slower ram to reach the lure and complete its first swing.
  tick(g,300);
  const attacks=g.events.filter(e=>e.source===siege);
  assert.ok(attacks.some(e=>e.target===lure));
  assert.ok(attacks.every(e=>e.target.stationary||e.target.building));
  lure.hp=0;tick(g,1);if(siege.hp>0)assert.ok(siege.lock.building);
 }
}
{
 const g=battle();g.ai=Infinity;
 deploy(g,-1,1,-3,-3);
 const archer=deploy(g,-1,2,-2,-3);
 deploy(g,1,113,-3,-3);tick(g,17);
 assert.equal(archer.hp,65);tick(g,1);
 assert.equal(archer.hp,5);assert.ok(!g.units.some(u=>u.id===1));
 const remaining=archer.hp;tick(g,1);assert.equal(archer.hp,remaining);
}
{
 const g=battle();g.ai=Infinity;
 const focus=deploy(g,1,112,0,2.2);
 const heavy=deploy(g,-1,92,0,-1.9);
 heavy.z=.8;heavy.speed=0;heavy.dmg=0;
 tick(g,125);
 assert.deepEqual(g.events.filter(e=>e.source===focus).slice(0,5).map(e=>e.damage),[15,15,30,30,55]);
 deploy(g,-1,4,focus.x,focus.z);tick(g,22);
 assert.equal(g.events.filter(e=>e.source===focus).at(-1).damage,15);
 heavy.x=6;tick(g,1);assert.equal(focus.focusHits,0);
}
console.log('62-card roster, siege routes on all maps, delayed rain and focus resets passed.');

{
 const {transact}=await import('./campaign-rules.js');
 const db={players:{},guilds:{}},key='legacy-user';
 transact(db,null,{action:'state'},()=>key);
 const save=db.players[key];
 assert.ok(activeCards.every(c=>save.levels[c.id]===1));
 save.levels[74]=0;save.copies[74]=4;
 save.levels.length=110;save.copies.length=110;
 save.levels[1]=3;save.copies[1]=7;save.jade=40;
 delete save.starterDeckRevision;delete save.activePreset;delete save.decks;
 save.deck=[0,2,3,4,6,10,20,22];
 const before=[...save.deck];
 const {profile}=transact(db,key,{action:'state'});
 assert.equal(profile.levels[1],3);assert.equal(profile.copies[1],7);
 assert.deepEqual(profile.deck,before);assert.equal(profile.jade,40);
 assert.ok(activeCards.every(c=>profile.levels[c.id]===(c.id===1?3:c.id===74||c.id>=110?0:1)));
 assert.equal(save.copies[74],4);
 assert.equal(save.jade,40);
 const custom=[0,2,3,4,69,70,75,81];
 transact(db,key,{action:'deck',deck:custom});
 assert.deepEqual(transact(db,key,{action:'state'}).profile.deck,custom);
 const fifth=transact(db,key,{action:'selectPreset',next:4}).profile;
 assert.equal(fifth.activePreset,4);assert.deepEqual(fifth.deck,before);
 assert.deepEqual(battle(fifth).teams[1].hand,before.slice(0,4));
 const alternate=before.slice().reverse();
 const first=transact(db,key,{action:'selectPreset',next:0,preset:4,deck:alternate}).profile;
 assert.deepEqual(first.deck,custom);assert.deepEqual(first.decks[4],alternate);
 assert.throws(()=>transact(db,key,{action:'selectPreset',next:5}));
 assert.equal(transact(db,key,{action:'state'}).profile.activePreset,0);
 assert.deepEqual(battle().teams[1].hand,[59,81,113,111]);
}
{
 const g=battle();g.ai=Infinity;
 const tower=g.buildings.find(b=>b.side===-1&&!b.core);
 deploy(g,1,113,tower.x,tower.z);tick(g,18);
 assert.equal(tower.max-tower.hp,15);
 deploy(g,1,113,0,0);tick(g,20);
 assert.equal(tower.max-tower.hp,15);
}
for(const id of [8,1]){
 const g=battle();g.ai=Infinity;
 const pike=deploy(g,1,85,0,3);
 const foe=deploy(g,-1,id,0,-3);
 foe.x=pike.x;foe.z=3.5;
 for(const tower of g.buildings)tower.cd=10;
 g.units=g.units.filter(u=>u===foe||u===pike);
 tick(g,1);
 tick(g,26);
 const hit=g.events.find(e=>e.source===pike);
 assert.equal(hit.damage,id===8?32:19);
 assert.equal(hit.feedback,id===8?'反骑':'');
 if(id===8)assert.ok(foe.slow>0);
}
for(const arena of arenas){
 const g=battle(null,arena);tick(g,5410);
 assert.ok(g.result);assert.ok(g.plays.length);
 assert.ok(g.plays.every(play=>activeCards.includes(cards[play.id])));
}
console.log('Legacy save, all-card ownership, deck, tower damage, anti-cavalry and full-match simulations passed.');

assert.equal(activeCards.reduce((sum,c)=>sum+c.cost,0),225);
assert.equal(activeCards.filter(c=>c.cost===2).length,5);
for(const [spell,id,expected] of [[35,1,7],[34,81,20],[113,74,20]]){
 const g=battle();g.ai=Infinity;
 const target=deploy(g,-1,id,3,-3);deploy(g,1,spell,3,-3);
 tick(g,18);assert.equal(target.hp,expected);
}
// Each ordered pair plays on a rotating map, flank and equal level.
// Provide a wounded mobile ally/enemy so targeted support spells have legal recipients.
for(const [i,a] of activeCards.entries())for(const [j,b] of activeCards.entries()){
 const arena=arenas[(i+j)%3],g=battle(null,arena);g.ai=Infinity;
 const level=[1,5,10][(i+j)%3],x=((i+j)%2?1:-1)*arena.bridge;
 for(const side of [1,-1]){
  const helper=deploy(g,side,8,x,side*3);helper.hp=500;helper.max=600;
 }
 for(const [side,c] of [[1,a],[-1,b]]){
  g.teams[side].levels[c.id]=level;
  const ally=[36,37,38].includes(c.id);
  const z=c.hp?side*4.65:(ally?side:-side)*3;
  const unit=deploy(g,side,c.id,c.id===102?x:c.hp?0:x,c.id===102?-side*2.3:z);
  if(c.id===102){assert.equal(g.teams[side].reserved,5);continue}
  if(c.hp)assert.equal(unit.max,Math.round(c.hp*(1+(level-1)*.05)));
 }
 tick(g,45);
 assert.ok(g.units.every(u=>Number.isFinite(u.hp)&&Number.isFinite(u.x)&&Number.isFinite(u.z)));
}
console.log('V1.2 spell thresholds and all 3,844 ordered deployment pairs passed.');

// Entry protection starts after deployment. Shields ignore spells and stack to one charge.
{
 const g=battle();g.ai=Infinity;
 const ally=deploy(g,1,8,-3,3);deploy(g,1,65,-3,3);
 tick(g,14);assert.ok(!ally.shield);
 tick(g,2);assert.ok(ally.shield);
 const squad=deploy(g,1,1,-3,3);
 deploy(g,1,38,-3,3);
 assert.equal(g.units.filter(u=>u.shield).length,4);
 deploy(g,-1,35,-3,3);
 assert.equal(squad.hp,7);
}
// A fully charged beam needs exactly 6 hits to defeat a stationary test cavalry target.
{
 const g=battle();g.ai=Infinity;
 for(const tower of g.buildings)tower.cd=999;
 const focus=deploy(g,1,112,0,2.2);
 const atlas=deploy(g,-1,6,0,-1.9);atlas.z=.7;atlas.speed=0;
 tick(g,320);
 const hits=g.events.filter(e=>e.source===focus);
 assert.equal(hits.length,6);assert.equal(atlas.hp,0);
}

// Both troop auras and a spell may be active, but the fastest movement bonus wins.
{
 const g=battle();g.ai=Infinity;
 const rider=deploy(g,1,8,3,3);
 const khan=deploy(g,1,97,3.8,3);
 tick(g,16);rider.z=3;rider.x=3;
 deploy(g,1,37,3,3);
 const before={x:rider.x,z:rider.z};
 tick(g,1);
 assert.ok(Math.abs(Math.hypot(rider.x-before.x,rider.z-before.z)-2.3*1.3/30)<1e-6);
 assert.ok(khan.hp>0);
}
// Periodic hits use the deployment-wide attack sequence.
{
 const g=battle();g.ai=Infinity;
 for(const t of g.buildings)t.cd=999;
 const fighter=deploy(g,1,105,3,2),tank=deploy(g,-1,6,3,-2);
 fighter.z=.3;tank.z=-.3;tank.dmg=0;
 tick(g,140);
 assert.deepEqual(g.events.filter(e=>e.source===fighter&&e.kind==='hit').slice(0,4).map(e=>e.damage),[27,34,27,34]);
}

// Regulation tower ties carry the live field into a single double-energy overtime.
{
 const g=battle();g.ai=Infinity;g.time=1/30;
 const troop=deploy(g,1,1,3,3);
 g.buildings[0].hp-=50;
 tick(g,1);assert.equal(g.overtime,true);assert.equal(g.result,null);
 assert.equal(g.time,60);assert.ok(g.units.includes(troop));
 for(const team of Object.values(g.teams))team.energy=0;
 tick(g,30);
 for(const team of Object.values(g.teams))assert.ok(Math.abs(team.energy-1.48)<1e-8);
 g.buildings.find(b=>b.side===-1&&!b.core).hp=0;
 tick(g,1);assert.equal(g.result.winner,1);
}
for(const equalHP of [false,true]){
 const g=battle();g.ai=Infinity;g.time=1/30;
 tick(g,1);g.time=1/30;
 if(!equalHP)g.buildings[0].hp-=1;
 tick(g,1);assert.equal(g.result.winner,equalHP?0:-1);
}
{
 const g=battle();g.ai=Infinity;g.time=1/30;
 g.buildings.find(b=>b.side===1&&!b.core).hp=0;
 tick(g,1);assert.equal(g.overtime,false);assert.equal(g.result.winner,-1);
}

for(const id of [74,85]){
 const g=battle();g.ai=Infinity;
 for(const tower of g.buildings)tower.cd=999;
 const rider=deploy(g,1,8,3,2),foe=deploy(g,-1,id,3,-2);
 g.units=[rider,foe];rider.z=.35;foe.x=rider.x;foe.z=-.35;
 tick(g,32);
 const hit=g.events.find(e=>e.source===rider);
 assert.equal(hit.feedback,id===74?'切后排':'');
 assert.equal(hit.damage,id===74?41:27);
}

{
 const {transact}=await import('./campaign-rules.js');
 const db={players:{},guilds:{}};let counter=0;
 const token=()=>String(++counter);
 const {secret,profile}=transact(db,null,{action:'state'},token);
 const act=(action,params={})=>transact(db,secret,{action,...params},token);
 assert.throws(()=>act('begin',{stage:'han-2'}));
 assert.throws(()=>act('begin',{stage:'han-4'}));
 assert.throws(()=>act('begin',{stage:'greek-1'}));
 const lost=act('begin',{stage:'han-1'}).match;
 assert.throws(()=>act('finish',{match:lost,winner:1}));
 assert.deepEqual(act('finishStage',{match:lost,winner:-1}).profile.campaignCleared,[]);
 for(const [stage,coins] of [['han-1',25],['han-2',35],['han-3',50],['han-4',45],['han-5',50],['han-6',65],['greek-1',50],['greek-2',55],['greek-3',55],['greek-4',60],['greek-5',60],['greek-6',75]]){
  const before=structuredClone(act('state').profile),match=act('begin',{stage}).match;
  const finish=()=>act('finishStage',{match,winner:1}).profile;
  const win=finish();
  assert.equal(win.coins,before.coins+coins);
  assert.equal(win.copies[3],before.copies[3]+(stage==='greek-6'?2:0));
  assert.equal(win.copies[113],before.copies[113]+(stage==='han-2'?2:0));
  assert.deepEqual(finish(),win);
  const replay=act('begin',{stage}).match;
  assert.equal(act('finishStage',{match:replay,winner:1}).profile.coins,win.coins);
 }
 const stored=transact(JSON.parse(JSON.stringify(db)),secret,{action:'state'},token).profile;
 assert.deepEqual(stored.campaignCleared,['han-1','han-2','han-3','han-4','han-5','han-6','greek-1','greek-2','greek-3','greek-4','greek-5','greek-6']);
 assert.equal(stored.trophies,profile.trophies);assert.deepEqual(stored.deck,profile.deck);
}
console.log('Campaign gates, first-clear rewards, retries and persisted progress passed.');

for(const arena of arenas)for(const side of [1,-1])for(const flank of [-1,1]){
 for(const id of [0,1,20]){
  const g=battle(null,arena),x=flank*arena.bridge,p={x,z:0};
  assert.equal(valid(g,side,id,p),false);
  const tower=g.buildings.find(b=>b.side===-side&&!b.core&&Math.sign(b.x)===flank);
  tower.hp=1;assert.equal(valid(g,side,id,p),false);
  tower.hp=0;
  for(const z of [-1.6,0,1.6])assert.ok(valid(g,side,id,{x,z}));
  assert.equal(valid(g,side,id,{x:-x,z:0}),false);
  assert.equal(valid(g,-side,id,p),false);
  assert.equal(valid(g,side,id,{x:0,z:0}),false);
  const unit=deploy(g,side,id,x,0);
  assert.equal(unit.z,0);
  if(id===20)assert.equal(valid(g,side,20,p),false);
 }
}
console.log('Captured bridge deployments passed on both flanks of all three maps.');

{
 const {hordeBattle,chooseHordeUpgrade}=await import('./battle.js');
 const g=hordeBattle(),h=g.horde;
 assert.equal(g.buildings.length,3);
 tick(g,32);assert.equal(h.wave,1);assert.ok(g.units.every(u=>u.undead));
 h.xp=h.need;tick(g,1);
 assert.equal(new Set(h.choices).size,3);
 const paused=g.elapsed;tick(g,3);assert.equal(g.elapsed,paused);
 assert.equal(chooseHordeUpgrade(g,'invalid'),false);
 assert.ok(chooseHordeUpgrade(g,h.choices[0]));assert.equal(h.level,2);
 g.elapsed=450;tick(g,1);assert.equal(h.boss.id,110);
 h.boss.hp=0;tick(g,1);assert.equal(g.result.winner,1);
 const fresh=hordeBattle();assert.equal(fresh.horde.level,1);
 fresh.buildings.find(b=>b.core).hp=0;tick(fresh,1);
 assert.equal(fresh.result.winner,-1);
}
console.log('Horde waves, upgrade pause, boss victory, defeat and run reset passed.');

for(const arena of arenas)for(const side of [1,-1])for(const flank of [1,-1]){
 const g=battle(null,arena);g.ai=Infinity;
 const bridge=flank*arena.bridge;
 deploy(g,side,59,bridge,side*2.4);
 const soldiers=[...g.units];
 for(const fort of g.buildings)fort.cd=Infinity;
 tick(g,210);
 assert.equal(soldiers.length,2);
 assert.ok(soldiers.every(u=>u.z*side < -1.6),'Both shield soldiers must exit the bridge');
}

for(const side of [1,-1]){
 const g=battle();g.ai=Infinity;
 for(const fort of g.buildings)fort.cd=Infinity;
 const ram=deploy(g,-side,110,3,-side*2);
 const squadStart=g.units.length;
 deploy(g,side,1,3,side*3);
 const squad=g.units.slice(squadStart);
 Object.assign(ram,{x:3,z:side*2.7,deployTime:0});
 squad.forEach((u,i)=>Object.assign(u,{x:3+(i-1.5)*.16,z:side*1.7,deployTime:0}));
 let movingHits=0;
 for(let i=0;i<85;i++){
  const before=ram.z;
  step(g,1/30);
  if(Math.abs(ram.z-before)>.001)
   movingHits+=g.events.filter(e=>e.target===ram&&squad.includes(e.source)&&e.damage>0).length;
  g.events.length=0;
 }
 assert.ok(movingHits>=2,'Pursuers should land repeated hits before the ram stops');
}
