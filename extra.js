// Words, Learn, Journal and Crossword tabs. A is the app: {esc,L,say,today,st,save,go,verbs,bare}
const Extra=A=>{
const $=i=>document.getElementById(i),{esc,L}=A;
let db=null;
const load=(k,d)=>{try{return{...d,...JSON.parse(localStorage.getItem(k)||'{}')}}catch(e){return d}};
const keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const plain=v=>JSON.parse(JSON.stringify(v));
// One small record kept on this device and in the private database; the newest copy wins.
function record(name,init,changed){const key='shoresh-'+name,o={v:load(key,{t:0,...init}),ready:false};let doc,tm;
  const push=()=>{clearTimeout(tm);if(o.ready)tm=setTimeout(()=>doc.set(plain(o.v)).catch(()=>{}),1200)};
  o.save=()=>{o.v.t=Date.now();keep(key,o.v);push()};
  o.connect=async(n=0)=>{doc=db.doc('state/'+name);try{const s=await doc.get();if(s.metadata?.fromCache)throw 0;const r=s.exists?plain(s.data()):null;
    if(r&&r.t>o.v.t){o.v={...init,...r};keep(key,o.v);changed()}o.ready=true;if(o.v.t&&(!r||r.t<o.v.t))push()}catch(e){if(n<5)setTimeout(()=>o.connect(n+1),4000)}};
  return o}

/* ================= Hebrew keyboard ================= */
const ROWS=['קראטופ','שדגכעיחל','זסבהנמצת'],ENDS='ץףךןם';
const kb=(ends)=>`<div class="kb" dir="ltr">${[...ROWS,...(ends?[ENDS]:[])].map((r,i,a)=>`<div>${[...r].map(c=>`<button data-key="${c}" lang="he-IL">${c}</button>`).join('')}${i==2?`<button data-key="del" class="wide" aria-label="Delete">⌫</button>`:''}${ends&&i==3?`<button data-key=" " class="wide">${'רווח'}</button><button data-key="," >,</button><button data-key=".">.</button><button data-key="?">?</button>`:''}</div>`).join('')}</div>`;
const LAT={e:'ק',r:'ר',t:'א',y:'ט',u:'ו',i:'ן',o:'ם',p:'פ',a:'ש',s:'ד',d:'ג',f:'כ',g:'ע',h:'י',j:'ח',k:'ל',l:'ך',';':'ף',z:'ז',x:'ס',c:'ב',v:'ה',b:'נ',n:'מ',m:'צ',',':'ת','.':'ץ'};
const NORM={'ם':'מ','ן':'נ','ך':'כ','ף':'פ','ץ':'צ'},norm=s=>[...s.replace(/[ ']/g,'')].map(c=>NORM[c]||c).join('');

/* ================= Learn ================= */
const learn=record('learn',{srs:{},days:{},set:0},()=>{if(open=='learn')drawLearn()});
let open='',L1=null; // L1: the running step {step,items,i,show,...}
const g=()=>A.st().p.me=='f'?1:0;
const pick=s=>s.replace(/\{([^|}]*)\|([^}]*)\}/g,(m,a,b)=>g()?b:a);
const sent=id=>{const[a,b]=id.split('-');const x=SETS[a].s[b];return{id,he:pick(x[0]),tr:pick(x[1]),en:x[2]}};
const STEPS=[['listen','Listen and repeat','להקשיב ולחזור','Hear each sentence and copy the sound and rhythm out loud, right on top of the voice.'],
['recall','Say it from memory','לומר מהזיכרון','See the English, say the Hebrew, then check. The effort of remembering is what makes it stick.'],
['build','Build the sentence','לבנות את המשפט','Put the Hebrew words in order, so you learn how sentences fit together.'],
['write','Write your own','לכתוב בעצמך','Use what you practised in two or three lines about your own life.']];
const doneToday=()=>learn.v.days[A.today()]||[];
function tick(s){const d=A.today(),a=learn.v.days[d]||(learn.v.days[d]=[]);if(!a.includes(s))a.push(s);learn.save()}
function streak(){let d=A.today(),n=0;if(!learn.v.days[d]?.length)d--;while(learn.v.days[d]?.length){n++;d--}return n}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function startStep(step){const n=learn.v.set,mine=SETS[n].s.map((_,i)=>n+'-'+i);
  if(step=='write'){L1=null;tick('write');const s=SETS[n];return newNote(`${s.en} / ${s.he}`,'')}
  let items=mine;
  if(step=='recall'){const d=A.today();items=[...Object.keys(learn.v.srs).filter(k=>learn.v.srs[k][1]<=d&&!mine.includes(k)).slice(0,8),...mine]}
  L1={step,items:step=='listen'?items:shuffle(items),i:0,show:0};tiles();drawLearn();if(step=='listen')A.say(sent(items[0]).he)}
function tiles(){if(L1?.step!='build')return;const w=sent(L1.items[L1.i]).he.replace(/[.,?!]/g,'').split(' ');L1.words=w;L1.mix=shuffle(w.map((_,i)=>i));if(w.length>1&&L1.mix.every((x,i)=>x==i))L1.mix.reverse();L1.put=[];L1.ok=null}
function step(n=1){L1.i+=n;L1.show=0;if(L1.i>=L1.items.length){tick(L1.step);const next=STEPS[STEPS.findIndex(s=>s[0]==L1.step)+1];L1={end:1,next}}else{tiles();if(L1.step=='listen')A.say(sent(L1.items[L1.i]).he)}drawLearn()}
function gradeS(ok){const id=L1.items[L1.i],s=learn.v.srs[id]||[0,0];if(ok){const n=Math.min(s[0]+1,6);learn.v.srs[id]=[n,A.today()+[0,1,3,7,16,35,80][n]]}else{learn.v.srs[id]=[0,A.today()];L1.items.push(id)}learn.save();step()}
function drawLearn(){const el=$('learn'),n=learn.v.set,dn=doneToday(),me=A.st().p.me;let stage='';
  if(L1?.end)stage=`<p class="ask">${L('Well done','כל הכבוד')}</p><p>That step is finished for today.</p><div class="acts">${L1.next?`<button class="btn on" data-step="${L1.next[0]}">${L('Next','הבא')}: ${L(L1.next[1],L1.next[2])}</button>`:''}<button class="btn" data-a="quit">${L('Back to steps','חזרה לשלבים')}</button></div>`;
  else if(L1){const x=sent(L1.items[L1.i]),top=`<p>${L1.i+1} of ${L1.items.length}</p>`,ans=`<p class="ans" lang="he">${esc(x.he)}</p><p class="tr">${esc(x.tr)}</p>`,hear=`<button class="btn" data-a="hear">${L('Hear it','לשמוע')}</button>`,quit=`<button class="link" data-a="quit">${L('Back to steps','חזרה לשלבים')}</button>`;
    if(L1.step=='listen')stage=top+ans+`<p class="who">${esc(x.en)}</p><p>Listen, then say it three times.</p><div class="acts">${hear}<button class="btn on" data-a="next">${L('I said it','אמרתי')}</button></div>`+quit;
    if(L1.step=='recall')stage=top+`<p class="ask">${esc(x.en)}</p>`+(L1.show?ans+`<div class="acts"><button class="btn" data-a="no">${L('Not yet','עוד לא')}</button>${hear}<button class="btn on" data-a="yes">${L('I said it right','אמרתי נכון')}</button></div>`:`<p>Say it out loud in Hebrew, then check.</p><div class="acts"><button class="btn on" data-a="show">${L('Show answer','להראות תשובה')}</button></div>`)+quit;
    if(L1.step=='build')stage=top+`<p class="ask">${esc(x.en)}</p><div class="tiles put" dir="rtl">${L1.put.map((w,i)=>`<button data-put="${i}" lang="he">${esc(L1.words[w])}</button>`).join('')||'<span class="empty"></span>'}</div><div class="tiles" dir="rtl">${L1.mix.filter(w=>!L1.put.includes(w)).map(w=>`<button data-tile="${w}" lang="he">${esc(L1.words[w])}</button>`).join('')}</div>`+
      (L1.ok===true?`<p class="tr">${esc(x.tr)}</p><div class="acts">${hear}<button class="btn on" data-a="next">${L('Next','הבא')}</button></div>`:L1.ok===false?`<p>Not quite. Tap a word to take it back, or see the answer.</p><div class="acts"><button class="btn" data-a="solve">${L('Show answer','להראות תשובה')}</button></div>`:`<p>Tap the words in order. Hebrew runs right to left.</p>`)+quit}
  el.innerHTML=stage?`<section class="stage">${stage}</section>`:`<section class="band"><h2>${L('Today’s lesson','השיעור של היום')}</h2><p>About 20 minutes. Do the steps in order, and come back tomorrow.</p>
   <div class="steps">${STEPS.map(s=>`<button data-step="${s[0]}" class="${dn.includes(s[0])?'did':''}"><b>${L(s[1],s[2])}</b><span>${s[3]}</span><em>${dn.includes(s[0])?L('Done today','בוצע היום'):L('Start','להתחיל')}</em></button>`).join('')}</div>
   <p class="count"><strong>${streak()}</strong> ${L('days in a row','ימים ברצף')}</p></section>
   <section class="body"><div class="two"><div><h3>${L('Topic','נושא')}</h3><div class="topics">${SETS.map((s,i)=>{const k=s.s.filter((_,j)=>learn.v.srs[i+'-'+j]?.[0]>0).length;return`<button class="topic" data-set="${i}"${i==n?' aria-pressed="true"':''}><span>${L(s.en,s.he)}</span><small>${k} of ${s.s.length} remembered</small></button>`}).join('')}</div>
   <label for="lme" class="inline">${L('I speak as','אני מדבר/ת בתור')}<select id="lme"><option value="m"${me!='f'?' selected':''}>A man / גבר</option><option value="f"${me=='f'?' selected':''}>A woman / אישה</option></select></label></div>
   <div class="why"><h3>${L('Why this works','למה זה עובד')}</h3><p><b>Remembering beats rereading.</b> Pulling a sentence out of your memory strengthens it far more than looking at it again.</p><p><b>Spacing beats cramming.</b> Sentences you get right return after 1 day, then 3, 7, 16, 35 and 80. Ones you miss return right away.</p><p><b>Whole sentences beat single words.</b> You learn the grammar and the words that belong together.</p><p><b>Speaking out loud builds speaking.</b> Copying a voice trains your ear and your mouth.</p>
   <p><b>Add real Hebrew.</b> Most days, also listen to 10 minutes you can mostly follow, such as a children’s show, a slow podcast or a song you like.</p></div></div></section>`;
  if(stage)el.scrollTop=0}

/* ================= Journal ================= */
let notes={},cur=null,ncol=null,ntm={},kbOn=false,sure=0,nq='';
try{notes=JSON.parse(localStorage.getItem('shoresh-journal'))||{}}catch(e){}
const keepNotes=()=>{try{localStorage.setItem('shoresh-journal',JSON.stringify(notes))}catch(e){}};
const pushNote=id=>{clearTimeout(ntm[id]);if(ncol)ntm[id]=setTimeout(()=>ncol.doc(id).set(plain(notes[id])).then(()=>status(1),()=>status(2)),900)};
function status(s){const e=$('nstat');if(e)e.innerHTML=s==2?'Saved on this device only for now':L('Saved','נשמר')}
function touch(id){notes[id].t=Date.now();keepNotes();status(ncol?1:2);pushNote(id)}
function watchNotes(){ncol=db.collection('journal');let first=true;ncol.onSnapshot(s=>{let ch=false;const seen={};for(const d of s.docs){const r=plain(d.data());seen[d.id]=r.t;if(!notes[d.id]||r.t>notes[d.id].t){notes[d.id]=r;ch=true;
      if(d.id==cur&&open=='journal'&&!$('journal').contains(document.activeElement))drawJournal()}}
    if(ch){keepNotes();if(open=='journal')noteList()}
    if(first&&!s.metadata?.fromCache){first=false;for(const id in notes)if(!seen[id]||seen[id]<notes[id].t)pushNote(id)}},()=>{ncol=null;status(2)})}
const day=t=>new Date(t).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',year:'numeric'});
function newNote(title='',body=''){const id='n'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);notes[id]={title,body,made:Date.now(),t:Date.now()};cur=id;touch(id);A.go('journal');drawJournal();const f=$('nbody');if(f){f.focus();f.setSelectionRange(f.value.length,f.value.length)}}
const live=()=>Object.entries(notes).filter(([,n])=>!n.del).sort((a,b)=>b[1].made-a[1].made);
function noteList(){const q=nq.toLowerCase(),a=live().filter(([,n])=>!q||(n.title+' '+n.body).toLowerCase().includes(q));$('nlist').innerHTML=a.map(([id,n])=>`<button class="nrow" data-note="${id}"${id==cur?' aria-current="true"':''}><b dir="auto">${esc(n.title||n.body.split('\n')[0]||'Untitled')}</b><small>${esc(day(n.made))}</small></button>`).join('')||`<p class="note">${q?'No notes match.':'Your notes will be listed here.'}</p>`}
function drawJournal(){const el=$('journal'),n=cur&&!notes[cur]?.del?notes[cur]:null,p=PROMPTS[A.today()%PROMPTS.length];sure=0;el.classList.toggle('open',!!n);
  el.innerHTML=`<section class="nside"><div class="ntop"><button class="btn go" data-a="new">${L('New note','רשומה חדשה')}</button><input id="nq" type="search" value="${esc(nq)}" placeholder="Search notes / חיפוש" aria-label="Search notes"></div><div id="nlist"></div></section><section class="npane">${n?`
  <div class="nbar"><button class="btn nback" data-a="close">${L('Back to notes','חזרה לרשומות')}</button><button class="btn" data-a="nsay">${L('Hear it','לשמוע')}</button><button class="btn${kbOn?' on':''}" data-a="kb" aria-pressed="${kbOn}">${L('Hebrew keyboard','מקלדת עברית')}</button><button class="btn" data-a="ndel" id="ndel">${L('Delete','מחיקה')}</button></div>
  <p class="date">${esc(day(n.made))} <span id="nstat"></span></p><input id="ntitle" dir="auto" value="${esc(n.title)}" placeholder="Title / כותרת" aria-label="Title"><textarea id="nbody" dir="auto" placeholder="Write in Hebrew, English or both. / כתבו כאן" aria-label="Note">${esc(n.body)}</textarea>${kbOn?kb(1):''}`:`
  <div class="prompt"><p>${L('Today’s idea','הרעיון של היום')}</p><h2>${esc(p[0])}</h2><p class="big" lang="he">${esc(p[1])}</p><p>Start with: <span lang="he" class="st">${esc(p[2])}…</span></p><div class="acts"><button class="btn on" data-a="prompt">${L('Write about this','לכתוב על זה')}</button></div></div>`}</section>`;noteList()}
let last=null;
function type(c){const f=last&&document.contains(last)?last:$('nbody');if(!f)return;let a=f.selectionStart,b=f.selectionEnd;if(c=='del'){if(a==b&&a>0)a--;c=''}f.setRangeText(c,a,b,'end');f.dispatchEvent(new Event('input',{bubbles:true}));f.focus()}

/* ================= Crossword ================= */
const N=17,cw=record('crossword',{level:'easy',p:{},wins:0},()=>{if(open=='crossword')drawCross()});
let at=null,dir=0,wrong={},gridAt={}; // dir 0 across (right to left), 1 down
// each level keeps its own puzzle, so changing level never loses work
const P=()=>cw.v.p[cw.v.level]||(cw.v.p[cw.v.level]={words:null,fill:{},shown:{},won:0});
const LEVELS=[['easy','Beginner','מתחילים'],['mid','Intermediate','בינוני'],['hard','Advanced','מתקדמים']];
function make(level){const vs=f=>A.verbs().filter(v=>v.f[0]&&/^[א-ת]{3,9}$/.test(v.f[0][1])&&f(v)).map(v=>[v.f[0][1],'to '+v.en]);
  const up=x=>MOVE_UP.includes(x[0]),easy=v=>EASY_VERBS.includes(v.id),hard=v=>HARD_VERBS.includes(v.id);
  const all=level=='easy'?[...NOUNS.filter(x=>!up(x)),...vs(easy)]:level=='mid'?[...WORDS2,...NOUNS.filter(up),...shuffle(vs(v=>v.c&&!easy(v)&&!hard(v))).slice(0,90)]:[...WORDS3,...shuffle(vs(hard)).slice(0,90)];
  let best=null;
  for(let go=0;go<14;go++){const list=shuffle(all.filter(w=>norm(w[0]).length<13&&(w[0].length>2||Math.random()<.25))).slice(0,230).sort((a,b)=>b[0].length-a[0].length+(Math.random()*4-2)),G={},put=[],used=new Set();
    const fits=(w,r,c,d)=>{const[dr,dc]=d?[1,0]:[0,1],n=w.length;if(r<0||c<0||r+dr*(n-1)>=N||c+dc*(n-1)>=N)return-1;if(G[(r-dr)+','+(c-dc)]||G[(r+dr*n)+','+(c+dc*n)])return-1;let x=0;
      for(let i=0;i<n;i++){const y=r+dr*i,z=c+dc*i,h=G[y+','+z];if(h){if(h!=w[i])return-1;x++}else if(G[(y+dc)+','+(z+dr)]||G[(y-dc)+','+(z-dr)])return-1}return x==n?-1:x};
    const lay=(x,w,r,c,d)=>{for(let i=0;i<w.length;i++)G[d?(r+i)+','+c:r+','+(c+i)]=w[i];put.push([x[0],x[1],r,c,d]);used.add(w)};
    const f=list[0],fw=norm(f[0]);lay(f,fw,8,Math.floor((N-fw.length)/2),0);
    for(let pass=0;pass<3;pass++)for(const x of list){const w=norm(x[0]);if(used.has(w))continue;let b=null;
      for(const k in G)for(let i=0;i<w.length;i++)if(G[k]==w[i]){const[r,c]=k.split(',').map(Number);for(const d of[0,1]){const R=d?r-i:r,C=d?c:c-i,s=fits(w,R,C,d);if(s>0){const sc=s*10+Math.random()*4;if(!b||sc>b[0])b=[sc,R,C,d]}}}
      if(b)lay(x,w,b[1],b[2],b[3])}
    if(!best||put.length>best.length)best=put}
  // number the squares from the top right, the way Hebrew reads
  best.sort((a,b)=>a[2]-b[2]||a[3]-b[3]);let n=0,seen={};return best.map(w=>{const k=w[2]+','+w[3];if(!seen[k])seen[k]=++n;return{he:w[0],en:w[1],r:w[2],c:w[3],d:w[4],n:seen[k]}})}
const cells=w=>[...norm(w.he)].map((ch,i)=>({k:w.d?(w.r+i)+','+w.c:w.r+','+(w.c+i),ch}));
const size=w=>w.he.split(' ').map(x=>norm(x).length).join(', ');
const solved=w=>cells(w).every(x=>P().fill[x.k]==x.ch);
const wordAt=(k,d)=>P().words.find(w=>w.d==d&&cells(w).some(x=>x.k==k));
function newCross(){P().words=make(cw.v.level);P().fill={};P().shown={};P().won=0;wrong={};const w=P().words[0];at=w.r+','+w.c;dir=w.d;cw.save();drawCross()}
function drawCross(){const el=$('crossword');if(!P().words){if(!A.verbs().length)return;return newCross()}
  if(!at||!wordAt(at,0)&&!wordAt(at,1)){const w=P().words[0];at=w.r+','+w.c;dir=w.d}
  gridAt={};const num={};for(const w of P().words){for(const x of cells(w))gridAt[x.k]=x.ch;num[w.r+','+w.c]=w.n}
  let h='';
  const pos=Object.keys(gridAt).map(k=>k.split(',').map(Number)),lim=(i,f)=>f(...pos.map(p=>p[i])),r0=lim(0,Math.min),r1=lim(0,Math.max),c0=lim(1,Math.min),c1=lim(1,Math.max); // show only the used part of the board
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const k=r+','+c;h+=gridAt[k]?`<button data-c="${k}" tabindex="-1">${num[k]?`<i>${num[k]}</i>`:''}<span lang="he-IL"></span></button>`:'<u></u>'}
  const clues=d=>P().words.filter(w=>w.d==d).map(w=>`<button class="clue" data-w="${P().words.indexOf(w)}"><b>${w.n}</b><span>${esc(w.en)} <small>(${size(w)})</small></span><em lang="he-IL"></em></button>`).join('');
  el.innerHTML=`<section class="cmain"><div class="ctop"><div class="levels" role="group" aria-label="Level">${LEVELS.map(l=>`<button data-level="${l[0]}" aria-pressed="${l[0]==cw.v.level}">${L(l[1],l[2])}</button>`).join('')}</div><div class="cbar"><button class="btn" data-a="check">${L('Check','לבדוק')}</button><button class="btn" data-a="letter">${L('Show letter','להראות אות')}</button><button class="btn" data-a="word">${L('Show word','להראות מילה')}</button><button class="btn" data-a="cnew" id="cnew">${L('New puzzle','תשבץ חדש')}</button></div></div>
   <p class="won" id="won" hidden></p><div class="cscroll"><div class="grid" dir="rtl" style="--c:${c1-c0+1};--r:${r1-r0+1}">${h}</div></div>
   <div class="cnow"><button class="btn" data-a="prev" aria-label="Previous clue">‹</button><p id="now"></p><button class="btn" data-a="nextw" aria-label="Next clue">›</button></div>${kb(0)}</section>
   <aside class="clues"><p class="note">Type the Hebrew word for each English clue. Letters keep their regular shape at the end of a word, so type מ rather than ם. Two numbers, such as (4, 6), mean two words typed with no space. Skip apostrophes, as in ג'ינס.</p><h3>${L('Across','מאוזן')}</h3>${clues(0)}<h3>${L('Down','מאונך')}</h3>${clues(1)}</aside>`;paint()}
