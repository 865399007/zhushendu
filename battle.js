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
  "civilization": "欧洲文明",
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
  "civilization": "欧洲文明",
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
  "civilization": "欧洲文明",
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
  "civilization": "欧洲文明",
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
  "civilization": "欧洲文明",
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
  "civilization": "欧洲文明",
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
  "civilization": "欧洲文明",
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
  "civilization": "欧洲文明",
  "stationary": true,
  "desc": "部署固定机关，持续 28 秒。攻击间隔 2 秒。攻击使目标周围 1.4 格内其他敌兵受到半额伤害。"
 }
];
for(const card of expansionCards)cards.push({...card,id:cards.length});
// 58-card roster: 40 civilization heroes, 8 neutral troops, 4 neutral buildings, 6 neutral spells.
// Retain legacy card IDs; append new heroes and keep retired save records.
const newHeroes=[
 {
  "id": 96,
  "name": "吕布",
  "title": "无双战意",
  "cost": 5,
  "hp": 390,
  "dmg": 42,
  "range": 1.45,
  "speed": 1.35,
  "role": "spear",
  "ability": "duel",
  "interval": 1.15,
  "civilization": "华夏文明",
  "desc": "连续攻击同一目标时，每次伤害提高20%，最高提高60%；更换目标后重置。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 97,
  "name": "马略",
  "title": "军团铁律",
  "cost": 4,
  "hp": 290,
  "dmg": 28,
  "range": 1.25,
  "speed": 1.15,
  "role": "shield",
  "ability": "formation",
  "interval": 1.1,
  "civilization": "罗马文明",
  "desc": "自身及2格内友方移动单位受到的伤害降低15%，同类光环不叠加。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 98,
  "name": "庞培",
  "title": "攻城名将",
  "cost": 5,
  "hp": 350,
  "dmg": 37,
  "range": 1.3,
  "speed": 1.3,
  "role": "sword",
  "ability": "siege",
  "interval": 1.2,
  "civilization": "罗马文明",
  "desc": "对城塔和固定建筑造成双倍伤害。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 99,
  "name": "哈拉尔",
  "title": "血战北海",
  "cost": 4,
  "hp": 295,
  "dmg": 36,
  "range": 1.25,
  "speed": 1.5,
  "role": "axe",
  "ability": "killHaste",
  "interval": 1.1,
  "civilization": "维京文明",
  "desc": "击杀敌方移动单位后，4秒内自身攻击间隔缩短25%。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 100,
  "name": "拉格莎",
  "title": "盾女反击",
  "cost": 3,
  "hp": 230,
  "dmg": 26,
  "range": 1.2,
  "speed": 1.45,
  "role": "shield",
  "ability": "parry",
  "interval": 1.05,
  "civilization": "维京文明",
  "desc": "每受到第三次近战攻击，该次伤害减半。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 101,
  "name": "阿努比斯",
  "title": "冥界收割",
  "cost": 5,
  "hp": 370,
  "dmg": 40,
  "range": 1.3,
  "speed": 1.25,
  "role": "staff",
  "ability": "soul",
  "interval": 1.25,
  "civilization": "埃及文明",
  "desc": "击杀敌方移动单位后，恢复65点生命。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 102,
  "name": "荷鲁斯",
  "title": "鹰眼神罚",
  "cost": 4,
  "hp": 205,
  "dmg": 28,
  "range": 4.1,
  "speed": 1.4,
  "role": "bow",
  "ability": "mark",
  "interval": 1.25,
  "civilization": "埃及文明",
  "desc": "命中敌方移动单位后标记3秒，标记期间受到的后续伤害提高15%。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 103,
  "name": "赛特",
  "title": "沙暴之怒",
  "cost": 5,
  "hp": 350,
  "dmg": 38,
  "range": 3.15,
  "speed": 1.15,
  "role": "staff",
  "ability": "storm",
  "interval": 1.35,
  "civilization": "埃及文明",
  "desc": "每第三次攻击对目标周围1.6格其他敌方单位造成60%伤害，并减速35%持续2秒。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 104,
  "name": "哲别",
  "title": "穿云神箭",
  "cost": 4,
  "hp": 180,
  "dmg": 28,
  "range": 4,
  "speed": 2,
  "role": "mountedBow",
  "ability": "pierce",
  "interval": 1.15,
  "civilization": "蒙古文明",
  "desc": "箭矢贯穿目标，对其后方1.7格内同一直线上的一名敌方单位造成70%伤害。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 105,
  "name": "木华黎",
  "title": "铁骑战阵",
  "cost": 4,
  "hp": 285,
  "dmg": 32,
  "range": 1.25,
  "speed": 1.9,
  "role": "cavalry",
  "ability": "cavalryRally",
  "interval": 1.15,
  "civilization": "蒙古文明",
  "desc": "部署时使2.5格内友方骑乘单位攻击间隔缩短25%，持续4秒。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 106,
  "name": "博尔术",
  "title": "亲卫守护",
  "cost": 4,
  "hp": 310,
  "dmg": 30,
  "range": 1.25,
  "speed": 1.85,
  "role": "cavalry",
  "ability": "guardRiders",
  "interval": 1.15,
  "civilization": "蒙古文明",
  "desc": "部署时为2.5格内友方骑乘单位（包括自己）提供一次远程格挡。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 107,
  "name": "织田信长",
  "title": "三段齐射",
  "cost": 5,
  "hp": 190,
  "dmg": 42,
  "range": 4.5,
  "speed": 1.1,
  "role": "gun",
  "ability": "volley",
  "interval": 1.65,
  "civilization": "日本文明",
  "desc": "每第三次普通攻击造成160%伤害。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 108,
  "name": "宫本武藏",
  "title": "二天一流",
  "cost": 4,
  "hp": 260,
  "dmg": 34,
  "range": 1.15,
  "speed": 1.65,
  "role": "sword",
  "ability": "dual",
  "interval": 1,
  "civilization": "日本文明",
  "desc": "每第二次普通攻击造成150%伤害。",
  "count": 1,
  "stationary": false,
  "hero": true
 },
 {
  "id": 109,
  "name": "威廉·华莱士",
  "title": "长枪拒骑",
  "cost": 4,
  "hp": 310,
  "dmg": 35,
  "range": 1.7,
  "speed": 1.2,
  "role": "spear",
  "ability": "antiCav",
  "interval": 1.15,
  "civilization": "欧洲文明",
  "desc": "对骑乘单位造成170%伤害。",
  "count": 1,
  "stationary": false,
  "hero": true
 }
];
cards.push(...newHeroes);
const heroGroups=[["华夏文明",[0,10,11,96,12]],["希腊文明",[17,3,6,28,51]],["罗马文明",[56,57,58,97,98]],["维京文明",[63,64,65,99,100]],["埃及文明",[69,70,101,102,103]],["蒙古文明",[75,76,104,105,106]],["日本文明",[81,82,107,108,83]],["欧洲文明",[88,89,91,90,109]]];
const neutralTroops={"1":{"name":"轻步兵","title":"轻装小队","cost":2,"hp":55,"dmg":12,"range":1,"speed":1.55,"count":3,"role":"sword","ability":"","interval":1,"desc":"召唤三名轻装步兵，低费用拦截与围攻。"},"2":{"name":"连弩兵","title":"双人连弩","cost":3,"hp":65,"dmg":13,"range":3.2,"speed":1.35,"count":2,"role":"crossbow","ability":"","interval":0.72,"desc":"召唤两名连弩兵，每0.72秒射击一次。"},"8":{"name":"轻骑兵","title":"疾驰突袭","cost":4,"hp":215,"dmg":34,"range":1,"speed":2.1,"count":1,"role":"cavalry","ability":"","interval":1,"desc":"高速近战骑兵，适合从空桥切入。"},"59":{"name":"盾甲兵","title":"盾墙","cost":3,"hp":145,"dmg":19,"range":1.2,"speed":1.1,"count":2,"role":"shield","ability":"shield","interval":1.15,"desc":"召唤两名盾甲兵，各自抵消一次敌兵远程普攻。"},"73":{"name":"战地祭司","title":"战地救护","cost":3,"hp":135,"dmg":12,"range":3,"speed":1.1,"count":1,"role":"staff","ability":"heal","interval":1.7,"desc":"优先治疗2.8格内最近的受伤友军，每次恢复35生命；无治疗目标时普通攻击。"},"74":{"name":"弓箭手","title":"弓箭齐射","cost":3,"hp":75,"dmg":18,"range":3.8,"speed":1.35,"count":2,"role":"bow","ability":"","interval":0.95,"desc":"召唤两名弓箭手，稳定远程输出。"},"85":{"name":"长枪兵","title":"拒马枪阵","cost":3,"hp":105,"dmg":19,"range":1.65,"speed":1.3,"count":2,"role":"spear","ability":"pike","interval":1.1,"desc":"召唤两名长枪兵，对骑乘单位造成150%伤害。"},"92":{"name":"重骑兵","title":"重甲冲锋","cost":5,"hp":360,"dmg":41,"range":1.3,"speed":1.75,"count":1,"role":"cavalry","ability":"charge","interval":1.3,"desc":"重装骑兵，首次攻击造成双倍伤害。"}};
const activeIds=new Set([0,1,2,3,4,6,8,10,11,12,17,20,21,22,28,33,34,35,36,37,38,51,56,57,58,59,63,64,65,69,70,73,74,75,76,81,82,83,85,88,89,90,91,92,96,97,98,99,100,101,102,103,104,105,106,107,108,109]);
const additions=[
 {name:'攻城槌',title:'快速攻城',cost:4,hp:330,dmg:95,range:1.1,speed:2,interval:1.8,troop:true,structuresOnly:true,role:'ram',desc:'只攻击建筑，可被防守建筑牵引。'},
 {name:'投石车',title:'远程攻城',cost:5,hp:240,dmg:72,range:6.2,speed:.75,interval:2.2,troop:true,structuresOnly:true,role:'catapult',desc:'缓慢推进，射程6.2格，单次仅伤害一个建筑。'},
 {name:'聚能塔',title:'持续锁定',cost:5,hp:280,dmg:15,range:4.2,speed:0,interval:.6,stationary:true,role:'focus',desc:'持续28秒。锁定同一敌兵时伤害从15增至30、60。寒潮或雷击会打断锁定。'},
 {name:'箭雨',title:'延迟清场',cost:2,spell:'rain',desc:'0.6秒后对半径2.8格的敌军造成60伤害，对常驻城塔造成15伤害。'}
];
for(const c of additions){
 const id=cards.length;
 cards.push({...c,id,civilization:null,count:1});
 activeIds.add(id);
}
const rainId=cards.length-1;
export const isActiveCard=id=>Number.isInteger(id)&&activeIds.has(id);
// Subutai is now a mounted commander, not a one-off spell.
Object.assign(cards[76],{hp:260,dmg:35,range:1.25,speed:2.1,role:'cavalry',ability:'charge',interval:1.1,count:1,stationary:false,title:'草原冲锋',desc:'高速骑兵，首次攻击造成双倍伤害。'});
delete cards[76].spell;
delete cards[76].spellRadius;
// Neutralized legacy troops retain their existing levels and fragments.
for(const [id,card] of Object.entries(neutralTroops))Object.assign(cards[id],card,{civilization:null,stationary:false,troop:true});
for(const [civilization,ids] of heroGroups)for(const id of ids)Object.assign(cards[id],{civilization,hero:true,count:1});
const heroAdjustments={"0":{"role":"spear","desc":"首次接敌时怒吼，击退前方2格内敌方移动单位，击退距离1.2格。"},"3":{"role":"sword"},"6":{"role":"axe"},"10":{"role":"sword"},"11":{"role":"cavalry"},"12":{"role":"bow","ability":"sniper","desc":"射程4.5格，每1.6秒攻击一次；距离目标至少3.5格时造成150%伤害。"},"17":{"role":"sword"},"28":{"role":"axe","ability":"slam","interval":1.15,"desc":"每第三次攻击对目标周围1.6格内其他敌方单位造成80%伤害。"},"51":{"ability":"wall","desc":"初始拥有一次远程格挡，自身受到近战伤害降低30%。"},"56":{"ability":"legion","desc":"部署时使2.5格内友方移动单位（包括自己）受到的伤害降低20%，持续4秒。"},"58":{"ability":"bulwark","desc":"初始拥有一次远程格挡；生命低于一半时受到的伤害降低25%。"},"63":{"ability":"raid","desc":"部署时使2格内友方移动单位加速35%持续3秒，自身加速持续5秒。"},"65":{"ability":"wound","desc":"对生命低于35%的敌方单位造成250%伤害。"},"70":{"ability":"chase","desc":"首次攻击造成150%伤害，并使移动目标减速35%持续2秒。"},"75":{"ability":"mountedCommand","desc":"自身及2.5格内友方骑乘单位移速提高20%，同类光环不叠加。"},"76":{"ability":"siegeCharge","desc":"首次攻击对城塔或固定建筑造成220%伤害，对其他单位造成160%伤害。"},"81":{"ability":"tactics","desc":"部署时使2.5格内友方移动单位加速35%持续3秒，并使自身获得一次远程格挡。"},"82":{"ability":"line","desc":"长枪攻击贯穿目标，对其后方1.6格内同一直线上的最多两名敌方单位造成60%伤害。"},"83":{"ability":"fortify","desc":"部署时为2格内友方移动单位（包括自己）提供一次远程格挡。"},"88":{"ability":"momentum","desc":"移动积累冲锋力量，每移动1格下次攻击增加25%伤害，最高增加75%；攻击后重置。"},"89":{"ability":"groupHeal","desc":"优先治疗2.8格内最多两名受伤友军，每人恢复30生命；无治疗目标时普通攻击。"},"90":{"ability":"banner","desc":"部署时使2.5格内友方移动单位（包括自己）攻击间隔缩短20%，持续5秒。"},"91":{"ability":"royal","desc":"每第三次攻击对目标周围1.4格内其他敌方单位造成100%基础伤害。"}};
for(const [id,adjustment] of Object.entries(heroAdjustments))Object.assign(cards[id],adjustment);
const neutralNames={4:'连锁雷霆',34:'烈焰轰击',35:'寒潮冲击',36:'回春术',37:'战争号令',38:'护盾庇护'};
for(const [id,name] of Object.entries(neutralNames)){cards[id].name=name;cards[id].title='一次性技能'}
for(const card of cards){if(!card.hp||card.stationary)card.civilization=null;}
const balanceV12={
 0:{"cost":4,"hp":320,"desc":"首次怒吼1.2格；击退不重复触发。抗人海开路，但怕远程。"},
 10:{"cost":5,"hp":340,"dmg":44,"desc":"溅射75%；半径1.45。持续清兵，弱于重型单体。"},
 11:{"cost":4,"hp":240,"speed":2.05,"desc":"首击1.8倍；仍为通用攻击，怕枪兵与人海。"},
 96:{"cost":5,"hp":360,"desc":"每击+20%、上限60%；换目标重置，锁定2秒无攻击也清零。怕人海。"},
 12:{"cost":4,"hp":135,"dmg":44,"desc":"3.5格远距1.5倍（66伤害）；射程4.5。怕突袭。"},
 17:{"cost":4,"hp":285,"desc":"残血间隔0.7秒；被爆发斩杀可阻断狂暴。"},
 3:{"cost":3,"hp":150,"dmg":22,"desc":"首次过桥加速3秒；轻型辅助，怕直接集火。"},
 6:{"cost":5,"hp":540,"dmg":32,"interval":1.2,"desc":"击退减半；纯承伤，基础DPS26.7，怕聚能塔。"},
 28:{"cost":5,"hp":365,"dmg":44,"desc":"每第三击80%溅射，半径1.6；重击间隔1.15。怕分散。"},
 51:{"cost":5,"hp":400,"dmg":33,"desc":"近战减伤25%，首次远程格挡；怕法术与光束。"},
 56:{"cost":4,"hp":285,"dmg":31,"desc":"入场20%减伤4秒；定位改为低费防守辅助。怕脱离保护范围后的集火。"},
 57:{"cost":4,"hp":255,"dmg":35,"desc":"残血50%阈值，倍率1.7；对常驻城塔不触发。"},
 58:{"cost":5,"hp":420,"dmg":35,"desc":"残血25%减伤与一次盾；防守坦克，怕持续增伤。"},
 97:{"cost":4,"hp":270,"desc":"2格15%减伤光环；仅自身及范围内移动单位；离开立即失效。"},
 98:{"cost":4,"hp":290,"dmg":35,"desc":"对建筑2倍；仍攻击普通单位，与专职攻城槌区分。"},
 63:{"cost":4,"hp":285,"desc":"友军+35%移速3秒、自身5秒；加速不与号令叠乘。"},
 64:{"cost":5,"hp":385,"desc":"残血间隔0.75秒；与坦克区分为狂暴输出。"},
 65:{"cost":4,"dmg":34,"desc":"斩杀倍率2，阈值35%；低血爆发但不秒高血前排。"},
 99:{"cost":4,"hp":280,"desc":"击杀后4秒攻速间隔-25%；只对移动敌兵击杀生效。"},
 100:{"cost":3,"hp":250,"desc":"每第三次近战伤害减半；远程/法术不触发，作为低费前排。"},
 69:{"cost":5,"hp":295,"desc":"持续溅射60%，半径1.4；远程清兵，降低自身承伤。"},
 70:{"cost":4,"hp":280,"desc":"首击1.5倍、减速35%持续2秒；控制突袭，怕盾/枪阵。"},
 101:{"cost":4,"hp":290,"dmg":35,"desc":"击杀恢复50；禁止击杀建筑回血。人海可牵制，连续收割须受限制。"},
 102:{"cost":4,"hp":185,"desc":"标记3秒+15%；不叠加、不作用常驻塔或部署建筑。"},
 103:{"cost":5,"hp":300,"dmg":40,"desc":"每第三击溅射75%，半径1.6，减速2秒；怕分散突进。"},
 75:{"cost":5,"dmg":35,"speed":2.1,"desc":"骑兵光环20%（与加速取最大），只影响骑乘移动单位。"},
 76:{"cost":4,"hp":245,"desc":"首击建筑2倍，其他1.6倍；避免与攻城槌抢角色。"},
 104:{"cost":4,"hp":160,"dmg":27,"speed":1.85,"desc":"贯穿1人、70%；直线宽度0.55格。低生命，惧怕轻骑突袭。"},
 105:{"cost":4,"hp":270,"desc":"骑兵攻速间隔-25%持续4秒；不与烽火台等攻速乘区叠加。"},
 106:{"cost":4,"hp":290,"desc":"2.5格骑兵格挡；盾最多1层，无法抵消箭雨/光束。"},
 81:{"cost":4,"hp":280,"dmg":32,"desc":"范围加速3秒、自身一次盾；辅助突袭，降低独立作战能力。"},
 82:{"cost":5,"hp":370,"dmg":44,"desc":"直线贯穿最多2人、60%；怕从两侧分散包围。"},
 83:{"cost":4,"hp":280,"desc":"入场护盾范围1.8格；最多保护自己和最近3名友军，避免群体无限盾。"},
 107:{"cost":4,"hp":155,"dmg":38,"desc":"第三次150%伤害；间隔1.65，低血远程爆发。"},
 108:{"cost":4,"hp":245,"dmg":32,"desc":"每第二击150%；单体快攻，不增加溅射。"},
 88:{"cost":5,"hp":340,"desc":"移动增伤上限60%，每格20%；仅自主移动计数，不计击退/分离。"},
 89:{"cost":4,"hp":230,"desc":"最多2人治疗28/人；间隔1.5秒；治疗替代普攻。"},
 91:{"cost":5,"hp":345,"dmg":43,"desc":"第三击100%溅射，半径1.4；持续输出弱于吕布。"},
 90:{"cost":4,"hp":300,"dmg":32,"desc":"范围攻速-20%持续4秒；不与烽火台叠乘。"},
 109:{"cost":4,"hp":295,"desc":"对骑兵造成170%伤害并减速35%，持续1.2秒。射程1.7格。"},
 1:{"cost":2,"hp":52,"interval":0.95,"count":4,"desc":"总生命208，DPS50.5；单次低伤害。箭雨60清除同级4人；寒潮45不秒。"},
 85:{"cost":3,"hp":115,"desc":"对骑兵造成170%伤害并减速35%，持续1.2秒。双人枪阵怕范围攻击。"},
 59:{"cost":3,"hp":125,"dmg":18,"desc":"各1次远程格挡；全队总生命250；防射手但怕重击。"},
 74:{"cost":3,"hp":80,"desc":"双人DPS约37.9；箭雨后各剩20，烈焰轰击可清除。"},
 2:{"cost":3,"dmg":14,"interval":0.65,"desc":"双人DPS约43.1；射程3.2短于弓箭手；箭雨后各剩5。"},
 8:{"cost":3,"hp":175,"dmg":27,"speed":2.3,"desc":"对远程移动单位造成150%伤害；遭枪兵拦截时容易被集火。"},
 92:{"cost":5,"hp":340,"desc":"首击1.8倍；承伤推进，怕长枪兵与聚能塔。"},
 73:{"cost":3,"desc":"治疗32；最近受伤友军，不能治疗自己或任何建筑。"},
 110:{"cost":4,"hp":310,"dmg":90,"desc":"仅攻击建筑，移速2.0；明确标记为非骑兵，不触发反骑倍率；中置建筑牵引。"},
 111:{"cost":5,"hp":210,"dmg":70,"range":5.8,"desc":"仅攻击建筑；移速0.75；降低跨河无风险消耗能力，侧翼突袭可解。"},
 20:{"cost":3,"hp":225,"dmg":20,"lifetime":26,"desc":"间隔0.65、射程4.2。避免低费建筑长期压制。"},
 21:{"cost":4,"hp":260,"dmg":50,"interval":1.8,"lifetime":25,"desc":"1.5格溅射70%；群体防守，怕分散或重型单体。"},
 22:{"cost":2,"hp":150,"lifetime":20,"desc":"攻击间隔-20%；与其他攻速效果取最大。"},
 33:{"cost":3,"dmg":17,"lifetime":24,"desc":"减速35%持续1.2秒；控制，降低直接输出。"},
 112:{"cost":5,"interval":0.7,"lifetime":25,"desc":"伤害15/30/55；前2/中2/后续；离射程、换目标、雷霆/寒潮打断即清零。"},
 4:{"cost":3,"desc":"伤害85/55/35；跳距2.2。最多3目标；打断聚能塔，无法跳常驻城塔。"},
 34:{"cost":4,"desc":"兵/部署建筑115；城塔35；半径2。能清低血弓弩；黄忠135生命存活20。"},
 35:{"cost":3,"dmg":45,"desc":"伤害45；减速35%持续2.5秒；半径2.2。打断聚能塔；不能清同级满血轻步兵。"},
 36:{"cost":3,"desc":"治疗85；半径2.2。仅友方移动单位，不治疗建筑；不超过最大生命。"},
 37:{"cost":2,"desc":"移速+30%；4秒；半径2.4。同类移速效果取最大，不能与骑兵光环乘叠。"},
 38:{"cost":2,"desc":"半径2.0；最多选择最近4人。每人1层远程盾，已有盾不叠；城塔/法术/光束不格挡。"},
 113:{"cost":2,"desc":"伤害60、城塔15、半径2.8、延迟0.6秒。清52血轻步兵，不清65血弩兵、80血弓手；不格挡。"}
};
const baseIntervals={12:1.6,13:.55,16:1.7,20:.65,21:2,23:1.5,24:.8,26:.65,32:1.3,33:1.1};
for(const [id,changes] of Object.entries(balanceV12)){
 const card=Object.assign(cards[id],changes);
 if(card.hp)card.interval??=baseIntervals[id]||1;
}
export const activeCards=cards.filter(c=>isActiveCard(c.id));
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
export const marks=Array.from('矛羽弩翼霆風岳盾騎戍龍膽箭刃陣月岩踵衛魂弦砲烽锤戟骑弓阵狮镜猎斧焰冰火潮医战盾风');
marks.push(...expansionCards.map(c=>c.name[0]),...newHeroes.map(c=>c.name[0]),...additions.map(c=>c.name[0]));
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
 const rival=rivalPools[Math.max(0,arenas.indexOf(arena))].map(name=>cards.find(c=>c.name===name).id);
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
 if(isActiveCard(id))return 'background-image:url(./card-art/'+id+'.webp);background-size:cover;background-position:center';
 if(id>=40||cards[id]?.troop)return expansionArt(cards[id]);
 if(id<23)return 'background-position:'+(id%6)*20+'% '+(Math.floor(id/6)*100/3)+'%';
 const k=id-23,col=artColors[k];
 const unit='<path d="M47 164l12-64 37-20 37 20 12 64z" fill="#314e50"/><path d="M58 110l38 20 37-20-10 54H69z" fill="'+col+'"/><path d="M69 63l27-13 27 13 7 34-34 25-34-25z" fill="#d9b383"/><path d="M61 70l13-27 44-1 16 28-38 10z" fill="'+col+'"/><path d="M76 85h10m20 0h10" stroke="#35342e" stroke-width="6"/>';
 const tower='<path d="M41 158h110l-10 18H51z" fill="#797363"/><path d="M62 145V86h68v59z" fill="#916c4c"/><path d="M47 86l49-30 49 30-11 14H58z" fill="#526f70"/>';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="192" height="232" viewBox="0 0 192 232"><defs><radialGradient id="a"><stop stop-color="'+col+'"/><stop offset="1" stop-color="#293b3c"/></radialGradient></defs><rect width="192" height="232" fill="url(#a)"/><circle cx="96" cy="94" r="73" fill="none" stroke="#e7d3a0" opacity=".3" stroke-width="2"/><circle cx="96" cy="94" r="60" fill="none" stroke="#e7d3a0" opacity=".2"/><ellipse cx="96" cy="168" rx="66" ry="15" fill="#192d30" opacity=".5"/>'+(k<9?unit:k<11?tower:'')+'<path d="'+motifs[k]+'" fill="'+(k===9||k===11?'#ffbf68':k===10||k===12?'#b9edf8':'#e5dbb6')+'" stroke="#bca578" stroke-width="1.5" stroke-linejoin="round"/></svg>';
 return 'background-image:url(data:image/svg+xml,'+encodeURIComponent(svg).replace(/\(/g,'%28').replace(/\)/g,'%29')+');background-size:cover;background-position:center';
}

