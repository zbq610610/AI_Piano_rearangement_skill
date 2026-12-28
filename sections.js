// 一篇研究可以关联多条历史手记。编号与手记链接保持一致。
const cases=[
 {id:'bass',tag:'伴奏',name:'同一段旋律，左手何时换一种弹法？',pieces:'This game · Only my railgun · One Last Kiss',logs:[4,8,9,44,47,48],topics:['pulse','junctions'],sections:[
 ['从 N 段的第五小节听起','《This game》的 N 段开头，左手等了一下才进入，几个单音向上走，停在长音上。第五小节起，左手把和弦一下一下重新弹出来。右手还在唱长音，下面已经有了连续的脚步。第八小节再看低音，原本反复落在同一处的重心也开始移动。','读谱观察','先改变发音的频率，再改变低音走向。两次变化隔着几小节，因而能听出蓄势的过程。'],
 ['到 Q 段，先听低音落在哪里','Q 段起头，右手高处的重音之后很快落回中间。左手先给一个低八度，再跳上去接切分和弦。等到标出 fff，右手用厚和弦与八度托住旋律，左手换成横跨多个音区的连续分解。','对照','把 Q 段的分解和弦提前放进 N 段，原先从单音到和弦脉搏的变化就被抹掉了。'],
 ['低音写两拍，上方再弹两次','《Only my railgun》完整版第 9–10 小节的左手可以分两遍读。先沿着符干朝下的低八度走，每两拍换一次支点。再看符干朝上的一层，开头空半拍，单音引出双音，回到同一个单音，再弹一次双音。第一个双音从第一拍末尾跨过第二拍，第二个双音在第二拍后半落下。','回看第 38–41 小节','前两小节沿用这种交替。到第 40 小节，低音继续按两拍划分，上层改画出一条上行再折返的线。先记住低音与双音如何分工，才听得出这里换掉了什么。'],
 ['也有值得保留的重复','按 Animenz 对《One Last Kiss》的说明，背景里反复出现的合成器节奏本身就很重要。两个节奏重叠时，调整各层的轻重就能让注意力转移。','旧稿复盘','下次遇到“左手太重复”，先单听重音。若重复正好维持律动，可以让内声改变去向。若一句已经转弯，低音却仍原地踏步，再改伴奏。']
 ]},
 {id:'voicing',tag:'和声',name:'换和弦与换排列，听感差在哪里？',pieces:'偶像 · This game · One Last Kiss',logs:[7,11,26],topics:['voicing','harmony'],sections:[
 ['先把低音单独读一遍','《偶像》的改编说明里，Animenz 提到第一段说唱有一处改用了 Am、C、F、E。只看根音，开头从 A 跳到 C，收尾从 F 向 E 靠拢。另一个被他拿回来用的材料，根音从 A 逐个半音下行到 F♯。','改编者自述与分析','两种进行的推动方式不同。前者把半音的牵引留到末尾，后者让每一步都带这种牵引。这里说的是根音走向，实际最低音还要核对转位。'],
 ['和弦究竟落在哪一个字上','翻到《This game》C 段后半的 ff，右手在旋律重音处加入中间的音，随后又展开成八度。左手在低八度与中音区和弦之间跳动。连续追着最高音读，能看出厚度只在部分音上增加。','读谱观察','先圈出重音，再把其余位置的内音临时遮掉。留意哪里失去了和声的方向，哪里反而更容易唱。'],
 ['把和弦拆开再接起来','《One Last Kiss》的自述提到，叠加太多音容易盖住节奏。回到自己的第一稿，我又遇到另一个极端。分解音已经交代和声，关键位置却听不见一次明确的合奏。','待验证的写法','低音已经交代根音时，试着让右手保留共同音，把变化留给三音或七音。若省去重复根音使重音变薄，再比较保留八度的版本。']
 ]},
 {id:'voices',tag:'声部',name:'快音群越过旋律时，谁还在唱？',pieces:'This game · My Dearest · ninelie',logs:[6,9,22,24,44],topics:['inner','transfer'],sections:[
 ['谱表和手的分工可以分开','《This game》G 段后半，低音谱表上一条上行快线冲到高处，谱面用 r.h. 标出右手接走的音。再看 P 段之后的 l.h.，左手也会到高音谱表接内层音。','读谱观察','用一根手指沿着快线追踪，另一根只点唱句的长音。快线穿过两手时，唱句要听得出自己的重拍。'],
 ['手忙，听感可以很轻','《My Dearest》十周年版的 maDwaZz 转谱中，第 81 小节两手活动频繁，标记却是 mp。第 114 小节标着 ff，低八度之后反而留了空隙。力度标记据转谱，不能直接等同于现场每个音的响度。','读谱方法','把谱面按旋律、和声支点、低音脉搏、装饰分别读一次。问问哪层需要延续，哪层只要一次清楚的起音。'],
 ['用旧稿检验交接','《ninelie》Arc 第 29–34 小节把切分动机从上方移向中间，再交给左手。去试听室时，先只跟唱这条线。第二遍把注意力交给高处的回答，听它是否遮住接唱。','来源说明','这版改写时已经读过同曲参考谱，选段用于检查声部清晰度。独立构思能力要留给未见过同曲改编的新作品检验。']
 ]},
 {id:'etude',tag:'古典技巧',name:'同样是说唱，为什么一次跑动，一次只留鼓点？',pieces:'偶像 · IRIS OUT',logs:[10,11,16],topics:['etude','touch'],sections:[
 ['先看两段说唱各自需要什么','按 Animenz 的自述，《偶像》第一段说唱先用交替的小调音阶，随后展开为琶音。到了第二段，鼓点本身站到前面，旋律暂时退开。前一次需要连续咬字的冲劲，后一次要让人等着副歌进入。','比较','两处都可以保留重音和停顿。决定是否填入音高的，是听者接下来应该跟着哪一条线走。'],
 ['一只手里的两种发音','《IRIS OUT》约 1:00，改编者提到肖邦练习曲 Op.10 No.2。右手的一部分手指负责和弦，另一部分让半音线穿行。把注意力放在和弦重音上，快线经过时仍能辨出原先的切分。','技巧的作用','只剩半音线，切分容易变模糊。只剩和弦，又丢了连续推进的内声。两层同时成立，才值得承担这份难度。'],
 ['自己的引子选择了另一条路','《きゅうくらりん》的开头只有鼓点。第 12 版借用第 51 小节的内声，让它在第一小节先露面，第二小节的材料来自第 63 小节。','旧稿复盘','这次试的是改变材料出场顺序。听众能否在后面认出开头，仍待复听。']
 ]},
 {id:'arc',tag:'曲式',name:'强段可以来得早，第二次靠什么回来？',pieces:'Call of Silence · Secret Base · 人生的旋转木马',logs:[3,4,15,21,27],topics:['returns','peak'],sections:[
 ['两次抵达，中间多走了一段路','据改编者自述，《Call of Silence》在 1:47 让低音和高处的点缀同时展开。到 3:21，原本可以让同一主题再现，他却插入了另一段材料。快音的持续累积把回归推到 3:55。','听的顺序','第一次留意低音何时出现，第二次留意新段落怎样把耳朵带回旧主题。同一主题因此有两种不同的入口。'],
 ['抽掉低音也有不同的长度','《Secret Base》第一遍副歌暂时避开低音，3:19 又出现独留右手的片刻，直到 4:03 才放出深低音。《人生的旋转木马》则让开头的材料在终曲之前回来，把先前不同情绪的变奏重新串起。','比较','一种让听者等待某个音区，一种让听者认出久别的材料。两者都给回归设置了可听见的线索。'],
 ['强段之后也要写下去','《きゅうくらりん》第 11 版恢复了首副歌的低八度。《ninelie》早稿的问题在另一头，高潮刚到两小节就结束，前后也缺少连接。','旧稿复盘','在试听室听前一首的结尾。第 185 小节的合奏过去以后，第 187 小节怎样回轻？这段能检查退出的过程，整首的起落还要连着前文听。']
 ]},
 {id:'railgun',tag:'伴奏',name:'《Only my railgun》的左手，在哪半小节换了写法？',pieces:'Animenz 完整版 · 双音伴奏的小节索引 · 对照《This game》2021 版',logs:[47,48],topics:['pulse','voicing','junctions','returns'],
 refs:["https://research.birmingham.ac.uk/en/publications/effects-of-polyphonic-context-instrumentation-and-metrical-locati/","https://pubmed.ncbi.nlm.nih.gov/24982142/"],
 locations:[
 ['9–18','9–10、13–14、17–18','12','第 11 小节先改走单线，第 15 小节把双音加厚。'],
 ['38–52','38–39、42–43、46–47、50–51','41、49','对照第 40 与 48 小节。两次换成流动的线条，下一小节都只拿回前两拍。'],
 ['83–93','83–84、87–88、91–92','86','第 83 小节从连续跑动转到双音。第 93 小节又让左手在右手长和弦下跑开。'],
 ['132–142','132–133、136–137、140–141','139','第 134 小节加厚，第 135 小节跑开。到第 138–139 小节又见先离开、再短暂回来的写法。']
 ],
 sections:[
 ['第 9–14 小节，最有意思的是第 12 小节','第 9、10 小节是两拍一组的低八度和双音。到第 11 小节，右手拉长，左手上方也跟着改口，一串单音升上去再折回来。第 12 小节前两拍恢复双音，后两拍又让单音接话。第 13、14 小节才完整回来。','再看第 38–43 小节','对应的转折出现在第 40、41 小节。这样读，半小节的回归既能提醒人前面在怎么走，也给句尾留了一次回答的机会。'],
 ['五次起音里，两次双音的作用不同','把第 9 小节前两拍分成八格，第一格算 1。左手起音在第 1、3、4、6、7 格。第 4 格的双音提前进入，越过第 5 格的正拍。第 7 格的双音落在后半拍，到下一拍就让开。两次听上去都偏离正拍，只有前一次越过了下一拍。','换个听法','只抓低八度和两次双音，到下一组开头的间距就是 3＋3＋2。中间还有两次单音，把低处和高处串起来。这是按音响厚度提取的一层节奏，谱上没有要求把三处一律弹成重音。'],
 ['第 6 格，右手休止，左手只补一个音','第 9 小节开头，低八度与两次双音都能在右手找到同时起音的位置。第二拍刚过去，右手短暂休止。偏偏这时，左手回到低处重弹单音。下一次双音落下，两手又碰在一起。','我的理解','这里的空隙只留给右手换气。假如只读上下两层最重的几个音，就会漏掉这一刻的分工。'],
 ['看起来很厚，左手却只用了两种音名','第 9 小节左手围绕升 G 与升 D，第 10 小节换成 E 与 B。把上方双音单独拿出来看，它们相隔四度。把最低音放回来，得到的是低音、五度和八度。左手没有给出决定大小调色彩的三音。','与第 15、52、134 小节对照','这里上方改为三音同时发声，低处与高处来回的动作仍可辨认。双音加厚会改变和声的分量，即使敲击的时机依旧熟悉。至于第三个音起什么作用，还要逐个和弦看。'],
 ['二分音符能不能一直按着？','第 9、38 小节的低八度都按两拍记。半拍后，朝上的符干又落到刚才那个八度的上方琴键。要在同一键上重新发音，就得让琴键先回升。','记谱与演奏','两拍写出了低音声部的延续。最低键可以继续按，上方键需要重弹，余响还会受踏板影响。仅凭这两个符干，不能确定演奏者何时换踏板。'],
 ['第 75 与 83 小节，同样十六个符头','第 75 小节左手连续十六分音符，每个时刻只弹一个音。第 83 小节标出 f，左手每两拍有一个八度、两个单音、两组双音。每组八个符头，分五次落键。一小节仍有十六个符头，起音时刻却从十六个变成十个。','回看渐强时消失的声部','几根手指一起落下，可以让节奏更鲜明。这和直接删掉一条正在发展的内声有不同后果。第 83 小节的右手音区也变了，不能把力度变化单独归给左手。'],
 ['为何让人觉得整段都在重复？','按第 9 小节的双音写法统计，全曲有 26 个完整小节，分成 13 对。每一对之后都有变化。若把三音和弦的变体也算进去，节奏延续得更久。更关键的是，第 11–12、40–41、48–49、85–86、138–139 小节连离开再回来的位置都很像。','对重复感的解释','我认为反复出现的还有整句话的安排。熟悉这首曲子以后，甚至可以预期左手将在什么时候变成单线。局部变化很细，整句依然可能让人觉得太好猜。'],
 ['对照《This game》，同样的跳跃能留出多久的空隙？','C 段的 ff 处，低八度落下后，左手等了一会才用短单音引出跨拍的和弦。G 段起头，从低处走向切分和弦的路上多了几次起音。Q 段前几小节还听得出低八度和上方和弦的应答，到了 fff，左手展开成长线，右手托住厚重的旋律。','两首曲子的强奏','《Only my railgun》第 83 小节把分散的起音合在一起。《This game》Q 段却把和弦展开，让低音到高音之间的路也被听见。两种方向都能把音乐推向强处。'],
 ['听觉研究能解释到哪里','Witek 等人的鼓组实验发现，切分的稳定感会随同时发声的层次、乐器、拍位和音乐训练而变。Hove 等人让高低音同时等时出现，偶尔把其中一个提前 50 毫秒，发现跟拍更受低声部影响。','证据范围','这两项研究提醒我分开看最低音的时机和双手重合的位置。实验用的是鼓组或简化音列，不能据此断言钢琴家刻意突出哪一个音。下方资料链接指向论文摘要。']
 ]}
];
function caseLocations(c){
 if(!c.locations)return '';
 return '<h2>按小节查找</h2><p>按谱面编号，每处只计一次。每两拍看一组。低八度之后有两次单音引出双音，两组都符合才计入整小节。只看这种组合，不要求音高、连线和重音记号完全相同。上方改为三音和弦的变体另看。</p>'+
 c.locations.map(([span,full,half,remark])=>`<details class="ear"><summary>第 ${span} 小节</summary><div><p><b>整小节</b>　${full}</p><p><b>仅前两拍</b>　${half}</p><p>${remark}</p></div></details>`).join('');
}
function caseReferences(c){
 if(!c.refs)return '';
 return '<h2>延伸阅读</h2>'+c.refs.map(url=>{
  const [label]=reading.find(r=>r[1]===url)||[new URL(url).hostname];
  return `<a class="related" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
 }).join('');
}
function styleIndex(){
 main.innerHTML=intro('ANIMENZ / STYLE STUDIES','风格研究','同一个改编问题，放进几首作品里比较。每篇都区分改编者自述、谱面观察和自己的试写。')+
 cases.map((c,i)=>`<a class="row case-row" href="#style-${c.id}"><span class="index">${num(i+1)}</span><div><h3>${c.name}</h3><p>${c.pieces}</p></div><span class="tag">${c.tag}</span><span class="arrow">↗</span></a>`).join('');
}
function caseView(id){
 const i=cases.findIndex(c=>c.id===id), c=cases[i],next=cases[i+1];
 main.innerHTML=`<article class="sheet chapter"><a class="back" href="#style">← 风格研究</a><div class="eyebrow">${num(i+1)} / ${c.tag}</div><h1>${c.name}</h1><p class="question">${c.pieces}</p>`+
 c.sections.map(([title,desc,label,note],j)=>`<section><h2><span>${num(j+1)}</span>${title}</h2><p>${desc}</p><p class="take"><strong>${label}</strong>${note}</p>${j===0?caseLocations(c):''}</section>`).join('')+
 caseReferences(c)+'<aside class="more"><h2>相关知识与记录</h2>'+
 (id==='bass'?'<a class="related" href="#style-railgun">继续读《Only my railgun》左手专题与小节索引 ↗</a>':'')+c.topics.map(topicLink).join('')+c.logs.map(n=>`<a class="related" href="#note-${n}">${num(n)} · ${notes[n-1][2]} ↗</a>`).join('')+
 (clips.some(x=>x.study===id)?'<a class="related" href="#studio">试听相关改编选段 ↗</a>':'')+'</aside><div class="next"><a href="#style">← 全部研究</a>'+
 (next?`<a href="#style-${next.id}">下一篇 →<br>${next.name}</a>`:'<a href="#studio">去试听室 →</a>')+'</div></article>';
}
function caseLinks(n){
 const links=cases.filter(c=>c.logs.includes(n)).map(c=>`<a class="related" href="#style-${c.id}">${c.name} ↗</a>`);
 if(n===44||clips.some(c=>c.logs.includes(n)))links.push('<a class="related" href="#studio">试听钢琴改编选段 ↗</a>');
 return links.length?'<aside class="more"><h2>延伸研究</h2>'+links.join('')+'</aside>':'';
}

// times 包括末尾余响。波形根据选段录音分段取峰值。
const clips=[
 {name:'きゅうくらりん',version:'Piano 12',file:'kyu-excerpt.ogg',staff:{key:'kyu',width:5935,height:1951,cuts:[54.869,54.07,62.281]},start:183,study:'arc',logs:[15,16],
  title:'合奏之后，怎样收尾',detail:'第 184 小节左手向上走，下一小节双手合在一起。再听第 187 小节，声音回轻，最后一个和弦留出余响。',credit:'取自第 12 版。这个结尾沿用第 11 版的写法。',
  ...{"times":[0,1.08984,2.18967,3.34644,4.59218,6.00451,8.9614],"peaks":[83,79,80,75,81,81,80,70,83,88,81,83,79,85,85,76,70,88,88,85,85,75,81,77,87,81,75,72,75,72,90,89,79,78,73,92,86,78,78,87,89,84,93,84,91,81,89,88,81,84,77,82,78,90,96,89,89,87,89,90,81,93,90,85,73,68,80,74,78,82,73,56,41,54,68,61,58,54,49,51,49,46,51,51,58,60,55,52,49,43,61,62,54,52,53,46,49,50,46,40,39,34,34,29,25,25,25,22,20,18,13,10,6,5,3,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},
 {name:'ninelie',version:'Arc',file:'arc-excerpt.ogg',staff:{key:'arc',width:6528,height:1725,cuts:[57.687,51.399,50.629]},start:29,study:'voices',logs:[18,22],
  title:'切分动机换到左手',detail:'先听高处的四个音，再到中声部找它们。左手接唱以后，右手的回答渐渐拉长。还能跟唱原来那条线吗？',credit:'这版参考过 Animenz 的同曲钢琴谱，选段用于复盘声部交接。',
  ...{"times":[0,2.8571,5.7487,8.6403,11.4974,14.3209,17.0796],"peaks":[88,72,61,54,72,69,72,66,59,72,59,51,74,69,58,67,69,68,68,54,46,60,59,53,80,74,65,60,63,61,72,64,46,59,57,47,74,69,53,56,53,57,64,59,59,53,53,53,85,87,82,71,67,82,77,77,65,61,62,59,80,70,66,56,49,96,83,77,77,69,59,55,70,88,93,83,76,81,76,70,68,64,64,60,64,78,69,60,62,88,85,84,77,73,71,59,55,84,91,75,75,78,76,70,62,85,75,78,77,74,63,58,64,81,81,75,66,82,84,68,77,92,88,92,78,89,80,72,63,60,61,57,79,75,70,75,62,64,64,75,76,87,87,69]}}
];
function stopExcerpts(){
 document.querySelectorAll('.clip audio').forEach(a=>a.pause());
}
// 每行两个小节。分界按谱面实际小节线的位置记录，与音频时长比例无关。
function staffView(c){
 const rows=c.staff.cuts.map((cut,r)=>{
  const first=c.start+2*r;
  return `<div class="staff-pair"${r?' hidden':''}>
   <img src="assets/${c.staff.key}-staff-${r}.svg" width="${c.staff.width}" height="${c.staff.height}" alt="${c.name} 钢琴双谱表，第 ${first}–${first+1} 小节">
   <div class="staff-hits" style="grid-template-columns:${cut}% 1fr">${[first,first+1].map(n=>`<button type="button" aria-label="从第 ${n} 小节试听"><span>${n}</span></button>`).join('')}</div></div>`;
 }).join('');
 return `<div class="clip-score"><div class="staff-tools"><strong>五线谱</strong><span class="staff-position"></span>
  <button type="button" class="staff-zoom" aria-pressed="false">放大</button>
  <button type="button" class="staff-toggle" aria-expanded="false" aria-controls="staff-${c.staff.key}">查看全段</button></div>
  <div class="staff-paper" id="staff-${c.staff.key}">${rows}</div></div>`;
}
function bindStaff(el,c,playFrom){
 const toggle=el.querySelector('.staff-toggle'),label=el.querySelector('.staff-position');
 const rows=el.querySelectorAll('.staff-pair'),bars=el.querySelectorAll('.staff-hits button');
 const paper=el.querySelector('.staff-paper'),zoom=el.querySelector('.staff-zoom');
 let all=false,index=0;
 function pan(){
  if(!paper.classList.contains('zoomed'))return;
  const b=bars[index],offset=b.getBoundingClientRect().left-paper.getBoundingClientRect().left;
  if(offset<0||offset+b.offsetWidth>paper.clientWidth)paper.scrollLeft=index%2?paper.scrollWidth:0;
 }
 zoom.onclick=()=>{
  const on=paper.classList.toggle('zoomed');
  zoom.setAttribute('aria-pressed',String(on));
  zoom.textContent=on?'还原':'放大';
  if(on)pan();else paper.scrollLeft=0;
 };
 function display(){
  rows.forEach((row,r)=>row.hidden=!all&&r!==Math.floor(index/2));
  label.textContent='第 '+(c.start+index)+' 小节';
  pan();
  bars.forEach((bar,j)=>{
   if(j===index)bar.setAttribute('aria-current','true');
   else bar.removeAttribute('aria-current');
  });
 }
 toggle.onclick=()=>{
  all=!all;
  toggle.setAttribute('aria-expanded',String(all));
  toggle.textContent=all?'跟随播放':'查看全段';
  display();
 };
 bars.forEach((bar,j)=>bar.onclick=()=>playFrom(j));
 display();
 return j=>{if(index!==j){index=j;display()}};
}
function studio(){
 main.innerHTML=intro('LISTENING ROOM / PIANO SOLO','试听室','从两首钢琴改编习作里各选六小节。点击谱面或波形，从任一小节听起。播放时谱面会自动换行。')+
 clips.map((c,i)=>{
  const duration=c.times.at(-1),bounds=c.times.slice(0,-1);
  const wave=bounds.map((t,j)=>{
    const end=c.times[j+1],peaks=c.peaks.slice(Math.round(t/duration*c.peaks.length),Math.round(end/duration*c.peaks.length));
    const bars=peaks.map((h,k)=>`M${k*4+2} ${50-h/2}v${h}`).join('');
    return `<button type="button" aria-label="从第 ${c.start+j} 小节播放" style="flex:${end-t}"><svg aria-hidden="true" viewBox="0 0 ${peaks.length*4} 100" preserveAspectRatio="none"><path d="${bars}" stroke="currentColor" stroke-width="2.3"/></svg><span>${c.start+j}</span></button>`;
  }).join('');
  return `<section class="clip" aria-labelledby="work${i}"><div class="clip-note"><div class="eyebrow">${num(i+1)} / ${c.version}　·　第 ${c.start}–${c.start+bounds.length-1} 小节</div><h2 id="work${i}">${c.name}</h2><h3>${c.title}</h3><p>${c.detail}</p></div>
   <div class="player"><div class="wave">${wave}<i></i></div>
   <div class="controls"><audio aria-label="${c.name} 钢琴节选" controls preload="metadata" src="assets/${c.file}"></audio><button type="button" class="repeat" aria-pressed="false">循环</button></div><small role="status"></small></div>
   ${staffView(c)}
   <div class="credit"><span>${c.credit}</span><a href="#style-${c.study}">风格研究 ↗</a>${c.logs.map(n=>`<a href="#note-${n}">记录 ${num(n)} ↗</a>`).join('')}</div></section>`
 }).join('');
 document.querySelectorAll('.clip').forEach((el,i)=>{
   const a=el.querySelector('audio'),loop=el.querySelector('.repeat'),cursor=el.querySelector('.wave i'),msg=el.querySelector('small'),buttons=el.querySelectorAll('.wave button'),times=clips[i].times;
   const follow=bindStaff(el,clips[i],playFrom);
   let tick;
   function sync(){
    const t=a.currentTime;
    cursor.style.left=Math.min(100,100*t/times.at(-1))+'%';
    const now=Math.min(times.length-2,times.findLastIndex(start=>t>=start));
    buttons.forEach((b,j)=>b.classList.toggle('current',!a.ended&&j===now));
    follow(now);
   }
   function run(){sync();if(!a.paused&&a.isConnected)tick=requestAnimationFrame(run)}
   a.onplay=()=>{
    if(!a.isConnected||a.paused)return;
    document.querySelectorAll('.clip audio').forEach(other=>{if(other!==a)other.pause()});
    cancelAnimationFrame(tick);run();
   };
   a.onpause=()=>{cancelAnimationFrame(tick);sync()};
   a.onseeked=a.onended=sync;
   a.onerror=()=>msg.textContent='音频加载失败，请刷新或使用支持 Ogg Opus 的浏览器。';
   loop.onclick=()=>{a.loop=!a.loop;loop.setAttribute('aria-pressed',String(a.loop))};
   function playFrom(j){
    a.currentTime=times[j];sync();
    a.play().catch(e=>{if(e.name!=='AbortError')msg.textContent='请使用音频控制条播放，或检查浏览器是否支持 Ogg Opus。'});
   }
   buttons.forEach((b,j)=>b.onclick=()=>playFrom(j));
 });
}
