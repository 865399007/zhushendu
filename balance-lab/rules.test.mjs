import assert from 'node:assert/strict';
import {activeCards as all} from '../cards.js';
import {selectTarget,status,strongest,mitigate,levelScale} from '../combat-rules.js';
assert.equal(new Set(all.map(c=>c.id)).size,62);
assert.deepEqual(['common','rare','epic','legendary'].map(r=>all.filter(c=>c.rarity===r).length),[22,19,12,9]);
assert.deepEqual([3,4,5].map(v=>all.filter(c=>c.hero&&c.cost===v).length),[12,21,7]);
for(const c of all){
 assert.ok(c.desc&&c.counterReason&&c.cost>=2&&c.cost<=5);
 if(c.hero)assert.ok(c.duty&&c.hp>0&&c.interval>0&&c.towerMultiplier>0&&c.speed>0);
 for(const id of c.counterCards||[])assert.ok(all.some(v=>v.id===id));
}
const unit=(id,x,side=1)=>({...all.find(c=>c.id===id),side,x,z:3,lane:3});
const g={elapsed:0,units:[unit(89,2,-1)],buildings:[]};
assert.equal(selectTarget(g,unit(85,1)),undefined);
assert.equal(selectTarget(g,unit(101,1)).id,89);
const u=unit(3,1);
status(g,u,'guard',.15,3);
status(g,u,'guard',.3,1);
status(g,u,'shred',.12,2);
assert.equal(mitigate(g,u,100,true,false).amount,82);
g.elapsed=1;
assert.equal(mitigate(g,u,100,true,false).amount,97);
u.shield=true;
assert.equal(mitigate(g,u,100,true,true).amount,0);
assert.deepEqual([1,5,10].map(levelScale),[1,1.2,1.45]);
console.log('V2.5 roster, targeting, mitigation and level checks passed');
