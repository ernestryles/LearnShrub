/* On-screen FM-1 panel. Elements carry tokens; Panel.show() lights them up. */
(function(){
var W=1000,H=520;
var NOTES=['F','F#','G','G#','A','A#','B','C','C#','D','D#','E','F','F#','G','G#','A','A#','B','C','C#','D','D#','E','F','F#','G'];
var DEF={h:'HOME',sub:'CATEGORY \u00b7 PRESET',labels:['CUTOFF','RES','A POS','B POS']};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

function knob(cx,cy,r,label,toks,id){
  return '<g class="el knob" data-t="'+toks+'" data-id="'+id+'"><circle class="hit" cx="'+cx+'" cy="'+cy+'" r="'+(r+14)+'"/>'+
  '<circle class="shape" cx="'+cx+'" cy="'+cy+'" r="'+r+'"/><circle class="ring" cx="'+cx+'" cy="'+cy+'" r="'+(r-7)+'"/>'+
  '<line class="ptr" x1="'+cx+'" y1="'+(cy-r+6)+'" x2="'+cx+'" y2="'+(cy-r+17)+'" transform="rotate(-35 '+cx+' '+cy+')"/>'+
  '<text class="lbl" x="'+cx+'" y="'+(cy+r+19)+'">'+label+'</text></g>';
}
function btn(x,y,w,h,label,toks,id){
  return '<g class="el btn" data-t="'+toks+'" data-id="'+id+'"><rect class="shape" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="7"/>'+
  '<text class="lbl in" x="'+(x+w/2)+'" y="'+(y+h/2+4)+'">'+label+'</text></g>';
}
function build(){
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="FM-1 front panel" xmlns="http://www.w3.org/2000/svg">';
  s+='<rect class="body" x="4" y="4" width="'+(W-8)+'" height="'+(H-8)+'" rx="22"/>';
  s+=knob(80,78,30,'MASTER','master knobs','master')+knob(180,78,30,'SELECT','select knobs','select');
  s+=knob(80,178,30,'PRESETS','presets knobs','presets')+knob(180,178,30,'ALGORITHM','algorithm knobs','algorithm');
  s+=btn(36,262,70,34,'OCT \u2212','octm buttons','octm')+btn(122,262,70,34,'OCT +','octp buttons','octp');
  // display
  s+='<g class="el disp" data-t="screen" data-id="screen"><rect class="screen" x="240" y="34" width="320" height="196" rx="10"/>'+
     '<text id="p-h" class="dh" x="262" y="86"></text><text id="p-sub" class="ds" x="262" y="116"></text>';
  for(var i=0;i<4;i++){
    var x=262+i*76;
    s+='<line class="dl" x1="'+x+'" y1="168" x2="'+(x+60)+'" y2="168"/><text id="p-l'+i+'" class="dk" x="'+(x+30)+'" y="196"></text>';
  }
  s+='<g id="p-list"></g></g>';
  for(var k=0;k<4;k++) s+=knob(616+k*100,78,26,'KNOB '+(k+1),'k'+(k+1)+' knobs','k'+(k+1));
  var r1=['FX','SEL','ENV','LFO','EDIT','GLO'],r2=['HOME','SAVE','ARP','SEQ','PLAY','REC'];
  r1.forEach(function(n,c){s+=btn(580+c*66,166,58,36,n,n.toLowerCase()+' buttons',n.toLowerCase())});
  r2.forEach(function(n,c){s+=btn(580+c*66,222,58,36,n,n.toLowerCase()+' buttons',n.toLowerCase())});
  // keys: rounded like the real FM-1. Upper row = sharps/flats, lower row = natural notes.
  var X0=20,KW=60,YB=410,HB=96,YT=324,HT=68,wi=-1,bi=0,whites='',blacks='';
  for(var i=0;i<27;i++){
    var n=NOTES[i],oct=i<7?3:(i<19?4:5),grp=(i<19?'seqkeys':'drumkeys');
    if(n.indexOf('#')<0){
      wi++;
      var t='keys keys-white key'+i+' w'+(wi+1)+' n:'+n+' '+grp;
      var lab=n+((n==='C'||i===0)?oct:'');
      var kx=X0+wi*KW+2,kcx=X0+wi*KW+KW/2;
      whites+='<g class="el key wk" data-t="'+t+'" data-id="key'+i+'"><rect class="shape" x="'+kx+'" y="'+YB+'" width="'+(KW-4)+'" height="'+HB+'" rx="27"/><rect class="slot" x="'+(kcx-2)+'" y="'+(YB+18)+'" width="4" height="40" rx="2"/><text class="kl" x="'+kcx+'" y="'+(YB+HB-14)+'">'+lab+'</text></g>';
    } else {
      bi++;
      var cx=X0+(wi+1)*KW;
      var t2='keys keys-black key'+i+' b'+bi+' n:'+n+' '+grp;
      blacks+='<g class="el key bk" data-t="'+t2+'" data-id="key'+i+'"><rect class="shape" x="'+(cx-23)+'" y="'+YT+'" width="46" height="'+HT+'" rx="23"/><rect class="slot" x="'+(cx-2)+'" y="'+(YT+14)+'" width="4" height="30" rx="2"/></g>';
    }
  }
  s+=whites+blacks+'</svg>';
  return s;
}
var CSS='';
var state={root:null,svg:null,els:[],cb:null,tapMode:false};
function mount(root){
  root.innerHTML=build();
  state.root=root; state.svg=root.querySelector('svg');
  state.els=[].slice.call(root.querySelectorAll('.el'));
  root.addEventListener('click',function(e){
    if(!state.tapMode||!state.cb)return;
    var el=e.target.closest&&e.target.closest('.el'); if(!el)return;
    state.cb(el.getAttribute('data-t').split(' '),el);
  });
}
function match(el,hl){
  var t=el.getAttribute('data-t').split(' ');
  for(var i=0;i<hl.length;i++) if(t.indexOf(hl[i])>=0) return true;
  return false;
}
function show(o){
  o=o||{};
  var hl=o.hl||[], sc=o.screen||DEF;
  state.tapMode=!!o.tap; state.cb=o.onTap||null;
  state.root.classList.toggle('tapmode',state.tapMode);
  state.root.classList.toggle('dim',hl.length>0);
  var nodes=[];
  state.els.forEach(function(el){
    var on=hl.length&&match(el,hl);
    el.classList.remove('good','bad');
    el.classList.toggle('hl',!!on);
    if(on) nodes.push(el);
  });
  var q=function(id){return state.root.querySelector('#'+id)};
  q('p-h').textContent=sc.h; q('p-sub').textContent=sc.list?'':sc.sub;
  for(var i=0;i<4;i++) q('p-l'+i).textContent=(sc.labels&&sc.labels[i])||'';
  // screen:{h,list:[12 names],cur:n} draws SHRUB's full-screen menu instead of the four labels
  state.root.classList.toggle('lst',!!sc.list); q('p-h').setAttribute('y',sc.list?64:86);
  q('p-list').innerHTML=sc.list?sc.list.map(function(t,i){
    var x=262+(i>5?146:0),y=92+(i%6)*24,on=i===sc.cur;
    return (on?'<rect class="lc" x="'+(x-8)+'" y="'+(y-17)+'" width="140" height="23" rx="6"/>':'')+'<text class="li'+(on?' on':'')+'" x="'+x+'" y="'+y+'">'+esc(t)+'</text>';
  }).join(''):'';
  state.root.classList.toggle('scr',!!o.screen);
  // zoom on narrow containers
  var narrow=state.root.clientWidth<600&&!state.tapMode;
  var vb='0 0 '+W+' '+H;
  if(narrow&&nodes.length){
    var all=nodes.slice(); if(o.screen) all.push(state.root.querySelector('.disp'));
    var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
    all.forEach(function(n){try{var b=n.getBBox();x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.width);y1=Math.max(y1,b.y+b.height)}catch(e){}});
    // a list is only readable up close: frame the screen itself, with the SEL button beside it
    if(sc.list){x0=250;x1=665;y0=70;y1=200}
    if(x1>0){
      var w=Math.max(x1-x0+110,420),h=Math.max(y1-y0+90,w*0.6);
      w=Math.min(w,W);h=Math.min(h,H);
      var cx=(x0+x1)/2,cy=(y0+y1)/2;
      var x=Math.max(0,Math.min(W-w,cx-w/2)),y=Math.max(0,Math.min(H-h,cy-h/2));
      if(w>=W*0.92){x=0;w=W}
      vb=x.toFixed(0)+' '+y.toFixed(0)+' '+w.toFixed(0)+' '+h.toFixed(0);
    }
  }
  state.svg.setAttribute('viewBox',vb);
  state.root.classList.toggle('scroll',state.root.clientWidth<680&&state.tapMode);
}
function mark(el,cls){el.classList.add(cls)}
window.Panel={mount:mount,show:show,mark:mark};
})();
