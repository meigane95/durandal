// Gộp story/out/ch*.txt -> story/vi.json
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';const D=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../story');const vi={};
for(let n=1;n<=31;n++){const f=`${D}/out/ch${n}.txt`;if(!fs.existsSync(f)){console.log('chưa có ch'+n);continue}for(const l of fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').split(/\r?\n/)){const m=l.match(/^(\d+:\d{4})\|(.*)$/);if(m)vi[m[1]]=m[2].trim()}}
const zh=Object.fromEntries(JSON.parse(fs.readFileSync(D+'/segments.json','utf8')).map(x=>[x.key,x.zh]));
const U=[['魂钢',/hồn cương/gi,'Soulium'],['会长',/chủ tịch/g,'hội trưởng'],['会长',/Chủ tịch/g,'Hội trưởng'],['馆长',/giám đốc( thư viện)?|quán trưởng|quản thủ/g,'quản đốc'],['馆长',/Giám đốc( thư viện)?|Quán trưởng|Quản thủ/g,'Quản đốc'],['馆员',/quán viên/g,'thủ thư'],['馆员',/Quán viên/g,'Thủ thư'],['雪狼',/Snowwolf|Snow Wolf/g,'Sói Tuyết'],['圣血',/thánh huyết/g,'thánh huyết']];
for(const k in vi){let t=vi[k];for(const[z,a,b]of U)if(zh[k]?.includes(z))t=t.replace(a,b);
 t=t.replace(/([\p{L}\d,.!?”’)])\s*——/gu,'$1 ——').replace(/——\s*(?=[\p{L}\d“‘(])/gu,'—— ').replace(/(?<=[\p{L}\d”’)])\s*……\s*(?=[\p{L}\d“‘])/gu,'…… ').replace(/^(["“‘(]?)……\s+(?=\p{L})/u,'$1……').replace(/ {2,}/g,' ');vi[k]=t}
fs.writeFileSync(D+'/vi.json',JSON.stringify(vi,null,1));console.log(Object.keys(vi).length,'đoạn');
