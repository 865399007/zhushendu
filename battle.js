const hanCardIds=new Set([0,1,2,5,8,10,11,12,13,14,20,21,22,23,24,25,26,27,32,34,36,39]);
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
 ['烽火台','支援建筑','持续 24 秒，周围 2.8 格内友军攻击间隔缩短 25%，同类效果不叠加。',2,170,0,2.8,0],
 ['许褚','虎痴重锤','重装近战，单次攻击高伤害，攻击间隔 1.5 秒。',5,420,65,1.3,1],
 ['典韦','双戟护卫','首次抵消敌兵远程普攻，每 0.8 秒攻击一次。',4,300,32,1.2,1.3],
 ['马超','西凉铁骑','首次攻击造成双倍伤害，高速突进。',4,205,34,1.1,2.3],
 ['孙尚香','疾弦连射','远程射击，每 0.65 秒攻击一次。',3,105,19,3.8,1.5],
 ['大戟士','双戟方阵','双人长兵器近战，较长攻击距离。',3,120,21,1.7,1.15,2],
 ['赫拉克勒斯','狮皮巨棒','重击目标，周围 1.4 格其他敌兵受到半额伤害。',5,400,48,1.25,1.05],
 ['珀耳修斯','镜盾剑士','首次抵消敌兵远程普攻，灵活近战。',3,170,24,1.15,1.75],
 ['半人马','疾风猎手','高速远射，攻击令敌兵减速 35%，持续 1.5 秒。',4,185,24,3.3,2],
 ['弥诺陶洛斯','迷宫战斧','对建筑造成双倍伤害，重甲攻坚。',5,390,36,1.3,1.05],
 ['烈焰塔','火焰机关','持续 26 秒，攻击溅射周围 1.4 格敌兵，半额伤害。',4,270,37,3.2,0],
 ['冰晶塔','寒冰机关','持续 25 秒，远射令敌兵减速 35%，持续 1.5 秒。',3,210,21,4,0],
 ['周瑜','赤壁烈火','半径 2 格，敌兵受到 100 伤害，敌方城塔受到 35 伤害。',4],
 ['波塞冬','寒潮冲击','半径 2.2 格敌兵受到 55 伤害并减速 35%，持续 3 秒。',3],
 ['华佗','青囊回春','半径 2.2 格友方单位恢复 95 生命。',3],
 ['阿瑞斯','战神号令','半径 2.4 格友方移动单位速度提高 35%，持续 5 秒。',3],
 ['雅典娜','神盾庇护','半径 2.2 格友方移动单位获得一次远程格挡。',3],
 ['司马懿','幽风退阵','半径 2 格敌方移动单位受到 45 伤害并被推开 1.2 格。',3]
].map(([name,title,desc,cost,hp,dmg,range,speed,count=1],id)=>({id,name,title,desc,cost,hp,dmg,range,speed,count,stationary:speed===0,civilization:hanCardIds.has(id)?'华夏文明':'希腊文明'}));
// Append-only expansion: IDs 0–39 and existing saves remain unchanged.
const expansionCards=[
 {
  "name": "白起",
  "title": "武安破阵",
  "cost": 5,
  "hp": 390,
  "dmg": 45,
  "range": 1.3,
  "speed": 1.15,
  "role": "sword",
  "ability": "splash",
  "interval": 1.25,
  "count": 1,
  "civilization": "华夏文明",
  "stationary": false,
  "desc": "攻击间隔 1.25 秒。攻击使目标周围 1.4 格内其他敌兵受到半额伤害。"
 },
 {
  "name": "项羽",
  "title": "霸王横扫",
  "cost": 6,
  "hp": 540,
  "dmg": 58,
  "range": 1.4,
  "speed": 1.05,
  "role": "spear",
  "ability": "splash",
  "interval": 1.4,
  "count": 1,
  "civilization": "华夏文明",
  "stationary": false,
  "desc": "攻击间隔 1.4 秒。攻击使目标周围 1.4 格内其他敌兵受到半额伤害。"
 },
 {
  "name": "霍去病",
  "title": "封狼居胥",
  "cost": 4,
  "hp": 230,
  "dmg": 33,
  "range": 1.2,
  "speed": 2.4,
  "role": "cavalry",
  "ability": "charge",
  "interval": 1.05,
  "count": 1,
  "civilization": "华夏文明",
  "stationary": false,
  "desc": "攻击间隔 1.05 秒。首次攻击造成双倍伤害。"
 },
 {
  "name": "孙武",
  "title": "兵法奇谋",
  "cost": 3,
  "hp": 0,
  "dmg": 0,
  "range": 2.5,
  "speed": 0,
  "role": "spell",
  "ability": "haste",
  "interval": 1,
  "count": 1,
  "civilization": "华夏文明",
  "stationary": false,
  "spell": "haste",
  "spellRadius": 2.5,
  "desc": "半径 2.5 格内友方移动单位速度提高 35%，持续 5 秒。"
 },
 {
  "name": "秦始皇",
  "title": "秦军号令",
  "cost": 4,
  "hp": 0,
  "dmg": 0,
  "range": 2.5,
  "speed": 0,
  "role": "spell",
  "ability": "shield",
  "interval": 1,
  "count": 1,
  "civilization": "华夏文明",
  "stationary": false,
  "spell": "shield",
  "spellRadius": 2.5,
  "desc": "半径 2.5 格内友方移动单位获得一次远程格挡。"
 },
 {
  "name": "秦弩兵",
  "title": "劲弩齐射",
  "cost": 3,
  "hp": 88,
  "dmg": 25,
  "range": 4,
  "speed": 1.25,
  "role": "crossbow",
  "ability": "",
  "interval": 1.15,
  "count": 2,
  "civilization": "华夏文明",
  "stationary": false,
  "desc": "双人部署。攻击间隔 1.15 秒。普通攻击。"
 },
 {
  "name": "陌刀兵",
  "title": "斩阵长刀",
  "cost": 4,
  "hp": 290,
  "dmg": 38,
  "range": 1.6,
  "speed": 1.1,
  "role": "sword",
  "ability": "splash",
  "interval": 1.25,
  "count": 1,
  "civilization": "华夏文明",
  "stationary": false,
  "desc": "攻击间隔 1.25 秒。攻击使目标周围 1.4 格内其他敌兵受到半额伤害。"
 },
 {
  "name": "虎贲军",
  "title": "御前重卫",
  "cost": 4,
  "hp": 320,
  "dmg": 31,
  "range": 1.3,
  "speed": 1.25,
  "role": "shield",
  "ability": "shield",
  "interval": 1.1,
  "count": 1,
  "civilization": "华夏文明",
  "stationary": false,
  "desc": "攻击间隔 1.1 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "铁骑",
  "title": "铁甲奔袭",
  "cost": 4,
  "hp": 260,
  "dmg": 32,
  "range": 1.15,
  "speed": 2,
  "role": "cavalry",
  "ability": "charge",
  "interval": 1.15,
  "count": 1,
  "civilization": "华夏文明",
  "stationary": false,
  "desc": "攻击间隔 1.15 秒。首次攻击造成双倍伤害。"
 },
 {
  "name": "战车",
  "title": "车轮破阵",
  "cost": 5,
  "hp": 390,
  "dmg": 37,
  "range": 1.45,
  "speed": 1.65,
  "role": "chariot",
  "ability": "siege",
  "interval": 1.4,
  "count": 1,
  "civilization": "华夏文明",
  "stationary": false,
  "desc": "攻击间隔 1.4 秒。对建筑造成双倍伤害。"
 },
 {
  "name": "亚历山大大帝",
  "title": "伙伴冲锋",
  "cost": 5,
  "hp": 350,
  "dmg": 43,
  "range": 1.35,
  "speed": 2,
  "role": "cavalry",
  "ability": "charge",
  "interval": 1.2,
  "count": 1,
  "civilization": "希腊文明",
  "stationary": false,
  "desc": "攻击间隔 1.2 秒。首次攻击造成双倍伤害。"
 },
 {
  "name": "列奥尼达",
  "title": "温泉关壁垒",
  "cost": 5,
  "hp": 440,
  "dmg": 36,
  "range": 1.4,
  "speed": 1.05,
  "role": "shield",
  "ability": "shield",
  "interval": 1.05,
  "count": 1,
  "civilization": "希腊文明",
  "stationary": false,
  "desc": "攻击间隔 1.05 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "赫克托尔",
  "title": "特洛伊之盾",
  "cost": 4,
  "hp": 310,
  "dmg": 33,
  "range": 1.2,
  "speed": 1.35,
  "role": "shield",
  "ability": "shield",
  "interval": 1,
  "count": 1,
  "civilization": "希腊文明",
  "stationary": false,
  "desc": "攻击间隔 1 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "斯巴达重步兵",
  "title": "圆盾长矛",
  "cost": 4,
  "hp": 185,
  "dmg": 24,
  "range": 1.5,
  "speed": 1.05,
  "role": "shield",
  "ability": "shield",
  "interval": 1.15,
  "count": 2,
  "civilization": "希腊文明",
  "stationary": false,
  "desc": "双人部署。攻击间隔 1.15 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "马其顿长枪兵",
  "title": "萨里沙方阵",
  "cost": 3,
  "hp": 110,
  "dmg": 22,
  "range": 1.9,
  "speed": 1.15,
  "role": "spear",
  "ability": "",
  "interval": 1.1,
  "count": 2,
  "civilization": "希腊文明",
  "stationary": false,
  "desc": "双人部署。攻击间隔 1.1 秒。普通攻击。"
 },
 {
  "name": "伙伴骑兵",
  "title": "重骑突击",
  "cost": 4,
  "hp": 210,
  "dmg": 35,
  "range": 1.2,
  "speed": 2.2,
  "role": "cavalry",
  "ability": "charge",
  "interval": 1.15,
  "count": 1,
  "civilization": "希腊文明",
  "stationary": false,
  "desc": "攻击间隔 1.15 秒。首次攻击造成双倍伤害。"
 },
 {
  "name": "凯撒",
  "title": "军团锋芒",
  "cost": 5,
  "hp": 350,
  "dmg": 42,
  "range": 1.2,
  "speed": 1.25,
  "role": "sword",
  "ability": "rally",
  "interval": 1.05,
  "count": 1,
  "civilization": "罗马文明",
  "stationary": false,
  "desc": "攻击间隔 1.05 秒。部署时令 2.5 格内友方移动单位速度提高 35%，持续 3 秒。"
 },
 {
  "name": "西庇阿",
  "title": "非洲征服者",
  "cost": 4,
  "hp": 275,
  "dmg": 37,
  "range": 1.3,
  "speed": 1.45,
  "role": "sword",
  "ability": "execute",
  "interval": 1.05,
  "count": 1,
  "civilization": "罗马文明",
  "stationary": false,
  "desc": "攻击间隔 1.05 秒。对生命低于一半的敌兵造成双倍伤害。"
 },
 {
  "name": "图拉真",
  "title": "帝国军威",
  "cost": 5,
  "hp": 400,
  "dmg": 40,
  "range": 1.25,
  "speed": 1.1,
  "role": "shield",
  "ability": "shield",
  "interval": 1.2,
  "count": 1,
  "civilization": "罗马文明",
  "stationary": false,
  "desc": "攻击间隔 1.2 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "罗马军团",
  "title": "盾墙推进",
  "cost": 4,
  "hp": 160,
  "dmg": 24,
  "range": 1.25,
  "speed": 1.15,
  "role": "shield",
  "ability": "shield",
  "interval": 1.15,
  "count": 2,
  "civilization": "罗马文明",
  "stationary": false,
  "desc": "双人部署。攻击间隔 1.15 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "百夫长",
  "title": "军团领队",
  "cost": 3,
  "hp": 220,
  "dmg": 25,
  "range": 1.2,
  "speed": 1.45,
  "role": "sword",
  "ability": "rally",
  "interval": 1,
  "count": 1,
  "civilization": "罗马文明",
  "stationary": false,
  "desc": "攻击间隔 1 秒。部署时令 2.5 格内友方移动单位速度提高 35%，持续 3 秒。"
 },
 {
  "name": "禁卫军",
  "title": "皇室铁盾",
  "cost": 5,
  "hp": 420,
  "dmg": 39,
  "range": 1.25,
  "speed": 1.1,
  "role": "shield",
  "ability": "shield",
  "interval": 1.2,
  "count": 1,
  "civilization": "罗马文明",
  "stationary": false,
  "desc": "攻击间隔 1.2 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "蝎弩",
  "title": "罗马远射机关",
  "cost": 4,
  "hp": 250,
  "dmg": 42,
  "range": 4.7,
  "speed": 0,
  "role": "siege",
  "ability": "",
  "interval": 1.65,
  "count": 1,
  "civilization": "罗马文明",
  "stationary": true,
  "desc": "部署固定机关，持续 28 秒。攻击间隔 1.65 秒。普通攻击。"
 },
 {
  "name": "朗纳尔",
  "title": "北海突袭",
  "cost": 4,
  "hp": 300,
  "dmg": 35,
  "range": 1.3,
  "speed": 1.6,
  "role": "axe",
  "ability": "rally",
  "interval": 1.1,
  "count": 1,
  "civilization": "维京文明",
  "stationary": false,
  "desc": "攻击间隔 1.1 秒。部署时令 2.5 格内友方移动单位速度提高 35%，持续 3 秒。"
 },
 {
  "name": "比约恩",
  "title": "铁骨狂怒",
  "cost": 5,
  "hp": 420,
  "dmg": 40,
  "range": 1.3,
  "speed": 1.2,
  "role": "axe",
  "ability": "rage",
  "interval": 1.2,
  "count": 1,
  "civilization": "维京文明",
  "stationary": false,
  "desc": "攻击间隔 1.2 秒。生命低于一半时攻击间隔缩短至 0.6 秒。"
 },
 {
  "name": "伊瓦尔",
  "title": "破盾突击",
  "cost": 4,
  "hp": 240,
  "dmg": 37,
  "range": 1.3,
  "speed": 1.65,
  "role": "axe",
  "ability": "execute",
  "interval": 1.05,
  "count": 1,
  "civilization": "维京文明",
  "stationary": false,
  "desc": "攻击间隔 1.05 秒。对生命低于一半的敌兵造成双倍伤害。"
 },
 {
  "name": "狂战士",
  "title": "狂怒双斧",
  "cost": 3,
  "hp": 200,
  "dmg": 26,
  "range": 1.1,
  "speed": 1.65,
  "role": "axe",
  "ability": "rage",
  "interval": 1,
  "count": 1,
  "civilization": "维京文明",
  "stationary": false,
  "desc": "攻击间隔 1 秒。生命低于一半时攻击间隔缩短至 0.6 秒。"
 },
 {
  "name": "盾斧兵",
  "title": "北境盾阵",
  "cost": 3,
  "hp": 135,
  "dmg": 22,
  "range": 1.15,
  "speed": 1.3,
  "role": "shield",
  "ability": "shield",
  "interval": 1.15,
  "count": 2,
  "civilization": "维京文明",
  "stationary": false,
  "desc": "双人部署。攻击间隔 1.15 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "维京掷斧手",
  "title": "飞斧投掷",
  "cost": 3,
  "hp": 130,
  "dmg": 29,
  "range": 3.2,
  "speed": 1.35,
  "role": "throw",
  "ability": "",
  "interval": 1.25,
  "count": 1,
  "civilization": "维京文明",
  "stationary": false,
  "desc": "攻击间隔 1.25 秒。普通攻击。"
 },
 {
  "name": "拉美西斯二世",
  "title": "法老战车",
  "cost": 5,
  "hp": 350,
  "dmg": 40,
  "range": 3.4,
  "speed": 1.7,
  "role": "chariot",
  "ability": "splash",
  "interval": 1.5,
  "count": 1,
  "civilization": "埃及文明",
  "stationary": false,
  "desc": "攻击间隔 1.5 秒。攻击使目标周围 1.4 格内其他敌兵受到半额伤害。"
 },
 {
  "name": "图特摩斯三世",
  "title": "尼罗突击",
  "cost": 4,
  "hp": 260,
  "dmg": 35,
  "range": 1.25,
  "speed": 1.65,
  "role": "spear",
  "ability": "charge",
  "interval": 1.05,
  "count": 1,
  "civilization": "埃及文明",
  "stationary": false,
  "desc": "攻击间隔 1.05 秒。首次攻击造成双倍伤害。"
 },
 {
  "name": "埃及战车",
  "title": "沙漠弓车",
  "cost": 4,
  "hp": 245,
  "dmg": 30,
  "range": 3.5,
  "speed": 1.8,
  "role": "chariot",
  "ability": "",
  "interval": 1.15,
  "count": 1,
  "civilization": "埃及文明",
  "stationary": false,
  "desc": "攻击间隔 1.15 秒。普通攻击。"
 },
 {
  "name": "法老卫队",
  "title": "黄金盾卫",
  "cost": 4,
  "hp": 180,
  "dmg": 23,
  "range": 1.25,
  "speed": 1.1,
  "role": "shield",
  "ability": "shield",
  "interval": 1.15,
  "count": 2,
  "civilization": "埃及文明",
  "stationary": false,
  "desc": "双人部署。攻击间隔 1.15 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "祭司",
  "title": "圣河祝福",
  "cost": 3,
  "hp": 135,
  "dmg": 12,
  "range": 3,
  "speed": 1.1,
  "role": "staff",
  "ability": "heal",
  "interval": 1.7,
  "count": 1,
  "civilization": "埃及文明",
  "stationary": false,
  "desc": "攻击间隔 1.7 秒。优先治疗 2.8 格内受伤友军，每次恢复 35 生命；无治疗目标时普通攻击。"
 },
 {
  "name": "埃及弓箭手",
  "title": "尼罗箭雨",
  "cost": 3,
  "hp": 75,
  "dmg": 18,
  "range": 3.8,
  "speed": 1.35,
  "role": "bow",
  "ability": "",
  "interval": 0.95,
  "count": 2,
  "civilization": "埃及文明",
  "stationary": false,
  "desc": "双人部署。攻击间隔 0.95 秒。普通攻击。"
 },
 {
  "name": "铁木真",
  "title": "苍狼突袭",
  "cost": 5,
  "hp": 320,
  "dmg": 40,
  "range": 1.25,
  "speed": 2.3,
  "role": "cavalry",
  "ability": "rally",
  "interval": 1.15,
  "count": 1,
  "civilization": "蒙古文明",
  "stationary": false,
  "desc": "攻击间隔 1.15 秒。部署时令 2.5 格内友方移动单位速度提高 35%，持续 3 秒。"
 },
 {
  "name": "速不台",
  "title": "草原合围",
  "cost": 4,
  "hp": 0,
  "dmg": 0,
  "range": 2.3,
  "speed": 0,
  "role": "spell",
  "ability": "slow",
  "interval": 1,
  "count": 1,
  "civilization": "蒙古文明",
  "stationary": false,
  "spell": "slow",
  "spellRadius": 2.3,
  "desc": "半径 2.3 格内敌兵受到 65 伤害并减速 35%，持续 3 秒。"
 },
 {
  "name": "蒙古弓骑兵",
  "title": "骑射游击",
  "cost": 4,
  "hp": 165,
  "dmg": 25,
  "range": 3.6,
  "speed": 2.15,
  "role": "mountedBow",
  "ability": "slow",
  "interval": 1.1,
  "count": 1,
  "civilization": "蒙古文明",
  "stationary": false,
  "desc": "攻击间隔 1.1 秒。攻击令敌兵减速 35%，持续 1.5 秒。"
 },
 {
  "name": "怯薛军",
  "title": "大汗亲卫",
  "cost": 4,
  "hp": 275,
  "dmg": 33,
  "range": 1.25,
  "speed": 1.95,
  "role": "cavalry",
  "ability": "shield",
  "interval": 1.1,
  "count": 1,
  "civilization": "蒙古文明",
  "stationary": false,
  "desc": "攻击间隔 1.1 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "蒙古重装骑兵",
  "title": "铁蹄冲阵",
  "cost": 5,
  "hp": 350,
  "dmg": 39,
  "range": 1.3,
  "speed": 1.8,
  "role": "cavalry",
  "ability": "charge",
  "interval": 1.3,
  "count": 1,
  "civilization": "蒙古文明",
  "stationary": false,
  "desc": "攻击间隔 1.3 秒。首次攻击造成双倍伤害。"
 },
 {
  "name": "源义经",
  "title": "八艘飞渡",
  "cost": 4,
  "hp": 245,
  "dmg": 34,
  "range": 1.2,
  "speed": 1.85,
  "role": "sword",
  "ability": "execute",
  "interval": 0.95,
  "count": 1,
  "civilization": "日本文明",
  "stationary": false,
  "desc": "攻击间隔 0.95 秒。对生命低于一半的敌兵造成双倍伤害。"
 },
 {
  "name": "武田信玄",
  "title": "风林火山",
  "cost": 5,
  "hp": 340,
  "dmg": 39,
  "range": 1.3,
  "speed": 1.95,
  "role": "cavalry",
  "ability": "rally",
  "interval": 1.2,
  "count": 1,
  "civilization": "日本文明",
  "stationary": false,
  "desc": "攻击间隔 1.2 秒。部署时令 2.5 格内友方移动单位速度提高 35%，持续 3 秒。"
 },
 {
  "name": "本多忠胜",
  "title": "蜻蛉切",
  "cost": 5,
  "hp": 420,
  "dmg": 46,
  "range": 1.75,
  "speed": 1.15,
  "role": "spear",
  "ability": "splash",
  "interval": 1.3,
  "count": 1,
  "civilization": "日本文明",
  "stationary": false,
  "desc": "攻击间隔 1.3 秒。攻击使目标周围 1.4 格内其他敌兵受到半额伤害。"
 },
 {
  "name": "德川家康",
  "title": "三河坚阵",
  "cost": 4,
  "hp": 310,
  "dmg": 30,
  "range": 1.25,
  "speed": 1.25,
  "role": "shield",
  "ability": "shield",
  "interval": 1.05,
  "count": 1,
  "civilization": "日本文明",
  "stationary": false,
  "desc": "攻击间隔 1.05 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "武士",
  "title": "居合斩",
  "cost": 3,
  "hp": 215,
  "dmg": 30,
  "range": 1.15,
  "speed": 1.55,
  "role": "sword",
  "ability": "execute",
  "interval": 1.05,
  "count": 1,
  "civilization": "日本文明",
  "stationary": false,
  "desc": "攻击间隔 1.05 秒。对生命低于一半的敌兵造成双倍伤害。"
 },
 {
  "name": "足轻",
  "title": "长枪合阵",
  "cost": 2,
  "hp": 80,
  "dmg": 15,
  "range": 1.55,
  "speed": 1.35,
  "role": "spear",
  "ability": "",
  "interval": 1.1,
  "count": 2,
  "civilization": "日本文明",
  "stationary": false,
  "desc": "双人部署。攻击间隔 1.1 秒。普通攻击。"
 },
 {
  "name": "铁炮兵",
  "title": "火绳枪齐射",
  "cost": 4,
  "hp": 105,
  "dmg": 46,
  "range": 4.4,
  "speed": 1.05,
  "role": "gun",
  "ability": "",
  "interval": 1.8,
  "count": 1,
  "civilization": "日本文明",
  "stationary": false,
  "desc": "攻击间隔 1.8 秒。普通攻击。"
 },
 {
  "name": "骑马武士",
  "title": "马上突击",
  "cost": 4,
  "hp": 215,
  "dmg": 35,
  "range": 1.3,
  "speed": 2.05,
  "role": "cavalry",
  "ability": "charge",
  "interval": 1.15,
  "count": 1,
  "civilization": "日本文明",
  "stationary": false,
  "desc": "攻击间隔 1.15 秒。首次攻击造成双倍伤害。"
 },
 {
  "name": "理查一世",
  "title": "狮心冲锋",
  "cost": 5,
  "hp": 370,
  "dmg": 43,
  "range": 1.3,
  "speed": 1.8,
  "role": "cavalry",
  "ability": "charge",
  "interval": 1.25,
  "count": 1,
  "civilization": "中世纪欧洲文明",
  "stationary": false,
  "desc": "攻击间隔 1.25 秒。首次攻击造成双倍伤害。"
 },
 {
  "name": "贞德",
  "title": "圣旗鼓舞",
  "cost": 4,
  "hp": 245,
  "dmg": 20,
  "range": 1.3,
  "speed": 1.35,
  "role": "staff",
  "ability": "heal",
  "interval": 1.5,
  "count": 1,
  "civilization": "中世纪欧洲文明",
  "stationary": false,
  "desc": "攻击间隔 1.5 秒。优先治疗 2.8 格内受伤友军，每次恢复 35 生命；无治疗目标时普通攻击。"
 },
 {
  "name": "查理曼",
  "title": "法兰克军威",
  "cost": 5,
  "hp": 390,
  "dmg": 39,
  "range": 1.25,
  "speed": 1.25,
  "role": "sword",
  "ability": "rally",
  "interval": 1.2,
  "count": 1,
  "civilization": "中世纪欧洲文明",
  "stationary": false,
  "desc": "攻击间隔 1.2 秒。部署时令 2.5 格内友方移动单位速度提高 35%，持续 3 秒。"
 },
 {
  "name": "亚瑟王",
  "title": "王者圣剑",
  "cost": 5,
  "hp": 360,
  "dmg": 46,
  "range": 1.3,
  "speed": 1.35,
  "role": "sword",
  "ability": "splash",
  "interval": 1.25,
  "count": 1,
  "civilization": "中世纪欧洲文明",
  "stationary": false,
  "desc": "攻击间隔 1.25 秒。攻击使目标周围 1.4 格内其他敌兵受到半额伤害。"
 },
 {
  "name": "重甲骑士",
  "title": "重甲冲锋",
  "cost": 5,
  "hp": 360,
  "dmg": 41,
  "range": 1.3,
  "speed": 1.75,
  "role": "cavalry",
  "ability": "charge",
  "interval": 1.3,
  "count": 1,
  "civilization": "中世纪欧洲文明",
  "stationary": false,
  "desc": "攻击间隔 1.3 秒。首次攻击造成双倍伤害。"
 },
 {
  "name": "长弓手",
  "title": "百步长弓",
  "cost": 3,
  "hp": 100,
  "dmg": 29,
  "range": 4.8,
  "speed": 1.2,
  "role": "bow",
  "ability": "",
  "interval": 1.5,
  "count": 1,
  "civilization": "中世纪欧洲文明",
  "stationary": false,
  "desc": "攻击间隔 1.5 秒。普通攻击。"
 },
 {
  "name": "十字军",
  "title": "十字盾墙",
  "cost": 4,
  "hp": 175,
  "dmg": 25,
  "range": 1.25,
  "speed": 1.15,
  "role": "shield",
  "ability": "shield",
  "interval": 1.15,
  "count": 2,
  "civilization": "中世纪欧洲文明",
  "stationary": false,
  "desc": "双人部署。攻击间隔 1.15 秒。初始拥有一次敌兵远程普攻格挡。"
 },
 {
  "name": "攻城投石车",
  "title": "巨石投射",
  "cost": 5,
  "hp": 310,
  "dmg": 53,
  "range": 4.8,
  "speed": 0,
  "role": "catapult",
  "ability": "splash",
  "interval": 2,
  "count": 1,
  "civilization": "中世纪欧洲文明",
  "stationary": true,
  "desc": "部署固定机关，持续 28 秒。攻击间隔 2 秒。攻击使目标周围 1.4 格内其他敌兵受到半额伤害。"
 }
];
for(const card of expansionCards)cards.push({...card,id:cards.length});
// Current 50-card release. Keep all original IDs and retired card records for save compatibility.
const activeIds=new Set([0,2,3,4,6,8,10,11,16,17,18,20,21,22,33,34,35,36,37,38,56,57,58,59,60,63,64,65,66,68,69,70,72,73,74,75,76,77,78,79,81,82,84,85,86,88,89,91,92,93]);
export const isActiveCard=id=>Number.isInteger(id)&&activeIds.has(id);
// Subutai is now a mounted commander, not a one-off spell.
Object.assign(cards[76],{hp:260,dmg:35,range:1.25,speed:2.1,role:'cavalry',ability:'charge',interval:1.1,count:1,stationary:false,title:'草原冲锋',desc:'高速骑兵，首次攻击造成双倍伤害。'});
delete cards[76].spell;
delete cards[76].spellRadius;
cards[73].name='埃及祭司';
const neutralNames={4:'连锁雷霆',34:'烈焰轰击',35:'寒潮冲击',36:'回春术',37:'战争号令',38:'护盾庇护'};
for(const [id,name] of Object.entries(neutralNames)){cards[id].name=name;cards[id].title='一次性技能'}
for(const card of cards){if(!card.hp||card.stationary)card.civilization=null;}
export const activeCards=cards.filter(c=>isActiveCard(c.id));
export const civilizations=[...new Set(activeCards.map(c=>c.civilization).filter(Boolean))];
export const cardCivilizationName=c=>c.civilization||'中立';
export const cardType=c=>c.stationary?'building':c.hp?'summon':'consumable';
export const cardTypeName=c=>c.stationary?'建筑卡':c.hp?'召唤卡':'消耗卡';
export const starterDeck=[0,2,3,4,6,10,20,22];
export function repairDeck(order,levels){
 const owned=id=>isActiveCard(id)&&(!levels||levels[id]>0);
 const used=new Set();
 const slots=Array.from({length:8},(_,i)=>{const id=order?.[i];if(owned(id)&&!used.has(id)){used.add(id);return id}return null});
 const choices=[...new Set([...starterDeck,...activeCards.map(c=>c.id)])].filter(id=>owned(id)&&!used.has(id));
 return slots.map(id=>id===null?choices.shift():id).filter(id=>id!==undefined);
}
export const marks=Array.from('矛羽弩翼霆風岳盾騎戍龍膽箭刃陣月岩踵衛魂弦砲烽锤戟骑弓阵狮镜猎斧焰冰火潮医战盾风');
marks.push(...expansionCards.map(c=>c.name[0]));
export const isHan=id=>cards[id]?.civilization==='华夏文明';
export const startsUnlocked=id=>isActiveCard(id)&&(starterDeck.includes(id)||id===21);
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const nearest=(a,targets)=>targets.reduce((pick,b)=>!pick||distance(a,b)<distance(a,pick)?b:pick,null);
export const arenas=[
 {name:'赤壁江渡',bridge:3,tower:3,depth:5.7,tip:'木桥正对箭塔，适合前排掩护弩手推进。'},
 {name:'玉门沙关',bridge:4.7,tower:3.7,depth:6.3,tip:'双桥分居外翼，换路支援距离较长。'},
 {name:'霜柱神殿',bridge:1.9,tower:3.7,depth:5.3,tip:'双桥靠近中轴，远程兵更容易支援邻桥。'}
];
export const lane=(g,x)=>x<0?-g.arena.bridge:g.arena.bridge;
const deck=(order=starterDeck,levels=[])=>({energy:6,hand:order.slice(0,4),queue:order.slice(4),levels});
export function battle(profile,arena=arenas[0]){
 const rivalPools=[
  ['关羽','赵云','连弩营','凯撒','罗马军团','百夫长','连弩台','烈焰轰击'],
  ['铁木真','蒙古弓骑兵','速不台','怯薛军','拉美西斯二世','埃及祭司','法老卫队','寒潮冲击'],
  ['朗纳尔','狂战士','维京掷斧手','本多忠胜','铁炮兵','重甲骑士','长弓手','冰晶塔']
 ];
 const rival=rivalPools[Math.max(0,arenas.indexOf(arena))].map(name=>cards.find(c=>c.name===name).id);
 const buildings=[];
 for(const side of [1,-1])for(const x of [0,-arena.tower,arena.tower]){
 const core=x===0,hp=core?1450:820;
 buildings.push({side,x,z:side*(core?8:arena.depth),core,building:true,hp,max:hp,range:4.1,dmg:35,cd:0});
 }
 return {arena,buildings,units:[],winds:[],events:[],teams:{1:deck(repairDeck(profile?.deck||starterDeck),profile?.levels),'-1':deck(rival)},time:120,ai:1,result:null};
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
export const spellRadii={34:2,35:2.2,36:2.2,37:2.4,38:2.2};
const spellMode=id=>cards[id]?.spell||({34:'fire',35:'slow',36:'heal',37:'haste',38:'shield',39:'push'})[id];
const allySpell=id=>['heal','haste','shield'].includes(spellMode(id));
export function spellTargets(g,side,id,p){
 const mode=spellMode(id),ally=allySpell(id);
 const pool=mode==='fire'?[...g.units,...g.buildings]:g.units;
 return pool.filter(u=>u.hp>0&&u.side===(ally?side:-side)&&distance(u,p)<=spellRadii[id]&&
  (mode==='heal'?u.hp<u.max:['haste','shield','push'].includes(mode)?!u.stationary:true));
}
export function valid(g,side,id,p){
 if(!isActiveCard(id)||!p||!Number.isFinite(p.x)||!Number.isFinite(p.z))return false;
 if(spellRadii[id])return Math.abs(p.x)<=6.38&&Math.abs(p.z)<=9.42&&spellTargets(g,side,id,p).length>0;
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
 const blocked=target.shield && kind==='shot' && !source?.building;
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
 else if(spellRadii[id]){
  const mode=spellMode(id),targets=spellTargets(g,side,id,p);
  g.events.push({kind:'spell',spell:id,to:point(p),radius:spellRadii[id]});
  for(const u of targets){
   if(mode==='heal'){const amount=Math.min(u.max-u.hp,Math.round(95*factor));u.hp+=amount;g.events.push({kind:'heal',target:u,to:point(u),hp:u.hp,amount,side})}
   else if(mode==='haste')u.haste=Math.max(u.haste||0,5*factor);
   else if(mode==='shield')u.shield=true;
   else{
    strike(g,null,u,'bolt',Math.round((mode==='fire'?(u.building?35:100):mode==='slow'?(c.spell?65:55):45)*factor),p,0);
    if(mode==='slow'&&!u.building)u.slow=Math.max(u.slow||0,3*factor);
    if(mode==='push'&&!u.stationary&&u.hp){const dx=u.x-p.x,dz=u.z-p.z,d=Math.hypot(dx,dz);u.push={x:d?dx/d:0,z:d?dz/d:-side,left:u.id===6?.6:1.2}}
   }
  }
 }
 else for(let i=0;i<c.count;i++){const x=p.x+(c.count===2?(i-.5)*.54:0);g.units.push({...c,x,z:p.z,side,hp:Math.round(c.hp*factor),max:Math.round(c.hp*factor),dmg:Math.round(c.dmg*factor),cd:0,life:({20:30,21:28,22:24,32:26,33:25})[id]??(c.stationary?28:undefined),lane:lane(g,p.x),used:false,shield:[7,18,24,29].includes(id)||c.ability==='shield',haste:0,facing:{x:0,z:-side}})}
 if(c.ability==='rally'&&c.hp){for(const u of g.units)if(u.side===side&&u.hp&&!u.stationary&&distance(u,p)<=2.5)u.haste=Math.max(u.haste||0,3*factor);g.events.push({kind:'haste',to:point(p)})}
 return true;
}
export function downwind(g,u){return (u.id===2||u.id===7)&&g.winds.some(w=>w.side===u.side&&distance(u,w)<=3)}
function slide(g,u,dx,dz){
 for(const [x,z] of [[dx,dz],[dx,0],[0,dz]])if((x||z)&&walkable(g,{x:u.x+x,z:u.z+z})){u.x+=x;u.z+=z;return true}return false;
}
function attack(g,u,target,enemies){
 const intervals={12:1.6,13:.55,16:1.7,20:.65,21:2,23:1.5,24:.8,26:.65,32:1.3,33:1.1};
 u.cd=(u.id===17||u.ability==='rage')&&u.hp<u.max/2?.6:u.interval||intervals[u.id]||1;
 if(!u.building&&!u.stationary&&g.units.some(v=>v.id===22&&v.side===u.side&&v.hp>0&&distance(v,u)<=v.range))u.cd*=.75;
 const firstCharge=(u.id===11||u.id===25||u.ability==='charge')&&!u.used;
 const siege=(u.id===14||u.id===31||u.ability==='siege')&&(target.building||target.stationary);
 const execute=(u.id===19||u.ability==='execute')&&!target.building&&target.hp<target.max/2;
 const power=(firstCharge||siege||execute)?2*u.dmg:u.dmg;
 const kind=u.range>2?'shot':'hit';
 const blocked=target.shield&&kind==='shot'&&!u.building;
 strike(g,u,target,kind,power,point(u),0);
 if(firstCharge)u.used=true;
 if(([15,30,33].includes(u.id)||u.ability==='slow')&&!target.building&&!blocked)target.slow=Math.max(target.slow||0,1.5);
 const radius=u.id===10?1.3:(u.id===16||u.id===21)?1.5:([28,32].includes(u.id)||u.ability==='splash')?1.4:0;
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
 if(u.ability==='heal'&&u.cd<=0){
  const ally=nearest(u,g.units.filter(v=>v!==u&&v.side===u.side&&v.hp>0&&v.hp<v.max&&distance(u,v)<=2.8));
  if(ally){const amount=Math.min(ally.max-ally.hp,Math.round(35*(u.max/cards[u.id].hp)));ally.hp+=amount;u.cd=u.interval;g.events.push({kind:'heal',target:ally,to:point(ally),hp:ally.hp,amount,side:u.side});return}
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
 for(const id of t.hand.filter(id=>spellRadii[id])){
  const candidates=allySpell(id)?allies:foes;
  for(const u of candidates)if((spellTargets(g,s,id,u).length>=2||urgent&&!allySpell(id))&&use(id,u))return;
 }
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

const artColors=['#b78d56','#7c8f9e','#b68a55','#a15a65','#8a9981','#bb945a','#799aa4','#689d91','#986b54','#ca6d37','#75a9c5','#cf6940','#639eaf','#7da97a','#aa654d','#a7b3bd','#816aa8'];
const motifs=[
 'M110 150l40-85 9 5-40 85z M122 53l31-13 25 29-34 20z',
 'M30 46l18 9 8 100-10 2z M145 46l-18 9-8 100 10 2z',
 'M29 135l30-37 74 1 32 30-16 31H39z M132 100l15-36 22 17-11 38z',
 'M139 60q45 40 0 85l-5-3q36-38 0-79z M138 60h4v85h-4z',
 'M32 40l-13 34 15 13 15-13z M30 80h7v90h-7z M157 40l-15 34 15 13 15-13z M154 80h7v90h-7z',
 'M125 150l21-91 14 3-21 91z M133 38l22-8 22 21-16 39-30-10z',
 'M43 109l-21 27 20 24 31-21-7-32z M122 146l29-66 8 6-24 67z',
 'M26 137l37-36 71 8 22 40-28 15H39z M138 62q45 40 0 84l-4-3q36-39 0-79z',
 'M130 147l24-81 9 3-24 81z M120 59l31-18 29 24-18 28-29-7z M72 71l-28-28 6 36z M118 71l28-28-6 36z',
 'M96 28l-18 45 24-12-5 24 27-16-5 35-23 23-25-23-8-35 22 12z',
 'M96 26l31 48-31 34-31-34z M96 38l12 36-12 20-12-20z',
 'M96 35l-15 47 28-13-7 35 37-30-8 58-35 33-39-29-12-47 26 17z',
 'M25 121q37-66 78-31t64-37q8 72-36 86t-106-18z',
 'M80 53h32v39h39v32h-39v39H80v-39H41V92h39z',
 'M96 36l18 37 40 6-29 29 7 41-36-19-36 19 7-41-29-29 40-6z',
 'M96 38l54 20v49q-8 38-54 57-46-19-54-57V58z',
 'M25 97q33-42 85-22t47-22q-5 36-47 34t-85 18z M26 125q45-28 85-7t48-14q-15 35-48 24t-85 4z M44 150q33-17 63-4l-3 10q-30-12-60 1z'
];
export function cardArtStyle(id){
 if(id>=40)return expansionArt(cards[id]);
 if(id<23)return 'background-position:'+(id%6)*20+'% '+(Math.floor(id/6)*100/3)+'%';
 const k=id-23,col=artColors[k];
 const unit='<path d="M47 164l12-64 37-20 37 20 12 64z" fill="#314e50"/><path d="M58 110l38 20 37-20-10 54H69z" fill="'+col+'"/><path d="M69 63l27-13 27 13 7 34-34 25-34-25z" fill="#d9b383"/><path d="M61 70l13-27 44-1 16 28-38 10z" fill="'+col+'"/><path d="M76 85h10m20 0h10" stroke="#35342e" stroke-width="6"/>';
 const tower='<path d="M41 158h110l-10 18H51z" fill="#797363"/><path d="M62 145V86h68v59z" fill="#916c4c"/><path d="M47 86l49-30 49 30-11 14H58z" fill="#526f70"/>';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="192" height="232" viewBox="0 0 192 232"><defs><radialGradient id="a"><stop stop-color="'+col+'"/><stop offset="1" stop-color="#293b3c"/></radialGradient></defs><rect width="192" height="232" fill="url(#a)"/><circle cx="96" cy="94" r="73" fill="none" stroke="#e7d3a0" opacity=".3" stroke-width="2"/><circle cx="96" cy="94" r="60" fill="none" stroke="#e7d3a0" opacity=".2"/><ellipse cx="96" cy="168" rx="66" ry="15" fill="#192d30" opacity=".5"/>'+(k<9?unit:k<11?tower:'')+'<path d="'+motifs[k]+'" fill="'+(k===9||k===11?'#ffbf68':k===10||k===12?'#b9edf8':'#e5dbb6')+'" stroke="#bca578" stroke-width="1.5" stroke-linejoin="round"/></svg>';
 return 'background-image:url(data:image/svg+xml,'+encodeURIComponent(svg).replace(/\(/g,'%28').replace(/\)/g,'%29')+');background-size:cover;background-position:center';
}

export const civilizationColors={'华夏文明':'#b66d50','希腊文明':'#517c9e','罗马文明':'#a44a42','维京文明':'#6d8791','埃及文明':'#ba9350','蒙古文明':'#67866d','日本文明':'#9d5262','中世纪欧洲文明':'#636d9a'};
function expansionArt(c){
 const col=civilizationColors[c.civilization]||'#9b8762',variant=c.id%5;
 const horse=['cavalry','mountedBow','chariot'].includes(c.role)?'<path d="M25 153l28-38 78 1 32 30-13 22H37z" fill="#79593e"/><path d="M125 124l13-40 24 11 7 28-23 13z" fill="#ad8157"/><path d="M42 163v17m88-17v17" stroke="#432e29" stroke-width="9"/>':'';
 const person='<path d="M47 164l12-64 37-20 37 20 12 64z" fill="#304747"/><path d="M58 110l38 20 37-20-10 54H69z" fill="'+col+'"/><path d="M69 63l27-13 27 13 7 34-34 25-34-25z" fill="#d9b383"/><path d="M61 70l13-27 44-1 16 28-38 10z" fill="'+col+'"/><path d="M76 85h10m20 0h10" stroke="#35342e" stroke-width="6"/>';
 const helmets={
  '罗马文明':'<path d="M68 48q27-32 58 0l-7 11H74z" fill="#b84837"/>',
  '维京文明':'<path d="M62 65l13-28 43-1 16 29-20-8-18 17-18-17z" fill="#8f9da0"/>',
  '埃及文明':'<path d="M66 51l30-13 30 13 9 49-20-8-19-40-20 40-19 8z" fill="#c6a45e"/><path d="M72 55l-7 35m55-35l7 35" stroke="#326e89" stroke-width="8"/>',
  '蒙古文明':'<path d="M65 62l31-31 31 31-31 6z" fill="#71543b"/><path d="M66 65v27m60-27v27" stroke="#947f5f" stroke-width="9"/>',
  '日本文明':'<path d="M61 66l12-27h46l12 27-16-5-19-20-19 20zM59 69l-10 20h28V69m56 0l10 20h-28V69" fill="#5a3438"/>',
  '中世纪欧洲文明':'<path d="M69 43h54v50H69z" fill="#819098"/><path d="M76 72h40m-20-25v44" stroke="#34434a" stroke-width="6"/>'
 };
 const weapon={
  sword:'<path d="M136 148l31-80-9-5-37 77zM119 137l26 11-4 8-26-11z" fill="#d6e0d6"/>',
  spear:'<path d="M150 42l-16 30 15 13 15-13zM145 80h8v93h-8z" fill="#e1d6b1"/>',
  shield:'<path d="M30 109l25-13 25 13v35l-25 27-25-27z" fill="#9baea8" stroke="#e7d4a0" stroke-width="5"/>',
  axe:'<path d="M133 158l22-94" stroke="#b48b5e" stroke-width="10"/><path d="M135 51l22-13 24 18-11 38-32-14z" fill="#bac9c8"/>',
  bow:'<path d="M141 53q50 50 0 101m0-101v101M101 104h68" fill="none" stroke="#e0c58c" stroke-width="6"/>',
  crossbow:'<path d="M46 111q50 32 100 0M96 105v55M46 111h100" fill="none" stroke="#dfc798" stroke-width="7"/>',
  mountedBow:'<path d="M141 53q50 50 0 101m0-101v101" fill="none" stroke="#e0c58c" stroke-width="6"/>',
  cavalry:'<path d="M126 141l39-90" stroke="#e2d4ab" stroke-width="7"/><path d="M166 42l-20 25 14 7z" fill="#e1e9e3"/>',
  chariot:'<circle cx="47" cy="159" r="20" fill="#513b32" stroke="#c7a375" stroke-width="7"/><circle cx="144" cy="159" r="20" fill="#513b32" stroke="#c7a375" stroke-width="7"/>',
  throw:'<path d="M142 136l16-62M139 60l24-12 17 20-16 26-21-9z" fill="#bdc9c4" stroke="#8d6948" stroke-width="5"/>',
  gun:'<path d="M40 118l104-39 7 11-104 44z" fill="#394449"/><path d="M40 119l-17 12 16 18 26-16z" fill="#9b6643"/>',
  staff:'<path d="M143 55v115" stroke="#c4a16a" stroke-width="8"/><circle cx="143" cy="52" r="15" fill="#d0e9be" stroke="#ebd5a5" stroke-width="4"/>',
  siege:'<path d="M44 145h104l-15 20H59zM77 130l58-65 10 10-50 67z" fill="#956d46"/><path d="M40 91q55 46 112 0M96 85v73" stroke="#dcc9a1" stroke-width="8" fill="none"/>',
  catapult:'<path d="M40 160h110L128 94H67zM76 145l65-91" stroke="#bb935c" stroke-width="12" fill="none"/><circle cx="145" cy="49" r="15" fill="#899b9d"/>'
 };
 const spell=c.spell==='shield'?'<path d="M96 39l52 23v50q-10 34-52 54-42-20-52-54V62z" fill="#d5e0e6" stroke="#e9ce8a" stroke-width="7"/>':c.spell==='haste'?'<path d="M31 108l65-63 65 63-24 0-41-40-41 40zM31 146l65-63 65 63-24 0-41-40-41 40z" fill="#ecd49a"/>':'<path d="M27 116q45-65 89-39t49-22q10 67-35 88t-103-27z" fill="#b5dbe2"/>';
 const marks=Array.from({length:variant+1},(_,i)=>'<path d="M'+(26+i*9)+' 193l4-7 4 7-4 7z" fill="#e2cf98"/>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="192" height="232" viewBox="0 0 192 232"><defs><radialGradient id="a"><stop stop-color="'+col+'"/><stop offset="1" stop-color="#293b3c"/></radialGradient></defs><rect width="192" height="232" fill="url(#a)"/><circle cx="96" cy="95" r="72" fill="none" stroke="#e7d3a0" opacity=".3" stroke-width="2"/><ellipse cx="96" cy="171" rx="68" ry="15" fill="#182b2e" opacity=".55"/>'+(c.spell?spell:c.stationary?weapon[c.role]:horse+person+(helmets[c.civilization]||'')+(weapon[c.role]||''))+marks+'</svg>';
 return 'background-image:url(data:image/svg+xml,'+encodeURIComponent(svg).replace(/\(/g,'%28').replace(/\)/g,'%29')+');background-size:cover;background-position:center';
}
