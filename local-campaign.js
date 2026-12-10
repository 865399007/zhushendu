import {transact} from './campaign-rules.js?v=19d521b56fab';
const storageKey='zhushendu.campaign.v1';
export async function localRequest(action,data,secret){
 const update=()=>{
  const db=JSON.parse(localStorage.getItem(storageKey)||'{"players":{},"guilds":{}}');
  const reply=transact(db,secret,{action,...data},()=>crypto.randomUUID().replaceAll('-',''));
  localStorage.setItem(storageKey,JSON.stringify(db));
  return reply;
 };
 return navigator.locks?navigator.locks.request(storageKey,update):update();
}
