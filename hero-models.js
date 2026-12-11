// Faceted miniatures are baked once per character and team; instances share the geometry.
export function paintMaterial(T,options){
 return new T.MeshStandardMaterial({flatShading:true,roughness:.88,metalness:0,...options});
}
const prototypes=new Map();
const bronze=0xd29e52,steel=0xaeb9ca,ink=0x292534,jade=0x68ac83;
const infantryLooks={
 1:[0xb29a70,.88],2:[0x887350,.86],8:[0xb29063,.86],59:[0x777e79,1.04],
 73:[0xc8bc99,.85],74:[0x70815b,.86],85:[0x788482,.98],92:[0x535b62,1.1]
};
const engines=new Set([20,21,22,33,110,111,112]);
export function isNeutralModel(id){return id in infantryLooks||engines.has(id)}
const looks={...infantryLooks,
 97:[0x68506d,1.04],98:[0xb44d44,.93],99:[0x629699,.86],100:[0x596876,.98],
 101:[0x90533c,1.12],102:[0x48696c,.99],103:[0x634f49,1.34],104:[0x94543b,1.14],
 105:[0xa15049,.94],106:[0xa94b62,.87],107:[0xcdad83,1.03],108:[0x516c76,1.03],109:[0x8a6048,1.1],
 0:[0x454061,0.96],3:[0x44536a,1.02],6:[0x394963,1],10:[0x9e653c,1.38],
 11:[0x543e42,1.28],12:[0x4e6275,1.04],17:[0x65517d,.92],28:[0x514955,.82],
 51:[0x4a5261,1.15],56:[0x625167,.98],57:[0xe0d7af,.88],58:[0x726080,.86],
 63:[0x373447,.90],64:[0x86c4cf,.85],
 65:[0xd4c9a4,.96],69:[0x38664b,1.19],70:[0x463e36,1.34],75:[0xafc5c9,.96],
 76:[0xe0d7bf,.86],81:[0x896a3e,1],82:[0xb29b71,1.04],83:[0x833f33,1.10],
 88:[0x638167,.96],89:[0xc89741,.90],90:[0x67485d,.85],91:[0x596c4c,1],96:[0x455b48,.91]
};
export function heroModel(T,u,parent,team){
 const key=u.id+':'+team;
 if(!prototypes.has(key))prototypes.set(key,sculpt(T,u.id,team));
 const body=prototypes.get(key).clone();parent.add(body);return body;
}
function sculpt(T,id,team){
 const skin=id===69?0xbd6650:id===83?0xc28160:0xe2a373;
 const [coat,width]=looks[id]||[],mounted=[6,8,17,56,75,82,92,96,102].includes(id),sage=[0,57,58,63,64,65,73,76,90,97,98,99,107].includes(id);
 const lift=mounted?.55:0,hair=[81,104,109].includes(id)?0xe0dfd5:id===63?0xaaaaaf:ink;
 const group=new T.Group(),positions=[],colors=[];
 const primitives={box:new T.BoxGeometry(),orb:new T.IcosahedronGeometry(.5,1),gem:new T.OctahedronGeometry(.6),drum:new T.CylinderGeometry(.45,.55,1,8),tip:new T.ConeGeometry(.54,1,6)};
 function bake(geometry,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const mat=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(w,h,d));
  const attr=geometry.attributes.position,idx=geometry.index,c=new T.Color(color),v=new T.Vector3();
  for(let i=0;i<(idx?.count??attr.count);i++){
   v.fromBufferAttribute(attr,idx?idx.getX(i):i).applyMatrix4(mat);
   positions.push(v.x,v.y,v.z);colors.push(c.r,c.g,c.b);
  }
 }
 const part=(shape,...args)=>bake(primitives[shape],...args);
 const hand=(x,y,z)=>part('orb',skin,x,y+lift,z,.21,.23,.2);
 function plate(color,points,x,y,z,depth=.055,rz=0,ry=0){
  const shape=new T.Shape(points.map(([a,b])=>new T.Vector2(a,b)));
  const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false});
  bake(g,color,x,y+lift,z,1,1,1,0,ry,rz);g.dispose();
 }
 function shaft(x,z,height,angle=0){part('drum',0x644336,x,.86+lift,z,.072,height,.072,0,0,angle)}
 function blade(x,y,z,size=1){
  plate(steel,[[0,0],[.11*size,.08],[.17*size,.69*size],[.07,.88*size],[-.035,.58*size]],x,y,z);
  part('box',bronze,x+.025,y+lift,z,.26,.06,.10);
 }
 function axe(x,y,z,scale=1){
  plate(steel,[[0,0],[.18*scale,.12],[.36*scale,.05],[.40*scale,.4*scale],[.24*scale,.33*scale],[0,.33*scale]],x,y,z);
 }
 function cape(color){
  for(const k of [-1,0,1])plate(color,[[-.16,.03],[.15,.03],[.19,-.48],[.04,-.73],[-.16,-.57]],k*.18,.98,-.24,.07,k*.19);
 }
 function helm(color){part('drum',color,0,1.52+lift,-.03,.68,.21,.60)}
 function wrap(color){helm(color);part('gem',color,-.21,1.36+lift,-.27,.20,.39,.20,0,0,-.32)}
 function lance(color,tassel,height){
  shaft(.43,.18,height);
  const y=.86+lift+height/2;
  part('gem',color,.43,y+.09,.18,.16,.45,.13);
  part('gem',tassel,.50,y-.14,.14,.17,.32,.12,0,0,.36);
 }
 function bow(size,color){
  const x=-.41;
  const limb=(ax,ay,bx,by,c,w)=>part('box',c,x+(ax+bx)*size/2,.86+(ay+by)*size/2,.27,w,Math.hypot(ax-bx,ay-by)*size,.07,0,0,-Math.atan2(bx-ax,by-ay));
  for(const k of [-1,1]){
   limb(0,0,-.15,k*.34,color,.085);limb(-.15,k*.34,.04,k*.63,color,.072);
   limb(.04,k*.63,.23,0,0xe4d2a1,.022);
  }
 }
 function finishPart(name){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
  const obj=new T.Mesh(geo,paintMaterial(T,{vertexColors:true}));
  positions.length=colors.length=0;obj.name=name;group.add(obj);return obj;
 }
 if(engines.has(id)){
  const stone=0x81817c,wood=0x815537,iron=0x454952,rope=0xc6a274;
  const block=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>part('box',c,x,y,z,w,h,d,rx,ry,rz);
  if(id===110||id===111){
   for(const k of [-1,1]){
    block(wood,k*.32,.39,0,.14,.18,1.34);
    for(const z of [-.43,.43]){
     part('drum',iron,k*.44,.24,z,.47,.13,.47,0,0,Math.PI/2);
     part('drum',bronze,k*.52,.24,z,.20,.07,.20,0,0,Math.PI/2);
    }
   }
   for(const z of [-.43,0,.43])block(wood,0,.44,z,.78,.13,.19);
   if(id===110){
    for(const z of [-.38,.36])for(const k of [-1,1])block(wood,k*.21,.74,z,.10,.71,.12,0,0,k*.38);
    block(team,0,1.06,0,.25,.10,1.18);
    for(const z of [-.29,.32])block(rope,0,.82,z,.08,.39,.09);
    part('drum',wood,0,.71,.07,.32,1.56,.32,Math.PI/2);
    part('gem',iron,0,.71,.84,.39,.38,.49);
   }else{
    for(const k of [-1,1]){
     block(wood,k*.31,.77,-.06,.13,.75,.15,.40);block(team,k*.31,.68,.18,.12,.54,.10,-.52);
    }
    part('drum',rope,0,.90,0,.25,.88,.26,0,0,Math.PI/2);
    block(wood,0,.96,-.23,.13,.15,1.55,.58);part('drum',bronze,0,1.30,-.82,.45,.14,.45);
    part('orb',stone,0,1.43,-.82,.38,.34,.37);
   }
  }else{
   for(const k of [-1,1])for(const j of [-1,1])block(stone,k*.28,.15,j*.27,.54,.28,.51);
   if(id===20||id===21){
    for(const k of [-1,1])for(const j of [-1,1])block(wood,k*.33,.52,j*.31,.16,.55,.17);
    block(team,0,.74,0,.98,.12,.91);part('drum',bronze,0,.86,0,.62,.13,.62);
    finishPart('footing');
    if(id===20){
     for(const k of [-1,1]){
      block(wood,k*.28,1,.25,.65,.12,.12,0,k*.46);
      block(rope,k*.25,1,-.02,.62,.025,.025,0,-k*.46);
     }
     for(const x of [-.13,0,.13]){block(wood,x,.96,.10,.10,.16,1.02);part('gem',steel,x,1.04,.54,.09,.08,.25);}
    }else{
     part('drum',iron,0,1.13,.14,.63,.94,.63,1.05);
     part('drum',bronze,0,1.36,.55,.68,.15,.68,1.05);
     part('drum',ink,0,1.405,.62,.43,.03,.43,1.05);
    }
    finishPart('neutralTurret');
   }else if(id===22){
    part('drum',wood,0,.63,0,.60,.82,.60);part('drum',team,0,.85,0,.70,.14,.70);
    for(const k of [-1,1])block(bronze,k*.32,1.10,0,.10,.44,.52,0,0,-k*.32);
    part('drum',iron,0,1.15,0,.85,.22,.85);
    part('gem',0xde552e,0,1.45,0,.59,.68,.58);part('gem',0xffcb60,.10,1.58,.08,.30,.63,.32);
   }else{
    part('drum',team,0,.48,0,.79,.47,.79);
    part('drum',id===33?steel:bronze,0,.73,0,.90,.14,.90);
    if(id===33){
     for(const k of [-1,0,1])part('gem',k?0xa6e6e7:0x55b8dd,k*.29,k?1.08:1.28,0,.34,k?.70:1.17,.41,0,0,-k*.34);
    }else{
     for(let i=0;i<3;i++){const a=i*2*Math.PI/3;block(bronze,Math.sin(a)*.32,1.02,Math.cos(a)*.32,.12,.59,.15,0,a);}
     part('gem',0xffba53,0,1.27,0,.47,.80,.47);
     part('drum',bronze,0,1.25,0,.78,.08,.78);
    }
   }
  }
  if(positions.length)finishPart('engine');
  for(const g of Object.values(primitives))g.dispose();return group;
 }
 if(mounted){
  const horse=id===75?0xe0dfd2:id===82?0xa8623b:id===96?0x524139:id===6?0x47434a:id===17?0x995f42:0x81513a;
  part('orb',horse,0,.56,.02,.67,.68,1.36);part('orb',horse,0,.93,.51,.39,.83,.42,-.43);
  part('orb',horse,0,1.23,.74,.40,.42,.62);
  part('orb',0x54413b,0,1.16,.95,.34,.23,.26);part('gem',ink,0,.53,-.72,.2,.65,.3,-.5);
  for(const k of [-1,1]){
   part('tip',horse,k*.13,1.51,.59,.16,.26,.16);
   part('gem',ink,k*.176,1.27,.82,.06,.065,.07);
   for(const z of [-.39,.40]){part('drum',horse,k*.22,.29,z,.145,.51,.15,k*.15);part('box',ink,k*.22,.07,z,.16,.12,.18)}
   part('box',bronze,k*.19,1.19,.84,.035,.085,.39,-.2);
   if(id===6||id===82||id===92)part('gem',coat,k*.27,.61,.23,.17,.51,.61);
  }
  part('box',team,0,.79,-.12,.68,.12,.53);
 }
 for(const k of [-1,1]){
  part('orb',ink,k*.16,.27+lift,-.01,.29,.5,.29);
  part('box',0x443634,k*.17,.13+lift,.07,.26,.21,.34);
 }
 part('drum',coat,0,.48+lift,-.01,width*.75,.42,.51);
 part('orb',[10,11].includes(id)?skin:coat,0,.81+lift,0,width*.85,.71,.59);
 part('drum',0x533a32,0,.63+lift,0,width*.71,.12,.57);
 part('box',bronze,0,.64+lift,.27,.15,.10,.05);
 for(const k of [-1,1]){
  const x=k*.37*width;
  part('orb',sage?coat:skin,x,.79+lift,.02,.27,.43,.32,0,0,k*.25);
  part('gem',sage?coat:(id===3&&k===1?skin:bronze),x,.99+lift,-.01,.42,.32,.47);
  hand(x,.64,.17);
 }
 // Overlapping scales and hems carry the costume around the back and sides.
 if(!sage&&id!==10&&id!==11){
  for(const k of [-1,1]){
   part('gem',coat,k*.22,.52+lift,.18,.28,.35,.14,0,0,k*.19);
   for(let j=0;j<2;j++)part('box',j?steel:bronze,k*.15,.78+j*.085+lift,.255,.25,.066,.046,0,k*.22,k*.10);
   part('drum',coat,k*.37*width,.68+lift,.13,.23,.14,.22);
  }
 }else if(sage){
  for(const k of [-1,1])part('box',id===64?0xdaeccf:bronze,k*.095,.842+lift,.258,.076,.38,.043,0,0,k*.45);
  plate(coat,[[-.13,0],[.12,0],[.14,-.45],[0,-.55],[-.15,-.44]],0,.63,.22,.05);
 }
 part('box',team,0,.96+lift,.263,.33,.105,.05,0,0,-.24);
 // Angular cheek planes, brows and cropped hair read from the game's high camera.
 part('orb',skin,0,1.30+lift,.03,.67,.66,.56);
 if(id!==11)part('orb',hair,0,1.46+lift,-.045,.66,.40,.52);
 if(id===10)part('orb',hair,0,1.69,-.14,.24,.28,.27);
 if(id===64){
  for(const k of [-1,1]){
   part('gem',hair,k*.26,1.30,-.01,.16,.53,.26);
   part('orb',0xf6e9c6,k*.29,1.34,.10,.10,.12,.08);
  }
 }
 for(const k of [-1,1]){
  part('orb',skin,k*.307,1.28+lift,.04,.11,.17,.13);
  part('box',0xffeacf,k*.133,1.32+lift,.258,.14,.066,.04,0,k*.28);
  part('box',ink,k*.124,1.32+lift,.279,.046,.063,.032);
  part('box',hair,k*.135,1.378+lift,.255,.18,.053,.07,0,k*.24,k*.20);
 }
 part('gem',skin,0,1.276+lift,.30,.13,.14,.16);
 part('box',0x794b40,0,1.16+lift,.258,.126,.026,.026);
 if([0,6,12,51,56,63].includes(id)){
  part('gem',hair,0,1.075+lift,.184,.35,.30,.21);
  for(const k of [-1,1])part('gem',hair,k*.085,1.208+lift,.279,.17,.06,.06,0,0,k*.22);
 }
 if([6,17,28,51,56].includes(id))part('drum',coat,0,1.52+lift,-.02,.67,.21,.60);
 switch(id){
 case 1:
  wrap(team);blade(.33,.56,.24,.6);break;
 case 2:
  helm(0x705339);part('box',0x684732,0,.73,.35,.64,.13,.14);
  part('box',0x976c44,0,.76,.39,.15,.19,.63);part('box',bronze,0,.85,.34,.21,.13,.30);break;
 case 8:
  wrap(team);cape(0x93764d);blade(.38,.65,.18,.66);break;
 case 59:
  helm(steel);plate(0x5c5242,[[-.27,.33],[.25,.33],[.29,-.18],[0,-.44],[-.28,-.20]],-.27,.75,.32,.1);
  part('gem',bronze,-.27,.75,.45,.22,.24,.10);blade(.38,.58,.18,.65);break;
 case 73:
  cape(0x7c967c);wrap(0xeee0be);shaft(.40,.13,1.6);
  for(const k of [-1,1])part('gem',jade,.40+k*.08,1.66,.13,.16,.32,.12,0,0,-k*.45);
  part('orb',0x986a46,-.28,.64,.22,.28,.29,.17);break;
 case 74:
  part('tip',0x6b7550,0,1.54,0,.75,.40,.63);bow(.94,0x805635);
  part('drum',0x775333,.25,1.03,-.24,.22,.65,.21,0,0,-.34);break;
 case 85:
  helm(steel);lance(steel,team,1.85);break;
 case 92:
  helm(0x535b62);part('box',steel,0,1.30+lift,.285,.41,.14,.09);lance(steel,team,1.70);
  part('gem',0x535b62,0,1.29,.85,.38,.45,.36);break;
 case 97: // Sun Quan's kingfisher crown, split beard and command tablet
  cape(0x62435f);helm(bronze);
  for(const k of [-1,0,1])part('tip',bronze,k*.17,1.68-Math.abs(k)*.05,0,.19,.32,.19);
  for(const k of [-1,1])part('gem',0x874927,k*.085,1.10,.23,.20,.29,.16,0,0,k*.2);
  plate(0xb5794c,[[-.14,0],[.14,0],[.16,.40],[0,.51],[-.16,.40]],.34,.62,.22);
  part('gem',jade,.34,.93,.30,.15,.17,.05);break;
 case 98: // Flame-edged folding fan
  cape(0xa1453d);wrap(0x453849);
  for(let i=-2;i<=2;i++){
   part('gem',i%2?0xf2c391:0xe9aa79,-.39+i*.105,.92-Math.abs(i)*.045,.30,.20,.54,.09,0,0,-i*.30);
  }
  blade(.42,.61,-.04,.65);break;
 case 99: // Scholar's high cap and open fire plan
  cape(0x537b7c);part('box',ink,0,1.66,-.05,.40,.41,.32,-.10);
  for(const k of [-1,1]){
   part('box',0xe1c692,k*.16,.77,.32,.31,.30,.065,-.27,k*.34);
   part('drum',bronze,k*.31,.78,.28,.075,.37,.075,-.27);
  }
  part('gem',0xb65733,.08,.81,.38,.13,.08,.04);break;
 case 100:
  wrap(0xe4ddca);cape(0x475464);blade(.42,.65,.20,1.04);
  part('box',0x926942,-.37,.74,.23,.27,.34,.13,0,0,-.2);break;
 case 101:
  helm(steel);bow(1.32,0x9c6239);
  for(const k of [-1,1]){part('gem',0xb24c32,k*.22,1.72,-.12,.17,.52,.19,0,0,-k*.35);shaft(k*.25,-.26,1.25,k*.24)}
  break;
 case 102:
  wrap(0x976446);blade(.42,.59,.26,.88);
  for(const k of [-1,0,1])part('orb',bronze,k*.16,.65+lift,.27,.14,.16,.14);
  part('gem',0x3a8386,-.29,1.32+lift,-.25,.26,.65,.16,0,0,-.72);break;
 case 103:
  wrap(0x45434b);
  plate(0x565660,[[-.33,0],[0,-.22],[.33,0],[.31,.82],[-.28,.82]],-.32,.41,.25,.13);
  for(let i=0;i<3;i++)part('box',0xbc9573,-.33,.60+i*.17,.405,.43,.046,.035,0,0,.41);
  blade(.45,.61,.17,.82);break;
 case 104:
  helm(0x905b41);part('gem',hair,0,1.07,.22,.37,.35,.20);
  for(const k of [-1,1]){
   part('drum',0x684832,k*.24,.80,-.29,.34,.66,.35);
   part('drum',bronze,k*.24,.82,-.29,.36,.10,.36);
   part('gem',0xe7ad54,k*.24,1.17,-.29,.075,.20,.075);
  }
  shaft(.43,.17,1.12);part('drum',bronze,.43,1.42,.17,.20,.43,.19);break;
 case 105:
  wrap(0x983b32);
  for(const k of [-1,1]){
   plate(steel,[[0,0],[.12,.05],[.17,.35],[.05,.57],[-.04,.39]],k*.44,.60,.29,.06,-k*.46);
   part('gem',0xf1ad68,k*.26,1.48,-.21,.18,.37,.12,0,0,-k*.60);
  }break;
 case 106:
  cape(0x9a4257);bow(1.05,0xad6b40);part('orb',ink,0,1.68,-.17,.35,.35,.32);
  for(const k of [-1,1])part('gem',0xe88881,k*.16,1.59,-.22,.16,.35,.15,0,0,-k*.75);
  part('drum',0x88583b,.31,.96,-.19,.22,.65,.21,0,0,-.32);break;
 case 107:
  cape(0x9b7755);wrap(0x5c685d);part('gem',ink,0,1.06,.22,.28,.32,.15);
  part('orb',0x8ea58a,-.40,.75,.28,.30,.37,.27);part('drum',bronze,-.40,.96,.28,.14,.14,.14);
  part('box',0x96623e,.31,.59,.22,.31,.27,.19);break;
 case 108:
  cape(0x506573);wrap(0xe2dfc9);lance(steel,0xe6e0ca,1.41);
  for(const k of [-1,1])part('gem',0xd6d8d1,k*.31,1.05,.03,.33,.21,.36);break;
 case 109:
  helm(0x716459);part('gem',hair,0,1.055,.23,.32,.43,.18);
  lance(steel,0xa95a40,1.91);part('drum',bronze,-.35,.76,.21,.54,.12,.60,Math.PI/2);
  part('gem',0x79654b,-.35,.76,.29,.26,.30,.08);break;
 case 65:
  cape(0x678657);part('drum',jade,0,1.68,0,.31,.26,.31);
  for(const k of [-1,1]){
   part('orb',skin,k*.32,1.25,.05,.13,.27,.14);
   part('box',0x61422e,k*.29,.54,-.22,.095,.72,.10,0,0,k*.27);
   part('box',bronze,k*.36,.85,-.22,.21,.06,.12);
  }
  part('drum',bronze,-.38,.77,.27,.45,.09,.53,Math.PI/2);
  part('gem',jade,-.38,.77,.34,.21,.27,.07);break;
 case 69:
  cape(0x315b48);wrap(0x3c7354);
  for(const k of [-1,0,1])part('gem',ink,k*.10,.95,.26,.21,.59-Math.abs(k)*.1,.15,0,0,k*.15);
  shaft(.52,.15,1.85);
  plate(0xb4d6bd,[[-.05,0],[.15,.04],[.43,.29],[.51,.59],[.27,.48],[.11,.33],[-.09,.27]],.52,1.51,.13);
  part('drum',bronze,.52,1.5,.15,.14,.13,.15);break;
 case 70:
  for(const k of [-1,0,1]){
   part('orb',ink,k*.145,1.09,.19,.28,.35,.24);
   part('gem',ink,k*.21,1.61,-.06,.23,.31,.24,0,0,k*.34);
  }
  shaft(.52,.18,1.72);
  plate(steel,[[-.05,0],[.07,.06],[.16,.22],[.08,.36],[.17,.56],[.02,.44],[-.025,.33],[.04,.22],[-.05,.12]],.52,1.64,.15);break;
 case 75:
  helm(steel);part('gem',0xf2f5ef,0,1.78+lift,-.11,.18,.51,.21,-.57);
  lance(steel,0x83c3dc,1.98);break;
 case 76:
  cape(0xe3dbbf);part('box',0x514e52,0,1.72,-.05,.4,.43,.36,-.09);
  part('box',bronze,0,1.54,.06,.43,.055,.32);
  part('drum',bronze,.39,.80,.23,.065,.38,.07);
  for(let i=-3;i<=3;i++)part('gem',i%2?0xf1e6c6:0xcac4ae,.39+i*.063,1.11-Math.abs(i)*.027,.24,.13,.52,.095,0,0,-i*.22);
  break;
 case 81:
  helm(0xb88c49);part('gem',0xf1e6d6,0,1.05,.23,.33,.40,.20);
  for(const k of [-1,1])part('drum',bronze,k*.40,.70,.08,.24,.23,.26);
  bow(1.06,0xb88142);break;
 case 82:
  helm(steel);part('orb',bronze,0,1.60+lift,.22,.36,.24,.19);
  for(const k of [-1,1]){
   part('tip',bronze,k*.18,1.69+lift,.16,.13,.19,.17);
   part('gem',0xe1c8a0,k*.28,1.02+lift,-.05,.39,.29,.46);
  }
  lance(steel,0xb44934,1.8);break;
 case 83:
  wrap(0x476b4d);cape(0x7b4031);blade(.46,.63,.20,1.02);
  for(let i=0;i<3;i++)part('drum',bronze,.62,.96+i*.14,.20,.105,.043,.105,Math.PI/2);
  break;
 case 88:
  part('orb',ink,0,1.73,-.11,.24,.29,.25);
  part('gem',jade,-.39,1.04,0,.48,.37,.44);
  part('tip',bronze,-.51,1.24,.04,.10,.27,.10,0,0,.3);
  lance(jade,0x5e996e,1.71);part('gem',jade,-.20,.46,-.27,.20,.65,.14,0,0,-.45);break;
 case 89:
  part('orb',ink,0,1.66,-.20,.34,.33,.34);part('box',bronze,0,1.65,-.18,.54,.043,.055,0,0,.19);
  for(const k of [-1,1]){
   part('box',0x774832,k*.10,.76,.42,.11,.17,.7);
   part('box',bronze,k*.29,.79,.58,.45,.085,.11,0,k*.35);
   part('gem',steel,k*.10,.84,.76,.09,.09,.21);
  }
  part('box',0xab773c,-.32,.57,.04,.23,.21,.20);break;
 case 90:
  cape(0x543e50);part('gem',ink,0,1.11,.24,.21,.31,.16);
  part('orb',ink,0,1.66,-.18,.30,.24,.28);
  for(let i=0;i<6;i++)part('box',i%2?0xb68b56:0xd0ab73,(i-2.5)*.095,.79,.36,.084,.38,.055,-.26,0,-.07);
  break;
 case 91:
  wrap(0xa9593b);bow(.69,0x6b5135);
  for(const k of [-1,1])part('box',0x526944,k*.23,.86,.23,.20,.31,.08,0,k*.26);
  break;
 case 96:
  helm(0x927144);cape(0x314f40);
  for(const k of [-1,1])part('gem',jade,k*.08,1.71+lift,-.18,.13,.38,.15,-.83,0,k*.28);
  plate(steel,[[0,0],[.13,.08],[.27,.43],[.25,.60],[.12,.47],[0,.52]],.40,.66,.2);
  part('box',0x493e2c,-.31,.49+lift,-.17,.115,.69,.13,0,0,-.40);break;
 case 0:
  cape(0x51416c);part('drum',bronze,0,1.68,0,.40,.24,.39);
  for(const k of [-1,1])part('gem',bronze,k*.20,1.74,0,.16,.36,.2,0,0,-k*.4);
  part('gem',0xcd4343,0,1.70,.18,.14,.18,.09);shaft(.42,.18,.75,-.2);
  part('box',bronze,.48,1.23,.18,.12,.14,.13);blade(-.42,.52,-.15,.62);break;
 case 3:
  part('box',ink,-.135,1.32,.288,.20,.16,.065);part('box',ink,0,1.38,.25,.56,.05,.06,0,0,.17);
  part('orb',hair,0,1.72,-.13,.27,.30,.27);part('gem',steel,-.42,1.03,0,.52,.44,.48);
  blade(.43,.66,.2);break;
 case 6: case 17: case 56:{
  const plume=id===6?0xb83338:id===17?0x9561cc:0xe78c3e;
  for(let i=0;i<(id===17?3:1);i++)part('gem',plume,(i-1)*.07,1.77+lift,-.16,.15,.64,.19,-.75,0,(i-1)*.16);
  shaft(.43,.18,id===56?1.42:2);part('gem',steel,.43,(id===56?1.61:1.90)+lift,.18,.17,.44,.12);
  if(id!==56)axe(.43,1.53,.15,id===17?.54:.77);
  else part('gem',plume,.50,1.50+lift,.17,.16,.45,.12,0,0,.35);
  break;
 }
 case 10:
  part('orb',0xc8853b,-.43,1.04,-.01,.64,.59,.53);
  for(let i=0;i<3;i++)part('box',0x49362f,-.54+i*.12,1.16,.21,.05,.20,.05,0,0,-.44);
  part('orb',0x79502c,-.51,.75,.20,.40,.47,.38);blade(.55,.61,.21,.85);break;
 case 11:
  part('gem',ink,0,1.085,.19,.31,.20,.2);
  for(const k of [-1,1]){shaft(k*.5,.20,.85);axe(k*.5,1.13,.18,k<0?-.85:.85);part('gem',steel,k*.5,1.38,.2,.13,.31,.12)}
  break;
 case 12:
  part('drum',0xe6e0d1,0,1.52,0,.70,.19,.59);part('gem',0xdad7ca,-.22,1.39,-.22,.19,.47,.16);
  shaft(.43,.16,1.9);axe(.43,1.47,.13,1.23);break;
 case 28:
  part('drum',0x91433a,0,1.47,0,.66,.10,.58);part('gem',0xd04d35,-.29,1.40,-.22,.47,.12,.17,0,0,.44);
  part('drum',bronze,-.18,.85,-.31,.70,.12,.70,Math.PI/2);blade(.36,.63,.20,.60);break;
 case 51:
  part('box',bronze,0,1.70,0,.18,.29,.34);
  plate(bronze,[[-.39,0],[0,-.15],[.39,0],[.39,.98],[.24,.98],[.24,.87],[.08,.87],[.08,.99],[-.08,.99],[-.08,.87],[-.25,.87],[-.25,.98],[-.39,.98]],-.22,.26,.36,.12);
  part('box',coat,-.22,.72,.49,.62,.74,.07);part('gem',bronze,-.22,.72,.55,.30,.44,.09);blade(.44,.64,.1,.58);break;
 case 57:
  cape(0x35425b);part('box',ink,0,1.77,-.01,.32,.49,.32,-.12);
  part('box',bronze,0,1.58,.07,.37,.07,.32);part('box',0x80c8a2,.26,.86,.32,.22,.49,.07,-.20);break;
 case 58:
  cape(0x70617c);part('orb',hair,-.13,1.67,-.16,.29,.29,.29);part('gem',hair,-.22,1.39,.21,.17,.31,.12,0,0,-.36);
  for(const [y,w] of [[.54,.26],[.71,.16]])part('orb',0xc28b48,-.38,y,.13,w,w,w);
  plate(0xd4bb93,[[-.05,0],[.07,0],[.20,.48],[-.08,.42]],.35,.67,.23);break;
 case 63:
  cape(0x302c42);for(const k of [-1,1])part('gem',0x42394e,k*.42,1.03,-.13,.34,.61,.36,0,0,k*.48);
  part('drum',ink,0,1.62,-.04,.38,.28,.38);shaft(.44,.16,1.55);part('gem',0x87bce0,.44,1.72,.16,.25,.33,.2);break;
 case 64:
  cape(0xacd6d3);part('orb',hair,0,1.77,-.08,.35,.37,.29);
  for(const k of [-1,1]){part('gem',0xf2e2ba,k*.23,1.65,0,.14,.14,.14);part('gem',0xa3dbe0,k*.44,.56,.08,.18,.64,.18,0,0,k*.25)}
  part('box',bronze,0,1.65,0,.64,.045,.045,0,0,.17);break;
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();
 group.add(new T.Mesh(geometry,paintMaterial(T,{vertexColors:true})));
 if(id===10)for(let i=0;i<3;i++){
  const scale=new T.Mesh(new T.OctahedronGeometry(.115),new T.MeshStandardMaterial({color:0xffbc49,emissive:0x603207}));
  scale.position.set(-.53,.65+i*.13,.38);scale.name='tigerScale'+i;group.add(scale);
 }
 // Keep the largest weapons and crests below the world-space health labels.
 group.scale.setScalar(mounted?.81:id===28?.88:.93);
 for(const g of Object.values(primitives))g.dispose();
 return group;
}
