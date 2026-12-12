import {activeCards} from './cards.js';
export const defaults={economyExperiment:false,pity:false,version:'v25'};
export const tiers={
 common:[6500,10,[2,4,8,12,18,26,38,54,76]],
 rare:[2500,25,[1,2,4,6,9,13,19,27,38]],
 epic:[800,60,[1,1,2,3,5,7,10,14,19]],
 legendary:[200,150,[1,1,1,1,2,3,4,5,7]]
};
export function experiment(options={},random=Math.random,pool=activeCards){
 const config={...defaults,...options};
 if(!config.economyExperiment)throw Error('成长实验未开启');
 const groups=Object.entries(tiers).map(([key,[weight]])=>{
  const list=pool.filter(c=>activeCards.includes(c)&&c.rarity===key);
  if(!list.length)throw Error('空卡池');
  return {weight,list};
 });
 function apply(p,event,action,id,now=new Date()){
  if(!event||typeof event!=='string')throw Error('缺少事件编号');
  if(p.receipts?.[event])return p.receipts[event];
  const day=now.toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'});
  const state=structuredClone(p);
  function requireFunds(ok){if(!ok)throw Error('材料不足或无效操作')}
  if(action==='daily'||action==='refresh'){
   const previous=state.daily?.day===day?state.daily:null;
   const round=previous?previous.round+1:0;
   requireFunds((action==='daily')===!previous&&round<=3&&state.jade>=2*round);
   state.jade-=2*round;
   const stock=groups.flatMap(g=>g.list);
   state.daily={day,round,offers:Array.from({length:3},()=>stock.splice(Math.floor(random()*stock.length),1)[0].id),sold:[]};
  }else{
   if(action==='free'){
    let roll=config.pity&&state.misses>=49?9999:Math.floor(random()*10000);
    const {list}=groups.find(g=>(roll-=g.weight)<0);
    const card=list[Math.floor(random()*list.length)];
    id=card.id;state.misses=card.rarity==='legendary'?0:(state.misses||0)+1;
   }
   const c=pool.find(c=>c.id===id&&activeCards.includes(c));
   requireFunds(c);
   const [,price,costs]=tiers[c.rarity],level=state.levels[id]||0;
   if(action==='upgrade'){
    requireFunds(level&&level<10&&state.coins>=20*level&&state.copies[id]>=costs[level-1]);
    state.coins-=20*level;state.copies[id]-=costs[level-1];state.levels[id]++;
   }else{
    requireFunds(['buy','direct','free','gift'].includes(action));
    if(action==='buy'||action==='direct'){
     requireFunds(level<10&&state.coins>=price);
     if(action==='buy'){
      requireFunds(state.daily?.day===day&&state.daily.offers.includes(id)&&!state.daily.sold.includes(id));
      state.daily.sold.push(id);
     }
     state.coins-=price;
    }
    if(level===10)state.coins+=price/5;
    else if(!level)state.levels[id]=1;
    else state.copies[id]=(state.copies[id]||0)+1;
   }
  }
  state.receipts??={};
  const receipt=state.receipts[event]={event,version:config.version,action,id,count:id==null?0:1};
  Object.assign(p,state);return receipt;
 }
 return apply;
}
