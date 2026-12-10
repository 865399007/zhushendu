// Seeded, mirrored AI matches. Run with node balance-sampling.mjs.
import {battle,arenas,decide,step} from './battle.js';
const decks={
 siege:[110,111,85,1,74,20,113,37],rush:[8,11,63,76,2,1,38,4],
 control:[112,33,35,34,85,59,12,10],heavy:[6,96,92,28,2,73,113,35],
 ranged:[111,12,104,107,74,59,21,4],support:[56,97,89,105,92,8,2,113]
};
function shuffle(deck,seed){
 const order=[...deck];
 for(let i=7;i>0;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const j=Math.floor(seed/2**32*(i+1));[order[i],order[j]]=[order[j],order[i]];
 }
 return order;
}
function match(a,b,seed,side){
 const g=battle(null,arenas[seed%3]);g.ai=Infinity;
 for(const [team,deck] of [[side,a],[-side,b]]){
  const t=g.teams[team],order=shuffle(deck,seed+7);
  t.order=order;t.hand=order.slice(0,4);t.queue=order.slice(4);
  t.levels=Array(114).fill([1,5,10][Math.floor(seed/3)%3]);
 }
 for(let frame=0;!g.result;frame++){
  if(frame%30===0){decide(g,side);decide(g,-side)}
  step(g,1/30);g.events.length=0;
 }
 return g.result.winner*side;
}
const names=Object.keys(decks);
const shard=Number(process.argv[2]||0),shards=Number(process.argv[3]||1);
let pair=0;
for(let i=0;i<names.length;i++)for(let j=i+1;j<names.length;j++){
 if(pair++%shards!==shard)continue;
 const wins=[0,0,0];
 for(let seed=0;seed<250;seed++){
  for(const side of [1,-1])wins[match(decks[names[i]],decks[names[j]],seed,side)+1]++;
  if(seed===49&&Math.max(wins[0],wins[2])<=60&&Math.min(wins[0],wins[2])>=40)break;
 }
 console.log(names[i],names[j],JSON.stringify({loss:wins[0],draw:wins[1],win:wins[2]}));
}
