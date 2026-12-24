// extract: raw/ch*.xml -> story/segments.json + story/chunks/chN.txt     apply: story/vi.json -> site/xml/ch*.xml
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const S=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),ROOT=path.dirname(S);
export const CJK=/[\u3400-\u9fff]/; const RE=/(<(text|speak|p)\b([^>]*)>)([\s\S]*?)(<\/\2>)/g;
export const names=Object.fromEntries([...fs.readFileSync(S+'/raw/characterData.xml','utf8').matchAll(/<character name="([^"]*)"[^>]*? id="([^"]*)"/g)].map(m=>[m[2],m[1]]));
const attr=(s,k)=>(s.match(new RegExp(`${k}="([^"]*)"`))||[])[1];
export function each(n,xml,fn){let i=0,sc='';const marks=[...xml.matchAll(/<scene\s+id="(\d+)"/g)].map(m=>[m.index,m[1]]);
 return xml.replace(RE,(all,open,tag,at,body,close,off)=>{if(!body.trim())return all;const k=`${n}:${String(i++).padStart(4,'0')}`;while(marks.length&&marks[0][0]<off)sc=marks.shift()[1];
  const r=fn({key:k,tag,scene:sc,chara:attr(at,'chara'),cls:attr(at,'class'),body});return r===undefined?all:open+r+close})}
const cmd=process.argv[2];
if(cmd==='extract'){const segs=[];for(let n=1;n<=31;n++){const xml=fs.readFileSync(`${S}/raw/ch${n}.xml`,'utf8');let last='';const lines=[];
  each(n,xml,s=>{const zh=s.body.trim().replace(/\s*\n\s*/g,' ');if(!CJK.test(zh))return;const who=s.tag==='p'?'CHÚ THÍCH':s.tag==='text'?'':names[s.chara]||s.chara;segs.push({key:s.key,ch:n,scene:s.scene,type:s.tag,speaker:who,zh});
   if(s.scene!==last){lines.push(`## cảnh ${s.scene}`);last=s.scene}lines.push(`${s.key}|${who}|${zh}`)});
  fs.writeFileSync(`${S}/story/chunks/ch${n}.txt`,lines.join('\n'))}
 fs.writeFileSync(S+'/story/segments.json',JSON.stringify(segs,null,1));const c=a=>a.reduce((x,s)=>x+(s.zh.match(/[\u3400-\u9fff]/g)||[]).length,0);
 console.log(segs.length,'đoạn',c(segs),'chữ');console.log(Array.from({length:31},(_,i)=>`${i+1}:${c(segs.filter(s=>s.ch===i+1))}`).join(' '))}
if(cmd==='apply'){const vi=JSON.parse(fs.readFileSync(S+'/story/vi.json','utf8'));let d=0,l=0;for(let n=1;n<=31;n++){const xml=fs.readFileSync(`${S}/raw/ch${n}.xml`,'utf8').replace(/^\uFEFF/,'');
  const out=each(n,xml,s=>{if(!CJK.test(s.body))return;const t=vi[s.key];if(!t){l++;return}d++;return t.replace(/&(?!\w+;|#)/g,'&amp;').replace(/<(?!\/?(?:br|span|b|i|em)\b)/g,'&lt;')});
  // hai cảnh ở bản gốc ghi nhầm background=".jpg" (404), hiển thị nền đen
  const fix=out.replace(/\.mp3\.mp3"/g,'.mp3"').replace(/background="\.jpg"/g,'background="black"');
  fs.mkdirSync(ROOT+'/site/xml',{recursive:true});fs.writeFileSync(`${ROOT}/site/xml/ch${n}.xml`,fix)}console.log('đã áp dụng',d,'còn tiếng Trung',l)}