export const civilizationColors={'华夏文明':'#b66d50','希腊文明':'#517c9e','罗马文明':'#a44a42','维京文明':'#6d8791','埃及文明':'#ba9350','蒙古文明':'#67866d','日本文明':'#9d5262','欧洲文明':'#636d9a'};
function expansionArt(c){
 const col=civilizationColors[c.civilization]||'#8b897b',variant=c.id%5;
 const horse=['cavalry','mountedBow','chariot'].includes(c.role)?'<path d="M25 153l28-38 78 1 32 30-13 22H37z" fill="#79593e"/><path d="M125 124l13-40 24 11 7 28-23 13z" fill="#ad8157"/><path d="M42 163v17m88-17v17" stroke="#432e29" stroke-width="9"/>':'';
 const person='<path d="M47 164l12-64 37-20 37 20 12 64z" fill="#304747"/><path d="M58 110l38 20 37-20-10 54H69z" fill="'+col+'"/><path d="M69 63l27-13 27 13 7 34-34 25-34-25z" fill="#d9b383"/><path d="M61 70l13-27 44-1 16 28-38 10z" fill="'+col+'"/><path d="M76 85h10m20 0h10" stroke="#35342e" stroke-width="6"/>';
 const helmets={
  '罗马文明':'<path d="M68 48q27-32 58 0l-7 11H74z" fill="#b84837"/>',
  '维京文明':'<path d="M62 65l13-28 43-1 16 29-20-8-18 17-18-17z" fill="#8f9da0"/>',
  '埃及文明':'<path d="M66 51l30-13 30 13 9 49-20-8-19-40-20 40-19 8z" fill="#c6a45e"/><path d="M72 55l-7 35m55-35l7 35" stroke="#326e89" stroke-width="8"/>',
  '蒙古文明':'<path d="M65 62l31-31 31 31-31 6z" fill="#71543b"/><path d="M66 65v27m60-27v27" stroke="#947f5f" stroke-width="9"/>',
  '日本文明':'<path d="M61 66l12-27h46l12 27-16-5-19-20-19 20zM59 69l-10 20h28V69m56 0l10 20h-28V69" fill="#5a3438"/>',
  '欧洲文明':'<path d="M69 43h54v50H69z" fill="#819098"/><path d="M76 72h40m-20-25v44" stroke="#34434a" stroke-width="6"/>'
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
  focus:'<path d="M57 167l18-73h42l18 73z" fill="#77664a"/><path d="M96 43l25 33-25 32-25-32z" fill="#ffd66a"/>',
  ram:'<path d="M43 130l108-48 8 21-108 48z" fill="#dbad76"/>',
  catapult:'<path d="M40 160h110L128 94H67zM76 145l65-91" stroke="#bb935c" stroke-width="12" fill="none"/><circle cx="145" cy="49" r="15" fill="#899b9d"/>'
 };
 const spell=c.spell==='rain'?'<path d="M77 57l-36 75m77-75l-36 75m77-75l-36 75" stroke="#e3c697" stroke-width="8"/>':c.spell==='shield'?'<path d="M96 39l52 23v50q-10 34-52 54-42-20-52-54V62z" fill="#d5e0e6" stroke="#e9ce8a" stroke-width="7"/>':c.spell==='haste'?'<path d="M31 108l65-63 65 63-24 0-41-40-41 40zM31 146l65-63 65 63-24 0-41-40-41 40z" fill="#ecd49a"/>':'<path d="M27 116q45-65 89-39t49-22q10 67-35 88t-103-27z" fill="#b5dbe2"/>';
 const deity=c.id===101?'<path d="M66 71l-3-45 22 24m42 21 3-45-22 24M74 72l22 8 22-8-4 28-18 11-18-11z" fill="#404b52" stroke="#d1aa58" stroke-width="3"/>':c.id===102?'<path d="M64 64l32-18 32 18-8 27-24 14-22-15z" fill="#d5d8cc"/><path d="M85 84l24 2-13 19z" fill="#d4a24d"/>':c.id===103?'<path d="M64 70l-2-46 22 33m44 13 2-46-22 33M76 77h40l-14 28H89z" fill="#84534b" stroke="#e3bb6f" stroke-width="3"/>':c.id===96?'<path d="M90 50Q46 7 28 41M102 50q44-43 62-9" fill="none" stroke="#b33d35" stroke-width="6"/>':'';
 const marks=Array.from({length:variant+1},(_,i)=>'<path d="M'+(26+i*9)+' 193l4-7 4 7-4 7z" fill="#e2cf98"/>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="192" height="232" viewBox="0 0 192 232"><defs><radialGradient id="a"><stop stop-color="'+col+'"/><stop offset="1" stop-color="#293b3c"/></radialGradient></defs><rect width="192" height="232" fill="url(#a)"/><circle cx="96" cy="95" r="72" fill="none" stroke="#e7d3a0" opacity=".3" stroke-width="2"/><ellipse cx="96" cy="171" rx="68" ry="15" fill="#182b2e" opacity=".55"/>'+(c.spell?spell:c.stationary?weapon[c.role]:horse+person+(helmets[c.civilization]||'')+deity+(weapon[c.role]||''))+marks+'</svg>';
 return 'background-image:url(data:image/svg+xml,'+encodeURIComponent(svg).replace(/\(/g,'%28').replace(/\)/g,'%29')+');background-size:cover;background-position:center';
}
