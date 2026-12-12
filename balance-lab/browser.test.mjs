import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';import {join} from 'node:path';
import {chromium} from '@playwright/test';
import {fixture,run,digest} from './core.mjs';
const gamePort=18350,labPort=18361;
const game=spawn(process.execPath,['mobile-server.js','127.0.0.1'],{env:{...process.env,HSZZ_PORT:String(gamePort),HSZZ_SAVE_DIR:mkdtempSync(join(tmpdir(),'balance-browser-'))}});
const lab=spawn(process.execPath,['balance-lab/server.mjs',String(labPort)]);
let browser;
try{
 const executablePath=process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe';
 browser=await chromium.launch({...(existsSync(executablePath)?{executablePath}:{}),args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true});
 await page.goto('http://127.0.0.1:'+gamePort);
 await page.locator('[data-act=training]').click();await page.locator('[data-act=begin]').click();await page.locator('#cards button').first().waitFor();
 const match=run(fixture(42));
 const actual=await page.evaluate(async({config,commands})=>{
  const {battle,arenas,play,step,cards}=await import('./battle.js');
  const levels=Array.from({length:cards.length},()=>config.level),g=battle({deck:config.decks[0],enemyDeck:config.decks[1],pve:true,levels},arenas[config.map]);
  g.ai=Infinity;const order=config.decks[1];Object.assign(g.teams[-1],{order,hand:order.slice(0,4),queue:order.slice(4),levels});
  let i=0,tick=0;const events=[];
  while(!g.result&&tick<5402){
   while(commands[i]?.tick===tick){const a=commands[i++];if(!play(g,a.side,g.teams[a.side].hand.indexOf(a.id),a))throw Error('illegal');}
   step(g,1/30);
   for(const e of g.events)events.push(JSON.stringify([tick,e.kind,e.source?.playIndex,e.target?.playIndex,e.to,e.hp,e.damage,e.amount]));
   g.events.length=0;tick++;
  }
  return {state:[g.result,g.buildings.map(b=>b.hp),g.plays,g.units.map(u=>[u.id,u.hp,u.x,u.z]),g.teams],events:events.join('')};
 },match);
 assert.equal(digest(actual.state),match.hash);
 const {createHash}=await import('node:crypto');assert.equal(createHash('sha256').update(actual.events).digest('hex'),match.eventHash);
 await page.goto('http://127.0.0.1:'+labPort);await page.getByRole('button',{name:'运行',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('已完成')&&document.querySelector('#runs').value.startsWith('run-')&&document.querySelector('#summary').textContent.includes('"valid"'));
 await page.locator('#watch').click();await page.waitForTimeout(500);if(await page.locator('#viewer').isHidden())throw Error(await page.locator('#summary').innerText());
 assert.ok(Number(await page.locator('#frame').getAttribute('max'))>0);
 const downloads=page.locator('#files a');assert.ok(await downloads.count()>0);
 const href=await downloads.first().getAttribute('href');assert.equal((await page.request.get('http://127.0.0.1:'+labPort+href)).status(),200);
 await page.locator('[name=pairs]').fill('200');await page.getByRole('button',{name:'运行',exact:true}).click();
 await page.getByRole('button',{name:'取消',exact:true}).click();await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('已取消'));
 console.log('PASS export and cancellation');
 console.log('PASS production match launch, browser/core event and state hashes, dashboard run and replay');
}finally{await browser?.close();lab.kill();game.kill()}
