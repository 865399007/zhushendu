import {activeCards,rarityName} from './battle.js';
import {campaign} from './campaign-server.js';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {networkInterfaces} from 'node:os';

const address = process.argv[2] || Object.values(networkInterfaces()).flat()
  .find(n => n.family === 'IPv4' && !n.internal && /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(n.address))?.address;
if (!address) throw new Error('未找到局域网地址，请指定电脑的局域网 IPv4 地址。');
const files = new Map([
  ['/', 'index.html'], ['/index.html', 'index.html'], ['/style.css', 'style.css'], ['/nav-buttons-v2.webp','nav-buttons-v2.webp'], ['/nav-buttons.webp','nav-buttons.webp'], ['/nav-icons.webp','nav-icons.webp'],
  ['/synergy.js','synergy.js'],['/cards.js','cards.js'],['/combat-rules.js','combat-rules.js'],['/hero-models.js','hero-models.js'], ['/lobby.js','lobby.js'], ['/game.js', 'game.js'], ['/battle.js', 'battle.js'], ['/campaign-stages.js','campaign-stages.js'],
  ['/node_modules/three/build/three.module.js', 'node_modules/three/build/three.module.js']
]);
for(const name of ['formation-hall','formation-units'])files.set('/card-art/'+name+'.webp','card-art/'+name+'.webp');
for(const card of activeCards)files.set('/card-art/'+card.id+'.webp','card-art/'+card.id+'.webp');
for(const rarity of Object.keys(rarityName)){
 const frame='card-art/frames/'+rarity+'.webp';
 files.set('/'+frame,frame);
}
const serve=async (req, res) => {
  if(req.url==='/campaign')return campaign(req,res);
  const file = files.get(req.url.split('?')[0]);
  if (!file || !['GET','HEAD'].includes(req.method)) {res.writeHead(404).end(); return}
  try {
    const body = await readFile(new URL(file, import.meta.url));
    const type = file.endsWith('.webp') ? 'image/webp' : file.endsWith('.html') ? 'text/html' : file.endsWith('.css') ? 'text/css' : 'text/javascript';
    res.writeHead(200, {'Content-Type': type + '; charset=utf-8','Cache-Control':'no-cache'});
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {res.writeHead(404).end()}
};
const port=Number(process.env.HSZZ_PORT||8350);
for(const ip of new Set([address,'127.0.0.1'])) createServer(serve).listen(port,ip,()=>console.log('试玩 http://'+ip+':'+port+'/'));
