import {compare,optimize} from './optimize.mjs';
import assert from 'node:assert/strict';
import {cards} from '../battle.js';
import {mkdtempSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';
const before=JSON.stringify(cards),dir=mkdtempSync(join(tmpdir(),'balance-opt-'));
const r=await optimize(dir,0,'hp',2,91,2);
assert.equal(JSON.stringify(cards),before);assert.ok(r.validation.seed>92);
assert.throws(()=>compare(dir+'/base',dir+'/validation-base'));
console.log('PASS isolated candidate, held-out validation and incompatible-run rejection');
