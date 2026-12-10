import {starterDeck} from './battle.js?v=409593bb3067';

export const stages=[
 {id:'han-1',name:'赤壁试兵',map:0,brief:'先用盾甲兵接敌，再让黄忠跟进，掩护投石车攻塔。',featured:[1,85],loan:starterDeck,enemy:[1,85,59,73,8,22,2,35],opening:[1],lane:-1,delay:4,interval:7,coins:25},
 {id:'han-2',name:'双桥争渡',map:1,brief:'敌军从右桥集结。可以建塔拦截，也可以派轻骑从左桥反推。',featured:[59,2,8],enemy:[59,2,8,1,73,85,20,35],opening:[59,2],lane:1,delay:2,interval:4,coins:35,card:113,copies:2},
 {id:'han-3',name:'百步穿杨',map:0,brief:'盾甲兵护送黄忠和弓箭手过桥。用箭雨消耗后排，或换路施压。',featured:[59,81,74],enemy:[59,81,74,1,73,37,38,85],opening:[59,81,74],lane:-1,delay:1,interval:3,coins:50},
 {id:'han-4',name:'铁骑出关',map:1,brief:'赵云领轻骑突袭右桥。长枪兵接住冲锋后，可以让弓箭手跟进反推。',featured:[75,8,74],enemy:[75,8,74,59,1,73,35,37],opening:[75,8],lane:1,delay:3,interval:4,coins:45},
 {id:'han-5',name:'雪渡破城',map:2,brief:'盾甲兵掩护攻城槌走左桥。用连弩台引开攻城槌，再从另一桥反攻。',featured:[59,110,2],enemy:[59,110,2,85,1,73,37,38],opening:[59,110,2],lane:-1,delay:3,interval:4,coins:50},
 {id:'han-6',name:'虎牢会战',map:0,brief:'张飞与弓箭手压左桥，赵云随后从右桥突入。留一队长枪兵应对侧翼。',featured:[70,74,75],enemy:[70,74,75,1,2,73,37,38],opening:[70,74,75],flankCard:75,lane:-1,delay:3,interval:4,coins:65},
 {id:'greek-1',name:'先锋试阵',map:0,brief:'夏侯惇率轻步兵抢左桥。让箭塔吸引前锋，再用弓手清掉跟进的步兵。',featured:[3,1,74],enemy:[3,1,74,59,73,85,35,38],opening:[3,1],lane:-1,delay:3,interval:4,coins:50},
 {id:'greek-2',name:'虎痴镇关',map:1,brief:'许褚从右桥缓慢推进，祭司随后治疗。可绕过前排切祭司，也可压左桥。',featured:[10,73,2],enemy:[10,73,2,1,8,59,35,37],opening:[10,73,2],lane:1,delay:3,interval:4,coins:55},
 {id:'greek-3',name:'樊城盾墙',map:2,brief:'曹仁顶在左路，弓箭手跟进。先消耗盾墙，或把攻城牌送往另一座桥。',featured:[51,74,85],enemy:[51,74,85,59,113,1,73,38],opening:[51,74],lane:-1,delay:3,interval:3.5,coins:55},
 {id:'greek-4',name:'巧变破阵',map:0,brief:'张郃擅长袭击远程部队。把远程火力集中在他身上，同时提防右桥的轻骑。',featured:[17,8,73],enemy:[17,8,73,74,1,85,35,37],opening:[17,8],flankCard:8,lane:-1,delay:3,interval:3.5,coins:60},
 {id:'greek-5',name:'赤壁火阵',map:1,brief:'周瑜的第三击会波及身旁单位。前排接战后，让弩兵和弓箭手分开站位。',featured:[98,2,59],enemy:[98,2,59,73,1,113,20,8],opening:[98,2],lane:1,delay:3,interval:3.5,coins:60},
 {id:'greek-6',name:'合肥双门',map:2,brief:'许褚与弓箭手守住左路，夏侯惇绕右桥突进。先守住快的一侧，再处理重装队伍。',featured:[10,74,3],enemy:[10,74,3,17,73,113,85,37],opening:[10,74,3],flankCard:3,lane:-1,delay:3,interval:3.5,coins:75,card:3,copies:2}
];
export const stageById=id=>stages.find(s=>s.id===id);
export function canEnterStage(stage,cleared=[]){
 const index=stages.indexOf(stage);
 return index===0||(index>0&&cleared.includes(stages[index-1].id));
}
export const chapters=[
 {id:'han',name:'华夏文明',title:'群雄逐鹿',x:180,y:70,color:'#648b69',next:['greek'],landmark:'han'},
 {id:'greek',name:'希腊文明',title:'奥林匹斯',x:180,y:215,color:'#7299ad',next:['rome'],landmark:'greek'},
 {id:'rome',name:'罗马文明',title:'帝国铁壁',x:180,y:360,color:'#b17c5e',next:['viking'],landmark:'rome'},
 {id:'viking',name:'维京文明',title:'北境狂潮',x:180,y:505,color:'#829da7',next:['egypt'],landmark:'viking'},
 {id:'egypt',name:'埃及文明',title:'尼罗神殿',x:180,y:650,color:'#c7a263',next:['mongol'],landmark:'egypt'},
 {id:'mongol',name:'蒙古文明',title:'草原铁骑',x:180,y:795,color:'#82a16b',next:['japan'],landmark:'mongol'},
 {id:'japan',name:'日本文明',title:'战国烽烟',x:180,y:940,color:'#ba827c',next:['europe'],landmark:'japan'},
 {id:'europe',name:'欧洲文明',title:'王冠之战',x:180,y:1085,color:'#9391ad',next:[],landmark:'europe'}
].map((ch,i)=>({...ch,number:i+1,stages:Array.from({length:6},(_,j)=>{
 const id=ch.id+'-'+(j+1);
 return {id,number:j+1,config:stages.find(s=>s.id===id)??null};
})}));
