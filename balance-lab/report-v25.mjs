import {activeCards,cards,cardTypeName,rarityName,arenas} from '../battle.js';
import {bonds} from '../synergy.js';
import {engine} from './core.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
const load=file=>JSON.parse(readFileSync(file));
const matches=load('v25-results.json'),ab=load('v25-ab.json'),siege=load('v25-siege.json');
for(const report of [matches,ab,siege])if(report.engine!==engine)throw Error('请重跑模拟');
const table=(title,rows)=>[title,title.split('|').map(()=>'---').join('|'),...rows.map(r=>r.join('|'))].join('\n')+'\n';
const f=n=>Number(n.toFixed(2)),interval=ci=>ci.map(f).join(' 至 ');
const avg=list=>f(list.reduce((a,b)=>a+b,0)/list.length);
const listing=activeCards.map(c=>{
 const dps=c.dmg&&c.interval?c.dmg/c.interval:0;
 return [c.id,c.name,c.civilization||'中立',c.duty||cardTypeName(c),rarityName[c.rarity],c.cost,c.count,c.hp||'—',c.dmg||'—',c.interval||'—',c.range||'—',c.speed||'—',c.towerMultiplier??'—',f(dps),f(dps*(c.towerMultiplier||0)*c.count),c.title,c.desc,(c.counterCards||[]).map(i=>cards[i].name).join('、')||c.counterReason];
});
writeFileSync('V25-cards.md','# 诸神渡 · 一级卡表\n\n普攻 DPS 按单体计算。理论塔 DPS 按全员存活且同时攻击计算，不含技能、首击和条件加成。建筑与法术不使用移动单位的塔伤公式。\n\n'+table('ID|名称|阵营|职责或种类|品质|星能|数量|生命|攻击|间隔|射程|移速|塔系数|DPS|理论塔DPS|技能|效果|建议反制',listing));
let out='# V2.5 实测数据\n\n引擎指纹 '+engine+'。下表使用 1/30 秒固定步长。\n\n';
out+='## 完整对局\n\n固定随机种子，前半段开发样本、后半段复验，每个种子交换出生侧。胜率按初始 A 组计算，平局计入总数不计胜。Wilson 区间按局估算，成对净塔伤差按种子重采样。两边同时开关，整体净差不等于单方绝对收益。\n\n';
out+=table('模式|局数|胜|平|胜率 %|胜率 95% 区间 %|均塔伤|中位|P90|净塔伤|相比全关|差值 95% 区间',matches.total.map(t=>[t.mode,t.N,t.wins,t.draws,f(100*t.wins/t.N),interval(t.winWilson95.map(n=>n*100)),f(t.avg),t.median,t.p90,f(t.net),f(t.delta),interval(t.paired95)]));
out+='\n## 单项收益\n\n从双开结果单独关闭一项，按持有该效果的卡组计算净塔伤差。未触发的局贡献零。区间以换边种子为单位重采样。触发极少时，零差值也不能证明无效。\n\n';
out+=table('效果|携带局|触发局|每局净增|仅触发局净增|95% 区间',Object.entries(ab.summary).map(([k,v])=>[bonds.find(b=>b[0]===k)?.[1]||k,v.n,v.triggered,f(v.delta),f(v.conditional),interval(v.ci)]));
out+='\n## 阵容与分层\n\n'+table('索引|所选主国|卡组',matches.rosters.map((d,i)=>[i,matches.countries[i]||'无',d.map(id=>cards[id].name).join('、')]));
for(const [title,key] of [['复验批次',r=>r.seed>=550000?'独立复验':'开发样本'],['地图与出生侧',r=>arenas[r.map].name+(r.flip?' 上':' 下')],['策略',r=>r.ai.join(' / ')],['卡组',r=>r.a+' / '+r.b]]){
 const keys=[...new Set(matches.rows.map(key))].sort();
 out+='\n'+table(title+'|模式|局数|胜率 %|均造成塔伤|均承受塔伤|均净塔伤',keys.flatMap(k=>matches.modes.map((mode,i)=>{
  const rows=matches.rows.filter(r=>key(r)===k).map(r=>r.results[i]);
  return [k,mode,rows.length,avg(rows.map(r=>r[0]===1?100:0)),avg(rows.map(r=>r[1])),avg(rows.map(r=>r[2])),avg(rows.map(r=>r[1]-r[2]))];
 })));
}
out+='\n## 张郃射程单变量试验\n\n'+table('种子起点|射程|局数|组胜率 %|组净塔伤|张郃实际塔伤',Object.entries(load('v25-range.json')).flatMap(([seed,rows])=>[3.5,3.4].map((range,i)=>[seed,range,rows.length,avg(rows.map(r=>r[i][0]===1?100:0)),avg(rows.map(r=>r[i][1])),avg(rows.map(r=>r[i][2]))])));
out+='\n## 专项场景\n\n单卡 '+siege.singles.length+' 组，防守反推 '+siege.defense.length+' 组，低费拦截 '+siege.coverage.length+' 组，组合 '+siege.combos.length+' 组。完整输入和数值见 v25-siege.json。\n';
writeFileSync('V25-results.md',out);
