import {setup} from './special.test.mjs';
import {cards,starterDeck,play} from '../battle.js';
import {strongest,status} from '../combat-rules.js';
import {firstHit,teamState} from '../synergy.js';
import {fixture,run} from './core.mjs';
import assert from 'node:assert/strict';
const flags={enableFactionBonus:true,enableHeroBonds:true};
const state=(deck,nation)=>teamState(deck,nation,flags);
assert.equal(state([0,0,3,1],'魏').nation,'');
for(const nation of ['魏','蜀',''])assert.equal(state([0,3,6,65,69,70,1,2],nation).nation,nation);
assert.ok(!state([100,102],'吴').groups.length);
function scene(ids,enableHeroBonds=true,selectedFaction=''){
 const deck=[...new Set([...ids,...starterDeck])].slice(0,8);
 const s=setup({deck,selectedFaction,flags:{enableHeroBonds}});
 const deploy=(id,x=3,side=1)=>{const v=s.put(id,side,x);v.practiceStandby=true;return v};
 return {...s,deploy};
}
for(const enabled of [false,true]){
 for(const order of [[0,57],[57,0]]){
  const {deploy,tick,g}=scene(order,enabled);
  const units=order.map((id,i)=>deploy(id,3+i));
  const x=units.find(u=>u.id===57);
  tick(16);x.practiceStandby=false;
  for(const u of units)u.z=-3.9;
  for(let i=0;i<18&&!x.effects?.length;i++)tick(1);
  const buff=x.effects.find(e=>e.key==='tower');
  assert.ok(Math.abs(buff.end-g.elapsed-(enabled?3.5:3))<.1);
 }
 {
  const {deploy,tick,g}=scene([6,12,17,28],enabled);
  const a=deploy(6),b=deploy(12,-3),foe=deploy(74,3,-1);tick(16);
  foe.z=2.6;a.practiceStandby=false;
  tick(10);
  const e=g.events.find(e=>e.source===a&&e.target===foe);
  assert.equal(e.damage,Math.round(a.dmg*(enabled?1.6:1.5)));
  assert.equal(firstHit(g,b,foe),0);tick(365);assert.equal(firstHit(g,b,foe),0);
 }
 {
  const {deploy,tick,put,g}=scene([65,69,70],enabled);
  const a=deploy(65,-3),b=deploy(69,3),c=deploy(70,5);
  tick(16);a.hp=Math.ceil(a.max*.5);put(35,-1,-3,3);
  assert.equal(b.shield,enabled);assert.equal(c.shield,enabled);tick(61);
  assert.ok(!c.shield);a.hp=a.max*.6;put(35,-1,-3,3);
  assert.equal(g.triggers.length,Number(enabled));
 }
 {
  const {deploy,tick,g}=scene([76,89],enabled);
  const a=deploy(76);deploy(89,-3);const v=deploy(10,3,-1);
  tick(16);a.practiceStandby=false;a.attackCount=2;
  v.z=1;tick(12);
  const effect=v.effects.find(e=>e.key==='slow');
  assert.equal(effect.value,.2);
  assert.ok(Math.abs(effect.end-g.elapsed-(enabled?1.5:1.2))<.05);
 }
 for(const replace of [false,true]){
  const {deploy,tick,g,put}=scene([98,104],enabled);
  const a=deploy(104),ally=deploy(98,-3),v=deploy(10,3,-1),bird=deploy(89,4,-1);
  tick(16);a.hp=1;v.z=bird.z=3;
  put(35,-1,3,3);
  if(replace){ally.hp=0;deploy(98,-3)}
  tick(46);
  assert.equal(bird.max-bird.hp,65);
  assert.equal(v.max-v.hp,65+(enabled&&!replace?16:0));
 }
 {
  const {deploy,tick,g,put}=scene([100,102],enabled);
  deploy(100,-3);const v=deploy(10,3,-1);
  tick(16);put(102,1,3,-3);tick(24);
  const a=g.units.at(-1);assert.equal(a.id,102);
  assert.equal(v.max-v.hp,20);tick(Math.ceil(a.interval*30)+1);
  assert.equal(v.max-v.hp,20+Math.round(a.dmg*(enabled?1.1:1)*.8));
 }
}
{
 const {g,deploy,tick,put}=scene([0,3,51],true,'魏');
 const a=deploy(51),v=deploy(74,3,-1);tick(16);v.z=1;v.practiceStandby=false;
 tick(12);assert.ok(!a.shield&&!a.魏);
 status(g,a,'guard',.2,2);put(35,-1,3,3);assert.equal(a.hp,a.max-36);assert.ok(a.魏);
}
{
 const {deploy,tick,g}=scene([65,69,70],true,'蜀');
 const a=deploy(69);tick(16);a.z=-2;tick(1);
 assert.equal(strongest(g,a,'haste'),.06);
 a.z=3;tick(60);a.z=-2;tick(1);assert.equal(strongest(g,a,'haste'),0);
}
{
 const {g,deploy,tick}=scene([98,101,104],true,'吴');
 const a=deploy(101),v=deploy(10,-3,-1);tick(16);
 status(g,v,'slow',.35,.2);firstHit(g,a,v);
 assert.equal(strongest(g,v,'slow'),.35);tick(7);assert.equal(strongest(g,v,'slow'),.1);
 tick(12);assert.equal(strongest(g,v,'slow'),0);
}
{
 const {g,tick}=scene([100,102]);g.teams[1].hand[0]=102;
 const p={x:3,z:-3,requestId:'drop1'};
 for(let i=0;i<2;i++)assert.ok(play(g,1,0,p));
 tick(25);assert.ok(play(g,1,0,p));assert.equal(g.plays.length,1);
}
const config={...fixture(25),decks:[[76,89,70,69,65,20,1,113],[98,104,100,102,2,21,1,113]],factions:['蜀','吴']};
const result=run(config),replay=run(config,result.commands);
assert.deepEqual(result.triggers,replay.triggers);assert.equal(result.hash,replay.hash);
const before=cards[76].rarity;cards[76].rarity='common';
assert.equal(run(config).hash,result.hash);cards[76].rarity=before;
console.log('PASS live ability A/B, nation and repeat input, rarity and synergy replay');
