// Faceted miniatures are baked once per character and team; instances share the geometry.
const prototypes=new Map();
const bronze=0xd29e52,steel=0xaeb9ca,ink=0x292534,skin=0xe2a373,indigo=0x363653;
const looks={
 0:[0x454061,0.96],3:[0x44536a,1.02],6:[0x394963,1],10:[0x9e653c,1.38],
 11:[0x543e42,1.28],12:[0x4e6275,1.04],17:[0x65517d,.92],28:[0x514955,.82],
 51:[0x4a5261,1.15],56:[0x625167,.98],57:[0xe0d7af,.88],58:[0x726080,.86],
 63:[0x373447,.90],64:[0x86c4cf,.85]
};
export function weiModel(T,u,parent,team){
 const key=u.id+':'+team;
 if(!prototypes.has(key))prototypes.set(key,sculpt(T,u.id,team));
 const body=prototypes.get(key).clone();parent.add(body);return body;
}
function sculpt(T,id,team){
 const [coat,width]=looks[id],mounted=[6,17,56].includes(id),sage=[0,57,58,63,64].includes(id);
 const lift=mounted?.55:0,hair=id===63?0xaaaaaf:ink;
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
 if(mounted){
  const horse=id===6?0x47434a:id===17?0x995f42:0x81513a;
  part('orb',horse,0,.56,.02,.67,.68,1.36);part('orb',horse,0,.93,.51,.39,.83,.42,-.43);
  part('orb',horse,0,1.23,.74,.40,.42,.62);
  part('orb',0x54413b,0,1.16,.95,.34,.23,.26);part('gem',ink,0,.53,-.72,.2,.65,.3,-.5);
  for(const k of [-1,1]){
   part('tip',horse,k*.13,1.51,.59,.16,.26,.16);
   part('gem',ink,k*.176,1.27,.82,.06,.065,.07);
   for(const z of [-.39,.40]){part('drum',horse,k*.22,.29,z,.145,.51,.15,k*.15);part('box',ink,k*.22,.07,z,.16,.12,.18)}
   part('box',bronze,k*.19,1.19,.84,.035,.085,.39,-.2);
   if(id===6)part('gem',coat,k*.27,.61,.23,.17,.51,.61);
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
 group.add(new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,flatShading:true})));
 if(id===10)for(let i=0;i<3;i++){
  const scale=new T.Mesh(new T.OctahedronGeometry(.115),new T.MeshStandardMaterial({color:0xffbc49,emissive:0x603207}));
  scale.position.set(-.53,.65+i*.13,.38);scale.name='tigerScale'+i;group.add(scale);
 }
 // Keep the largest weapons and crests below the world-space health labels.
 group.scale.setScalar(mounted?.81:id===28?.88:.93);
 for(const g of Object.values(primitives))g.dispose();
 return group;
}
