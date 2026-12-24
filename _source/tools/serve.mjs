import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(process.argv[2] || 'site'), port = 8787;
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.xml':'application/xml','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg'};
http.createServer((q,s)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);
if(!f.startsWith(path.resolve(root))||!fs.existsSync(f)){s.writeHead(404);s.end();console.log('404',p);return;}
s.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s);}).listen(port,()=>console.log('ready http://localhost:'+port));
