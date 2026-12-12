import {createHash} from 'node:crypto';
import {cp,mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
const dir=new URL('./dist/',import.meta.url);
await mkdir(dir,{recursive:true});
await cp('card-art',new URL('card-art/',dir),{recursive:true});
for(const f of ['index.html','hero-models.js','synergy.js','cards.js','combat-rules.js','battle.js','style.css','nav-buttons.webp','nav-buttons-v2.webp','nav-icons.webp','campaign-rules.js','local-campaign.js','campaign-stages.js'])await copyFile(f,new URL(f,dir));
await copyFile('node_modules/three/build/three.module.js',new URL('three.module.js',dir));
await copyFile('node_modules/three/LICENSE',new URL('THREE-LICENSE.txt',dir));
const game=(await readFile('game.js','utf8')).replace('./node_modules/three/build/three.module.js','./three.module.js');
await writeFile(new URL('game.js',dir),game);
const lobby=(await readFile('lobby.js','utf8')).replace("const sendRequest=remoteRequest;","import {localRequest as sendRequest} from './local-campaign.js';").replaceAll("'crossing.identity'","'zhushendu.identity'").replace("const reply=await sendRequest(action,data);","const reply=await sendRequest(action,data,secret);").replace("title('军团会馆')","title('军团会馆')+'<p>本机存档 · 跨设备社交请使用服务端版。</p>'");
await writeFile(new URL('lobby.js',dir),lobby);
await writeFile(new URL('.nojekyll',dir),'');

// Give every local module in the published dependency graph the same release ID.
const assets=['game.js','hero-models.js','lobby.js','synergy.js','cards.js','combat-rules.js','battle.js','local-campaign.js','campaign-rules.js','campaign-stages.js','three.module.js','style.css'];
const sources=await Promise.all(assets.map(name=>readFile(new URL(name,dir),'utf8')));
const hash=createHash('sha256');
for(const source of sources)hash.update(source).update('\0');
const release=hash.digest('hex').slice(0,12);
for(const [i,name] of assets.entries()){
 const versioned=sources[i].replace(/(from\s+['"]\.\/)([\w.-]+\.js)(?:\?v=[\w-]+)?(['"])/g,(match,prefix,file,quote)=>
  assets.includes(file)?prefix+file+'?v='+release+quote:match);
 if(versioned!==sources[i])await writeFile(new URL(name,dir),versioned);
}
const html=await readFile(new URL('index.html',dir),'utf8');
await writeFile(new URL('index.html',dir),html.replace(/href="style\.css(?:\?v=[\w-]+)?"/,'href="style.css?v='+release+'"').replace(/src="game\.js(?:\?v=[\w-]+)?"/,'src="game.js?v='+release+'"'));
console.log('Pages release '+release);

