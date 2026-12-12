import {nations,members} from './synergy.js';
import {heroModel,isNeutralModel,paintMaterial} from './hero-models.js';
import {stages} from './campaign-stages.js';
import {initLobby,roster,reward,openLobby,startStage,editStageDeck} from './lobby.js?v=balance12';
import * as T from './node_modules/three/build/three.module.js';
const $=s=>document.querySelector(s),field=$('#field'),scene=new T.Scene(),camera=new T.OrthographicCamera();
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));field.append(renderer.domElement);
camera.position.set(0,30.31,17.5);camera.lookAt(0,0,0);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
scene.add(new T.HemisphereLight(0xfff7e9,0xd9c2ad,1.8));
const sun=new T.DirectionalLight(0xffedd5,1.92);
sun.position.set(8,14,-6);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-13,right:13,top:15,bottom:-15,near:.5,far:38});
sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);
sun.shadow.normalBias=.018;sun.shadow.bias=-.00035;scene.add(sun);
const geo={},materials={};
function mesh(shape,color,x,y,z,w,h,d,parent=scene){
 const geometries={brickBase:()=>brickFaces(-.5,-.29,.07,0),brickWall:()=>brickFaces(-.29,.24,0,0),brickLip:()=>brickFaces(.24,.5,0,.075,true),roof:()=>new T.CylinderGeometry(.28,.76,1,4,1,false,Math.PI/4),disc:()=>new T.CylinderGeometry(.5,.5,1,32),diamond:()=>new T.CylinderGeometry(.65,.65,1,4),box:()=>new T.BoxGeometry(),round:()=>new T.CylinderGeometry(.5,.62,1,8),gem:()=>new T.OctahedronGeometry(.66),cone:()=>new T.ConeGeometry(.65,1,6),ball:()=>new T.IcosahedronGeometry(.5,0)};
 const obj=new T.Mesh(geo[shape]??=geometries[shape](),materials[color]??=paintMaterial(T,{color}));
 obj.position.set(x,y,z);obj.scale.set(w,h,d);parent.add(obj);return obj;
}
const teal=0x44e5d1,teamBlue=0x367fe3,teamRed=0xdf4541,gold=0xf4c879;
const terrainCache=new Map();
// Repeat a two-by-two tile swatch across the land at one world unit per square.
function groundGrid(){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=128;
 const ctx=canvas.getContext('2d');
 for(let row=0;row<2;row++)for(let col=0;col<2;col++){
  const x=64*col,y=64*row;
  ctx.fillStyle=(row+col)%2?'#f2f2f2':'#ffffff';ctx.fillRect(x,y,64,64);
  ctx.fillStyle='#bcbcbc';ctx.fillRect(x,y,64,1.5);ctx.fillRect(x,y,1.5,64);
 }
 const map=new T.CanvasTexture(canvas);
 map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;
 return map;
}
const bankSurface=paintMaterial(T,{vertexColors:true,map:groundGrid()});
const bankEdge=paintMaterial(T,{vertexColors:true,side:T.DoubleSide});
function islandBank(root,arena,side,palette){
 const positions=[],colors=[];
 function tri(a,b,c,ca,cb=ca,cc=ca){
  positions.push(...a,...b,...c);
  for(const color of [ca,cb,cc])colors.push(color.r,color.g,color.b);
 }
 const nx=22,nz=19,rows=[];
 for(let j=0;j<=nz;j++){
  const v=j/nz,row=[];
  for(let i=0;i<=nx;i++){
   const u=i/nx,edge=i===0||i===nx;
   const x=(u*2-1)*(6.58+.15*Math.sin(j*.93+side)+.07*Math.cos(j*1.73));
   const shore=1.52+.10*Math.cos(x*1.31+side)+.035*Math.sin(x*2.22);
   const z=side*(shore+(12.75+.20*Math.cos(x)-shore)*v);
   const route=arena.bridge+(arena.tower-arena.bridge)*Math.min(1,(Math.abs(z)-1.5)/arena.depth);
   const path=Math.exp(-((Math.abs(x)-route)**2)/.95);
   const tone=.10+.07*Math.sin(x*.84+z*.5)+.06*Math.cos(z*.69-x*.53);
   const c=new T.Color(palette.land).lerp(new T.Color(palette.ochre),tone+.38*(1-v)**8+(edge?.25:0));
   c.lerp(new T.Color(palette.trail),path*.84);
   row.push({p:[x,.006,z],c});
  }
  rows.push(row);
 }
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i+1],d=rows[j+1][i];
  for(const points of [[a,d,b],[b,d,c]]){
   if(side<0)points.reverse();tri(...points.map(q=>q.p),...points.map(q=>q.c));
  }
 }
 const topCount=positions.length/3;
 const rim=[...rows[0],...rows.slice(1).map(row=>row[nx]),...rows[nz].slice(0,-1).reverse(),...rows.slice(1,nz).reverse().map(row=>row[0])];
 function ledge(p,i,y,spread){
  const [x,,z]=p,dx=Math.abs(x)>6.35?Math.sign(x):0,dz=Math.abs(z)<2?-side:Math.abs(z)>12?side:0;
  const width=spread*(1+.27*Math.sin(i*2.6));
  return [x+dx*width,y,z+dz*width];
 }
 for(let i=0;i<rim.length;i++){
  const next=(i+1)%rim.length,a=rim[i].p,b=rim[next].p;
  const m=ledge(a,i,-.17,.09),n=ledge(b,next,-.17,.09),f=ledge(a,i,-.79,.22),g=ledge(b,next,-.79,.22);
  const cap=rim[i].c.clone().lerp(new T.Color(palette.ochre),.32),rock=new T.Color(palette.cliff).multiplyScalar(.89+.13*Math.sin(i*1.31));
  tri(a,b,m,cap);tri(b,n,m,cap);tri(m,n,f,rock);tri(n,g,f,rock);
  // A narrow band of shallows and a broken pale lip follow the actual coastline.
  const shelf=ledge(a,i,-.595,.48),end=ledge(b,next,-.595,.48);
  const lip=ledge(a,i,-.592,.23),tip=ledge(b,next,-.592,.23);
  const aqua=new T.Color(palette.shallows),foam=new T.Color(i%6===2?palette.shallows:palette.foam);
  tri(lip,tip,shelf,foam,foam,aqua);tri(tip,end,shelf,foam,aqua,aqua);
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();
 const uv=[];
 for(let i=0;i<positions.length;i+=3)uv.push((positions[i]+.5)/2,(positions[i+2]+.5)/2);
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geometry.addGroup(0,topCount,0);
 geometry.addGroup(topCount,positions.length/3-topCount,1);
 const bank=new T.Mesh(geometry,[bankSurface,bankEdge]);
 bank.receiveShadow=true;root.add(bank);
}
function terrain(arena){
 if(terrainCache.has(arena))return terrainCache.get(arena);
 const root=new T.Group(),sand=arena===arenas[1],ice=arena===arenas[2];
 const palette=ice?{land:0xc6d5d3,ochre:0x9cb5bf,trail:0xe1e7db,cliff:0x869ea9,water:0x489fad,shallows:0x89cfcb,foam:0xc9e8db}
  :sand?{land:0xe0af77,ochre:0xbf875c,trail:0xf1ca90,cliff:0xb17750,water:0x409c9b,shallows:0x87cbc0,foam:0xe5dfb5}
  :{land:0xe6c8a0,ochre:0xb39870,trail:0xf7dfb5,cliff:0xb8906d,water:0x42aba9,shallows:0x89d7c4,foam:0xe7e8c2};
 const tile=(shape,color,x,y,z,w,h,d)=>mesh(shape,color,x,y,z,w,h,d,root);
 tile('box',palette.water,0,-.68,0,160,.12,64);
 // Sparse, low-contrast glints break up the water between bridge shadows.
 for(let j=0;j<23;j++){
  const x=6.25*Math.sin(j*2.41),z=1.08*Math.sin(j*5.37);
  if(Math.abs(Math.abs(x)-arena.bridge)<1.18)continue;
  const ripple=tile('gem',ice?0x88c0c9:0x81cfc1,x,-.605,z,.19+.28*(.5+.5*Math.cos(j)),.009,.047);
  ripple.rotation.y=.16*Math.sin(j);
 }
 for(const x of [-arena.bridge,arena.bridge]){
  for(let j=-4;j<=4;j++){
   const plank=tile('box',[0xb88557,0xc29663,0xbd8a58][(j+4)%3],x,.075,j*.355,2.36,.20,.35);
   plank.rotation.y=.009*Math.sin(j*3);
  }
  for(const k of [-1,1]){
   tile('box',0x825c43,x+k*1.05,-.10,0,.21,.23,3.5);
   tile('box',0xb08d60,x+k*1.12,.40,0,.058,.067,3.19);
   for(const z of [-1.55,1.55]){
    tile('round',0x805a41,x+k*1.12,.30,z,.23,.73,.23);
    tile('round',0xd2af79,x+k*1.12,.52,z,.25,.09,.25);
   }
  }
 }
 const batches=new Map();
 for(const o of [...root.children]){
  const key=o.geometry.uuid+o.material.uuid;
  if(!batches.has(key))batches.set(key,[]);
  batches.get(key).push(o);
 }
 for(const list of batches.values()){
  const first=list[0],batch=new T.InstancedMesh(first.geometry,first.material,list.length);
  batch.castShadow=first.position.y>-.5;batch.receiveShadow=true;
  list.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix);root.remove(o)});root.add(batch);
 }
 for(const side of [-1,1])islandBank(root,arena,side,palette);
 terrainCache.set(arena,root);return root;
}
import {statusNames,hordeBattle,hordeUpgrades,chooseHordeUpgrade,arenas,fieldLimits,lane,battle,stageBattle,cards,activeCards,cardCivilizationName,isHan,chain,downwind,play,step,valid,cardTypeName,spellRadii,cardArtStyle,civilizationColors} from './battle.js';
const tint=s=>s===1?teamBlue:teamRed;
const pieces=new Map(), fx=[],windViews=new Map(), landmarks=new T.Group();
scene.add(landmarks);
function group(parent){const g=new T.Group();parent.add(g);return g}
function flag(p,x,y,z,c){mesh('box',gold,x,y,z,.055,1,.055,p);mesh('box',c,x+.21,y+.27,z,.43,.33,.06,p)}
// Curved hip roof: a short ridge fans out to four lifted eave corners.
function hipRoof(width,depth,height){
 const vertices=[];
 const eaves=[[-1,-1],[1,-1],[1,1],[-1,1]];
 function sample(edge,t,v){
  const a=eaves[edge],b=eaves[(edge+1)%4];
  const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
  const curl=(Math.abs(x*z)**4)*.28;
  return [width*x*(1-v+.46*v)/2,height*((1-v)*curl+v*v),depth*z*(1-v)/2];
 }
 for(let edge=0;edge<4;edge++)for(let i=0;i<8;i++)for(let j=0;j<3;j++){
  const a=sample(edge,i/8,j/3),b=sample(edge,(i+1)/8,j/3);
  const c=sample(edge,(i+1)/8,(j+1)/3),d=sample(edge,i/8,(j+1)/3);
  vertices.push(...a,...d,...b,...b,...d,...c);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.computeVertexNormals();return g;
}
const fortModels=new Map();
const fortFragments=new WeakMap();
function bakeFortFragments(parts){
 const clusters=new Map();
 function append(vertices,color){
  const center=new T.Vector3();
  for(let i=0;i<vertices.length;i+=3){center.x+=vertices[i];center.y+=vertices[i+1];center.z+=vertices[i+2]}
  center.multiplyScalar(3/vertices.length);
  const key=[center.x,center.y,center.z].map(n=>Math.round(n/.60)).join(',');
  if(!clusters.has(key))clusters.set(key,{positions:[],colors:[]});
  const bin=clusters.get(key);
  bin.positions.push(...vertices);
  for(let i=0;i<vertices.length;i+=3)bin.colors.push(color.r,color.g,color.b);
 }
 for(const part of parts.children){
  part.updateMatrix();
  const size=part.scale;
  const brick=part.geometry===geo.box;
  const nx=brick?Math.ceil(size.x/.85):1,nz=brick?Math.ceil(size.z/.85):1;
  const g=part.geometry.index?part.geometry.toNonIndexed():part.geometry.clone();
  const attr=g.getAttribute('position'),v=new T.Vector3();
  for(let x=0;x<nx;x++)for(let z=0;z<nz;z++){
   let vertices=[];
   for(let i=0;i<attr.count;i++){
    v.fromBufferAttribute(attr,i);
    v.x=(v.x+.5+x)/nx-.5;v.z=(v.z+.5+z)/nz-.5;
    v.applyMatrix4(part.matrix);vertices.push(v.x,v.y,v.z);
    // Each procedural hip roof has four tiled slopes, eight columns per slope.
    if(part.userData.hipRoof&&(i+1)%72===0){append(vertices,part.material.color);vertices=[]}
   }
   if(vertices.length)append(vertices,part.material.color);
  }
  g.dispose();
 }
 return Array.from(clusters.values(),({positions,colors})=>{
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.computeBoundingBox();
  const center=geometry.boundingBox.getCenter(new T.Vector3());
  geometry.translate(-center.x,-center.y,-center.z);geometry.computeVertexNormals();
  return {geometry,center};
 });
}
function bakeFortMesh(parts){
  const pos=[],colors=[];
  const fragments=bakeFortFragments(parts);
  for(const part of parts.children){
   part.updateMatrix();
   const g=part.geometry.index?part.geometry.toNonIndexed():part.geometry.clone();
   g.applyMatrix4(part.matrix);const attr=g.getAttribute('position'),c=part.material.color;
   for(let i=0;i<attr.count;i++){pos.push(attr.getX(i),attr.getY(i),attr.getZ(i));colors.push(c.r,c.g,c.b)}
   g.dispose();
   if(!Object.values(geo).includes(part.geometry))part.geometry.dispose();
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();
  fortFragments.set(geometry,fragments);
  return new T.Mesh(geometry,paintMaterial(T,{vertexColors:true,side:T.DoubleSide}));
}
// A cut-corner brick has three broad painted planes, legible at battle-camera scale.
function brickFaces(lower,upper,lowerInset,upperInset,cap=false){
 const vertices=[];
 const ring=(y,inset)=>{
  const r=.5-inset,k=.075;
  return [[-r+k,y,-r],[-r,y,-r+k],[-r,y,r-k],[-r+k,y,r],
   [r-k,y,r],[r,y,r-k],[r,y,-r+k],[r-k,y,-r]];
 };
 const a=ring(lower,lowerInset),b=ring(upper,upperInset);
 for(let i=0;i<8;i++){
  const j=(i+1)%8;vertices.push(...a[i],...a[j],...b[i],...a[j],...b[j],...b[i]);
  if(cap)vertices.push(0,upper,0,...b[i],...b[j]);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.computeVertexNormals();return g;
}
function building(b,parent){
 const key=(b.core?'keep':'tower')+b.side;
 if(!fortModels.has(key)){
  const parts=new T.Group(),launcherParts=new T.Group();
  const stones=[0xa59ba3,0x998d96,0xb9aead,0xa99d9a],mortar=0x695967;
  function brick(color,x,y,z,w,h,d){
   const shade=new T.Color(color).lerp(new T.Color(0x665569),.53).getHex();
   const light=new T.Color(color).lerp(new T.Color(0xf1d9b9),.40).getHex();
   mesh('brickBase',shade,x,y,z,w,h,d,parts);
   mesh('brickWall',color,x,y,z,w,h,d,parts);
   mesh('brickLip',light,x,y,z,w,h,d,parts);
  }
  const wood=0x885a41,darkWood=0x5d4035,bronze=0xc39754,brass=0xe0b96d;
  const cloth=tint(b.side),tile=b.side===1?0x284e87:0x883b38;
  const box=(color,x,y,z,w,h,d)=>mesh('box',color,x,y,z,w,h,d,parts);
  function beam(color,a,b,size){
   const start=new T.Vector3(...a),end=new T.Vector3(...b),delta=end.clone().sub(start);
   const m=box(color,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,size,delta.length(),size);
   m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
  }
  function roof(x,y,z,w,d,h){
   const surface=new T.Mesh(hipRoof(w,d,h),materials[tile]??=new T.MeshStandardMaterial({color:tile}));
   surface.userData.hipRoof=true;surface.position.set(x,y,z);parts.add(surface);
   box(bronze,x,y+h,z,w*.48,.055,.075);
   for(const sign of [-1,1]){
    beam(brass,[x+sign*w*.23,y+h,z],[x+sign*w*.30,y+h+.07,z],.055);
    for(let i=-5;i<=5;i++){
     const t=i/5,curl=t**4*.28;
     const top=[x+t*w*.23,y+h,z],mid=[x+t*w*.365,y+h*(.25+curl*.5),z+sign*d*.25];
     const eave=[x+t*w*.5,y+h*curl,z+sign*d*.5];
     const edge=Math.abs(i)===5;
     beam(edge?bronze:0x545967,top,mid,edge?.042:.022);
     beam(edge?bronze:0x545967,mid,eave,edge?.042:.022);
     if(i<5)beam(wood,eave,[x+(t+.2)*w*.5,y+h*((t+.2)**4)*.28,z+sign*d*.5],.044);
    }
   }
  }
  function stoneCourse(y,width,height,count,row,gate=false){
   const block=width/count,edge=width/2-block/2;
   for(const sign of [-1,1])for(let i=0;i<count;i++){
    const at=(i-(count-1)/2)*block,color=stones[(i+row+(sign+1))%4];
    if(!gate||sign<0||Math.abs(at)>.36)brick(color,at,y,sign*edge,block-.024,height,block-.024);
    if(i>0&&i<count-1)brick(color,sign*edge,y,at,block-.024,height,block-.024);
   }
  }
  if(b.core){
   box(mortar,0,.12,0,2.96,.24,2.96);
   box(0x756960,0,.74,0,2.35,.40,2.35);
   for(let row=0;row<4;row++)stoneCourse(.21+row*.24,3.02-row*.08,.227,row%2?7:6,row,true);
   for(const side of [-1,1]){
    for(let i=-2;i<=2;i++){
     brick(stones[2],side*1.31,1.10,i*.41,.22,.18,.25);
     if(side<0||i)brick(stones[2],i*.41,1.10,side*1.31,.25,.18,.22);
    }
    for(const end of [-1,1]){
     const x=side*1.22,z=end*1.22;
     brick(stones[1],x,.86,z,.50,.65,.50);
     box(wood,x,1.32,z,.45,.39,.45);
     for(const face of [-1,1]){
      box(darkWood,x,1.36,z+face*.229,.28,.14,.018);
      box(darkWood,x+face*.229,1.36,z,.018,.14,.28);
     }
     for(const dx of [-.19,.19])for(const dz of [-.19,.19])box(bronze,x+dx,1.34,z+dz,.045,.40,.045);
     roof(x,1.52,z,.64,.64,.23);
    }
   }
   for(const [y,w,d,h] of [[1.25,1.85,1.58,.68],[1.96,1.40,1.10,.50]]){
    box(darkWood,0,y,0,w,h,d);
    for(const sign of [-1,1]){
     for(let i=-2;i<=2;i++)box(wood,i*w*.21,y,sign*(d/2+.018),.08,h,.075);
     box(bronze,0,y+h*.36,sign*(d/2+.04),w,.06,.09);
    }
    roof(0,y+h/2,0,w+.43,d+.36,h*.81);
   }
   for(const k of [-1,1]){
    box(wood,k*.22,.51,1.365,.43,.84,.10);
    for(let j=0;j<3;j++)box(bronze,k*.21,.31+j*.18,1.428,.045,.045,.025);
    brick(stones[2],k*.49,.55,1.39,.17,1.0,.22);
    const poleX=k*1.25;box(wood,poleX,1.94,-1.23,.036,.77,.036);
    box(cloth,poleX+k*.14,2.19,-1.23,.28,.20,.025);
   }
   box(bronze,0,1.03,1.39,1.14,.17,.22);
   for(let i=-2;i<=2;i++){
    box(darkWood,i*.20,1.05,1.506,.13,.023,.015);
    box(darkWood,i*.20-.055,1.02,1.506,.023,.076,.015);
    box(darkWood,i*.20-.02,.987,1.506,.09,.023,.015);
   }
   for(let i=0;i<3;i++)brick(stones[2],0,.04+i*.045,1.72-i*.12,.94,.08+i*.07,.15);
  }else{
   box(mortar,0,.12,0,1.46,.23,1.46);
   for(let j=0;j<3;j++)stoneCourse(.16+j*.19,1.52-j*.08,.181,j===1?4:3,j);
   box(darkWood,0,1.02,0,.96,1.05,.96);
   for(const a of [-1,1])for(const f of [-1,1]){
    beam(wood,[a*.56,.46,f*.56],[a*.46,1.49,f*.46],.17);
    box(bronze,a*.55,.57,f*.55,.20,.15,.20);
   }
   box(wood,0,1.49,0,1.28,.14,1.28);
   for(const sign of [-1,1]){
    box(cloth,sign*.58,1.70,0,.10,.12,1.18);
    box(cloth,0,1.70,sign*.58,1.18,.12,.10);
    for(const f of [-1,1]){
     box(wood,sign*.58,1.62,f*.58,.14,.43,.14);
     box(brass,sign*.58,1.82,f*.58,.17,.12,.17);
    }
   }
   mesh('disc',bronze,0,1.61,0,.73,.12,.73,parts);
   mesh('disc',darkWood,0,1.76,0,.61,.20,.61,parts);
   mesh('disc',brass,0,1.87,0,.64,.045,.64,parts);
   const first=parts.children.length;
   for(const k of [-1,1]){
    box(wood,k*.11,1.99,.04,.13,.18,1.27);
    for(const z of [-.42,.47])box(bronze,k*.11,2.00,z,.15,.20,.085);
    beam(bronze,[0,2.04,.39],[k*.40,2.04,.36],.085);
    beam(wood,[k*.40,2.04,.36],[k*.64,2.04,.12],.075);
    beam(0xe0cda4,[k*.64,2.04,.12],[0,2.06,-.41],.023);
   }
   box(0x927454,0,2.10,.22,.052,.052,1.48);
   mesh('gem',0xbab7b5,0,2.10,.98,.16,.12,.38,parts);
   launcherParts.add(...parts.children.slice(first));
  }
  const model=bakeFortMesh(parts);
  if(launcherParts.children.length){
   const launcher=bakeFortMesh(launcherParts);
   launcher.name='ballista';model.add(launcher);
  }
  fortModels.set(key,model);
 }
 const model=fortModels.get(key).clone();model.rotation.y=b.side===1?Math.PI:0;parent.add(model);
 return model.getObjectByName('ballista');
}
function emplacement(u,parent){
 const body=group(parent),c=tint(u.side);
 const part=(shape,color,x,y,z,w,h,d)=>mesh(shape,color,x,y,z,w,h,d,body);
 part('box',0x6a726a,0,.13,0,1.08,.26,1.06);
 if(u.id===20){
  for(const x of [-.35,.35])for(const z of [-.32,.32])part('box',0x764d36,x,.49,z,.13,.68,.13);
  part('box',c,0,.8,0,.99,.17,.87);
  for(const x of [-.22,0,.22])part('box',gold,x,1,.22,.07,.07,.86);
  for(const sign of [-1,1])part('box',0x684431,sign*.29,1,.28,.66,.12,.15).rotation.y=sign*.4;
 }else if(u.id===32||u.id===33){
  part('round',0x796c56,0,.49,0,.9,.68,.9);part('round',c,0,.91,0,.78,.2,.78);part('gem',u.id===32?0xff963b:0x9ce5ff,0,1.35,0,.63,.88,.63);
  for(const x of [-.32,.32])part('cone',u.id===32?0xffc15c:0xd9f4ff,x,1.09,0,.2,.52,.2);
 }else if(u.id===21){
  part('round',c,0,.41,0,.88,.43,.88);
  part('round',0x424e50,0,.78,.12,.59,1.16,.59).rotation.x=1.12;
  part('round',gold,0,1.01,.60,.63,.14,.63).rotation.x=1.12;
  part('round',0x272e31,0,1.05,.68,.43,.03,.43).rotation.x=1.12;
 }else{
  part('roof',0x957557,0,.53,0,.92,.84,.92);part('round',c,0,.99,0,.88,.2,.88);
  part('gem',0xff8a30,0,1.32,0,.55,.88,.55);part('cone',0xffdc77,.12,1.57,.03,.28,.62,.31);
 }
 return body;
}
const flightHeight=u=>u?.moveType==="Flying"?.95:0;

function wings(body,y,span,color,tip){
 const hinges=[];
 for(const side of [-1,1]){
  const hinge=group(body);
  hinge.position.set(side*.13,y,-.04);
  mesh('gem',color,side*span*.42,0,0,span*.96,.17,span*.62,hinge);
  for(let i=0;i<3;i++){
   const feather=mesh('gem',i===0?tip:color,side*span*(.88-i*.17),0,-span*(.1+i*.11),span*.69,.09,span*.22,hinge);
   feather.rotation.y=side*(.35+i*.14);
  }
  hinges.push(hinge);
 }
 body.userData.wings=hinges;
}

function skyFalcon(u,parent){
 const body=group(parent),blue=tint(u.side);
 mesh('ball',blue,0,.67,0,.52,.52,.98,body);
 mesh('gem',0xc4a36a,0,.64,-.52,.62,.13,.76,body);
 mesh('ball',0xffeed0,0,.88,.37,.45,.45,.49,body);
 mesh('cone',gold,0,.85,.66,.2,.29,.2,body).rotation.x=Math.PI/2;
 for(const side of [-1,1])mesh('ball',0x252731,side*.17,.92,.49,.09,.09,.09,body);
 wings(body,.79,.96,blue,0xf5cc75);
 return body;
}

function soldier(u,p){
 if(u.puppet){
  const body=group(p);
  mesh('box',0xa47042,0,.64,0,.65,.65,.45,body);
  mesh('box',0xd8ab68,0,1.14,0,.49,.35,.44,body);
  mesh('box',tint(u.side),0,1.17,.23,.32,.08,.04,body);
  for(const side of [-1,1]){
   mesh('box',0x69432d,side*.22,.23,0,.25,.4,.32,body);
   mesh('box',0xb48550,side*.45,.64,.08,.26,.54,.35,body);
  }
  for(const part of body.children)part.userData.rest=part.position.clone();
  return body;
 }
 if(!u.undead&&isNeutralModel(u.id))return heroModel(T,u,p,tint(u.side));
 if(u.hero&&['魏','蜀','吴'].includes(u.civilization))return heroModel(T,u,p,tint(u.side));
 if(u.hero)return expansionModel(u,p);
 if(u.id>=40||u.troop)return expansionModel(u,p);
 if(u.stationary)return emplacement(u,p);
 const c=tint(u.side),h=[6,23,28,31].includes(u.id)?1.18:u.id===0?1.08:.87;
 const body=group(p);body.scale.setScalar(h);const m=(shape,col,x,y,z,w,h,d)=>mesh(shape,col,x,y,z,w,h,d,body);
 m('round',u.id===6?0xa78a60:c,0,.43,0,.6,.67,.52);
 m('ball',0xe8c29a,0,.92,0,.47,.44,.46);
 m('round',u.id>=3?gold:0x354752,0,1.09,0,.47,.19,.46);
 if(u.id===6){m('ball',0x626e71,0,1.48,-.12,1.35,1.02,1);for(const x of [-.4,.4])m('ball',0xc8a27a,x,.86,0,.32,.7,.36)}
 else if(u.id===3)wings(body,.25,.58,0xffe6a3,0xfff6df);
 else if([12,15,26,30].includes(u.id)){
  const bow=u.id===15?0xbedef1:0xba9152;
  for(const sign of [-1,1])m('box',bow,sign*.23,.66,.29,.12,.12,.59).rotation.y=sign*.74;
  m('box',gold,0,.68,.33,.06,.06,.69);
  m('cone',bow,0,1.27,-.11,.22,.46,.18);
 }else if(u.id===16){
  body.scale.setScalar(1.18);m('ball',0x697779,.32,.94,.18,.59,.56,.58);
  m('ball',gold,0,.97,.22,.19,.15,.1);
 }else if(u.id===13||u.id===19){
  for(const sign of [-1,1])m('gem',u.id===19?0x87bfae:0xe9d6a5,sign*.33,.62,.13,.16,.66,.15).rotation.z=-sign*.38;
  if(u.id===19)m('cone',0x384652,0,1.1,0,.62,.51,.64);
 }else if(u.id===2){m('box',0x75472e,0,.6,.33,.8,.11,.14);m('box',gold,0,.6,.36,.11,.11,.64)}
 else{m('box',0x6a4832,.35,.82,0,.08,1.4,.08);m('gem',0xdce9da,.35,1.6,0,.22,.46,.17);
 if(u.id===1)m('cone',0xffedc9,0,1.31,-.12,.19,.45,.16);
 if(u.id===0)m('cone',0x282e2d,0,.8,.15,.4,.32,.33);
 if(u.id===8||u.id===25){
  m('ball',0x945d3e,0,.33,-.12,.8,.69,1.2);
  m('ball',0x945d3e,0,.68,.39,.39,.61,.59);
  for(const x of [-.23,.23])for(const z of [-.4,.22])m('box',0x49382f,x,.13,z,.16,.34,.17);
 }
 if(u.id===10){m('gem',0x93d1ae,.47,1.49,0,.45,.65,.14).rotation.z=-.42;m('cone',0x212e2b,0,.75,.19,.35,.47,.23)}
 if(u.id===11)m('cone',0xa3d7ee,0,1.29,-.13,.19,.59,.19).rotation.x=-.35;
 if(u.id===14)m('box',0x676758,-.31,.61,.18,.55,.92,.19);
 if(u.id===17){m('cone',0xc87e50,0,1.24,0,.22,.41,.42);m('round',gold,-.31,.64,.18,.61,.15,.61).rotation.x=Math.PI/2}
 if(u.id===9)m('box',0xb3945b,-.29,.62,.2,.39,.82,.16);
 if([7,18,24,29].includes(u.id))body.userData.shield=m('round',gold,-.29,.6,.14,.56,.14,.56);if(body.userData.shield)body.userData.shield.rotation.x=Math.PI/2}
 if(u.id>=23){
  const colors=[0xb78d56,0x7c8f9e,0xb68a55,0xa15a65,0x8a9981,0xbb945a,0x799aa4,0x689d91,0x986b54];
  m('round',colors[u.id-23]||gold,0,1.12,0,.55,.16,.53);
  if([23,28,31].includes(u.id)){m('box',0x78523b,.45,.84,.16,.1,1.3,.1);m(u.id===31?'gem':'box',0x728287,.45,1.48,.16,.62,.44,.48)}
  if([24,27].includes(u.id))for(const x of [-.43,.43]){m('box',0x825c40,x,.72,.15,.07,1.35,.07);m('gem',0xdce9da,x,1.48,.15,.25,.42,.18)}
  if(u.id===31)for(const x of [-.3,.3])m('cone',0xf3dcad,x,1.29,0,.21,.45,.23).rotation.z=-x*2;
  if(u.id===30){m('ball',0x94613d,0,.3,-.24,.75,.56,1.12);for(const x of [-.22,.22])for(const z of [-.55,.14])m('box',0x5c4332,x,.13,z,.13,.36,.15)}
 }
 return body;
}
function expansionModel(u,p){
 const body=group(p),side=tint(u.side),color=parseInt((civilizationColors[u.civilization]||'#8b897b').slice(1),16),steel=0xa7bab8,wood=0x875b3e;
 const m=(shape,col,x,y,z,w,h,d)=>mesh(shape,col,x,y,z,w,h,d,body);
 const pole=(x=.36)=>{m('box',wood,x,.78,.06,.07,1.4,.07);m('gem',steel,x,1.54,.06,.18,.38,.16)};
 if(u.role==='ram'||u.role==='catapult'&&!u.stationary){
  m('box',wood,0,.44,0,.72,.28,1.08);
  for(const x of [-.4,.4])for(const z of [-.34,.34])m('round',steel,x,.24,z,.42,.12,.42).rotation.z=Math.PI/2;
  m('box',wood,0,.78,0,.26,.26,1.48).rotation.x=u.role==='ram'?0:.6;
  m('ball',steel,0,u.role==='ram'?.78:1.15,u.role==='ram'?.73:-.52,.38,.38,.38);return body;
 }
 if(u.stationary){
  m('box',0x716c5c,0,.14,0,1.15,.28,1.05);
  for(const x of [-.38,.38])m('box',wood,x,.42,0,.14,.56,.84);
  m('round',side,0,.63,0,.82,.16,.82);
  if(u.role==='focus')m('gem',gold,0,1,0,.65,.97,.65);
  else if(u.role==='catapult'){m('box',wood,0,.65,.04,.16,1.18,.16).rotation.x=.65;m('ball',steel,0,1.25,-.28,.45,.45,.45)}
  else{m('box',wood,0,.9,.16,.15,.13,.94);m('box',steel,0,.94,.18,.96,.09,.13);m('gem',gold,0,.98,.62,.18,.14,.25)}
  return body;
 }
 const mounted=['cavalry','mountedBow','chariot'].includes(u.role);
 const lift=mounted?.3:0;
 if(mounted){m('ball',0x90603f,0,.35,-.1,.78,.65,1.2);m('ball',0x9f724b,0,.72,.4,.36,.56,.48);for(const x of [-.23,.23])for(const z of [-.4,.2])m('box',0x523c2d,x,.13,z,.16,.34,.16)}
 if(u.role==='chariot'){m('box',wood,0,.27,-.55,.93,.35,.74);for(const x of [-.47,.47])m('round',0x644d36,x,.28,-.55,.48,.13,.48).rotation.z=Math.PI/2}
 m('round',side,0,.43+lift,0,.63,.67,.53);m('box',steel,0,.45+lift,.24,.49,.12,.08);
 m('ball',0xe8c29a,0,.92+lift,0,.47,.44,.46);m('round',steel,0,1.09+lift,0,.49,.19,.48);
 if(u.civilization==='魏')m('box',side,0,1.23+lift,0,.1,.26,.45);
 else if(u.civilization==='蜀'){m('round',color,0,1.14+lift,0,.65,.2,.6);for(const x of [-.3,.3])m('box',color,x,.99+lift,0,.12,.27,.39)}
 else if(u.civilization==='埃及文明'){m('box',gold,0,1.12+lift,-.02,.52,.2,.51);for(const x of [-.22,.22])m('box',0x43849d,x,.94+lift,0,.12,.42,.3)}
 else if(u.civilization==='吴')m('cone',wood,0,1.26+lift,0,.5,.38,.48);
 else if(u.civilization==='欧洲文明'){m('box',steel,0,1.04+lift,0,.45,.43,.43);m('box',0x263839,0,1.08+lift,.225,.33,.06,.025)}
 else if(u.civilization==='维京文明')m('ball',0x98633d,0,.8+lift,.15,.37,.31,.25);
 else if(u.troop)m('round',0x777a72,0,1.12+lift,0,.55,.18,.54);
 else m('cone',gold,0,1.28+lift,0,.19,.41,.19);
 if(u.ability==='roar'){for(const x of [-.22,.22])m('box',side,x,1.55+lift,-.02,.075,.65,.08).rotation.z=-x*2.1}
 if(['bow','mountedBow','chariot','crossbow'].includes(u.role)){for(const s of [-1,1])m('box',wood,s*.24,.72+lift,.29,.12,.1,.61).rotation.y=s*.75;m('box',gold,0,.74+lift,.32,.06,.06,.68)}
 else if(u.role==='gun'){m('box',wood,.28,.7+lift,.25,.13,.12,.72);m('box',steel,.28,.77+lift,.35,.09,.09,.91)}
 else if(u.role==='axe'||u.role==='throw'){m('box',wood,.35,.79+lift,0,.08,1.05,.08);m('box',steel,.44,1.2+lift,.02,.4,.32,.14)}
 else if(u.role==='staff'){pole();m('gem',0xa3d9ba,.36,1.54,.06,.31,.34,.31)}
 else if(u.role==='sword'){m('gem',steel,.36,.99+lift,.13,.16,.82,.15).rotation.z=-.38;m('box',gold,.31,.65+lift,.13,.3,.07,.07)}
 else pole();
 if(u.role==='shield'||['shield','wall','bulwark'].includes(u.ability)){const shield=m(u.civilization==='罗马文明'?'box':'round',gold,-.32,.66+lift,.18,.57,.15,.57);shield.rotation.x=Math.PI/2; if(['shield','wall','bulwark'].includes(u.ability))body.userData.shield=shield}
 if(u.id%5===0)m('cone',color,0,1.32+lift,-.08,.16,.28,.18);
 return body;
}
function piece(u){
 const root=group(scene);let body,launcher;
 const model=group(root);if(u.building)launcher=building(u,model);else{mesh(u.side===1?'disc':'diamond',tint(u.side),0,.05,0,.88,.06,.88,root);body=soldier(u,model)}
 if(u.undead&&body){
  if(u.elite)body.scale.multiplyScalar(u.id===110?1.65:1.22);
  body.traverse(o=>{if(o.isMesh&&o.material===materials[0xe8c29a])o.material=materials.undeadSkin??=new T.MeshStandardMaterial({color:0x829c74,flatShading:true})});
 }
 const y=u.building?(u.core?2.98:2.42):u.role==='cavalry'?2.2:1.9;
 const label=document.createElement('div'),value=document.createElement('b'),track=document.createElement('i'),fill=document.createElement('i');
 label.className='battle-label '+(u.building?'fort':'unit')+(u.side===1?' friendly':' hostile');
 if(u.core)label.classList.add('citadel');
 if(!u.building)value.textContent=u.elite?(u===game.horde?.boss?'首领':'精英'):(game.plays[u.playIndex]?.level??game.teams[u.side].levels[u.id]??1);
 track.append(fill);label.append(value,track);healthLayer.append(label);
 let reach;if(u.id===2||u.id===7||u.id===22){reach=ring(u.id===22?u.range:u.range+1,tint(u.side),root);reach.position.y=.23;reach.visible=false}const surfaces=[];model.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;surfaces.push([o,o.material])}});const v={side:u.side,root,label,value,fill,body,launcher,reach,model,y,surfaces,hp:u.max,pending:0};v.neutralTurret=body?.getObjectByName('neutralTurret');pieces.set(u,v);return v;
}
function ring(radius,color,parent=scene){
 const key='ring'+radius;
 const geoRing=geo[key]??=new T.RingGeometry(radius-.045,radius,48);
 const mat=materials['flat'+color]??=new T.MeshBasicMaterial({color,side:T.DoubleSide});
 const o=new T.Mesh(geoRing,mat);o.rotation.x=-Math.PI/2;parent.add(o);return o;
}
// Sample the same placement rule used on release, including occupied ground and spell targets.
const cols=40,rows=66,fieldWidth=13,fieldDepth=fieldLimits.maxZ-fieldLimits.minZ;
const legalCells=new Uint8Array(cols*rows);
const pixels=new Uint8Array(cols*rows*4);
const zoneTexture=new T.DataTexture(pixels,cols,rows,T.RGBAFormat);
zoneTexture.colorSpace=T.SRGBColorSpace;
const zoneMap=new T.Mesh(new T.PlaneGeometry(fieldWidth,fieldDepth),new T.MeshBasicMaterial({
 map:zoneTexture,transparent:true,depthWrite:false
}));
zoneMap.rotation.x=-Math.PI/2;zoneMap.position.set(0,.23,(fieldLimits.minZ+fieldLimits.maxZ)/2);landmarks.add(zoneMap);
let zoneCard=null,zoneReady=false,zoneUpdated=0;
function updateZones(id,ready){
 const now=performance.now();
 if(id===zoneCard&&ready===zoneReady&&now-zoneUpdated<120)return;
 zoneCard=id;zoneReady=ready;zoneUpdated=now;
 for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
  const x=((col+.5)/cols-.5)*fieldWidth,z=fieldLimits.maxZ-(row+.5)/rows*fieldDepth;
  legalCells[row*cols+col]=valid(game,1,id,{x,z})?1:0;
 }
 for(let i=0;i<legalCells.length;i++){
  const legal=legalCells[i],col=i%cols;
  const edge=legal&&(!col||col===cols-1||!legalCells[i-1]||!legalCells[i+1]||!legalCells[i-cols]||!legalCells[i+cols]);
  const k=i*4;
  pixels[k]=legal?(ready?(edge?169:42):255):83;
  pixels[k+1]=legal?(ready?246:181):28;
  pixels[k+2]=legal?(ready?154:57):41;
  pixels[k+3]=legal?(edge?207:99):88;
 }
 zoneTexture.needsUpdate=true;
}
const marker=group(landmarks), rangeRing=ring(1,gold,marker);
const jumpMarkers=[1,2,3].map((n)=>{const a=group(landmarks);ring(.5,gold,a);for(let i=0;i<n;i++)mesh('box',gold,(i-(n-1)/2)*.14,.28,0,.085,.38,.085,a);return a});
let game,state='ready',slot=null,aim=null;
let inspected=null,rangeOutline=null;
function inspectRange(unit){
 rangeOutline?.removeFromParent();
 if(inspected)pieces.get(inspected)?.label.querySelector('.inspect-name')?.remove();
 inspected=unit;rangeOutline=null;
 if(!unit)return;
 const caption=document.createElement('span');caption.className='inspect-name';
 caption.textContent=unit.name||(unit.core?'城池':'箭塔');pieces.get(unit).label.append(caption);
 rangeOutline=ring(unit.range,tint(unit.side),pieces.get(unit).root);
 rangeOutline.position.y=.24;
}
function preview(){
 const id=game.teams[1].hand[slot];landmarks.visible=state==='play'&&Boolean(drag?.card);
 const tutorial=state==='play'&&game.stage?.loan&&!game.plays.some(p=>p.side===1);
 $('#stage-hint').hidden=!tutorial;
 const showZones=landmarks.visible;
 zoneMap.visible=showZones;
 if(showZones)updateZones(id,(game.teams[1].energy-(game.teams[1].reserved||0))>=cards[id].cost);
 else zoneCard=null;
 marker.visible=false;jumpMarkers.forEach(o=>o.visible=false);
 const legal=showZones&&aim&&valid(game,1,id,aim);
 if(drag?.ghost&&aim){
  const index=legal&&(game.teams[1].energy-(game.teams[1].reserved||0))>=cards[id].cost?0:1;
  if(drag.ghostIndex!==index){
   drag.ghost.traverse(o=>{if(o.isMesh)o.material=o.userData.previewMaterials[index]});
   drag.ghostIndex=index;
  }
 }
 if(!legal)return;
 if(id===4){chain(game,1,aim).forEach((v,i)=>{jumpMarkers[i].position.set(v.x,.21,v.z);jumpMarkers[i].visible=true});return}
 marker.visible=true;marker.position.set(id===5?lane(game,aim.x):aim.x,.24,id===5?0:aim.z);
 rangeRing.scale.setScalar(spellRadii[id]|| (id===5?3:id===70?2:id===102?cards[id].skill.params[2]:cards[id].range));
}
const flashMaterial=new T.MeshBasicMaterial({color:0xffffff});
let audioContext,output,freeze=0,shake=0,accentCooldown=0,numberIndex=0;
const lastTone=new Map(),numbers=[],worldPoint=new T.Vector3();
const healthLayer=document.createElement('div');
healthLayer.className='battle-health';healthLayer.setAttribute('aria-hidden','true');field.append(healthLayer);
const numberLayer=document.createElement('div');
numberLayer.className='damage-layer';numberLayer.setAttribute('aria-hidden','true');field.append(numberLayer);
const sliders={effects:$('#effects-volume'),music:$('#music-volume')};
const channels={};
for(const [name,slider] of Object.entries(sliders)){
 const saved=localStorage.getItem('crossing.volume.'+name);
 slider.value=saved??(name==='effects'?80:35);
 function display(){slider.previousElementSibling.querySelector('output').value=slider.value+'%'}
 display();
 slider.oninput=()=>{
  display();localStorage.setItem('crossing.volume.'+name,slider.value);
  if(channels[name])channels[name].gain.setTargetAtTime(slider.value/100,audioContext.currentTime,.015);
 };
}
sliders.effects.onchange=()=>sound('preview','triangle',480,240,.12,.17);
for(const button of document.querySelectorAll('.settings-open')){
 button.onclick=()=>{unlockAudio();$('#audio-settings').showModal()};
}
$('#refresh-assets').onclick=async e=>{
 const button=e.currentTarget,status=$('#cache-status');
 button.disabled=true;status.textContent='正在重新加载资源…';
 try{
  const root=new URL('./',location.href).href;
  const urls=new Set(performance.getEntriesByType('resource').map(entry=>entry.name)
   .filter(url=>url.startsWith(root)&&/\.(js|css|webp)(\?|$)/.test(url)));
  if(window.caches){
   for(const name of await caches.keys()){
    const cache=await caches.open(name);
    for(const req of await cache.keys())if(req.url.startsWith(root))await cache.delete(req);
   }
  }
  await Promise.all([...urls].map(async url=>{
   const response=await fetch(url,{cache:'reload'});
   if(!response.ok)throw Error();
   await response.arrayBuffer();
  }));
  const page=new URL(location.href);page.searchParams.set('v',Date.now());location.replace(page.href);
 }catch{status.textContent='资源刷新失败，请检查网络后重试';button.disabled=false}
};
const melody=[62,69,74,0,72,69,67,0,65,69,67,62,60,0,57,0];
let musicStep=0,nextNote=0;
function playMusic(){
 if(audioContext.state!=='running'||document.hidden||Number(sliders.music.value)===0)return;
 const now=audioContext.currentTime;
 if(nextNote<now)nextNote=now+.02;
 while(nextNote<now+.22){
  const note=melody[musicStep++%melody.length];
  if(note){
   const voice=audioContext.createOscillator(),envelope=audioContext.createGain();
   voice.type='triangle';voice.frequency.value=440*2**((note-69)/12);
   envelope.gain.setValueAtTime(.0001,nextNote);
   envelope.gain.exponentialRampToValueAtTime(.115,nextNote+.025);
   envelope.gain.exponentialRampToValueAtTime(.0001,nextNote+1.05);
   voice.connect(envelope);envelope.connect(channels.music);
   voice.start(nextNote);voice.stop(nextNote+1.06);
   voice.onended=()=>{voice.disconnect();envelope.disconnect()};
  }
  nextNote+=.48;
 }
}
document.addEventListener('visibilitychange',()=>{
 if(!audioContext)return;
 if(document.hidden)audioContext.suspend().catch(()=>{});
 else unlockAudio();
});
document.addEventListener('click',unlockAudio,{once:true});
function unlockAudio(){
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
 if(!audioContext){audioContext=new Audio();output=audioContext.createDynamicsCompressor();output.connect(audioContext.destination);
  for(const [name,slider] of Object.entries(sliders)){
   const gain=audioContext.createGain();gain.gain.value=slider.value/100;gain.connect(output);channels[name]=gain;
  }
  setInterval(playMusic,120);
 }
 if(audioContext.state==='suspended')audioContext.resume().catch(()=>{});
}
function sound(key,type,start,end,length,volume){
 if(audioContext?.state!=='running')return;
 const now=audioContext.currentTime;
 if(now-(lastTone.get(key)??-1)<.035)return;
 lastTone.set(key,now);
 const oscillator=audioContext.createOscillator(),gain=audioContext.createGain();
 oscillator.type=type;oscillator.frequency.setValueAtTime(start,now);oscillator.frequency.exponentialRampToValueAtTime(end,now+length);
 gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.004);gain.gain.exponentialRampToValueAtTime(.0001,now+length);
 oscillator.connect(gain);gain.connect(channels.effects);oscillator.start(now);oscillator.stop(now+length);
 oscillator.onended=()=>{oscillator.disconnect();gain.disconnect()};
}
function showNumber(e){
 const el=document.createElement('span');el.className=e.blocked?'guard':e.kind==='bolt'?'thunder':e.side===1?'enemy':'ally';
 el.textContent=e.blocked?'格挡':(e.feedback?e.feedback+' ':'')+'−'+e.damage;numberLayer.append(el);
 numbers.push({el,target:e.target,age:0,offset:[0,-13,13][numberIndex++%3]});
}
function showHeroSkill(e){
 const p=group(scene),a=e.caster,b=e.recipient;
 const start=new T.Vector3(a.x,1.05,a.z),end=new T.Vector3(b.x,.86,b.z);
 const direction=Math.atan2(b.x-a.x,b.z-a.z),moving=['command','fieldHeal','fieldHerb','edict','inspire','healLotus','sniper','secondBolt'].includes(e.skill);
 const bit=(shape,c,x,y,z,w,h,d)=>mesh(shape,c,x,y,z,w,h,d,p);
 const shard=(c,x,y,z,w,h,d)=>bit('gem',c,x,y,z,w,h,d);
 function segment(c,x1,y1,z1,x2,y2,z2,w){
  const a=new T.Vector3(x1,y1,z1),b=new T.Vector3(x2,y2,z2),delta=b.clone().sub(a);
  const m=bit('box',c,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,w,delta.length(),w);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
 }
 let duration=.42,persist=false;
 p.position.copy(moving?start:end);p.rotation.y=direction;
 switch(e.skill){
 case 'command':
  bit('box',0xffc677,0,.04,0,.17,.38,.10).rotation.z=-.2;
  shard(0x8ed6c3,0,-.10,-.12,.15,.16,.34);break;
 case 'fireBurst': case 'lastBlast':
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,r=e.skill==='lastBlast'?1.10:.87;
   shard(i%2?0xf88842:0xffcf72,r*Math.sin(a),-.32,r*Math.cos(a),.24,i%2?.48:.70,.25).rotation.z=-.42*Math.sin(a);
  }break;
 case 'burn':
  for(const k of [-1,1])shard(k<0?0xffae49:0xee6342,k*.20,-.37,.04,.20,.56,.19).rotation.z=-k*.24;
  duration=2;persist=true;break;
 case 'thirdAmbush': case 'quickCombo':
  for(const k of (e.skill==='thirdAmbush'?[1]:[-1,1]))shard(e.skill==='thirdAmbush'?0xc0e1db:0xffac95,k*.15,.04,0,.12,.80,.16).rotation.z=k*.78;
  break;
 case 'raider': case 'raiderRush':
  for(let i=0;i<3;i++){bit('round',0xf0bd5d,(i-1)*.21,.15,.21,.16,.17,.16);shard(0x76bfb1,(i-1)*.21,-.15,.21,.08,.23,.10)}
  if(e.skill==='raiderRush'){persist=true;duration=2.5}break;
 case 'unyielding': case 'veteran':
  for(const k of [-1,0,1])bit('box',e.skill==='veteran'?0xc9ab70:0xff896c,k*.19,.04+k*.12,.3,.09,.51,.10).rotation.z=-.47;
  break;
 case 'kite':
  for(const k of [-1,1])shard(0xeeb4b7,k*.15,-.52,0,.19,.10,.48).rotation.y=k*.37;
  break;
 case 'fieldHeal':
  bit('round',0x83d0ab,0,0,0,.28,.23,.28);shard(0xf8deb0,0,.15,0,.12,.21,.12);break;
 case 'shortPike':
  for(const k of [-1,1])shard(0xa4dad9,k*.18,-.48,.06,.12,.42,.12).rotation.z=k*.55;
  duration=1;persist=true;break;
 case 'ironCharge':
  for(const k of [-1,0,1])shard(0xe3b077,k*.21,-.48,-Math.abs(k)*.18,.19,.28,.61);
  break;
 case 'fieldHerb':
  for(const k of [-1,1])shard(0x8ce6aa,k*.10,0,0,.14,.33,.10).rotation.z=-k*.48;duration=.36;break;
 case 'benevolence': case 'leafBreak':
  for(const k of [-1,1])shard(e.skill==='leafBreak'?0xc8ffd4:0x62de97,k*.16,.12,.30,.23,.55,.12).rotation.z=-k*.48;
  break;
 case 'sweep': case 'roarWave':
  if(e.skill==='roarWave')p.position.copy(start);
  for(const r of (e.skill==='sweep'?[1.08]:[.85,1.55])){
   for(let i=0;i<6;i++){
    const a=-1.26+i*.42,b=a+.42;
    segment(e.skill==='sweep'?0x61f5b4:0xffbb56,r*Math.sin(a),-.27,r*Math.cos(a),r*Math.sin(b),-.27,r*Math.cos(b),.11);
   }
  }break;
 case 'jadeSlash': case 'ringSlash': case 'ambush':
  shard(e.skill==='jadeSlash'?0xa7ffcb:e.skill==='ringSlash'?0xff6752:0xffbe59,0,.08,.04,.13,.90,.16).rotation.z=-.82;
  if(e.skill==='ambush')shard(0x276c50,-.22,0,-.42,.28,.65,.25).rotation.z=-.82;
  break;
 case 'spearCharge': case 'doubleLine':
  p.position.copy(start).lerp(end,.5);
  shard(e.skill==='spearCharge'?0xe2f7ff:0x63f1cb,0,0,0,.09,.12,start.distanceTo(end)*1.75);break;
 case 'formationSlow':
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4+.055,b=(i+1)*Math.PI/4-.055;
   segment(0x73ece0,1.2*Math.sin(a),-.57,1.2*Math.cos(a),1.2*Math.sin(b),-.57,1.2*Math.cos(b),.07);
  }duration=.72;break;
 case 'formationMark': case 'sandTether': case 'roarDust':
  for(const k of [-1,1])shard(e.skill==='formationMark'?0x60d5bd:e.skill==='sandTether'?0xffcb67:0xbf9265,k*.24,-.56,-.08,.19,.14,.41).rotation.y=k*.5;
  persist=e.skill!=='roarDust';duration=e.skill==='formationMark'?1.5:e.skill==='sandTether'?1.2:.34;break;
 case 'sniper': case 'secondBolt':
  shard(e.skill==='sniper'?0xffe58c:0xd89753,0,0,0,.13,.13,e.skill==='sniper'?.95:.47);
  bit('box',e.skill==='sniper'?0xfff3c5:0x837352,0,0,-.30,.05,.05,.57);duration=.28;break;
 case 'westCharge':
  for(let i=-2;i<=2;i++)shard(0xffc765,i*.13,.03*Math.abs(i),-.17*Math.abs(i),.16,.29,.88).rotation.y=i*.22;
  break;
 case 'desperate':
  for(let i=0;i<3;i++)bit('round',0xff5539,.34,.22+i*.18,.20,.18,.07,.18);
  duration=3;persist=true;break;
 case 'pierceMark':
  segment(0x95ffd9,-.17,0,.06,0,.28,.06,.06);segment(0x95ffd9,0,.28,.06,.17,0,.06,.06);break;
 case 'weaken':
  shard(0xf3bf57,0,.60,0,.50,.54,.12);
  segment(0x5e394d,-.09,.81,.09,.05,.62,.09,.055);segment(0x5e394d,.05,.62,.09,-.04,.43,.09,.055);
  duration=2;persist=true;break;
 case 'homeGuard':
  for(let i=0;i<4;i++)bit('box',0xb8aa83,(i-1.5)*.21,-.43,.38,.18,.23,.19).rotation.z=(i-1.5)*.42;
  break;
 case 'edict':
  bit('box',0xffcc6c,0,0,0,.33,.34,.12);shard(0xfff2ab,0,.20,0,.18,.19,.16);break;
 case 'inspire':
  bit('box',0xa2efbe,0,0,0,.19,.44,.09).rotation.z=-.3;
  segment(0xffe9ae,-.10,-.12,.06,.06,-.08,.06,.035);break;
 case 'healLotus':
  for(let i=0;i<5;i++){const t=i*Math.PI*2/5;shard(0x86f5e9,.14*Math.cos(t),0,.14*Math.sin(t),.18,.24,.16)}
  for(let i=1;i<=3;i++)shard(0x47bcd3,.06*Math.sin(i),.03*i,-i*.14,.09,.09,.20);
  duration=.53;break;
 case 'lastStand':
  for(let i=0;i<6;i++){const t=i*Math.PI/3;bit('box',0xff734a,.45*Math.sin(t),.08,.45*Math.cos(t),.36,.12,.09).rotation.y=t}
  duration=3;persist=true;break;
 case 'shockCharge':
  shard(0xffdc7b,0,0,-.22,.56,.28,1.38);break;
 case 'scoutCharge':
  segment(0xffad49,0,-.28,-.74,0,-.28,.14,.095);segment(0xffd47a,0,-.28,.14,.26,-.23,.35,.08);break;
 case 'hunter':
 case 'retaliate':
  for(const k of [-1,1]){
   const m=shard(e.skill==='hunter'?0xc394fa:0xff703b,k*.16,.1,0,.16,.89,.23);
   m.rotation.z=k*(e.skill==='hunter'?.94:.66);
  }break;
 case 'ironBody':
  for(let i=0;i<3;i++)shard(0xffbd4e,(i-1)*.16,.18,.17,.11,.16,.11);break;
 case 'singleLine':
  p.position.copy(start).lerp(end,.5);
  shard(0xd2edff,0,0,0,.11,.12,start.distanceTo(end)*1.6);break;
 case 'victoryRush':
  for(let i=0;i<3;i++)shard(0xff8b36,(i-1)*.19,-.63,-i*.12,.12,.31,.12);
  persist=true;duration=2.5;break;
 case 'fortress':
  for(let i=0;i<3;i++)bit('box',0xf2bc59,(i-1)*.25,.05+(i%2)*.17,.35,.24,.17,.13);break;
 case 'expose':
 case 'breakSeal':
  segment(0xcd94ff,-.28,0,0,0,.46,0,.065);
  segment(0xc085ff,.28,0,0,0,.46,0,.065);
  if(e.skill==='expose'){segment(0xe4b7ff,-.26,0,0,.19,0,0,.06);persist=true;duration=2.5}
  else shard(0xe9baff,0,.18,0,.15,.54,.16);
  break;
 case 'bridle': case 'frostSteps':
  for(const k of [-1,1])shard(e.skill==='bridle'?0xfabf70:0xc5efff,k*.22,-.70,.08,.23,.18,.31);
  persist=true;duration=e.skill==='bridle'?1:1.2;break;
 case 'frostBurst':
  for(let i=0;i<7;i++){const t=i*2*Math.PI/7;shard(0xa4eaff,.76*Math.sin(t),-.43,.76*Math.cos(t),.23,.62,.22).rotation.z=-.35*Math.sin(t)}
  break;
 }
 fx.push({p,e,age:0,duration,start,end,moving,persist});
}
function animateHeroSkill(f){
 const t=Math.min(1,f.age/f.duration),target=f.e.recipient,mark=f.e.skill==='expose';
 if(f.moving){
  f.end.set(target.x,.86,target.z);f.p.position.lerpVectors(f.start,f.end,t);f.p.position.y+=.35*Math.sin(Math.PI*t);
 }else if(f.persist){
  if(!target.hp||(mark&&!(target.exposeUntil>game.elapsed))){f.age=f.duration;return}
  f.p.position.set(target.x,mark?1.65:.86,target.z);
  if(f.e.skill==='lastStand')f.p.rotation.y=t*2;
  if(f.e.skill==='victoryRush')f.p.position.y+=.08*Math.sin(f.age*22);
 }
 if(f.e.skill==='leafBreak'||f.e.skill==='homeGuard')f.p.children.forEach((o,i)=>{o.position.x+=(i-(f.p.children.length-1)/2)*.007;o.rotation.z+=.02});
 if(f.e.skill==='breakSeal')f.p.children.forEach((o,i)=>{o.rotation.z=(i-1)*t*1.6});
 const intro=Math.min(1,.35+t*8),fade=Math.min(1,(1-t)*5);
 f.p.scale.setScalar(intro*fade);
}

