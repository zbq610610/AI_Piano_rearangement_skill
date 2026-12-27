const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8');
const ctx = {document:{querySelector:()=>null}};
vm.runInNewContext(read('journal.js')+read('reading.js')+read('app.js').split('window.addEventListener')[0]+';Object.assign(this,{notes,phases,reading,roadmap,layers,versions})',ctx);
for(const entry of ctx.notes){
  assert.equal(entry.length,7);
  assert(ctx.phases[entry[1]]);
  assert(/^([0-9]{4}-)?[0-9]{2}-[0-9]{2}$/.test(entry[0]));
  for(const text of entry.slice(2))assert(text.trim()&&!/[<>]/.test(text));
}
assert(ctx.roadmap.length);
const seen = new Set();
for(const [title,url] of ctx.reading){
  assert(title && new URL(url).protocol==='https:'&&!seen.has(url));
  seen.add(url);
}
for(const line of ctx.layers)assert.equal(line.reduce((sum,v)=>sum+v.d,0),16);
for(const version of ctx.versions)for(let t=0;t<16;t+=.5){
  const keys = version.map(i=>ctx.layers[i].find(v=>v.t<=t && t<v.t+v.d).n);
  assert.equal(keys.length,new Set(keys).size,'collision at '+t);
}
for(const match of (read('app.js')+read('README.md')).matchAll(/#note-(\d+)/g))assert(ctx.notes[+match[1]-1]);
for(const f of ['style.css','piano.svg','index.html','.nojekyll'])read(f);
console.log('OK · '+ctx.notes.length+' notes · '+seen.size+' sources · '+ctx.roadmap.length+' studies · '+ctx.versions.length+' variations');