function paint(){const w=wordAt(at,dir)||wordAt(at,dir=1-dir),on=new Set(cells(w).map(x=>x.k));
  document.querySelectorAll('#crossword [data-c]').forEach(b=>{const k=b.dataset.c;b.lastChild.textContent=P().fill[k]||'';b.className=(k==at?'at ':on.has(k)?'on ':'')+(wrong[k]?'bad ':'')+(P().shown[k]?'given':'')});
  let n=0;document.querySelectorAll('#crossword .clue').forEach(b=>{const x=P().words[b.dataset.w],s=solved(x);n+=s;b.classList.toggle('done',s);b.classList.toggle('sel',x==w);b.lastChild.textContent=s?x.he:''});
  $('now').innerHTML=`<b>${w.n}. ${esc(w.en)}</b> (${size(w)})<br><small>${w.d?L('Down','מאונך'):L('Across','מאוזן')}, ${n} of ${P().words.length} words done</small>`;
  const all=n==P().words.length;$('won').hidden=!all;if(all){$('won').innerHTML=`${L('You finished the crossword','סיימת את התשבץ')}!`;if(!P().won){P().won=1;cw.v.wins++;cw.save()}}}
function letter(c){const cs=cells(wordAt(at,dir)),i=cs.findIndex(x=>x.k==at);
  if(c=='del'){if(P().fill[at]&&!P().shown[at])delete P().fill[at];else if(i>0){at=cs[i-1].k;if(!P().shown[at])delete P().fill[at]}delete wrong[at]}
  else{c=NORM[c]||c;const w=wordAt(at,dir),o=wordAt(at,1-dir),was=[w,o].map(x=>x&&solved(x));if(!P().shown[at])P().fill[at]=c;delete wrong[at];if(i<cs.length-1)at=cs[i+1].k;const hit=[w,o].find((x,j)=>x&&!was[j]&&solved(x));if(hit)A.say(hit.he)}
  cw.save();paint()}
