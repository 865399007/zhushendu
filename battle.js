export const cards=[
 ['张飞','丈八蛇矛','怒吼击退前方敌兵，首次接敌触发。',4,300,32,1,1.4],
 ['白毦兵','白羽双卫','双人近战，可拦截敌军或支援另一座桥。',2,75,14,1,1.6,2],
 ['连弩营','双人连弩','双人远射。与前排同行，在东风中向敌岸射击可增加射程。',3,65,15,3.2,1.35,2],
 ['赫尔墨斯','飞翼疾行','首次过桥时，周围友军移动加快 35%，持续 3 秒。',3,125,20,1,2.2],
 ['宙斯','连锁雷霆','选择敌兵，依次造成 95、65、45 伤害，跳跃距离 2.2 格。',4],
 ['诸葛亮','借东风','选一座桥。6 秒内桥心 3 格内友方远程兵向敌岸射击时射程 +1。',3],
 ['阿特拉斯','负岳前行','高生命重装，受到的击退距离减半。',5,480,44,1.2,.9],
 ['投矛卫','雅典娜之盾','持盾远射。盾牌挡下首次来自敌兵的远程普攻。',3,155,25,3.4,1.3],
 ['虎豹骑','疾驰突袭','快速近卫，适合从空桥切入。',4,215,34,1,2.1],
 ['青铜卫','重盾长枪','重装步兵，擅长在桥头承伤。',4,360,29,1.35,1.05],
 ['关羽','青龙横扫','挥刀时对目标周围 1.3 格内其他敌兵造成半额伤害。',5,310,47,1.25,1.35],
 ['赵云','龙胆先登','首次攻击造成双倍伤害，适合抢桥。',4,220,32,1.2,1.85],
 ['黄忠','百步穿杨','射程 4.5 格，每 1.6 秒射出一支重箭。',4,110,48,4.5,1.15],
 ['甘宁','锦帆夜袭','双刀近卫，每 0.55 秒攻击一次。',3,150,18,1,1.85],
 ['陷阵营','铁甲破城','重甲攻坚，对箭塔和城池造成双倍伤害。',4,290,25,1.15,1.12],
 ['阿耳忒弥斯','月弓狩猎','月箭令敌兵减速 35%，持续 1.5 秒。',4,125,23,3.55,1.5],
 ['独眼巨人','碎岩投掷','每 1.7 秒投石，溅射周围 1.5 格内的敌兵。',5,305,44,3.1,.95],
 ['阿喀琉斯','不屈战意','生命低于一半时，攻击间隔缩短至 0.6 秒。',4,265,30,1.15,1.5],
 ['斯巴达卫队','双盾合阵','两名盾卫同行，各自抵消一次敌兵的远程普攻。',4,118,17,1.05,1.22,2],
 ['冥河斥候','渡魂疾行','低费快步近战，对生命低于一半的敌兵造成双倍伤害。',2,85,18,1,2.1],
 ['连弩台','固定建筑','持续 30 秒，射程 4.2 格，每 0.65 秒发射一箭。',3,245,21,4.2,0],
 ['霹雳炮台','固定建筑','持续 28 秒，每 2 秒开炮，弹着点周围 1.5 格内的敌兵受到半额伤害。',5,310,55,4,0],
 ['烽火台','支援建筑','持续 24 秒，周围 2.8 格内友军攻击间隔缩短 25%，同类效果不叠加。',2,170,0,2.8,0]
].map(([name,title,desc,cost,hp,dmg,range,speed,count=1],id)=>({id,name,title,desc,cost,hp,dmg,range,speed,count,stationary:speed===0}));
export const cardType=c=>c.hp?'summon':'consumable';
export const cardTypeName=c=>c.hp?'召唤卡':'消耗卡';
export const marks=Array.from('矛羽弩翼霆風岳盾騎戍龍膽箭刃陣月岩踵衛魂弦砲烽');
export const isHan=id=>[0,1,2,5,8,10,11,12,13,14,20,21,22].includes(id);
export const startsUnlocked=id=>id<8||id===10||id===15||id>=20;
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const nearest=(a,targets)=>targets.reduce((pick,b)=>!pick||distance(a,b)<distance(a,pick)?b:pick,null);
export const arenas=[
 {name:'赤壁江渡',bridge:3,tower:3,depth:5.7,tip:'木桥正对箭塔，适合前排掩护弩手推进。'},
 {name:'玉门沙关',bridge:4.7,tower:3.7,depth:6.3,tip:'双桥分居外翼，换路支援距离较长。'},
 {name:'霜柱神殿',bridge:1.9,tower:3.7,depth:5.3,tip:'双桥靠近中轴，远程兵更容易支援邻桥。'}
];
export const lane=(g,x)=>x<0?-g.arena.bridge:g.arena.bridge;
const deck=(order=[0,1,2,3,4,5,6,7],levels=[])=>({energy:6,hand:order.slice(0,4),queue:order.slice(4),levels});
export function battle(profile,arena=arenas[0]){
 const rival=arena===arenas[1]?[11,19,12,8,4,14,18,3]:
  arena===arenas[2]?[10,13,15,1,4,16,17,5]:undefined;
 const buildings=[];
 for(const side of [1,-1])for(const x of [0,-arena.tower,arena.tower]){
 const core=x===0,hp=core?1450:820;
 buildings.push({side,x,z:side*(core?8:arena.depth),core,building:true,hp,max:hp,range:4.1,dmg:35,cd:0});
 }
 return {arena,buildings,units:[],winds:[],events:[],teams:{1:deck(profile?.deck,profile?.levels),'-1':deck(rival)},time:120,ai:1,result:null};
}
export function chain(g,side,p){
 const pool=g.units.filter(u=>u.hp>0&&u.side!==side),first=nearest(p,pool);
 if(!first||distance(p,first)>.86)return [];
 const hits=[first];
 while(hits.length<3){const last=hits.at(-1),next=nearest(last,pool.filter(u=>!hits.includes(u)&&distance(last,u)<=2.2));if(!next)break;hits.push(next)}
 return hits;
}
function walkable(g,p){
 if(Math.abs(p.x)>6.38||Math.abs(p.z)>9.42)return false;
 if(Math.abs(p.z)<1.55&&Math.abs(p.x-lane(g,p.x))>.88)return false;
 return !g.buildings.some(b=>b.hp>0&&Math.abs(b.x-p.x)<(b.core?1.55:.63)&&Math.abs(b.z-p.z)<(b.core?.98:.63));
}
// Captured lanes extend deployment to the fallen enemy tower's row.
export function deploymentZones(g,side,id){
 const fixed=cards[id].stationary,xmax=fixed?5.92:6.38,zmax=fixed?9:9.42,bank=fixed?2.1:1.65;
 const zones=[{xmin:-xmax,xmax,zmin:side===1?bank:-zmax,zmax:side===1?zmax:-bank}];
 for(const tower of g.buildings){
  if(tower.side!==-side||tower.core||tower.hp>0)continue;
  const depth=Math.abs(tower.z);
  zones.push({xmin:tower.x<0?-xmax:0,xmax:tower.x<0?0:xmax,zmin:side===1?-depth:bank,zmax:side===1?-bank:depth});
 }
 return zones;
}
export function valid(g,side,id,p){
 if(id===4)return chain(g,side,p).length>0;
 if(id===5)return Math.abs(p.x-lane(g,p.x))<=1.22&&Math.abs(p.z)<=1.65;
 const fixed=cards[id].stationary;
 const zones=deploymentZones(g,side,id);
 if(g.units.some(u=>u.hp&&(fixed||u.stationary)&&distance(u,p)<(fixed&&u.stationary?1.12:.9)))return false;
 if(fixed&&g.buildings.some(b=>b.hp&&Math.abs(p.x-b.x)<(b.core?2.1:1.2)&&Math.abs(p.z-b.z)<(b.core?1.5:1.2)))return false;
 return Array.from({length:cards[id].count},(_,i)=>({x:p.x+(cards[id].count===2?(i-.5)*.54:0),z:p.z})).every(q=>
  zones.some(r=>q.x>=r.xmin&&q.x<=r.xmax&&q.z>=r.zmin&&q.z<=r.zmax)&&walkable(g,q));
}
const point=u=>({x:u.x,z:u.z});
function strike(g,source,target,kind,power,from,delay){
 const blocked=target.shield && kind==='shot' && !source.building;
 const damage=blocked?0:Math.min(power,target.hp);
 if(blocked)target.shield=false;
 target.hp-=damage;
 g.events.push({kind,source,target,from,to:point(target),side:-target.side,delay,damage,hp:target.hp,blocked});
}
export function play(g,side,slot,p){
 const team=g.teams[side],id=team.hand[slot],c=cards[id];
 if(g.result||!c||team.energy<c.cost||!valid(g,side,id,p))return false;
 const factor=1+((team.levels[id]||1)-1)*.08;
 team.energy-=c.cost;team.hand[slot]=team.queue.shift();team.queue.push(id);
 if(id===4){let last={x:p.x-.5,z:p.z-1};chain(g,side,p).forEach((u,i)=>{strike(g,null,u,'bolt',Math.round([95,65,45][i]*factor),last,i*.09);last=point(u)})}
 else if(id===5){const x=lane(g,p.x);g.winds=g.winds.filter(w=>w.side!==side||w.x!==x);g.winds.push({x,z:0,side,left:6*factor})}
 else for(let i=0;i<c.count;i++){const x=p.x+(c.count===2?(i-.5)*.54:0);g.units.push({...c,x,z:p.z,side,hp:Math.round(c.hp*factor),max:Math.round(c.hp*factor),dmg:Math.round(c.dmg*factor),cd:0,life:({20:30,21:28,22:24})[id],lane:lane(g,p.x),used:false,shield:id===7||id===18,haste:0,facing:{x:0,z:-side}})}
 return true;
}
export function downwind(g,u){return (u.id===2||u.id===7)&&g.winds.some(w=>w.side===u.side&&distance(u,w)<=3)}
function slide(g,u,dx,dz){
 for(const [x,z] of [[dx,dz],[dx,0],[0,dz]])if((x||z)&&walkable(g,{x:u.x+x,z:u.z+z})){u.x+=x;u.z+=z;return true}return false;
}
function attack(g,u,target,enemies){
 const intervals={12:1.6,13:.55,16:1.7,20:.65,21:2};
 u.cd=u.id===17&&u.hp<u.max/2?.6:intervals[u.id]||1;
 if(!u.building&&!u.stationary&&g.units.some(v=>v.id===22&&v.side===u.side&&v.hp>0&&distance(v,u)<=v.range))u.cd*=.75;
 const firstCharge=u.id===11&&!u.used;
 const siege=u.id===14&&(target.building||target.stationary);
 const execute=u.id===19&&!target.building&&target.hp<target.max/2;
 const power=(firstCharge||siege||execute)?2*u.dmg:u.dmg;
 const kind=u.range>2?'shot':'hit';
 const blocked=target.shield&&kind==='shot'&&!u.building;
 strike(g,u,target,kind,power,point(u),0);
 if(firstCharge)u.used=true;
 if(u.id===15&&!target.building&&!blocked)target.slow=1.5;
 const radius=u.id===10?1.3:(u.id===16||u.id===21)?1.5:0;
 if(radius){
  for(const other of enemies)if(other!==target&&distance(other,target)<=radius){
   strike(g,u,other,kind,Math.round(u.dmg*.5),point(u),0);
  }
 }
}
function act(g,u,dt){
 if(u.stationary){
  u.life-=dt;if(u.life<=0){u.hp=0;return}
  if(u.id===22)return;
 }
 u.cd-=dt;const enemies=g.units.filter(v=>v.hp>0&&v.side!==u.side);
 if(!u.building){
 u.slow=Math.max(0,(u.slow||0)-dt);
 u.haste=Math.max(0,u.haste-dt);
 if(u.push){let n=Math.min(u.push.left,dt*5);slide(g,u,u.push.x*n,u.push.z*n);u.push.left-=n;if(u.push.left<.001)u.push=null;return}
 if(u.id===0&&!u.used){
 const hits=enemies.filter(v=>{let d=distance(u,v);return !v.stationary&&d<=2&&((v.x-u.x)*u.facing.x+(v.z-u.z)*u.facing.z)>=d*.5});
 if(hits.length){u.used=true;g.events.push({kind:'roar',to:point(u)});for(const v of hits){const d=distance(u,v)||1;v.push={x:(v.x-u.x)/d,z:(v.z-u.z)/d,left:v.id===6?.6:1.2}}}
 }
 }
 const targets=(u.building||u.stationary)?enemies:enemies.concat(g.buildings.filter(v=>v.side!==u.side&&v.hp>0));
 const wind=downwind(g,u);
 const enemy=nearest(u,targets.filter(v=>distance(u,v)<=u.range+(v.building?(v.core?1.45:.66):0)+(wind&&(v.z-u.z)*u.side<0?1:0)));
 if(enemy){
 if(u.stationary)u.facing={x:enemy.x-u.x,z:enemy.z-u.z};
 if(u.cd<=0)attack(g,u,enemy,enemies);
 return;
 }
 if(u.building||u.stationary)return;
 let dest;
 if(u.z*u.side>=-1.6){const aligned=Math.abs(u.x-u.lane)<.12;dest={x:u.lane,z:u.side*(aligned||u.z*u.side<1.58?-1.75:1.7)}}
 else dest=nearest(u,targets.filter(v=>v.building));
 if(!dest)return;
 const d=distance(u,dest)||1,k=Math.min(d,u.speed*(u.haste>0?1.35:1)*(u.slow>0?.65:1)*dt)/d,dx=(dest.x-u.x)*k,dz=(dest.z-u.z)*k;
 const old=u.z;
 if(!slide(g,u,dx,dz)){const direction=u.x>=dest.x?1:-1;slide(g,u,direction*u.speed*dt,0)}
 if(dx||dz){const n=Math.hypot(dx,dz);u.facing={x:dx/n,z:dz/n}}
 if(u.id===3&&!u.used&&old*u.side>=0&&u.z*u.side<0){u.used=true;for(const v of g.units)if(v.hp&&v.side===u.side&&distance(u,v)<=2.5)v.haste=3;g.events.push({kind:'haste',to:point(u)})}
}
function decide(g){
 const s=-1,t=g.teams[s],foes=g.units.filter(u=>u.side===1&&u.hp),allies=g.units.filter(u=>u.side===s&&u.hp),city=g.buildings.find(b=>b.core&&b.side===s);
 const threat=nearest(city,foes),urgent=threat&&distance(city,threat)<=4.1;
 function use(id,p,reserve=0){const slot=t.hand.indexOf(id);return slot>=0&&t.energy>=cards[id].cost+reserve&&play(g,s,slot,p)}
 for(const u of foes){if(chain(g,s,u).filter((v,i)=>v.hp<=[95,65,45][i]).length>=2&&use(4,u))return}
 const pressure=x=>foes.filter(u=>u.lane===x).length;
 const right=g.arena.bridge,left=-right;
 const defended=urgent?lane(g,threat.x):pressure(left)>pressure(right)?left:right;
 const deploy=(x,z=-3.8)=>({x,z});
 if(urgent){for(const id of t.hand.filter(id=>cards[id].hp))if(use(id,deploy(defended,-g.arena.depth-.95)))return;if(use(4,threat))return}
 for(const u of allies){if(u.z>0&&u.range<2){for(const id of t.hand.filter(id=>cards[id].range>2))if(use(id,deploy(u.lane),2))return}
 if(u.range>2&&Math.abs(u.z)<2.8&&foes.some(v=>distance(u,v)<4.4)&&!downwind(g,u)&&use(5,deploy(u.lane,0),2))return}
 if(pressure(defended)>=2&&!pressure(-defended)&&use(3,deploy(-defended),2))return;
 const x=foes.length?defended:(Math.floor(g.time/9)%2?right:left);
 for(const id of [...new Set([6,0,1,3,7,2,...t.hand.filter(id=>cards[id].hp)])])if(use(id,deploy(x),2))return;
}
export function step(g,dt){
 if(g.result)return;
 g.time=Math.max(0,g.time-dt);for(const t of Object.values(g.teams))t.energy=Math.min(10,t.energy+dt*.74);
 g.ai-=dt;if(g.ai<=0){decide(g);g.ai+=1}
 for(const w of g.winds)w.left-=dt;g.winds=g.winds.filter(w=>w.left>0);
 for(const u of [...g.buildings,...g.units])if(u.hp>0)act(g,u,dt);
 g.units=g.units.filter(u=>u.hp>0);
 const dead=g.buildings.filter(b=>b.core&&!b.hp);
 if(dead.length||g.time<=0){
 const total=s=>g.buildings.filter(b=>b.side===s).reduce((sum,b)=>sum+b.hp,0);
 const own=total(1),foe=total(-1);
 g.result={own,foe,winner:dead.length===2?0:dead.length?-dead[0].side:Math.sign(own-foe),reason:dead.length?'城池陷落':'时间到'};
 }
}
