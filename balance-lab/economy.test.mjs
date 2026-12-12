import assert from 'node:assert/strict';
import {experiment,tiers} from '../economy.js';
import {activeCards,battle,play} from '../battle.js';
import {transact} from '../campaign-rules.js';
import {rng} from './core.mjs';
assert.throws(()=>experiment());
assert.throws(()=>experiment({economyExperiment:true},Math.random,[]));
const db={players:{},guilds:{}};
transact(db,null,{action:'state'},()=>'dev');
const {profile}=transact(db,'dev',{action:'devLevel',id:'deck',level:10});
for(const pve of [true,false]){
 const g=battle({...profile,pve});g.teams[1].energy=10;
 assert.ok(play(g,1,0,{x:3,z:3}));assert.equal(g.units[0].factor,pve?1.45:1);
}
const apply=experiment({economyExperiment:true,pity:true},()=>0);
for(const [tier,[,price,counts]] of Object.entries(tiers)){
 const {id}=activeCards.find(c=>c.rarity===tier);
 const p={levels:{[id]:1},copies:{[id]:counts.reduce((a,b)=>a+b)},coins:900,jade:12,misses:49};
 for(let i=1;i<=9;i++)apply(p,'lv'+i,'upgrade',id);
 assert.equal(p.coins,0);assert.equal(p.copies[id],0);
 apply(p,'gift','gift',id);apply(p,'gift','gift',id);assert.equal(p.coins,price/5);
 assert.equal(activeCards.find(c=>c.id===apply(p,'free','free').id).rarity,'legendary');
 assert.equal(p.misses,0);apply(p,'day','daily');
 for(let i=0;i<3;i++)apply(p,'r'+i,'refresh');
 assert.equal(p.jade,0);assert.equal(new Set(p.daily.offers).size,3);
 assert.throws(()=>apply(p,'extra','refresh'));
}
const roll=experiment({economyExperiment:true},rng(7525)),tally={};
for(let i=0;i<100000;i++){
 const p={levels:{},copies:{}};
 const key=activeCards.find(c=>c.id===roll(p,'f','free').id).rarity;
 tally[key]=(tally[key]||0)+1;
}
for(const [key,[weight]] of Object.entries(tiers))assert.ok(Math.abs(tally[key]-10*weight)<600);
console.log(tally);
