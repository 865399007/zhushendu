import {randomBytes} from 'node:crypto';
import {existsSync,copyFileSync,readFileSync,writeFileSync,renameSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {homedir} from 'node:os';
import {transact} from './campaign-rules.js';
const directory=process.env.HSZZ_SAVE_DIR||join(homedir(),'.hszz');
mkdirSync(directory,{recursive:true});
const file=join(directory,'campaign.json');
if(existsSync(file)&&!existsSync(file+'.before-three-kingdoms'))copyFileSync(file,file+'.before-three-kingdoms');
let db=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{players:{},guilds:{}};
export async function campaign(req,res){
 res.setHeader('content-type','application/json; charset=utf-8');res.setHeader('cache-control','no-store');
 try{
 if(req.method!=='POST'||!req.headers['content-type']?.startsWith('application/json'))throw Error('请求无效');
 let body='';for await(const data of req){body+=data;if(body.length>4096)throw Error('请求过长')}
 const a=JSON.parse(body),key=req.headers.authorization?.replace(/^Bearer /,''),backup=structuredClone(db);
 try{
 const reply=transact(db,key,a,()=>randomBytes(20).toString('hex'));
 writeFileSync(file+'.tmp',JSON.stringify(db));renameSync(file+'.tmp',file);
 res.end(JSON.stringify(reply));
 }catch(err){db=backup;throw err}
 }catch(err){res.statusCode=400;res.end(JSON.stringify({error:err.message}))}
}
