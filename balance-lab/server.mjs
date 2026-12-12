import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {readdirSync,readFileSync,existsSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {activeCards,civilizations,arenas,cardTypeName,rarityName} from '../battle.js';
import {campaign} from './campaign.mjs';import {replay} from './tasks.mjs';
import {compare} from './optimize.mjs';
const port=Number(process.argv[2]||8361),origin='http://127.0.0.1:'+port;
const root='reports';mkdirSync(root,{recursive:true});let job=null,status='空闲';
const allowed=['manifest.json','summary.json','matrix.json','counter.json','civilizations.json','matchups.csv','cards.csv','findings.json','synergy.json','campaign.json','scenario.json','optimization.json','matches.jsonl'];
createServer(async(req,res)=>{
 try{
  if(req.headers.host!=='127.0.0.1:'+port||(req.method==='POST'&&req.headers.origin!==origin))throw Error('Local requests only');
  const url=new URL(req.url,origin),q=url.searchParams;
  const name=q.get('run')||'';
  const safePath=s=>typeof s==='string'&&s.split('/').every(part=>/^[a-zA-Z0-9_-]+$/.test(part));
  if(name&&!safePath(name))throw Error('Invalid run');
  const dir=join(root,name);
  const json=x=>{res.setHeader('Content-Type','application/json; charset=utf-8');res.end(JSON.stringify(x))};
  if(url.pathname==='/')return res.end(readFileSync(new URL('./dashboard.html',import.meta.url)));
  if(url.pathname==='/compare'&&name&&safePath(q.get('candidate')))return json(compare(dir,join(root,q.get('candidate'))));
  if(url.pathname==='/lookup'&&name){
   const seed=Number(q.get('seed'));if(!Number.isInteger(seed))throw Error('Invalid seed');
   const rows=readFileSync(join(dir,'matches.jsonl'),'utf8').trim().split('\n').map(s=>JSON.parse(s));
   return json(rows.filter(r=>r.config.seed===seed).map(r=>({id:r.id,result:r.result,error:r.error})));
  }
  if(url.pathname==='/catalog')return json({cards:activeCards.map(c=>({...c,type:cardTypeName(c),rarityLabel:rarityName[c.rarity]})),civilizations,arenas,stages:campaign()});
  if(url.pathname==='/runs')return json({status,runs:readdirSync(root,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name),files:name?allowed.filter(f=>existsSync(join(dir,f))):[]});
  if(req.method==='POST'&&url.pathname==='/cancel'){if(job)job.kill();return json({ok:true})}
  if(req.method==='POST'&&url.pathname==='/start'){
   if(job)throw Error('Experiment already running');
   const cmd=q.get('cmd');if(!['matrix','counter','scenario','synergy','sim','optimize','campaign'].includes(cmd))throw Error('Unknown mode');
   const id='run-'+Date.now(),args=['balance-lab/cli.mjs',cmd,'dir='+join(root,id)];
   for(const key of ['pairs','workers','ai','seed','map','a','b','c','civ','mode','key','policy','style','level','heroes'])if(q.get(key))args.push(key+'='+q.get(key));
   job=spawn(process.execPath,args,{stdio:['ignore','ignore','pipe']});status=id+' 运行中';
   job.stderr.on('data',s=>status=id+' '+String(s).slice(-500));job.on('exit',(code,signal)=>{status=id+' '+(signal?'已取消':code?status+' 失败':'已完成');job=null});
   return json({id});
  }
  if(url.pathname==='/file'&&name&&allowed.includes(q.get('file'))){const file=q.get('file');res.setHeader('Content-Type',file.endsWith('.csv')?'text/csv; charset=utf-8':'application/json; charset=utf-8');return res.end(readFileSync(join(dir,file)))}
  if(url.pathname==='/replay'&&name&&/^\d+$/.test(q.get('id')))return json(replay(dir,Number(q.get('id')),true));
  throw Error('Unknown request');
 }catch(e){res.statusCode=400;res.end(String(e.message))}
}).listen(port,'127.0.0.1',()=>console.log(origin));
