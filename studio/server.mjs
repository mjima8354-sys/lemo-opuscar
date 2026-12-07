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
const port=Number(process.env.PORT||4173);
const maxBody=1024*1024;
const slugify=text=>text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,55)||'untitled-film';
function json(res,status,value){res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});res.end(JSON.stringify(value));}
async function readBody(req){let raw='';for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>maxBody)throw Object.assign(new Error('Request exceeds 1 MB.'),{status:413});}try{return JSON.parse(raw)}catch{throw Object.assign(new Error('Invalid JSON.'),{status:400});}}
async function create(req,res){
 const data=await readBody(req);
 const title=String(data.title||'').trim(),script=String(data.script||'').trim(),language=String(data.language||'').trim(),notes=String(data.notes||'').trim(),duration=Number(data.duration),picked=String(data.style||'');
 if(!title||!script||!language)return json(res,400,{error:'Title, script, and language are required.'});
 if(title.length>100||script.length>200000||notes.length>10000)return json(res,400,{error:'One or more fields are too long.'});
 if(!Number.isInteger(duration)||duration<15||duration>600)return json(res,400,{error:'Duration must be a whole number from 15 to 600 seconds.'});
 const style=picked?styles.find(s=>s.slug===picked):null;if(picked&&!style)return json(res,400,{error:'Choose a style from the library list.'});
 const films=path.join(root,'films');await fs.mkdir(films,{recursive:true});let dir=path.join(films,slugify(title)),i=2;while(true){try{await fs.mkdir(dir);break}catch(err){if(err.code!=='EEXIST')throw err;dir=path.join(films,`${slugify(title)}-${i++}`)}}
 const label=style?`${style.name} (${style.slug})`:'Not selected — recommend a fitting library style';
 const brief=`# ${title}\n\n- Target duration: ${duration} seconds\n- Film language: ${language}\n- Visual style: ${label}\n- Source script: [SCRIPT.md](SCRIPT.md)\n\n## Production brief\n\nUse SCRIPT.md as the source of truth. Preserve its intent, essential details, and dialogue; do not invent factual claims or sources. If changes are necessary for pacing or visuals, note them in TREATMENT.md and keep SCRIPT.md unchanged.\n\nFollow AGENTS.md, DIRECTOR.md, TECHNIQUE.md, and the selected styles/<slug>/STYLE.md. Write TREATMENT.md before opening demo source, as required by the repository workflow. Do not modify styles/. Render and review the film in this project folder.\n${notes?`\n## Additional direction\n\n${notes}\n`:''}`;
 await fs.writeFile(path.join(dir,'SCRIPT.md'),script+'\n',{flag:'wx'});
 await fs.writeFile(path.join(dir,'STUDIO-BRIEF.md'),brief,{flag:'wx'});
 await fs.writeFile(path.join(dir,'README.md'),`# ${title}\n\nCreated by Lemo Film Studio. Start with [STUDIO-BRIEF.md](STUDIO-BRIEF.md) and [SCRIPT.md](SCRIPT.md). The studio prepares the project; an agent must still build and render the film.\n`,{flag:'wx'});
 const folder=path.relative(root,dir).split(path.sep).join('/');
 const prompt=`Make the film in ${folder}. First read STUDIO-BRIEF.md and SCRIPT.md, then follow repository AGENTS.md. Use the chosen style (${style?style.slug:'recommend one that fits'}); preserve script meaning and supported facts. Write TREATMENT.md before reading demo source. Render and review the film here. Do not modify styles/. Tell me where the final video is and note any limitations.`;
 return json(res,201,{title,path:folder,duration,language,styleLabel:label,prompt});
}
const server=http.createServer(async(req,res)=>{
 try{
  if(req.method==='GET'&&req.url==='/api/styles')return json(res,200,styles);
  if(req.method==='GET'&&(req.url==='/'||req.url==='/index.html')){res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});return res.end(await fs.readFile(path.join(root,'studio','index.html')));}
  if(req.method==='POST'&&req.url==='/api/projects')return await create(req,res);
  return json(res,404,{error:'Not found.'});
 }catch(error){return json(res,error.status||500,{error:error.status?error.message:'Studio error. Check repository files and local write access to films/.'});}
});
server.listen(port,'127.0.0.1',()=>console.log(`Lemo Film Studio: http://127.0.0.1:${port}`));
