import http from 'node:http';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const stylesFile=path.join(root,'styles','README.md');
const styles=[];
for(const line of (await fs.readFile(stylesFile,'utf8')).split(/\r?\n/)){
 const m=line.match(/^\|\s*([^|]+)\|[^|]*\|\s*\[`([^`]+)`\]\(([^)]+)\/STYLE\.md\)/);
 if(m&&m[1].trim()!=='Style') styles.push({name:m[1].trim(),slug:m[2],path:m[3]+'/STYLE.md'});
}
const server=http.createServer(async(req,res)=>{
 const headers={'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'};
 if(req.method!=='GET'){res.writeHead(405,headers);return res.end('Method not allowed');}
 if(req.url==='/api/styles'){res.writeHead(200,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});return res.end(JSON.stringify(styles));}
 if(req.url==='/'||req.url==='/index.html'){res.writeHead(200,headers);return res.end(await fs.readFile(path.join(root,'studio','index.html')));}
 res.writeHead(404,headers);res.end('Not found');
});
const port=Number(process.env.PORT||4173);
server.listen(port,'127.0.0.1',()=>console.log(`Lemo Film Studio: http://127.0.0.1:${port}`));
