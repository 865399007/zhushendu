import assert from 'node:assert/strict';
import {run,fixture} from './core.mjs';
const c=fixture(42);
const baseline=run(c);
for(let i=0;i<10;i++){
 const replay=run(c,baseline.commands);
 assert.deepEqual([replay.hash,replay.eventHash,replay.result],[baseline.hash,baseline.eventHash,baseline.result]);
}
assert.deepEqual(run(c).commands,baseline.commands);
assert.equal(baseline.hash,'1c3b347a57bf2d8b66a0f5295bddc40c5123d4540fa6095720c6564461af5ca6','Review seed 42 replay before intentionally updating the reference');
assert.ok(baseline.commands.length && baseline.ticks<=5401);
console.log('10 exact replays, seed 42:',baseline.result,baseline.hash);
