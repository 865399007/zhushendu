import {transact} from './campaign-rules.js?v=8eba40c8e3a3';
const storageKey='zhushendu.campaign.v1';
export async function localRequest(action,data,secret){
 const update=()=>{
  const saved=localStorage.getItem(storageKey);
  if(saved&&!localStorage.getItem(storageKey+".before-three-kingdoms"))localStorage.setItem(storageKey+".before-three-kingdoms",saved);
  const db=JSON.parse(saved||'{"players":{},"guilds":{}}');
  const reply=transact(db,secret,{action,...data},()=>crypto.randomUUID().replaceAll('-',''));
  localStorage.setItem(storageKey,JSON.stringify(db));
  return reply;
 };
 return navigator.locks?navigator.locks.request(storageKey,update):update();
}
