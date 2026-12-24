// Vẽ lại ảnh có chữ sang tiếng Việt.  node _source/tools/gen.mjs   (cần Google Chrome)
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import {fileURLToPath,pathToFileURL} from 'node:url'; import {execFileSync} from 'node:child_process';
const S=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),O=path.join(S,'orig-ui'),SITE=path.join(path.dirname(S),'site');
const b64=f=>fs.readFileSync(f).toString('base64'); const img=f=>`data:image/${f.endsWith('jpg')?'jpeg':'png'};base64,`+b64(path.join(O,f));
const gold={font:'600 {s}px Lora',fill:'#fffef0',glow:'#fff6b0'},dim={font:'600 {s}px Lora',fill:'#8f949a'};
const jobs=[
 ...[['startGame','Chương mới nhất'],['history','Mục lục'],['achievement','Thành tựu'],['gallery','Thư viện ảnh']].map(([f,t])=>({f:`menu/${f}.png`,k:'btn',t,s:38,font:'700 {s}px BVB',fill:'#fff'})),
 {f:'ui/submit.png',k:'btn',t:'Xác nhận',s:27,font:'700 {s}px BVB',fill:'#4a4d52'},{f:'ui/cancel.png',k:'btn',t:'Hủy',s:29,font:'700 {s}px BVB',fill:'#4a4d52'},
 ...[['save','Lưu',gold],['load','Tải',gold],['log','Lịch sử',gold],['skip','Tua',dim],['skip_1','Tua',gold],['auto','Tự động',dim],['auto_1','Tự động',gold]].map(([f,t,st])=>({f:`ui/${f}.png`,k:'btn',t,s:t.length>4?44:52,...st})),
 {f:'catalog/go.png',k:'btn',t:'Đọc',s:34,font:'600 {s}px Lora',fill:'#fff'},{f:'achievement/details.png',k:'btn',t:'Chi tiết',s:58,font:'600 {s}px Lora',fill:'#fff'},
 ...[1,2,3].flatMap(n=>[{f:`catalog/label_${n}_on.png`,k:'blank',t:'Phần '+n,s:42,...gold},{f:`catalog/label_${n}_off.png`,k:'blank',t:'Phần '+n,s:42,...dim}]),
 ...Array.from({length:31},(_,i)=>({f:`catalog/tch${i+1}.png`,k:'btn',row:55,t:'Chương '+(i+1),s:40,font:'500 {s}px BVM',fill:'#fff'})),
 {f:'cg/11_12_newChapter.png',k:'new',t:'Chương Mới'},
 {f:'common/horizon_hint.png',k:'hint',t:['Hãy tắt khóa xoay màn hình','rồi xoay ngang để đọc truyện nhé~']},
 {f:'ui/continue.png',k:'pop',h:'Đọc tiếp',t:['Tìm thấy tiến độ của lần đọc trước.','Bạn có muốn đọc tiếp từ chỗ đã dừng không?']},
 {f:'ui/quicksave.png',k:'pop',h:'Lưu nhanh',t:['Thao tác này sẽ lưu tiến độ hiện tại và','ghi đè lên bản 【Lưu nhanh】 trước đó.','Bạn có chắc muốn lưu không?']},
 {f:'ui/quickload.png',k:'pop',h:'Tải nhanh',t:['Thao tác này sẽ tải bản 【Lưu nhanh】 gần nhất','và bỏ đi tiến độ hiện tại.','Bạn có chắc muốn tải không?']},
 {f:'ui/thanks.png',k:'pop',h:'Kết thúc',t:['Truyện đến đây là hết.','Cảm ơn bạn đã theo dõi!','Nhấn 【Xác nhận】 để về màn hình chính.']},
 {f:'catalog/00_00_nextChapter.png',k:'pop',h:'Hết truyện',t:['Câu chuyện khởi nguồn của Valkyrie “Durandal”','xin khép lại tại đây. Có lẽ một ngày nào đó,','chúng ta cũng sẽ vượt qua Cây Số Ảo để đón lấy','thế giới vô tận chưa biết. Hẹn gặp lại!']},
 {f:'menu/backTitle.jpg',k:'title'}];