// Painted silhouettes shared by every instance of the same order.
const orderGlyphs={
 breach:['#ffd16c','M8 47 L34 21 L28 17 L56 6 L48 34 L42 28 L17 55 Z'],
 pursuit:['#ffab79','M4 42 L36 18 L33 12 L54 10 L47 31 L42 26 L11 49 Z M25 51 L54 31 L58 36 L30 57 Z'],
 crossSpear:['#66d4ae','M6 27 H28 V13 L32 4 L37 13 V27 H58 V34 H37 V57 H28 V34 H6 Z'],
 flank:['#8bb9ff','M5 51 L22 25 H39 L38 13 L60 24 L41 42 V32 H27 L15 51 Z'],
 bodyguard:['#ffcc69','M32 4 L53 13 V33 Q51 48 32 59 Q13 47 11 33 V13 Z'],
 fireCart:['#ff934f','M8 44 H55 L46 53 H18 Z M17 40 Q29 28 22 16 Q33 18 33 27 Q43 17 40 5 Q58 26 45 40 Z'],
 convert:['#8cdeca','M10 5 H16 V58 H10 Z M18 8 Q30 2 42 10 L56 8 V38 Q43 45 33 35 L18 36 Z'],
 gather:['#86efd4','M21 5 H43 L59 21 V43 L43 59 H21 L5 43 V21 Z M24 12 L12 24 V40 L24 52 H40 L52 40 V24 L40 12 Z M32 17 L46 32 L32 47 L18 32 Z'],
 pierceDash:['#92dcff','M6 51 L36 21 L35 15 L58 5 L49 29 L44 26 L16 55 Z'],
 parry:['#ffcf70','M8 43 Q29 44 55 9 Q52 40 27 48 L17 45 L9 54 L5 50 Z'],
 guard:['#78cced','M32 7 L52 15 Q53 42 32 56 Q11 42 12 15 Z'],
 infantry:['#ffc375','M12 51 L20 38 L16 34 L22 29 L26 33 L49 8 L54 8 L52 20 L32 39 L36 43 L31 48 L26 44 L17 55 Z'],
 pikes:['#85dcaa','M13 55 L31 28 L27 25 L49 8 L44 33 L39 31 L21 58 Z'],
 archer:['#edc274','M11 53 Q44 44 48 10 Q60 49 11 53 Z M14 47 L42 17 L18 50 Z'],
 drum:['#ffb164','M11 19 Q31 9 53 19 L51 44 Q33 56 13 45 Z M15 22 Q33 29 49 21 Q33 38 15 22 Z'],
 turret:['#dfbd78','M10 48 L15 41 L23 41 L23 28 L11 20 L14 15 L32 23 L51 14 L54 20 L39 29 L39 41 L48 41 L54 49 Z'],
 ambush:['#97cdbe','M6 36 Q22 12 57 18 L49 25 L57 24 Q30 48 6 36 Z M29 28 Q31 37 39 27 Z'],
 ward:['#78c9ff','M32 6 L52 15 Q52 41 32 56 Q12 41 12 15 Z M32 17 L25 32 L32 40 L39 32 Z'],
 rally:['#ffbb54','M16 54 L20 10 L49 14 L41 24 L52 30 L23 27 L21 55 Z'],
 rescue:['#8ce2a8','M25 11 L39 11 L39 24 L53 24 L53 38 L39 38 L39 52 L25 52 L25 38 L11 38 L11 24 L25 24 Z'],
 cleanse:['#82e6dd','M32 6 Q38 18 47 29 C62 53 17 64 15 39 Q15 29 32 6 Z'],
 retreat:['#a4e6c8','M54 13 L37 31 L51 49 L35 46 L20 30 L37 15 Z M26 17 L15 31 L23 43 L10 38 L4 30 L14 20 Z'],
 repel:['#ffb352','M5 30 L22 26 L15 11 L30 22 L36 5 L40 25 L57 17 L47 32 L60 39 L40 41 L38 57 L28 44 L13 52 L20 37 Z'],
 pull:['#ffcc80','M31 6 L38 9 L31 35 Q26 52 42 42 L39 34 L54 30 L52 45 Q41 63 23 51 Q15 44 21 29 Z'],
 poison:['#92df4d','M31 6 Q52 31 48 43 Q45 58 31 57 Q9 54 15 35 Z'],
 frozen:['#91e7ff','M32 4 L47 27 L36 57 L18 39 L17 20 Z'],
 silenced:['#c998ff','M10 15 H52 V44 H35 L20 54 V44 H10 Z M19 35 L43 19 L45 24 L21 40 Z'],
 disarm:['#e4a3f4','M13 12 L32 7 L26 23 L34 28 L19 47 Q10 38 13 12 Z M38 10 L52 15 Q52 42 31 56 L37 37 L29 32 Z'],
 pin:['#a1ddeb','M12 46 L25 32 L17 26 L22 21 L30 28 L46 9 L51 13 L38 34 L45 41 L40 46 L33 40 L18 52 Z'],
 bindArea:['#85dfca','M32 5 L56 30 L32 57 L8 30 Z M32 17 L21 30 L32 44 L43 30 Z'],
 storm:['#ffdb78','M5 42 Q33 46 55 10 Q51 47 15 51 L24 45 Z'],
 snipe:['#ffe29b','M7 52 L35 24 L28 22 L55 8 L47 36 L42 29 L15 58 Z'],
 execute:['#b4c4ff','M34 5 L53 6 L36 27 L49 26 L15 58 L25 35 L13 36 Z'],
 spread:['#ff9b43','M30 6 Q48 20 42 31 L51 22 Q62 45 39 55 Q43 46 32 36 Q30 48 24 54 Q7 47 13 28 L20 34 Q30 27 30 6 Z'],
 blaze:['#ff8750','M9 38 L22 40 Q13 30 28 12 Q27 24 35 28 L41 6 Q56 26 44 40 L57 37 L46 52 L21 54 Z']
};
const orderMaterials=new Map();
function orderMaterial(effect){
 if(!orderMaterials.has(effect)){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d');ctx.scale(2,2);ctx.lineJoin='round';ctx.lineCap='round';
  const [color,outline]=orderGlyphs[effect],path=new Path2D(outline);
  ctx.strokeStyle='#362b38';ctx.lineWidth=4;ctx.stroke(path);ctx.fillStyle=color;ctx.fill(path,'evenodd');
  ctx.save();ctx.clip(path,'evenodd');ctx.fillStyle='#fff2c5';ctx.globalAlpha=.72;
  ctx.rotate(-.45);ctx.fillRect(-20,26,95,4);ctx.restore();
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  orderMaterials.set(effect,new T.SpriteMaterial({map,transparent:true,depthWrite:false}));
 }
 return orderMaterials.get(effect);
}
function showOrderEffect(e){
 const p=group(scene),glyph=new T.Sprite(orderMaterial(e.effect));p.add(glyph);
 const from=new T.Vector3(e.caster.x,.85,e.caster.z);
 let formation;
 if(e.effect==='gather'){
  formation=group(p);ring(e.radius,0x6bdac0,formation);
  for(let i=0;i<8;i++){
   const angle=i*Math.PI/4;
   const mark=mesh('box',0xb4ffe1,Math.cos(angle)*(e.radius-.2),.03,Math.sin(angle)*(e.radius-.2),.23,.035,.065,formation);
   mark.rotation.y=-angle;
  }
 }
 let tether;
 if(e.effect==='pull'){
  tether=mesh('box',0xd99341,0,0,0,.065,.065,1,p);
  mesh('box',0xffdf8b,0,.5,0,.58,.22,.98,tether);
 }
 fx.push({e,p,glyph,tether,formation,from,age:0,duration:e.duration??(reducedMotion.matches?.29:.54)});
}
function animateOrderEffect(f){
 const t=Math.min(1,f.age/f.duration),u=f.e.recipient;
 f.p.position.set(u.x,1.15,u.z);
 if(!reducedMotion.matches){
  const travel=Math.min(1,t/.38);
  f.p.position.lerp(f.from,(1-travel)**2);
  f.p.position.y+=.26*Math.sin(travel*Math.PI)+.12*t;
 }
 if(f.formation){
  f.p.position.set(u.x,.07,u.z);
  f.formation.scale.setScalar(reducedMotion.matches?1:1-.75*Math.min(1,t*2));
  if(!reducedMotion.matches)f.formation.rotation.y=t*Math.PI;
  f.glyph.position.y=.6;
 }
 if(f.tether){
  const a=f.e.caster,src=new T.Vector3(a.x,.8,a.z),dst=new T.Vector3(u.x,.86,u.z);
  f.tether.visible=t<.78;
  f.tether.position.copy(src).lerp(dst,.5).sub(f.p.position);
  f.tether.scale.z=src.distanceTo(dst)*Math.min(1,t*8);
  f.p.updateMatrixWorld(true);f.tether.lookAt(dst);
 }
 const size=reducedMotion.matches?.67:.82*Math.min(1,t*8)*Math.min(1,(1-t)*5);
 const squash=reducedMotion.matches?0:.18*Math.sin(Math.PI*2*Math.min(1,Math.max(0,(t-.34)*3)));
 f.glyph.scale.set(size*(1+squash),size*(1-squash),1);
}
function displayEvent(e){
 if(skillLab&&(e.kind==='orderEffect'||e.kind==='heroSkill')&&e.caster?.id===Number($('#lab-hero').value)){
  const c=cards[e.caster.id];$('#lab-result').textContent=game.elapsed.toFixed(1)+' 秒 · '+(e.kind==='orderEffect'?c.orderTip.split('：')[0]:c.title);
 }
 if(e.kind==='orderEffect'){showOrderEffect(e);return}
 if(e.kind==='heroSkill'){showHeroSkill(e);return}
 const p=group(scene);
 if(e.kind==='heal'){
  if(e.source?.id===73)showHeroSkill({kind:'heroSkill',skill:'fieldHerb',caster:e.source,recipient:e.target});
  const v=pieces.get(e.target)||piece(e.target);v.hp=Math.min(e.target.max,v.hp+e.amount);
  const el=document.createElement('span');el.className='healing';el.textContent='+'+e.amount;numberLayer.append(el);
  numbers.push({el,target:e.target,age:0,offset:0});scene.remove(p);return;
 }
 if(e.kind==='spell'){
  const color=({34:0xff9b47,35:0x9fe5ff,36:0x8ce5a2,37:0xffc36a,38:0xc2e8ff,39:0xcbb1fa})[e.spell]??({haste:0xffc36a,shield:0xc2e8ff,slow:0x9fe5ff})[cards[e.spell]?.spell]??gold;
  ring(e.radius,color,p);ring(e.radius*.68,color,p);p.position.set(e.to.x,.35,e.to.z);
  sound('spell','triangle',620,240,.22,.11);fx.push({p,e,age:0,duration:.55});return;
 }
 if(!e.target){
 ring(e.kind==='slowEffect'?.65:e.kind==='roar'?2:2.5,e.kind==='slowEffect'?0x9adfff:e.kind==='support'||e.kind==='haste'?teal:gold,p);p.position.set(e.to.x,.31,e.to.z);
 fx.push({p,e,age:0,duration:.32});return;
 }
 const source=e.source&&(pieces.get(e.source)||piece(e.source)),target=pieces.get(e.target)||piece(e.target);
 if(source?.launcher&&e.kind==='shot'){
  aimBallista(source.launcher,e.source,e.to,Infinity);
 }
 target.pending++;
 const dx=e.to.x-e.from.x,dz=e.to.z-e.from.z,d=Math.hypot(dx,dz)||1;
 const travel=e.kind==='shot'?Math.min(.2,.07+d*.024):e.kind==='bolt'?.035:.065;
 if(source && !e.source.building && !e.source.stationary)source.attack={age:0,x:dx/d,z:dz/d,travel};
 const weapon=group(p);
 if(e.kind==='shot'){
 if(e.source.id===101&&e.feedback==='副箭'){
  mesh('box',0xf3b071,0,0,0,.09,.09,.90,weapon);mesh('gem',0xffe6a8,0,0,.43,.15,.12,.22,weapon);
 }else if([2,20].includes(e.source.id)){
  mesh('box',0x815c37,0,0,0,.075,.075,.42,weapon);mesh('gem',0xc1ccce,0,0,.24,.13,.12,.18,weapon);
 }else if(e.source.id===33)mesh('gem',0x95edff,0,0,0,.22,.23,.56,weapon);
 else if(e.source.id===111)mesh('ball',0x807971,0,0,0,.43,.40,.41,weapon);
 else if([21,32].includes(e.source.id)||e.source.role==='catapult')mesh('ball',0xe8a55a,0,0,0,.42,.42,.42,weapon);
 else {mesh('box',gold,0,0,0,.085,.085,.67,weapon);
 mesh('gem',0xfaebbb,0,0,.32,.16,.13,.26,weapon);}
 weapon.rotation.y=Math.atan2(dx,dz);
 }else if(e.kind==='beam'){
 const a=new T.Vector3(e.from.x,1.1,e.from.z),b=new T.Vector3(e.to.x,.75+flightHeight(e.target),e.to.z),mid=a.clone().lerp(b,.5),w=.07+.055*e.stage;
 mesh('box',[0xd09853,0xffcf66,0xfff1ad][e.stage],mid.x,mid.y,mid.z,w,w,a.distanceTo(b),weapon).lookAt(b);
 }else if(e.kind==='arrow'){
 weapon.position.set(e.to.x,1.15+flightHeight(e.target),e.to.z);mesh('box',gold,0,0,0,.06,.75,.06,weapon).rotation.z=-.4;
 }else if(e.feedback==='火线'){
  for(const dx of [-.18,.12])mesh('gem',dx<0?0xff7638:0xffd262,e.to.x+dx,.68,e.to.z,.16,.64,.18,weapon);
 }else if(e.feedback==='伏雷'){
  const pts=[[.08,2.2],[-.2,1.65],[.12,1.28],[-.09,.84],[0,.3]];
  for(let i=1;i<pts.length;i++){
   const [x,y]=pts[i-1],[xx,yy]=pts[i],end=new T.Vector3(e.to.x+xx,yy,e.to.z);
   const beam=mesh('box',i%2?0x8fdcff:0xe6fbff,e.to.x+(x+xx)/2,(y+yy)/2,e.to.z,.09,.09,Math.hypot(xx-x,yy-y),weapon);beam.lookAt(end);
  }
 }else if(e.kind==='bolt'){
 const start=new T.Vector3(e.from.x,2,e.from.z),end=new T.Vector3(e.to.x,.78+flightHeight(e.target),e.to.z);
 const mid=start.clone().lerp(end,.52);mid.x+=.32;mid.y+=.45;
 for(const [a,b] of [[start,mid],[mid,end]]){const c=a.clone().lerp(b,.5),beam=mesh('box',0xffe9a1,c.x,c.y,c.z,.14,.14,a.distanceTo(b),weapon);beam.lookAt(b)}
 }else{
 const arc=geo.slash??=new T.RingGeometry(.58,.79,15,1,-1.3,2.4);
 const blade=new T.Mesh(arc,materials.slash??=new T.MeshBasicMaterial({color:0xffe6ba,side:T.DoubleSide}));
 blade.rotation.x=-Math.PI/2;weapon.add(blade);weapon.position.set(e.from.x+dx*.53,.78+flightHeight(e.source),e.from.z+dz*.53);weapon.rotation.y=Math.atan2(-dz,dx);
 }
 p.visible=false;
 fx.push({p,e,weapon,travel,age:-(e.delay||0),duration:travel+.26,dx:dx/d,dz:dz/d});
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function shatterTower(target,view){
 if(view.shattered)return;
 view.shattered=true;
 view.root.position.set(target.x,0,target.z);
 view.root.updateMatrixWorld(true);
 const debris=group(scene);
 for(const [part,material] of view.surfaces){
  const fragments=fortFragments.get(part.geometry)??[{geometry:part.geometry,center:new T.Vector3()}];
  for(const {geometry,center} of fragments){
   const shard=new T.Mesh(geometry,material);
   part.matrixWorld.decompose(shard.position,shard.quaternion,shard.scale);
   shard.position.copy(center).applyMatrix4(part.matrixWorld);
   debris.add(shard);
   const start=shard.position.clone(),angle=Math.atan2(start.z-target.z,start.x-target.x)+(Math.random()-.5)*1.3;
   const scatter=(.12+Math.random()*.23)*Math.min(1,start.y);
   const turn=Math.min(1,start.y)*1.3;
   const rotation=shard.quaternion.clone().multiply(new T.Quaternion().setFromEuler(
    new T.Euler((Math.random()-.5)*turn,(Math.random()-.5)*turn,(Math.random()-.5)*turn)));
   const attr=geometry.getAttribute('position'),v=new T.Vector3();let bottom=Infinity;
   for(let i=0;i<attr.count;i++)bottom=Math.min(bottom,v.fromBufferAttribute(attr,i).multiply(shard.scale).applyQuaternion(rotation).y);
   const end=new T.Vector3(start.x+scatter*Math.cos(angle),Math.min(start.y,.06-bottom+Math.min(.18,start.y*.08)),start.z+scatter*Math.sin(angle));
   shard.userData={start,end,rotation,initial:shard.quaternion.clone(),size:shard.scale.clone(),
    delay:.025*start.y+Math.random()*.045,fall:Math.sqrt(2*Math.max(.01,start.y-end.y)/15)};
  }
 }
 view.root.visible=false;
 fx.push({p:debris,e:{kind:'collapse'},age:0,duration:reducedMotion.matches?.24:1.25,quiet:reducedMotion.matches});
 if(!reducedMotion.matches)shake=Math.max(shake,target.core?3:2.4);
 sound('collapse','triangle',120,30,.32,.2);
}
// Share the smoke animation across casualties: each burst draws a single billboard.
const smokeFrames=[];
function smokeFrame(index){
 if(smokeFrames[index])return smokeFrames[index];
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 const ctx=canvas.getContext('2d'),t=index/19,spread=1-(1-t)**3;
 for(let i=0;i<9;i++){
  const angle=i*2.4,distance=(i===0?0:17+i%4*5)*spread;
  const x=64+Math.cos(angle)*distance,y=76+Math.sin(angle)*distance*.72-18*t;
  const radius=(10+i%3*2)*(1+.75*spread);
  const gradient=ctx.createRadialGradient(x-radius*.22,y-radius*.3,0,x,y,radius);
  gradient.addColorStop(0,'#f3ecde');gradient.addColorStop(.55,'#cbbfb4');
  gradient.addColorStop(.82,'#968b85');gradient.addColorStop(1,'rgba(133,123,119,0)');
  ctx.globalAlpha=(1-t*t)*.90;ctx.fillStyle=gradient;
  ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
 }
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
 smokeFrames[index]=new T.SpriteMaterial({map:texture,transparent:true,depthWrite:false});
 return smokeFrames[index];
}
function deathSmoke(unit,view){
 if(view.deathSmoke||unit.building)return;
 view.deathSmoke=true;
 const cloud=new T.Sprite(smokeFrame(0)),size=unit.stationary?2.3:1.8;
 cloud.position.set(unit.x,.65+view.model.position.y,unit.z);
 cloud.scale.set(size,size,1);scene.add(cloud);
 view.root.visible=false;view.label.hidden=true;
 fx.push({p:cloud,e:{kind:'deathSmoke'},age:0,duration:reducedMotion.matches?.27:.55});
}
function contact(f){
 const {e}=f,v=pieces.get(e.target);v.pending--;v.hp=Math.max(0,v.hp-e.damage);
 const heavy=e.kind==='bolt'||e.source?.ability==='ironBody'||!e.hp;
 v.reaction={age:0,x:f.dx,z:f.dz,power:e.blocked?.38:heavy?.78:.62};
 for(const [o] of v.surfaces)o.material=flashMaterial;
 showNumber(e);
 const burst=group(f.p);burst.position.set(e.to.x,e.target.building?1.5:.85+flightHeight(e.target),e.to.z);f.burst=burst;
 for(let i=0;i<6;i++){const angle=i*Math.PI/3+.26;
 const spark=mesh('gem',e.blocked?teal:i%2?gold:0xfff4d0,0,0,0,.13,.46,.13,burst);
 spark.userData.dir=new T.Vector3(Math.cos(angle),.42+(i%3)*.35,Math.sin(angle));spark.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),spark.userData.dir.clone().normalize())}
 if(accentCooldown<=0){freeze=heavy?.042:.026;if(!e.target.building&&!e.target.stationary)shake=Math.max(shake,heavy?.58:.30);accentCooldown=heavy?.26:.18}
 if(e.hp===0&&e.damage>0&&(e.target.building||e.target.stationary))shatterTower(e.target,v);
 if(e.hp===0&&e.damage>0)deathSmoke(e.target,v);
 if(e.blocked)sound('guard','sine',1250,520,.12,.1);
 else{sound('impact','triangle',heavy?161:238,heavy?38:61,heavy?.16:.105,heavy?.25:.17);sound('crack','square',660,95,.039,.037)}
}
function animateEffects(dt){
 accentCooldown=Math.max(0,accentCooldown-dt);shake=Math.max(0,shake-dt*5);
 const wave=shake*Math.sin(shake*28);
 field.style.setProperty('--shake-x',(wave*1.05).toFixed(2)+'px');field.style.setProperty('--shake-y',(Math.sin(shake*38)*shake*.58).toFixed(2)+'px');
 for(let i=fx.length-1;i>=0;i--){
 const f=fx[i],e=f.e;f.age+=dt;f.p.visible=f.age>=0;if(f.age<0)continue;
 if(e.kind==='orderEffect'){animateOrderEffect(f)}else if(e.kind==='heroSkill'){animateHeroSkill(f)}else if(e.kind==='deathSmoke'){
  f.p.material=smokeFrame(Math.min(19,Math.floor(20*f.age/f.duration)));
 }else if(e.kind==='collapse'){
  for(const shard of f.p.children){
   const {start,end,initial,rotation,delay,fall,size}=shard.userData;
   const t=f.quiet?1:Math.min(1,Math.max(0,(f.age-delay)/fall));
   shard.position.lerpVectors(start,end,t);
   shard.position.y=start.y+(end.y-start.y)*t*t;
   shard.quaternion.slerpQuaternions(initial,rotation,t);
   const remaining=Math.min(1,Math.max(0,(f.duration-f.age)/(f.quiet?.18:.25)));
   shard.scale.copy(size).multiplyScalar(remaining);
   shard.position.y*=remaining;
  }
 }else if(e.target){
 if(!f.started){f.started=true;
 if(e.kind==='bolt')sound('cast','sawtooth',880,190,.11,.06);
 else if(e.kind==='shot')sound('release','triangle',1400,450,.068,.095);
 else sound('swing','sawtooth',390,100,.058,.052)}
 const t=Math.min(1,f.age/f.travel);
 if(e.kind==='shot')f.weapon.position.set(e.from.x+(e.to.x-e.from.x)*t,(e.source.building?2:1+flightHeight(e.source))*(1-t)+(.88+flightHeight(e.target))*t+(e.source.id===111?1.2:.38)*Math.sin(t*Math.PI),e.from.z+(e.to.z-e.from.z)*t);
 if(e.kind==='hit')f.weapon.scale.setScalar(.45+.8*t);
 if(!f.burst&&t===1)contact(f);
 f.weapon.visible=f.age<f.travel+(e.kind==='bolt'?.1:.024);
 if(f.burst){const k=Math.min(1,(f.age-f.travel)/.26);for(const spark of f.burst.children){spark.position.copy(spark.userData.dir).multiplyScalar(.12+1.05*(1-(1-k)**2));spark.scale.set(.13*(1-k),.46*(1-k),.13*(1-k))}}
 }else f.p.scale.setScalar(.23+.77*Math.min(1,f.age/f.duration));
 if(f.age>=f.duration){scene.remove(f.p);fx.splice(i,1)}
 }
 for(let i=numbers.length-1;i>=0;i--){
 const n=numbers[i];n.age+=dt;const t=n.age;
 if(t>.78){n.el.remove();numbers.splice(i,1);continue}
 const u=n.target;worldPoint.set(u.x,u.building?2.45:1.75+flightHeight(u),u.z).project(camera);
 const ascent=24*(1-(1-Math.min(1,Math.max(0,(t-.1)/.68)))**3);
 const scale=t<.045?.82+t/.045*.40:t<.1?1.22-(t-.045)/.055*.22:1;
 n.el.style.left=((worldPoint.x+1)*50)+'%';n.el.style.top=((1-worldPoint.y)*50)+'%';
 n.el.style.transform='translate(calc(-50% + '+n.offset+'px),'+(-14-ascent)+'px) scale('+scale+')';n.el.style.opacity=Math.min(1,(.78-t)/.21);
 }
}
function aimBallista(launcher,source,target,dt){
 const forward=source.side===1?Math.PI:0;
 const desired=target?Math.atan2(target.x-source.x,target.z-source.z)-forward:0;
 const delta=desired-launcher.rotation.y;
 const shortest=Math.atan2(Math.sin(delta),Math.cos(delta));
 launcher.rotation.y+=T.MathUtils.clamp(shortest,-8*dt,8*dt);
}
function pose(v,u,dt){
 if(u.puppet&&v.body){
  const assembly=reducedMotion.matches?0:Math.min(1,Math.max(0,u.deployTime/.5))**2;
  for(const part of v.body.children){
   const rest=part.userData.rest;if(!rest)continue;
   part.position.set(rest.x*(1+assembly),rest.y+assembly*rest.y*.85,rest.z);
   part.rotation.z=assembly*rest.x;
  }
 }
 if(u.id===10&&v.body)for(let i=0;i<3;i++)v.body.getObjectByName('tigerScale'+i).visible=i>=(u.guarded||0);
 if(v.neutralTurret)aimBallista(v.neutralTurret,u,u.attackTarget?.hp>0?u.attackTarget:null,dt);
 if(v.launcher&&u.hp>0)aimBallista(v.launcher,u,u.attackTarget?.hp>0?u.attackTarget:null,dt);
 let x=0,z=0,squash=0;
 if(v.attack){const a=v.attack;a.age+=dt;const t=a.age/a.travel;
 const lean=t<.48?-.13*t/.48:t<1?-.13+.46*(t-.48)/.52:.33*Math.max(0,1-(a.age-a.travel)/.13);
 x+=a.x*lean;z+=a.z*lean;if(a.age>a.travel+.13)v.attack=null}
 if(v.reaction){const r=v.reaction;r.age+=dt;const t=r.age;
 const hold=Math.min(1,t/.024),tail=Math.max(0,t-.052);
 const spring=hold*Math.exp(-tail*32)*Math.cos(tail*24)*r.power;
 if(!u.building&&!u.stationary){
  squash=spring*.065;
  x+=r.x*spring*.09;
  z+=r.z*spring*.09;
 }
 if(t>=.045&&v.surfaces[0][0].material===flashMaterial)for(const [o,m] of v.surfaces)o.material=m;
 if(t>.3)v.reaction=null;
 }
 let height=flightHeight(u);
 if(u.motion?.kind==='jump')height=Math.sin(Math.max(0,game.elapsed-u.motion.start)*Math.PI/.3)*1.1;
 if(u.stealth)height=-.65;
 if(v.body?.userData.wings){
  const phase=game.elapsed*8+u.playIndex*1.7;
  const lift=Math.min(1,Math.max(0,1-u.deployTime/.5));
  height=lift*(flightHeight(u)+.11*Math.sin(phase));
  v.body.userData.wings.forEach((hinge,i)=>hinge.rotation.z=(i?1:-1)*(.13+.64*Math.cos(phase)));

 }
 v.model.position.set(x,height,z);v.model.scale.set(1+squash*.45,1-squash,1+squash*.45);
}
const rainViews=new Map();
const groundViews=new Map();
const sigilPlane=new T.PlaneGeometry(1,1);
function skillLayer(parent,fragment,width,height,vertical=false){
 const material=new T.ShaderMaterial({
  uniforms:{age:{value:0},lit:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;uniform float age,lit;void main(){'+fragment+'}'
 });
 const plane=new T.Mesh(sigilPlane,material);plane.scale.set(width,height,1);
 if(vertical)plane.position.y=height/2;else plane.rotation.x=-Math.PI/2;
 parent.add(plane);return plane;
}
const runeInk=`
 vec2 p=v*2.-1.;float r=length(p),a=atan(p.y,p.x+.00001);
 float ring=1.-smoothstep(.014,.045,abs(r-.8));
 float marks=step(.73,cos(a*8.-age))* (1.-smoothstep(.015,.05,abs(r-.66)));
 float seal=1.-smoothstep(.02,.07,abs(abs(p.x)+abs(p.y)-.4));
 float light=max(ring,max(marks,seal));
 gl_FragColor=vec4(mix(vec3(.05,.36,.7),vec3(.72,.98,1.),light),light*.92+.14*(1.-smoothstep(.6,.85,r)));`;
const fireBed=`
 vec2 p=abs(v*2.-1.);float edge=max(p.x,p.y);
 float rim=1.-smoothstep(.018,.065,abs(edge-.94));
 float wave=.5+.5*cos(14.*v.x-6.*age);
 gl_FragColor=vec4(mix(vec3(.62,.16,.03),vec3(1.,.76,.22),rim),rim*.85+(1.-smoothstep(.78,1.,edge))*(.12+.18*wave+.16*lit));`;
const fireTongues=`
 float x=v.x*32.;float t=age*5.;
 float crest=.38+.17*sin(x+t)+.13*sin(1.7*x-t)+.08*sin(2.6*x+t);
 crest*=smoothstep(0.,.07,min(v.x,1.-v.x));
 float flame=1.-smoothstep(crest-.03,crest+.02,v.y);
 float core=1.-smoothstep(crest*.25,crest*.7,v.y);
 gl_FragColor=vec4(mix(vec3(1.,.24,.035),vec3(1.,.88,.33),core),flame*lit*.94);`;
function syncGroundSkills(){
 for(const [zone,v] of groundViews)if(!game.groundSkills.includes(zone)||v.userData.kind!==zone.kind){
  for(const layer of v.children)if(layer.material?.isShaderMaterial)layer.material.dispose();
  scene.remove(v);groundViews.delete(zone);
 }
 for(const zone of game.groundSkills){
  let v=groundViews.get(zone);
  if(!v){
   v=group(scene);groundViews.set(zone,v);v.position.set(zone.x,.14,zone.z);
   v.userData.born=game.elapsed;
   v.userData.kind=zone.kind;
   if(zone.kind==='cart'){
    mesh('round',0x9b512c,0,.22,0,.63,.38,1.05,v);
    mesh('box',0x683820,0,.65,0,.06,1,.06,v);
    mesh('box',0xf2cc89,.16,.78,0,.4,.48,.05,v);
    mesh('cone',0xff8132,0,.41,.3,.32,.62,.32,v);
   }else if(zone.kind==='rune')skillLayer(v,runeInk,1.16,1.16);
   else if(zone.kind==='fire'){v.rotation.y=-Math.atan2(zone.dz,zone.dx);skillLayer(v,fireBed,2.5,.8);skillLayer(v,fireTongues,2.5,1,true)}
   else if(zone.kind==='embers'){skillLayer(v,fireBed,2.1,2.1);ring(1.3,0xff8132,v)}
   else ring(1.3,zone.kind==='blast'?0xff5533:gold,v);
  }
  if(zone.kind==='cart'){v.position.set(zone.x,.14,zone.z);continue}
  const age=game.elapsed-v.userData.born;
  for(const layer of v.children){
   if(!layer.material.uniforms)continue;
   layer.material.uniforms.age.value=reducedMotion.matches?0:age;
   layer.material.uniforms.lit.value=zone.ticks<3?1:0;
  }
 }
}
function syncRain(){
 const warnings=[...game.pendingRain,...game.drops];
 for(const u of game.units)if(u.motion&&u.motion.kind!=='charge'&&(u.motion.kind==='jump'||game.elapsed>=u.motion.start+.6))warnings.push(u.motion.end);
 for(const [rain,view] of rainViews)if(!warnings.includes(rain)){
  scene.remove(view);rainViews.delete(rain);
 }
 for(const rain of warnings){
  let view=rainViews.get(rain);
  if(!view){
   view=group(scene);view.position.set(rain.x,.15,rain.z);
   if(rain.playIndex==null){
    ring(rain.slot==null?.5:1,0xff7935,view);rainViews.set(rain,view);continue;
   }
   ring(spellRadii[game.plays[rain.playIndex].id],gold,view);
   const arrows=group(view);view.userData.arrows=arrows;
   for(let i=0;i<12;i++){
    const angle=i*2.4,r=Math.sqrt(i/12)*2.55;
    mesh('box',gold,r*Math.cos(angle),0,r*Math.sin(angle),.045,.65,.045,arrows);
   }
   rainViews.set(rain,view);
  }
  if(view.userData.arrows)view.userData.arrows.position.y=.35+rain.left*7;
 }
}
function showStatusEffects(v,u,time){
 for(const key of Object.keys(statusNames)){
  const active=u[key+'Until']>time;
  let fx=v.statusFx?.[key];
  if(!active){if(fx)fx.visible=false;continue}
  if(!fx){
   v.statusFx??={};fx=v.statusFx[key]=group(v.root);
   const color={poison:0x86ed42,frozen:0x8cefff,stunned:0xffdc48,silenced:0xc981ff}[key];
   for(let i=0;i<3;i++){
    const angle=i*Math.PI*2/3;
    mesh(key==='poison'?'ball':'gem',color,Math.cos(angle)*.43,0,Math.sin(angle)*.43,
     key==='stunned'?.26:.19,key==='frozen'?.85:.22,.2,fx);
   }
  }
  fx.visible=true;
  fx.position.y=key==='frozen'?.35:key==='poison'?.6:1.5;
  if(key==='poison')fx.children.forEach((bubble,i)=>bubble.position.y=((time+i/3)%1)*.6);
  if(key!=='frozen')fx.rotation.y=time*(key==='stunned'?4:1.8);
 }
}
const buffLabels={slow:'缓',guard:'御',shred:'破甲',haste:'疾',tower:'攻城',rapid:'速攻'};
function combatStatus(u){
 if(u.stealth)return '地遁';
 if(u.stunnedUntil>game.elapsed)return '硬直';
 if(u.rootUntil>game.elapsed)return '停步';
 if(u.charging)return '冲锋';
 if(u.burn)return '灼烧';
 if(u.shield)return '盾';
 return buffLabels[u.effects?.find(e=>e.end>game.elapsed)?.key]||'';
}
function sync(dt){
 if(inspected&&inspected.hp<=0)inspectRange(null);
 const team=game.teams[1];
 if(game.handKey!==undefined&&game.handKey!==team.hand.join(',')+'/'+team.reservedSlot)hand(false);
 syncRain();syncGroundSkills();
 for(const e of game.events)displayEvent(e);game.events.length=0;
 animateEffects(dt);
 const alive=new Set([...game.buildings,...game.units].filter(u=>u.hp));
 for(const [u,v] of pieces)if(!alive.has(u)){if(v.pending||v.reaction)alive.add(u);else{if(u.hp<=0)deathSmoke(u,v);scene.remove(v.root);v.label.remove();pieces.delete(u)}}
 for(const u of alive){
 const old=pieces.get(u);
 if(old&&old.side!==u.side){scene.remove(old.root);old.label.remove();pieces.delete(u)}
 const v=pieces.get(u)||piece(u);v.root.position.set(u.x,0,u.z);
  pose(v,u,dt);
  const hp=game.practiceLife&&!u.building&&!u.stationary?u.max:v.pending?v.hp:u.hp;
  v.label.hidden=hp<=0||!!v.shattered||!!v.deathSmoke;
  if(!v.label.hidden){
   if(v.statusFx||u.stunnedUntil)showStatusEffects(v,u,game.elapsed);
   const tag=combatStatus(u);
   if(v.label.dataset.status!==tag)v.label.dataset.status=tag;
   if(v.shownHp!==hp){
    v.shownHp=hp;v.fill.style.transform='scaleX('+Math.min(1,hp/u.max)+')';
    if(u.building)v.value.textContent=hp;
   }
   worldPoint.set(u.x,v.y+v.model.position.y,u.z-(u.building?.48:0)).project(camera);
   v.label.style.left=((worldPoint.x+1)*50)+'%';v.label.style.top=u.core&&u.side===-1?'max('+((1-worldPoint.y)*50)+'%, var(--core-safe-top))':((1-worldPoint.y)*50)+'%';
  }
 if(v.reach)v.reach.visible=u.id===22||downwind(game,u);if(v.body){const aim=u.attackTarget?.hp>0&&!(u.parryUntil>game.elapsed)?{x:u.attackTarget.x-u.x,z:u.attackTarget.z-u.z}:u.facing;v.body.rotation.y=v.neutralTurret?(u.side===1?Math.PI:0):Math.atan2(aim.x,aim.z);if(u.peachShield&&!v.body.userData.leaf){
  const leaf=mesh('gem',0x64c892,-.31,.73,.38,.42,.58,.13,v.body);leaf.rotation.z=-.28;v.body.userData.leaf=leaf;
 }if(v.body.userData.leaf)v.body.userData.leaf.visible=!!(u.peachShield&&u.shield);
 if(u.homeReady&&!v.body.userData.rampart){
  const stones=group(v.body);for(let i=-1;i<=1;i++)mesh('box',0x978d76,i*.23,.16,.39,.21,i===0?.32:.21,.16,stones);v.body.userData.rampart=stones;
 }if(v.body.userData.rampart)v.body.userData.rampart.visible=!!u.homeReady;
 if(u.shield&&!u.peachShield&&u.id!==51&&!v.body.userData.shield){const shield=mesh('round',gold,-.29,.6,.14,.56,.14,.56,v.body);shield.rotation.x=Math.PI/2;v.body.userData.shield=shield}if(v.body.userData.shield)v.body.userData.shield.visible=u.shield&&!u.peachShield;
 v.body.position.y=u.haste>0?.09*Math.abs(Math.sin(game.time*21)):0}
 }
 for(const [w,p] of windViews)if(!game.winds.includes(w)){scene.remove(p);windViews.delete(w)}
 for(const w of game.winds)if(!windViews.has(w)){const p=group(scene);p.position.set(w.x,.26,0);ring(3,tint(w.side),p);
 for(const z of [-1,0,1])for(const sign of [-1,1])mesh('box',tint(w.side),sign*.17,0,z,.08,.07,.51,p).rotation.y=sign*w.side*.7;windViews.set(w,p)}
 preview();
}

// Compact tactical descriptions for the battle tray. Full rules stay in card details.
function hand(clearError=true){
 const team=game.teams[1];game.handKey=team.hand.join(',')+'/'+team.reservedSlot;$('#cards').replaceChildren();team.hand.forEach((id,i)=>{
 const c=cards[id],b=document.createElement('button');b.className=(c.civilization?(isHan(id)?'han':'greek'):'neutral-hand')+(i===slot?' active':'');
 b.disabled=team.reservedSlot===i;b.dataset.rarity=c.rarity;
 const artPosition=cardArtStyle(id);
 b.innerHTML='<span class="card-paint hand-art" aria-hidden="true" style="'+artPosition+'"></span><em>'+c.cost+'</em><span class="hand-caption"><b>'+c.name+'</b></span>';b.title=cardCivilizationName(c)+' · '+cardTypeName(c)+' · '+c.desc;b.onclick=e=>{if(!e.detail&&state==='play'&&!drag){inspectRange(null);slot=slot===i?null:i;aim=null;hand()}};$('#cards').append(b)});
 const c=cards[team.hand[slot]];$('#detail').textContent=c?c.title+' · '+c.desc:'';
 energyMeter.classList.toggle('show-cost',Boolean(c));
 if(c)energyMeter.style.setProperty('--card-cost',c.cost);
 const nextId=team.queue[0];
 $('#next').setAttribute('aria-label','下一张：'+cards[nextId].name);
 $('#next .next-art').dataset.rarity=cards[nextId].rarity;
 $('#next .card-paint').style.cssText=cardArtStyle(nextId);
 if(clearError)$('#deploy-error').textContent='';preview();
}
const energyMeter=$('#meter');
const energyCells=Array.from({length:10},()=>energyMeter.appendChild(document.createElement('span')));
let shownEnergy=-1;
function showEnergy(value){
 const percent=Math.max(0,Math.min(1000,Math.floor(value*100)));
 if(percent===shownEnergy)return;
 const previousPoints=Math.floor(shownEnergy/100);
 shownEnergy=percent;
 const points=Math.floor(percent/100);
 energyMeter.classList.toggle('energy-full',points===10);
 $('#value').textContent=points+'/10';
 energyMeter.setAttribute('aria-valuenow',String(points));
 energyCells.forEach((cell,index)=>{
  if(previousPoints<0||index>=points){
   cell.classList.remove('just-filled');
  }else if(index>=previousPoints){
   cell.classList.add('just-filled');
  }
  const fill=Math.min(100,Math.max(0,percent-index*100))+'%';
  if(cell.style.getPropertyValue('--fill')!==fill)cell.style.setProperty('--fill',fill);
 });
}
function ui(){
 const badge=$('#synergy-hud');
 const text=[1,-1].map(side=>{
  const {nation,groups,cool}=game.synergy[side];
  const info=groups.map(([key,name,ids,n])=>{
   const left=Math.ceil((cool[key]||0)-game.elapsed);
   const count=ids.filter(i=>members(game,{side},i).length).length;
   return left>0?name+(left===12?' 触发':' '+left+'秒'):count>=n?name+' 就绪':'';
  }).filter(Boolean);
  if(nation){
   const pulse=game.triggers.slice(-6).some(e=>e.side===side&&e.key===nation&&game.elapsed-e.time<.8);
   info.unshift(nation+'·'+(game.elapsed<4?nations[nation]:nations[nation].slice(0,2))+(pulse?' ↑':''));
  }
  return info.length?(side===1?'我 ':'敌 ')+info.join(' '):'';
 }).filter(Boolean).join('\n');
 if(badge.textContent!==text)badge.textContent=text;
 const hud=$('#horde-hud'),h=game.horde;hud.hidden=!h;
 if(h){
  const text=(h.boss?'最终攻城车 '+Math.ceil(100*h.boss.hp/h.boss.max)+'%':'第 '+Math.max(1,h.wave)+' 波')+'　等级 '+h.level+'　经验 '+h.xp+'/'+h.need+'　击破 '+h.kills;
  if(hud.textContent!==text)hud.textContent=text;
 }
 const n=game.practiceLife?Math.floor(game.elapsed):duelDamage?Math.max(0,Math.ceil(35-game.elapsed)):Math.ceil(game.time);$('#extra-time').hidden=!game.overtime;$('#clock').textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');showEnergy((game.teams[1].energy-(game.teams[1].reserved||0)))}
let chosenArena=arenas[0],activeStage=null,hordeMode=false;
function reset(){ $('#horde-choices').hidden=true;$('#start').hidden=false;$('.clock-caption').textContent=hordeMode?'尸潮倒计时':'对战剩余时间';inspectRange(null);shownEnergy=-1;$('#overlay').classList.remove('victory');cancelDrag();for(const v of pieces.values())scene.remove(v.root);pieces.clear();healthLayer.replaceChildren();numberLayer.replaceChildren();numbers.length=0;freeze=shake=accentCooldown=0;for(const f of fx)scene.remove(f.p);fx.length=0;if(game)scene.remove(terrain(game.arena));game=hordeMode?hordeBattle(roster()):activeStage?stageBattle(roster(),activeStage):battle(roster(),chosenArena);scene.add(terrain(game.arena));slot=null;aim=null;sync(0);hand();ui()}
function overlay(title,text,button){$('#horde-choices').hidden=true;$('#start').hidden=false;$('#home').textContent='返回军营';$('#start').disabled=false;$('#overlay').classList.remove('victory');cancelDrag();$('#overlay').hidden=false;$('h2').textContent=title;$('#home').hidden=false;$('#desc').textContent=text;$('#start').textContent=button}
function showHordeChoices(){
 state='upgrade';carry=0;
 overlay('临阵军略','选择一项，本次守城持续生效。','');
 $('#pause').disabled=true;$('#start').hidden=true;
 const choices=$('#horde-choices');choices.hidden=false;
 choices.innerHTML=game.horde.choices.map(k=>'<button data-upgrade="'+k+'"><b>'+hordeUpgrades[k][0]+'</b><small>'+hordeUpgrades[k][1]+'</small></button>').join('');
 choices.firstElementChild.focus({preventScroll:true});
}
$('#horde-choices').onclick=e=>{
 const key=e.target.closest('button')?.dataset.upgrade;
 if(state!=='upgrade'||!chooseHordeUpgrade(game,key))return;
 state='play';$('#horde-choices').hidden=true;$('#start').hidden=false;$('#overlay').hidden=true;$('#pause').disabled=false;ui();
};
$('#home').onclick=()=>{
 const edit=state==='end'&&activeStage&&!activeStage.loan&&game.result.winner!==1;
 state='ready';carry=0;if(edit)editStageDeck(activeStage);else openLobby();
};
async function stageResult(){
 const g=game,stage=g.stage,win=g.result.winner===1;
 const start=$('#start'),home=$('#home');
 start.disabled=true;home.hidden=true;
 try{
  const message=await reward(g.result.winner,stage);
  if(game!==g||state!=='end')return;
  $('#desc').textContent=g.result.reason+' · '+message;
  start.textContent=win?(stages.indexOf(stage)<stages.length-1?'挑战下一关':'返回章节'):'再试一次';
  home.textContent=win||stage.loan?'返回章节':'调整卡组';
  home.hidden=win&&stage===stages.at(-1);
  g.settled=true;
 }catch{if(game===g){$('#desc').textContent='结算未同步，请重试';start.textContent='重试结算'}}
 finally{if(game===g)start.disabled=false}
}
async function afterStage(){
 if(!game.settled){await stageResult();return}
 const next=game.result.winner===1?stages[stages.indexOf(activeStage)+1]:activeStage;
 if(!next){state='ready';openLobby();return}
 $('#start').disabled=true;$('#home').disabled=true;
 try{await startStage(next)}catch(err){$('#desc').textContent=err.message}
 finally{$('#start').disabled=false;$('#home').disabled=false}
}
$('#start').onclick=()=>{if(state==='end'){if(activeStage)void afterStage();else openLobby();return}unlockAudio();if(state!=='paused')reset();state='play';document.getElementById('pause').disabled=false;$('#overlay').hidden=true;$('#pause').textContent='暂停';preview()};
$('#pause').onclick=()=>{if(state==='paused')$('#start').click();else if(state==='play'){state='paused';$('#pause').textContent='继续';overlay('战局暂停','两岸兵马暂歇，继续后恢复计时。','继续对战')}};
const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0),canvas=renderer.domElement;
function pointRay(e){const r=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera);
}
function locate(e){pointRay(e);
 if(game.teams[1].hand[slot]===4){const enemies=game.units.filter(u=>u.side===-1&&pieces.has(u));
 const hit=ray.intersectObjects(enemies.map(u=>pieces.get(u).root),true)[0];if(hit){let o=hit.object;while(o.parent!==scene)o=o.parent;return enemies.find(u=>pieces.get(u).root===o)}}
 return ray.ray.intersectPlane(plane,new T.Vector3())}
