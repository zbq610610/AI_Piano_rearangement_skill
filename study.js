// 知识体系按主题组织。日志编号与主题网址均可长期引用。
const topicKeys=units.flatMap(([,ids])=>ids);
const byUnit=id=>units.find(([,ids])=>ids.includes(id))[0];
const topicLink=id=>'<a class="related" href="#study-'+id+'">'+topics[id].title+' ↗</a>';
const htmlText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let lessonSearch='',unitFilter='';
// A unit groups animated lesson links. Only the links participate in the reveal sequence.
function study(){
  main.innerHTML=intro('FOUNDATIONS / '+topicKeys.length+' CHAPTERS','知识体系','从读谱、听觉和低音开始，到古典作品里看同一个问题的不同解法。每节先讲读到的内容，再写它对改编的启发。可按顺序读，也可以直接查作品或技法。')+
  '<div class="filters"><input type="search" id="lessonSearch" aria-label="搜索知识体系" placeholder="试试 十度、半终止、巴赫、Op.10"><select aria-label="知识体系单元" id="unit"><option value="">全部单元</option>'+
  units.map(([title])=>'<option>'+title+'</option>').join('')+'</select><button id="clearLesson">重置</button></div><div id="lessonCount" class="desc" aria-live="polite"></div><div id="lessons"></div>';
  const draw=()=>{
    let count=0;
    const q=lessonSearch.toLowerCase().replace(/\s+/g,'');
    $('#lessons').innerHTML=units.map(([unit,ids],i)=>{
      if(unitFilter&&unit!==unitFilter)return '';
      const matches=ids.filter(id=>{
        const t=topics[id];
        return [unit,t.title,t.question,...t.sections.flat(),...t.refs.map(r=>r[0])].join(' ').toLowerCase().replace(/\s+/g,'').includes(q)
      });
      count+=matches.length;
      if(!matches.length)return '';
      return '<section class="unit" data-motion="group"><h2><small>'+num(i+1)+'</small>'+unit+'</h2><div>'+matches.map(id=>{
        const t=topics[id];
        return '<a href="#study-'+id+'" class="lesson"><span class="index">'+num(topicKeys.indexOf(id)+1)+'</span><div><h3>'+t.title+'</h3><p>'+t.question+'</p></div><span class="arrow">↗</span></a>'
      }).join('')+'</div></section>'
    }).join('')||blank;
    $('#lessonCount').textContent=count+' / '+topicKeys.length+' 章';
  };
  $('#lessonSearch').value=lessonSearch;$('#unit').value=unitFilter;
  $('#lessonSearch').oninput=e=>{lessonSearch=e.target.value;draw()};
  $('#unit').onchange=e=>{unitFilter=e.target.value;draw()};
  $('#clearLesson').onclick=()=>{lessonSearch=unitFilter='';study();$('#lessonSearch').focus()};draw()
}
function chapterView(id){
  const {title,question,sections,refs}=topics[id],i=topicKeys.indexOf(id);
  const neighbor=(j,d)=>topicKeys[j]?'<a href="#study-'+topicKeys[j]+'">'+d+'<br>'+topics[topicKeys[j]].title+'</a>':'<a href="#study">知识体系目录</a>';
  const logLinks=notes.map((n,j)=>n[7]?.includes(id)?'<a class="related" href="#note-'+(j+1)+'">手记 '+num(j+1)+' · '+n[2]+' ↗</a>':'').join('');
  main.innerHTML='<article class="sheet chapter"><a class="back" href="#study">← 知识体系目录</a><div class="eyebrow">'+num(i+1)+' / '+byUnit(id)+'</div><h1>'+title+'</h1><p class="question">'+question+'</p>'+
  sections.map(([h,body,use],j)=>'<section><h2><span>'+num(j+1)+'</span>'+h+'</h2><p>'+body+'</p><p class="take"><strong>读谱笔记</strong>'+use+'</p></section>').join('')+
  '<h2>本章参考</h2><p class="refIntro">教材章节、研究与作品导读。上面的读谱笔记是本项目的理解，实际效果还要通过演奏和试听判断。</p>'+
  refs.map(([name,url],j)=>'<a class="book" target="_blank" rel="noopener noreferrer" href="'+htmlText(url)+'"><span class="mono">'+num(j+1)+'</span><span>'+htmlText(name)+'</span><small>'+new URL(url).hostname+'</small>↗</a>').join('')+
  (logLinks?'<h2>相关记录</h2>'+logLinks:'')+
  '<div class="next">'+neighbor(i-1,'← 上一章')+neighbor(i+1,'下一章 →')+'</div></article>'
}
function earTable(){
  const names='C C♯ D E♭ E F F♯ G A♭ A B♭ B'.split(' ');
  const format=([low,kind,root,inv])=>[names[low%12]+(Math.floor(low/12)-1),names[root]+(kind==='M'?' 大':' 小'),['原位','一转','二转'][inv]].join(' · ');
  const answer=(a,k)=>'<td class="'+(a.every((v,i)=>v===k[i])?'match':'')+'">'+format(a)+'</td>';
  return '<details class="ear"><summary>展开逐题核对 · 16 题</summary><p>各栏依次为最低音、根音与三和弦性质、转位。音名按十二平均律键位统一显示，同音异名合并。第 2 题复听保留了互相矛盾的原始判断。</p><div tabindex="0" role="region" aria-label="听辨记录，可横向滚动"><table><caption>前八题为较低音区，后八题为较高音区</caption><thead><tr><th>题号</th><th>首答</th><th>复听</th><th>题底</th></tr></thead><tbody>'+
    earLog.map(([k,a,b],i)=>'<tr><th scope="row">'+num(i+1)+'</th>'+answer(a,k)+answer(b,k)+'<td>'+format(k)+'</td></tr>').join('')+'</tbody></table></div></details>'
}
function noteExtras(i){
  const links=notes[i][7]||[];
  return (i===30?earTable():'')+(links.length?'<aside class="more"><h2>延伸阅读</h2>'+links.map(topicLink).join('')+'</aside>':'');
}
