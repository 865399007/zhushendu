import assert from 'node:assert/strict';
import {setup} from './special.test.mjs';
import {bonds,teamState,trigger,firstHit,shieldAllies,partnerWindow} from '../synergy.js';
import {starterDeck} from '../battle.js';
for(const [key,,ids] of bonds){
 const deck=[...new Set([...ids,...starterDeck])].slice(0,8);
 const {g,put}=setup({deck});
 assert.ok(!teamState(deck,'',{enableHeroBonds:false}).groups.length);
 const units=ids.map((id,i)=>({...put(1,1,i-2,4),hero:true,id,ready:true,shield:false}));
 g.units=units;
 const [a,b]=units;
 b.hp=0;
 if(ids.length===2)assert.equal(trigger(g,a,key),false);
 b.hp=b.max;
 if(key==='B03'){
  g.crossings.push(a);shieldAllies(g,u=>u.shield=true);
  assert.ok(b.shield&&units[2].shield&&!a.shield);
 }else if(key==='B05'){
  b.hp=0;b.partners=[a.uid];assert.ok(trigger(g,b,key));
 }else if(['B06','B02'].includes(key)){
  if(key==='B06')partnerWindow(g,a);
  assert.equal(firstHit(g,a,{}),a.dmg*.1);
  assert.equal(firstHit(g,a,{}),0);
 }else assert.ok(trigger(g,a,key));
 assert.equal(g.synergy[1].cool[key],12);
 assert.equal(g.triggers.length,1);
 assert.equal(trigger(g,{...a,[key]:false},key),false);
}
for(const [selectedFaction,ids] of [['魏',[3,6,10]],['蜀',[69,70,75]],['吴',[101,102,104]]]){
 const {g,put,tick}=setup({selectedFaction,deck:[...ids,...starterDeck.slice(0,5)]});
 const a=put(ids[0]);tick(16);
 if(selectedFaction==='魏'){put(35,-1,3,3);assert.equal(a.hp,a.max-41)}
 if(selectedFaction==='蜀')a.z=-1;
 if(selectedFaction==='吴'){const foe=put(3,-1);foe.z=2}
 tick(40);assert.equal(g.triggers.filter(t=>t.key===selectedFaction).length,1);
}
console.log('Three factions and six bond contracts passed');
