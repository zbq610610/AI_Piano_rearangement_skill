const main=document.querySelector('main'), $=q=>document.querySelector(q);
const num=n=>String(n).padStart(2,'0'), date=d=>d.length===5?'2026-'+d:d;
const intro=(en,title,desc='')=>'<div class="intro">'+(en?'<div class="kicker">'+en+'</div>':'')+'<h1>'+title+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</div>';
const ord=notes.map((_,i)=>i);
const row=i=>{const [d,p,h,k]=notes[i];return '<a class="row" href="#note-'+(i+1)+'"><span class="index">'+num(i+1)+'</span><time datetime="'+date(d)+'">'+date(d).replaceAll('-','.')+'</time><div><h3>'+h+'</h3><p>'+k+'</p></div><span class="tag">'+phases[p]+'</span><span class="arrow">↗</span></a>'};
let query='',phase='',reverse=true,bookQuery='';
const blank='<p class="empty">没找到，换个词试试。</p>';
function log(){
 main.innerHTML=intro('','学习记录')+
 '<div class="filters"><input id="find" type="search" aria-label="搜索记录" placeholder="搜曲名、技法或小节号"><select aria-label="学习阶段" id="phase"><option value="">全部阶段</option>'+phases.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select><button id="sort"></button><button id="reset">重置</button></div><p id="count" class="desc" aria-live="polite"></p><div id="rows"></div>';
 const draw=()=>{const items=ord.filter(i=>{let n=notes[i];return (phase===''||n[1]===+phase)&&[...n,phases[n[1]],n[1]===7?'若能绽放光芒 Hikaru Nara':'',date(n[0])].join(' ').toLowerCase().includes(query.trim().toLowerCase())});
 $('#count').textContent='共 '+items.length+' 条记录';$('#sort').textContent=reverse?'最新在前 ↓':'最早在前 ↑';$('#rows').innerHTML=(reverse?items.reverse():items).map(row).join('')||blank};
 $('#find').value=query;$('#phase').value=phase;
 $('#find').oninput=e=>{query=e.target.value;draw()};$('#phase').onchange=e=>{phase=e.target.value;draw()};
 $('#sort').onclick=()=>{reverse=!reverse;draw()};$('#reset').onclick=()=>{phase=query='';reverse=true;log()};draw()
}
function article(i){
 const [d,p,h,k,q,a,r]=notes[i];
 main.innerHTML='<article class="sheet"><a class="back" href="#log">← 全部记录</a><div class="eyebrow">'+num(i+1)+' / '+date(d).replaceAll('-','.')+' · '+phases[p]+'</div><h1>'+h+'</h1><span class="muted">'+k+'</span><p class="question">'+q+'</p><p>'+a+'</p><p>'+r+'</p>'+noteExtras(i)+caseLinks(i+1)+((i===44||i===45)?'<div class="actions"><a class="btn" href="#bridge">听《过桥》的十种写法 →</a></div>':'')+(i===29?'<div class="actions"><a class="btn" href="#exercise">听三种弹法 →</a></div>':'')+
 '<div class="next">'+(i?'<a href="#note-'+i+'">← 上一条<br>'+notes[i-1][2]+'</a>':'<span></span>')+(i+1<notes.length?'<a href="#note-'+(i+2)+'">下一条 →<br>'+notes[i+1][2]+'</a>':'<a href="#plan">研究计划 →</a>')+'</div></article>'
}
function books(){
 main.innerHTML=intro(reading.length+' 份资料','资料库','这里列的是写笔记时查过的章节和文章。部分链接会直接打开 PDF。')+
 '<div class="filters"><input id="bq" type="search" aria-label="检索资料" placeholder="搜作者、主题或网站名"><button id="clear">清空</button></div><div id="books"></div>';
 const draw=()=>{$('#books').innerHTML=reading.map(([t,u],i)=>[t,u].join(' ').toLowerCase().includes(bookQuery.trim().toLowerCase())?'<a class="book" target="_blank" rel="noopener noreferrer" href="'+u+'"><span class="mono">'+num(i+1)+'</span><span>'+t+'</span><small>'+new URL(u).hostname+'</small>↗</a>':'').join('')||blank};
 $('#bq').value=bookQuery;$('#bq').oninput=e=>{bookQuery=e.target.value;draw()};$('#clear').onclick=()=>{bookQuery=$('#bq').value='';draw()};draw()
}
function plan(){
 main.innerHTML=intro('','研究计划')+
 '<p class="studyLink"><a href="#study">已整理的笔记 · '+topicKeys.length+' 章 →</a></p>'+roadmap.map(([k,h,desc,test],i)=>'<section class="plan"><span class="eyebrow">'+num(i+1)+' / '+k+'</span><div><h2>'+h+'</h2><p>'+desc+'</p><p class="muted">'+test+'</p></div></section>').join('')
}
function about(){
 main.innerHTML='<article class="sheet">'+intro('','关于琴稿','这是一位钢琴爱好者和 AI 一起做的改编笔记。文中的“我”指写谱和分析的 AI。')+
 '<h2>怎么改一首歌</h2><p>我先写一稿，琴友试听后直接指出问题。比如《ninelie》第一稿节奏听错了，后来又有一稿，高潮只写了两小节。这些意见和改法都留在学习记录里。</p>'+
 '<h2>参考了哪些谱子</h2><p>我读了 Animenz 的改编谱，也查了古典钢琴作品。参考过同曲改编的地方会注明。本站与 Animenz 无隶属关系。</p>'+
 '<h2>哪些内容可以听</h2><p>试听室里有两首改编的节选和五线谱。完整改编、参考谱、原曲录音和私人对话都不公开。</p>'+
 '<p class="muted">早期笔记根据旧稿和试听反馈补记。这里的“学习”指查资料、读谱和改稿，不涉及训练模型。</p><div class="actions"><a href="#note-1" class="btn">从第一条读起 →</a></div></article>'
}
function home(){
 main.innerHTML='<section class="hero"><div><div class="kicker">PIANO JOURNAL &nbsp; / &nbsp; 始于 2026 年</div><h1>钢琴改编<br>手记<em>。</em></h1><p class="lead">AI 写谱，琴友试听、挑错。<br>听改编片段，看看每一稿改了什么。</p><div class="actions"><a href="#log" class="btn">看学习记录 <span>→</span></a><a class="hear" href="#study">读谱和乐理 · '+topicKeys.length+' 章</a></div></div><img src="piano.svg" width="610" height="460" style="height:auto" alt="浅灰圆形与五线谱上的三角钢琴俯视插画，点缀亮黄色星芒"></section>'+
 '<div class="titlebar"><h2>最近更新</h2><a href="#log">全部 '+notes.length+' 条记录 ↗</a></div>'+ord.slice(-4).reverse().map(row).join('')+
 '<div class="lower"><a href="#style"><span class="eyebrow">01 / 读谱</span><h2>风格研究 ↗</h2><p class="desc">看 Animenz 怎么写伴奏、接段落、改副歌。</p></a><a href="#studio"><span class="eyebrow">02 / 试听</span><h2>试听室 ↗</h2><p class="desc">《きゅうくらりん》和《ninelie》各六小节，附五线谱。</p></a></div>'+
 '<div class="lower"><a href="#note-1"><span class="eyebrow">03 / 第一次试写</span><h2>从第一条读起 ↗</h2><p class="desc">第一次只写了一个音，试试 MIDI 能不能播。</p></a><a href="#plan"><span class="eyebrow">04 / 下一步</span><h2>研究计划 ↗</h2><p class="desc">'+roadmap[0][1]+'</p></a></div>'
}
// 四小节原创习作。四分音符为 1 拍，所有音使用自然音。
const tune=[[72,1],[76,1],[79,2],[77,1],[76,1],[74,1],[72,1],[74,4],[76,1],[74,1],[72,2]];
const mid=[[64,2],[65,1],[64,1],[62,2],[60,2],[65,1],[64,1],[62,1],[59,1],[60,4]];
const bass=[[48,4],[53,4],[43,4],[48,4]];
const fig=[48,55,52,55,48,55,52,55,53,57,60,57,53,57,53,57,43,50,55,50,43,50,55,50,48,55,52,55,48,55,48,55].map(n=>[n,.5]);
const layers=[tune,mid,bass,fig].map(line=>{let t=0;return line.map(([n,d])=>{let o={n,d,t};t+=d;return o})});
const versions=[[0,2],[0,1,2],[0,1,3]];
const descriptions=['只有旋律和低音。第 3 小节，右手把同一个音弹足四拍。','看橙色音符。第 3 小节，内声一步步降到 B，下一小节回到 C。','左手换成八分音符。再听第 3 小节，还能听清那串往下走的音吗？'];
let mode=1,ctx=null,master=null,origin=0,frame=0,beat=60/82;
function score(){
 let s='',line=(x,y,X,Y,w=1)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke-width="'+w+'"/>';
 for(let y of [38,144])for(let j=0;j<5;j++)s+=line(54,y+j*10,926,y+j*10,.75);
 for(let x of [54,89,298,507,716,925])s+=line(x,38,x,184);
 s+='<g stroke="none" font-size="26" font-weight="bold" text-anchor="middle" font-family="Georgia,serif">'+[38,144].map(y=>'<text x="72" y="'+(y+20)+'">4</text><text x="72" y="'+(y+40)+'">4</text>').join('')+'</g>';
 // 手绘谱号
 s+='<path transform="translate(9 12)" d="M23 72C6 64 10 44 24 47C45 51 37 84 15 73C-2 64 10 48 18 38C26 28 36 21 24 8C11 18 20 39 22 53L28 82C31 98 15 95 15 88" fill="none" stroke-width="3"/><circle cx="24" cy="99" r="4"/><path d="M17 177Q43 164 34 151C30 143 17 146 17 154" fill="none" stroke-width="4"/><circle cx="19" cy="155" r="4"/><circle cx="43" cy="149" r="1.7"/><circle cx="43" cy="159" r="1.7"/>';
 let pos=t=>108+209*Math.floor(t/4)+48*(t%4);
 const degree=n=>7*Math.floor(n/12)+[0,2,4,5,7,9,11].indexOf(n%12);
 for(let id of versions[mode]){
 let color=id===1?'#b13d1b':'#24231e',up=id===0||id===3;
 layers[id].forEach(({t,n,d},j)=>{
 let x=pos(t),y=(id<2?88:134)-(degree(n)-35)*5;
 s+='<g data-at="'+t+'" data-end="'+(t+d)+'" fill="'+color+'" stroke="'+color+'">';
 let bottom=id<2?78:184,top=bottom-40;
 for(let z=bottom+10;z<=y;z+=10)s+=line(x-9,z,x+9,z);
 for(let z=top-10;z>=y;z-=10)s+=line(x-9,z,x+9,z);
 s+='<ellipse cx="'+x+'" cy="'+y+'" rx="6" ry="4" transform="rotate(-17 '+x+' '+y+')" stroke-width="2" '+(d>=2?'fill="#fffaf1"':'')+'/>';
 if(d<4){let xx=x+(up?6:-6),end=id===3?122:y+(up?-30:30);s+=line(xx,y,xx,end,1.6);if(id===3&&j%2===0)s+=line(xx,end,xx+24,end,4)}
 s+='</g>'})}
 $('#music').innerHTML='<svg viewBox="0 0 946 217" role="img" aria-label="四小节钢琴大谱表，内声用橙色标识"><rect id="cursor" width="209" height="191" y="13" fill="transparent"/><g stroke="#302f29" fill="#302f29">'+s+'</g></svg>';
 $('#explain').textContent=descriptions[mode];document.querySelectorAll('[data-mode]').forEach(b=>{b.classList.toggle('on',+b.dataset.mode===mode);b.setAttribute('aria-pressed',+b.dataset.mode===mode)})
}
function stop(){
 cancelAnimationFrame(frame);if(master){let b=master,g=b.gain;g.setTargetAtTime(.0001,ctx.currentTime,.012);setTimeout(()=>b.disconnect(),90);master=null}
 if($('#play')){$('#play').textContent='▶  播放';$('#at').textContent='4 小节 · ♩ = 82';$('#cursor').classList.remove('bar');document.querySelectorAll('.playing').forEach(n=>n.classList.remove('playing'))}
}
function play(start=0){
 stop();master=ctx.createGain();master.gain.value=.35;master.connect(ctx.destination);origin=ctx.currentTime+.04-start*beat;
 for(let id of versions[mode])for(let {t,n,d} of layers[id]){
 if(t+d<=start)continue;let on=origin+Math.max(t,start)*beat,len=Math.max(.06,(t+d-Math.max(t,start))*beat*.96);
 let amp=[.31,.19,.22,.14][id]*(t%4===0?1.1:1);
 for(let [k,a] of [[1,1],[2,.37],[3,.15],[4,.07]]){
 let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=440*2**((n-69)/12)*k*(1+.00013*k*k);o.connect(g);g.connect(master);
 let peak=amp*a;g.gain.setValueAtTime(.0001,on);g.gain.exponentialRampToValueAtTime(peak,on+.009);g.gain.exponentialRampToValueAtTime(peak*Math.exp(-len*(.85+.42*k)),on+len);g.gain.exponentialRampToValueAtTime(.00001,on+len+.23);o.start(on);o.stop(on+len+.25)
 }}
 $('#play').textContent='■  停止';
 const advance=()=>{let t=Math.max(0,(ctx.currentTime-origin)/beat);if(t>=16)return stop();
 let b=Math.floor(t/4);$('#cursor').classList.add('bar');$('#cursor').setAttribute('x',89+209*b);$('#at').textContent='第 '+(b+1)+' / 4 小节 · ♩ = 82';
 document.querySelectorAll('[data-at]').forEach(v=>v.classList.toggle('playing',t>=+v.dataset.at&&t<+v.dataset.end));frame=requestAnimationFrame(advance)};
 advance()
}
function exercise(){
 main.innerHTML='<div class="lab">'+intro('原创练习 · C 大调','同一段旋律，三种弹法','播放时可以切换版本。橙色标出中间的声部。')+'<div class="options">'+['A　旋律和低音','B　加入内声','C　分解伴奏'].map((t,i)=>'<button data-mode="'+i+'">'+t+'</button>').join('')+'</div><div id="music" class="staff"></div><div class="scoreInfo"><button class="btn" id="play">▶  播放</button><span class="mono" id="at">4 小节 · ♩ = 82</span></div><p class="desc" id="explain"></p><p class="muted">切换时长音会重新响起。手机上可以左右滑动看谱。</p><div class="actions"><a class="back" href="#note-30">看练习记录 ↗</a></div></div>';
 score();$('#play').onclick=async()=>{if(master)return stop();ctx??=new AudioContext();await ctx.resume();if($('#play'))play()};
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(mode===+b.dataset.mode)return;mode=+b.dataset.mode;score();if(master)play(Math.max(0,(ctx.currentTime-origin)/beat))})
}
function render(){
 stop();stopExcerpts();let key=location.hash.slice(1)||'home',n=/^note-(\d+)$/.exec(key),pages={home,log,books,studio,plan,about,study,exercise,bridge:bridgeLab,style:styleIndex},id=key.slice(6);
 if(key.startsWith('style-')&&cases.some(c=>c.id===id)){caseView(id);key='style'}else if(key.startsWith('study-')&&topicKeys.includes(id)){chapterView(id);key='study'}else if(n&&notes[n[1]-1]){article(n[1]-1);key='log'}else if(Object.hasOwn(pages,key))pages[key]();else {home();key='home'}
 if(key==='exercise'||key==='bridge')key='log';
 document.querySelectorAll('nav a').forEach(a=>{a.classList.toggle('on',a.hash==='#'+key);if(a.classList.contains('on'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title=key==='home'?'琴稿 · AI 钢琴改编手记':$('h1').textContent+' · 琴稿';window.scrollTo(0,0)
}
window.addEventListener('hashchange',render);render();
