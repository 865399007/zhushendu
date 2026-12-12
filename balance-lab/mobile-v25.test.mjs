import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from '@playwright/test';
const port=18528,url='http://127.0.0.1:'+port;
const server=spawn(process.execPath,['mobile-server.js','127.0.0.1'],{env:{...process.env,HSZZ_PORT:String(port),HSZZ_SAVE_DIR:mkdtempSync(join(tmpdir(),'v25-'))}});
let browser;
try{
 const exe='C:/Program Files/Google/Chrome/Application/chrome.exe';
 browser=await chromium.launch({...(existsSync(exe)?{executablePath:exe}:{}),args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
 page.setDefaultTimeout(9000);
 const errors=[];
 page.on('response',res=>{if(res.status()>=400&&!res.url().endsWith('favicon.ico'))errors.push(res.url())});
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 const tap=action=>page.locator('[data-act="'+action+'"]').first().tap();
 await page.goto(url);
 await tap('page-集市');await page.locator('.market-portrait').first().waitFor();
 await tap('page-军团');await page.getByText('军团会馆').first().waitFor();
 await tap('page-兵符');
 await page.locator('[data-act=owned-0]').waitFor();
 const inspected=await page.evaluate(async()=>{
  const {activeCards}=await import('./cards.js');
  for(const {id,name} of activeCards){
   const click=action=>{const b=document.querySelector('[data-act="'+action+'"]');if(!b)throw Error(action);b.click()};
   click('owned-'+id);click('inspect-'+id);
   const dialog=document.querySelector('#card-dialog');
   if(!dialog.open||!dialog.innerText.includes(name)||dialog.innerText.includes('undefined'))throw Error(name+' 信息异常');
   click('closecard');await new Promise(r=>setTimeout(r,20));
  }
  return activeCards.length;
 });
 assert.equal(inspected,62);
 await page.locator('.bond-trigger').tap();
 await tap('nation-魏');
 await page.waitForSelector('[data-act="nation-魏"]:disabled');
 await page.keyboard.press('Escape');
 await page.locator('#quality').selectOption('legendary');
 assert.equal(await page.locator('.reserve-card').count(),9);
 await tap('owned-0');await tap('inspect-0');
 await tap('level-5');await page.getByText(/战役测试 5 级/).waitFor();
 await tap('closecard');
 await tap('owned-0');if(!await page.locator('[data-act="equip-0"]').isVisible())await tap('owned-0');
 await tap('equip-0');await tap('slot-0');
 await page.locator('[data-act="slot-0"]').getByText('曹操').waitFor();
 for(const [width,height] of [[360,740],[844,390],[390,844]]){
  await page.setViewportSize({width,height});
  await page.waitForTimeout(350);
  const r=await page.locator('#quality').boundingBox();
  assert.ok(r.x>=0&&r.x+r.width<=width&&r.y+r.height<height,JSON.stringify(r));
 }
 await tap('page-对战');await tap('campaign');await tap('singlecampaign');
 await page.locator('.chapter-node').first().tap();await tap('stage-1');await tap('stageplay');
 await page.locator('#cards button').first().waitFor();
 await page.waitForTimeout(900);
 const hand=page.locator('#cards button');
 assert.equal(await hand.count(),4);
 const field=await page.locator('#field').boundingBox();
 const before=await hand.first().innerText();
 await hand.first().dragTo(page.locator('#field'),{targetPosition:{x:field.width*.65,y:field.height*.64}});
 await page.waitForFunction(x=>document.querySelector('#cards button').innerText!==x,before);
 await page.waitForTimeout(1100);
 await page.goto(url);await tap('horde');await page.locator('#horde-hud').waitFor();await page.waitForTimeout(1000);
 await page.goto(url+'/?test-lab');
 await page.locator('#lab-hero').waitFor();
 const ids=await page.locator('#lab-hero option').evaluateAll(opts=>opts.map(o=>o.value));
 assert.equal(ids.length,40);
 for(const id of ids)await page.selectOption('#lab-hero',id);
 await page.selectOption('#lab-hero','104');await page.waitForTimeout(2400);
 await page.locator('[data-lab-mode=duel]').tap();await page.selectOption('#lab-own','102');await page.waitForTimeout(2000);
 assert.deepEqual(errors,[]);console.log('Mobile deck, campaign, horde, all 40 skill selections, duel passed');
}finally{await browser?.close();server.kill()}
