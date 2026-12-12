import assert from 'node:assert/strict';
import {battle,valid,play,step} from '../battle.js';
export function setup(profile){
 const g=battle(profile);
 g.ai=Infinity;
 for(const tower of g.buildings)tower.cd=Infinity;
 function tick(n){for(let i=0;i<n;i++)step(g,1/30)}
 function put(id,side=1,x=3,z=side*3){
  const team=g.teams[side];
  team.energy=10;team.hand[0]=id;
  assert.ok(play(g,side,0,{x,z}),id+' failed');
  return g.units.at(-1);
 }
 return {g,put,tick};
}
for(const failed of [true,false]){
 const {g,put,tick}=setup();
 assert.equal(valid(g,1,102,{x:3,z:2}),false);
 put(102,1,3,-3);const t=g.teams[1];
 assert.equal(play(g,1,0,{x:3,z:-3}),false);
 if(failed)put(20,-1,3,-3);
 tick(23);assert.equal(t.energy,10);assert.equal(t.hand[0],102);
 tick(1);assert.equal(t.energy,failed?10:5);assert.equal(t.reserved,0);
 assert.equal(g.units.some(u=>u.id===102),!failed);
}
{
 const {g,put,tick}=setup();
 const u=put(100);tick(15);assert.ok(u.stealth);
 assert.equal(valid(g,-1,4,u),false);
 put(34,-1,u.x,u.z);assert.equal(u.hp,50);
 tick(33);assert.ok(!u.stealth);assert.ok(Math.abs(u.z-1.8)<1e-6);
}
{
 const {g,put,tick}=setup();
 const hero=put(104);hero.hp=1;
 const foe=put(104,-1);foe.z=3;foe.hp=60;
 put(35,-1,3,3);tick(14);assert.equal(foe.hp,60);
 tick(1);assert.equal(foe.hp,0);assert.equal(g.groundSkills.length,1);
 tick(15);assert.equal(g.groundSkills.length,0);
}
for(const [id,kind] of [[82,'charge'],[75,'jump']]){
 const {put,tick}=setup();
 const u=put(id);u.marched=2;
 const enemy=put(1,-1);enemy.z=2;enemy.x=3;
 tick(15);assert.equal(u.motion?.kind,kind);
 put(35,-1,u.x,u.z);assert.ok(u.motion);
 tick(18);assert.ok(!u.motion);
}
console.log('Airdrop commit/rollback, stealth, chained death, charge and jump passed');