function toWord(w){dir=w.d;const cs=cells(w);at=(cs.find(x=>P().fill[x.k]!=x.ch)||cs[0]).k;paint()}
function give(ks){for(const x of ks){P().fill[x.k]=x.ch;P().shown[x.k]=1;delete wrong[x.k]}cw.save();paint()}
document.addEventListener('keydown',e=>{if(open!='crossword'||e.ctrlKey||e.metaKey||e.altKey||/SELECT|INPUT|TEXTAREA/.test(e.target.tagName))return;const k=e.key;let[r,c]=at.split(',').map(Number);
  if(k=='Backspace'||k=='Delete'){e.preventDefault();return letter('del')}
  const m={ArrowLeft:[0,1],ArrowRight:[0,-1],ArrowUp:[-1,0],ArrowDown:[1,0]}[k];
  if(m){e.preventDefault();do{r+=m[0];c+=m[1]}while(r>=0&&c>=0&&r<N&&c<N&&!gridAt[r+','+c]);if(gridAt[r+','+c]){at=r+','+c;const d=m[0]?1:0;if(wordAt(at,d))dir=d;paint()}return}
  const h=/^[א-ת]$/.test(k)?k:LAT[k.toLowerCase()];if(h){e.preventDefault();letter(h)}});

/* ================= Words ================= */
const sounds=Object.fromEntries(SOUNDS.split(';').map(x=>x.split('='))),sayAs=Object.fromEntries(SAY_AS.split(';').map(x=>x.split('=')));
const words=[...NOUNS.map(x=>[...x,MOVE_UP.includes(x[0])?'mid':'easy']),...WORDS2.map(x=>[...x,'mid']),...WORDS3.map(x=>[...x,'hard'])].map(([he,en,lv])=>({he,en,lv,tr:sounds[he]||''})).sort((a,b)=>a.en.replace(/^a /,'').localeCompare(b.en.replace(/^a /,''),'en',{ignorePunctuation:true}));
const topics=TOPICS.map(t=>({en:t[0],he:t[1],set:new Set(t[2].split(','))}));topics.push({en:'Everyday words',he:'מילים יומיומיות',set:new Set(words.map(w=>w.he).filter(h=>!topics.some(t=>t.set.has(h))))});
const letters=s=>s.toLowerCase().replace(/[^a-z\u05d0-\u05ea ]/g,'');
let wq='',wt='',wl='';
function drawWords(){$('words').innerHTML=`<div class="wtools"><input id="wq" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Search words" placeholder="Search / חיפוש: coat, מעיל, me'il" value="${esc(wq)}"><select id="wt" aria-label="Topic"><option value="">All topics / כל הנושאים</option>${topics.map((t,i)=>`<option value="${i}"${wt===String(i)?' selected':''}>${t.en} / ${t.he}</option>`).join('')}</select><div class="levels" role="group" aria-label="Level">${[['','All','הכול'],...LEVELS].map(l=>`<button data-wl="${l[0]}" aria-pressed="${l[0]==wl}">${L(l[1],l[2])}</button>`).join('')}</div></div><div id="wlist"></div>`;wordList()}
function wordList(){const raw=wq.trim().toLowerCase().replace(/[\u0591-\u05c7]/g,'').replace(/^(a|an|the) /,''),q=letters(raw);
  const rank=w=>{if(!raw)return 1;const e=w.en.toLowerCase(),h=letters(w.he),t=letters(w.tr);if(e.split(/, | \(/).includes(raw)||q&&(h==q||t==q))return 3;if(e.startsWith(raw))return 2;return(' '+e).includes(' '+raw)||q.length>1&&(h.includes(q)||t.startsWith(q))?1:0};
  const hit=words.map((w,i)=>[w,i,(!wl||w.lv==wl)&&(!wt||topics[wt].set.has(w.he))?rank(w):0]).filter(x=>x[2]).sort((a,b)=>b[2]-a[2]);
  $('wlist').innerHTML=hit.length?`<p class="note">${hit.length} ${hit.length==1?'word':'words'}. Tap one to hear it. The underlined part is stressed.</p><div class="forms">${hit.map(([w,i])=>`<button class="form" data-word="${i}"><small>${esc(w.en)}</small><span lang="he">${esc(w.he)}</span><span class="tr">${esc(w.tr).replace(/\*([^*]*)\*/g,'<b>$1</b>')}</span></button>`).join('')}</div>`:`<p class="note">No word found. Try a shorter word${wt||wl?', or choose All topics and All':''}. Action words such as “run” are in the Verbs tab.</p>`}

/* ================= Events ================= */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!open||!b.closest('#'+open))return;const d=b.dataset;
  if(d.key!==undefined)return open=='crossword'?letter(d.key):type(d.key);
  if(open=='words'){if(d.word){const w=words[d.word];A.say(sayAs[w.he]||w.he,b)}else if(d.wl!==undefined){wl=d.wl;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));wordList();$('wlist').scrollTop=0}return}
  if(open=='learn'){if(d.step)return startStep(d.step);if(d.set!==undefined){learn.v.set=+d.set;learn.save();return drawLearn()}
    if(d.tile!==undefined&&L1.ok!==true){L1.put.push(+d.tile);if(L1.put.length==L1.words.length){L1.ok=L1.put.every((w,i)=>L1.words[w]==L1.words[i]);if(L1.ok)A.say(sent(L1.items[L1.i]).he)}return drawLearn()}
    if(d.put!==undefined&&L1.ok!==true){L1.put.splice(+d.put,1);L1.ok=null;return drawLearn()}
    switch(d.a){case'quit':L1=null;return drawLearn();case'hear':return A.say(sent(L1.items[L1.i]).he);case'next':return step();case'show':L1.show=1;drawLearn();return A.say(sent(L1.items[L1.i]).he);case'yes':return gradeS(1);case'no':return gradeS(0);case'solve':L1.put=L1.words.map((_,i)=>i);L1.ok=true;return drawLearn()}}
  if(open=='journal'){if(d.note){cur=d.note;return drawJournal()}
    switch(d.a){case'new':return newNote();case'prompt':{const p=PROMPTS[A.today()%PROMPTS.length];return newNote(p[0]+' / '+p[1],p[2])}case'close':cur=null;return drawJournal();case'kb':{const f=$('nbody'),p=f.selectionStart||f.value.length;kbOn=!kbOn;drawJournal();last=$('nbody');last.focus();last.setSelectionRange(p,p);return}
      case'nsay':{const t=(notes[cur].title+'. '+notes[cur].body).replace(/[^\u0590-\u05ff\s.,?!\d]/g,' ').trim();if(/[א-ת]/.test(t))A.say(t);else $('nstat').textContent='Write some Hebrew first, then you can hear it.';return}
      case'ndel':if(!sure){sure=1;b.innerHTML=L('Tap again to delete','ללחוץ שוב למחיקה');return}notes[cur]={title:'',body:'',made:notes[cur].made,t:0,del:1};touch(cur);cur=null;return drawJournal()}}
  if(open=='crossword'){if(d.level){cw.v.level=d.level;at=null;dir=0;wrong={};cw.save();return drawCross()}if(d.c){if(d.c==at){if(wordAt(at,1-dir))dir=1-dir}else{at=d.c;if(!wordAt(at,dir))dir=1-dir}return paint()}
    if(d.w!==undefined){toWord(P().words[d.w]);if(b.classList.contains('done'))A.say(P().words[d.w].he);else document.querySelector('.cmain').scrollIntoView({block:'start'});return}
    const w=wordAt(at,dir),i=P().words.indexOf(w),n=P().words.length;
    switch(d.a){case'check':wrong={};for(const k in P().fill)if(P().fill[k]!=gridAt[k])wrong[k]=1;return paint();case'letter':return give([{k:at,ch:gridAt[at]}]);case'word':give(cells(w));return A.say(w.he);
      case'prev':return toWord(P().words[(i+n-1)%n]);case'nextw':return toWord(P().words[(i+1)%n]);
      case'cnew':if(Object.keys(P().fill).length&&!P().won&&!b.dataset.sure){b.dataset.sure=1;b.innerHTML=L('Tap again to clear this one','ללחוץ שוב למחיקה');return}return newCross()}}});
document.addEventListener('focusin',e=>{if(/^(ntitle|nbody)$/.test(e.target.id))last=e.target});
document.addEventListener('input',e=>{const i=e.target.id;if(i=='wq'){wq=e.target.value;wordList();$('wlist').scrollTop=0}else if(i=='nq'){nq=e.target.value;noteList()}else if(i=='ntitle'||i=='nbody'){notes[cur][i=='ntitle'?'title':'body']=e.target.value;touch(cur);noteList()}});
document.addEventListener('change',e=>{if(e.target.id=='wt'){wt=e.target.value;wordList();$('wlist').scrollTop=0}if(e.target.id=='lme'){A.st().p.me=e.target.value;A.save();drawLearn()}});
return{show(v){open=v;if(v=='words')drawWords();if(v=='learn')drawLearn();if(v=='journal')drawJournal();if(v=='crossword')drawCross()},hide(){open=''},connect(d){db=d;learn.connect();cw.connect();watchNotes()},
  snap:()=>({cur,kbOn,wq,wt,wl}),restore(s){if(s){cur=s.cur||null;kbOn=!!s.kbOn;wq=s.wq||'';wt=s.wt||'';wl=s.wl||''}}}};
