export const flying = u => u.moveType === 'Flying';
export const mobile = u => u.hp > 0 && !u.stationary && !u.building;
export const mounted = u => u.unitTags?.includes('Mounted');
export const distance = (a,b) => Math.hypot(a.x-b.x,a.z-b.z);
export const byDistance = u => (a,b) => distance(u,a)-distance(u,b) || a.uid-b.uid;
export const reach = (u,v) => u.range + (v.building ? v.core ? 1.45 : .66 : 0);
export const levelScale = level => 1 + .05*(level-1);
export function status(g,u,key,value,duration){
 const list=u.effects??=[];
 list.push({key,value,end:g.elapsed+duration});
}
export function strongest(g,u,key){
 let max=0;
 if(u.effects)for(const e of u.effects)if(e.key===key && e.end>g.elapsed+1e-9)max=Math.max(max,e.value);
 return max;
}
export function selectTarget(g,u){
 const fixed=u.building||u.stationary;
 const candidates=g.units.filter(v=>v.side!==u.side&&v.hp>0&&!v.stealth&&(!flying(v)||u.canTargetAir));
 const inside=v=>distance(u,v)<=reach(u,v);
 const pick=list=>list.includes(u.lock)?u.lock:list.sort(byDistance(u))[0];
 if(fixed){
  const valid=candidates.filter(v=>inside(v)&&!(u.role==='focus'&&v.stationary));
  return u.role==='focus'?pick(valid):valid.sort(byDistance(u))[0];
 }
 const local=v=>inside(v)||((u.z*v.z>=0||flying(u))&&distance(u,v)<=(v===u.lock?Math.max(3.6,u.range+.4):Math.max(3,u.range)));
 if(u.id===101){
  const bird=candidates.filter(v=>flying(v)&&inside(v)).sort(byDistance(u))[0];
  if(bird)return bird;
  for(let i=candidates.length-1;i>=0;i--)if(flying(candidates[i]))candidates.splice(i,1);
 }
 if(!u.structuresOnly){
  const target=pick(candidates.filter(v=>mobile(v)&&local(v)&&(u.targetPriority!=='BuildingFirst'||distance(u,v)<=1.2)));
  if(target)return target;
 }
 if(u.structuresOnly&&u.lock?.hp&&inside(u.lock))return u.lock;
 const lure=pick(candidates.filter(v=>v.stationary&&local(v)&&(u.targetPriority==='Normal'||u.lane*v.x>=0)));
 const forts=g.buildings.filter(v=>v.side!==u.side&&v.hp>0);
 return lure||forts.find(v=>v.x*u.lane>0)||forts.find(v=>v.core);
}
export function mitigate(g,u,raw,basic,projectile,nation=0){
 if(projectile&&u.shield){u.shield=false;u.shieldEnd=0;return {blocked:true,amount:0}}
 let dr=Math.max(nation,strongest(g,u,'guard'));
 if(basic&&raw>0){
  if(u.id===10&&(u.guarded||0)<u.skill.params[1]){u.guarded=(u.guarded||0)+1;dr=Math.max(dr,u.skill.params[0])}
  if(u.homeReady&&u.side*u.z>0){u.homeReady=false;dr=Math.max(dr,u.skill.params[0])}
 }
 dr=Math.max(0,Math.min(.4,dr)-strongest(g,u,'shred'));
 return {blocked:false,amount:Math.round(raw*(1-dr)+1e-9)};
}
