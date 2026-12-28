const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8');
const ctx = {document:{querySelector:()=>null}};
vm.runInNewContext(read('journal.js')+read('reading.js')+read('topics.js')+read('study.js')+read('sections.js')+read('bridge.js')+read('app.js').split('window.addEventListener')[0]+';Object.assign(this,{notes,phases,reading,roadmap,layers,versions,topics,topicKeys,earLog,cases,clips,bridgeTimes,bridgeSheets,bridgeStudies})',ctx);
for(const entry of ctx.notes){
  assert([7,8].includes(entry.length));
  for(const id of entry[7]||[])assert(ctx.topicKeys.includes(id),id);
  assert(ctx.phases[entry[1]]);
  assert(/^([0-9]{4}-)?[0-9]{2}-[0-9]{2}$/.test(entry[0]));
  for(const text of entry.slice(2,7))assert(text.trim()&&!/[<>]/.test(text));
}
assert(ctx.roadmap.length);
const seen = new Set();
for(const [title,url] of ctx.reading){
  assert(title && new URL(url).protocol==='https:'&&!seen.has(url));
  seen.add(url);
}
const {topicKeys,topics,earLog}=ctx;
assert.equal(new Set(topicKeys).size,topicKeys.length);
assert.deepEqual([...topicKeys].sort(),Object.keys(topics).sort());
for(const id of topicKeys){
  assert(/^[a-z-]+$/.test(id));
  const {title,question,sections,refs}=topics[id];
  assert(sections.length && refs.length && ctx.notes.some(n=>n[7]?.includes(id)),id);
  for(const s of sections)assert.equal(s.length,3);
  for(const t of [title,question,...sections.flat()])assert(t.trim()&&!/[<>]/.test(t),id);
  assert.equal(new Set(refs.map(r=>r[1])).size,refs.length,id);
  for(const [label,url] of refs)assert(label && seen.has(url) && !/Expires=|signature=|token=/i.test(url),url);
}
assert.equal(earLog.length,16);
for(const [i,expected] of [[1,[4,6,1,9,1]],[2,[6,7,4,7,0]]]){
  const stats=[0,0,0,0,0];
  for(const row of earLog){
    const matches=row[0].map((v,j)=>v===row[i][j]);
    [...matches,matches.every(Boolean)].forEach((correct,j)=>stats[j]+=Number(correct));
  }
  assert.deepEqual(stats,expected);
}
for(const file of ['sections.js','sections.css','topics.js','study.js','app.js','motion.js','style.css','motion.css'])assert(read('index.html').includes(file));
for(const line of ctx.layers)assert.equal(line.reduce((sum,v)=>sum+v.d,0),16);
for(const version of ctx.versions)for(let t=0;t<16;t+=.5){
  const keys = version.map(i=>ctx.layers[i].find(v=>v.t<=t && t<v.t+v.d).n);
  assert.equal(keys.length,new Set(keys).size,'collision at '+t);
}
for(const match of (read('app.js')+read('README.md')).matchAll(/#note-(\d+)/g))assert(ctx.notes[+match[1]-1]);
for(const f of ['style.css','piano.svg','index.html','.nojekyll'])read(f);
console.log('OK · '+ctx.notes.length+' notes · '+seen.size+' sources · '+ctx.roadmap.length+' studies · '+topicKeys.length+' chapters · '+topicKeys.reduce((n,id)=>n+topics[id].sections.length,0)+' sections · '+ctx.versions.length+' variations');
const menu=read('index.html').match(/<nav .*?<\/nav>/)[0];
assert.deepEqual([...menu.matchAll(/href="#([^"]+)">([^<]+)/g)].map(m=>m[1]+':'+m[2]),['home:首页','study:知识体系','style:风格研究','log:学习记录','plan:研究计划','books:资料库','studio:试听室']);
assert.equal(new Set(ctx.cases.map(c=>c.id)).size,ctx.cases.length);
for(const c of ctx.cases){
 assert(c.sections.length && c.topics.every(k=>ctx.topicKeys.includes(k)));
 assert(c.sections.every(s=>s.length===4&&s.every(text=>text.trim()&&!/[<>]/.test(text))),c.id);
 assert((c.refs||[]).every(url=>seen.has(url)),c.id);
 assert(c.logs.every(n=>ctx.notes[n-1]));
}
for(const c of ctx.clips){
 assert(ctx.cases.some(s=>s.id===c.review && s.logs.some(n=>c.logs.includes(n))));
 assert(c.tips.length===c.times.length-1 && c.tips.every(t=>t.trim()));
 assert(ctx.cases.some(s=>s.id===c.study)&&c.logs.every(n=>ctx.notes[n-1]));
 assert(c.times.length>=5 && c.times.length<=7 && c.times[0]===0);
 assert(c.times.slice(1).every((t,i)=>t>c.times[i]));
 const {key,cuts,width,height}=c.staff;
 assert.equal(cuts.length*2,c.times.length-1);
 cuts.forEach((cut,r)=>{
  assert(cut>0 && cut<100);
  const svg=read('assets/'+key+'-staff-'+r+'.svg');
  assert(svg.includes(' '+width+' '+height+'"') && !/<script|href=|<image|file:/i.test(svg));
 });
 const data=fs.readFileSync(path.join(__dirname,'assets',c.file));
 assert.equal(data.toString('ascii',0,4),'OggS');
 assert(data.includes('OpusHead'));
}
console.log(ctx.cases.length+' style studies · '+ctx.clips.length+' excerpts');

assert.equal(ctx.bridgeTimes.length,9);
assert.equal(ctx.bridgeSheets.length,10);
assert.equal(ctx.bridgeStudies.length,10);
assert(ctx.notes[44][2].includes('过桥'));
assert(ctx.bridgeTimes.every((x,j)=>j===0?x===0:x>ctx.bridgeTimes[j-1]));
let right;
for(const [i,s] of ctx.bridgeSheets.entries()){
 const base='assets/'+s.key;
 const xml=read(base+'.musicxml');
 assert.equal((xml.match(/<measure /g)||[]).length,8);
 const top=Array.from(xml.matchAll(/<note>.*?<\/note>/g),m=>m[0]).filter(n=>n.includes('<staff>1</staff>'));
 if(i===0)right=top;
 assert(top.length>30);assert.deepEqual(top,right);
 assert.equal(s.cuts.length,4);
 s.cuts.forEach((cut,r)=>{
  const svg=read(base+'-staff-'+r+'.svg');
  assert(cut>20 && cut<80 && svg.includes(' '+s.width+' '+s.height+'"') && !/<script|href=|<image|file:/i.test(svg));
 });
 for(const [ext,tag] of [['.ogg','OggS'],['.mid','MThd']])assert.equal(fs.readFileSync(path.join(__dirname,base+ext)).toString('ascii',0,4),tag);
}
console.log('Bridge · 10 takes, matching upper staff and 40 systems');
