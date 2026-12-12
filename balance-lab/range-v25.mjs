import {run,sample,rng} from './core.mjs';
import {paired} from './analysis.mjs';
import {cards} from '../battle.js';
import {writeFileSync} from 'node:fs';
const output={};
for(const seed of [26000,79000]){
 const rows=[];
 for(let i=0;i<60;i++){
  const random=rng(seed+i),ai=['random','strategic','tactical'];
  const c={seed:seed+i,level:1,map:i%3,ai:[ai[Math.floor(i/3)%3],ai[Math.floor(i/9)%3]],decks:[sample([17,8,59,20,113,0,6,111],random),sample([2,85,20,113,1,75,89,81],random)]};
  for(const config of paired(c)){
   const values=[3.5,3.4].map(range=>{
    cards[17].range=range;
    const {result:{winner,own,foe},plays}=run(config);
    return [winner*(config.flipped?-1:1),(own-foe)*(config.flipped?-1:1),plays.filter(p=>p.id===17).reduce((s,p)=>s+(p.towerDamage||0),0)];
   });
   rows.push(values);
  }
 }
 output[seed]=rows;
 console.log(seed,[0,1].map(j=>[0,1,2].map(k=>rows.reduce((s,v)=>s+(k?v[j][k]:Number(v[j][0]===1)),0)/rows.length)));
}
writeFileSync('v25-range.json',JSON.stringify(output));
