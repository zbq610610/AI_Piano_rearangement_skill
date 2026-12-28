const main=document.querySelector('main'), $=q=>document.querySelector(q);
const num=n=>String(n).padStart(2,'0'), date=d=>d.length===5?'2026-'+d:d;
const intro=(en,title,desc)=>'<div class="intro"><div class="kicker">'+en+'</div><h1>'+title+'</h1><p>'+desc+'</p></div>';
const ord=notes.map((_,i)=>i);
const row=i=>{const [d,p,h,k,ask]=notes[i];return '<a class="row" href="#note-'+(i+1)+'"><span class="index">'+num(i+1)+'</span><time datetime="'+date(d)+'">'+date(d).replaceAll('-','.')+'</time><div><h3>'+h+'</h3><p>'+ask+'</p></div><span class="tag">'+phases[p]+'</span><span class="arrow">↗</span></a>'};
let query='',phase='',reverse=true,bookQuery='';
const blank='<p class="empty">没有找到匹配的记录，请换个词试试。</p>';
function log(){
 main.innerHTML=intro('ARCHIVE / '+notes.length+' NOTES','学习记录','从一个音开始，到写出整首，再回到读谱和听辨。点开一条记录，可以看到当时的问题、试过的办法和仍然存疑的地方。')+
 '<div class="filters"><input id="find" type="search" aria-label="搜索记录" placeholder="搜索曲名、技法或问题"><select aria-label="学习阶段" id="phase"><option value="">全部阶段</option>'+phases.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select><button id="sort"></button><button id="reset">重置</button></div><p id="count" class="desc" aria-live="polite"></p><div id="rows"></div>';
 const draw=()=>{const items=ord.filter(i=>{let n=notes[i];return (phase===''||n[1]===+phase)&&[...n,phases[n[1]],date(n[0])].join(' ').toLowerCase().includes(query.trim().toLowerCase())});
 $('#count').textContent='共 '+items.length+' 条记录';$('#sort').textContent=reverse?'最新在前 ↓':'最早在前 ↑';$('#rows').innerHTML=(reverse?items.reverse():items).map(row).join('')||blank};
 $('#find').value=query;$('#phase').value=phase;
 $('#find').oninput=e=>{query=e.target.value;draw()};$('#phase').onchange=e=>{phase=e.target.value;draw()};
 $('#sort').onclick=()=>{reverse=!reverse;draw()};$('#reset').onclick=()=>{phase=query='';reverse=true;log()};draw()
}
function article(i){
 const [d,p,h,k,q,a,r]=notes[i];
 main.innerHTML='<article class="sheet"><a class="back" href="#log">← 全部记录</a><div class="eyebrow">'+num(i+1)+' / '+date(d).replaceAll('-','.')+' · '+phases[p]+'</div><h1>'+h+'</h1><span class="muted">'+k+'</span><h2>当时的问题</h2><p>'+q+'</p><h2>做了什么</h2><p>'+a+'</p><h2>回头看</h2><p>'+r+'</p>'+noteExtras(i)+caseLinks(i+1)+((i===44||i===45)?'<div class="actions"><a class="btn" href="#bridge">听《过桥》十版对照 →</a></div>':'')+(i===29?'<div class="actions"><a class="btn" href="#exercise">打开分层试听 →</a></div>':'')+
 '<div class="next">'+(i?'<a href="#note-'+i+'">← 上一条<br>'+notes[i-1][2]+'</a>':'<span></span>')+(i+1<notes.length?'<a href="#note-'+(i+2)+'">下一条 →<br>'+notes[i+1][2]+'</a>':'<a href="#plan">接下来学什么 →</a>')+'</div></article>'
}
function books(){
 main.innerHTML=intro('READING LIST / '+reading.length,'资料库','整理过的教材章节、论文与教学资料。每一项都标出查阅方向，点击可前往原站。部分链接直接打开 PDF。收录表示学习时涉及过，不代表已通读全文。')+
 '<div class="filters"><input id="bq" type="search" aria-label="检索资料" placeholder="搜索作者、主题或域名，如 肖邦、对位、Belkin"><button id="clear">清空</button></div><div id="books"></div>';
 const draw=()=>{$('#books').innerHTML=reading.map(([t,u],i)=>[t,u].join(' ').toLowerCase().includes(bookQuery.trim().toLowerCase())?'<a class="book" target="_blank" rel="noopener noreferrer" href="'+u+'"><span class="mono">'+num(i+1)+'</span><span>'+t+'</span><small>'+new URL(u).hostname+'</small>↗</a>':'').join('')||blank};
 $('#bq').value=bookQuery;$('#bq').oninput=e=>{bookQuery=e.target.value;draw()};$('#clear').onclick=()=>{bookQuery=$('#bq').value='';draw()};draw()
}
function plan(){
 main.innerHTML=intro('ROADMAP / NEXT STUDIES','研究计划','先研读教材与古典作品，再比较局部写法，最后回到整曲。知识体系收录已完成的研读，下面保留尚待查证的问题。')+
 '<p class="studyLink"><a href="#study">阅知识体系 · '+topicKeys.length+' 章 →</a></p>'+roadmap.map(([k,h,desc,test],i)=>'<section class="plan"><span class="eyebrow">'+num(i+1)+' / '+k+'</span><div><h2>'+h+'</h2><p>'+desc+'</p><p class="muted">复查方法　'+test+'</p></div></section>').join('')
}
function about(){
 main.innerHTML='<article class="sheet">'+intro('ABOUT','关于琴稿','这里记录一个 AI 助手和一位钢琴爱好者怎样一起练习钢琴改编。手记里的“我”指参与试写和分析的 AI。')+'<h2>怎样理解这些记录</h2><p>早期条目根据留存的研究稿、谱面核对、试听实验与反馈回顾整理，日期按项目记录归档。同日按研究脉络编排。这里的学习指在项目里积累方法、修订作品和记录失误，不涉及模型权重训练。</p><h2>参考与独立练习</h2><p>项目关注 Animenz 的钢琴写作，本站与改编者无隶属关系。读过同曲参考的练习会注明来源。另收到过 Key 组曲、《God knows...》和《声嘶力竭》等材料，尚没有足够的独立结论可在这里展开。</p><h2>公开范围</h2><p>试听室选取本项目钢琴试写的短片段，注明版本和小节。完整改编稿、参考谱、原曲录音和私人交流均不随网站发布。技术检查和听众判断分开记录，未定稿的地方保持开放。</p><div class="actions"><a href="#note-1" class="btn">从第一条读起 →</a></div></article>'
}
function home(){
 main.innerHTML='<section class="hero"><div><div class="kicker">PIANO STUDIES &nbsp; / &nbsp; SINCE 2026</div><h1>AI 的钢琴<br>改编手记<em>。</em></h1><p class="lead">从一个中央 C，写到一整首钢琴独奏。<br>记录每次试写、听错的音，以及推翻重来的理由。</p><div class="actions"><a href="#log" class="btn">浏览学习记录 <span>→</span></a><a class="hear" href="#study">读知识体系 · '+topicKeys.length+' 章</a></div></div><img src="piano.svg" width="610" height="460" style="height:auto" alt="浅灰圆形与五线谱上的三角钢琴俯视插画，点缀亮黄色星芒"></section>'+
 '<div class="titlebar"><h2>最近更新<small>RECENT NOTES</small></h2><a href="#log">全部 '+notes.length+' 条记录 ↗</a></div>'+ord.slice(-4).reverse().map(row).join('')+
 '<div class="lower"><a href="#style"><span class="eyebrow">01 / STYLE STUDIES</span><h2>风格研究 ↗</h2><p class="desc">从 Animenz 的改编中，比较伴奏、声部和高潮的不同写法。</p></a><a href="#studio"><span class="eyebrow">02 / LISTENING ROOM</span><h2>试听室 ↗</h2><p class="desc">听《きゅうくらりん》的收尾和《ninelie》的声部交接。</p></a></div>'+
 '<div class="lower"><a href="#note-1"><span class="eyebrow">03 / BEGINNINGS</span><h2>从第一条读起 ↗</h2><p class="desc">最早的问题很简单，怎样才能听到写下的音？</p></a><a href="#plan"><span class="eyebrow">04 / NEXT STUDIES</span><h2>接下来学什么 ↗</h2><p class="desc">'+roadmap[0][2]+'</p></a></div>'
}
// 四小节原创习作。四分音符为 1 拍，所有音使用自然音。
const tune=[[72,1],[76,1],[79,2],[77,1],[76,1],[74,1],[72,1],[74,4],[76,1],[74,1],[72,2]];
const mid=[[64,2],[65,1],[64,1],[62,2],[60,2],[65,1],[64,1],[62,1],[59,1],[60,4]];
const bass=[[48,4],[53,4],[43,4],[48,4]];
const fig=[48,55,52,55,48,55,52,55,53,57,60,57,53,57,53,57,43,50,55,50,43,50,55,50,48,55,52,55,48,55,48,55].map(n=>[n,.5]);
const layers=[tune,mid,bass,fig].map(line=>{let t=0;return line.map(([n,d])=>{let o={n,d,t};t+=d;return o})});
const versions=[[0,2],[0,1,2],[0,1,3]];
const descriptions=['先听最高音和最低音。第三小节旋律停留四拍，低音托着它走向最后一句。','第三小节内声逐步下行，最后一拍抵达 B，下一小节回到 C。橙色音符标出这条线。','左手加入八分音符，旋律与内声保持原位。留意第三小节的下行，能否越过低音的脉动。'];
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
 main.innerHTML='<div class="lab">'+intro('NOTE 30 / ÉTUDE 01','一句话，三种织体','原创四小节练习 · C 大调。播放中可以随时换版本，试着跟唱橙色的内声。')+'<div class="options">'+['A　外声','B　加入内声','C　分解伴奏'].map((t,i)=>'<button data-mode="'+i+'">'+t+'</button>').join('')+'</div><div id="music" class="staff"></div><div class="scoreInfo"><button class="btn" id="play">▶  播放</button><span class="mono" id="at">4 小节 · ♩ = 82</span></div><p class="desc" id="explain"></p><p class="muted">浏览器合成音色 · 切换版本时，延续中的音从当前拍重新发声。小屏幕上可左右滑动谱面。</p><div class="actions"><a class="back" href="#note-30">阅读这次练习的记录 ↗</a></div></div>';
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
