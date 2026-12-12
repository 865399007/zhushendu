import {canEnterStage,stageById} from './campaign-stages.js';
import {cards,activeCards,isActiveCard,starterDeck,repairDeck,startsUnlocked} from './battle.js';
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'});

const fail=m=>{throw Error(m)};
function publicPlayer(p){return {id:p.id,name:p.name,trophies:p.trophies,online:Date.now()-p.seen<90000}}
const validPreset=i=>Number.isInteger(i)&&i>=0&&i<5;
const prices={single:10,ten:90,refresh:2};
const maxDailyRefresh=5;
const refreshCost=round=>prices.refresh*(Math.max(0,Math.min(maxDailyRefresh-1,round))+1);
function restock(p,day){
 const previous=p.market;
 const pool=activeCards.filter(c=>!previous?.offers.some(o=>o.id===c.id));
 const offers=[15,20,30].map((price,i)=>{
  const [card]=pool.splice(Math.floor(Math.random()*pool.length),1);
  return {id:card.id,count:i+1,price};
 });
 if(Math.random()<0.1)offers[Math.floor(Math.random()*offers.length)]={kind:'jade',count:10,price:0};
 p.market={day,round:previous?.day===day?previous.round+1:0,offers,bought:[]};
}
function giveCard(p,id,count){
 if(!isActiveCard(id))fail('该卡牌已退役');
 p.levels[id]||=1;
 p.copies[id]+=count;
}
function view(db,p){
 const {day,round,offers,bought}=p.market;
 return {...publicPlayer(p),campaignCleared:p.campaignCleared||[],coins:p.coins,jade:p.jade,deck:p.deck,selectedFaction:p.factions[p.activePreset]||'',activePreset:p.activePreset,decks:p.decks,levels:p.levels,copies:p.copies,wins:p.wins,chests:p.chests,offers,bought,day,round,prices:{...prices,refresh:refreshCost(round)},refreshLimit:maxDailyRefresh,refreshRemaining:Math.max(0,maxDailyRefresh-round),guild:p.guild,
 guilds:Object.values(db.guilds).map(g=>({...g,members:Object.values(db.players).filter(a=>a.guild===g.id).map(publicPlayer)})),
 friends:p.friends.map(id=>Object.values(db.players).find(a=>a.id===id)).filter(Boolean).map(publicPlayer),
 ranking:Object.values(db.players).sort((a,b)=>b.trophies-a.trophies).slice(0,30).map(publicPlayer)};
}
function act(db,p,a,token){
 const id=a.id;
 switch(a.action){
 case 'state':break;
 case 'nation':if(!['','魏','蜀','吴'].includes(a.choice))fail('无效阵营');p.factions[p.activePreset]=a.choice;break;
 case 'name':{const name=String(a.name||'').trim().slice(0,12);if(!name)fail('请输入名字');p.name=name;break}
 case 'deck':
 case 'selectPreset':{
  const slot=a.preset===undefined?p.activePreset:a.preset;
  const next=a.action==='selectPreset'?a.next:slot;
  if(!validPreset(slot)||!validPreset(next))fail('请选择 1 至 5 号卡组');
  if(a.action==='deck'||a.deck!==undefined){
   if(!Array.isArray(a.deck)||a.deck.length!==8||new Set(a.deck).size!==8||!a.deck.every(i=>isActiveCard(i)&&p.levels[i]>0))fail('请选择八张已获得的牌');
   p.decks[slot]=a.deck.slice();
  }
  p.activePreset=next;p.deck=p.decks[next];break;
 }
 case 'buy':
 case 'refresh':{
  const market=p.market;
  if(a.day!==market.day||a.round!==market.round)fail('货架已更新，请重新选择');
  if(a.action==='refresh'){
   if(market.round>=maxDailyRefresh)fail('今日刷新次数已用完');
   const cost=refreshCost(market.round);
   if(p.jade<cost)fail('玉璧不足');
   p.jade-=cost;restock(p,market.day);break;
  }
  const offer=market.offers[id];
  if(!Number.isInteger(id)||!offer||(offer.kind!=='jade'&&!isActiveCard(offer.id))||market.bought.includes(id)||p.coins<offer.price)fail('已购买或铜钱不足');
  p.coins-=offer.price;market.bought.push(id);
  if(offer.kind==='jade'){p.jade+=offer.count;return '已领取 '+offer.count+' 玉璧'}
  giveCard(p,offer.id,offer.count);return '卡牌碎片已收入牌库';
 }
 case 'draw':{
  if(![1,10].includes(a.count))fail('抽取次数无效');
  const price=a.count===1?prices.single:prices.ten;
  if(p.jade<price)fail('玉璧不足');
  p.jade-=price;
  const rewards=new Map();
  for(let i=0;i<a.count;i++){
   const id=activeCards[Math.floor(Math.random()*activeCards.length)].id;
   giveCard(p,id,1);rewards.set(id,(rewards.get(id)||0)+1);
  }
  return [...rewards].map(([id,count])=>cards[id].name+' ×'+count).join('、');
 }
 case 'devLevel':{
  if(![1,5,10].includes(a.level)||!(id==='deck'||isActiveCard(id)))fail('无效测试等级');
  for(const i of id==='deck'?p.deck:[id])p.levels[i]=a.level;
  break;
 }

 case 'chest':{if(p.chests<1)fail('暂无战利箱');p.chests--;p.coins+=25;p.jade+=2;const card=p.deck[p.wins%8];p.copies[card]+=2;return '铜钱 +25，玉璧 +2，'+cards[card].name+' 碎片 +2'}
 case 'recruit':{if(!isActiveCard(id)||p.levels[id]||p.jade<10)fail('无法招募');p.jade-=10;p.levels[id]=1;break}
 case 'begin':{
  const stage=stageById(a.stage);
  if(a.stage!=null){
   if(!stage)fail('关卡尚未开放');
   if(!canEnterStage(stage,p.campaignCleared))fail('请先通关上一关');
  }
  p.match=token();p.matchStage=stage?.id??null;break;
 }
 case 'finishStage':{
  if(p.stageReceipt?.match===a.match&&a.match)return p.stageReceipt.message;
  const stage=stageById(p.matchStage);
  if(!stage||p.match!==a.match||!p.match||![-1,0,1].includes(a.winner))fail('此战无法结算');
  const cleared=p.campaignCleared??=[];
  let message=a.winner===1?'已通关，首通奖励已领取':'可调整卡组后重试';
  if(a.winner===1&&!cleared.includes(stage.id)){
   cleared.push(stage.id);p.coins+=stage.coins;
   message='首通 · 铜钱 +'+stage.coins;
   if(stage.card!=null){giveCard(p,stage.card,stage.copies);message+=' · '+cards[stage.card].name+'碎片 +'+stage.copies}
  }
  p.stageReceipt={match:p.match,message};p.match=null;p.matchStage=null;return message;
 }
 case 'finish':{if(p.matchStage||p.match!==a.match||!p.match||![-1,0,1].includes(a.winner))fail('此战已结算');p.match=null;const win=a.winner===1;p.coins+=win?30:10;p.trophies=Math.max(0,p.trophies+(win?24:a.winner===0?0:-8));if(win){p.wins++;p.chests++}return win?'战功 +24 · 铜钱 +30 · 战利箱 +1':'铜钱 +10'}
 case 'guildCreate':{const name=String(a.name||'').trim().slice(0,12);if(!name||p.guild||Object.values(db.guilds).some(g=>g.name===name))fail('请使用未占用的军团名并先退出当前军团');const id=token().slice(0,8);db.guilds[id]={id,name};p.guild=id;break}
 case 'guildJoin':if(p.guild||!Object.hasOwn(db.guilds,id))fail('无法加入军团');p.guild=id;break;
 case 'guildLeave':{const old=p.guild;p.guild=null;if(!Object.values(db.players).some(a=>a.guild===old))delete db.guilds[old];break}
 case 'friend':{const other=Object.values(db.players).find(a=>a.id===id);if(!other||other===p||p.friends.includes(id))fail('请填写其他守将的有效编号');p.friends.push(id);break}
 default:fail('未知操作')
 }
}
export function transact(db,key,a,token){
 let p=db.players[key],secret;
 if(!p||!Object.hasOwn(db.players,key)){if(key||a.action!=='state')fail('身份无效');secret=token();const id=token().slice(0,8);
 p=db.players[secret]={id,name:'守将'+id.slice(-4),coins:90,jade:15,trophies:0,wins:0,chests:1,deck:[...starterDeck],levels:Array.from({length:cards.length},(_,i)=>startsUnlocked(i)?1:0),copies:Array.from({length:cards.length},(_,i)=>i===0?2:0),bought:[],friends:[],guild:null}}
 if(p.storageVersion!=='zsd_dev_v25'){
  p.storageVersion='zsd_dev_v25';p.levels=cards.map(()=>1);p.copies=cards.map(()=>0);
  p.deck=starterDeck.slice();p.decks=[];p.activePreset=0;p.factions=[];p.market=null;
 }
 p.factions??=Array(5).fill('');p.copies??=[];
 for(const {id} of activeCards){if(![1,5,10].includes(p.levels[id]))p.levels[id]=1;p.copies[id]??=0}
 p.deck=repairDeck(p.deck,p.levels);
 if(!validPreset(p.activePreset))p.activePreset=0;
 p.decks=Array.from({length:5},(_,i)=>i===p.activePreset?p.deck:repairDeck(p.decks?.[i]??p.deck,p.levels));
 p.starterDeckRevision=1;
 const day=today();if(p.market?.day!==day)restock(p,day);
 else{
  // Swap only retired goods, preserving daily refresh count, price, purchased slots and jade gifts.
  const offered=new Set(p.market.offers.filter(o=>isActiveCard(o.id)).map(o=>o.id));
  p.market.offers=p.market.offers.map(o=>{
   if(o.kind==='jade'||isActiveCard(o.id))return o;
   const pool=activeCards.filter(c=>!offered.has(c.id));
   const replacement=pool[Math.floor(Math.random()*pool.length)].id;offered.add(replacement);
   return {...o,id:replacement};
  });
 }
 p.seen=Date.now();const message=act(db,p,a,token);
 return {profile:view(db,p),secret,message,match:a.action==='begin'?p.match:undefined};
}
