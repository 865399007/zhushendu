import {nations,bonds} from './synergy.js';
import {chapters,canEnterStage,stageById} from './campaign-stages.js';
import {arenas,cards,activeCards,isActiveCard,cardCivilizationName,cardType,cardTypeName,cardArtStyle,rarityName,civilizations} from './battle.js';
const $=s=>document.querySelector(s);
let profile,page='对战',focus=0,busy=false,launch,match,search='',socialTab='军团';
let secret=localStorage.getItem('crossing.identity');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function remoteRequest(action,data){
 const res=await fetch('/campaign',{method:'POST',headers:{'Content-Type':'application/json',...(secret?{Authorization:'Bearer '+secret}:{})},body:JSON.stringify({action,...data})});
 const reply=await res.json();if(!res.ok)throw Error(reply.error||'连接失败');
 return reply;
}
const sendRequest=remoteRequest;
async function request(action,data={}){
 const reply=await sendRequest(action,data);
 if(reply.secret){secret=reply.secret;localStorage.setItem('crossing.identity',secret)}
 profile=reply.profile;return reply;
}
export function roster(){return profile}
export async function reward(winner,stage){return (await request(stage?'finishStage':'finish',{winner,match})).message}
const button=(text,action,disabled=false)=>'<button data-act="'+action+'" '+(disabled?'disabled':'')+'>'+text+'</button>';
function msg(s){$('#notice').textContent=s}
function title(s){return '<h2>'+s+'</h2>'}
let rarityFilter='',detailOpen=false,civilizationFilter='全部阵营';
function cardFace(id,action='tile-'+id,equipped=false,showShards=true){
 const c=cards[id],level=profile.levels[id];
 const position=cardArtStyle(id);
 return '<button class="portrait-card'+(level?'':' unowned')+(equipped?' equipped':'')+'" data-rarity="'+c.rarity+'" data-act="'+action+'">'+
  '<span class="card-paint" style="'+position+'"></span>'+
  '<span class="card-cost" aria-label="'+c.cost+' 星能">'+c.cost+'</span>'+
  (equipped?'<span class="deployed-mark">已上阵</span>':'')+
  '<span class="card-caption"><b>'+c.name+'</b><small>'+cardCivilizationName(c)+' · '+(level?'等级 '+level:'待招募')+'</small></span>'+
  (showShards?'<span class="shard-count">'+rarityName[c.rarity]+' · '+(c.duty||cardTypeName(c))+'</span>':'')+'</button>';

}
let opening=null,libraryY=0,picked=null;
function prepareOpening(){
 opening=profile.deck.slice();libraryY=0;picked=null;
}
function bondPanel(deck){
 const choice=profile.selectedFaction;
 const countries=Object.entries(nations).map(([country,desc])=>{
  const heroes=deck.map(i=>cards[i]).filter(c=>c.hero&&c.civilization===country);
  return '<li>'+button(country+(choice===country?' · 已选':''),'nation-'+country,choice===country)+' '+heroes.length+'/3 '+(choice===country&&heroes.length>=3?'已激活':'未激活')+'<p>'+desc+'<br>'+heroes.map(c=>c.name).join('、')+'</p></li>';
 }).join('');
 const pairs=bonds.map(([,name,ids,n,desc])=>'<li><b>'+name+'</b> '+ids.filter(i=>deck.includes(i)).length+'/'+n+'<p>'+ids.map(i=>cards[i].name).join('、')+'<br>'+desc+'</p></li>').join('');
 return '<section id="bond-panel" popover role="dialog" aria-labelledby="bond-title"><header><h2 id="bond-title">主阵营</h2>'+button('无主阵营','nation-',!choice)+'<button popovertarget="bond-panel" popovertargetaction="hide">关闭</button></header><ul>'+countries+'</ul><h3>战场羁绊 · 同时在场 · 每组冷却12秒</h3><ul>'+pairs+'</ul></section>';
}
function collection(){
 if(!opening)prepareOpening();
 const shown=activeCards.filter(c=>(!rarityFilter||rarityFilter===c.rarity)&&(civilizationFilter==='全部阵营'||cardCivilizationName(c)===civilizationFilter));
 const filled=opening.filter(id=>id!==null);
 const average=filled.length?(filled.reduce((sum,id)=>sum+cards[id].cost,0)/filled.length).toFixed(1):'—';
 const slots=opening.map((id,i)=>{
  if(id===null)return '<div class="opening-slot" data-slot="'+i+'">'+button('＋','fill-'+i)+'</div>';
  return '<div class="opening-slot" data-slot="'+i+'">'+cardFace(id,'slot-'+i,false,false)+'</div>';
 }).join('');
 const changed=opening.some((id,i)=>id!==profile.deck[i]);
 const counts=['hero','troop','building','consumable'].map((type,i)=>['武将','兵种','建筑','法术'][i]+' <b>'+filled.filter(id=>cardType(cards[id])===type).length+'</b>').join('　');
 return '<section class="deck-editor formation-book"><div class="formation-stage"><header class="formation-heading"><button class="bond-trigger" type="button" popovertarget="bond-panel" aria-label="查看当前卡组增益和羁绊"><span aria-hidden="true"></span></button><h2>上阵卡组</h2><nav class="book-tabs" aria-label="选择上阵卡组">'+profile.decks.map((_,i)=>button(String(i+1),'preset-'+i,i===profile.activePreset)).join('')+'</nav></header>'+bondPanel(filled)+
 '<div class="opening-slots">'+slots+'</div></div>'+
 '<div class="formation-command"><span>'+counts+'</span></div>'+
 '<div class="formation-metric">'+(editingStage?button('返回关卡','backstage',changed):'')+'平均星能 <b>'+average+'</b></div>'+
 '<div class="library-banner catalog-heading"><h2>卡牌图鉴</h2><select aria-label="品质" id="quality">'+['',...Object.keys(rarityName)].map(k=>'<option value="'+k+'" '+(rarityFilter===k?'selected':'')+'>'+(rarityName[k]||'全部品质')+'</option>').join('')+'</select><button type="button" class="faction-trigger" popovertarget="faction-menu" aria-label="筛选阵营：'+civilizationFilter+'">'+civilizationFilter+'</button>'+
 '<div id="faction-menu" popover role="group" aria-label="筛选阵营">'+['全部阵营',...civilizations,'中立'].map(v=>'<button type="button" data-act="faction-'+v+'" aria-pressed="'+(v===civilizationFilter)+'">'+v+'</button>').join('')+'</div></div>'+
 '<div class="owned-rail" aria-label="卡牌图鉴">'+shown.map(c=>'<div class="reserve-card">'+cardFace(c.id,'owned-'+c.id,opening.includes(c.id))+'</div>').join('')+'</div></section>';
}
function flyCard(card,from,to,landing){
 if(!card||!from||!to)return;
 const copy=card.cloneNode(true);
 copy.removeAttribute('data-act');copy.setAttribute('aria-hidden','true');copy.disabled=true;
 copy.className='portrait-card exchange-card';
 Object.assign(copy.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px'});
 $('#panel').append(copy);
 if(landing)landing.style.visibility='hidden';
 const dx=from.left-to.left,dy=from.top-to.top;
 const animation=copy.animate([
  {transform:'translate('+dx+'px,'+dy+'px) scale('+from.width/to.width+','+from.height/to.height+')'},
  {transform:'translate('+dx*.52+'px,'+(dy*.52-12)+'px) rotate(3deg)',offset:.42},
  {transform:'none'}
 ],{duration:320,easing:'ease-out'});
 animation.finished.finally(()=>{copy.remove();if(landing)landing.style.visibility=''});
}
async function placeOpening(id,index,release){
 if(!Number.isInteger(index)||index<0||index>=opening.length||!isActiveCard(id)||!profile.levels[id]||opening.includes(id))return;
 const old=opening[index],slot='[data-slot="'+index+'"]';
 const outgoing=$(slot+' .portrait-card'),start=outgoing?.getBoundingClientRect();
 const next=opening.slice();next[index]=id;
 if(!next.includes(null))await request('deck',{preset:profile.activePreset,deck:next});
 opening=next;picked=null;draw();
 if(!release||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const arrival=$(slot+' .portrait-card');
 const reserve=$('[data-act="owned-'+old+'"]');
 if(reserve){
  const rail=$('.owned-rail'),r=reserve.getBoundingClientRect(),bounds=rail.getBoundingClientRect();
  if(r.top<bounds.top||r.bottom>bounds.bottom)rail.scrollTop+=r.top-bounds.top;
  flyCard(outgoing,start,reserve.getBoundingClientRect(),reserve);
 }
 flyCard(arrival,release,arrival.getBoundingClientRect(),arrival);
}
function bindDeckDrag(rail){
 rail.scrollTop=libraryY;rail.onscroll=()=>{if(rail.isConnected){libraryY=rail.scrollTop;rail.querySelector(".slot-actions")?.remove()}};
 let drag;
 function lift(){
  if(!drag||!rail.isConnected||!profile.levels[drag.id]||opening.includes(drag.id))return;
  $('.slot-actions')?.remove();
  const ghost=drag.card.cloneNode(true),r=drag.card.getBoundingClientRect();
  ghost.removeAttribute('data-act');ghost.classList.add('draft-ghost');ghost.setAttribute('aria-hidden','true');
  Object.assign(ghost.style,{width:r.width+'px',height:r.height+'px',left:drag.x+'px',top:drag.y+'px'});
  $('#panel').append(ghost);drag.ghost=ghost;
 }
 rail.onpointerdown=e=>{
  const card=e.target.closest('[data-act^="owned-"]');
  if(busy||!card||!e.isPrimary||e.button!==0)return;
  drag={id:Number(card.dataset.act.slice(6)),pointer:e.pointerId,x:e.clientX,y:e.clientY,card};
  if(e.pointerType==='touch')drag.timer=setTimeout(lift,280);
  card.setPointerCapture(e.pointerId);
 };
 // Swipes retain native scrolling and inertia; only an already lifted card owns the gesture.
 rail.addEventListener('touchmove',e=>{if(drag?.ghost&&e.cancelable)e.preventDefault()},{passive:false});
 function target(e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-slot]')}
 rail.onpointermove=e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6){
   clearTimeout(drag.timer);if(e.pointerType!=='touch')lift();
  }
  if(!drag.ghost)return;
  drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';
  const slot=target(e);for(const node of document.querySelectorAll('.opening-slot'))node.classList.toggle('drop-ready',node===slot);
 };
 async function finish(e,commit){
  if(!drag||drag.pointer!==e.pointerId)return;
  const {id,ghost,timer}=drag;clearTimeout(timer);drag=null;
  if(!ghost)return;
  const slot=target(e),release=ghost.getBoundingClientRect();ghost.remove();$('.drop-ready')?.classList.remove('drop-ready');
  function blockClick(ev){ev.stopPropagation();rail.removeEventListener('click',blockClick,true)}
  rail.addEventListener('click',blockClick,true);
  setTimeout(()=>rail.removeEventListener('click',blockClick,true),350);
  if(commit&&slot&&!busy){
   busy=true;
   try{await placeOpening(id,Number(slot.dataset.slot),release)}
   catch(err){msg(err.message)}finally{busy=false}
  }
 }
 rail.oncontextmenu=e=>e.preventDefault();
 rail.onpointerup=e=>finish(e,true);rail.onpointercancel=rail.onlostpointercapture=e=>finish(e,false);
}
function showCardDialog(){
 const c=cards[focus],lv=profile.levels[focus],box=$('#card-dialog');
 const fields=[c.cost+' 星能'];
 if(c.hp){
  fields.push('每个单位生命 '+c.hp,'伤害 '+c.dmg,'射程 '+c.range);
  if(c.count>1)fields.push('数量 '+c.count);
  if(c.interval)fields.push('间隔 '+c.interval+' 秒');
  if(c.speed)fields.push('移速 '+c.speed);
  if(c.lifetime)fields.push('寿命 '+c.lifetime+' 秒');
 }
 box.innerHTML='<header><b>'+c.name+' · '+c.title+'</b>'+button('关闭','closecard')+'</header><p class="card-civilization-detail"><b>所属阵营：</b>'+(c.civilization||'无（中立）')+'</p><p class="card-kind-detail"><span class="card-type '+cardType(c)+'">'+cardTypeName(c)+'</span> · '+rarityName[c.rarity]+' · '+(c.stationary?'部署固定建筑':c.hp?'召唤战场单位':'直接释放效果，不召唤单位')+'</p><p>一级 · '+fields.join('　')+'</p><p>'+c.desc+'</p><small>'+
 (c.duty||cardTypeName(c))+' · '+(c.canTargetAir||c.canHitAir?'可对空':c.stationary&&!c.dmg?'支援':'地面目标')+(c.hp&&!c.stationary?' · 建筑倍率 '+c.towerMultiplier:'')+'<br>'+c.advantage+'<br>反制 · '+c.counterReason+'<br>'+(c.counterCards||[]).map(i=>cards[i].name).join('、')+'</small>'+
 '<p>自由对战固定 1 级 · 战役测试 '+lv+' 级</p>'+['单卡','卡组'].map((label,i)=>'<div class="row">'+label+[1,5,10].map(v=>button(v+'级',(i?'decklevel':'level')+'-'+v)).join('')+'</div>').join('');
 if(!box.open)box.showModal();
}
let mapIndex=Math.max(0,arenas.findIndex(a=>a.name===localStorage.getItem('crossing.arena')));
function mapArrow(step,label){
 const index=(mapIndex+step+arenas.length)%arenas.length;
 return '<button class="map-arrow '+(step<0?'prev':'next')+'" data-act="map-'+index+'" aria-label="'+label+'"></button>';
}
const landmarks={
 han:'<path d="M8 31h48v5H8zM15 22h34v9H15zM9 22l23-12 23 12zM19 11l13-8 13 8z" fill="#89614a"/><path d="M13 21l19-9 19 9M24 28v-6m16 6v-6" fill="none" stroke="#e3c697" stroke-width="2"/>',
 greek:'<path d="M8 14l24-11 24 11zM8 30h48v5H8zM12 15h40v4H12z" fill="#e2d4b8"/><path d="M17 18v12m10-12v12m10-12v12m10-12v12" stroke="#fff0d4" stroke-width="5"/>',
 rome:'<path d="M7 10h50v25H7z" fill="#ae8d70"/><path d="M12 17v-2a6 6 0 0 1 12 0v9H12zM26 17v-2a6 6 0 0 1 12 0v9H26zM40 17v-2a6 6 0 0 1 12 0v9H40z" fill="#573e32"/><path d="M7 10h50M7 27h50M7 35h50" stroke="#e8c89a" stroke-width="3"/>',
 viking:'<path d="M11 20l21-16 21 16v15H11z" fill="#8d6949"/><path d="M4 20L32 2l28 18-6 2L32 8 10 22z" fill="#c6d6d3"/><path d="M27 21h10v14H27z" fill="#503d35"/>',
 egypt:'<path d="M3 34L22 7l19 27z" fill="#d5aa62"/><path d="M22 7l19 27H23z" fill="#a97a3d"/><path d="M26 34L46 13l17 21z" fill="#edc68b"/><path d="M46 13l17 21H47z" fill="#bb8b51"/>',
 mongol:'<path d="M8 22L20 12h24l12 10v12H8z" fill="#e6d5ac"/><path d="M8 22h48M20 12l12-5 12 5M8 28h48" stroke="#97734c" stroke-width="2"/><path d="M27 23h10v11H27z" fill="#88604a"/>',
 japan:'<path d="M15 25h34v10H15zM19 16h26v9H19zM25 8h14v8H25z" fill="#ead5ba"/><path d="M8 25l9-5h30l9 5zM13 16l8-5h22l8 5zM19 8L32 2 45 8z" fill="#513f46"/><path d="M28 27h8v8h-8z" fill="#7e5141"/>',
 europe:'<path d="M9 13h12v22H9zM43 13h12v22H43zM23 8h18v27H23z" fill="#a9afb5"/><path d="M7 8h16l-8-7zM41 8h16l-8-7zM21 7h22l-11-7z" fill="#7b4540"/><path d="M7 13h16M41 13h16M22 8h20" stroke="#d9c6a9" stroke-width="3"/><path d="M27 35V24a5 5 0 0 1 10 0v11" fill="#51454a"/>'
};
function chapterIcon(ch){return '<svg viewBox="0 0 64 38" aria-hidden="true" focusable="false">'+landmarks[ch.landmark]+'</svg>'}
let battleMode='modes',campaignView='select',chapterId=null,selectedStage=null;
function campaignWorld(){
 const current=chapters.find(ch=>ch.stages.some(s=>s.config&&!profile.campaignCleared.includes(s.id)));
 const routes=chapters.flatMap(ch=>ch.next.map(id=>{const dest=chapters.find(c=>c.id===id);return '<path d="M'+ch.x+' '+ch.y+' Q '+ch.x+' '+((ch.y+dest.y)/2)+' '+dest.x+' '+dest.y+'"/>'})).join('');
 const islands=chapters.map(ch=>'<ellipse cx="'+ch.x+'" cy="'+(ch.y+7)+'" rx="148" ry="55" fill="'+ch.color+'" opacity=".20"/><ellipse cx="'+ch.x+'" cy="'+(ch.y+7)+'" rx="128" ry="43" fill="#f6e6c6" opacity=".18"/>').join('');
 const map='<div class="campaign-world"><svg class="campaign-map-bg" viewBox="0 0 360 1160" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="world-waves" width="30" height="22" patternUnits="userSpaceOnUse"><path d="M2 12q6 -4 12 0t12 0" fill="none" stroke="#c6d7ce" stroke-width=".7" opacity=".4"/></pattern><linearGradient id="world-sea" x2="0" y2="1"><stop stop-color="#789fa5"/><stop offset=".5" stop-color="#8bb0b0"/><stop offset="1" stop-color="#789fa5"/></linearGradient></defs><rect width="360" height="1160" fill="url(#world-sea)"/><rect width="360" height="1160" fill="url(#world-waves)"/>'+islands+'<g stroke="#f8ebcc" stroke-width="4" stroke-dasharray="5 9" fill="none" stroke-linecap="round">'+routes+'</g></svg>'+
  chapters.map(ch=>'<button type="button" class="chapter-node'+(ch===current?' origin':'')+'" data-act="chapter-'+ch.id+'" style="--chapter-y:'+(ch.y/1160*100)+'%;--chapter-color:'+ch.color+'" aria-label="第'+ch.number+'章 '+ch.name+'"><span class="chapter-order">'+String(ch.number).padStart(2,'0')+'</span>'+chapterIcon(ch)+'<span class="chapter-copy"><b>'+ch.name+'</b><small>'+ch.title+'</small></span><span class="chapter-arrow">›</span></button>').join('')+'</div>';
 return '<section class="campaign-shell"><div class="campaign-heading">'+button('‹ 返回','campaignmodes')+'<strong>单人战役</strong></div>'+map+'</section>';
}
function campaignChapter(){
 const ch=chapters.find(c=>c.id===chapterId);
 if(!ch)return campaignWorld();
 const stage=ch.stages.find(s=>s.number===selectedStage);
 const cleared=profile.campaignCleared||[];
 const unlocked=s=>canEnterStage(s.config,cleared);
 const nodes=ch.stages.map(s=>{
  const status=cleared.includes(s.id)?'已通关':unlocked(s)?'可挑战':s.config?'未解锁':'待开放';
  return '<button class="stage-node'+(stage===s?' selected':'')+'" data-act="stage-'+s.number+'" aria-pressed="'+(stage===s)+'"><span class="stage-index">'+ch.number+'-'+s.number+'</span><b>'+(s.config?.name||'未开放')+'</b><small>'+status+'</small></button>';
 }).join('');
 let info='';
 if(stage){
  const c=stage.config;
  info=c?'<div class="stage-brief"><h3>'+c.name+'</h3><p>'+c.brief+'</p><p>敌军 · '+c.featured.map(id=>cards[id].name).join('、')+'</p><small>'+(cleared.includes(stage.id)?'首通奖励已领取':'首通奖励 · 铜钱 '+c.coins+(c.card!=null?'、'+cards[c.card].name+'碎片 ×'+c.copies:''))+'</small><div class="row">'+(c.loan?'':button('调整卡组','stageedit',!unlocked(stage)))+button(unlocked(stage)?(c.loan?'使用体验卡组出战':'出战'):'请先通关上一关','stageplay',!unlocked(stage))+'</div></div>':'<p>此关尚未开放</p>';
 }
 return '<section class="campaign-shell chapter-page" style="--chapter-color:'+ch.color+'"><div class="campaign-heading">'+button('‹ 返回','singlemap')+'<strong>第 '+ch.number+' 章</strong></div><div class="chapter-hero">'+chapterIcon(ch)+'<small>'+ch.name+'</small><h2>'+ch.title+'</h2></div><div class="stage-grid" aria-label="关卡列表">'+nodes+'</div>'+info+'</section>';
}
function campaignModes(){
 return '<section class="campaign-shell campaign-mode-select"><div class="campaign-heading">'+button('‹ 返回','modes')+'<strong>战役</strong></div>'+
  '<button class="campaign-choice single-choice" data-act="singlecampaign"><span class="choice-icon"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 52h48M13 49V28l19-12 19 12v21M23 49V34h18v15" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M32 5l5 10-5 8-5-8zM32 24v15" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="32" cy="43" r="3" fill="currentColor"/></svg></span><b>单人战役</b><span class="choice-arrow">›</span></button>'+
  '<button class="campaign-choice coop-choice" data-act="coopcampaign"><span class="choice-icon"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="17" r="8" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="43" cy="17" r="8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M7 51v-7q0-13 15-13t15 13v7M28 51v-7q0-13 15-13t14 13v7M19 42h26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></span><b>多人合作</b><small>敬请期待</small><span class="choice-arrow">›</span></button></section>';
}
function campaignCoop(){
 return '<section class="campaign-shell coop-placeholder"><div class="campaign-heading">'+button('‹ 返回','campaignmodes')+'<strong>多人合作</strong></div>'+
  '<div class="coop-emblem"><svg viewBox="0 0 120 90" aria-hidden="true"><path d="M14 77V42l21-16 21 16v35M64 77V42l21-16 21 16v35" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M8 77h104M43 58h34" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="43" cy="16" r="8" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="77" cy="16" r="8" fill="none" stroke="currentColor" stroke-width="4"/></svg></div><h2>敬请期待</h2></section>';
}
function home(){
 if(battleMode==='modes')return '<section class="battle-modes">'+title('选择模式')+
  '<button class="campaign-mode" data-act="campaign"><b>战役</b></button>'+
  '<button class="training-mode" data-act="training"><b>自由对战</b></button>'+
  '<button class="horde-mode" data-act="horde"><b>尸潮围城</b><small>双桥守城 · 击杀升级 · 击破最终攻城车</small></button><button class="training-mode" data-act="skilllab"><b>战斗测试场</b><small>技能演练 · 数值对测</small></button></section>';
 if(battleMode==='campaign')return campaignView==='select'?campaignModes():campaignView==='coop'?campaignCoop():chapterId?campaignChapter():campaignWorld();
 const p=profile,tier=Math.floor(p.trophies/100);
 return '<div class="campaign-heading">'+button('‹ 模式选择','modes')+'<strong>自由对战</strong></div><div class="arena-art">'+mapArrow(-1,'上一张地图')+mapArrow(1,'下一张地图')+'<div><small>战区 · 第 '+(tier+1)+' 阶</small><h2>'+arenas[mapIndex].name+'</h2></div></div><article><div class="row"><b>'+esc(p.name)+'</b><span>战功 '+p.trophies+'</span></div><progress max="100" value="'+(p.trophies%100)+'"></progress><small>距下一阶 '+(100-p.trophies%100)+' 战功　·　胜场 '+p.wins+'</small></article><div class="row actions">'+button('开启战利箱 ×'+p.chests,'chest',!p.chests)+button('出征 · 对战 AI','begin')+'</div>';
}
function rechargeSection(currency,amounts){
 const jade=currency==='玉璧';
 return '<section class="recharge"><h3>'+currency+'充值</h3><div class="recharge-packs">'+
  amounts.map(amount=>'<button disabled><i class="'+(jade?'jade-disc':'coin-disc')+'" aria-hidden="true"></i><b>'+amount.toLocaleString('zh-CN')+' '+currency+'</b><small>暂未开放</small></button>').join('')+'</div></section>';
}
function shop(){
 const p=profile,{single,ten,refresh}=p.prices;
 const remaining=p.refreshRemaining,limit=p.refreshLimit;
 const goods=p.offers.map((o,i)=>{
  const sold=p.bought.includes(i);
  if(o.kind==='jade')return '<article><div class="market-portrait market-jade" aria-hidden="true"><i></i></div><b>'+o.count+' 玉璧</b><small>每日赠礼</small>'+
   button(sold?'已领取':'免费领取','buy-'+i,sold)+'</article>';
  const position=cardArtStyle(o.id);
  return '<article><div class="market-portrait" data-rarity="'+cards[o.id].rarity+'"><span class="card-paint" style="'+position+'"></span></div><b>'+cards[o.id].name+'</b><small>'+cardCivilizationName(cards[o.id])+' · 碎片 ×'+o.count+'</small>'+
   button(sold?'已购买':o.price+' 铜钱','buy-'+i,sold||p.coins<o.price)+'</article>';
 }).join('');
 return '<section class="market"><div class="chest-stall">'+title('军需宝箱')+
  '<div class="market-chest" aria-hidden="true"><i></i></div><small>随机卡牌碎片 · 首次获得即解锁</small><div class="draw-buttons">'+
  button('单抽<small>'+single+' 玉璧</small>','draw-1',p.jade<single)+button('十连抽<small>'+ten+' 玉璧</small>','draw-10',p.jade<ten)+'</div></div>'+
  '<section class="recharge daily-stall"><h3>每日卡牌</h3><small id="refresh-clock">北京时间零点刷新</small><div class="market-goods">'+goods+'</div>'+
  button(remaining>0?'刷新 · '+refresh+' 玉璧（剩余 '+remaining+'/'+limit+' 次）':'今日刷新次数已用完（0/'+limit+'）','refresh',remaining<=0||p.jade<refresh)+'</section>'+
  rechargeSection('玉璧',[80,500,1200,2500,6500,14000])+rechargeSection('铜钱',[500,2500,10000])+'</section>';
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
 return title('军团会馆')+'<div class="entry"><b>'+esc(p.name)+'</b><small>编号 '+p.id+'</small>'+button('改名','rename')+'</div>'+button('自由对战 · 战功晋升','begin')+'<div class="row">'+['军团','好友','排行'].map(v=>button(v,'social-'+v,v===socialTab)).join('')+'</div>'+content;
}
function draw(){
 if(!profile)return;
 $('#wallet').textContent='铜钱 '+profile.coins+'　玉璧 '+profile.jade;
 $('#panel').innerHTML=page==='对战'?home():page==='兵符'?collection():page==='集市'?shop():social();
 const menu=$('#faction-menu');
 if(menu)menu.addEventListener('beforetoggle',e=>{
  if(e.newState!=='open')return;
  const anchor=$('.faction-trigger').getBoundingClientRect();
  const below=innerHeight-anchor.bottom-8,above=anchor.top-8;
  const upwards=below<210&&above>below;
  menu.style.right=(innerWidth-anchor.right)+'px';
  menu.style.top=upwards?'auto':(anchor.bottom+3)+'px';
  menu.style.bottom=upwards?(innerHeight-anchor.top+3)+'px':'auto';
  menu.style.maxHeight=Math.max(40,(upwards?above:below)-3)+'px';
 });
 const rail=$('.owned-rail');if(rail){bindDeckDrag(rail);rail.querySelector('[data-act="owned-'+picked+'"]')?.classList.add('draft-picked')}
 if(detailOpen)showCardDialog();
 for(const b of $('#tabs').children)b.setAttribute('aria-current',String(b.textContent===page));
}
let editingStage=null;
export async function startStage(stage){
 const reply=await request('begin',{stage:stage.id});
 match=reply.match;battleMode='campaign';campaignView='single';const [chapter,number]=stage.id.split('-');chapterId=chapter;
 selectedStage=Number(number);page='对战';editingStage=null;
 $('#lobby').hidden=true;launch(stage);
}
export function editStageDeck(stage){
 editingStage=stage;page='兵符';opening=null;detailOpen=false;
 $('#lobby').hidden=false;draw();
}
export function openLobby(){page='对战';$('#lobby').hidden=false;draw()}
export function initLobby(start,art){
 launch=start;
 $('#lobby').addEventListener('change',e=>{if(e.target.id==='quality'){rarityFilter=e.target.value;libraryY=0;draw()}});
 const dialog=document.createElement('dialog');dialog.id='card-dialog';dialog.setAttribute('aria-label','兵符详情');$('#lobby').append(dialog);
 dialog.onclose=()=>{detailOpen=false;$('.owned-rail [data-act="owned-'+focus+'"]')?.focus({preventScroll:true})};
 dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};

 function previewMap(){const image=art(arenas[mapIndex]);$('#lobby').style.setProperty('--arena','url('+image+')')}
 previewMap();
 $('#tabs').innerHTML=['集市','兵符','对战','军团'].map((s,i)=>'<button type="button" class="nav-art" style="--nav-x:'+i*100/3+'%" data-act="page-'+s+'" aria-label="'+s+'"><span class="nav-icon" aria-hidden="true"></span><span class="nav-label">'+s+'</span></button>').join('');
 $('#lobby').onclick=async e=>{
 const active=$('.slot-actions');
 if(active&&!active.parentElement.contains(e.target)&&!dialog.contains(e.target))active.remove();
 const action=e.target.closest('button')?.dataset.act;if(!action||busy)return;
 busy=true;msg('');
 try{
 const [type,arg]=action.split('-'),n=Number(arg);
 if(type==='page'){editingStage=null;page=arg;battleMode='modes';campaignView='select';chapterId=null;selectedStage=null;opening=null;detailOpen=false;await request('state')}
 else if(type==='retry')await request('state');
 else if(type==='campaign'){battleMode='campaign';campaignView='select';chapterId=null;selectedStage=null}
 else if(type==='campaignmodes'){battleMode='campaign';campaignView='select';chapterId=null;selectedStage=null}
 else if(type==='singlecampaign'||type==='singlemap'){battleMode='campaign';campaignView='single';chapterId=null;selectedStage=null}
 else if(type==='coopcampaign'){battleMode='campaign';campaignView='coop';chapterId=null;selectedStage=null}
 else if(type==='modes'||type==='training'){battleMode=type;campaignView='select';chapterId=null;selectedStage=null}
 else if(type==='chapter'){const chapter=chapters.find(ch=>ch.id===arg);if(!chapter)return;
  battleMode='campaign';campaignView='single';chapterId=arg;
  const playable=chapter.stages.filter(s=>s.config);
  selectedStage=(playable.find(s=>!profile.campaignCleared.includes(s.id))??playable.at(-1))?.number??null}
 else if(type==='stage'){const ch=chapters.find(ch=>ch.id===chapterId);if(!ch?.stages.some(s=>s.number===n))return;selectedStage=n}
 else if(type==='stageplay'){await startStage(stageById(chapterId+'-'+selectedStage));return}
 else if(type==='stageedit'){editStageDeck(stageById(chapterId+'-'+selectedStage));return}
 else if(type==='backstage'){editingStage=null;openLobby();return}
 else if(type==='map'){mapIndex=n;localStorage.setItem('crossing.arena',arenas[n].name);previewMap()}
 else if(type==='skilllab'){location.assign('?test-lab');return}
 else if(type==='horde'){editingStage=null;$('#lobby').hidden=true;launch(null,'horde');return}
 else if(type==='begin'){const r=await request('begin');match=r.match;battleMode='training';campaignView='select';chapterId=null;selectedStage=null;$('#lobby').hidden=true;launch();return}
 else if(type==='closecard'){$('#card-dialog').close();return}
 else if(type==='nation'){await request('nation',{choice:arg});draw();$('#bond-panel').showPopover();return}
 else if(type==='faction'){
  civilizationFilter=arg;libraryY=0;picked=null;draw();
  $('.faction-trigger').focus({preventScroll:true});return;
 }
 else if(type==='preset'){
  if(opening.includes(null)){msg('请先补齐 8 张牌再切换卡组');return}
  const changed=opening.some((id,i)=>id!==profile.deck[i]);
  await request('selectPreset',{preset:profile.activePreset,next:n,...(changed?{deck:opening.slice()}:{})});
  prepareOpening();
 }
 else if(type==='slot'||type==='owned'){
  const reserve=type==='owned';
  if(!reserve&&picked!==null){await placeOpening(picked,n);return}
  picked=null;$('.draft-picked')?.classList.remove('draft-picked');
  const card=e.target.closest('button'),holder=card.parentElement;
  if(holder.querySelector('.slot-actions')){active.remove();return}
  const id=reserve?n:opening[n];
  holder.insertAdjacentHTML('beforeend','<div class="slot-actions">'+button('信息','inspect-'+id)+
   (reserve?(profile.levels[id]&&!opening.includes(id)?button('上阵','equip-'+id):''):button('下阵','remove-'+n))+'</div>');
  const menu=holder.lastElementChild;
  if(reserve){
   menu.dataset.scrollTop=$('.owned-rail').scrollTop;
   const r=card.getBoundingClientRect(),panel=$('#panel').getBoundingClientRect();
   menu.style.width=r.width+'px';menu.style.left=r.left+'px';
   menu.style.top=(r.bottom+menu.offsetHeight<=panel.bottom?r.bottom:Math.max(panel.top,r.top-menu.offsetHeight))+'px';
  }else if(menu.getBoundingClientRect().bottom>$('#panel').getBoundingClientRect().bottom)menu.classList.add('above');
  return;
 }
 else if(type==='inspect'){focus=n;detailOpen=true;showCardDialog();return}
 else if(type==='remove'){opening[n]=null;picked=null}
 else if(type==='equip'){picked=n;msg('请选择上方卡槽，让'+cards[n].name+'上阵')}
 else if(type==='fill'){if(picked!==null)await placeOpening(picked,n);else msg('从下方牌库选择或拖入一张牌');return}
 else if(type==='level'||type==='decklevel'){await request('devLevel',{id:type==='level'?focus:'deck',level:n});msg('战役测试等级已更新')}
 else if(type==='upgrade'||type==='recruit'){await request(type,{id:focus});msg(type==='upgrade'?'升级成功':'新兵符已入册')}
 else if(type==='chest')msg((await request('chest')).message);
 else if(type==='buy'||type==='refresh'){
  try{const reply=await request(type,{id:n,day:profile.day,round:profile.round});msg(reply.message||'货架已刷新')}
  catch(err){await request('state');draw();throw err}
 }
 else if(type==='draw'){msg('抽取获得：'+(await request('draw',{count:n})).message)}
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
