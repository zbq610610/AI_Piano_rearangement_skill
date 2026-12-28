// 《过桥》八种伴奏和两种衔接。十份钢琴录音共用一套小节时间。
const bridgeTimes=[0,1.48148,2.91005,4.3054,5.76882,7.11713,8.49644,9.92501,11.56885];
const bridgeSheets=[{"key":"bridge/0","width":6679,"height":1653,"cuts":[59.894,55.776,56.323,55.605]},{"key":"bridge/1","width":6679,"height":1703,"cuts":[59.894,55.776,56.323,56.53]},{"key":"bridge/2","width":6679,"height":1541,"cuts":[60.865,55.776,58.15,57.71]},{"key":"bridge/3","width":6679,"height":1435,"cuts":[60.435,54.636,58.15,57.495]},{"key":"bridge/4","width":6679,"height":1713,"cuts":[60.865,57.606,57.387,59.557]},{"key":"bridge/5","width":6679,"height":1672,"cuts":[58.356,54.636,54.636,57.68]},{"key":"bridge/6","width":6679,"height":1653,"cuts":[59.894,55.776,56.323,56.53]},{"key":"bridge/7","width":6679,"height":1854,"cuts":[59.736,56.916,57.087,60.102]},{"key":"bridge/8","width":6679,"height":1653,"cuts":[59.894,55.776,54.636,57.68]},{"key":"bridge/9","width":6679,"height":1653,"cuts":[59.894,53.608,54.636,57.68]}];
const bridgeStudies=[
 ['A','分解十度','左手从低音走到十度，再折回中间。听第 1、2 小节，低音从 D 下到 C♯ 时，最高处的 A 留了下来。'],
 ['B','跳音短答','低音落下，短和弦隔一会儿才回话。第 4 小节上方的长音结束时，左手先接一句，句尾又空出半拍。'],
 ['C','持续低音','前六小节反复回到低音 D，上方和弦继续换。到第 7 小节，低音终于离开 D，转向 E 和 A。'],
 ['D','低音对唱','第一句右手往高处去，低声部从 D 一路下到 F♯。第 4 小节右手停住后，听左手如何用两个短音接回上方。'],
 ['E','横向重音','把六个八分音符分别分成两组和三组。左手在第 1、3、5 个八分音符上落下，右手保留原来的两大拍。第 7 小节两手重新靠拢。'],
 ['F','长线分解','前两小节左手冲到高点又折回。第 3 小节把最高音推迟，让两手在第二大拍里一起抵达高处。末小节只走半程，给收尾留一点时间。'],
 ['G','六度回应','左手先交代低音，再用成对的音接唱。第 5 小节上方的主旋律回落，下面的六度也随它折返。注意两条线是否太近。'],
 ['H','低八度与切分','前三小节低八度逐级下移。第 3 小节把和弦提早到第二大拍之前，越过拍点再松开。可以和 B 的跳音比较同一处。'],
 ['Ⅰ','直接切换','前四小节用 B 的短答，后四小节用 F 的连续分解。第 4 小节最后的空隙把第 5 小节的低音单独衬出来。'],
 ['Ⅱ','提前铺垫','第 3 小节末尾先放入两个十六分音符。第 4 小节保留短和弦，随后让单音向下走，接到第 5 小节的低音 G。']
];
function bridgeLab(){
 main.innerHTML=`<div class="bridge-lab">
 <a href="#note-45" class="back">← 学习记录 45</a>
 ${intro('PIANO STUDY / 01','过桥','原创八小节 · D 大调 · 6/8 拍。右手旋律不变，换一种左手，听同一句话怎样改变语气。')}
 <div class="bridge-choices" aria-label="伴奏版本">${bridgeStudies.map(([no,title],i)=>`<button type="button" data-take="${i}" aria-pressed="false"><b>${no}</b>${title}</button>`).join('')}</div>
 <section class="clip bridge-panel">
 <div class="bridge-head"><h2></h2><p></p></div>
 <div class="controls"><audio controls preload="metadata" aria-label="过桥钢琴习作"></audio><button class="repeat" aria-pressed="false">循环</button></div>
 <div class="bridge-jump"><button data-jump="0">从头听</button><button data-jump="2">从第 3 小节听</button><span>切换版本保留播放位置</span></div>
 <div class="bridge-paper"></div>
 <div class="credit"><span>钢琴采样回放 · 原创练习</span><a download class="bridge-midi">MIDI ↓</a><a download class="bridge-xml">MusicXML ↓</a></div>
 <small role="status"></small>
 </section>
 <div class="bridge-reading"><h2>只改两小节，听接缝</h2><p>先选「直接切换」，点「从第 3 小节听」。接着用「提前铺垫」从同一处再听一次。两版第 1–2 和第 5–8 小节都相同。想让第 5 小节另起一句，听前面的空隙能否让低音站稳。想让它接着上一句走，听下行音是否把你带到了这个低音。</p>
 <a href="#note-45">试写记录 ↗</a><a href="#note-46">为什么保留两版 ↗</a><a href="#style-bass">伴奏的切换时机 ↗</a></div>
 </div>`;
 const el=main.querySelector('.bridge-lab'),a=el.querySelector('audio'),panel=el.querySelector('.bridge-panel'),repeat=el.querySelector('.repeat'),msg=el.querySelector('[role=status]');
 let current=-1,follow,frame,requested=0,playing=false;
 const go=()=>a.play().catch(e=>{if(e.name!=='AbortError')msg.textContent='请使用支持 Ogg Opus 的浏览器，或下载 MIDI 试听。'});
 function at(t){return Math.max(0,Math.min(7,bridgeTimes.findLastIndex(x=>t>=x)))}
 function sync(){follow(at(a.currentTime))}
 function tick(){sync();if(!a.paused&&a.isConnected)frame=requestAnimationFrame(tick)}
 function jump(j){
  requested=bridgeTimes[j];playing=true;
  if(a.readyState){a.currentTime=requested;sync();go()}
  else{follow(j);go()}
 }
 function select(i){
  if(current===i)return;
  if(current!==-1&&a.readyState){requested=a.ended?0:a.currentTime;playing=!a.paused}
  const expanded=!!panel.querySelector('.staff-toggle[aria-expanded=true]');
  const zoomed=!!panel.querySelector('.staff-zoom[aria-pressed=true]');
  current=i;
  const [number,title,detail]=bridgeStudies[i],name='过桥 · '+number+' '+title;
  panel.querySelector('h2').textContent=number+'　'+title;
  panel.querySelector('p').textContent=detail;
  el.querySelectorAll('[data-take]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.take===i)));
  const base='assets/bridge/'+i;
  panel.querySelector('.bridge-midi').href=base+'.mid';
  panel.querySelector('.bridge-xml').href=base+'.musicxml';
  const c={name,start:1,staff:bridgeSheets[i]};
  panel.querySelector('.bridge-paper').innerHTML=staffView(c);
  follow=bindStaff(panel,c,jump);follow(at(requested));
  if(expanded)panel.querySelector('.staff-toggle').click();
  if(zoomed)panel.querySelector('.staff-zoom').click();
  cancelAnimationFrame(frame);a.pause();msg.textContent='';
  a.setAttribute('aria-label',name);
  a.src=base+'.ogg';
  a.onloadedmetadata=()=>{if(!a.isConnected)return;a.currentTime=requested;sync()};
  if(playing)go();
 }
 a.onplay=()=>{cancelAnimationFrame(frame);tick()};
 a.onpause=()=>{cancelAnimationFrame(frame);if(a.readyState)sync()};
 a.onseeked=a.onended=sync;
 a.onerror=()=>msg.textContent='音频加载失败，可以下载 MIDI 试听。';
 el.querySelectorAll('[data-take]').forEach(b=>b.onclick=()=>select(+b.dataset.take));
 el.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>jump(+b.dataset.jump));
 repeat.onclick=()=>{a.loop=!a.loop;repeat.setAttribute('aria-pressed',String(a.loop))};
 select(9);
}