canvas.addEventListener('click',e=>{
 if(state!=='play'||drag||game.result)return;
 pointRay(e);
 const owners=new Map();
 for(const [unit,view] of pieces){
  if(unit.hp>0&&view.root.visible)owners.set(view.model,unit);
 }
 const hits=ray.intersectObjects([...owners.keys()],true);
 let selected=null;
 for(const hit of hits){
  let node=hit.object;
  while(node&&node.visible&&!owners.has(node))node=node.parent;
  if(node?.visible&&owners.has(node)){selected=owners.get(node);break}
 }
 if(selected&&slot!==null){slot=null;aim=null;hand()}
 inspectRange(selected===inspected?null:selected);
});
let deployErrorTimer;
function deploy(p){const c=cards[game.teams[1].hand[slot]];
 if(!c)return false;
 if(p&&play(game,1,slot,p)){slot=null;aim=null;hand();ui();sync(0);return true}
 else {clearTimeout(deployErrorTimer);$('#deploy-error').textContent=(game.teams[1].energy-(game.teams[1].reserved||0))<c.cost?'星能不足 · 等待恢复':c.id===4?'请选择敌方士兵':c.id===5?'请选择左桥或右桥':spellRadii[c.id]?'请选择有有效目标的技能区域':'请选择可部署区域内的空地';
  deployErrorTimer=setTimeout(()=>{$('#deploy-error').textContent=''},1500);
 }}
