// node check.mjs 1 2 3   (chạy trong _source/story)
import fs from 'node:fs';let bad=0;
for(const n of process.argv.slice(2)){const src=fs.readFileSync(`chunks/ch${n}.txt`,'utf8').split('\n').filter(l=>/^\d+:\d{4}\|/.test(l)).map(l=>{const a=l.split('|');return[a[0],a.slice(2).join('|')]});
 const p=[],out=new Map();for(const l of fs.readFileSync(`out/ch${n}.txt`,'utf8').replace(/^\uFEFF/,'').split(/\r?\n/)){if(!l.trim())continue;const m=l.match(/^(\d+:\d{4})\|(.*)$/);if(!m){p.push('dòng sai dạng: '+l.slice(0,80));continue}if(out.has(m[1]))p.push('trùng '+m[1]);out.set(m[1],m[2].trim())}
 const tg=s=>(s.match(/<[^>]+>/g)||[]).join('');const names=new Set(src.map(s=>s[0]));
 for(const[k,z]of src){const t=out.get(k);if(!t){p.push('thiếu '+k);continue}const h=t.match(/[\u3400-\u9fff\u3000-\u3002\uff01-\uff1f]/g);const h2=h&&h.filter(c=>!'【】'.includes(c));if(h2&&h2.length)p.push(`${k} còn ký tự Trung ${h2.join('')}: ${t.slice(0,80)}`);
  if(tg(z)!==tg(t))p.push(k+' thẻ HTML khác');if((z.match(/【/g)||[]).length!==(t.match(/【/g)||[]).length)p.push(k+' thiếu 【】');
  const c=(z.match(/[\u3400-\u9fff]/g)||[]).length,v=t.replace(/<[^>]+>/g,'').length;if(c>12&&(v<c*1.6||v>c*7))p.push(`${k} độ dài bất thường (${c} chữ → ${v})`)}
 for(const k of out.keys())if(!names.has(k))p.push('khóa lạ '+k);console.log(`ch${n}: ${p.length?p.length+' lỗi':'OK '+src.length+' đoạn'}`);p.slice(0,40).forEach(x=>console.log('  '+x));bad+=p.length}
process.exit(bad?1:0);
