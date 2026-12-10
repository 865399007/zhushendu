import assert from 'node:assert/strict';
import {run,fixture} from './core.mjs';
const c=fixture(42);
const baseline=run(c);
for(let i=0;i<10;i++){
 const replay=run(c,baseline.commands);
 assert.deepEqual([replay.hash,replay.eventHash,replay.result],[baseline.hash,baseline.eventHash,baseline.result]);
}
assert.deepEqual(run(c).commands,baseline.commands);
assert.equal(baseline.hash,'3ed384247638587a0b9a94ffe22ba13a2cf6515da09d5a28d626dfb550ae1561','Review seed 42 replay before intentionally updating the reference');
assert.ok(baseline.commands.length && baseline.ticks<=5401);
console.log('10 exact replays, seed 42:',baseline.result,baseline.hash);
