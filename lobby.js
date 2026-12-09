import {arenas,cards,marks} from './battle.js?v=02d3170b5b20';
const $=s=>document.querySelector(s);
let profile,page='对战',focus=0,editing=false,tab='出战',busy=false,launch,match,search='',socialTab='军团';
let secret=localStorage.getItem('zhushendu.identity');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function remoteRequest(action,data){
 const res=await fetch('/campaign',{method:'POST',headers:{'Content-Type':'application/json',...(secret?{Authorization:'Bearer '+secret}:{})},body:JSON.stringify({action,...data})});
 const reply=await res.json();if(!res.ok)throw Error(reply.error||'连接失败');
 return reply;
}
import {localRequest as sendRequest} from './local-campaign.js?v=02d3170b5b20';
async function request(action,data={}){
 const reply=await sendRequest(action,data,secret);
 if(reply.secret){secret=reply.secret;localStorage.setItem('zhushendu.identity',secret)}
 profile=reply.profile;return reply;
}
export function roster(){return profile}
export async function reward(winner){return (await request('finish',{winner,match})).message}
const button=(text,action,disabled=false)=>'<button data-act="'+action+'" '+(disabled?'disabled':'')+'>'+text+'</button>';
function msg(s){$('#notice').textContent=s}
function title(s){return '<h2>'+s+'</h2>'}
function tiles(ids){return '<div class="tile-grid">'+ids.map((id,i)=>'<button class="tile '+(focus===id?'chosen ':'')+(profile.levels[id]?'':'locked')+'" data-act="tile-'+id+'"><small>'+cards[id].cost+' 星能</small><i>'+marks[id]+'</i><b>'+cards[id].name+'</b><small>'+(profile.levels[id]?'Lv.'+profile.levels[id]:'待招募')+'</small></button>').join('')+'</div>'}
let catalogOpen=true,catalogOffset=0;
function catalog(){
 const rows=cards.map(c=>{
  const level=profile.levels[c.id];
  return '<button class="catalog-card" data-act="tile-'+c.id+'" aria-pressed="'+(focus===c.id)+'"><i>'+marks[c.id]+'</i><b>'+c.name+'</b><small>'+c.cost+' 星能</small><small>'+(level?'Lv.'+level:'待招募')+'</small></button>';
 }).join('');
 return '<details id="catalog" '+(catalogOpen?'open':'')+'><summary>'+cards[focus].name+'<small>共 '+cards.length+' 张</small></summary><div class="catalog-list" aria-label="全部兵符">'+rows+'</div></details>';
}
function collection(){
 const p=profile,c=cards[focus],lv=p.levels[focus];
 return title('兵符册')+'<div class="row">'+button('出战卡组','decktab',tab==='出战')+button('全部收藏','alltab',tab==='收藏')+'<small>均费 '+(p.deck.reduce((a,id)=>a+cards[id].cost,0)/8).toFixed(1)+'</small></div>'+(tab==='出战'?tiles(p.deck):catalog())+
 '<article><b>'+c.name+' · '+c.title+'</b><p>'+c.desc+'</p><small>'+(lv?'碎片 '+p.copies[focus]+' / '+(2*lv)+'　升级提升属性 8%':'花费 10 玉璧招募')+'</small><div class="row">'+
 (lv?button('升级 · '+(lv*20)+' 钱','upgrade',lv>=10||p.copies[focus]<lv*2||p.coins<lv*20):button('招募','recruit',p.jade<10))+
 (lv?button(p.deck.includes(focus)?'调整顺序':'换入卡组','edit'): '')+'</div></article>'+
 (editing?'<div class="pick"><b>选择要交换的出战位</b><div>'+p.deck.map((id,i)=>button((i+1)+' '+cards[id].name,'swap-'+i)).join('')+'</div>'+button('取消','cancel')+'</div>':'');
}
let mapIndex=Math.max(0,arenas.findIndex(a=>a.name===localStorage.getItem('crossing.arena')));
function mapArrow(step,label){
 const index=(mapIndex+step+arenas.length)%arenas.length;
 return '<button class="map-arrow '+(step<0?'prev':'next')+'" data-act="map-'+index+'" aria-label="'+label+'"></button>';
}
function home(){
 const p=profile,tier=Math.floor(p.trophies/100);
 return '<div class="arena-art">'+mapArrow(-1,'上一张地图')+mapArrow(1,'下一张地图')+'<div><small>战区 · 第 '+(tier+1)+' 阶</small><h2>'+arenas[mapIndex].name+'</h2></div></div><article><div class="row"><b>'+esc(p.name)+'</b><span>战功 '+p.trophies+'</span></div><progress max="100" value="'+(p.trophies%100)+'"></progress><small>距下一阶 '+(100-p.trophies%100)+' 战功　·　胜场 '+p.wins+'</small></article><div class="row actions">'+button('开启战利箱 ×'+p.chests,'chest',!p.chests)+button('出征 · 对战 AI','begin')+'</div>';
}
function shop(){
 const p=profile;
 return title('渡口集市')+'<p>每日零点换货 · 北京时间 <span id="refresh-clock"></span></p><div class="wares">'+p.offers.map((o,i)=>'<article><i>'+(i?marks[o.id]:'璧')+'</i><b>'+(i?cards[o.id].name+'碎片':'军需玉璧')+' ×'+o.count+'</b><small>'+(i&&!p.levels[o.id]?'首次获取可解锁此牌':'每日限领一份')+'</small>'+button(p.bought.includes(i)?'已领取':o.price?o.price+' 铜钱':'免费领取','buy-'+i,p.bought.includes(i)||p.coins<o.price)+'</article>').join('')+'</div>';
}
function social(){
 const p=profile,g=p.guilds.find(g=>g.id===p.guild);
 const players=list=>list.map(v=>'<div class="entry"><b>'+esc(v.name)+'</b><small>'+v.id+' · '+(v.online?'在线':'离线')+'</small><strong>'+v.trophies+' 功</strong></div>').join('');
 let content='';
 if(socialTab==='军团'){
 if(g)content='<article><b>'+esc(g.name)+'　'+g.members.length+' 人</b>'+players(g.members)+button('退出军团','leave')+'</article>';
 else content='<label>军团名称<input id="guild-name" maxlength="12" value="'+esc(search)+'" placeholder="输入名称搜索或创建"></label><div class="row">'+button('搜索','search')+button('创建军团','create')+'</div>'+p.guilds.filter(g=>g.name.includes(search)).map(g=>'<div class="entry"><b>'+esc(g.name)+'</b><small>'+g.members.length+' 人</small>'+button('加入','join-'+g.id)+'</div>').join('')+(p.guilds.some(g=>g.name.includes(search))?'':'<p>暂无符合条件的军团。</p>');
 }else if(socialTab==='好友')content='<label>守将编号<input id="friend-id" maxlength="8" placeholder="输入好友的八位编号"></label>'+button('添加好友','friend')+players(p.friends);
 else content=players(p.ranking);
 return title('军团会馆')+'<p>本机存档 · 跨设备社交请使用服务端版。</p>'+'<div class="entry"><b>'+esc(p.name)+'</b><small>编号 '+p.id+'</small>'+button('改名','rename')+'</div>'+button('快速出征 · AI','begin')+'<div class="row">'+['军团','好友','排行'].map(v=>button(v,'social-'+v,v===socialTab)).join('')+'</div>'+content;
}
function draw(){
 if(!profile)return;
 $('#wallet').textContent='铜钱 '+profile.coins+'　玉璧 '+profile.jade;
 $('#panel').innerHTML=page==='对战'?home():page==='兵符'?collection():page==='集市'?shop():social();
 const menu=$('#catalog');
 if(menu){
  const list=menu.querySelector('.catalog-list');
  if(menu.open)list.scrollTop=catalogOffset;
  menu.ontoggle=()=>{
   if(!menu.isConnected)return;
   catalogOpen=menu.open;
   if(menu.open)list.scrollTop=catalogOffset;
  };
  list.onscroll=()=>{if(menu.open)catalogOffset=list.scrollTop};
 }
 for(const b of $('#tabs').children)b.setAttribute('aria-current',String(b.textContent===page));
}
export function openLobby(){page='对战';$('#lobby').hidden=false;draw()}
export function initLobby(start,art){
 launch=start;
 function previewMap(){const image=art(arenas[mapIndex]);$('#lobby').style.setProperty('--arena','url('+image+')')}
 previewMap();
 $('#tabs').innerHTML=['集市','兵符','对战','军团'].map(s=>button(s,'page-'+s)).join('');
 $('#lobby').onclick=async e=>{
 const action=e.target.closest('button')?.dataset.act;if(!action||busy)return;
 busy=true;msg('');
 try{
 const [type,arg]=action.split('-'),n=Number(arg);
 if(type==='page'){page=arg;editing=false;await request('state')}
 else if(type==='retry')await request('state');
 else if(type==='map'){mapIndex=n;localStorage.setItem('crossing.arena',arenas[n].name);previewMap()}
 else if(type==='begin'){const r=await request('begin');match=r.match;$('#lobby').hidden=true;launch();return}
 else if(type==='tile'){focus=n;editing=false;if(tab==='收藏'){catalogOffset=$('.catalog-list').scrollTop;catalogOpen=false}}
 else if(type==='decktab'||type==='alltab'){tab=type==='decktab'?'出战':'收藏';editing=false;focus=profile.deck[0];catalogOpen=true;catalogOffset=0}
 else if(type==='edit'||type==='cancel')editing=type==='edit';
 else if(type==='swap'){const order=[...profile.deck],old=order.indexOf(focus);if(old>=0)order[old]=order[n];order[n]=focus;await request('deck',{deck:order});editing=false;tab='出战'}
 else if(type==='upgrade'||type==='recruit'){await request(type,{id:focus});msg(type==='upgrade'?'升级成功':'新兵符已入册')}
 else if(type==='chest')msg((await request('chest')).message);
 else if(type==='buy'){await request('buy',{id:n,day:profile.day});msg('物资已收入行囊')}
 else if(type==='social'){socialTab=arg;await request('state')}
 else if(type==='search'){search=$('#guild-name').value.trim();await request('state')}
 else if(type==='create')await request('guildCreate',{name:$('#guild-name').value});
 else if(type==='join')await request('guildJoin',{id:arg});
 else if(type==='leave')await request('guildLeave');
 else if(type==='friend')await request('friend',{id:$('#friend-id').value.trim()});
 else if(type==='rename'){$('#panel').innerHTML=title('更改将名')+'<input id="newname" maxlength="12" value="'+esc(profile.name)+'">'+button('保存','save')+button('返回','cancel');return}
 else if(type==='save')await request('name',{name:$('#newname').value});
 draw();
 }catch(err){msg(err.message)}finally{busy=false}
 };
 request('state').then(draw).catch(()=>{$('#panel').innerHTML=title('连接军营')+button('重试连接','retry')});
 setInterval(async()=>{if($('#lobby').hidden||busy||!profile)return;
 const now=new Date(),date=now.toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'}),clock=$('#refresh-clock');
 if(clock){const minutes=1439-((now.getUTCHours()+8)%24)*60-now.getUTCMinutes();clock.textContent= Math.floor(minutes/60)+'时'+minutes%60+'分后刷新'}
 if(date!==profile.day||(page==='军团'&&Date.now()-lastRefresh>30000&&!$('#panel input:focus'))){lastRefresh=Date.now();busy=true;try{await request('state');draw()}catch{msg('军营连接中断')}finally{busy=false}}
 },1000);
}
let lastRefresh=Date.now();
