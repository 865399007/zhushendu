import {createServer} from 'node:http';
import assert from 'node:assert/strict';
import {session} from './session.mjs';
const config={decks:[[76,89,100,102,69,1,2,6],[10,6,17,0,59,1,2,20]],factions:['蜀','魏']};
let host=session(config);
const ref=session(config);
const server=createServer(async(req,res)=>{
 let body='';for await(const data of req)body+=data;
 const side=req.url==='/a'?1:-1;
 res.setHeader('Connection','close');
 res.end(JSON.stringify(body?host.submit(side,JSON.parse(body)):host.view()));
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port;
async function send(side,input){
 const r=await fetch(url+(side===1?'/a':'/b'),input?{method:'POST',body:JSON.stringify(input)}:{});
 return r.json();
}
try{
 for(const [tick,side,id,slot,x,z] of [[0,1,76,0,3,1.8],[0,-1,10,0,3,-2.4],[82,1,89,1,-3,3],[270,1,100,2,3,2],[450,1,102,3,3,-2]]){
  ref.advance(tick);host.advance(tick);
  const command={id,slot,x,z,requestId:tick+1};
  assert.ok(ref.submit(side,command));
  assert.ok(await send(side,command));
  const save=JSON.parse(JSON.stringify(host.save()));
  host=session(config,save);
  assert.ok(await send(side,command));
  assert.deepEqual(await send(side),JSON.parse(JSON.stringify(ref.view())));
 }
 assert.ok(host.view().triggers.length);assert.equal(host.view().drops.length,1);
 for(const tick of [473,474,500,1800,5402]){
  ref.advance(tick);host.advance(tick);
  host=session(config,JSON.parse(JSON.stringify(host.save())));
  assert.deepEqual(host.view(),ref.view());
 }
 assert.throws(()=>session({...config,map:2},host.save()));
 console.log('PASS two loopback clients, repeat requests, mid-airdrop restore, cooldown and end-state parity');
}finally{server.close()}
