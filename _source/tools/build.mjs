// Dựng site/ từ _source.  node _source/tools/build.mjs
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url'; import {execFileSync} from 'node:child_process';
const S=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),SITE=path.join(path.dirname(S),'site');
const rd=f=>fs.readFileSync(path.join(S,f),'utf8').replace(/^\uFEFF/,''); const wr=(f,t)=>{const o=path.join(SITE,f);fs.mkdirSync(path.dirname(o),{recursive:true});fs.writeFileSync(o,t)};
const V=new Date().toISOString().replace(/\D/g,'').slice(0,12); const rows=f=>rd(f).split(/\r?\n/).filter(Boolean).map(l=>l.split('|'));
const xa=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
// --- mã trò chơi
let js=rd('engine.decoded.js'); const must=(a,b)=>{if(!js.includes(a))throw Error('không thấy: '+a);js=js.split(a).join(b)};
js=js.slice(js.indexOf('var base_url = '),js.indexOf('function _0x2b7ba7('));
js=js.replace(/setInterval\(function \(\) \{(?:(?!\n\}).|\n(?!\}))*_0x2b7ba7\(\);\n\}, [^\n]*\);\n/,''); if(js.includes('_0x2b7ba7'))throw Error('còn mã chống sửa');
must('xmlPath + "xmlDurandal/"','xmlPath + "xml/"'); must('".xml?sid=" + Math.random()',`".xml?v=${V}"`); must('"Chapter "','"Chương "');
wr('js/game.js',js+rd('local.js')); wr('js/jquery.min.js',rd('raw/js/jquery-1.11.1.min.js')); wr('js/xmlhttp.js',rd('raw/js/xmlhttp.js').replace(/^\s*alert\(httpTips.*$/gm,''));
const ui=JSON.parse(rd('vi-ui.json')); wr('js/tips.js','var gameTips='+JSON.stringify(ui.tips)+';\n');
// --- thành tựu
const info={},codes={},title={}; const ach=rows('vi-achievements.txt'); const list=[...rd('raw/exhibition_list.xml').matchAll(/<log id="(\d+)" type="(\w+)">/g)].map(m=>({id:+m[1],type:m[2]}));
const icon=JSON.parse(rd('vi-icons.json'));
for(const [id,t,about] of ach){title[id]=t;const c=Math.floor((id-10000)/10);info[id]=[about?`Bạn đã tìm thấy chú thích về ${about}.`:`Bạn đã đọc xong chương ${c}.`,icon.chapter[c]]}
for(let c=1;c<=31;c++){const u=new Map();for(const m of rd(`raw/ch${c}.xml`).matchAll(/<(\w+)([^>]*?)post="([^"]+)"/g))if(!u.has(m[3]))u.set(m[3],m[1]);
 const ids=list.filter(a=>Math.floor((a.id-10000)/10)===c).map(a=>a.id);const rest=ids.slice(1);for(const[k,t]of u)codes[k]=t==='end'?ids[0]:rest.shift();if(rest.length)throw Error('lệch thành tựu ch'+c)}
wr('js/achievements.js','var VI_ACH='+JSON.stringify({info,codes,portraits:icon.portraits})+';\n');
wr('xml/exhibition_list.xml',rd('raw/exhibition_list.xml').replace(/(<log id="(\d+)"[^>]*>)[^<]*/g,(a,o,id)=>o+xa(title[id])));
// --- dữ liệu
const names=JSON.parse(rd('vi-names.json')); wr('xml/characterData.xml',rd('raw/characterData.xml').replace(/<character name="([^"]*)"/g,(a,n)=>`<character name="${xa(names[n]||n)}"`));
const q={};for(const r of rows('vi-quotes.txt'))q[r[0]+'|'+r[1]]=r[2]; let qc=0;
wr('xml/catalog_list.xml',rd('raw/catalog_list.xml').replace(/<log [^>]*>ch(\d+)/g,(l,c)=>l.replace(/quotation(One|Two|Three)="[^"]*"/g,(a,k)=>{qc++;return `quotation${k}="“${xa(q[c+'|'+({One:1,Two:2,Three:3})[k]])}”"`})));
for(const f of ['cg_list','date_url'])wr(`xml/${f}.xml`,rd(`raw/${f}.xml`));
execFileSync(process.execPath,[path.join(S,'tools/story.mjs'),'apply'],{stdio:'inherit'});
// --- css + html
wr('css/common.css',rd('raw/css/common.css').replace('Microsoft Yahei','"Be Vietnam Pro",sans-serif')); wr('css/css3_animation.css',rd('raw/css/css3_animation.css'));
wr('css/gameDurandal.css',rd('raw/css/gameDurandal.css').replace(/@font-face\s*\{[^}]*\}/,'').replace(/htmlHeitiFamily/g,'"Be Vietnam Pro",sans-serif').replace(/(url\(["']?[^"')]+\.(?:png|jpg))/g,`$1?v=${V}`)+rd('vi.css'));
let h=rd('raw/index.html'); h=h.replace(/<script type="text\/javascript">var cnzz_protocol[\s\S]*?<\/script>/,'').replace(/https:\/\/act-webstatic\.mihoyo\.com\/event_bh3_com\/avg-anti-entropy\/static_CN\//g,'')
 .replace(/<link rel="shortcut icon"[^>]*>/,'<link rel="icon" type="image/png" href="favicon.png">\n    <link rel="apple-touch-icon" href="apple-touch-icon.png">').replace('lang="zh-CN"','lang="vi"').replace(/<title>[^<]*/,'<title>'+ui.title)
 .replace('name="Description" content=""',`name="Description" content="${xa(ui.description)}"`)
 .replace(/<script>\s*var cssPath[\s\S]*?<\/script>/,"<script>var cssPath='.',jsPath='.',resPath='.',xmlPath='./',lang='CN';</script>")
 .replace(/<script type="text\/javascript" src="[^"]*(?:game_tips|jquery|xmlhttp|gameDurandal)[^"]*"><\/script>\s*/g,'').replace('</body>',['jquery.min','xmlhttp','tips','achievements','game'].map(f=>`<script src="js/${f}.js?v=${V}"></script>`).join('\n')+'\n</body>')
 .replace(/\?v=20190203/g,'?v='+V).replace(/(<iframe src="[^"]*")/,'$1 title=""');
{const n=h.length;h=h.replace('<div class="menuscene">','<div class="menuscene">\n            <div class="menu-credit">Chuyển ngữ sang tiếng Việt bởi Meigane<br>Toàn bộ nội dung thuộc về miHoYo</div>');if(h.length===n)throw Error('không chèn được dòng ghi công')}
if(/act-webstatic|cnzz/.test(h))throw Error('còn liên kết ngoài'); wr('index.html',h); fs.writeFileSync(path.join(SITE,'.nojekyll'),''); console.log('xong',V,'trích dẫn',qc);
