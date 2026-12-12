// Trusted host owns the clock and assigns sides. The log stores no client-supplied state.
import {battle,arenas,play,step,repairDeck} from '../battle.js';
import {engine,digest} from './core.mjs';
export function session(config,checkpoint){
 const {map=0,decks,factions=[],flags}=structuredClone(config);
 if(!arenas[map]||decks.length!==2||decks.some(d=>JSON.stringify(repairDeck(d))!==JSON.stringify(d)))throw Error('Invalid lineup');
 const version=digest([engine,map,decks,factions,flags]);
 const game=battle({deck:decks[0],enemyDeck:decks[1],selectedFaction:factions[0],enemyFaction:factions[1],flags},arenas[map]);
 game.ai=Infinity;
 let tick=0;
 const receipts=new Map(),commands=[];
 function advance(to){
  if(!Number.isInteger(to)||to<tick||to>5402)throw Error('Invalid tick');
  while(tick<to&&!game.result){step(game,1/30);game.events.length=0;tick++}
 }
 function submit(side,{id,slot,x,z,requestId}){
  if(![1,-1].includes(side)||!Number.isInteger(requestId)||requestId<1)throw Error('Invalid request');
  const key=side+':'+requestId;
  if(receipts.has(key))return receipts.get(key);
  const accepted=Number.isInteger(slot)&&slot>=0&&slot<4&&game.teams[side].hand[slot]===id&&play(game,side,slot,{x,z});
  commands.push({tick,side,id,slot,x,z,requestId,accepted});
  receipts.set(key,accepted);
  return accepted;
 }
 function view(){
  const units=game.units.map(({uid,id,hp,side,x,z,shield,motion,windowEnd,effects,firstMobile})=>({uid,id,hp,side,x,z,shield,action:motion?.kind,windowEnd,effects,firstMobile}));
  return structuredClone({tick,teams:game.teams,towers:game.buildings.map(b=>b.hp),units,synergy:game.synergy,triggers:game.triggers,drops:game.drops,result:game.result});
 }
 if(checkpoint){
  if(checkpoint.version!==version)throw Error('Incompatible checkpoint');
  for(const a of checkpoint.commands){
   advance(a.tick);
   if(submit(a.side,a)!==a.accepted)throw Error('Replay divergence');
  }
  advance(checkpoint.tick);
  if(digest(view())!==checkpoint.hash)throw Error('State mismatch');
 }
 return {advance,submit,view,save:()=>({version,tick,commands:structuredClone(commands),hash:digest(view())})};
}
