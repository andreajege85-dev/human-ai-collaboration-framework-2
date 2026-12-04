// Optional local preview; runtime website has no Node or npm dependency.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const port = Number(process.env.PORT || 4173);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.json':'application/json; charset=utf-8','.md':'text/plain; charset=utf-8'};
const server = http.createServer((req,res) => {
  if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405);return res.end('Read-only preview');}
  let url;
  try {url=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}
  catch (_) {res.writeHead(400);return res.end('Invalid path');}
  const file=path.resolve(root,'.'+(url==='/'?'/index.html':url));
  const relative=path.relative(root,file);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {res.writeHead(403);return res.end('Forbidden');}
  fs.readFile(file,(error,data) => {
    if(error) {res.writeHead(404);return res.end('Not found');}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
    res.end(req.method==='HEAD'?undefined:data);
  });
});
server.on('error',error=>{console.error(error.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log(`Local preview: http://127.0.0.1:${port}/#lab`));
