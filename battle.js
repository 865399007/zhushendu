// Stable IDs are used by saved decks, battle abilities and portrait filenames.
export const activeCards=[
  { id: 0, name: "张飞", title: "丈八蛇矛", desc: "首次怒吼1.2格；击退不重复触发。抗人海开路，但怕远程。", cost: 4, hp: 320, dmg: 32, range: 1, speed: 1.4, count: 1, stationary: false, civilization: "华夏文明", hero: true, role: "spear", interval: 1 },
  { id: 1, name: "轻步兵", title: "轻装小队", desc: "总生命208，DPS50.5；单次低伤害。箭雨60清除同级4人；寒潮45不秒。", cost: 2, hp: 52, dmg: 12, range: 1, speed: 1.55, count: 4, stationary: false, civilization: null, role: "sword", ability: "", interval: 0.95, troop: true },
  { id: 2, name: "连弩兵", title: "双人连弩", desc: "双人DPS约43.1；射程3.2短于弓箭手；箭雨后各剩5。", cost: 3, hp: 65, dmg: 14, range: 3.2, speed: 1.35, count: 2, stationary: false, civilization: null, role: "crossbow", ability: "", interval: 0.65, troop: true },
  { id: 3, name: "赫尔墨斯", title: "飞翼疾行", desc: "首次过桥加速3秒；轻型辅助，怕直接集火。", cost: 3, hp: 150, dmg: 25, range: 1, speed: 2.2, count: 1, stationary: false, civilization: "希腊文明", hero: true, role: "sword", interval: 1 },
  { id: 4, name: "连锁雷霆", title: "一次性技能", desc: "伤害85/55/35；跳距2.2。最多3目标；打断聚能塔，无法跳常驻城塔。", cost: 3, hp: undefined, dmg: undefined, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  { id: 6, name: "阿特拉斯", title: "负岳前行", desc: "击退减半；纯承伤，基础DPS26.7，怕聚能塔。", cost: 5, hp: 540, dmg: 32, range: 1.2, speed: 0.9, count: 1, stationary: false, civilization: "希腊文明", hero: true, role: "axe", interval: 1.2 },
  { id: 8, name: "轻骑兵", title: "疾驰突袭", desc: "对远程移动单位造成150%伤害；遭枪兵拦截时容易被集火。", cost: 3, hp: 175, dmg: 27, range: 1, speed: 2.3, count: 1, stationary: false, civilization: null, role: "cavalry", ability: "", interval: 1, troop: true },
  { id: 10, name: "关羽", title: "青龙横扫", desc: "溅射75%；半径1.45。持续清兵，弱于重型单体。", cost: 5, hp: 340, dmg: 44, range: 1.25, speed: 1.35, count: 1, stationary: false, civilization: "华夏文明", hero: true, role: "sword", interval: 1 },
  { id: 11, name: "赵云", title: "龙胆先登", desc: "首击1.8倍；仍为通用攻击，怕枪兵与人海。", cost: 4, hp: 240, dmg: 32, range: 1.2, speed: 2.05, count: 1, stationary: false, civilization: "华夏文明", hero: true, role: "cavalry", interval: 1 },
  { id: 12, name: "黄忠", title: "百步穿杨", desc: "3.5格远距1.5倍（60伤害）；射程4.5。怕突袭。", cost: 4, hp: 135, dmg: 40, range: 4.5, speed: 1.15, count: 1, stationary: false, civilization: "华夏文明", hero: true, role: "bow", ability: "sniper", interval: 1.6 },
  { id: 17, name: "阿喀琉斯", title: "不屈战意", desc: "残血间隔0.7秒；被爆发斩杀可阻断狂暴。", cost: 4, hp: 285, dmg: 30, range: 1.15, speed: 1.5, count: 1, stationary: false, civilization: "希腊文明", hero: true, role: "sword", interval: 1 },
  { id: 20, name: "连弩台", title: "固定建筑", desc: "间隔0.65、射程4.2。避免低费建筑长期压制。", cost: 3, hp: 225, dmg: 20, range: 4.2, speed: 0, count: 1, stationary: true, civilization: null, lifetime: 26, interval: 0.65 },
  { id: 21, name: "霹雳炮台", title: "固定建筑", desc: "1.5格溅射70%；群体防守，怕分散或重型单体。", cost: 4, hp: 260, dmg: 50, range: 4, speed: 0, count: 1, stationary: true, civilization: null, interval: 1.8, lifetime: 25 },
  { id: 22, name: "烽火台", title: "支援建筑", desc: "攻击间隔-20%；与其他攻速效果取最大。", cost: 2, hp: 150, dmg: 0, range: 2.8, speed: 0, count: 1, stationary: true, civilization: null, lifetime: 20, interval: 1 },
  { id: 28, name: "赫拉克勒斯", title: "狮皮巨棒", desc: "每第三击80%溅射，半径1.6；重击间隔1.15。怕分散。", cost: 5, hp: 365, dmg: 44, range: 1.25, speed: 1.05, count: 1, stationary: false, civilization: "希腊文明", hero: true, role: "axe", ability: "slam", interval: 1.15 },
  { id: 33, name: "冰晶塔", title: "寒冰机关", desc: "减速35%持续1.2秒；控制，降低直接输出。", cost: 3, hp: 210, dmg: 17, range: 4, speed: 0, count: 1, stationary: true, civilization: null, lifetime: 24, interval: 1.1 },
  { id: 34, name: "烈焰轰击", title: "一次性技能", desc: "兵/部署建筑115；城塔35；半径2。能清低血弓弩；黄忠135生命存活20。", cost: 4, hp: undefined, dmg: undefined, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  { id: 35, name: "寒潮冲击", title: "一次性技能", desc: "伤害45；减速35%持续2.5秒；半径2.2。打断聚能塔；不能清同级满血轻步兵。", cost: 3, hp: undefined, dmg: 45, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  { id: 36, name: "回春术", title: "一次性技能", desc: "治疗85；半径2.2。仅友方移动单位，不治疗建筑；不超过最大生命。", cost: 3, hp: undefined, dmg: undefined, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  { id: 37, name: "战争号令", title: "一次性技能", desc: "移速+30%；4秒；半径2.4。同类移速效果取最大，不能与骑兵光环乘叠。", cost: 2, hp: undefined, dmg: undefined, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  { id: 38, name: "护盾庇护", title: "一次性技能", desc: "半径2.0；最多选择最近4人。每人1层远程盾，已有盾不叠；城塔/法术/光束不格挡。", cost: 2, hp: undefined, dmg: undefined, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  { name: "列奥尼达", title: "温泉关壁垒", cost: 5, hp: 400, dmg: 33, range: 1.4, speed: 1.05, role: "shield", ability: "wall", interval: 1.05, count: 1, civilization: "希腊文明", stationary: false, desc: "近战减伤25%，首次远程格挡；怕法术与光束。", id: 51, hero: true },
  { name: "凯撒", title: "军团锋芒", cost: 4, hp: 285, dmg: 31, range: 1.2, speed: 1.25, role: "sword", ability: "legion", interval: 1.05, count: 1, civilization: "罗马文明", stationary: false, desc: "入场20%减伤4秒；定位改为低费防守辅助。怕脱离保护范围后的集火。", id: 56, hero: true },
  { name: "西庇阿", title: "非洲征服者", cost: 4, hp: 255, dmg: 35, range: 1.3, speed: 1.45, role: "sword", ability: "execute", interval: 1.05, count: 1, civilization: "罗马文明", stationary: false, desc: "残血50%阈值，倍率1.7；对常驻城塔不触发。", id: 57, hero: true },
  { name: "图拉真", title: "帝国军威", cost: 5, hp: 420, dmg: 35, range: 1.25, speed: 1.1, role: "shield", ability: "bulwark", interval: 1.2, count: 1, civilization: "罗马文明", stationary: false, desc: "残血25%减伤与一次盾；防守坦克，怕持续增伤。", id: 58, hero: true },
  { name: "盾甲兵", title: "盾墙", cost: 3, hp: 125, dmg: 18, range: 1.2, speed: 1.1, role: "shield", ability: "shield", interval: 1.15, count: 2, civilization: null, stationary: false, desc: "各1次远程格挡；全队总生命250；防射手但怕重击。", id: 59, troop: true },
  { name: "朗纳尔", title: "北海突袭", cost: 4, hp: 285, dmg: 35, range: 1.3, speed: 1.6, role: "axe", ability: "raid", interval: 1.1, count: 1, civilization: "维京文明", stationary: false, desc: "友军+35%移速3秒、自身5秒；加速不与号令叠乘。", id: 63, hero: true },
  { name: "比约恩", title: "铁骨狂怒", cost: 5, hp: 385, dmg: 40, range: 1.3, speed: 1.2, role: "axe", ability: "rage", interval: 1.2, count: 1, civilization: "维京文明", stationary: false, desc: "残血间隔0.75秒；与坦克区分为狂暴输出。", id: 64, hero: true },
  { name: "伊瓦尔", title: "破盾突击", cost: 4, hp: 240, dmg: 34, range: 1.3, speed: 1.65, role: "axe", ability: "wound", interval: 1.05, count: 1, civilization: "维京文明", stationary: false, desc: "斩杀倍率2，阈值35%；低血爆发但不秒高血前排。", id: 65, hero: true },
  { name: "拉美西斯二世", title: "法老战车", cost: 5, hp: 295, dmg: 40, range: 3.4, speed: 1.7, role: "chariot", ability: "splash", interval: 1.5, count: 1, civilization: "埃及文明", stationary: false, desc: "持续溅射60%，半径1.4；远程清兵，降低自身承伤。", id: 69, hero: true },
  { name: "图特摩斯三世", title: "尼罗突击", cost: 4, hp: 280, dmg: 35, range: 1.25, speed: 1.65, role: "spear", ability: "chase", interval: 1.05, count: 1, civilization: "埃及文明", stationary: false, desc: "首击1.5倍、减速35%持续2秒；控制突袭，怕盾/枪阵。", id: 70, hero: true },
  { name: "战地祭司", title: "战地救护", cost: 3, hp: 135, dmg: 12, range: 3, speed: 1.1, role: "staff", ability: "heal", interval: 1.5, count: 1, civilization: null, stationary: false, desc: "每1.5秒治疗32；最近受伤友军，不能治疗自己或任何建筑。", id: 73, troop: true },
  { name: "弓箭手", title: "弓箭齐射", cost: 3, hp: 80, dmg: 18, range: 3.8, speed: 1.35, role: "bow", ability: "", interval: 0.95, count: 2, civilization: null, stationary: false, desc: "双人DPS约37.9；箭雨后各剩20，烈焰轰击可清除。", id: 74, troop: true },
  { name: "铁木真", title: "苍狼突袭", cost: 5, hp: 320, dmg: 35, range: 1.25, speed: 2.1, role: "cavalry", ability: "mountedCommand", interval: 1.15, count: 1, civilization: "蒙古文明", stationary: false, desc: "骑兵光环20%（与加速取最大），只影响骑乘移动单位。", id: 75, hero: true },
  { name: "速不台", title: "草原冲锋", cost: 4, hp: 245, dmg: 35, range: 1.25, speed: 2.1, role: "cavalry", ability: "siegeCharge", interval: 1.1, count: 1, civilization: "蒙古文明", stationary: false, desc: "首击建筑2倍，其他1.6倍；避免与攻城槌抢角色。", id: 76, hero: true },
  { name: "武田信玄", title: "风林火山", cost: 4, hp: 280, dmg: 32, range: 1.3, speed: 1.95, role: "cavalry", ability: "tactics", interval: 1.2, count: 1, civilization: "日本文明", stationary: false, desc: "范围加速3秒、自身一次盾；辅助突袭，降低独立作战能力。", id: 81, hero: true },
  { name: "本多忠胜", title: "蜻蛉切", cost: 5, hp: 370, dmg: 44, range: 1.75, speed: 1.15, role: "spear", ability: "line", interval: 1.3, count: 1, civilization: "日本文明", stationary: false, desc: "直线贯穿最多2人、60%；怕从两侧分散包围。", id: 82, hero: true },
  { name: "德川家康", title: "三河坚阵", cost: 4, hp: 280, dmg: 30, range: 1.25, speed: 1.25, role: "shield", ability: "fortify", interval: 1.05, count: 1, civilization: "日本文明", stationary: false, desc: "入场护盾范围1.8格；最多保护自己和最近3名友军，避免群体无限盾。", id: 83, hero: true },
  { name: "长枪兵", title: "拒马枪阵", cost: 3, hp: 115, dmg: 19, range: 1.65, speed: 1.3, role: "spear", ability: "pike", interval: 1.1, count: 2, civilization: null, stationary: false, desc: "对骑兵造成170%伤害并减速35%，持续1.2秒。双人枪阵怕范围攻击。", id: 85, troop: true },
  { name: "理查一世", title: "狮心冲锋", cost: 5, hp: 340, dmg: 43, range: 1.3, speed: 1.8, role: "cavalry", ability: "momentum", interval: 1.25, count: 1, civilization: "欧洲文明", stationary: false, desc: "移动增伤上限60%，每格20%；仅自主移动计数，不计击退/分离。", id: 88, hero: true },
  { name: "贞德", title: "圣旗鼓舞", cost: 4, hp: 230, dmg: 20, range: 1.3, speed: 1.35, role: "staff", ability: "groupHeal", interval: 1.5, count: 1, civilization: "欧洲文明", stationary: false, desc: "最多2人治疗28/人；间隔1.5秒；治疗替代普攻。", id: 89, hero: true },
  { name: "查理曼", title: "法兰克军威", cost: 4, hp: 300, dmg: 32, range: 1.25, speed: 1.25, role: "sword", ability: "banner", interval: 1.2, count: 1, civilization: "欧洲文明", stationary: false, desc: "范围攻速-20%持续4秒；不与烽火台叠乘。", id: 90, hero: true },
  { name: "亚瑟王", title: "王者圣剑", cost: 5, hp: 345, dmg: 43, range: 1.3, speed: 1.35, role: "sword", ability: "royal", interval: 1.25, count: 1, civilization: "欧洲文明", stationary: false, desc: "第三击100%溅射，半径1.4；持续输出弱于吕布。", id: 91, hero: true },
  { name: "重骑兵", title: "重甲冲锋", cost: 5, hp: 340, dmg: 41, range: 1.3, speed: 1.75, role: "cavalry", ability: "charge", interval: 1.3, count: 1, civilization: null, stationary: false, desc: "首击1.8倍；承伤推进，怕长枪兵与聚能塔。", id: 92, troop: true },
  { id: 96, name: "吕布", title: "无双战意", cost: 5, hp: 360, dmg: 42, range: 1.45, speed: 1.35, role: "spear", ability: "duel", interval: 1.15, civilization: "华夏文明", desc: "每击+20%、上限60%；换目标重置，锁定2秒无攻击也清零。怕人海。", count: 1, stationary: false, hero: true },
  { id: 97, name: "马略", title: "军团铁律", cost: 4, hp: 270, dmg: 28, range: 1.25, speed: 1.15, role: "shield", ability: "formation", interval: 1.1, civilization: "罗马文明", desc: "2格15%减伤光环；仅自身及范围内移动单位；离开立即失效。", count: 1, stationary: false, hero: true },
  { id: 98, name: "庞培", title: "攻城名将", cost: 4, hp: 290, dmg: 35, range: 1.3, speed: 1.3, role: "sword", ability: "siege", interval: 1.2, civilization: "罗马文明", desc: "对建筑2倍；仍攻击普通单位，与专职攻城槌区分。", count: 1, stationary: false, hero: true },
  { id: 99, name: "哈拉尔", title: "血战北海", cost: 4, hp: 280, dmg: 36, range: 1.25, speed: 1.5, role: "axe", ability: "killHaste", interval: 1.1, civilization: "维京文明", desc: "击杀后4秒攻速间隔-25%；只对移动敌兵击杀生效。", count: 1, stationary: false, hero: true },
  { id: 100, name: "拉格莎", title: "盾女反击", cost: 3, hp: 250, dmg: 26, range: 1.2, speed: 1.45, role: "shield", ability: "parry", interval: 1.05, civilization: "维京文明", desc: "每第三次近战伤害减半；远程/法术不触发，作为低费前排。", count: 1, stationary: false, hero: true },
  { id: 101, name: "阿努比斯", title: "冥界收割", cost: 4, hp: 290, dmg: 35, range: 1.3, speed: 1.25, role: "staff", ability: "soul", interval: 1.25, civilization: "埃及文明", desc: "击杀恢复50；禁止击杀建筑回血。人海可牵制，连续收割须受限制。", count: 1, stationary: false, hero: true },
  { id: 102, name: "荷鲁斯", title: "鹰眼神罚", cost: 4, hp: 185, dmg: 28, range: 4.1, speed: 1.4, role: "bow", ability: "mark", interval: 1.25, civilization: "埃及文明", desc: "标记3秒+15%；不叠加、不作用常驻塔或部署建筑。", count: 1, stationary: false, hero: true },
  { id: 103, name: "赛特", title: "沙暴之怒", cost: 5, hp: 300, dmg: 40, range: 3.15, speed: 1.15, role: "staff", ability: "storm", interval: 1.35, civilization: "埃及文明", desc: "每第三击溅射75%，半径1.6，减速2秒；怕分散突进。", count: 1, stationary: false, hero: true },
  { id: 104, name: "哲别", title: "穿云神箭", cost: 4, hp: 160, dmg: 27, range: 4, speed: 1.85, role: "mountedBow", ability: "pierce", interval: 1.15, civilization: "蒙古文明", desc: "贯穿1人、70%；直线宽度0.55格。低生命，惧怕轻骑突袭。", count: 1, stationary: false, hero: true },
  { id: 105, name: "木华黎", title: "铁骑战阵", cost: 4, hp: 270, dmg: 32, range: 1.25, speed: 1.9, role: "cavalry", ability: "cavalryRally", interval: 1.15, civilization: "蒙古文明", desc: "骑兵攻速间隔-25%持续4秒；不与烽火台等攻速乘区叠加。", count: 1, stationary: false, hero: true },
  { id: 106, name: "博尔术", title: "亲卫守护", cost: 4, hp: 290, dmg: 30, range: 1.25, speed: 1.85, role: "cavalry", ability: "guardRiders", interval: 1.15, civilization: "蒙古文明", desc: "2.5格骑兵格挡；盾最多1层，无法抵消箭雨/光束。", count: 1, stationary: false, hero: true },
  { id: 107, name: "织田信长", title: "三段齐射", cost: 4, hp: 155, dmg: 38, range: 4.5, speed: 1.1, role: "gun", ability: "volley", interval: 1.65, civilization: "日本文明", desc: "第三次150%伤害；间隔1.65，低血远程爆发。", count: 1, stationary: false, hero: true },
  { id: 108, name: "宫本武藏", title: "二天一流", cost: 4, hp: 245, dmg: 32, range: 1.15, speed: 1.65, role: "sword", ability: "dual", interval: 1, civilization: "日本文明", desc: "每第二击150%；单体快攻，不增加溅射。", count: 1, stationary: false, hero: true },
  { id: 109, name: "威廉·华莱士", title: "长枪拒骑", cost: 4, hp: 295, dmg: 35, range: 1.7, speed: 1.2, role: "spear", ability: "antiCav", interval: 1.15, civilization: "欧洲文明", desc: "对骑兵造成170%伤害并减速35%，持续1.2秒。射程1.7格。", count: 1, stationary: false, hero: true },
  { name: "攻城槌", title: "快速攻城", cost: 4, hp: 310, dmg: 90, range: 1.1, speed: 2, interval: 1.8, troop: true, structuresOnly: true, role: "ram", desc: "仅攻击建筑，移速2.0；明确标记为非骑兵，不触发反骑倍率；中置建筑牵引。", id: 110, civilization: null, count: 1 },
  { name: "投石车", title: "远程攻城", cost: 5, hp: 210, dmg: 70, range: 5.8, speed: 0.75, interval: 2.2, troop: true, structuresOnly: true, role: "catapult", desc: "仅攻击建筑；移速0.75；降低跨河无风险消耗能力，侧翼突袭可解。", id: 111, civilization: null, count: 1 },
  { name: "聚能塔", title: "持续锁定", cost: 5, hp: 280, dmg: 15, range: 4.2, speed: 0, interval: 0.7, stationary: true, role: "focus", desc: "伤害15/30/55；前2/中2/后续；离射程、换目标、雷霆/寒潮打断即清零。", id: 112, civilization: null, count: 1, lifetime: 25 },
  { name: "箭雨", title: "延迟清场", cost: 2, spell: "rain", desc: "伤害60、城塔15、半径2.8、延迟0.6秒。清52血轻步兵，不清65血弩兵、80血弓手；不格挡。", id: 113, civilization: null, count: 1 }
];
export const cards=[];
for(const card of activeCards)cards[card.id]=card;
export const isActiveCard=id=>Number.isInteger(id)&&Boolean(cards[id]);
const rainId=113;
export const civilizations=[...new Set(activeCards.map(c=>c.civilization).filter(Boolean))];
export const cardCivilizationName=c=>c.civilization||'中立';
export const cardType=c=>c.stationary?'building':c.hp?(c.hero?'hero':'troop'):'consumable';
export const cardTypeName=c=>c.stationary?'建筑卡':c.hp?(c.hero?'英雄卡':'兵种卡'):'消耗卡';
export const starterDeck=[0,2,3,4,6,10,20,22];
export function repairDeck(order,levels){
 const owned=id=>isActiveCard(id)&&(!levels||levels[id]>0);
 const used=new Set();
 const slots=Array.from({length:8},(_,i)=>{const id=order?.[i];if(owned(id)&&!used.has(id)){used.add(id);return id}return null});
 const choices=[...new Set([...starterDeck,...activeCards.map(c=>c.id)])].filter(id=>owned(id)&&!used.has(id));
 return slots.map(id=>id===null?choices.shift():id).filter(id=>id!==undefined);
}
export const isHan=id=>cards[id]?.civilization==='华夏文明';
export const startsUnlocked=isActiveCard;
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const nearest=(a,targets)=>targets.reduce((pick,b)=>!pick||distance(a,b)<distance(a,pick)?b:pick,null);
export const arenas=[
 {name:'赤壁江渡',bridge:3,tower:3,depth:5.7,tip:'木桥正对箭塔，适合前排掩护弩手推进。'},
 {name:'玉门沙关',bridge:4.7,tower:3.7,depth:6.3,tip:'双桥分居外翼，换路支援距离较长。'},
 {name:'霜柱神殿',bridge:1.9,tower:3.7,depth:5.3,tip:'双桥靠近中轴，远程兵更容易支援邻桥。'}
];
export const lane=(g,x)=>x<0?-g.arena.bridge:g.arena.bridge;
const deck=(order=starterDeck,levels=[])=>({order:order.slice(),energy:6,unaffordableTime:0,hand:order.slice(0,4),queue:order.slice(4),levels});
export function battle(profile,arena=arenas[0]){
 const rivalPools=[
  ['关羽','赵云','连弩兵','凯撒','攻城槌','箭雨','连弩台','烈焰轰击'],
  ['铁木真','哲别','速不台','投石车','聚能塔','战地祭司','弓箭手','寒潮冲击'],
  ['朗纳尔','拉格莎','轻步兵','本多忠胜','织田信长','重骑兵','长枪兵','冰晶塔']
 ];
 const rival=rivalPools[Math.max(0,arenas.indexOf(arena))].map(name=>activeCards.find(c=>c.name===name).id);
 const buildings=[];
 for(const side of [1,-1])for(const x of [0,-arena.tower,arena.tower]){
 const core=x===0,hp=core?1450:620;
 buildings.push({side,x,z:side*(core?8:arena.depth),core,building:true,hp,max:hp,range:4.1,dmg:core?35:26,cd:0});
 }
 return {arena,buildings,units:[],pendingRain:[],plays:[],exchanges:[],engagements:new Map(),winds:[],events:[],teams:{1:deck(repairDeck(profile?.deck||starterDeck),profile?.levels),'-1':deck(rival)},time:120,elapsed:0,overtime:false,ai:1,result:null};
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
// A captured flank opens only the front half of the enemy bank-to-tower interval.
// Keep the friendly bank, river restrictions and opposing flank unchanged.
export function deploymentZones(g,side,id){
 const fixed=cards[id].stationary,xmax=fixed?5.92:6.38,zmax=fixed?9:9.42,bank=fixed?2.1:1.65;
 const zones=[{xmin:-xmax,xmax,zmin:side===1?bank:-zmax,zmax:side===1?zmax:-bank}];
 for(const tower of g.buildings){
  if(tower.side!==-side||tower.core||tower.hp>0)continue;
  const depth=bank+(Math.abs(tower.z)-bank)*0.5;
  zones.push({xmin:tower.x<0?-xmax:0,xmax:tower.x<0?0:xmax,zmin:side===1?-depth:bank,zmax:side===1?-bank:depth});
 }
 return zones;
}
const lightningDamage=[85,55,35];
export const spellRadii={34:2,35:2.2,36:2.2,37:2.4,38:2,[rainId]:2.8};
const spellMode=id=>cards[id]?.spell||({34:'fire',35:'slow',36:'heal',37:'haste',38:'shield',39:'push'})[id];
const allySpell=id=>['heal','haste','shield'].includes(spellMode(id));
export function spellTargets(g,side,id,p){
 const mode=spellMode(id),ally=allySpell(id);
 const pool=(mode==='fire'||mode==='rain')?[...g.units,...g.buildings]:g.units;
 const targets=pool.filter(u=>u.hp>0&&u.side===(ally?side:-side)&&distance(u,p)<=spellRadii[id]&&
  (mode==='heal'?!u.stationary&&u.hp<u.max:['haste','shield','push'].includes(mode)?!u.stationary:true));
 return mode==='shield'?targets.sort((a,b)=>distance(a,p)-distance(b,p)).slice(0,4):targets;
}
export function valid(g,side,id,p){
 if(!isActiveCard(id)||!p||!Number.isFinite(p.x)||!Number.isFinite(p.z))return false;
 if(spellRadii[id])return Math.abs(p.x)<=6.38&&Math.abs(p.z)<=9.42&&(id===rainId||spellTargets(g,side,id,p).length>0);
 if(id===4)return chain(g,side,p).length>0;
 if(id===5)return Math.abs(p.x-lane(g,p.x))<=1.22&&Math.abs(p.z)<=1.65;
 const fixed=cards[id].stationary;
 const zones=deploymentZones(g,side,id);
 if(g.units.some(u=>u.hp&&(fixed||u.stationary)&&distance(u,p)<(fixed&&u.stationary?1.12:.9)))return false;
 if(fixed&&g.buildings.some(b=>b.hp&&Math.abs(p.x-b.x)<(b.core?2.1:1.2)&&Math.abs(p.z-b.z)<(b.core?1.5:1.2)))return false;
 return Array.from({length:cards[id].count},(_,i)=>({x:p.x+((i-(cards[id].count-1)/2)*.54),z:p.z})).every(q=>
  zones.some(r=>q.x>=r.xmin&&q.x<=r.xmax&&q.z>=r.zmin&&q.z<=r.zmax)&&walkable(g,q));
}
const point=u=>({x:u.x,z:u.z});
const mounted=u=>['cavalry','mountedBow','chariot'].includes(u.role);
const mobile=u=>u.hp>0&&!u.building&&!u.stationary;
const nearAllies=(g,u,r)=>g.units.filter(v=>v.side===u.side&&mobile(v)&&distance(v,u)<=r);
function restore(g,u,amount,source=u){const n=Math.min(u.max-u.hp,Math.round(amount));if(n<=0)return;u.hp+=n;g.observeHeal?.(source.playIndex,u,n);g.events.push({kind:'heal',target:u,to:point(u),hp:u.hp,amount:n,side:u.side})}
// Group interacting deployments, counting a multi-unit card only once.
function trackExchange(g,source,target){
 const ids=[source?.playIndex??g.spellPlay,target.playIndex].filter(id=>id!=null);
 if(!ids.length)return;
 let group=g.engagements.get(ids[0])||new Set();
 for(const id of ids){
  const previous=g.engagements.get(id);
  if(previous&&previous!==group)for(const member of previous){group.add(member);g.engagements.set(member,group)}
  group.add(id);g.engagements.set(id,group);
 }
 if(group.defender===undefined)group.defender=Math.sign(target.z);
}
function finishExchanges(g){
 for(const group of new Set(g.engagements.values())){
  const sides=new Set(g.units.filter(u=>group.has(u.playIndex)).map(u=>u.side));
  if(sides.size===2)continue;
  const defender=group.defender;
  let attack=0,defense=0;
  for(const id of group){
   const play=g.plays[id];
   if(play.accounted)continue;
   if(play.side===defender)defense+=play.cost;else attack+=play.cost;
  }
  if(attack&&defense&&!sides.has(-defender)&&g.buildings.some(b=>b.side===defender&&b.core&&b.hp>0)){
   const plays=[...group].filter(id=>!g.plays[id].accounted);
   const survivors=g.units.filter(u=>group.has(u.playIndex)).map(u=>({id:u.id,hp:u.hp,side:u.side}));
   g.exchanges.push({time:g.elapsed,defender,attack,defense,net:attack-defense,plays,survivors});
   for(const id of plays)g.plays[id].accounted=true;
  }
  for(const id of group)g.engagements.delete(id);
 }
}
function strike(g,source,target,kind,power,from,delay,feedback=''){
 const blocked=Boolean(target.shield) && kind==='shot' && !source?.building;
 const modifiers=[];

 if(target.armor>0)modifiers.push(.8);
 if(mobile(target)&&nearAllies(g,target,2).some(v=>v.deployTime<=0&&v.ability==='formation'))modifiers.push(.85);
 if(target.ability==='wall'&&kind==='hit')modifiers.push(.75);
 if(target.ability==='bulwark'&&target.hp<target.max/2)modifiers.push(.75);
 if(!blocked&&target.ability==='parry'&&kind==='hit'){target.parryHits=(target.parryHits||0)+1;if(target.parryHits%3===0)modifiers.push(.5)}
 const incoming=Math.max(0,Math.round(power*Math.max(.55,modifiers.reduce((a,v)=>a*v,1))*(target.marked>0?1.15:1)));
 const damage=blocked?0:Math.min(incoming,target.hp);
 g.observeStrike?.({source,target,playIndex:source?.playIndex??g.spellPlay,kind,damage,overflow:blocked?0:incoming-damage,absorbed:blocked?incoming:0});
 if(blocked)target.shield=false;
 trackExchange(g,source,target);
 target.hp-=damage;
 if(target.role==='focus'&&kind==='bolt'&&source===null&&g.interrupting){target.lock=null;target.attackTarget=null;target.focusHits=0}
 const play=g.plays[source?.playIndex??g.spellPlay];
 if(play){
  if(target.building)play.towerDamage=(play.towerDamage||0)+damage;
  if(damage>0&&target.hp===0)play.kills=(play.kills||0)+1;
 }
 g.events.push({kind,source,target,from,to:point(target),side:-target.side,stage:source?.role==='focus'?(source.focusHits<=2?0:source.focusHits<=4?1:2):0,delay,damage,hp:target.hp,blocked,feedback});
 if(source&&damage>0&&target.hp===0&&!target.building&&!target.stationary&&source.hp>0){if(source.ability==='killHaste')source.killHaste=4;if(source.ability==='soul')restore(g,source,50*source.factor)}
}
export function play(g,side,slot,p){
 const team=g.teams[side],id=team.hand[slot],c=cards[id];
 if(g.result||!c||team.energy<c.cost||!valid(g,side,id,p))return false;
 const factor=1+((team.levels[id]||1)-1)*.08;
 g.plays.push({time:g.elapsed,side,id,level:team.levels[id]||1,cost:c.cost,...point(p)});
 team.energy-=c.cost;team.hand[slot]=team.queue.shift();team.queue.push(id);
 g.spellPlay=c.hp?null:g.plays.length-1;
 g.interrupting=id===4||spellMode(id)==='slow';
 if(id===4){let last={x:p.x-.5,z:p.z-1};chain(g,side,p).forEach((u,i)=>{strike(g,null,u,'bolt',Math.round(lightningDamage[i]*factor),last,i*.09);last=point(u)})}
 else if(id===5){const x=lane(g,p.x);g.winds=g.winds.filter(w=>w.side!==side||w.x!==x);g.winds.push({x,z:0,side,left:6*factor})}
 else if(id===rainId)g.pendingRain.push({...point(p),side,factor,playIndex:g.spellPlay,left:.6});
 else if(spellRadii[id]){
  const mode=spellMode(id),targets=spellTargets(g,side,id,p);
  g.events.push({kind:'spell',spell:id,to:point(p),radius:spellRadii[id]});
  for(const u of targets){
   if(mode==='heal'){const amount=Math.min(u.max-u.hp,Math.round(85*factor));u.hp+=amount;g.observeHeal?.(g.spellPlay,u,amount);g.events.push({kind:'heal',target:u,to:point(u),hp:u.hp,amount,side})}
   else if(mode==='haste')u.orderHaste=Math.max(u.orderHaste||0,4);
   else if(mode==='shield')u.shield=true;
   else{
    strike(g,null,u,'bolt',Math.round((mode==='fire'?(u.building?35:115):45)*factor),p,0);
    if(mode==='slow'&&!u.building)u.slow=Math.max(u.slow||0,2.5);
    if(mode==='push'&&!u.stationary&&u.hp){const dx=u.x-p.x,dz=u.z-p.z,d=Math.hypot(dx,dz);u.push={x:d?dx/d:0,z:d?dz/d:-side,left:u.id===6?.6:1.2}}
   }
  }
 }
 else for(let i=0;i<c.count;i++){const x=p.x+((i-(c.count-1)/2)*.54);g.units.push({...c,playIndex:g.plays.length-1,x,z:p.z,side,factor,deployTime:c.stationary ? .7 : .5,hp:Math.round(c.hp*factor),max:Math.round(c.hp*factor),dmg:Math.round(c.dmg*factor),cd:0,life:c.lifetime,lane:lane(g,p.x),used:false,shield:false,haste:0,attackCount:0,momentum:0,facing:{x:0,z:-side}})}
 g.spellPlay=null;g.interrupting=false;
 return true;
}
function enter(g,c){
 const {ability:skill,side}=c;
 c.shield ||= ['shield','wall','bulwark','tactics'].includes(skill);
 if(!['rally','raid','legion','tactics','cavalryRally','guardRiders','fortify','banner'].includes(skill))return;
 const radius=skill==='fortify'?1.8:skill==='raid'?2:2.5;
 let allies=nearAllies(g,c,radius);
 if(skill==='fortify')allies=[c,...allies.filter(v=>v!==c).sort((a,b)=>distance(a,c)-distance(b,c)).slice(0,3)];
 for(const u of allies){
  if(['rally','raid','tactics'].includes(skill))u.haste=Math.max(u.haste||0,skill==='raid'&&u===c?5:3);
  if(skill==='legion')u.armor=Math.max(u.armor||0,4);
  if(skill==='cavalryRally'&&mounted(u))u.rapid=Math.max(u.rapid||0,4);
  if(skill==='guardRiders'&&mounted(u)||skill==='fortify')u.shield=true;
  if(skill==='banner')u.banner=Math.max(u.banner||0,4);
 }
 g.events.push({kind:'haste',to:point(c)});
}
export function downwind(g,u){return (u.id===2||u.id===7)&&g.winds.some(w=>w.side===u.side&&distance(u,w)<=3)}
function slide(g,u,dx,dz){
 for(const [x,z] of [[dx,dz],[dx,0],[0,dz]])if((x||z)&&walkable(g,{x:u.x+x,z:u.z+z})){u.x+=x;u.z+=z;return true}return false;
}
function lineVictims(source,target,enemies,length,limit){
 const dx=target.x-source.x,dz=target.z-source.z,d=Math.hypot(dx,dz);
 if(d<.001)return [];
 return enemies.filter(v=>v!==target&&v.hp>0).map(v=>{
  const x=v.x-target.x,z=v.z-target.z;return {v,along:(x*dx+z*dz)/d,across:Math.abs(x*dz-z*dx)/d}
 }).filter(x=>x.along>0&&x.along<=length&&x.across<=.55).sort((a,b)=>a.along-b.along).slice(0,limit).map(x=>x.v);
}
function attack(g,u,target,enemies){
 const skill=u.ability,third=(u.attackCount=(u.attackCount||0)+1)%3===0;
 const enraged=(u.id===17||skill==='rage')&&u.hp<u.max/2;
 const interval=enraged?(u.id===17?.7:.75):u.interval||1;
 const beacon=mobile(u)&&g.units.some(v=>v.id===22&&v.side===u.side&&v.hp>0&&v.deployTime<=0&&distance(v,u)<=v.range);
 u.cd=interval*(u.killHaste>0||u.rapid>0?.75:u.banner>0||beacon?.8:1);
 const charge=(u.id===11||u.id===25||['charge','chase','siegeCharge'].includes(skill))&&!u.used;
 const siege=(u.id===14||u.id===31||skill==='siege')&&(target.building||target.stationary);
 const execute=(u.id===19||skill==='execute')&&!target.building&&target.hp<target.max/2;
 let multiplier=(charge||siege||execute)?2:1;
 if(execute)multiplier=1.7;
 if(charge&&(u.id===11||u.id===92))multiplier=1.8;
 if(charge&&skill==='chase')multiplier=1.5;
 if(charge&&skill==='siegeCharge')multiplier=(target.building||target.stationary)?2:1.6;
 if(skill==='wound'&&!target.building&&target.hp<target.max*.35)multiplier=2;
 if(skill==='sniper'&&distance(u,target)>=3.5)multiplier*=1.5;
 if(skill==='duel'){u.duelCount=u.duelTarget===target&&u.duelIdle<2?Math.min(3,(u.duelCount||0)+1):0;u.duelTarget=target;u.duelIdle=0;multiplier*=1+.2*u.duelCount}
 if(skill==='volley'&&third)multiplier*=1.5;
 if(skill==='dual'&&u.attackCount%2===0)multiplier*=1.5;
 const brace=(skill==='antiCav'||skill==='pike')&&mounted(target);
 const flank=u.id===8&&mobile(target)&&target.range>2;
 if(brace){multiplier*=1.7;target.slow=Math.max(target.slow||0,1.2)}
 if(flank)multiplier*=1.5;
 if(skill==='momentum'){multiplier*=1+Math.min(.6,(u.momentum||0)*.2);u.momentum=0}
 if(u.role==='focus'){
  u.focusHits++;
  multiplier=u.focusHits<=2?1:u.focusHits<=4?2:55/15;
 }
 const kind=u.role==='focus'?'beam':u.range>2?'shot':'hit',blocked=target.shield&&kind==='shot'&&!u.building;
 strike(g,u,target,kind,u.role==='focus'?Math.round(15*multiplier*u.factor):Math.round(multiplier*u.dmg),point(u),0,brace?'反骑':flank?'切后排':'');
 if(charge)u.used=true;
 if(!target.building&&!blocked&&target.hp>0){
  if(([15,30,33].includes(u.id)||skill==='slow'))target.slow=Math.max(target.slow||0,u.id===33?1.2:1.5);
  if(skill==='chase'&&charge&&!target.stationary)target.slow=Math.max(target.slow||0,2);
  if(skill==='mark'&&!target.stationary)target.marked=3;
 }
 let radius=u.id===10?1.45:(u.id===16||u.id===21)?1.5:([32].includes(u.id)||skill==='splash')?1.4:0,ratio=u.id===10?.75:u.id===21?.7:u.id===69?.6:.5;
 if(third&&['slam','storm','royal'].includes(skill)){radius=skill==='royal'?1.4:1.6;ratio=skill==='royal'?1:skill==='slam'?.8:.75}
 if(radius)for(const other of enemies)if(other!==target&&other.hp>0&&distance(other,target)<=radius){
  const guarded=other.shield&&kind==='shot'&&!u.building;
  strike(g,u,other,kind,Math.round(u.dmg*ratio),point(u),0,'溅射');
  if(skill==='storm'&&!guarded&&other.hp>0&&!other.stationary)other.slow=Math.max(other.slow||0,2);
 }
 if(skill==='pierce'||skill==='line')for(const v of lineVictims(u,target,enemies,skill==='pierce'?1.7:1.6,skill==='pierce'?1:2))strike(g,u,v,kind,Math.round(u.dmg*(skill==='pierce'?.7:.6)),point(u),0);
}
function siegeRoute(g,u,target){
 if(u.z*target.z>=0||Math.abs(u.z)<1.55)return {length:distance(u,target),bridge:u.lane};
 const routes=[-g.arena.bridge,g.arena.bridge].map(bridge=>{
  const bank=1.65*Math.sign(u.z);
  return {bridge,length:distance(u,{x:bridge,z:bank})+2*Math.abs(bank)+distance(target,{x:bridge,z:-bank})};
 });
 return routes.reduce((best,r)=>r.length<best.length?r:best);
}
function reach(u,v){return u.range+(v.building?(v.core?1.45:.66):0)}
function act(g,u,dt){
 if(u.core&&!u.awake){
  u.awake=u.hp<u.max||g.buildings.some(b=>b.side===u.side&&!b.core&&!b.hp);
  if(!u.awake)return;
 }
 if(u.deployTime>0){
  u.deployTime-=dt;
  if(u.deployTime>1e-9)return;
  u.deployTime=0;enter(g,u);
 }
 if(u.ability==='duel')u.duelIdle=(u.duelIdle||0)+dt;
 if(u.stationary){
  u.life-=dt;if(u.life<=0){u.hp=0;return}
  if(u.id===22)return;
 }
 u.cd-=dt;const enemies=g.units.filter(v=>v.hp>0&&v.side!==u.side);
 if(!u.building){
 u.slow=Math.max(0,(u.slow||0)-dt);
 u.haste=Math.max(0,(u.haste||0)-dt);
 for(const key of ['orderHaste','armor','marked','killHaste','rapid','banner'])u[key]=Math.max(0,(u[key]||0)-dt);
 if(u.push){let n=Math.min(u.push.left,dt*5);slide(g,u,u.push.x*n,u.push.z*n);u.push.left-=n;if(u.push.left<.001)u.push=null;return}
 if(u.id===0&&!u.used){
 const hits=enemies.filter(v=>{let d=distance(u,v);return !v.stationary&&d<=2&&((v.x-u.x)*u.facing.x+(v.z-u.z)*u.facing.z)>=d*.5});
 if(hits.length){u.used=true;g.events.push({kind:'roar',to:point(u)});for(const v of hits){const d=distance(u,v)||1;v.push={x:(v.x-u.x)/d,z:(v.z-u.z)/d,left:v.id===6?.6:1.2}}}
 }
 }
 if(['heal','groupHeal'].includes(u.ability)&&u.cd<=0){
  const allies=g.units.filter(v=>v!==u&&!v.stationary&&v.side===u.side&&v.hp>0&&v.hp<v.max&&distance(u,v)<=2.8).sort((a,b)=>distance(u,a)-distance(u,b)).slice(0,u.ability==='groupHeal'?2:1);
  if(allies.length){for(const ally of allies)restore(g,ally,(u.ability==='groupHeal'?28:32)*u.factor,u);u.cd=u.interval;return}
 }
 let targets=(u.building||u.stationary)?enemies:enemies.concat(g.buildings.filter(v=>v.side!==u.side&&v.hp>0));
 if(u.structuresOnly){
  const buildings=targets.filter(v=>v.building||v.stationary);
  const routes=buildings.map(target=>({target,...siegeRoute(g,u,target)})).sort((a,b)=>a.length-b.length);
  const best=routes[0],current=routes.find(r=>r.target===u.lock);
  if(!current||distance(u,u.lock)>reach(u,u.lock)&&best.length+.65<current.length)u.lock=best?.target;
  if(u.lock&&u.side*u.z>1.65)u.lane=siegeRoute(g,u,u.lock).bridge;
  targets=u.lock?[u.lock]:[];
 }
 if(u.role==='focus'){
  const nearby=enemies.filter(v=>!v.stationary&&distance(u,v)<=u.range);
  if(!nearby.includes(u.lock)){u.lock=nearest(u,nearby);u.focusHits=0}
  targets=u.lock?[u.lock]:[];
 }
 const inRange=v=>distance(u,v)<=reach(u,v);
 const sameBank=v=>v.z*u.z>0&&Math.abs(v.z)>1.55&&Math.abs(u.z)>1.55;
 const ordinary=mobile(u)&&!u.structuresOnly;
 if(ordinary){
  u.scan=(u.scan||0)-dt;
  if(u.lock&&(u.lock.hp<=0||distance(u,u.lock)>Math.max(3.6,reach(u,u.lock)+.4)||!sameBank(u.lock)&&!inRange(u.lock))){u.lock=null;u.scan=0}
  if(u.scan<=0){
   u.scan=.15;
   if(!u.lock)u.lock=nearest(u,targets.filter(inRange))||nearest(u,enemies.filter(v=>mobile(v)&&sameBank(v)&&distance(u,v)<=3));
  }
 }
 const enemy=ordinary||u.structuresOnly||u.role==='focus'?(u.lock&&inRange(u.lock)?u.lock:null):nearest(u,targets.filter(inRange));
 if(enemy){
  if(u.stationary)u.facing={x:enemy.x-u.x,z:enemy.z-u.z};
  if(!u.building&&u.attackTarget!==enemy){
   u.attackTarget=enemy;u.cd=Math.max(u.cd,u.structuresOnly?.45:u.range>2?.35:.25);
   if(u.duelTarget!==enemy)u.duelTarget=null;
  }
  if(u.cd<=1e-9)attack(g,u,enemy,enemies);
  return;
 }
 u.attackTarget=null;
 if(u.building||u.stationary)return;
 let dest;
 if(ordinary&&u.lock)dest=u.lock;
 else if(u.structuresOnly&&u.lock&&u.lock.z*u.side>1.55&&u.z*u.side>1.55)dest=u.lock;
 else if(u.z*u.side>=-1.6){const aligned=Math.abs(u.x-u.lane)<.12;dest={x:u.lane,z:u.side*(aligned||u.z*u.side<1.58?-1.75:1.7)}}
 else dest=u.structuresOnly?u.lock:nearest(u,targets.filter(v=>v.building));
 if(!dest)return;
 const command=mounted(u)&&nearAllies(g,u,2.5).some(v=>v.deployTime<=0&&v.ability==='mountedCommand');
 const d=distance(u,dest)||1,k=Math.min(d,u.speed*(u.haste>0?1.35:u.orderHaste>0?1.3:command?1.2:1)*(u.slow>0?.65:1)*dt)/d,dx=(dest.x-u.x)*k,dz=(dest.z-u.z)*k;
 const old=u.z,oldX=u.x;
 if(!slide(g,u,dx,dz)){
  u.stuck=(u.stuck||0)+dt;
  for(const angle of [Math.PI/4,-Math.PI/4,Math.PI/2,-Math.PI/2]){
   if(slide(g,u,dx*Math.cos(angle)-dz*Math.sin(angle),dz*Math.cos(angle)+dx*Math.sin(angle)))break;
  }
  if(u.stuck>=.6){u.lock=null;u.scan=0;u.stuck=0}
 }else u.stuck=0;
 if(u.ability==='momentum')u.momentum=Math.min(3,(u.momentum||0)+Math.hypot(u.x-oldX,u.z-old));
 if(dx||dz){const n=Math.hypot(dx,dz);u.facing={x:dx/n,z:dz/n}}
 if(u.id===3&&!u.used&&old*u.side>=0&&u.z*u.side<0){u.used=true;for(const v of g.units)if(v.hp&&v.side===u.side&&distance(u,v)<=2.5)v.haste=Math.max(v.haste||0,3);g.events.push({kind:'haste',to:point(u)})}
}
export function decide(g,s=-1){
 const t=g.teams[s],foes=g.units.filter(u=>u.side===-s&&u.hp),allies=g.units.filter(u=>u.side===s&&u.hp),city=g.buildings.find(b=>b.core&&b.side===s);
 const threat=nearest(city,foes),urgent=threat&&distance(city,threat)<=4.1;
 function use(id,p,reserve=0){const slot=t.hand.indexOf(id);return slot>=0&&t.energy>=cards[id].cost+reserve&&play(g,s,slot,p)}
 for(const u of foes){if(chain(g,s,u).filter((v,i)=>v.hp<=Math.round(lightningDamage[i]*(1+((t.levels[4]||1)-1)*.08))).length>=2&&use(4,u))return}
 for(const id of t.hand.filter(id=>spellRadii[id])){
  const candidates=allySpell(id)?allies:foes;
  for(const u of candidates)if((spellTargets(g,s,id,u).length>=2||urgent&&!allySpell(id))&&use(id,u))return;
 }
 const pressure=x=>foes.filter(u=>u.lane===x).length;
 const right=g.arena.bridge,left=-right;
 const defended=urgent?lane(g,threat.x):pressure(left)>pressure(right)?left:right;
 const deploy=(x,z=-3.8)=>({x,z:-s*z});
 if(urgent){for(const id of t.hand.filter(id=>cards[id].hp))if(use(id,deploy(defended,-g.arena.depth-.95)))return;if(use(4,threat))return}
 for(const u of allies){if(u.z*s<0&&u.range<2){for(const id of t.hand.filter(id=>cards[id].range>2))if(use(id,deploy(u.lane),2))return}
 if(u.range>2&&Math.abs(u.z)<2.8&&foes.some(v=>distance(u,v)<4.4)&&!downwind(g,u)&&use(5,deploy(u.lane,0),2))return}
 if(pressure(defended)>=2&&!pressure(-defended)&&use(3,deploy(-defended),2))return;
 // When a lane is already screened, pressure the open bridge with a mobile win condition.
 if(!urgent&&pressure(defended)>pressure(-defended)&&allies.some(u=>u.lane===defended&&u.hp>0)){
  for(const id of t.hand){
   if((cards[id].structuresOnly||mounted(cards[id]))&&use(id,deploy(-defended,-2.4)))return;
  }
 }
 const x=foes.length?defended:(Math.floor(g.time/9)%2?right:left);
 for(const id of [...new Set([6,0,1,3,7,2,...t.hand.filter(id=>cards[id].hp)])])if(use(id,deploy(x),2))return;
}
function separateUnits(g,dt){
 const live=g.units.filter(u=>u.hp>0);
 for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){
  const a=live[i],b=live[j],gap=distance(a,b);
  const spacing=(a.stationary||b.stationary) ? .78 : .46;
  if(gap>=spacing||a.stationary&&b.stationary)continue;
  const shift=Math.min(spacing-gap,dt*3)/(a.stationary||b.stationary?1:2);
  const dx=gap?(a.x-b.x)/gap:1,dz=gap?(a.z-b.z)/gap:0;
  if(!a.stationary)slide(g,a,dx*shift,dz*shift);
  if(!b.stationary)slide(g,b,-dx*shift,-dz*shift);
 }
}
export function step(g,dt){
 if(g.result)return;
 g.elapsed+=dt;
 g.time=Math.max(0,g.time-dt);for(const t of Object.values(g.teams)){
  t.energy=Math.min(10,t.energy+dt*.74*(g.overtime?2:1));
  if(t.hand.every(id=>cards[id].cost>t.energy))t.unaffordableTime+=dt;
 }
 g.ai-=dt;if(g.ai<=0){decide(g);g.ai+=1}
 for(const w of g.winds)w.left-=dt;g.winds=g.winds.filter(w=>w.left>0);
 for(const rain of g.pendingRain){
  rain.left-=dt;
  if(rain.left>1e-9)continue;
  g.events.push({kind:'spell',spell:rainId,to:point(rain),radius:spellRadii[rainId]});
  g.spellPlay=rain.playIndex;
  for(const target of spellTargets(g,rain.side,rainId,rain)){
   strike(g,null,target,'arrow',Math.round((target.building?15:60)*rain.factor),rain,0);
  }
 }
 g.spellPlay=null;
 g.pendingRain=g.pendingRain.filter(r=>r.left>1e-9);
 for(const u of [...g.buildings,...g.units])if(u.hp>0)act(g,u,dt);
 separateUnits(g,dt);
 g.units=g.units.filter(u=>u.hp>0);
 finishExchanges(g);
 const dead=g.buildings.filter(b=>b.core&&!b.hp);
 if(!dead.length&&!g.overtime&&g.time>1e-8)return;
 const standing=side=>g.buildings.filter(b=>b.side===side&&b.hp>0).length;
 const lead=Math.sign(standing(1)-standing(-1));
 if(!dead.length&&!lead){
  if(g.time>1e-8)return;
  if(!g.overtime){g.overtime=true;g.time=60;return}
 }
 const total=side=>g.buildings.filter(b=>b.side===side).reduce((sum,b)=>sum+b.hp,0);
 const own=total(1),foe=total(-1);
 const winner=dead.length===2?0:dead.length?-dead[0].side:lead||Math.sign(own-foe);
 const reason=dead.length?'城池陷落':lead?(g.overtime?'加时破塔':'常规时间结束 · 塔数领先'):'加时结束 · 比较城塔总生命';
 g.result={own,foe,winner,reason};
}

export function cardArtStyle(id){
 return isActiveCard(id)?'background-image:url(./card-art/'+id+'.webp);background-size:cover;background-position:center':'';
}
export const civilizationColors={'华夏文明':'#b66d50','希腊文明':'#517c9e','罗马文明':'#a44a42','维京文明':'#6d8791','埃及文明':'#ba9350','蒙古文明':'#67866d','日本文明':'#9d5262','欧洲文明':'#636d9a'};
