// Tải tài nguyên trang gốc về site/.  node _source/tools/mirror.mjs
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','..'),RAW=path.join(ROOT,'_source','raw'),SITE=path.join(ROOT,'site');
const CDN='https://act-webstatic.mihoyo.com/event_bh3_com/avg-anti-entropy/static_CN/';
const rd=f=>fs.readFileSync(path.join(RAW,f),'utf8'); const want=new Set(); const R='baseDurandal/resources/';
const add=(d,f)=>{if(f&&/\.\w+$/.test(f))want.add(R+d+'/'+f)};
for(const f of ['css/common.css','css/css3_animation.css','css/gameDurandal.css'])for(const m of rd(f).replace(/\/\*[\s\S]*?\*\//g,'').matchAll(/url\(["']?\.\.\/([^"')]+)/g))want.add(m[1]);
for(const m of rd('index.html').matchAll(/static_CN\/([\w\/.-]+\.(?:png|gif|jpg|mp3))/g))want.add(m[1]);
const chara={};for(const m of rd('characterData.xml').matchAll(/<character [^>]*>/g)){const a=k=>(m[0].match(new RegExp(`\\s${k}="([^"]*)"`))||[])[1];chara[a('id')]=a('src');}
const noChara=new Set();
for(let i=1;i<=31;i++){const x=rd(`ch${i}.xml`);
 for(const m of x.matchAll(/<(\w+)\s([^>]*)>/g)){const a=k=>(m[2].match(new RegExp(`(?:^|\\s)${k}="([^"]*)"`))||[])[1];
  if(m[1]==='scene')add('background',a('background'));
  if(m[1]==='bgm'||m[1]==='sound')add('sound',a('src'));
  if(m[1]==='cg'){add('cg',a('src'));add('background',a('bg'));}
  if(m[1]==='show'){const s=chara[a('chara')];if(s===undefined)noChara.add(a('chara'));add('chara',s);}
  if(m[1]==='image')want.add(R+a('type')+'/'+a('src'));
  if(a('picsrc'))add('background',a('picsrc'));}
 for(const s of ['A','Ab','Abc'])0; want.add(R+`catalog/tch${i}.png`);}
for(const m of rd('cg_list.xml').matchAll(/>([^<>\s]+\.jpg)</g))add('cg',m[1]);
for(const m of rd('catalog_list.xml').matchAll(/pic\w+="([^"]+)"/g))add('background',m[1]+'.jpg');
const ui='auto.png auto_1.png cancel.png close.png continue.png dialog.png dialogBig.png Label-L.png Label-M.png Label-R.png left.png load.png log.png quickload.png quicksave.png remark.png right.png save.png skip.png skip_1.png submit.png thanks.png angleGradient.png'.split(' ');
ui.forEach(f=>add('ui',f)); add('catalog','00_00_nextChapter.png');
'portraitBg.jpg barBottom.png barFrame.png barIcon.png barTop.png choice.png choice_b.png details.png exit.png leftPage.png listBG.jpg remark.png remark_b.png rightPage.png haveSentAward.png clickSentAward.png null_h.png end.png end_b.png'.split(' ').forEach(f=>add('achievement',f));
fs.writeFileSync(path.join(RAW,'assets.txt'),[...want].join('\n'));
if(noChara.size)console.log('chara không có dữ liệu:',[...noChara].join(' '));
let list=[...want].filter(f=>{const o=path.join(SITE,f);return !(fs.existsSync(o)&&fs.statSync(o).size>0)});
console.log('tổng',want.size,'cần tải',list.length); const failed=[];let done=0,i=0;
await Promise.all(Array.from({length:12},async()=>{while(i<list.length){const f=list[i++];let ok=false,err;
 for(let t=0;t<3&&!ok;t++)try{const r=await fetch(CDN+f.split('/').map(encodeURIComponent).join('/'),{signal:AbortSignal.timeout(90000)});if(r.status===404){err=404;break}if(!r.ok)throw Error(r.status);const b=Buffer.from(await r.arrayBuffer());const o=path.join(SITE,f);fs.mkdirSync(path.dirname(o),{recursive:true});fs.writeFileSync(o,b);ok=true}catch(e){err=e.message}
 if(!ok)failed.push(f+'  '+err);if(++done%200===0)console.log(done+'/'+list.length)}}));
fs.writeFileSync(path.join(RAW,'failed.txt'),failed.join('\n'));console.log('xong, lỗi',failed.length);failed.slice(0,60).forEach(f=>console.log('  '+f));
