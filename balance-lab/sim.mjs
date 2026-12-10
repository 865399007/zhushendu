import {fixture} from './core.mjs';
import {batch} from './batch.mjs';
const games=Number(process.argv[2]||10),workers=Number(process.argv[3]||1),dir=process.argv[4]||'reports/smoke',seed=Number(process.argv[5]||42);
if(!Number.isInteger(games)||games<2||games%2||!Number.isInteger(seed))throw Error('Use an even match count and integer seed');
const configs=Array.from({length:games},(_,i)=>{
 const c=fixture(seed+Math.floor(i/2));if(i%2){c.decks.reverse();c.flipped=true}return c;
});
const {summary}=await batch(dir,configs,workers);console.log(JSON.stringify(summary));if(summary.failures)process.exitCode=1;
