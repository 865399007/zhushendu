import {activeCards} from './cards.js';
import {status} from './combat-rules.js';
const cards=Object.fromEntries(activeCards.map(c=>[c.id,c]));
export const nations={魏:'坚壁 · 己方半场首次受伤减免8%',蜀:'锐进 · 首入敌方半场移速提升6%，持续1.5秒',吴:'诡道 · 首次有效普攻移动单位使其减速10%，持续0.6秒'};
export const bonds=[
 ['B01','魏武王佐',[0,57],2,'协攻延长至3.5秒'],
 ['B02','五子良将',[6,12,17,28],2,'首次有效普攻移动单位追加10%基础攻击'],
 ['B03','桃园结义',[65,69,70],3,'首次跌破半血，另两将获得2秒远程盾'],
 ['B04','机巧同心',[76,89],2,'八阵减速延长至1.5秒'],
 ['B05','赤壁火计',[98,104],2,'爆炸后留下两跳各8点的对地火区'],
 ['B06','锦帆白衣',[102,100],2,'落地或地遁完成2秒内，首次有效普攻移动单位追加10%基础攻击']
];
export function teamState(deck,choice,flags){
 const heroes=[...new Set(deck)].filter(i=>cards[i]?.hero);
 const reason=!Object.hasOwn(nations,choice)?'未选择主阵营':!flags.enableFactionBonus||flags[choice]===false?'开关关闭':heroes.filter(i=>cards[i].civilization===choice).length<3?'不足三将':'';
 const groups=flags.enableHeroBonds?bonds.filter(([id,,ids,n])=>flags[id]!==false&&(id!=='B06'||flags.airdrop&&flags.burrow)&&ids.filter(i=>heroes.includes(i)).length>=n):[];
 return {nation:reason?'':choice,reason,groups,cool:{}};
}
export const members=(g,u,id)=>g.units.filter(v=>v.side===u.side&&v.ready&&v.hp>0&&v.hero&&v.id===id);
export function eligible(g,u,key){
 const t=g.synergy[u.side];
 if(t.cool[key]>g.elapsed+1e-9||u[key]||!u.ready)return false;
 const group=t.groups.find(b=>b[0]===key);
 if(!group||!group[2].includes(u.id))return false;
 if(key==='B05')return members(g,u,98).some(v=>u.partners?.includes(v.uid));
 return u.hp>0&&group[2].filter(i=>members(g,u,i).length).length>=group[3];
}
export function trigger(g,u,key){
 if(!eligible(g,u,key))return false;
 g.synergy[u.side].cool[key]=g.elapsed+12;
 record(g,u,key);return true;
}
export function record(g,u,key){
 u[key]=true;
 g.triggers.push({time:g.elapsed,key,side:u.side,uid:u.uid,id:u.id});
}
export const national=(g,u,key)=>u.hero&&!u[key]&&u.civilization===key&&g.synergy[u.side].nation===key;
export function advance(g,u){
 if(u.ready&&u.hp&&u.z*u.side<0&&national(g,u,'蜀')){
  record(g,u,'蜀');status(g,u,'haste',.06,1.5);
 }
}
export function partnerWindow(g,u){
 if(eligible(g,u,'B06'))u.windowEnd=g.elapsed+2;
}
export function firstHit(g,u,v){
 if(national(g,u,'吴')){record(g,u,'吴');status(g,v,'slow',.1,.6)}
 if(u.firstMobile)return 0;
 u.firstMobile=true;
 return trigger(g,u,'B02')||u.windowEnd>g.elapsed&&trigger(g,u,'B06')?u.dmg*.1:0;
}
export function shieldAllies(g,shield){
 for(const u of g.crossings){
  if(!eligible(g,u,'B03'))continue;
  const allies=[65,69,70].filter(i=>i!==u.id).map(i=>members(g,u,i)[0]);
  if(allies.some(v=>!v.shield)&&trigger(g,u,'B03'))for(const v of allies)shield(v,g.elapsed+2);
 }
 g.crossings.length=0;
}
