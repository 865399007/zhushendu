import {cards,startsUnlocked} from './battle.js?v=02d3170b5b20';
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'});

const fail=m=>{throw Error(m)};
function publicPlayer(p){return {id:p.id,name:p.name,trophies:p.trophies,online:Date.now()-p.seen<90000}}
function view(db,p){
 const day=today(),seed=Number(day.replaceAll('-','')),offers=[{id:-1,count:5,price:0},{id:seed%8,count:3,price:20},{id:8+(Math.floor(Date.parse(day)/86400000)%(cards.length-8)),count:2,price:30}];
 return {...publicPlayer(p),coins:p.coins,jade:p.jade,deck:p.deck,levels:p.levels,copies:p.copies,wins:p.wins,chests:p.chests,offers,bought:p.day===day?p.bought:[],day,guild:p.guild,
 guilds:Object.values(db.guilds).map(g=>({...g,members:Object.values(db.players).filter(a=>a.guild===g.id).map(publicPlayer)})),
 friends:p.friends.map(id=>Object.values(db.players).find(a=>a.id===id)).filter(Boolean).map(publicPlayer),
 ranking:Object.values(db.players).sort((a,b)=>b.trophies-a.trophies).slice(0,30).map(publicPlayer)};
}
function act(db,p,a,token){
 const id=a.id;
 switch(a.action){
 case 'state':break;
 case 'name':{const name=String(a.name||'').trim().slice(0,12);if(!name)fail('请输入名字');p.name=name;break}
 case 'deck':if(!Array.isArray(a.deck)||a.deck.length!==8||new Set(a.deck).size!==8||!a.deck.every(i=>Number.isInteger(i)&&p.levels[i]>0))fail('请选择八张已获得的牌');p.deck=a.deck;break;
 case 'buy':{const offer=view(db,p).offers[id];if(!Number.isInteger(id)||!offer||a.day!==today())fail('集市已刷新');if(p.day!==today()){p.day=today();p.bought=[]}
 if(p.bought.includes(id)||p.coins<offer.price)fail('已领取或铜钱不足');p.coins-=offer.price;p.bought.push(id);if(offer.id<0)p.jade+=offer.count;else{p.levels[offer.id]||=1;p.copies[offer.id]+=offer.count}break}
 case 'upgrade':{const lv=p.levels[id];if(!Number.isInteger(id)||!lv||lv>=10||p.coins<20*lv||p.copies[id]<lv*2)fail('升级材料不足或已满级');p.coins-=20*lv;p.copies[id]-=lv*2;p.levels[id]++;break}
 case 'chest':{if(p.chests<1)fail('暂无战利箱');p.chests--;p.coins+=25;const card=p.deck[p.wins%8];p.copies[card]+=2;return '铜钱 +25，'+cards[card].name+' 碎片 +2'}
 case 'recruit':{if(!Number.isInteger(id)||id<8||id>=cards.length||p.levels[id]||p.jade<10)fail('无法招募');p.jade-=10;p.levels[id]=1;break}
 case 'begin':p.match=token();break;
 case 'finish':{if(p.match!==a.match||!p.match||![-1,0,1].includes(a.winner))fail('此战已结算');p.match=null;const win=a.winner===1;p.coins+=win?30:10;p.trophies=Math.max(0,p.trophies+(win?24:a.winner===0?0:-8));if(win){p.wins++;p.chests++}return win?'战功 +24 · 铜钱 +30 · 战利箱 +1':'铜钱 +10'}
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
 p=db.players[secret]={id,name:'守将'+id.slice(-4),coins:90,jade:15,trophies:0,wins:0,chests:1,deck:[0,1,2,3,4,5,6,7],levels:cards.map((_,i)=>startsUnlocked(i)?1:0),copies:cards.map((_,i)=>i===0?2:0),bought:[],friends:[],guild:null}}
 for(let id=p.levels.length;id<cards.length;id++){p.levels[id]=startsUnlocked(id)?1:0;p.copies[id]=0}
 p.seen=Date.now();const message=act(db,p,a,token);
 return {profile:view(db,p),secret,message,match:a.action==='begin'?p.match:undefined};
}
