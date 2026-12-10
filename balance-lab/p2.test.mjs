import assert from 'node:assert/strict';
import {fixture,run} from './core.mjs';
import {campaign} from './campaign.mjs';
const c=fixture(89);c.ai=['strategic','tactical'];
const live=run(c),frames=[];const again=run(c,live.commands,f=>frames.push(f));
assert.equal(live.eventHash,again.eventHash);assert.equal(live.hash,again.hash);assert.ok(frames.length>2);
assert.equal(campaign().filter(s=>s.status==='playable').length,12);assert.equal(campaign().filter(s=>s.status==='N/A'&&s.rate===null).length,36);console.log('PASS strategic replay, frames and unavailable stages');
