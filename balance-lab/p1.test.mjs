import assert from 'node:assert/strict';
import {scenario,scoreStats,civDeck} from './analysis.mjs';
import {civilizations} from '../battle.js';
for(const civ of civilizations)assert.equal(new Set(civDeck(civ,42)).size,8);
assert.equal(scenario(4,35).status,'N/A');
const r=scenario(0,0);assert.equal(r.status,'ok');assert.equal(r.runs.length,2);
assert.deepEqual(scoreStats([1,0,-1]).score,.5);
console.log('PASS paired scenarios, civ decks and denominators');

