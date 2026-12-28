const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8');
const ctx = {document:{querySelector:()=>null}};
vm.runInNewContext(read('journal.js')+read('reading.js')+read('topics.js')+read('study.js')+read('app.js').split('window.addEventListener')[0]+';Object.assign(this,{notes,phases,reading,roadmap,layers,versions,topics,topicKeys,earLog})',ctx);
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
for(const file of ['topics.js','study.js','app.js','motion.js','style.css','motion.css'])assert(read('index.html').includes(file));
for(const line of ctx.layers)assert.equal(line.reduce((sum,v)=>sum+v.d,0),16);
for(const version of ctx.versions)for(let t=0;t<16;t+=.5){
  const keys = version.map(i=>ctx.layers[i].find(v=>v.t<=t && t<v.t+v.d).n);
  assert.equal(keys.length,new Set(keys).size,'collision at '+t);
}
for(const match of (read('app.js')+read('README.md')).matchAll(/#note-(\d+)/g))assert(ctx.notes[+match[1]-1]);
for(const f of ['style.css','piano.svg','index.html','.nojekyll'])read(f);
console.log('OK · '+ctx.notes.length+' notes · '+seen.size+' sources · '+ctx.roadmap.length+' studies · '+topicKeys.length+' chapters · '+topicKeys.reduce((n,id)=>n+topics[id].sections.length,0)+' sections · '+ctx.versions.length+' variations');