const pops=jobs.filter(j=>j.k==='pop').map(j=>img(j.f)); jobs.forEach(j=>j.src=img(j.f));
const page=`<!doctype html><meta charset=utf-8><style>${[['BVB','BeVietnamPro-Bold'],['BVM','BeVietnamPro-Medium'],['Lora','Lora'],['PF','PlayfairDisplay'],['TX','Texturina']].map(([n,f])=>`@font-face{font-family:${n};font-weight:100 900;src:url(data:font/ttf;base64,${b64(path.join(S,'tools/fonts',f+'.ttf'))})}`).join('')}</style><body><script>
const J=${JSON.stringify(jobs)},POPS=${JSON.stringify(pops)};const load=u=>new Promise((r,e)=>{const i=new Image;i.onload=()=>r(i);i.onerror=e;i.src=u});
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const draw=(g,t,x,y,s,j,max)=>{g.font=j.font.replace('{s}',s);while(max&&g.measureText(t).width>max)g.font=j.font.replace('{s}',--s);g.textAlign='center';g.textBaseline='alphabetic';if(j.glow){g.shadowColor=j.glow;g.shadowBlur=s*.22}g.fillStyle=j.fill;g.fillText(t,x,y+s*.35);g.shadowBlur=0};
(async()=>{for(const f of ['700 40px BVB','500 40px BVM','600 40px Lora','800 40px PF','800 40px TX'])await document.fonts.load(f,'Đọcậ');
let clean;{const is=await Promise.all(POPS.map(load));const w=is[0].width,h=is[0].height;const ds=is.map(i=>{const c=cv(w,h),g=c.getContext('2d');g.drawImage(i,0,0,w,h);return g.getImageData(0,0,w,h)});const o=ds[0];for(let p=0;p<o.data.length;p+=4){let b=1e9,k=0;ds.forEach((d,n)=>{const l=d.data[p]+d.data[p+1]+d.data[p+2];if(l<b){b=l;k=n}});for(let q=0;q<4;q++)o.data[p+q]=ds[k].data[p+q]}/* xóa phần tiêu đề mà cả 5 hộp đều có chữ */{const d=o.data,y0=Math.round(h*.13),y1=Math.round(h*.32),M=new Uint8Array(w*h);for(let y=y0;y<y1;y++)for(let x=Math.round(w*.25);x<w*.75;x++){const p=(y*w+x)*4;if(d[p]+d[p+1]+d[p+2]>210)for(let v=-9;v<=9;v++)for(let u=-9;u<=9;u++)M[(y+v)*w+x+u]=1}
 for(let q=0;q<3;q++){const f=Float32Array.from({length:w*h},(_,p)=>M[p]?45:d[p*4+q]);for(let n=0;n<500;n++)for(let y=y0-10;y<y1+10;y++)for(let x=2;x<w-2;x++){const p=y*w+x;if(M[p])f[p]+=1.7*((f[p-1]+f[p+1]+f[p-w]+f[p+w])/4-f[p])}for(let p=0;p<w*h;p++)if(M[p])d[p*4+q]=f[p]}}clean=cv(w,h);clean.getContext('2d').putImageData(o,0,0)}
const out={};for(const j of J){const i=await load(j.src),w=i.width,h=i.height,c=cv(w,h),g=c.getContext('2d',{willReadFrequently:true});
 if(j.k==='btn'){g.drawImage(i,0,0);const d=g.getImageData(0,0,w,h).data;const row=j.row||(h>>1);let L=0,R=w-1;while(d[(row*w+L)*4+3]<200)L++;while(d[(row*w+R)*4+3]<200)R--;
  // cột sạch sát mép trong của nút, kéo giãn qua vùng chữ
  const pad=Math.round((R-L)*(/go/.test(j.f)?.2:.07)),x0=L+pad,x1=R-pad,m=Math.max(1,Math.round(h*.02));const a=g.getImageData(x0,0,1,h),b=g.getImageData(x1,0,1,h);const o=g.getImageData(x0,0,x1-x0+1,h),W=o.width;for(let y=0;y<h;y++)for(let x=0;x<W;x++){const t=x/(W-1);for(let q=0;q<4;q++)o.data[(y*W+x)*4+q]=a.data[y*4+q]*(1-t)+b.data[y*4+q]*t}g.putImageData(o,x0,0);
    let T=0,B=h-1;const mx=(L+R)>>1;T=B=row;while(T>0&&d[(T*w+L+6)*4+3]>200)T--;while(B<h-1&&d[(B*w+L+6)*4+3]>200)B++;draw(g,j.t,(L+R)/2,(T+B)/2,j.s,j,(R-L)*.86)}
 if(j.k==='blank')draw(g,j.t,w/2,h/2,j.s,j,w*.94);
 if(j.k==='new'){let s=Math.round(h*.2);g.font='italic 700 '+s+'px BVB';g.textAlign='center';g.fillStyle='#fff';g.fillText(j.t,w/2,h/2+s*.3)}
 if(j.k==='hint'){g.drawImage(i,0,0);let y0=h*.6;g.clearRect(0,y0,w,h-y0);j.t.forEach((t,n)=>draw(g,t,w/2,h*.71+n*52,34,{font:'700 {s}px BVB',fill:'#3b3b3b'},w*.98))}
 if(j.k==='pop'){g.drawImage(clean,0,0,w,h);const u=w/clean.width;draw(g,j.h,w*.5,h*.225,Math.round(h*.1),{font:'700 {s}px BVB',fill:'#fffef0',glow:'#fff6b0'});j.t.forEach((t,n)=>draw(g,t,w*.5,h*(.375+n*.088),Math.round(h*.058),{font:'500 {s}px BVM',fill:'#fff'},w*.86))}
 if(j.k==='title'){/* chữ tự vẽ theo kiểu nét của logo gốc 幽兰黛尔; tọa độ tính từ x=970 */g.drawImage(i,0,0);const X=970,Y=0,W=950,H=460,o=g.getImageData(X,Y,W,H),d=o.data;
  const M=new Uint8Array(W*H),M2=new Uint8Array(W*H);for(let y=80;y<395;y++)for(let x=40;x<920;x++){const p=y*W+x,r=d[p*4],gg=d[p*4+1],b=d[p*4+2];if(r<175&&r>gg*1.22&&gg>=b*.95||r+gg+b<200)M[p]=1}
  const D=9;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(M[y*W+x])for(let v=-D;v<=D;v++)for(let u=-D;u<=D;u++)if(u*u+v*v<=D*D){const q=(y+v)*W+x+u;if(x+u>0&&x+u<W-1&&y+v>0&&y+v<H-1)M2[q]=1}
  for(const[x0,y0,x1,y1]of[[36,298,916,320],[124,300,152,390],[756,300,786,376],[110,114,190,136],[190,92,290,112],[196,108,216,140],[296,108,330,140],[340,112,392,138],[494,146,520,170],[520,98,565,120],[655,120,690,145],[700,175,730,200],[800,212,852,236]])for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)M2[y*W+x]=1;
  // hai dải trắng phía sau (đối xứng tâm) -> nhãn vùng để lấp nền mà không nhòe cạnh
  const pc=cv(W,H),pg=pc.getContext('2d');const V=[[175,165],[218,143],[909,537],[1400,255],[1400,395],[912,675],[180,258]],ST=[[25,38],[180,125],[145,160],[145,742],[100,790],[60,790],[25,768]];const rot=P=>P.map(([x,y])=>[1432-x,1232-y]);
  for(const P of[V,rot(V),ST,rot(ST)]){pg.beginPath();P.forEach(([x,y])=>pg.lineTo(20+x/3,20+y/3));pg.closePath();pg.fill()}
  const ld=pg.getImageData(0,0,W,H).data,L=new Uint8Array(W*H);for(let p=0;p<W*H;p++)L[p]=(ld[p*4+3]>127?1:0)+((p/W|0)>459-((p%W)-250)*.2351?2:0);/* +2: mặt biển dưới đường chân trời */
  for(let q=0;q<3;q++){const f=Float32Array.from({length:W*H},(_,p)=>d[p*4+q]);for(let y=0;y<H;y++){let x=0;while(x<W){if(!M2[y*W+x]){x++;continue}let e=x;while(e<W&&M2[y*W+e])e++;const l=f[y*W+Math.max(0,x-1)],r=f[y*W+Math.min(W-1,e)];for(let k=x;k<e;k++)f[y*W+k]=l+(r-l)*(k-x+1)/(e-x+1);x=e}}
   for(let n=0;n<600;n++)for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const p=y*W+x;if(!M2[p])continue;let t=0,c=0;for(const k of[p-1,p+1,p-W,p+W])if(L[k]===L[p]){t+=f[k];c++}if(c)f[p]+=1.6*(t/c-f[p])}
   for(let p=0;p<W*H;p++)if(M2[p])d[p*4+q]=f[p]+(Math.random()-.5)*3}
  g.putImageData(o,X,Y);
  const P=[],add=t=>P.push(new Path2D(t));
  // thân chữ: đầu nét trái nhọn, phải vát như bản gốc; foot: chân nét
  const stem=(x,w,t,b,k=1,foot=1)=>add(\`M\${x-17*k} \${t} L\${x+w+3*k} \${t} L\${x+w+13*k} \${t+6*k} Q\${x+w} \${t+13*k} \${x+w} \${t+24*k} L\${x+w} \${foot?b-18*k:b} \`+(foot?\`Q\${x+w} \${b-7*k} \${x+w+12*k} \${b} L\${x-6*k} \${b} L\${x-13*k} \${b-6*k} Q\${x} \${b-10*k} \${x} \${b-20*k} \`:\`L\${x} \${b} \`)+\`L\${x} \${t+22*k} Q\${x-1*k} \${t+7*k} \${x-17*k} \${t}Z\`);
  const bowl=(x,w,W,t,b,k,h)=>add(\`M\${x} \${t} L\${x+W-32*k} \${t} Q\${x+W-6*k} \${t+6*k} \${x+W} \${t+34*k} L\${x+W} \${b-44*k} Q\${x+W-8*k} \${b-14*k} \${x+W-42*k} \${b} L\${x} \${b} Z M\${x+w-2} \${t+h} L\${x+w-2} \${b-h} L\${x+W-w-18*k} \${b-h} Q\${x+W-w} \${b-h-10*k} \${x+W-w} \${b-h-30*k} L\${x+W-w} \${t+h+24*k} Q\${x+W-w-2*k} \${t+h+6*k} \${x+W-w-18*k} \${t+h} Z\`);
  const t=172,b=289;
  // D lớn, thân đâm xuống qua đường gạch
  stem(134,37,112,300,1.25,0);bowl(134,37,146,112,306,1.35,11);add('M134 290 L171 290 L200 304 Q150 312 136 382 Z');
  // U
  stem(314,25,t,b-24,.95,0);add(\`M314 \${b-26} L339 \${b-28} Q341 \${b-11} 356 \${b-11} L376 \${b-17} L376 \${b-6} L352 \${b+1} L334 \${b+1} Q315 \${b-3} 314 \${b-26}Z\`);stem(371,18,t,b,.8,1);
  // R
  stem(424,25,t,b,.95,1);add(\`M424 \${t} L468 \${t} Q487 \${t+4} 489 \${t+22} L489 \${t+40} Q486 \${t+58} 466 \${t+64} L440 \${t+64} L440 \${t+55} L456 \${t+55} Q465 \${t+52} 465 \${t+42} L465 \${t+20} Q464 \${t+9} 456 \${t+9} L440 \${t+9}Z\`);add(\`M446 \${t+58} L470 \${t+58} L494 \${b-18} Q500 \${b-6} 514 \${b} L486 \${b+3} Q476 \${b} 471 \${b-10}Z\`);
  // A
  const A=x=>{add(\`M\${x+28} \${t-10} L\${x+50} \${t+4} L\${x+76} \${b-18} Q\${x+80} \${b-6} \${x+92} \${b} L\${x+52} \${b} Q\${x+58} \${b-8} \${x+54} \${b-20} L\${x+34} \${t+26} L\${x+15} \${b-20} Q\${x+12} \${b-6} \${x+24} \${b} L\${x-9} \${b} Q\${x+3} \${b-6} \${x+7} \${b-18} L\${x+34} \${t+10} Z\`);add(\`M\${x+8} \${b-34} L\${x+60} \${b-34} L\${x+60} \${b-43} L\${x+44} \${b-43} L\${x+36} \${b-50} L\${x+28} \${b-43} L\${x+14} \${b-43}Z\`)};A(520);
  // N
  stem(626,15,t,b,.85,1);add(\`M609 \${t} L647 \${t} L697 \${b-34} L697 \${b+12} L688 \${b} L634 \${t+22}Z\`);stem(686,14,t,b-10,.8,0);
  // D
  stem(732,25,t,b,.95,1);bowl(732,25,82,t,b,.85,9);
  // A, L; thân chữ L cũng đâm xuống như nét cuối của 尔
  A(824-4);
  // đường gạch dài
  const LX=918;add('M40 308 L134 303 L700 303 L908 307 L700 311 L170 311 L134 310 Z');
  const S=.862;const gx=g;gx.save();gx.translate(970,0);
  const all=new Path2D();const mL=new DOMMatrix([S,0,0,1,14,0]);P.slice(0,-1).forEach((p,n)=>{const q=new Path2D();q.addPath(p,n<3?new DOMMatrix():new DOMMatrix([S,0,0,1,38,0]));P[n]=q});
  P.push(new Path2D('M838 '+(t-14)+' L866 '+(t-14)+' L876 '+(t-7)+' Q864 '+t+' 864 '+(t+12)+' L864 '+(b-9)+' L884 '+(b-9)+' L897 '+(b-31)+' L908 '+(b-6)+' L903 '+b+' L864 '+b+' L864 304 Q850 318 842 368 L840 304 L840 '+(t+10)+' Q839 '+(t-6)+' 824 '+(t-14)+'Z'));
  g.lineJoin='round';g.miterLimit=3;g.strokeStyle='#fff';g.lineWidth=12;P.forEach(p=>g.stroke(p));
  const gr=g.createLinearGradient(0,105,0,300);gr.addColorStop(0,'#b07352');gr.addColorStop(.35,'#7d4a36');gr.addColorStop(.68,'#43201a');gr.addColorStop(.85,'#2d140d');gr.addColorStop(1,'#28130b');
  g.strokeStyle='#3b1a12';g.lineWidth=2.4;P.forEach(p=>g.stroke(p));g.fillStyle=gr;P.forEach(p=>g.fill(p,'evenodd'));
  g.font='800 33px TX';g.textAlign='center';g.textBaseline='alphabetic';g.strokeStyle='#fff';g.lineWidth=8;g.strokeText('Bản tiếng Việt',500,349);g.fillStyle='#2d140d';g.fillText('Bản tiếng Việt',500,349);g.restore()}
 out[j.f]=c.toDataURL(j.f.endsWith('jpg')?'image/jpeg':'image/png',.93).split(',')[1]}
document.body.innerHTML='<pre id=o></pre>';o.textContent='@@'+JSON.stringify(out)+'@@'})().catch(e=>{document.body.textContent='ERR '+e.stack});
</script>`;
const T=fs.mkdtempSync(path.join(os.tmpdir(),'gen-')),hf=path.join(T,'p.html');fs.writeFileSync(hf,page);
const dom=execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--disable-gpu','--user-data-dir='+path.join(T,'c'),'--virtual-time-budget=60000','--dump-dom',pathToFileURL(hf).href],{maxBuffer:1<<28,stdio:['ignore','pipe','ignore']}).toString();
const m=dom.match(/@@(\{[\s\S]*\})@@/);if(!m)throw Error('Chrome: '+dom.slice(-600));for(const[f,b]of Object.entries(JSON.parse(m[1]))){const o=f.startsWith('common/')?'resources/'+f:'baseDurandal/resources/'+f;fs.writeFileSync(path.join(SITE,o),Buffer.from(b,'base64'));if(f.startsWith('common/'))fs.writeFileSync(path.join(SITE,'baseDurandal/resources',f),Buffer.from(b,'base64'))}
console.log('đã vẽ',jobs.length,'ảnh');
