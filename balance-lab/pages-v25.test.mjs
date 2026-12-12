import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
await mkdir('reports',{recursive:true});
const host=createServer(async(req,res)=>{
 const path=req.url.split('?')[0].replace(/^\/zhushendu\//,'');
 if(!/^(card-art\/(frames\/)?)?[\w.-]*$/.test(path)){res.writeHead(404).end();return}
 try{
  const data=await readFile(new URL('../dist/'+(path||'index.html'),import.meta.url));
  res.setHeader('Content-Type',path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':path.endsWith('.webp')?'image/webp':'text/html; charset=utf-8');
  res.end(data);
 }catch{res.writeHead(404).end()}
});
await new Promise(resolve=>host.listen(0,'127.0.0.1',resolve));
const exe='C:/Program Files/Google/Chrome/Application/chrome.exe';
let browser;
try{
 browser=await chromium.launch({...(existsSync(exe)?{executablePath:exe}:{}),args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 page.setDefaultTimeout(8000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url())});
 await page.goto('http://127.0.0.1:'+host.address().port+'/zhushendu/');
 await page.locator('[data-act="page-兵符"]').tap();
 await page.locator('#quality').waitFor();
 assert.equal(await page.locator('.reserve-card').count(),62);
 await page.screenshot({path:'reports/deck-v25.png'});
 await page.reload();
 await page.locator('[data-act=training]').tap();
 await page.locator('[data-act=begin]').tap();
 await page.locator('#cards button').first().waitFor();
 await page.waitForTimeout(700);
 const fort=await page.locator('.hostile.citadel').boundingBox(),timer=await page.locator('.battle-timer').boundingBox();
 assert.ok(fort.y>=timer.y+timer.height,JSON.stringify({fort,timer}));
 await page.screenshot({path:'reports/match-v25.png'});
 assert.deepEqual(errors,[]);console.log('PASS nested static Pages build with local profile and free match');
}finally{await browser?.close();host.close()}
