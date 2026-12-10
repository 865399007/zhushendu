import {parentPort} from 'node:worker_threads';
import {run} from './core.mjs';
import {cards} from '../battle.js';
parentPort.on('message',({id,config,change})=>{
 const card=change&&cards[change.id],original=card?.[change?.key];
 try{
  if(change)card[change.key]=change.value;
  parentPort.postMessage({id,...run(config)});
 }catch(e){parentPort.postMessage({id,config,error:String(e.stack)})}
 finally{if(change)card[change.key]=original}
});
