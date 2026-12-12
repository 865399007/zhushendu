// Stable IDs are used by saved decks, battle abilities and portrait filenames.
export const activeCards=[
  {"id": 0, "name": "曹操", "title": "魏武军令", "cost": 5, "hp": 300, "dmg": 30, "interval": 1.5, "range": 3.6, "speed": 1.05, "role": "staff", "ability": "edict", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "部署时，以自身为中心2.5格内最多3名友方移动单位获得15%减伤，持续3秒；不与其他减伤光环叠加。"},
  { id: 1, name: "轻步兵", title: "轻装小队", desc: "总生命208，DPS50.5；单次低伤害。箭雨60清除同级4人；寒潮45不秒。", cost: 2, hp: 52, dmg: 12, range: 1, speed: 1.55, count: 4, stationary: false, civilization: null, role: "sword", ability: "", interval: 0.95, troop: true },
  { id: 2, name: "连弩兵", title: "双人连弩", desc: "双人DPS约43.1；射程3.2短于弓箭手；箭雨后各剩5。", cost: 3, hp: 65, dmg: 14, range: 3.2, speed: 1.35, count: 2, stationary: false, civilization: null, role: "crossbow", ability: "", interval: 0.65, troop: true },
  {"id": 3, "name": "夏侯惇", "title": "拔矢啖睛", "cost": 4, "hp": 320, "dmg": 36, "interval": 1.05, "range": 1.15, "speed": 1.4, "role": "sword", "ability": "lastStand", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "生命首次降至50%以下时，获得20%减伤，持续3秒；每次部署仅触发一次。"},
  { id: 4, name: "连锁雷霆", title: "一次性技能", desc: "伤害85/55/35；跳距2.2。最多3目标；打断聚能塔，无法跳常驻城塔。", cost: 3, hp: undefined, dmg: undefined, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  {"id": 6, "name": "张辽", "title": "威震逍遥津", "cost": 5, "hp": 310, "dmg": 42, "interval": 1.15, "range": 1.25, "speed": 2.0, "role": "cavalry", "ability": "shockCharge", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "首次攻击造成1.7倍伤害，并使目标减速30%，持续1.5秒；首击后不再触发。"},
  { id: 8, name: "轻骑兵", title: "疾驰突袭", desc: "对远程移动单位造成150%伤害；遭枪兵拦截时容易被集火。", cost: 3, hp: 175, dmg: 27, range: 1, speed: 2.3, count: 1, stationary: false, civilization: null, role: "cavalry", ability: "", interval: 1, troop: true },
  {"id": 10, "name": "许褚", "title": "虎痴", "cost": 5, "hp": 470, "dmg": 39, "interval": 1.25, "range": 1.15, "speed": 0.95, "role": "shield", "ability": "ironBody", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "每次部署的前3次受击各减免20%伤害；法术伤害不减免。"},
  {"id": 11, "name": "典韦", "title": "古之恶来", "cost": 4, "hp": 350, "dmg": 38, "interval": 1.05, "range": 1.0, "speed": 1.2, "role": "axe", "ability": "retaliate", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "每承受第3次近战普攻，对攻击者反弹相当于自身基础攻击伤害的60%；不反弹法术与远程攻击。"},
  {"id": 12, "name": "徐晃", "title": "长驱直入", "cost": 4, "hp": 280, "dmg": 34, "interval": 1.2, "range": 1.65, "speed": 1.25, "role": "spear", "ability": "singleLine", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "攻击目标后，对其身后直线1.5格内最多1名敌军造成基础伤害的55%。"},
  {"id": 17, "name": "张郃", "title": "巧变破阵", "cost": 4, "hp": 255, "dmg": 31, "interval": 1.0, "range": 1.2, "speed": 1.8, "role": "cavalry", "ability": "hunter", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "攻击射程大于2格的移动单位时造成135%伤害；对建筑与近战单位不加成。"},
  { id: 20, name: "连弩台", title: "固定建筑", desc: "间隔0.65、射程4.2。避免低费建筑长期压制。", cost: 3, hp: 225, dmg: 20, range: 4.2, speed: 0, count: 1, stationary: true, civilization: null, lifetime: 26, interval: 0.65 },
  { id: 21, name: "霹雳炮台", title: "固定建筑", desc: "1.5格溅射70%；群体防守，怕分散或重型单体。", cost: 4, hp: 260, dmg: 50, range: 4, speed: 0, count: 1, stationary: true, civilization: null, interval: 1.8, lifetime: 25 },
  { id: 22, name: "烽火台", title: "支援建筑", desc: "攻击间隔-20%；与其他攻速效果取最大。", cost: 2, hp: 150, dmg: 0, range: 2.8, speed: 0, count: 1, stationary: true, civilization: null, lifetime: 20, interval: 1 },
  {"id": 28, "name": "乐进", "title": "先登陷阵", "cost": 3, "hp": 220, "dmg": 27, "interval": 0.95, "range": 1.0, "speed": 1.7, "role": "sword", "ability": "victoryRush", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "击杀敌方移动单位后，攻击间隔缩短20%，持续2.5秒；不叠加，刷新持续时间。"},
  { id: 33, name: "冰晶塔", title: "寒冰机关", desc: "减速35%持续1.2秒；控制，降低直接输出。", cost: 3, hp: 210, dmg: 17, range: 4, speed: 0, count: 1, stationary: true, civilization: null, lifetime: 24, interval: 1.1 },
  { id: 34, name: "烈焰轰击", title: "一次性技能", desc: "兵/部署建筑115；城塔35；半径2。能清低血弓弩；黄忠135生命存活20。", cost: 4, hp: undefined, dmg: undefined, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  { id: 35, name: "寒潮冲击", title: "一次性技能", desc: "伤害45；减速35%持续2.5秒；半径2.2。打断聚能塔；不能清同级满血轻步兵。", cost: 3, hp: undefined, dmg: 45, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  { id: 36, name: "回春术", title: "一次性技能", desc: "治疗85；半径2.2。仅友方移动单位，不治疗建筑；不超过最大生命。", cost: 3, hp: undefined, dmg: undefined, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  { id: 37, name: "战争号令", title: "一次性技能", desc: "移速+30%；4秒；半径2.4。同类移速效果取最大，不能与骑兵光环乘叠。", cost: 2, hp: undefined, dmg: undefined, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  { id: 38, name: "护盾庇护", title: "一次性技能", desc: "半径2.0；最多选择最近4人。每人1层远程盾，已有盾不叠；城塔/法术/光束不格挡。", cost: 2, hp: undefined, dmg: undefined, range: undefined, speed: undefined, count: 1, stationary: false, civilization: null },
  {"id": 51, "name": "曹仁", "title": "坚壁拒守", "cost": 5, "hp": 420, "dmg": 32, "interval": 1.2, "range": 1.2, "speed": 1.05, "role": "shield", "ability": "fortress", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "部署后首次抵消1次敌方远程普攻；生命高于50%时受到近战伤害降低15%。"},
  {"id": 56, "name": "曹洪", "title": "虎骑先登", "cost": 4, "hp": 275, "dmg": 34, "interval": 1.1, "range": 1.25, "speed": 1.75, "role": "cavalry", "ability": "scoutCharge", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "首次攻击造成1.6倍伤害；若目标为远程移动单位，额外减速20%，持续1秒。"},
  {"id": 57, "name": "荀彧", "title": "王佐之才", "cost": 4, "hp": 210, "dmg": 18, "interval": 1.6, "range": 3.4, "speed": 1.05, "role": "staff", "ability": "inspire", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "部署时使2.5格内最多3名友方移动单位攻击间隔缩短12%，持续3秒；与烽火台、其他攻速增益取最高值，不叠加。"},
  {"id": 58, "name": "郭嘉", "title": "十胜伏策", "cost": 4, "hp": 190, "dmg": 24, "interval": 1.5, "range": 4.0, "speed": 1.05, "role": "staff", "ability": "runeTrap", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "攻击移动敌军时，在其前方一格布下伏符（冷却7秒），持续5秒。首个踏入的敌军受到36点雷击并停顿0.7秒。"},
  { name: "盾甲兵", title: "盾墙", cost: 3, hp: 125, dmg: 18, range: 1.2, speed: 1.1, role: "shield", ability: "shield", interval: 1.15, count: 2, civilization: null, stationary: false, desc: "各1次远程格挡；全队总生命250；防射手但怕重击。", id: 59, troop: true },
  {"id": 63, "name": "司马懿", "title": "鹰视狼顾", "cost": 5, "hp": 220, "dmg": 30, "interval": 1.6, "range": 4.1, "speed": 1.0, "role": "staff", "ability": "frostBurst", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "每第3次攻击在目标周围1.3格造成50%溅射，并使受溅射的移动单位减速25%，持续1.2秒。"},
  {"id": 64, "name": "甄姬", "title": "洛水清歌", "cost": 4, "hp": 220, "dmg": 16, "interval": 1.6, "range": 3.2, "speed": 1.0, "role": "staff", "ability": "twinHeal", "count": 1, "stationary": false, "hero": true, "civilization": "魏", "desc": "每1.8秒治疗范围2.8格内生命比例最低的2名友军，每人恢复24生命；治疗优先于攻击，不治疗建筑。"},
  {"id": 65, "name": "刘备", "title": "仁德之主", "cost": 4, "hp": 300, "dmg": 27, "interval": 1.1, "range": 1.2, "speed": 1.35, "role": "shield", "ability": "benevolence", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "部署时为自身及最近2名友方移动单位提供1层远程普攻护盾；护盾不抵挡法术、光束或城塔攻击。"},
  {"id": 69, "name": "关羽", "title": "青龙偃月", "cost": 5, "hp": 340, "dmg": 44, "interval": 1.0, "range": 1.25, "speed": 1.35, "role": "axe", "ability": "sweep", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "普攻对目标周围1.4格其他敌军造成基础伤害的65%；溅射不再触发二次溅射。"},
  {"id": 70, "name": "张飞", "title": "燕人咆哮", "cost": 4, "hp": 320, "dmg": 34, "interval": 1.0, "range": 1.0, "speed": 1.4, "role": "spear", "ability": "roar", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "部署后首次接敌时，对正前方2格扇区内最多2名移动敌军造成短击退；每次部署仅触发一次。"},
  { name: "战地祭司", title: "战地救护", cost: 3, hp: 135, dmg: 12, range: 3, speed: 1.1, role: "staff", ability: "heal", interval: 1.5, count: 1, civilization: null, stationary: false, desc: "每1.5秒治疗32；最近受伤友军，不能治疗自己或任何建筑。", id: 73, troop: true },
  { name: "弓箭手", title: "弓箭齐射", cost: 3, hp: 80, dmg: 16, range: 3.8, speed: 1.35, role: "bow", ability: "", interval: 0.95, count: 2, civilization: null, stationary: false, desc: "双人DPS约33.7；箭雨后各剩20，烈焰轰击可清除。", id: 74, troop: true },
  {"id": 75, "name": "赵云", "title": "龙胆银枪", "cost": 4, "hp": 250, "dmg": 33, "interval": 1.0, "range": 1.2, "speed": 2.05, "role": "cavalry", "ability": "spearCharge", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "首次攻击造成1.8倍伤害；首击后不再触发。"},
  {"id": 76, "name": "诸葛亮", "title": "八阵奇谋", "cost": 5, "hp": 205, "dmg": 26, "interval": 1.55, "range": 4.2, "speed": 1.0, "role": "staff", "ability": "formationSlow", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "每第3次命中使目标周围1.2格内移动敌军减速25%，持续1.5秒；不造成额外溅射伤害。"},
  {"id": 81, "name": "黄忠", "title": "百步穿杨", "cost": 4, "hp": 145, "dmg": 38, "interval": 1.55, "range": 4.5, "speed": 1.15, "role": "bow", "ability": "sniper", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "攻击距离达到3.5格时造成150%伤害；射程4.5格。"},
  {"id": 82, "name": "马超", "title": "西凉铁骑", "cost": 5, "hp": 330, "dmg": 40, "interval": 1.15, "range": 1.25, "speed": 2.0, "role": "cavalry", "ability": "westCharge", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "首次攻击造成1.7倍伤害；若目标为远程移动单位，首击后额外减速25%，持续1.2秒。"},
  {"id": 83, "name": "魏延", "title": "子午奇袭", "cost": 4, "hp": 295, "dmg": 35, "interval": 1.05, "range": 1.2, "speed": 1.55, "role": "sword", "ability": "desperate", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "生命首次低于40%时，攻击间隔缩短20%，持续3秒；每次部署触发一次。"},
  { name: "长枪兵", title: "拒马枪阵", cost: 3, hp: 115, dmg: 19, range: 1.65, speed: 1.3, role: "spear", ability: "pike", interval: 1.1, count: 2, civilization: null, stationary: false, desc: "对骑兵造成170%伤害并减速35%，持续1.2秒。双人枪阵怕范围攻击。", id: 85, troop: true },
  {"id": 88, "name": "姜维", "title": "麒麟破阵", "cost": 4, "hp": 275, "dmg": 34, "interval": 1.1, "range": 1.55, "speed": 1.35, "role": "spear", "ability": "doubleLine", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "攻击目标后，对其身后直线1.5格内最多2名敌军造成基础伤害的55%。"},
  {"id": 89, "name": "黄月英", "title": "木甲代阵", "cost": 4, "hp": 205, "dmg": 22, "interval": 1.45, "range": 3.6, "speed": 1.0, "role": "crossbow", "ability": "woodGuard", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "部署时在身前组装一具木甲傀儡，拥有120生命，每1.4秒挥臂造成16点伤害，可独立推进并承伤。"},
  {"id": 90, "name": "法正", "title": "奇谋善断", "cost": 4, "hp": 200, "dmg": 20, "interval": 1.5, "range": 3.6, "speed": 1.0, "role": "staff", "ability": "weaken", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "每第3次命中降低目标15%减伤效果，持续2秒；不增加目标受到的基础伤害，不可叠加。"},
  {"id": 91, "name": "王平", "title": "汉中屏障", "cost": 3, "hp": 250, "dmg": 24, "interval": 1.3, "range": 3.2, "speed": 1.1, "role": "bow", "ability": "homeGuard", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "部署在己方半场时，首次受到的敌方移动单位普攻伤害降低35%；离开己方半场后不再获得该效果。"},
  { name: "重骑兵", title: "重甲冲锋", cost: 5, hp: 340, dmg: 41, range: 1.3, speed: 1.75, role: "cavalry", ability: "charge", interval: 1.3, count: 1, civilization: null, stationary: false, desc: "首击1.8倍；承伤推进，怕长枪兵与聚能塔。", id: 92, troop: true },
  {"id": 96, "name": "马岱", "title": "伏兵斩将", "cost": 3, "hp": 225, "dmg": 29, "interval": 1.0, "range": 1.2, "speed": 1.65, "role": "cavalry", "ability": "ambush", "count": 1, "stationary": false, "hero": true, "civilization": "蜀", "desc": "首次攻击生命低于50%的敌方移动单位时造成1.6倍伤害；对满血单位不加成。"},
  {"id": 97, "name": "孙权", "title": "江东统御", "cost": 5, "hp": 300, "dmg": 28, "interval": 1.5, "range": 3.5, "speed": 1.1, "role": "staff", "ability": "command", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "部署时使最近3名友方移动单位移速提高20%，持续3秒；不与其他移速增益叠加。"},
  {"id": 98, "name": "周瑜", "title": "赤壁火线", "cost": 5, "hp": 220, "dmg": 38, "interval": 1.5, "range": 4.0, "speed": 1.0, "role": "staff", "ability": "fireLine", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "每第3次攻击在目标脚下横铺3格火线，预警0.8秒后每秒对线内敌军造成20点伤害，共3次。常驻城塔免疫。"},
  {"id": 99, "name": "陆逊", "title": "火烧连营", "cost": 4, "hp": 205, "dmg": 27, "interval": 1.45, "range": 3.8, "speed": 1.05, "role": "staff", "ability": "burn", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "每第3次命中附加30点灼烧总伤害，分2秒结算；同一目标灼烧不叠层，只刷新。"},
  {"id": 100, "name": "吕蒙", "title": "白衣渡江", "cost": 4, "hp": 260, "dmg": 34, "interval": 1.0, "range": 1.2, "speed": 1.55, "role": "sword", "ability": "thirdAmbush", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "首次攻击远程移动单位造成1.6倍伤害；攻击近战单位和建筑不加成。"},
  {"id": 101, "name": "太史慈", "title": "神亭酣战", "cost": 4, "hp": 220, "dmg": 35, "interval": 1.35, "range": 4.2, "speed": 1.15, "role": "bow", "ability": "repeatArrow", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "每第3次攻击追加一次基础伤害50%的副箭，优先射向原目标；不额外触发其他技能。"},
  {"id": 102, "name": "甘宁", "title": "锦帆夜袭", "cost": 4, "hp": 250, "dmg": 36, "interval": 1.1, "range": 1.25, "speed": 1.85, "role": "cavalry", "ability": "raider", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "首次攻击造成1.6倍伤害；击杀敌方移动单位后，攻击间隔缩短15%，持续2.5秒，不叠加。"},
  {"id": 103, "name": "周泰", "title": "不屈护主", "cost": 5, "hp": 450, "dmg": 32, "interval": 1.2, "range": 1.2, "speed": 1.0, "role": "shield", "ability": "unyielding", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "生命低于50%时受到伤害降低20%，持续至被击败；减伤不与其他效果相乘，统一受总减伤上限约束。"},
  {"id": 104, "name": "黄盖", "title": "苦肉诈降", "cost": 4, "hp": 320, "dmg": 36, "interval": 1.15, "range": 1.15, "speed": 1.0, "role": "shield", "ability": "lastBlast", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "被击败时对周围1.5格敌方移动单位造成80点伤害；不伤害建筑，不触发友军。"},
  {"id": 105, "name": "凌统", "title": "国士之风", "cost": 3, "hp": 220, "dmg": 27, "interval": 0.9, "range": 1.0, "speed": 1.75, "role": "sword", "ability": "quickCombo", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "每第2次攻击造成135%伤害；不附带范围效果。"},
  {"id": 106, "name": "孙尚香", "title": "弓腰姬", "cost": 4, "hp": 185, "dmg": 29, "interval": 1.25, "range": 3.8, "speed": 1.55, "role": "bow", "ability": "kite", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "每次攻击后向己方方向后撤0.35格；若后方无可行走空间则不触发；攻击间隔不变。"},
  {"id": 107, "name": "鲁肃", "title": "榻上策", "cost": 4, "hp": 230, "dmg": 16, "interval": 1.6, "range": 3.0, "speed": 1.0, "role": "staff", "ability": "fieldHeal", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "每1.8秒治疗最近的1名受伤友方移动单位30生命；优先治疗生命比例最低目标，不治疗自身与建筑。"},
  {"id": 108, "name": "丁奉", "title": "雪中奋短兵", "cost": 4, "hp": 300, "dmg": 34, "interval": 1.15, "range": 1.65, "speed": 1.1, "role": "spear", "ability": "shortPike", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "攻击骑乘单位造成160%伤害并减速25%，持续1秒；对非骑乘单位为普通伤害。"},
  {"id": 109, "name": "程普", "title": "江表老将", "cost": 4, "hp": 330, "dmg": 30, "interval": 1.15, "range": 1.5, "speed": 1.0, "role": "spear", "ability": "veteran", "count": 1, "stationary": false, "hero": true, "civilization": "吴", "desc": "部署后自身获得1层远程普攻格挡；在己方半场时受到伤害降低10%。"},
  { name: "攻城槌", title: "重型攻城", cost: 4, hp: 341, dmg: 90, range: 1.1, speed: 0.95, interval: 1.8, troop: true, structuresOnly: true, role: "ram", desc: "仅攻击建筑，移速0.95；明确标记为非骑兵，不触发反骑倍率；中置建筑牵引。", id: 110, civilization: null, count: 1 },
  { name: "投石车", title: "远程攻城", cost: 5, hp: 210, dmg: 70, range: 5.8, speed: 0.75, interval: 2.2, troop: true, structuresOnly: true, role: "catapult", desc: "仅攻击建筑；移速0.75；降低跨河无风险消耗能力，侧翼突袭可解。", id: 111, civilization: null, count: 1 },
  { name: "聚能塔", title: "持续锁定", cost: 5, hp: 280, dmg: 15, range: 4.2, speed: 0, interval: 0.7, stationary: true, role: "focus", desc: "伤害15/30/55；前2/中2/后续；离射程、换目标、雷霆/寒潮打断即清零。", id: 112, civilization: null, count: 1, lifetime: 25 },
  { name: "箭雨", title: "延迟清场", cost: 2, spell: "rain", desc: "伤害60、城塔15、半径2.8、延迟0.6秒。清52血轻步兵，不清65血弩兵、80血弓手；不格挡。", id: 113, civilization: null, count: 1 }
];
const rarityGroups={
 common:[1,2,8,20,22,36,59,74,85,110,113],
 rare:[17,21,28,34,35,37,38,56,73,91,92,96,103,104,105,108,109,111],
 epic:[3,4,6,10,11,12,33,51,57,58,64,70,81,82,83,88,89,90,99,100,101,102,106,107,112],
 legendary:[0,63,65,69,75,76,97,98]
};
export const rarityName={common:'普通',rare:'稀有',epic:'史诗',legendary:'传说'};
// Signature orders supplement each hero's original combat technique.
const orders={
 0:['虎卫随军','enter','guard'],3:['独目怒喝','wound','repel'],6:['突阵夺旗','first','disarm'],
 10:['虎痴擒将','first','pull'],11:['双戟封门','wound','storm'],12:['断后斧','third','repel'],
 17:['巧变夺隙','first','flank'],28:['先登破垒','first','breach'],51:['八门金锁','wound','ward'],
 56:['白鹄接应','wound','retreat'],57:['王佐护策','enter','ward'],63:['冢虎寒狱','third','frozen'],
 64:['洛水涤尘','heal','cleanse'],65:['仁德济危','wound','rescue'],69:['偃月迎锋','third','parry'],
 70:['长坂断桥','first','repel'],75:['七进七出','first','pierceDash'],76:['八阵归心','third','gather'],
 81:['定军穿云','third','snipe'],82:['铁骑踏阵','first','storm'],83:['绝境奋刀','wound','storm'],
 88:['麒麟交锋','third','crossSpear'],90:['奇谋封策','third','silenced'],91:['无当穿林','third','snipe'],
 96:['伏骑淬刃','first','poison'],97:['江东督阵','enter','rally'],99:['引火连营','third','spread'],
 100:['白衣断弦','first','disarm'],101:['双矢定弦','third','pin'],102:['锦帆飞索','first','pull'],
 103:['舍身截击','cover','bodyguard'],104:['苦肉火船','wound','fireCart'],105:['旋刃开道','third','storm'],
 106:['枭姬追矢','third','pursuit'],107:['阵前劝降','parley','convert'],108:['短兵破骑','first','pin'],
 109:['铁壁护阵','enter','ward']
};
// Seconds between signature orders. Each deployed hero owns its own timer.
const orderCooldown={0:12,3:7,6:6,10:6,11:7,17:6,28:12,51:8,56:8,57:12,65:12,70:7,75:6,82:7,83:12,96:6,97:12,100:12,102:6,104:10,107:16,108:7,109:8};
const triggers={cover:'每4秒最多一次，',parley:'成功后冷却16秒，',enter:'入场时',first:'普攻时',third:'每第3次攻击时',wound:'半血及以下受伤且存活时',heal:'每次成功施疗后',fall:'阵亡时'};
const effects={
 poison:'使当前敌兵中毒3秒，每秒受到12点基础毒伤',frozen:'冰冻当前敌兵1秒，使其无法移动或攻击',silenced:'沉默当前敌兵2秒，期间仍可移动和普攻',
 flank:'若同岸3格内敌方射手侧翼有空位，绕到侧面突袭',crossSpear:'横扫目标两侧，0.35秒后沿原枪路直刺',bodyguard:'替2格内半血以下友兵挡下一次远程普攻',fireCart:'沿所在桥路推出火车，撞敌后留下三段火线',convert:'对3格内半血以下普通敌兵读条1秒使其倒戈，受控制时打断',
 breach:'对当前目标追加破垒一击，建筑受36点基础伤害，其他目标受12点',pursuit:'后撤前向当前敌人补射一箭，造成普攻60%的伤害',
 gather:'朝攻击方向前方2.2格布阵，持续牵引2.2秒，将阵心周围3.4格内最多4名敌兵拉至中心并短暂困住，优先卷入外圈敌兵',pierceDash:'沿枪路突向目标身后的敌兵并补刺；没有同线后兵时原地回刺当前目标',parry:'面向目标架刀1.2秒，首次遭到正面近战普攻时对前方敌兵反斩一次',
 guard:'召来一名盾甲兵',infantry:'召来一名轻步兵',pikes:'召来一名长枪兵',archer:'召来一名弓箭手',drum:'架设一面持续8秒的军鼓（烽火台光环）',turret:'架设一座持续8秒的连弩台',ambush:'在目标侧翼召来一名轻步兵',
 repel:'将身边2格内敌兵推开0.9格',pull:'将当前敌兵拉近最多1格',disarm:'解除目标的远程盾，并将其下次普攻延后0.8秒',
 storm:'对身边1.6格内敌兵造成24点伤害',snipe:'向射程外延1格内最远的另一名敌兵射出24伤副箭',execute:'落雷打击目标周围2格内生命比例最低的敌兵，造成32点伤害',
 ward:'为附近2.5格内最多两名友兵各补一层远程盾',rally:'令附近2.5格最多两名友兵接下来2秒加速行军',cleanse:'驱散本次治疗目标的减速、灼烧、中毒、冰冻、眩晕和沉默',
 retreat:'向己方底线后撤最多1格并恢复30生命',rescue:'为附近3格生命比例最低的一名友兵恢复45生命并赋予远程盾',bindArea:'让目标周围1.2格敌兵停步0.6秒',
 spread:'令目标周围1.5格最多两名其他敌兵燃烧2秒',pin:'使当前敌兵眩晕0.9秒',blaze:'在原地留下横向火线，预警后灼烧三次'
};
for(const c of activeCards){
 const order=orders[c.id];if(!order)continue;
 c.orderTip=order[0]+'：'+triggers[order[1]]+effects[order[2]]+'。';
 if(orderCooldown[c.id]&&order[1]!=='parley'){
  const timing=order[1]==='enter'?'入场后每隔':'冷却';
  c.orderTip+=timing+orderCooldown[c.id]+'秒。';
  if(['guard','infantry','pikes','archer','drum','turret','ambush'].includes(order[2]))c.orderTip+='此技最多维持一个召唤物。';
 }
 c.desc+=c.orderTip;
}
export const cards=[];
for(const card of activeCards)cards[card.id]=card;
for(const [rarity,ids] of Object.entries(rarityGroups))for(const id of ids)cards[id].rarity=rarity;
export const isActiveCard=id=>Number.isInteger(id)&&Boolean(cards[id]);
const rainId=113;
export const civilizations=[...new Set(activeCards.map(c=>c.civilization).filter(Boolean))];
export const cardCivilizationName=c=>c.civilization||'中立';
export const cardType=c=>c.stationary?'building':c.hp?(c.hero?'hero':'troop'):'consumable';
export const cardTypeName=c=>c.stationary?'建筑卡':c.hp?(c.hero?'英雄卡':'兵种卡'):'消耗卡';
export const starterDeck=[59,81,113,111,8,74,20,85];
export function repairDeck(order,levels){
 const owned=id=>isActiveCard(id)&&(!levels||levels[id]>0);
 const used=new Set();
 const slots=Array.from({length:8},(_,i)=>{const id=order?.[i];if(owned(id)&&!used.has(id)){used.add(id);return id}return null});
 const choices=[...new Set([...starterDeck,...activeCards.map(c=>c.id)])].filter(id=>owned(id)&&!used.has(id));
 return slots.map(id=>id===null?choices.shift():id).filter(id=>id!==undefined);
}
export const isHan=id=>cards[id]?.civilization==='蜀';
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
  [69,75,2,0,110,113,20,34],
  [6,12,57,111,112,73,74,35],
  [97,102,1,104,107,92,85,33]
 ];
 const rival=rivalPools[Math.max(0,arenas.indexOf(arena))];
 const buildings=[];
 for(const side of [1,-1])for(const x of [0,-arena.tower,arena.tower]){
 const core=x===0,hp=core?1450:620;
 buildings.push({side,x,z:side*(core?8:arena.depth)+(side===1?1:0),core,building:true,hp,max:hp,range:4.1,dmg:core?35:26,cd:0});
 }
 return {arena,buildings,units:[],groundSkills:[],pendingRain:[],plays:[],exchanges:[],engagements:new Map(),winds:[],events:[],teams:{1:deck(repairDeck(profile?.deck||starterDeck),profile?.levels),'-1':deck(rival)},time:120,elapsed:0,overtime:false,ai:1,result:null};
}
export const hordeUpgrades={
 pierce:['贯穿箭','远程普攻穿透至后方一名敌军；再次选择提升贯穿伤害。'],
 volley:['分裂箭','远程普攻向射程内另一名敌军补射；再次选择提升副箭伤害。'],
 supply:['军粮补给','星能每秒额外恢复 0.18 点。'],
 forge:['淬刃','己方普攻伤害提高 15%。'],
 repair:['修城','所有尚存的己方城防恢复 25% 耐久。'],
 frost:['寒铁箭头','远程普攻使目标减速 1 秒；再次选择延长减速时间。']
};
export function hordeBattle(profile){
 const g=battle(profile);
 g.buildings=g.buildings.filter(b=>b.side===1);
 g.time=480;g.ai=Infinity;
 g.horde={wave:0,nextWave:1,level:1,xp:0,need:5,kills:0,perks:{},choices:[],boss:null};
 return g;
}
export function chooseHordeUpgrade(g,key){
 const h=g.horde;
 if(!h||g.result||!h.choices.includes(key))return false;
 h.perks[key]=(h.perks[key]||0)+1;
 if(key==='repair')for(const b of g.buildings)if(b.hp)b.hp=Math.min(b.max,b.hp+Math.ceil(b.max*.25));
 h.level++;h.xp-=h.need;h.need=5+3*h.level;h.choices=[];
 return true;
}
function spawnHorde(g){
 const h=g.horde,tier=Math.min(7,Math.floor(g.elapsed/60));
 const boss=!h.boss&&g.elapsed>=450;
 if(!boss&&(g.elapsed<h.nextWave||g.elapsed>=480))return;
 h.wave++;h.nextWave=g.elapsed+Math.max(3.7,6.5-tier*.35);
 const elite=h.wave%6===0;
 const flank=h.wave%2?1:-1,count=boss?1:2+Math.floor(tier*.7);
 for(let i=0;i<count;i++){
  const id=boss?110:elite&&i===0?10:tier>=2&&i===1?8:tier>=1&&i===2?74:1;
  const bridge=g.arena.bridge*(tier>0&&i%2?-flank:flank);
  const x=bridge+(i%3-1)*.48,z=-8.8+Math.floor(i/3)*.48;
  const factor=boss?3.2:(.70+tier*.16)*(elite&&i===0?1.65:1);
  const playIndex=g.plays.push({time:g.elapsed,side:-1,id,cost:0,level:tier+1,x,z})-1;
  const u=summon(g,cards[id],-1,x,z,bridge,factor,playIndex);
  u.undead=true;u.elite=boss||elite&&i===0;
  if(boss){h.boss=u;u.hp=u.max=3200;u.dmg=125;u.speed=.72}
 }
}
function finishHordeTick(g){
 const h=g.horde,core=g.buildings.find(b=>b.core);
 if(!core.hp||h.boss&&h.boss.hp<=0){
  g.result={winner:core.hp?1:-1,reason:core.hp?'最终攻城车已摧毁':'主城陷落',own:core.hp,foe:h.boss?.hp||0};
 }else if(h.xp>=h.need&&!h.choices.length){
  const pool=Object.keys(hordeUpgrades).filter(k=>k!=='repair'||g.buildings.some(b=>b.hp&&b.hp<b.max));
  while(h.choices.length<3)h.choices.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 }
}

export function stageBattle(profile,stage){
 const game=battle(stage.loan?{deck:stage.loan}:profile,arenas[stage.map]);
 game.teams[-1]=deck(stage.enemy);
 game.stage=stage;
 game.openingIndex=0;
 game.ai=stage.delay;
 return game;
}
function enemyTurn(g){
 const stage=g.stage;
 if(stage && g.openingIndex<stage.opening.length){
  const id=stage.opening[g.openingIndex];
  const slot=g.teams[-1].hand.indexOf(id);
  const flank=id===stage.flankCard?-stage.lane:stage.lane;
  if(play(g,-1,slot,{x:flank*g.arena.bridge,z:-3.8}))g.openingIndex++;
 }else decide(g);
}
export function chain(g,side,p){
 const pool=g.units.filter(u=>u.hp>0&&u.side!==side),first=nearest(p,pool);
 if(!first||distance(p,first)>.86)return [];
 const hits=[first];
 while(hits.length<3){const last=hits.at(-1),next=nearest(last,pool.filter(u=>!hits.includes(u)&&distance(last,u)<=2.2));if(!next)break;hits.push(next)}
 return hits;
}
const bridgeHalfWidth=.88;
export const fieldLimits={minZ:-9.42,maxZ:11.42};
function walkable(g,p){
 if(Math.abs(p.x)>6.38||p.z<fieldLimits.minZ||p.z>fieldLimits.maxZ)return false;
 if(Math.abs(p.z)<1.55&&Math.abs(p.x-lane(g,p.x))>bridgeHalfWidth)return false;
 return !g.buildings.some(b=>b.hp>0&&Math.abs(b.x-p.x)<(b.core?1.55:.63)&&Math.abs(b.z-p.z)<(b.core?.98:.63));
}
// A fallen arrow tower opens its bridge and the forward deployment area on that bank.
export function deploymentZones(g,side,id){
 const fixed=cards[id].stationary,xmax=fixed?5.92:6.38,zmax=(side===1?fieldLimits.maxZ:-fieldLimits.minZ)-(fixed?.42:0),bank=fixed?2.1:1.65;
 const zones=[{xmin:-xmax,xmax,zmin:side===1?bank:-zmax,zmax:side===1?zmax:-bank}];
 for(const tower of g.buildings){
  if(tower.side!==-side||tower.core||tower.hp>0)continue;
  const bridge=lane(g,tower.x);
  zones.push({xmin:bridge-bridgeHalfWidth,xmax:bridge+bridgeHalfWidth,zmin:-bank,zmax:bank});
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
 if(spellRadii[id])return Math.abs(p.x)<=6.38&&p.z>=fieldLimits.minZ&&p.z<=fieldLimits.maxZ&&(id===rainId||spellTargets(g,side,id,p).length>0);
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
function restore(g,u,amount,source=u){const n=Math.min(u.max-u.hp,Math.round(amount));if(n<=0)return;u.hp+=n;g.observeHeal?.(source.playIndex,u,n);g.events.push({kind:'heal',source,target:u,to:point(u),hp:u.hp,amount:n,side:u.side})}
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
export const statusNames={poison:'中毒',frozen:'冰冻',stunned:'眩晕',silenced:'沉默'};
function applyStatus(g,u,status,duration,source){
 if(!mobile(u)||!Object.hasOwn(statusNames,status))return;
 if(status==='poison'&&!(u.poisonUntil>g.elapsed))u.poisonNext=g.elapsed+1;
 if(status==='poison')u.poisonSource=source;
 u[status+'Until']=Math.max(u[status+'Until']||0,g.elapsed+duration);
}
function activeSkill(g,u){return u.silencedUntil>g.elapsed?'':u.ability}
function heroSkill(g,skill,caster,recipient){
 g.events.push({kind:'heroSkill',skill,caster,recipient});
}
function strike(g,source,target,kind,power,from,delay,feedback=''){
 if(target.hp<=0)return;
 const primary=!['溅射','反击','灼烧','爆裂','副箭','贯穿'].includes(feedback);
 const melee=primary&&kind==='hit'&&source&&!source.building&&!source.stationary;
 const ordinary=source&&!source.building&&!source.stationary&&primary&&(kind==='shot'||kind==='hit');
 if(ordinary&&kind==='shot'&&!feedback.includes('溅射')&&mobile(target)&&target.hp<=target.max/2){
  const guard=nearest(target,g.units.filter(v=>v.id===103&&v!==target&&v.side===target.side&&mobile(v)&&distance(v,target)<=2&&!(v.coverReady>g.elapsed||v.deployTime>0||controlled(g,v))));
  if(guard){
   const d=distance(target,source)||1;
   const dest={x:target.x+.5*(source.x-target.x)/d,z:target.z+.5*(source.z-target.z)/d};
   if(clearRoute(g,guard,dest)){
    guard.x=dest.x;guard.z=dest.z;guard.coverReady=g.elapsed+4;target=guard;
    g.events.push({kind:'orderEffect',effect:'bodyguard',caster:guard,recipient:guard});
   }
  }
 }
 const blocked=Boolean(target.shield)&&kind==='shot'&&!source?.building&&feedback!=='溅射';
 const skill=activeSkill(g,target);
 let reduction=target.guardUntil>g.elapsed?(target.guardRate||0):0;
 reduction=Math.max(reduction,target.edictUntil>g.elapsed?.15:0);
 if(skill==='fortress'&&target.hp>target.max/2&&melee)reduction+=.15;
 if(skill==='unyielding'&&target.hp<target.max/2){reduction+=.2;if(!blocked)heroSkill(g,skill,target,target)}
 if(skill==='veteran'&&target.side*target.z>0)reduction+=.1;
 if(skill==='ironBody'&&source&&!['bolt','arrow'].includes(kind)&&(target.ironHits||0)<3){target.ironHits=(target.ironHits||0)+1;reduction+=.2;heroSkill(g,skill,target,target)}
 if(skill==='homeGuard'&&ordinary&&target.homeReady&&target.side*target.z>0){target.homeReady=false;reduction+=.35;heroSkill(g,skill,target,target)}
 const weakened=target.weakenUntil>g.elapsed;
 reduction=Math.max(0,Math.min(.4,reduction)-(weakened?.15:0));
 const marked=!blocked&&!weakened&&target.exposeUntil>g.elapsed&&source!==target.exposedBy;
 if(reduction>0&&!feedback)feedback='减伤';
 if(marked&&!feedback)feedback='集火';
 const incoming=Math.max(0,Math.round(power*(1-reduction)*(marked?1.2:1)));
 if(marked){heroSkill(g,'breakSeal',target.exposedBy,target);target.exposeUntil=0}
 const damage=blocked?0:Math.min(incoming,target.hp);
 g.observeStrike?.({source,target,playIndex:source?.playIndex??g.spellPlay,kind,damage,overflow:blocked?0:incoming-damage,absorbed:blocked?incoming:0});
 if(blocked){target.shield=false;if(target.peachShield){target.peachShield=false;heroSkill(g,'leafBreak',target,target)}if(skill==='fortress'||skill==='veteran')heroSkill(g,skill,target,target)}
 if(!g.horde)trackExchange(g,source,target);
 target.hp-=damage;
 const refill=g.practiceLife&&target.hp===0&&!target.building&&!target.stationary;
 if(target.role==='focus'&&kind==='bolt'&&source===null&&g.interrupting){target.lock=null;target.attackTarget=null;target.focusHits=0}
 const play=g.plays[source?.playIndex??g.spellPlay];
 if(play){
  if(target.building)play.towerDamage=(play.towerDamage||0)+damage;
  if(damage>0&&target.hp===0)play.kills=(play.kills||0)+1;
 }
 g.events.push({kind,source,target,from,to:point(target),side:-target.side,stage:source?.role==='focus'?(source.focusHits<=2?0:source.focusHits<=4?1:2):0,delay,damage,hp:refill?target.max:target.hp,blocked,feedback});
 if(damage>0&&target.hp>0&&target.hp<=target.max/2&&orders[target.id]?.[1]==='wound'){
  signature(g,target,'wound');
 }
 if(damage>0&&target.hp>0&&!target.lowTriggered){
  if(skill==='lastStand'&&target.hp<target.max*.5){target.lowTriggered=true;target.guardUntil=g.elapsed+3;target.guardRate=.2;heroSkill(g,skill,target,target)}
  if(skill==='desperate'&&target.hp<target.max*.4){target.lowTriggered=true;target.rushUntil=g.elapsed+3;heroSkill(g,skill,target,target)}
 }
 if(skill==='retaliate'&&melee&&damage>0){
  target.meleeHits=(target.meleeHits||0)+1;
  if(target.meleeHits%3===0){heroSkill(g,skill,target,source);strike(g,target,source,'hit',target.dmg*.6,point(target),0,'反击')}
 }
 if(target.hp>0&&target.parryUntil>g.elapsed&&!(target.silencedUntil>g.elapsed)&&melee&&mobile(source)){
  const front=v=>(v.x-target.x)*target.guardFacing.x+(v.z-target.z)*target.guardFacing.z>=distance(v,target)*.35;
  if(front(source)){
   target.parryUntil=0;
   heroSkill(g,'sweep',target,source);
   for(const v of g.units.filter(v=>mobile(v)&&v.side!==target.side&&distance(target,v)<=1.9&&front(v)))
    strike(g,target,v,'hit',target.dmg*.65,point(target),0,'反击');
  }
 }
 if(target.hp===0&&damage>0){
  if(g.horde&&target.side===-1){g.horde.kills++;g.horde.xp+=target.elite?4:1}
  if(source&&mobile(source)&&!target.building&&!target.stationary&&['victoryRush','raider'].includes(source.ability)) {source.rushUntil=g.elapsed+2.5;heroSkill(g,source.ability==='raider'?'raiderRush':'victoryRush',source,source)}
  signature(g,target,'fall');
  if(skill==='lastBlast')heroSkill(g,skill,target,target);
  if(skill==='lastBlast')for(const foe of g.units.filter(v=>mobile(v)&&v.side!==target.side&&distance(v,target)<=1.5))strike(g,target,foe,'bolt',80*target.factor,point(target),0,'爆裂');
  if(refill)target.hp=target.max;
 }
 return damage;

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
    if(mode==='push'&&!u.stationary&&u.hp){const dx=u.x-p.x,dz=u.z-p.z,d=Math.hypot(dx,dz);u.push={x:d?dx/d:0,z:d?dz/d:-side,left:1.2}}
   }
  }
 }
 else for(let i=0;i<c.count;i++)summon(g,c,side,p.x+(i-(c.count-1)/2)*.54,p.z,lane(g,p.x),factor,g.plays.length-1);
 g.spellPlay=null;g.interrupting=false;
 return true;
}
function summon(g,c,side,x,z,bridge,factor,playIndex){
 const unit={...c,playIndex,x,z,side,factor,deployTime:c.stationary ? .7 : .5,hp:Math.round(c.hp*factor),max:Math.round(c.hp*factor),dmg:Math.round(c.dmg*factor),cd:0,life:c.lifetime,lane:bridge,used:false,shield:false,haste:0,attackCount:0,momentum:0,facing:{x:0,z:-side}};
 if(g.horde&&side===1)unit.structuresOnly=false;
 g.units.push(unit);return unit;
}
function signature(g,u,trigger,target=u){
 const order=orders[u.id];
 if(!u.hero||!order||order[1]!==trigger||u.orderReady>g.elapsed||controlled(g,u))return;
 if(orderCooldown[u.id])u.orderReady=g.elapsed+orderCooldown[u.id];
 const effect=order[2],ally=v=>mobile(v)&&v.side===u.side&&v!==u;
 const enemies=g.units.filter(v=>mobile(v)&&v.side!==u.side);
 const allies=g.units.filter(ally).sort((a,b)=>distance(u,a)-distance(u,b));
 const flash=v=>g.events.push({kind:'orderEffect',effect,caster:u,recipient:v});
 const troops={guard:59,infantry:1,pikes:85,archer:74,drum:22,turret:20,ambush:1};
 if(effect in troops){
  if(u.orderSummon?.hp>0)return;
  const center=effect==='ambush'?target:u,card=cards[troops[effect]];
  const spots=[[.85,0],[-.85,0],[0,-u.side],[0,u.side]];
  for(const [dx,dz] of spots){
   const p={x:center.x+dx,z:center.z+dz};
   if(!walkable(g,p)||g.units.some(v=>v.hp&&distance(v,p)<.45))continue;
   const summoned=summon(g,card,u.side,p.x,p.z,u.lane,u.factor,u.playIndex);
   u.orderSummon=summoned;
   if(card.stationary)summoned.life=8;
   flash(summoned);break;
  }
  return;
 }
 switch(effect){
 case 'ward':case 'rally':
  for(const v of allies.filter(v=>distance(v,u)<=2.5).slice(0,2)){
   if(effect==='ward')v.shield=true;else v.orderHaste=Math.max(v.orderHaste||0,2);
   flash(v);
  }break;
 case 'rescue':{
  const v=allies.filter(v=>distance(u,v)<=3).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
  if(v){restore(g,v,45*u.factor,u);v.shield=true;flash(v)}break;
 }
 case 'cleanse':
  target.slow=target.slow20=target.slow25=target.slow30=target.burnTicks=0;target.poisonUntil=target.frozenUntil=target.stunnedUntil=target.silencedUntil=0;flash(target);break;
 case 'retreat':
  for(let i=0;i<5&&slide(g,u,0,.2*u.side);i++){}
  restore(g,u,30*u.factor);flash(u);break;
 case 'repel':case 'pull':{
  const victims=effect==='pull'?(mobile(target)?[target]:[]):enemies.filter(v=>distance(v,u)<=2);
  for(const v of victims){
   const d=distance(u,v)||1,sign=effect==='pull'?-1:1;
   v.push={x:sign*(v.x-u.x)/d,z:sign*(v.z-u.z)/d,left:sign<0?Math.min(1,d):.9};flash(v);
  }break;
 }
 case 'poison':case 'frozen':case 'silenced':
  if(mobile(target)){applyStatus(g,target,effect,{poison:3,frozen:1,silenced:2}[effect],u);flash(target)}break;
 case 'disarm':case 'pin':
  if(mobile(target)){if(effect==='pin')target.stunnedUntil=Math.max(target.stunnedUntil||0,g.elapsed+.9);
   else{target.shield=false;target.cd=Math.max(0,target.cd)+.8}flash(target)}break;
 case 'blaze':flash(u);g.groundSkills.push({kind:'fire',source:u,...point(u),next:g.elapsed+.8,ticks:3});break;
 case 'spread':for(const v of enemies.filter(v=>v!==target&&distance(v,target)<=1.5).slice(0,2)){
  v.burnSource=u;v.burnTicks=2;v.burnNext=g.elapsed+1;flash(v)
 }break;
 case 'flank':{
  const archer=nearest(u,enemies.filter(v=>v.range>2&&distance(u,v)<=3&&v.z*u.z>0&&Math.abs(v.z)>1.55));
  if(!archer)break;
  for(const sign of [-1,1]){
   const dest={x:archer.x+sign*.8,z:archer.z};
   if(!clearRoute(g,u,dest)||g.units.some(v=>v!==u&&v.hp&&distance(v,dest)<.58))continue;
   flash(point(u));u.x=dest.x;u.z=dest.z;u.lock=archer;u.attackTarget=archer;break;
  }
  break;
 }
 case 'crossSpear':{
  const d=distance(u,target)||1,dx=(target.x-u.x)/d,dz=(target.z-u.z)/d;
  const origin=point(u);u.spearLine={...origin,dx,dz,at:g.elapsed+.35};
  flash(point(target));
  for(const v of enemies){
   const x=v.x-target.x,z=v.z-target.z;
   if(Math.abs(x*dx+z*dz)<.5&&Math.abs(x*dz-z*dx)<1.25)strike(g,u,v,'hit',u.dmg*.45,origin,0,'横扫');
  }
  break;
 }
 case 'fireCart':
  flash(u);g.groundSkills.push({kind:'cart',source:u,...point(u),left:5});break;
 case 'breach':case 'pursuit':
  flash(target);
  strike(g,u,target,effect==='breach'?'hit':'shot',effect==='breach'?(target.building||target.stationary?36:12)*u.factor:u.dmg*.6,point(u),0,effect==='breach'?'破垒':'副箭');break;
 case 'gather':{
  const aim=distance(u,target);
  const dx=aim>.001?(target.x-u.x)/aim:u.facing.x,dz=aim>.001?(target.z-u.z)/aim:u.facing.z;
  u.facing={x:dx,z:dz};
  let center;
  for(const offset of [2.2,1.8,1.4,1]){
   const p={x:u.x+dx*offset,z:u.z+dz*offset};
   if(walkable(g,p)){center=p;break}
  }
  if(!center)break;
  const radius=3.4,duration=2.2;
  g.events.push({kind:'orderEffect',effect,caster:u,recipient:center,radius,duration});
  const victims=enemies.filter(v=>distance(v,center)<=radius&&clearRoute(g,v,center))
   .sort((a,b)=>distance(b,center)-distance(a,center)).slice(0,4);
  for(const v of victims)v.gather={center,until:g.elapsed+duration,side:u.side};
  break;
 }
 case 'pierceDash':{
  if(target.building||target.stationary)break;
  const rear=lineVictims(u,target,enemies,2,1)[0];
  const dest=rear||target;
  u.spearRun={target:dest,x:dest.x,z:dest.z,advance:!!rear,left:.32};
  flash(dest);break;
 }
 case 'parry':{
  const d=distance(target,u)||1;
  u.guardFacing={x:(target.x-u.x)/d,z:(target.z-u.z)/d};
  u.facing={...u.guardFacing};u.parryUntil=g.elapsed+1.2;flash(u);break;
 }
 case 'storm':flash(u);for(const v of enemies.filter(v=>distance(v,u)<=1.6))strike(g,u,v,'bolt',24*u.factor,point(u),0,order[0]);break;
 case 'snipe':case 'execute':{
  const v=effect==='snipe'?enemies.filter(v=>v!==target&&distance(u,v)<=u.range+1).sort((a,b)=>distance(u,b)-distance(u,a))[0]:
   enemies.filter(v=>distance(target,v)<=2).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
  if(v){flash(v);strike(g,u,v,effect==='snipe'?'shot':'bolt',(effect==='snipe'?24:32)*u.factor,point(u),0,order[0])}break;
 }
 }
}
function enter(g,c){
 signature(g,c,'enter');
 const skill=activeSkill(g,c);
 if(skill==='woodGuard'){
  const positions=[{x:c.x,z:c.z-c.side*.85},{x:c.x+.8,z:c.z},{x:c.x-.8,z:c.z}];
  const p=positions.find(q=>walkable(g,q))||c;
  summon(g,{id:c.id,name:'木甲傀儡',puppet:true,role:'melee',hp:120,dmg:16,interval:1.4,range:1,speed:1.05},c.side,p.x,p.z,c.lane,c.factor,c.playIndex);
 }
 c.shield||=['shield','fortress','veteran','benevolence'].includes(skill);
 c.homeReady=skill==='homeGuard'&&c.z*c.side>0;
 if(!['edict','inspire','command','benevolence'].includes(skill))return;
 const allies=nearAllies(g,c,2.5).filter(v=>v!==c).sort((a,b)=>distance(a,c)-distance(b,c)).slice(0,skill==='benevolence'?2:3);
 if(allies.length||skill==='benevolence')g.events.push({kind:'support',to:point(c),ability:skill,source:c});
 if(skill==='benevolence'){c.peachShield=true;heroSkill(g,skill,c,c)}
 for(const ally of allies){
  if(['edict','inspire','command'].includes(skill))heroSkill(g,skill,c,ally);
  if(skill==='edict'){ally.edictUntil=g.elapsed+3}
  if(skill==='inspire')ally.inspireUntil=g.elapsed+3;
  if(skill==='command')ally.commandUntil=g.elapsed+3;
  if(skill==='benevolence'){ally.shield=true;ally.peachShield=true;heroSkill(g,skill,c,ally)}
 }
}
export function downwind(g,u){return (u.id===2||u.id===7)&&g.winds.some(w=>w.side===u.side&&distance(u,w)<=3)}
function slide(g,u,dx,dz){
 if(u.practiceStandby)return false;
 for(const [x,z] of [[dx,dz],[dx,0],[0,dz]])if((x||z)&&walkable(g,{x:u.x+x,z:u.z+z})){u.x+=x;u.z+=z;return true}return false;
}
function lineVictims(source,target,enemies,length,limit){
 const dx=target.x-source.x,dz=target.z-source.z,d=Math.hypot(dx,dz);
 if(d<.001)return [];
 return enemies.filter(v=>v!==target&&v.hp>0).map(v=>{
  const x=v.x-target.x,z=v.z-target.z;return {v,along:(x*dx+z*dz)/d,across:Math.abs(x*dz-z*dx)/d}
 }).filter(x=>x.along>0&&x.along<=length&&x.across<=.55).sort((a,b)=>a.along-b.along).slice(0,limit).map(x=>x.v);
}
function nearbyBeacon(g,u){return g.units.some(v=>v.id===22&&v.side===u.side&&v.hp>0&&v.deployTime<=0&&distance(v,u)<=v.range)}
function slowTarget(g,target,rate,duration){
 const key=rate===.3?'slow30':rate===.25?'slow25':'slow20';
 if(!(target[key]>g.elapsed))g.events.push({kind:'slowEffect',to:point(target)});
 target[key]=Math.max(target[key]||0,g.elapsed+duration);
}
function attack(g,u,target,enemies){
 const skill=activeSkill(g,u);
 const count=u.attackCount=(u.attackCount||0)+1,third=count%3===0;
 const beacon=mobile(u)&&nearbyBeacon(g,u);
 const speedBonus=Math.max(beacon?.2:0,u.inspireUntil>g.elapsed?.12:0,u.rushUntil>g.elapsed?(skill==='raider'?.15:.2):0);
 u.cd=(u.interval||1)*(1-Math.min(.35,speedBonus));
 if(skill==='runeTrap'&&!(u.runeReady>g.elapsed)&&mobile(target)){
  u.runeReady=g.elapsed+7;
  const p={x:target.x+target.facing.x,z:target.z+target.facing.z};
  g.groundSkills.push({kind:'rune',source:u,...(walkable(g,p)?p:point(target)),until:g.elapsed+5});
 }
 if(skill==='fireLine'&&third)g.groundSkills.push({kind:'fire',source:u,...point(target),next:g.elapsed+.8,ticks:3});
 const ranged=mobile(target)&&target.range>2;
 const kind=u.role==='focus'?'beam':u.range>2?'shot':'hit';
 let mult=1,feedback='';
 const charge={shockCharge:1.7,scoutCharge:1.6,spearCharge:1.8,westCharge:1.7,raider:1.6,charge:1.8};
 const first=!u.used;
 if(first&&charge[skill]){mult=charge[skill];u.used=true}
 if(skill==='thirdAmbush'&&first&&ranged||skill==='ambush'&&first&&mobile(target)&&target.hp<target.max/2){mult=1.6;u.used=true;heroSkill(g,skill,u,target)}
 if(skill==='sniper'&&distance(u,target)>=3.5){mult=1.5;heroSkill(g,skill,u,target)}
 if(skill==='hunter'&&ranged)mult=1.35;
 if(skill==='quickCombo'&&count%2===0){mult=1.35;heroSkill(g,skill,u,target)}
 if(u.id===8&&ranged){mult=1.5;feedback='切后排'}
 const brace=['shortPike','pike'].includes(skill)&&mounted(target);
 if(brace){mult=skill==='pike'?1.7:1.6;feedback='反骑'}
 if(u.role==='focus'){u.focusHits++;mult=u.focusHits<=2?1:u.focusHits<=4?2:55/15}
 const perks=g.horde&&u.side===1?g.horde.perks:null;
 if(perks)mult*=1+.15*(perks.forge||0);
 const hit=strike(g,u,target,kind,u.dmg*mult,point(u),0,feedback);
 if(!u.hp)return;
 if(orders[u.id]?.[1]==='first'&&target.hp>0)signature(g,u,'first',target)
 if(third)signature(g,u,'third',target);
 if((first&&['scoutCharge','shockCharge','spearCharge','westCharge','raider'].includes(skill))||(skill==='hunter'&&ranged)||['singleLine','doubleLine','sweep'].includes(skill)||(skill==='frostBurst'&&third))heroSkill(g,skill,u,target);
 if(u.id===92&&first)heroSkill(g,'ironCharge',u,target);
 if(skill==='desperate'&&u.rushUntil>g.elapsed)heroSkill(g,'ringSlash',u,target);
 if(perks&&kind==='shot'&&hit){
  if(perks.frost)target.slow=Math.max(target.slow||0,1+.3*(perks.frost-1));
  if(perks.pierce)for(const foe of lineVictims(u,target,enemies,2,1))strike(g,u,foe,kind,u.dmg*(.35+.15*perks.pierce),point(target),.05,'贯穿');
  if(perks.volley){
   const foe=nearest(u,enemies.filter(v=>v!==target&&v.hp&&distance(u,v)<=u.range));
   if(foe)strike(g,u,foe,kind,u.dmg*(.30+.15*perks.volley),point(u),.05,'副箭');
  }
 }
 if(hit&&mobile(target)){
  if(u.id===33||skill==='pike'&&brace)target.slow=Math.max(target.slow||0,1.2);
  if(brace&&skill==='shortPike'){slowTarget(g,target,.25,1);heroSkill(g,skill,u,target)}
  if(first&&skill==='shockCharge')slowTarget(g,target,.3,1.5);
  if(first&&ranged&&skill==='scoutCharge'){slowTarget(g,target,.2,1);heroSkill(g,'bridle',u,target)}
  if(first&&ranged&&skill==='westCharge'){slowTarget(g,target,.25,1.2);heroSkill(g,'sandTether',u,target)}
 }
 if(third&&hit&&target.hp){
  if(skill==='expose'){target.exposedBy=u;target.exposeUntil=g.elapsed+2.5;heroSkill(g,skill,u,target)}
  if(skill==='weaken'){target.weakenUntil=g.elapsed+2;heroSkill(g,skill,u,target)}
  if(skill==='burn'){heroSkill(g,skill,u,target);target.burnSource=u;target.burnTicks=2;target.burnNext=g.elapsed+1}
 }
 const area=skill==='sweep'?[1.4,.65]:u.id===21?[1.5,.7]:third&&skill==='fireBurst'?[1.5,.65]:third&&skill==='frostBurst'?[1.3,.5]:null;
 if(area&&skill==='fireBurst')heroSkill(g,skill,u,target);
 if(area)for(const foe of enemies)if(foe!==target&&foe.hp&&distance(foe,target)<=area[0]){
  strike(g,u,foe,kind,u.dmg*area[1],point(u),0,'溅射');
  if(skill==='sweep')heroSkill(g,'jadeSlash',u,foe);
  if(skill==='frostBurst'&&mobile(foe)){slowTarget(g,foe,.25,1.2);heroSkill(g,'frostSteps',u,foe)}
 }
 if(third&&hit&&skill==='formationSlow'){
  heroSkill(g,skill,u,target);
  for(const foe of enemies)if(mobile(foe)&&distance(foe,target)<=1.2){slowTarget(g,foe,.25,1.5);heroSkill(g,'formationMark',u,foe)}
 }
 if(skill==='singleLine'||skill==='doubleLine')for(const foe of lineVictims(u,target,enemies,1.5,skill==='singleLine'?1:2)){
  strike(g,u,foe,kind,u.dmg*.55,point(u),0,'贯穿');
  heroSkill(g,skill==='singleLine'?skill:'pierceMark',u,foe);
 }
 if(third&&['secondBolt','repeatArrow'].includes(skill)){
  const alternate=nearest(u,enemies.filter(v=>v!==target&&v.hp&&distance(u,v)<=u.range));
  const foe=skill==='repeatArrow'&&target.hp?target:alternate;
  if(foe&&skill==='secondBolt')heroSkill(g,skill,u,foe);
  if(foe)strike(g,u,foe,kind,u.dmg*(skill==='repeatArrow'?.5:.7),point(u),0,'副箭');
 }
 if(skill==='kite'){const origin=point(u);if(slide(g,u,0,.35*u.side))heroSkill(g,skill,u,origin)}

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
function clearRoute(g,from,to){
 const steps=Math.max(1,Math.ceil(distance(from,to)/.2));
 for(let i=1;i<=steps;i++)if(!walkable(g,{x:from.x+(to.x-from.x)*i/steps,z:from.z+(to.z-from.z)*i/steps}))return false;
 return true;
}
function controlled(g,u){return u.stunnedUntil>g.elapsed||u.frozenUntil>g.elapsed||u.silencedUntil>g.elapsed}
function recruitable(g,u,v){return mobile(v)&&v.side!==u.side&&v.troop&&!v.elite&&!v.puppet&&v.hp<=v.max/2&&distance(u,v)<=3}
function act(g,u,dt){
 while(u.poisonNext&&u.poisonNext<=u.poisonUntil&&u.poisonNext<=g.elapsed+1e-9){
  u.poisonNext++;
  strike(g,u.poisonSource,u,'bolt',12*u.poisonSource.factor,point(u),0,'中毒');
  if(!u.hp)return;
 }
 if(u.burnTicks&&g.elapsed>=u.burnNext){u.burnTicks--;u.burnNext+=1;strike(g,u.burnSource,u,'bolt',15*u.burnSource.factor,point(u),0,'灼烧');if(!u.hp)return}
 if(u.homeReady&&u.z*u.side<=0)u.homeReady=false;
 if(controlled(g,u)){u.parley=null;u.spearLine=null}
 if(u.gather){
  const {center,until,side}=u.gather;
  if(until>g.elapsed&&side!==u.side&&!u.practiceStandby){
   const d=distance(u,center);
   if(d>.18){
    const n=Math.min(d-.18,dt*4.8);
    slide(g,u,(center.x-u.x)*n/d,(center.z-u.z)*n/d);
   }
   return;
  }
  u.gather=null;
 }
 if(u.stunnedUntil>g.elapsed||u.frozenUntil>g.elapsed)return;
 if(u.core&&!u.awake){
  u.awake=u.hp<u.max||g.buildings.some(b=>b.side===u.side&&!b.core&&!b.hp);
  if(!u.awake)return;
 }
 if(u.deployTime>0){
  u.deployTime-=dt;
  if(u.deployTime>1e-9)return;
  u.deployTime=0;enter(g,u);
 }
 if(orders[u.id]?.[1]==='enter'&&!(u.orderReady>g.elapsed))signature(g,u,'enter');
 if(u.spearLine){
  const line=u.spearLine;
  if(g.elapsed>=line.at){
   u.spearLine=null;
   for(const v of g.units){
    const x=v.x-line.x,z=v.z-line.z,along=x*line.dx+z*line.dz;
    if(mobile(v)&&v.side!==u.side&&along>=0&&along<=3&&Math.abs(x*line.dz-z*line.dx)<=.48)
     strike(g,u,v,'hit',u.dmg*.65,line,0,'直刺');
   }
  }
  return;
 }
 if(u.id===107&&!(u.parleyReady>g.elapsed)&&!controlled(g,u)){
  if(!u.parley){
   const v=nearest(u,g.units.filter(v=>recruitable(g,u,v)));
   if(v){u.parley={target:v,until:g.elapsed+1};g.events.push({kind:'orderEffect',effect:'convert',caster:u,recipient:v})}
  }
  if(u.parley){
   const v=u.parley.target;
   if(!recruitable(g,u,v))u.parley=null;
   else if(g.elapsed>=u.parley.until){
    v.side=u.side;v.facing={x:0,z:-u.side};v.lock=v.attackTarget=v.push=null;v.scan=0;
    for(const ally of g.units)if(ally.lock===v&&ally.side===v.side){ally.lock=ally.attackTarget=null;ally.scan=0}
    u.parleyReady=g.elapsed+orderCooldown[u.id];u.parley=null;
   }
   return;
  }
 }
 if(u.spearRun){
  const run=u.spearRun,d=distance(u,run);
  if(run.advance&&d>.65){
   const n=Math.min(d-.65,dt*10);
   for(let left=n;left>1e-8;){
    const stride=Math.min(.12,left),p={x:u.x+(run.x-u.x)/d*stride,z:u.z+(run.z-u.z)/d*stride};
    if(!walkable(g,p))break;
    u.x=p.x;u.z=p.z;left-=stride;
   }
  }
  run.left-=dt;
  if(run.left<=0){
   u.spearRun=null;
   if(mobile(run.target)&&distance(u,run.target)<=u.range+.3)
    strike(g,u,run.target,'hit',u.dmg*.65,point(u),0,'回马枪');
  }
  return;
 }
 if(u.parryUntil>g.elapsed)return;
 if(u.practiceStandby)return;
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
 if(activeSkill(g,u)==='roar'&&!u.used){
 const hits=enemies.filter(v=>{let d=distance(u,v);return !v.stationary&&d<=2&&((v.x-u.x)*u.facing.x+(v.z-u.z)*u.facing.z)>=d*.5});
 if(hits.length){u.used=true;heroSkill(g,'roarWave',u,{x:u.x+u.facing.x,z:u.z+u.facing.z});g.events.push({kind:'roar',to:point(u)});for(const v of hits.sort((a,b)=>distance(u,a)-distance(u,b)).slice(0,2)){heroSkill(g,'roarDust',u,v);const d=distance(u,v)||1;v.push={x:(v.x-u.x)/d,z:(v.z-u.z)/d,left:1.2}}}
 }
 }
 if(['heal','twinHeal','fieldHeal'].includes(activeSkill(g,u))&&u.cd<=0){
  const allies=g.units.filter(v=>v!==u&&!v.stationary&&v.side===u.side&&v.hp>0&&v.hp<v.max&&distance(u,v)<=2.8).sort((a,b)=>a.hp/a.max-b.hp/b.max||distance(u,a)-distance(u,b)).slice(0,u.ability==='twinHeal'?2:1);
  if(allies.length){for(const ally of allies){restore(g,ally,(u.ability==='twinHeal'?24:u.ability==='fieldHeal'?30:32)*u.factor,u);if(u.ability==='twinHeal'||ally===allies[0])signature(g,u,'heal',ally);if(u.ability==='twinHeal'||u.ability==='fieldHeal')heroSkill(g,u.ability==='fieldHeal'?'fieldHeal':'healLotus',u,ally)}u.cd=u.hero?1.8:u.interval;return}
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
 const pursuingEngine=ordinary&&u.range<=2&&u.lock?.structuresOnly&&mobile(u.lock);
 if(enemy){
  if(u.building&&!u.core)u.attackTarget=enemy;
  if(u.stationary)u.facing={x:enemy.x-u.x,z:enemy.z-u.z};
  if(!u.building&&u.attackTarget!==enemy){
   u.attackTarget=enemy;u.attackCount=0;u.cd=Math.max(u.cd,u.structuresOnly?.45:u.range>2?.35:.25);
   if(u.duelTarget!==enemy)u.duelTarget=null;
  }
  if(u.cd<=1e-9){attack(g,u,enemy,enemies);return}
  // Close the gap during recovery instead of braking at maximum melee reach.
  if(!pursuingEngine||distance(u,enemy)<=.6)return;
 }
 if(!pursuingEngine||u.attackTarget!==u.lock){u.attackTarget=null;u.attackCount=0;}
 if(u.building||u.stationary)return;
 let dest;
 if(ordinary&&u.lock)dest=u.lock;
 else if(g.horde&&u.side===1)dest={x:u.lane,z:2.1};
 else if(u.structuresOnly&&u.lock&&u.lock.z*u.side>1.55&&u.z*u.side>1.55)dest=u.lock;
 else if(u.z*u.side>=-1.6){
  const offset=u.x-u.lane;
  const onApproach=Math.abs(offset)<=bridgeHalfWidth;
  const crossingX=onApproach?u.x:u.lane;
  dest={x:crossingX,z:u.side*(onApproach||u.z*u.side<1.58?-1.75:1.7)};
 }
 else dest=u.structuresOnly?u.lock:nearest(u,targets.filter(v=>v.building));
 if(!dest)return;
 const command=u.commandUntil>g.elapsed;
 const d=distance(u,dest)||1,k=Math.min(pursuingEngine?Math.max(0,d-.58):d,u.speed*(u.haste>0?1.35:u.orderHaste>0?1.3:command?1.2:1)*(u.slow>0?.65:u.slow30>g.elapsed?.7:u.slow25>g.elapsed?.75:u.slow20>g.elapsed?.8:1)*dt)/d,dx=(dest.x-u.x)*k,dz=(dest.z-u.z)*k;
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
 if(pressure(defended)>=2&&!pressure(-defended))for(const id of t.hand)if(mounted(cards[id])&&use(id,deploy(-defended),2))return;
 // When a lane is already screened, pressure the open bridge with a mobile win condition.
 if(!urgent&&pressure(defended)>pressure(-defended)&&allies.some(u=>u.lane===defended&&u.hp>0)){
  for(const id of t.hand){
   if((cards[id].structuresOnly||mounted(cards[id]))&&use(id,deploy(-defended,-2.4)))return;
  }
 }
 const x=foes.length?defended:(Math.floor(g.time/9)%2?right:left);
 for(const id of t.hand.filter(id=>cards[id].hp))if(use(id,deploy(x),2))return;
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
 if(g.result||g.horde?.choices.length)return;
 g.elapsed+=dt;
 if(g.horde){spawnHorde(g);g.teams[1].energy+=dt*.18*(g.horde.perks.supply||0)}
 g.time=Math.max(0,g.time-dt);for(const t of Object.values(g.teams)){
  t.energy=Math.min(10,t.energy+dt*.74*(g.overtime?2:1));
  if(t.hand.every(id=>cards[id].cost>t.energy))t.unaffordableTime+=dt;
 }
 g.ai-=dt;if(g.ai<=0){enemyTurn(g);g.ai+=g.stage?.interval??1}
 for(const w of g.winds)w.left-=dt;g.winds=g.winds.filter(w=>w.left>0);
 g.groundSkills=g.groundSkills.filter(zone=>{
  const caster=zone.source;
  if(zone.kind==='cart'){
   const speed=3,dx=caster.lane-zone.x;
   const next={x:zone.x+Math.sign(dx)*Math.min(Math.abs(dx),dt*speed),z:zone.z-caster.side*dt*speed};
   const clear=clearRoute(g,zone,next);
   if(clear){zone.x=next.x;zone.z=next.z}
   zone.left-=dt*speed;
   const impact=nearest(zone,g.units.filter(v=>mobile(v)&&v.side!==caster.side&&distance(zone,v)<.75));
   if(clear&&zone.left>0&&!impact)return true;
   if(impact){zone.x=impact.x;zone.z=impact.z}
   zone.kind='fire';zone.next=g.elapsed;zone.ticks=3;
  }
  if(zone.kind==='rune'){
   if(g.elapsed>=zone.until)return false;
   const victim=g.units.find(v=>mobile(v)&&v.side!==caster.side&&distance(v,zone)<=.48);
   if(!victim)return true;
   strike(g,caster,victim,'bolt',36*caster.factor,zone,0,'伏雷');
   victim.stunnedUntil=g.elapsed+.7;
   return false;
  }
  while(zone.ticks&&g.elapsed>=zone.next){
   for(const v of g.units)if(v.hp>0&&v.side!==caster.side&&Math.abs(v.x-zone.x)<=1.5&&Math.abs(v.z-zone.z)<=.55)
    strike(g,caster,v,'bolt',20*caster.factor,zone,0,'火线');
   zone.next++;zone.ticks--;
  }
  return zone.ticks>0;
 });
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
 if(g.horde){finishHordeTick(g);return}
 finishExchanges(g);
 if(g.practiceLife)return;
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
 return isActiveCard(id)?'background-image:url(./card-art/'+id+'.webp?v=kingdoms-toon4);background-size:cover;background-position:center':'';
}
export const civilizationColors={'魏':'#526fa9','蜀':'#51916a','吴':'#b75949'};