const tray=$('#cards'),ghosts=new Map(),ghostMaterials=new Map();
let drag=null;
function ghostFor(id){
 if(ghosts.has(id))return ghosts.get(id);
 const c=cards[id],root=group(scene);
 for(let i=0;i<c.count;i++){
  const body=soldier({...c,side:1},root);
  body.position.x=(i-(c.count-1)/2)*.54;body.rotation.y=Math.PI;
  body.traverse(o=>{
   if(!o.isMesh)return;
   const original=o.material;
   if(!ghostMaterials.has(original)){
    const mat=original.clone();mat.transparent=true;mat.opacity=.55;mat.depthWrite=false;
    const invalid=mat.clone();invalid.color.lerp(new T.Color(0xef554f),.8);
    ghostMaterials.set(original,[mat,invalid]);
   }
   o.userData.previewMaterials=ghostMaterials.get(original);
  });
 }
 root.visible=false;ghosts.set(id,root);return root;
}
function cancelDrag(keepSelection=false){
 if(!drag)return;
 const {pointer,card,ghost}=drag;drag=null;aim=null;
 card?.remove();if(ghost)ghost.visible=false;
 tray.querySelector('.lifted')?.classList.remove('lifted');
 if(tray.hasPointerCapture(pointer))tray.releasePointerCapture(pointer);
 if(card&&keepSelection!==true){slot=null;hand()}else preview();
}
function updateDrag(e){
 const d=drag;
 if(!d||d.pointer!==e.pointerId)return;
 if(!d.card){
  if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return;
  slot=d.slot;hand();
  const source=tray.children[slot],card=source.cloneNode(true);
  card.classList.add('carried');card.tabIndex=-1;card.setAttribute('aria-hidden','true');
  card.style.width=source.offsetWidth+'px';card.style.height=source.offsetHeight+'px';$('#game').append(card);d.card=card;
  source.classList.add('lifted');
  const id=game.teams[1].hand[slot];if(cards[id].hp)d.ghost=ghostFor(id);
 }
 const r=field.getBoundingClientRect(),inside=e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom;
 const p=inside?locate(e):null;
 aim=p&&Math.abs(p.x)<=6.6&&p.z>=fieldLimits.minZ-.28&&p.z<=fieldLimits.maxZ+.28?p:null;
 d.card.hidden=Boolean(aim&&d.ghost);
 d.card.style.left=e.clientX+'px';d.card.style.top=e.clientY+'px';
 if(d.ghost){
  d.ghost.visible=Boolean(aim);
  if(aim){
   d.ghost.position.set(aim.x,.14,aim.z);
  }
 }else if(aim)d.card.hidden=valid(game,1,game.teams[1].hand[slot],aim);
 preview();
}
tray.onpointerdown=e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled||state!=='play'||drag||!e.isPrimary||e.button!==0)return;
 inspectRange(null);
 drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,slot:Array.from(tray.children).indexOf(b)};
 // Capture on the tray because selecting a card redraws the four hand buttons.
 tray.setPointerCapture(e.pointerId);
};
tray.onpointermove=updateDrag;
tray.onpointerup=e=>{
 if(!drag||drag.pointer!==e.pointerId)return;
 updateDrag(e);
 const chosen=drag.slot,moved=Boolean(drag.card),p=aim;
 cancelDrag(true);
 if(moved){
  if(!p||!deploy(p)){slot=null;hand(!p)}
 }else{slot=slot===chosen?null:chosen;hand()}
};
tray.onlostpointercapture=tray.onpointercancel=e=>{if(drag?.pointer===e.pointerId)cancelDrag()};
window.addEventListener('blur',cancelDrag);
function recordBattle(g){
 const teams=Object.values(g.teams).map(t=>t.order.map(id=>({id,level:t.levels[id]||1})));
 const towers=g.buildings.map(b=>({side:b.side,x:b.x,damage:b.max-b.hp}));
 const unaffordableSeconds=Object.fromEntries(Object.entries(g.teams).map(([side,t])=>[side,t.unaffordableTime]));
 const record={version:'2.5',synergy:g.synergy,triggers:g.triggers,unaffordableSeconds,map:g.arena.name,teams,plays:g.plays,winner:g.result.winner,duration:g.elapsed,overtime:g.overtime,towers,exchanges:g.exchanges};
 try{
  const key='zhushendu.balance.v25',history=JSON.parse(localStorage.getItem(key)||'[]');
  localStorage.setItem(key,JSON.stringify([...history.slice(-99),record]));
 }catch{/* Storage may be unavailable in private browsing. */}
}
function resize(){
 const w=field.clientWidth,h=field.clientHeight;
 if(!w||!h)return;
 const portrait=matchMedia('(orientation:portrait)').matches;
 const halfHeight=portrait?9.8:Math.max(10.3,7.55*h/w);
 const halfWidth=portrait?6.7:halfHeight*w/h;
 Object.assign(camera,{left:-halfWidth,right:halfWidth,top:halfHeight,bottom:-halfHeight,near:.1,far:90});
 camera.updateProjectionMatrix();camera.updateMatrixWorld();
 renderer.setSize(w,h,false);
}
const labParams=new URLSearchParams(location.search);
const skillLab=labParams.has('skill-lab')||labParams.has('test-lab');
let duelDamage=null;
function duelSummary(){
 const elapsed=game.elapsed;
 return [1,-1].map(side=>{
  const hp=game.units.filter(u=>u.side===side).reduce((sum,u)=>sum+u.hp,0);
  return (side===1?'我方':'敌方')+'　伤害 '+duelDamage[side]+' · 秒伤 '+(elapsed?duelDamage[side]/elapsed:0).toFixed(1)+' · 剩余生命 '+hp;
 }).join('　／　');
}
function beginExercise(){
 const id=Number($('#lab-hero').value);
 const duel=$('[data-lab-mode=duel]').getAttribute('aria-pressed')==='true';
 $('#lab-picker').hidden=duel;$('#lab-portrait').style.cssText=cardArtStyle(id);$('#lab-matchup').hidden=!duel;
 duelDamage=duel?{1:0,'-1':0}:null;
 reset();game.practiceLife=!duel;game.ai=Infinity;carry=0;state='play';
 $('.clock-caption').textContent=duel?'对测剩余时间':'演练用时';
 
 for(const fort of game.buildings)fort.cd=Infinity;
 function place(side,card,x,z){
  const team=game.teams[side],start=game.units.length;
  team.hand[0]=card;team.energy=10;
  if(card===102)z=-side*1.65;
  if(!play(game,side,0,{x,z}))throw Error('Invalid exercise position');
  if(card===102&&!duel)for(let i=0;i<24;i++)step(game,1/30);
  return game.units.slice(start);
 }
 if(duel){
  const x=game.arena.bridge;
  for(const [side,selector] of [[1,'#lab-own'],[-1,'#lab-foe']]){
   const card=Number($(selector).value);
   game.teams[side].levels={...game.teams[side].levels,[card]:1};
   place(side,card,x,side*2.7);
  }
  game.observeStrike=({source,damage})=>{if(source)duelDamage[source.side]+=damage};
  $('#lab-desc').textContent='双方各部署一张1级卡，城塔停火。统计整队有效伤害，秒伤按开场时间计算。';
  $('#lab-result').textContent=duelSummary();
 }else{
 const [hero]=place(1,id,3,2.2);
 const allies=[0,57].includes(id)?[...place(1,28,2.2,2.6),...place(1,6,3.8,2.6)]:place(1,59,1.8,2.8);
 for(const u of allies){
  u.practiceStandby=true;
  u.hp=Math.ceil(u.max*.45);
 }
 const [front]=place(-1,92,3,-2.1);if(id===107)front.hp=Math.floor(front.max*.45);place(-1,74,3.8,-3.4);place(-1,1,2.2,-3.2);
 if(id===104)hero.hp=1;
 $('#lab-desc').textContent=cards[id].desc;
 $('#lab-result').textContent='演练中 · 角色无限生命';
 }
 $('#lab-freeze').disabled=false;$('#lab-freeze').textContent='暂停';
 $('#overlay').hidden=true;sync(0);ui();
}
function initExercise(){
 document.querySelector('#game').classList.add('testing-skills');
 $('#lobby').hidden=true;$('#skill-lab').hidden=false;
 const select=$('#lab-hero');
 for(const faction of ['魏','蜀','吴']){
  const group=document.createElement('optgroup');group.label=faction;
  for(const card of activeCards.filter(c=>c.hero&&c.civilization===faction))group.append(new Option(card.name,card.id));
  select.append(group);
 }
 for(const field of ['#lab-own','#lab-foe']){
  for(const card of activeCards.filter(c=>c.hp))$(field).append(new Option(card.name,card.id));
  $(field).onchange=beginExercise;
 }
 $('#lab-own').value='59';$('#lab-foe').value='1';
 const modes=document.querySelectorAll('[data-lab-mode]');
 for(const tab of modes)tab.onclick=()=>{
  if(tab.getAttribute('aria-pressed')==='true')return;
  for(const other of modes)other.setAttribute('aria-pressed',String(other===tab));
  beginExercise();
 };
 select.value='58';select.onchange=beginExercise;$('#lab-restart').onclick=beginExercise;
 $('#lab-freeze').onclick=()=>{
  if(state==='end')return;
  state=state==='play'?'paused':'play';$('#lab-freeze').textContent=state==='play'?'暂停':'继续';
 };
 beginExercise();
}
let prev=performance.now(),carry=0;
new ResizeObserver(resize).observe(field);
if(skillLab){initExercise();resize()}else{reset();resize();initLobby((stage,mode)=>{hordeMode=mode==='horde';activeStage=stage??null;state='ready';$('#start').disabled=false;$('#start').click()},arena=>{hordeMode=false;activeStage=null;chosenArena=arena;reset();resize();renderer.render(scene,camera);return canvas.toDataURL('image/webp',.82)});
}
renderer.setAnimationLoop(now=>{const dt=Math.min(.25,(now-prev)/1000);prev=now;
 if(state==='play'){const stopped=Math.min(dt,freeze);freeze-=stopped;carry+=dt-stopped;while(carry>=1/30&&!game.result&&!game.horde?.choices.length){step(game,1/30);carry-=1/30}sync(dt);ui();
 if(game.horde?.choices.length&&!game.result)showHordeChoices();
 if(duelDamage){
  const sides=new Set(game.units.filter(u=>u.hp>0).map(u=>u.side));
  const done=(sides.size<2&&!game.drops.length&&!game.groundSkills.length)||game.result||game.elapsed>=35;
  const verdict=!sides.size?'同归于尽':sides.size===1?(sides.has(1)?'我方胜':'敌方胜'):game.result?(game.result.winner===1?'我方胜':game.result.winner===-1?'敌方胜':'平局'):'到时结束';
  $('#lab-result').textContent=(done?verdict:'对测中')+' · '+game.elapsed.toFixed(1)+'秒　'+duelSummary();
  if(done){state='end';carry=0;$('#lab-freeze').disabled=true;$('#lab-result').textContent+=' · 可点重演';return}
 }
 if(game.result&&!fx.length&&!numbers.length){const r=game.result;
 if(game.horde){
  state='end';carry=0;$('#pause').disabled=true;
  overlay(r.winner===1?'尸潮已破':'守城失利',r.reason+' · 击破 '+game.horde.kills+' 名敌军 · 军略等级 '+game.horde.level,'回营整备');
  $('#overlay').classList.toggle('victory',r.winner===1);$('#home').hidden=true;
  return;
 }
 recordBattle(game);state='end';document.getElementById("pause").disabled=true;carry=0;overlay(r.winner===1?'守将大捷':r.winner===-1?'渡口失守':'双方平局',r.reason+' · 建筑总生命　我方 '+r.own+' ／ 敌方 '+r.foe,'回营整备');$('#overlay').classList.toggle('victory',r.winner===1);$('#home').hidden=true;if(activeStage){void stageResult();return}const resultText=$('#desc').textContent;reward(r.winner).then(message=>{if(state==='end')$('#desc').textContent=resultText+' · '+message}).catch(()=>{if(state==='end')$('#desc').textContent=resultText+' · 奖励未同步'})}}
 if($('#lobby').hidden)renderer.render(scene,camera)});



