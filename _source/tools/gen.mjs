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
const page=`<!doctype html><meta charset=utf-8><style>${[['BVB','BeVietnamPro-Bold'],['BVM','BeVietnamPro-Medium'],['Lora','Lora'],['PF','PlayfairDisplay']].map(([n,f])=>`@font-face{font-family:${n};font-weight:100 900;src:url(data:font/ttf;base64,${b64(path.join(S,'tools/fonts',f+'.ttf'))})}`).join('')}</style><body><script>
const J=${JSON.stringify(jobs)},POPS=${JSON.stringify(pops)};const load=u=>new Promise((r,e)=>{const i=new Image;i.onload=()=>r(i);i.onerror=e;i.src=u});
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const draw=(g,t,x,y,s,j,max)=>{g.font=j.font.replace('{s}',s);while(max&&g.measureText(t).width>max)g.font=j.font.replace('{s}',--s);g.textAlign='center';g.textBaseline='alphabetic';if(j.glow){g.shadowColor=j.glow;g.shadowBlur=s*.22}g.fillStyle=j.fill;g.fillText(t,x,y+s*.35);g.shadowBlur=0};
(async()=>{for(const f of ['700 40px BVB','500 40px BVM','600 40px Lora','800 40px PF'])await document.fonts.load(f,'Đọcậ');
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
 if(j.k==='title'){g.drawImage(i,0,0);const X=1000,Y=80,W=900,H=320,o=g.getImageData(X,Y,W,H),d=o.data;let M=new Uint8Array(W*H);
  for(let p=0;p<W*H;p++){const r=d[p*4],gg=d[p*4+1],b=d[p*4+2];if(r<175&&r>gg*1.22&&gg>=b*.95||r+gg+b<200)M[p]=1}
  const D=9,M2=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(M[y*W+x])for(let v=-D;v<=D;v++)for(let u=-D;u<=D;u++)if(u*u+v*v<=D*D){const a=x+u,q=y+v;if(a>0&&q>0&&a<W-1&&q<H-1)M2[q*W+a]=1}
  const F=[0,1,2].map(q=>Float32Array.from({length:W*H},(_,p)=>d[p*4+q]));for(const f of F){/* khởi tạo theo hàng rồi giải Laplace */for(let y=0;y<H;y++){let x=0;while(x<W){if(!M2[y*W+x]){x++;continue}let e=x;while(e<W&&M2[y*W+e])e++;const l=f[y*W+Math.max(0,x-1)],r=f[y*W+Math.min(W-1,e)];for(let k=x;k<e;k++)f[y*W+k]=l+(r-l)*(k-x+1)/(e-x+1);x=e}}
   for(let n=0;n<500;n++)for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const p=y*W+x;if(M2[p])f[p]+=1.7*((f[p-1]+f[p+1]+f[p-W]+f[p+W])/4-f[p])}}
  for(let p=0;p<W*H;p++)if(M2[p])for(let q=0;q<3;q++)d[p*4+q]=F[q][p]+(Math.random()-.5)*4;g.putImageData(o,X,Y);
  const cx=1440,by=325;g.textAlign='center';g.textBaseline='alphabetic';let s=170;g.font='800 '+s+'px PF';const w0=g.measureText('DURANDAL').width;s=Math.floor(s*790/w0);g.font='800 '+s+'px PF';
  const gr=g.createLinearGradient(0,by-s*.72,0,by);gr.addColorStop(0,'#a9684a');gr.addColorStop(.55,'#4a2317');gr.addColorStop(1,'#25100b');const sw=()=>{g.beginPath();g.moveTo(cx-440,by+34);g.lineTo(cx-60,by+28);g.lineTo(cx+440,by+34);g.lineTo(cx-60,by+38);g.closePath()};
  g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=12;g.strokeText('DURANDAL',cx,by);g.lineWidth=7;sw();g.stroke();g.fillStyle=gr;g.fillText('DURANDAL',cx,by);g.fillStyle='#25100b';sw();g.fill();
  g.font='700 40px BVB';g.lineWidth=9;g.strokeText('Bản tiếng Việt',cx,by+88);g.fillText('Bản tiếng Việt',cx,by+88)}
 out[j.f]=c.toDataURL(j.f.endsWith('jpg')?'image/jpeg':'image/png',.93).split(',')[1]}
document.body.innerHTML='<pre id=o></pre>';o.textContent='@@'+JSON.stringify(out)+'@@'})().catch(e=>{document.body.textContent='ERR '+e.stack});
</script>`;
const T=fs.mkdtempSync(path.join(os.tmpdir(),'gen-')),hf=path.join(T,'p.html');fs.writeFileSync(hf,page);
const dom=execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--disable-gpu','--user-data-dir='+path.join(T,'c'),'--virtual-time-budget=60000','--dump-dom',pathToFileURL(hf).href],{maxBuffer:1<<28,stdio:['ignore','pipe','ignore']}).toString();
const m=dom.match(/@@(\{[\s\S]*\})@@/);if(!m)throw Error('Chrome: '+dom.slice(-600));for(const[f,b]of Object.entries(JSON.parse(m[1]))){const o=f.startsWith('common/')?'resources/'+f:'baseDurandal/resources/'+f;fs.writeFileSync(path.join(SITE,o),Buffer.from(b,'base64'));if(f.startsWith('common/'))fs.writeFileSync(path.join(SITE,'baseDurandal/resources',f),Buffer.from(b,'base64'))}
console.log('đã vẽ',jobs.length,'ảnh');
