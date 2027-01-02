(function(){
var UNITS=(window.UNITS||[]).slice().sort(function(a,b){return a.id<b.id?-1:1});
var LESSONS=[];
UNITS.forEach(function(u,ui){u.n=ui+1;u.lessons.forEach(function(l){l.unit=u;LESSONS.push(l)})});
var FIXES=[
 {t:'No sound at all',l:[
  'Volume: turn {{MASTER}} (top-left knob) to the right while holding a key',
  'Headphone jack: anything plugged in switches the built-in speaker off. Unplug it, or listen through it',
  'This sound: turn {{PRESETS}} one click, wait a second and try again. If the new sound works, the old one was just quiet or silent',
  'Speaker switched off: press {{GLO}} until the screen says GLOBAL. Turn {{SELECT}} until the page is PORTS. Turn {{ALGORITHM}} to mark USB LEVEL. If it says SPK OFF, turn {{KNOB 1}} to MASTER',
  'LOCAL OFF appears when you switch the FM-1 on: its keys are disconnected from its own sound. Press {{GLO}} until the screen says GLOBAL. Turn {{SELECT}} until the page is KEYS. Turn {{ALGORITHM}} to mark LOCAL, then turn {{KNOB 1}} to ON']},
 {t:'One sound is much too quiet',l:[
  'Press {{GLO}} until the screen says GLOBAL. On the first page, PLAY, turn {{ALGORITHM}} to mark LEVEL, then turn {{KNOB 1}} up',
  'To keep it, press {{SAVE}}, check the slot, and press {{SAVE}} again']},
 {t:'Some keys make no sound',l:[
  'A scale is on and is muting the other keys. Press {{SEL}}, turn {{SELECT}} to page 2, then turn {{KNOB 1}} until OUT OF KEY says CORRECT or THRU']},
 {t:'Chords only play one note',l:[
  'Press {{SEL}} and find CHORD on the screen. If it says OFF or ROOT, turn {{KNOB 3}} to TRIAD. Sounds can bring their own chord setting, so this can change when you change preset',
  'If CHORD says SHIFT, you only get a chord while you hold one of the seven lowest keys. For one-finger chords, turn {{KNOB 3}} to TRIAD',
  'Press {{GLO}} until the screen says VOICING. Under MONO it should say POLY. If it doesn\u2019t, turn {{KNOB 1}} until it does',
  'If VOICING says POLY, 1 NOTE, the sound uses too many voices. Press {{EDIT}} for OSC A, turn {{SELECT}} to page 2 and lower VOICES with {{KNOB 1}}. Press {{EDIT}} again and repeat for OSC B']},
 {t:'Big chords drop notes',l:[
  'Press {{EDIT}} for OSC A, turn {{SELECT}} to page 2 and lower VOICES with {{KNOB 1}}. Press {{EDIT}} again and repeat for OSC B',
  'Or press {{GLO}} until the screen says GLOBAL, turn {{SELECT}} to the SYSTEM page, turn {{ALGORITHM}} to mark QUALITY, and turn {{KNOB 1}} to DRAFT. You get more notes for slightly rougher sound']},
 {t:'My changes to a sound disappeared',l:[
  'After a change, turning {{PRESETS}} shows a red EDITED / TURN AGAIN bar. Turning again throws the change away',
  'To keep a change, press {{SAVE}}, check the slot, and press {{SAVE}} again before you move on']},
 {t:'It said SAVED, NO LANES',l:[
  'The sound was saved, but your recorded sequences were too big to fit with it. Shorten or delete a sequence and save again',
  'SAVED, THINNED means they did fit, with recorded knob moves smoothed a little']},
 {t:'I recorded chords but only one note plays back',l:[
  'The lane holds one note at a time. On the SEQ screen, turn {{SELECT}} to an empty lane, hold {{SEQ}} and press {{ENV}} so it says POLY, then record again']}
];
var KEY='fm1-shrub-lessons-v1';
var S={done:{},xp:0,streak:0,last:'',all:false};
try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);for(var k in o)S[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function today(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function bumpStreak(){
  var t=today();if(S.last===t)return;
  var y=new Date();y.setDate(y.getDate()-1);
  S.streak=(S.last===today(y))?S.streak+1:1;S.last=t;
}
function liveStreak(){var t=today(),y=new Date();y.setDate(y.getDate()-1);return(S.last===t||S.last===today(y))?S.streak:0}

if(window.SFX)SFX.setMuted(S.mute);
function sndIcon(){return S.mute?'<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4z"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 9l5 6M21 9l-5 6"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>'}
function sndBtn(){return'<button class="snd" data-a="snd" aria-label="'+(S.mute?'Sound off, tap to turn on':'Sound on, tap to mute')+'">'+sndIcon()+'</button>'}
var app=document.getElementById('app'),scroller=document.getElementById('scroller');
function top0(){scroller.scrollTop=0}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function fmt(s){return esc(s).replace(/\{\{([^}]+)\}\}/g,'<kbd>$1</kbd>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

/* ---------- refresher: offered 12+ hours after the last lesson, with a night in between ----------
   Why: Bell, Kawadri, Simone & Wiseheart (2014), Memory: a 12-hour gap that includes sleep works about as well as 24 hours.
   Cepeda et al. (2009): a one-day gap beats restudying right away.
   S.at = when the last lesson was finished, S.sess = lesson ids since the last refresher,
   S.slips = "lessonId:step" questions missed in it, S.ref = the S.at already refreshed or skipped */
var REST=12*3600e3,REFN=5;
function nightOf(t){return today(new Date(t-4*3600e3))} /* a new day starts at 4am, so a late session is still the same day */
function rested(){var n=Date.now();return n-S.at>=REST&&nightOf(n)!==nightOf(S.at)}
if(!S.at&&S.last){ /* progress saved before v0.9: assume the evening of the last active day */
  var ld=S.last.split('-');S.at=+new Date(+ld[0],ld[1]-1,+ld[2],22);
  S.sess=LESSONS.filter(function(l){return S.done[l.id]}).slice(-3).map(function(l){return l.id});
}
function lessonById(id){return LESSONS.filter(function(x){return x.id===id})[0]}
function logLesson(l,slips){
  if(!S.at||S.ref===S.at){S.sess=[];S.slips=[]} /* refreshed or skipped: start a new batch */
  S.sess=(S.sess||[]).filter(function(x){return x!==l.id}).concat(l.id);
  S.slips=(S.slips||[]).filter(function(x){return x.split(':')[0]!==l.id}).concat(slips);
  S.at=Date.now();
}
function questionsOf(id){
  var l=lessonById(id);if(!l)return[];
  return l.steps.map(function(s,i){return{s:s,n:i,re:false,lid:id}}).filter(function(q){return/^(quiz|tap|order)$/.test(q.s.k)});
}
function refQs(){
  if(!S.at||!S.sess||!S.sess.length)return[];
  var slips=S.slips||[],isSlip=function(q){return slips.indexOf(q.lid+':'+q.n)>=0};
  /* missed questions first, then one per lesson in turn; top up from earlier lessons if there are too few */
  function spread(ids){
    var ls=ids.map(function(id){return shuffle(questionsOf(id).filter(function(q){return!isSlip(q)}))}),out=[],more=true;
    for(var i=0;more;i++){more=false;ls.forEach(function(q){if(q[i]){out.push(q[i]);more=true}})}
    return out;
  }
  var out=[];S.sess.forEach(function(id){out=out.concat(questionsOf(id).filter(isSlip))});
  out=out.concat(spread(shuffle(S.sess)));
  if(out.length<3){
    var older=LESSONS.filter(function(l){return S.done[l.id]&&S.sess.indexOf(l.id)<0}).reverse().map(function(l){return l.id});
    out=out.concat(spread(older).slice(0,3-out.length));
  }
  return shuffle(out.slice(0,REFN));
}
function refDue(){return!!(S.at&&S.ref!==S.at&&rested()&&refQs().length)}
function refCard(){
  var n=refQs().length;
  var names=S.sess.map(function(id){var l=lessonById(id);return l?esc(l.title):''}).filter(Boolean);
  if(names.length>3)names=names.slice(-3).concat('and more');
  if(S.sess.reduce(function(a,id){return a+questionsOf(id).length},0)<3&&n>1)names.push('and earlier lessons');
  return'<section class="card refc"><h2>Quick refresher</h2><p>'+n+' question'+(n===1?'':'s')+' on your recent lessons:</p><ul>'+names.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul><div class="fa"><button class="ghost" data-a="refskip">Skip</button><button class="primary" data-a="ref">Start</button></div></section>';
}
function startRefresher(){
  run={l:{title:'Quick refresher',unit:{color:'g'}},review:true,q:refQs(),i:0,miss:0,missed:[],screen:null,st:'ready',lastScreen:null};
  run.total=run.q.length;view='lesson';renderStep();
}
function finishRefresher(){
  top0();
  var right=run.total-run.missed.length;
  S.ref=S.at;S.xp+=20;bumpStreak();save();SFX.play('done');
  var ids=run.missed.map(function(q){return q.lid}).filter(function(x,i,a){return a.indexOf(x)===i});
  var nxt=LESSONS.filter(function(l,i){return!S.done[l.id]&&unlocked(i)})[0];
  app.className='';
  app.innerHTML='<div class="finish u-g"><div class="medal" aria-hidden="true">\u2713</div><h2>Refresher done</h2><p class="sub">'+(ids.length?'Redo a lesson below, or carry on.':'You remembered all of it.')+'</p>'+
   '<div class="stats"><div><b>'+right+'/'+run.total+'</b><small>first try</small></div><div><b>+20</b><small>XP</small></div><div><b>'+liveStreak()+'</b><small>day streak</small></div></div>'+
   (ids.length?'<div class="card recap"><h3>Worth another look</h3><div class="redo">'+ids.map(function(id){return'<button class="ghost" data-a="open" data-l="'+id+'">'+esc(lessonById(id).title)+'</button>'}).join('')+'</div></div>':'')+
   '<div class="fa col">'+(nxt?'<button class="primary" data-a="open" data-l="'+nxt.id+'">Next: '+esc(nxt.title)+'</button>':'')+'<button class="ghost" data-a="quit">Back to path</button></div></div>';
  view='finish';
}

function unlocked(i){return S.all||i===0||!!S.done[LESSONS[i].id]||!!S.done[LESSONS[i-1].id]}
var view='path',tab='learn',run=null,confirmReset=false;

/* ---------- path ---------- */
var DX=[0,40,64,40,0,-40,-64,-40];
function stars(n){var s='';for(var i=0;i<3;i++)s+=i<n?'\u2605':'\u2606';return s}
/* one shortcut: what to press, what it does. Used in lesson steps (sc:[{k,d}]) and in the cheat sheet (keys.js) */
function keyRow(r){return'<div class="krow"><b>'+fmt(r.k)+'</b><span>'+fmt(r.d)+'</span></div>'}
function renderPath(){
  top0();
  var doneN=LESSONS.filter(function(l){return S.done[l.id]}).length;
  var h='<div class="top"><div class="brand"><img class="logo" src="icons/icon-192.png" width="40" height="40" alt=""><div><h1>Learn Shrub</h1><p>SHRUB firmware V2.95</p></div></div>'+
   '<div class="chips">'+sndBtn()+'<span class="chip" title="Day streak">\u25B2 '+liveStreak()+' day'+(liveStreak()===1?'':'s')+'</span><span class="chip" title="Experience points">'+S.xp+' XP</span></div></div>'+
   '<nav class="tabs" role="tablist"><button role="tab" aria-selected="'+(tab==='learn')+'" data-a="tab" data-v="learn">Lessons</button><button role="tab" aria-selected="'+(tab==='cheat')+'" data-a="tab" data-v="cheat">Cheat sheet</button></nav>';
  if(tab==='learn'){
    h+='<div class="overall"><div class="bar"><i style="width:'+Math.round(doneN/LESSONS.length*100)+'%"></i></div><span>'+doneN+' of '+LESSONS.length+' lessons</span></div>';
    if(refDue())h+=refCard();
    var idx=0,cur=-1;
    for(var i=0;i<LESSONS.length;i++){if(!S.done[LESSONS[i].id]&&unlocked(i)){cur=i;break}}
    UNITS.forEach(function(u){
      var d=u.lessons.filter(function(l){return S.done[l.id]}).length;
      h+='<section class="unit u-'+u.color+'"><div class="uhead"><div><small>UNIT '+u.n+(u.later?' \u00b7 WHEN YOU\u2019RE READY':'')+'</small><h2>'+esc(u.title)+'</h2><p>'+esc(u.blurb)+'</p></div><span class="ucount">'+d+'/'+u.lessons.length+'</span></div><ol class="nodes">';
      u.lessons.forEach(function(l,li){
        var gi=LESSONS.indexOf(l),ok=unlocked(gi),dn=S.done[l.id];
        var st=dn?'done':(ok?(gi===cur?'cur':'open'):'lock');
        h+='<li style="--dx:'+DX[idx%8]+'px">'+(st==='cur'?'<span class="start">START</span>':'')+
          '<button class="node '+st+'" data-a="open" data-l="'+l.id+'" '+(ok?'':'disabled')+' aria-label="'+esc(l.title)+(ok?'':' (locked)')+'"><span class="cap">'+(ok?esc(l.icon):'<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1zm2 0h6V8a3 3 0 0 0-6 0v2z"/></svg>')+'</span></button>'+
          '<div class="nl"><b>'+esc(l.title)+'</b><small>'+(dn?'<span class="st">'+stars(dn.stars)+'</span>':'+'+l.xp+' XP')+'</small></div></li>';
        idx++;
      });
      h+='</ol></section>';
    });
    h+='<div class="tools"><label class="sw"><input type="checkbox" data-a="all" '+(S.all?'checked':'')+'> Unlock every lesson</label>'+
       '<button class="ghost" data-a="upd">Check for updates</button><button class="ghost" data-a="reset">'+(confirmReset?'Tap again to erase progress':'Reset progress')+'</button></div>'+
       '<p class="fine">These lessons follow the SHRUB guide at shrub.audio/guide. Try each \u201cTry it\u201d step on your own FM-1; the lessons haven\u2019t been tested against hardware.</p>';
  } else {
    h+='<div class="cheat"><p class="lead">Every shortcut and lesson recap in one place. Press <kbd>/</kbd> or tap the box to filter.</p><input id="flt" type="search" placeholder="Filter, e.g. drums, SEQ, save" aria-label="Filter cheat sheet">';
    h+='<section class="csec u-g" data-u="1"><h3>Shortcuts</h3>'+(window.KEYS||[]).map(function(g){return'<div class="citem keys"><h4>'+esc(g.t)+'</h4>'+g.l.map(keyRow).join('')+'</div>'}).join('')+'</section>';
    UNITS.forEach(function(u){
      h+='<section class="csec u-'+u.color+'" data-u="1"><h3>'+esc(u.title)+'</h3>';
      u.lessons.forEach(function(l){
        h+='<div class="citem"><h4>'+esc(l.title)+'</h4><ul>'+l.recap.map(function(r){return'<li>'+fmt(r)+'</li>'}).join('')+'</ul></div>';
      });
      h+='</section>';
    });
    h+='<section class="csec u-o" data-u="1"><h3>If something\u2019s off</h3>'+FIXES.map(function(x){return'<div class="citem"><h4>'+esc(x.t)+'</h4><ul>'+x.l.map(function(r){return'<li>'+fmt(r)+'</li>'}).join('')+'</ul></div>'}).join('')+'</section>';
    h+='</div>';
  }
  h+='<div class="ver" aria-label="App version">'+esc(window.APP_VERSION||'')+'</div>';
  app.className='';
  app.innerHTML=h;
  var f=document.getElementById('flt');
  if(f)f.addEventListener('input',function(){
    var q=f.value.toLowerCase().trim();
    [].forEach.call(app.querySelectorAll('.citem'),function(c){c.hidden=q&&c.textContent.toLowerCase().indexOf(q)<0;
      var tl=c.querySelector('h4').textContent.toLowerCase().indexOf(q)>=0;
      [].forEach.call(c.querySelectorAll('.krow'),function(r){r.hidden=q&&!tl&&r.textContent.toLowerCase().indexOf(q)<0})});
    [].forEach.call(app.querySelectorAll('.csec'),function(s){s.hidden=!s.querySelector('.citem:not([hidden])')});
  });
}

/* ---------- lesson ---------- */
function startLesson(id){
  var l=LESSONS.filter(function(x){return x.id===id})[0];if(!l)return;
  run={l:l,q:l.steps.map(function(s,i){return{s:s,n:i,re:false}}),i:0,miss:0,screen:null,st:'ready',lastScreen:null};
  view='lesson';renderStep();
}
function curStep(){return run.q[run.i]}
/* steps with ed:{...} show the web editor drawing instead of the FM-1 */
function pan(s){return s.ed?EdPanel:Panel}
function renderStep(){
  top0();
  var it=curStep(),s=it.s,pct=Math.round(run.i/run.q.length*100);
  if(s.screen&&!s.screen.list)run.lastScreen=s.screen;
  run.st='ready';run.sel=null;run.placed=[];run.taps=0;
  var showPanel=(s.k==='learn'||s.k==='do'||s.k==='tap');
  var h='<div class="lbar"><button class="x" data-a="quit" aria-label="Leave lesson">\u2715</button><div class="bar"><i style="width:'+pct+'%"></i></div><span class="ttl">'+esc(run.l.title)+'</span>'+sndBtn()+'</div>'+
        '<main class="lmain u-'+run.l.unit.color+'">';
  if(showPanel)h+='<div class="panelwrap"><div id="panel"></div></div>';
  h+='<section class="card step k-'+s.k+'">';
  if(s.k==='learn'){
    h+='<span class="tag">LEARN</span>'+(s.title?'<h2>'+esc(s.title)+'</h2>':'')+s.text.map(function(t){return'<p>'+fmt(t)+'</p>'}).join('');
  } else if(s.k==='do'){
    h+='<span class="tag do">'+(s.tag||(s.ed?'TRY IT IN THE EDITOR':'TRY IT ON YOUR FM-1'))+'</span><p class="big">'+fmt(s.text)+'</p><div class="expect" id="expect" hidden><span>You should find</span>'+fmt(s.expect||'')+'</div>';
  } else if(s.k==='tap'){
    h+='<span class="tag">'+(s.ed?'TAP THE PICTURE':'TAP THE PANEL')+'</span><p class="big">'+fmt(s.q)+'</p><p class="hint">Tap the control on the picture above.</p>';
  } else if(s.k==='quiz'){
    run.opts=shuffle(s.opts.map(function(o,i){return{t:o,ok:i===s.a}}));
    h+='<span class="tag">QUESTION</span><p class="big">'+fmt(s.q)+'</p><div class="opts" role="radiogroup">'+run.opts.map(function(o,i){return'<button class="opt" role="radio" aria-checked="false" data-a="opt" data-i="'+i+'">'+fmt(o.t)+'</button>'}).join('')+'</div>';
  } else if(s.k==='order'){
    run.pool=shuffle(s.items.map(function(t,i){return{t:t,i:i}}));
    h+='<span class="tag">PUT IN ORDER</span><p class="big">'+fmt(s.q)+'</p><ol class="slots" id="slots"></ol><div class="pool" id="pool"></div>';
  }
  if(s.sc)h+='<aside class="scbox"><span class="tl">SHORTCUT'+(s.sc.length>1?'S':'')+'</span>'+s.sc.map(keyRow).join('')+'</aside>';
  if(s.tip&&(s.k==='learn'||s.k==='do'))h+=s.tip.l?'<details class="tipbox"><summary>'+fmt(s.tip.q)+'</summary>'+(s.tip.intro?'<p>'+fmt(s.tip.intro)+'</p>':'')+'<ol>'+s.tip.l.map(function(r){return'<li>'+fmt(r)+'</li>'}).join('')+'</ol>'+(s.tip.end?'<p>'+fmt(s.tip.end)+'</p>':'')+'</details>':'<aside class="tipbox"><span class="tl">TIP</span>'+fmt(s.tip)+'</aside>';
  h+='</section></main>';
  h+='<footer class="foot" id="foot"><div class="fb" id="fb" aria-live="polite"></div><div class="fa"><button class="ghost" id="skip" data-a="skip" hidden>Skip</button><button class="primary" id="main" data-a="main"></button></div></footer>';
  app.className='lesson';
  app.innerHTML=h;
  if(showPanel){
    pan(s).mount(document.getElementById('panel'),s.ed);
    var isTap=s.k==='tap';
    pan(s).show({hl:isTap?[]:(s.hl||[]),screen:s.screen||run.lastScreen||null,tap:isTap,onTap:isTap?onTap:null});
  }
  if(s.k==='order')drawOrder();
  setMain();
  hint();
}
function hint(){
  var m=document.querySelector('.lmain');if(!m)return;
  var old=m.querySelector('.more');if(old)old.remove();
  if(m.scrollHeight>m.clientHeight+6&&m.scrollTop<4){var d=document.createElement('div');d.className='more';d.textContent='\u25BC more below';m.appendChild(d)}
}
function setMain(){
  var s=curStep().s,b=document.getElementById('main'),sk=document.getElementById('skip');
  sk.hidden=true;b.disabled=false;b.className='primary';
  if(run.st==='ready'){
    if(s.k==='learn')b.textContent='Continue';
    else if(s.k==='do'){b.textContent='I did it';sk.hidden=false}
    else if(s.k==='tap'){b.textContent=s.ed?'Tap the picture':'Tap the panel';b.disabled=true}
    else if(s.k==='quiz'){b.textContent='Check';b.disabled=run.sel===null}
    else if(s.k==='order'){b.textContent='Check';b.disabled=run.placed.length!==s.items.length}
  } else {b.textContent='Continue';if(run.st==='wrong')b.className='primary bad'}
}
function feedback(kind,title,body){
  var f=document.getElementById('foot');f.className='foot '+kind;
  document.getElementById('fb').innerHTML=title?'<b>'+title+'</b>'+(body?'<span>'+fmt(body)+'</span>':''):'';
}
function requeue(){
  var it=curStep();run.miss++;
  if(!it.re){(run.missed=run.missed||[]).push(it);run.q.push({s:it.s,n:it.n,lid:it.lid,re:true})}
}
function onTap(toks,el){
  if(run.st!=='ready')return;
  var s=curStep().s,ok=toks.some(function(t){return s.ans.indexOf(t)>=0});
  if(ok){
    run.st='right';SFX.play('right');pan(s).mark(el,'good');feedback('right','Correct',s.why);
    pan(s).show({hl:[],tap:false,screen:run.lastScreen});pan(s).mark(el,'good');
    setMain();
  } else {
    run.taps++;SFX.play('wrong');pan(s).mark(el,'bad');setTimeout(function(){el.classList.remove('bad')},700);
    if(run.taps===1)requeue();
    feedback('soft','Not that one','Try again.');
    if(run.taps>=2){pan(s).show({hl:s.ans,tap:true,onTap:onTap,screen:run.lastScreen});feedback('soft','Not that one','The pulsing control is the answer.')}
  }
}
function drawOrder(){
  var s=curStep().s;
  document.getElementById('slots').innerHTML=s.items.map(function(_,i){
    var p=run.placed[i];
    return'<li>'+(p?'<button class="chip placed" data-a="unplace" data-i="'+i+'">'+fmt(p.t)+'</button>':'<span class="empty"></span>')+'</li>';
  }).join('');
  document.getElementById('pool').innerHTML=run.pool.map(function(p,i){
    var used=run.placed.indexOf(p)>=0;
    return'<button class="chip" data-a="place" data-i="'+i+'" '+(used?'disabled':'')+'>'+fmt(p.t)+'</button>';
  }).join('');
}
function check(){
  var it=curStep(),s=it.s;
  if(s.k==='quiz'){
    var ok=run.opts[run.sel].ok;
    [].forEach.call(document.querySelectorAll('.opt'),function(b,i){b.disabled=true;if(run.opts[i].ok)b.classList.add('right');else if(i===run.sel)b.classList.add('wrong')});
    run.st=ok?'right':'wrong';SFX.play(ok?'right':'wrong');
    if(!ok)requeue();
    feedback(ok?'right':'wrong',ok?'Correct':'Not quite',s.why);
  } else if(s.k==='order'){
    var ok2=run.placed.every(function(p,i){return p.i===i});
    run.st=ok2?'right':'wrong';SFX.play(ok2?'right':'wrong');
    if(!ok2){requeue();
      document.getElementById('slots').innerHTML=s.items.map(function(t){return'<li><span class="chip placed fixed">'+fmt(t)+'</span></li>'}).join('');
      document.getElementById('pool').innerHTML='';
    } else {document.querySelectorAll('.placed').forEach(function(b){b.disabled=true})}
    feedback(ok2?'right':'wrong',ok2?'Correct':'Right order shown',s.why);
  }
  setMain();
}
function next(){
  run.i++;
  if(run.i>=run.q.length)return finish();
  document.getElementById('foot').className='foot';
  renderStep();
}
function finish(){
  if(run.review)return finishRefresher();
  top0();
  var l=run.l,starsN=run.miss===0?3:(run.miss<=2?2:1),first=!S.done[l.id];
  var gain=first?l.xp:10;
  S.xp+=gain;bumpStreak();logLesson(l,(run.missed||[]).map(function(q){return l.id+':'+q.n}));
  var prev=S.done[l.id];
  if(!prev||starsN>prev.stars)S.done[l.id]={stars:starsN};
  save();SFX.play('done');
  var gi=LESSONS.indexOf(l),nxt=LESSONS[gi+1];
  var h='<div class="finish u-'+l.unit.color+'"><div class="medal" aria-hidden="true">'+esc(l.icon)+'</div><h2>Lesson complete</h2><p class="sub">'+esc(l.title)+'</p>'+
   '<div class="stats"><div><b>+'+gain+'</b><small>XP</small></div><div><b class="st">'+stars(starsN)+'</b><small>'+(run.miss?run.miss+' slip'+(run.miss>1?'s':''):'No slips')+'</small></div><div><b>'+liveStreak()+'</b><small>day streak</small></div></div>'+
   '<div class="card recap"><h3>Remember</h3><ul>'+l.recap.map(function(r){return'<li>'+fmt(r)+'</li>'}).join('')+'</ul></div>'+
   '<div class="fa col">'+(nxt?'<button class="primary" data-a="open" data-l="'+nxt.id+'">Next: '+esc(nxt.title)+'</button>':'')+'<button class="ghost" data-a="quit">Back to path</button></div></div>';
  app.className='';app.innerHTML=h;view='finish';
}

/* ---------- events ---------- */
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-a]');if(!t)return;
  var a=t.getAttribute('data-a');
  if(a==='snd'){S.mute=!S.mute;save();SFX.setMuted(S.mute);[].forEach.call(document.querySelectorAll('.snd'),function(b){b.innerHTML=sndIcon();b.setAttribute('aria-label',S.mute?'Sound off, tap to turn on':'Sound on, tap to mute')});SFX.play('pop');return}
  if(a==='upd'){refreshApp();return}
  if(a==='tab'){tab=t.getAttribute('data-v');renderPath();return}
  if(a==='open'){if(t.disabled)return;startLesson(t.getAttribute('data-l'));return}
  if(a==='ref'){startRefresher();return}
  if(a==='refskip'){S.ref=S.at;save();renderPath();return}
  if(a==='all'){S.all=t.checked;save();renderPath();return}
  if(a==='reset'){if(!confirmReset){confirmReset=true;renderPath();setTimeout(function(){if(confirmReset){confirmReset=false;if(view==='path')renderPath()}},4000);return}
    S={done:{},xp:0,streak:0,last:'',all:false,mute:S.mute};save();confirmReset=false;renderPath();return}
  if(a==='quit'){view='path';run=null;renderPath();return}
  if(!run)return;
  var s=curStep().s;
  if(a==='opt'&&run.st==='ready'){
    run.sel=+t.getAttribute('data-i');
    [].forEach.call(document.querySelectorAll('.opt'),function(b,i){b.classList.toggle('sel',i===run.sel);b.setAttribute('aria-checked',i===run.sel)});setMain();return}
  if(a==='place'&&run.st==='ready'){run.placed.push(run.pool[+t.getAttribute('data-i')]);drawOrder();setMain();return}
  if(a==='unplace'&&run.st==='ready'){run.placed.splice(+t.getAttribute('data-i'),1);drawOrder();setMain();return}
  if(a==='skip'){next();return}
  if(a==='main'){
    if(run.st==='ready'){
      if(s.k==='learn')return next();
      if(s.k==='do'){run.st='right';SFX.play('pop');document.getElementById('expect').hidden=false;setMain();document.getElementById('expect').scrollIntoView({block:'nearest',behavior:'smooth'});return}
      if(s.k==='quiz'||s.k==='order')return check();
    } else next();
  }
});
/* a home-screen app can stay open overnight: offer the refresher when it comes back into view */
document.addEventListener('visibilitychange',function(){if(!document.hidden&&view==='path'&&tab==='learn'&&refDue()&&!document.querySelector('.refc'))renderPath()});
document.addEventListener('scroll',function(e){if(e.target&&e.target.classList&&e.target.classList.contains('lmain')){var o=e.target.querySelector('.more');if(o&&e.target.scrollTop>4)o.remove()}},true);
document.addEventListener('keydown',function(e){
  if(e.key==='/'&&view==='path'&&tab==='cheat'){var f=document.getElementById('flt');if(f&&document.activeElement!==f){e.preventDefault();f.focus()}}
  if(e.key==='Enter'&&view==='lesson'&&!/BUTTON|INPUT/.test((document.activeElement||{}).tagName||'')){var m=document.getElementById('main');if(m&&!m.disabled)m.click()}
});
window.addEventListener('resize',function(){if(view==='lesson'&&document.getElementById('panel')){var s=curStep().s;if(s.k!=='tap')pan(s).show({hl:s.hl||[],screen:s.screen||run.lastScreen||null})}});
/* ---------- refresh: pull down on the lesson list, or tap "Check for updates" ---------- */
var refreshing=false,THRESH=90,ty=null,dyNow=0;
function ptrEl(){var e=document.getElementById('ptr');if(!e){e=document.createElement('div');e.id='ptr';e.className='ptr';e.setAttribute('role','status');document.body.appendChild(e)}return e}
function showPtr(text,prog,dy){var e=ptrEl();e.textContent=text;e.style.opacity=prog;e.style.transform='translate(-50%,'+Math.min((dy||120)*0.4,48)+'px)'}
function hidePtr(){var e=document.getElementById('ptr');if(e){e.style.opacity=0;e.style.transform='translate(-50%,0)'}}
function refreshApp(){
  if(refreshing)return;refreshing=true;
  showPtr('Checking for updates\u2026',1);
  var files=(window.APP_FILES||[]).concat(['sw.js']);
  /* probe with a unique URL so a saved offline copy can't answer: proves we really reached the server */
  fetch('version.js?t='+Date.now(),{cache:'reload'}).then(function(r){if(!r.ok)throw new Error('probe');return r.text()})
  .then(function(t){
    var m=/APP_VERSION\s*=\s*'([^']+)'/.exec(t);
    if(m&&m[1]===window.APP_VERSION){var e=new Error('latest');e.latest=true;throw e}
    showPtr('Updating'+(m?' to '+m[1]:'')+'\u2026',1);
    return Promise.all(files.map(function(f){return fetch(f,{cache:'reload'}).then(function(r){if(!r.ok)throw new Error(f)})}))})
  .then(function(){
    var p=[];
    if(window.caches)p.push(caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x)}))}));
    if(navigator.serviceWorker)p.push(navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.update().catch(function(){})}))}));
    return Promise.all(p);
  })
  .then(function(){location.reload()},function(e){refreshing=false;showPtr(e&&e.latest?'You\u2019re on the latest version ('+window.APP_VERSION+')':'Can\u2019t reach the server. Are you offline?',1);setTimeout(hidePtr,2800)});
}
scroller.addEventListener('touchstart',function(e){ty=(view==='path'&&!refreshing&&scroller.scrollTop<=0&&e.touches.length===1)?e.touches[0].clientY:null;dyNow=0},{passive:true});
scroller.addEventListener('touchmove',function(e){
  if(ty===null)return;var dy=e.touches[0].clientY-ty;
  if(dy>8&&scroller.scrollTop<=0){dyNow=dy;showPtr(dy>=THRESH?'Release to update':'Pull to update',Math.min(1,dy/THRESH),dy)}else{dyNow=0;hidePtr()}
},{passive:true});
scroller.addEventListener('touchend',function(){if(ty!==null&&dyNow>=THRESH)refreshApp();else if(!refreshing)hidePtr();ty=null;dyNow=0},{passive:true});
scroller.addEventListener('touchcancel',function(){ty=null;dyNow=0;if(!refreshing)hidePtr()},{passive:true});

renderPath();
})();
