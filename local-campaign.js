import {transact} from './campaign-rules.js?v=e22c8d43738c';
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
