import assert from 'node:assert/strict';
import {activeCards,arenas,battle,cards,cardType,play,step,repairDeck,starterDeck} from './battle.js';

assert.deepEqual(['hero','troop','building','consumable'].map(type=>activeCards.filter(c=>cardType(c)===type).length),[40,10,5,7]);
assert.deepEqual(repairDeck(starterDeck),starterDeck);
function deploy(g,side,id,x,z){
 const team=g.teams[side];
 team.hand[0]=id;team.energy=10;
 assert.ok(play(g,side,0,{x,z}));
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
  tick(g,180);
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
 tick(g,82);
 assert.deepEqual(g.events.filter(e=>e.source===focus).slice(0,5).map(e=>e.damage),[15,15,30,30,60]);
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
 save.levels.length=110;save.copies.length=110;
 save.levels[1]=3;save.copies[1]=7;save.jade=40;
 const before=[...save.deck];
 const {profile}=transact(db,key,{action:'state'});
 assert.equal(profile.levels[1],3);assert.equal(profile.copies[1],7);
 assert.deepEqual(profile.deck,before);assert.equal(profile.jade,40);
 for(const c of cards.slice(-4)){
  assert.equal(save.levels[c.id],0);
  transact(db,key,{action:'recruit',id:c.id});
  assert.equal(save.levels[c.id],1);
 }
 transact(db,key,{action:'deck',deck:[...before.slice(0,4),110,111,112,113]});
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
 assert.equal(g.events.find(e=>e.source===pike).damage,id===8?29:19);
}
for(const arena of arenas){
 const g=battle(null,arena);tick(g,3610);
 assert.ok(g.result);assert.ok(g.plays.length);
 assert.ok(g.plays.every(play=>activeCards.includes(cards[play.id])));
}
console.log('Legacy save, recruitment, deck, tower damage, anti-cavalry and full-match simulations passed.');
