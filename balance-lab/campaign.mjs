// Read the published chapter declaration, including its stage generation expression.
// Fail explicitly if the source schema changes; never infer missing battle configs.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
export function campaign(){
 const source=readFileSync(new URL('../lobby.js',import.meta.url),'utf8');
 const start=source.indexOf('const chapters='),end=source.indexOf('const landmarks=',start);
 if(start<0||end<0)throw Error('Chapter schema changed');
 const chapters=runInNewContext(source.slice(start,end)+';chapters',{}, {timeout:500});
 return chapters.flatMap(ch=>ch.stages.map(s=>{
  if(s.config||s.status!=='placeholder')throw Error('Playable stage needs its actual launch adapter: '+s.id);
  return {id:s.id,chapter:ch.name,status:'N/A',reason:'正式关卡尚无可执行配置',n:0,rate:null,byAI:{random:null,tactical:null,strategic:null}};
 }));
}
