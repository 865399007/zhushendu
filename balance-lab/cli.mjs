import {execute} from './tasks.mjs';
const [cmd,...args]=process.argv.slice(2);
const options=Object.fromEntries(args.map(a=>{const i=a.indexOf('=');if(i<1)throw Error('Expected key=value');return [a.slice(0,i),a.slice(i+1)]}));
console.log(JSON.stringify(await execute(cmd,options),null,2));
