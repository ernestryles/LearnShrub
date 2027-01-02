/* On-screen drawing of the SHRUB web editor (simplified). Same interface as Panel.
   A step uses it with ed:{v:'osc'|'fx'|'drums'|'seq'|'library'|'connect', ...state}. */
(function(){
var W=1000,H=520;
var TABS=['OSC','FX','MATRIX','GLOBAL','SEQ','DRUMS','LIBRARY'];
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
/* el(): tokens in t, containers it belongs to in p (a tap on CUTOFF also counts as FILTER) */
function el(t,inner,p,cls){return '<g class="el '+(cls||'')+'" data-t="'+t+'"'+(p?' data-p="'+p+'"':'')+'>'+inner+'</g>'}
function box(x,y,w,h,c,r){return '<rect class="shape '+(c||'e1')+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r==null?6:r)+'"/>'}
function rect(x,y,w,h,c,r){return '<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'"/>'}
function txt(x,y,s,c,a){return '<text class="et '+(c||'')+'" x="'+x+'" y="'+y+'"'+(a?' text-anchor="'+a+'"':'')+'>'+esc(s)+'</text>'}
function btn(x,y,w,h,s,t,c,p){return el(t,box(x,y,w,h,'e2 '+(c||''),5)+txt(x+w/2,y+h/2+5.5,s,'mid '+(c||'')),p)}
function knob(cx,cy,r,s,t,p,ring,ang){
  var a=ang==null?-40:ang;
  return el(t,'<circle class="hit" cx="'+cx+'" cy="'+cy+'" r="'+(r+12)+'"/>'+(ring?'<circle class="ering" cx="'+cx+'" cy="'+cy+'" r="'+(r+6)+'"/>':'')+
    '<circle class="shape ek" cx="'+cx+'" cy="'+cy+'" r="'+r+'"/><line class="ptr2" x1="'+cx+'" y1="'+(cy-r+4)+'" x2="'+cx+'" y2="'+(cy-r+13)+'" transform="rotate('+a+' '+cx+' '+cy+')"/>'+
    txt(cx,cy+r+19,s,'mid sm'),p);
}
function head(o){
  var s='',on={osc:'OSC',fx:'FX',drums:'DRUMS',seq:'SEQ',library:'LIBRARY',matrix:'MATRIX',global:'GLOBAL'}[o.v];
  s+=txt(20,40,'SHRUB','logo')+txt(20,62,'editor','sm dimt');
  var x=112,ws=[52,44,82,82,50,78,90];
  TABS.forEach(function(n,i){
    s+=el('tabs tab-'+n.toLowerCase(),box(x,14,ws[i],50,n===on?'eon':'e2',5)+txt(x+ws[i]/2,42,n,'mid')+(n===on?'<circle class="egreen" cx="'+(x+ws[i]/2)+'" cy="54" r="4"/>':''));
    x+=ws[i]+4;
  });
  s+=el('name',box(626,14,196,28,'e0',4)+txt(636,34,o.name||'BASS 808 HAWK MO','blue'));
  s+=btn(826,14,34,28,'\u25C0\uFE0E','prev arrows')+btn(864,14,34,28,'\u25B6\uFE0E','next arrows')+btn(904,14,82,28,'File \u25BE','file');
  s+=btn(626,48,58,28,'Undo','undo')+btn(688,48,38,28,'\u26A0\uFE0E','panic')+btn(730,48,88,28,'Sound: '+(o.linked?'off':'on'),'sound',o.linked?'':'grn');
  s+=el('connect',box(822,48,164,28,'e2 ggo',5)+txt(904,67,o.linked?'Connected':'Connect FM-1/SMK','mid sm2'));
  return s;
}
function foot(o){
  var s='',n=21,w=30,x0=14,y=452,keys='';
  for(var i=0;i<n;i++)keys+=rect(x0+i*w+1,y,w-2,56,'ewk',3);
  for(i=0;i<n-1;i++){if([2,6].indexOf(i%7)<0)keys+=rect(x0+(i+1)*w-9,y,18,33,'ebk',2)}
  s+=el('piano','<rect class="shape e0" x="'+(x0-4)+'" y="'+(y-5)+'" width="'+(n*w+8)+'" height="66" rx="5"/>'+keys);
  s+=btn(662,456,74,46,'LATCH','latch')+btn(744,456,64,46,'\u25B6\uFE0E','play','grn')+btn(814,456,64,46,'\u25CF','rec','red');
  return s;
}
function osc(o){
  var s='';
  s+=el('subnoise',box(14,86,96,166,'e1')+txt(24,108,'SUB')+txt(24,186,'NOISE')+'<path class="ewave" d="M24 140 q12 -24 24 0 t24 0 t24 0"/><path class="ewave" d="M24 220 l8 -12 7 20 7 -24 8 22 7 -16 8 18 8 -22 8 16"/>');
  function oscp(x,n,t,on){
    return el(t,box(x,86,226,166,'e1')+(on?rect(x+10,97,13,13,'elit',3):rect(x+10,97,13,13,'eoff',3))+txt(x+30,109,n)+rect(x+10,118,206,62,'escr',4)+
      '<path class="'+(on?'ewy':'ewg')+'" d="M'+(x+20)+' 170 L'+(x+74)+' 128 L'+(x+74)+' 170 L'+(x+132)+' 128 L'+(x+132)+' 170 L'+(x+202)+' 128"/><path class="ewave dimw" d="M'+(x+34)+' 140 q28 -26 56 0 t56 0 t56 0"/>')+
      knob(x+52,206,15,'WT POS',t+'-pos',t,false,-110)+knob(x+172,206,15,'LEVEL',t+'-level',t,false,60);
  }
  s+=oscp(118,'OSC A','osca',true)+oscp(352,'OSC B','oscb',false);
  var f=o.filt,cx=o.cut?-60:45;
  s+=el('filter',box(586,86,266,166,'e1')+rect(596,97,13,13,f?'eblue':'eoff',3)+txt(616,109,'FILTER')+rect(596,118,150,92,'escr',4)+
    '<path class="'+(f?'efon':'efoff')+'" d="M597 208 V146 H'+(o.cut?630:680)+' q12 -8 18 4 L'+(o.cut?690:738)+' 208 Z"/>');
  ['A','B','N','S'].forEach(function(n,i){var on=f&&i===0;s+=el('filt-'+n.toLowerCase()+' filt-row',box(596+i*38,216,36,28,on?'ebl':'e2',4)+txt(614+i*38,236,n,'mid'),'filter')});
  s+=knob(782,130,17,'CUTOFF','cutoff','filter',o.lfo,cx)+knob(782,200,15,'RES','res','filter',false,-100);
  s+=txt(828,134,'','sm');
  s+=el('master',box(860,86,126,166,'e1')+txt(870,109,'MASTER'))+knob(923,166,22,'VOLUME','volume','master',false,-20);
  // lower half
  s+=el('macros',box(14,260,96,180,'e3')+txt(24,282,'MACROS','sm')+[0,1,2,3].map(function(i){return '<circle class="ek" cx="44" cy="'+(306+i*34)+'" r="12"/>'+txt(66,311+i*34,'\u2725','blue')}).join(''));
  s+=el('envs',box(118,260,226,180,'e3')+rect(128,302,206,96,'escr',4)+'<path class="efon" d="M130 396 L146 314 L186 344 H278 L322 396 Z"/>'+txt(136,424,'ATTACK','sm')+txt(212,424,'DECAY','sm')+txt(274,424,'RELEASE','sm'));
  ['ENV 1','ENV 2','ENV 3'].forEach(function(n,i){s+=el('env'+(i+1),box(120+i*75,262,72,32,i===0?'eon':'e2',4)+txt(156+i*75,284,n,'mid sm'),'envs')});
  s+=el('lfos',box(352,260,326,180,'e3')+rect(362,302,218,76,'escr',4)+'<path class="efon" d="M364 376 L471 308 L578 376 Z"/>');
  ['LFO 1','LFO 2','LFO 3','LFO 4'].forEach(function(n,i){s+=el('lfo'+(i+1),box(354+i*81,262,78,32,i===0?'ebl':'e2',4)+txt(393+i*81,284,'\u2725 '+n,'mid sm'),'lfos')});
  s+=knob(630,328,17,'RATE','rate','lfos',false,10);
  s+=el('depth',box(362,390,306,38,'e0',4)+txt(374,415,o.lfo?'CUTOFF':'\u2013','sm blue')+rect(472,406,180,6,'etrk',3)+(o.lfo?rect(562,405,46,8,'eorg',3):'')+rect(o.lfo?602:556,399,13,20,'ehan',3),'lfos');
  s+=el('chaos',box(686,260,300,180,'e3')+txt(698,282,'CHAOS','sm')+'<path class="ewg" d="M736 370 c30 -90 90 -70 80 0 s-90 40 -40 -30 s150 -50 130 20 s-110 50 -90 -20"/>');
  if(o.drag)s+='<path class="edrag" d="M394 262 C430 150 640 40 770 120"/><path class="edragh" d="M754 104 L773 122 L748 128 Z"/>';
  return s;
}
function fx(o){
  var s='',names=['DISTORTION','CHORUS','DELAY','COMPRESSOR','REVERB','EMPTY','EMPTY'],on=o.on||[];
  s+=el('rack',box(14,86,300,354,'e1')+txt(26,110,'RACK'));
  names.forEach(function(n,i){
    var y=122+i*44,lit=on.indexOf(n)>=0,e=n==='EMPTY',k=e?'slot'+(i+1):n.toLowerCase();
    s+=el('fx-name fxn-'+k,box(82,y,150,34,'e0',4)+txt(92,y+22,n+(e?' \u25BE':''),'sm'+(e?' dimt':'')),'rack');
    s+=el('fx-light fxl-'+k,'<rect class="hit" x="24" y="'+y+'" width="54" height="34"/>'+txt(28,y+22,i+1,'sm')+'<circle class="shape '+(lit?'epur':'eoff')+'" cx="60" cy="'+(y+17)+'" r="11"/>','rack');
    s+=el('fx-move',box(238,y,30,34,'e2',4)+txt(253,y+22,'\u25B2','mid sm')+box(274,y,30,34,'e2',4)+txt(289,y+22,'\u25BC','mid sm'),'rack');
  });
  ['DISTORTION','CHORUS','DELAY'].forEach(function(n,i){
    var y=86+i*120,lit=on.indexOf(n)>=0,k=n.toLowerCase();
    s+=el('fxp-'+k,box(324,y,662,112,'e3')+txt(340,y+25,n,lit?'pur':'dimt')+rect(340,y+38,170,62,'escr',4)+
      (n==='DELAY'?[0,1,2,3].map(function(j){return rect(352+j*40,y+92-46/(1+j*0.7),5,46/(1+j*0.7),lit?'epur':'eoff',1)}).join(''):'<path class="ewg" d="M346 '+(y+90)+' q40 -60 80 -20 t76 -20"/>'));
    (n==='DELAY'?['TIME','FEEDBACK','MIX']:n==='CHORUS'?['RATE','DEPTH','MIX']:['DRIVE','LEVEL','MIX']).forEach(function(kn,j){s+=knob(610+j*140,y+52,19,kn,'fxk-'+k+'-'+kn.toLowerCase(),'fxp-'+k,false,[-30,20,60][j])});
  });
  return s;
}
var DR=['RIDE','OP HAT','FM PERC','COWBELL','HI TOM','CL HAT','LO TOM','SNARE 2','CLAP','SNARE 1','KICK 2','KICK 1'];
/* row colors, faint when empty (V2.74) and bright when lit (V2.76): yellow hats and ride, green percussion, purple toms, red snares and clap, blue kicks */
var DC=['ty','ty','tg','tg','tp','ty','tp','tr','tr','tr','tb','tb'];
function drums(o){
  var s='',pat=o.pat||{},acc=o.acc||[];
  s+=btn(14,86,82,32,'\u25B6\uFE0E PLAY','dplay play','grn');
  for(var i=0;i<8;i++)s+=el('patterns d'+(i+1),box(104+i*42,86,39,32,(o.sel||1)===i+1?'ebl':'e2',4)+txt(123.5+i*42,107,'D'+(i+1),'mid sm'));
  s+=btn(452,86,66,32,'LEN 16','len')+btn(526,86,124,32,'SHIFT \u25C0\uFE0E \u25B6\uFE0E','shift')+btn(658,86,126,32,'KIT CLASSIC','kit')+btn(792,86,92,32,'BEATS \u25BE','beats')+btn(892,86,94,32,'CLEAR','clear');
  var y0=126,rh=26.4,x0=132,cw=53.4;
  DR.forEach(function(n,r){
    var y=y0+r*rh,k=n.toLowerCase().replace(' ',''),cells='';
    s+=el('drumrow row-'+k,box(14,y,112,rh-3,'e2',3)+txt(22,y+18,n,'dl2'));
    for(var c=0;c<16;c++){
      var on=(pat[k]||[]).indexOf(c+1)>=0;
      s+=el('grid '+k+' '+k+(c+1),box(x0+c*cw,y,cw-3,rh-3,on?(acc.indexOf(k+(c+1))>=0?'eacc ':'ehit ')+DC[r]:((c>>2)%2?'ec2 ':'ec1 ')+DC[r],2));
    }
  });
  return s;
}
function seq(o){
  var s='',lanes=o.lanes||['EMPTY'];
  s+=btn(14,86,86,30,'\u25B6\uFE0E PLAY','splay play','grn')+btn(106,86,80,30,'\u25CF REC','srec rec','red')+el('bpm',box(192,86,96,30,'e0',4)+txt(202,106,'BPM 120','sm'))+(o.count?el('count',txt(300,106,o.count,'mid0')):'');
  s+=btn(760,86,110,30,'EXPORT SEQ','export','')+btn(876,86,110,30,'IMPORT SEQ','import','');
  s+=el('clips',box(14,122,972,42,'e3')+txt(24,148,'CLIPS','sm')+rect(84,128,110,30,'ebl',4)+txt(94,148,'\u25B6\uFE0E SEQ 1','sm'));
  s+=el('song',box(14,168,972,26,'e3')+txt(24,186,'SONG','sm')+txt(84,186,'No parts yet','sm dimt'));
  for(var i=0;i<8;i++){
    var n=lanes[i]||'EMPTY',e=n==='EMPTY';
    s+=el('lanes lane'+(i+1),box(14,199+i*30.3,166,27.5,(o.cur||1)===i+1?'eon':'e2',3)+txt(24,218+i*30.3,i+1,'sm')+txt(46,218+i*30.3,n,'sm '+(e?'dimt':n==='CUTOFF'?'blue':'grn')));
  }
  var cur=lanes[(o.cur||1)-1]||'EMPTY';
  s+=btn(186,199,104,30,cur+' \u25BE','lanemenu')+btn(296,199,72,30,'1 BAR','lanelen')+btn(374,199,74,30,'CLEAR','lclear');
  var x0=228,y0=234,rw=758,rh=206,g='';
  g+=box(186,y0,800,rh,'escr2',4);
  if(cur==='NOTES'||cur==='POLY'){
    for(i=0;i<13;i++){var bk=[1,3,6,8,10].indexOf((12-i)%12)>=0;g+=rect(188,y0+i*15.8+1,38,14.4,bk?'ebk':'ewk',1);if(bk)g+=rect(x0,y0+i*15.8+1,rw-2,14.4,'erow',0)}
    for(i=0;i<=16;i++)g+='<line class="'+(i%4?'egl':'egl2')+'" x1="'+(x0+i*47.2)+'" y1="'+(y0+1)+'" x2="'+(x0+i*47.2)+'" y2="'+(y0+rh-1)+'"/>';
    (o.notes||[]).forEach(function(q){g+=rect(x0+q[0]*47.2+1,y0+(12-q[1])*15.8+1.5,(q[2]||1)*47.2-3,13.4,'enote',2)});
  } else if(cur==='CUTOFF'){
    for(i=0;i<=16;i++)g+='<line class="'+(i%4?'egl':'egl2')+'" x1="'+(x0+i*47.2)+'" y1="'+(y0+1)+'" x2="'+(x0+i*47.2)+'" y2="'+(y0+rh-1)+'"/>';
    g+='<path class="efon" d="M228 438 L228 400 L416 270 L605 390 L794 256 L984 400 V438 Z"/>'+[[228,400],[416,270],[605,390],[794,256]].map(function(p){return '<circle class="edot" cx="'+p[0]+'" cy="'+p[1]+'" r="7"/>'}).join('');
  } else g+=txt(586,342,'Lane is empty: double-click for NOTES','mid dimt');
  s+=el('roll',g);
  /* the lane type menu (NOTES, POLY, BASS, PERF since V2.92) */
  if(o.lanemenu)s+=rect(184,231,150,148,'emenu',5)+['NOTES','POLY','BASS','PERF'].map(function(n,i){return el('m-'+n.toLowerCase(),box(190,236+i*35,138,32,'e2',4)+txt(204,257+i*35,n,n===cur?'grn':''))}).join('');
  return s;
}
function library(o){
  var s='',cs=['#d9803f','#d9803f','#d9803f','#4fa7c8','#4fa7c8','#8d7ad0','#6fb553','#6fb553','#c9a53c','#c9a53c','#c0588c'];
  s+=btn(14,86,150,34,'Get from FM-1','get')+btn(170,86,142,34,'Send to FM-1','send','grn')+btn(318,86,88,34,'Bank \u25BE','bank')+btn(412,86,150,34,'Restore Factory','restore');
  s+=el('meters',box(570,86,416,34,'e3')+txt(582,108,'PRESETS','sm')+rect(660,99,110,8,'etrk',3)+rect(660,99,22,8,'elit',3)+txt(786,108,'STORAGE','sm')+rect(868,99,106,8,'etrk',3)+rect(868,99,16,8,'elit',3));
  s+=el('liblist',box(14,128,200,312,'e3')+txt(24,150,'SHRUB FACTORY','sm blue')+['001 BASS 808','002 ACID WT','003 BITTERBOT','004 BLACKMASK','005 DARK WEIGHT','006 DRILL','007 FUNKMOGUE','008 ORGAN BASS','009 THE REALEST','010 THREE OH'].map(function(n,i){return txt(24,178+i*26,n,'sm')}).join(''));
  var g='';
  for(var r=0;r<7;r++)for(var c=0;c<6;c++){
    var i=r*6+c,x=222+c*128,y=128+r*44.8;
    g+=rect(x,y,124,41,'e2',4)+'<rect x="'+x+'" y="'+y+'" width="5" height="41" rx="2" fill="'+cs[Math.min(10,Math.floor(i/4))]+'"/>'+txt(x+14,y+26,('00'+(i+1)).slice(-3),'sm');
  }
  s+=el('bank-grid','<rect class="shape e0" x="218" y="124" width="768" height="318" rx="5"/>'+g);
  if(o.bankmenu)s+=rect(318,122,250,56,'emenu',5)+el('savebank',box(324,128,238,44,'e2',4)+txt(338,156,'Save Bank As\u2026',''));
  return s;
}
function connect(){
  var s='';
  s+=el('laptop','<rect class="shape e2" x="70" y="96" width="380" height="250" rx="16"/><rect class="escr" x="88" y="114" width="344" height="214" rx="6"/><path class="shape e1" d="M34 352 H486 L516 390 Q518 398 508 398 H12 Q2 398 4 390 Z"/>'+
    txt(260,180,'shrub.audio/editor','mid')+txt(260,214,'Chrome or Edge','mid dimt')+'<rect class="ggo e2" x="170" y="246" width="180" height="40" rx="6"/>'+txt(260,272,'Connect FM-1/SMK','mid sm2'));
  s+=el('cable','<path class="hitl" d="M510 380 C580 460 600 230 676 262"/><path class="shape ecab" d="M510 380 C580 460 600 230 676 262"/>'+txt(588,440,'USB','mid'));
  var k='';for(var i=0;i<9;i++)k+=rect(696+i*31,330,27,56,'ewk',12);for(i=0;i<8;i++)if([2,6].indexOf(i)<0)k+=rect(714+i*31,288,24,38,'ebk',11);
  s+=el('fm1','<rect class="shape body2" x="676" y="150" width="306" height="252" rx="18"/><rect class="escr" x="752" y="166" width="120" height="96" rx="6"/>'+txt(812,220,'SHRUB','mid logo2')+
    [[704,186],[732,186],[704,226],[732,226],[894,186],[916,186],[938,186],[960,186]].map(function(p){return '<circle class="ek" cx="'+p[0]+'" cy="'+p[1]+'" r="9"/>'}).join('')+[0,1,2,3].map(function(i){return rect(884+i*22,214,18,14,'e2',3)+rect(884+i*22,236,18,14,'e2',3)}).join('')+k+txt(829,432,'FM-1','mid'));
  return s;
}
var MENU=[['Init Preset','m-init'],['TTS Preset\u2026','m-tts'],['Open Patch\u2026','m-open'],['Save to FM-1 User Presets\u2026','m-fm1'],['Save Patch to Disk (.shrub)\u2026','m-disk'],['Share This Preset\u2026','m-share'],['Update FM-1 Firmware\u2026','m-update']];
function menu(){
  return '<rect class="emenu" x="668" y="46" width="320" height="311" rx="6"/>'+MENU.map(function(m,i){return el('filemenu '+m[1],box(676,54+i*43,304,38,'e2',4)+txt(690,79+i*43,m[0],''))}).join('');
}
var VIEW={osc:osc,fx:fx,drums:drums,seq:seq,library:library};
function build(o){
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(o.v==='connect'?'A computer connected to an FM-1 with a USB cable':'The SHRUB web editor')+'" xmlns="http://www.w3.org/2000/svg"><rect class="body" x="4" y="4" width="'+(W-8)+'" height="'+(H-8)+'" rx="14"/>';
  if(o.v==='connect')s+=connect();
  else{s+=VIEW[o.v](o)+foot(o)+head(o);if(o.menu)s+=menu()}
  return s+'</svg>';
}
var state={root:null,svg:null,els:[],cb:null,tapMode:false,z:null};
function mount(root,o){
  state.z=o&&o.z; /* the part of the picture a phone shows on a tap question */
  root.classList.add('ed');
  root.innerHTML=build(o||{v:'osc'});
  state.root=root;state.svg=root.querySelector('svg');state.els=[].slice.call(root.querySelectorAll('.el'));
  root.addEventListener('click',function(e){
    if(!state.tapMode||!state.cb)return;
    var g=e.target.closest&&e.target.closest('.el');if(!g)return;
    state.cb((g.getAttribute('data-t')+' '+(g.getAttribute('data-p')||'')).trim().split(' '),g);
  });
}
function has(list,hl){return list&&list.split(' ').some(function(t){return hl.indexOf(t)>=0})}
function show(o){
  o=o||{};var hl=o.hl||[],nodes=[];
  state.tapMode=!!o.tap;state.cb=o.onTap||null;
  state.root.classList.toggle('tapmode',state.tapMode);
  state.root.classList.toggle('dim',hl.length>0);
  state.els.forEach(function(g){
    var on=hl.length&&has(g.getAttribute('data-t'),hl);
    g.classList.remove('good','bad');
    g.classList.toggle('hl',!!on);
    g.classList.toggle('lit',!on&&!!hl.length&&has(g.getAttribute('data-p'),hl));
    if(on)nodes.push(g);
  });
  var narrow=state.root.clientWidth<600&&!state.tapMode,vb='0 0 '+W+' '+H;
  if(narrow&&nodes.length){
    var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
    nodes.forEach(function(n){try{var b=n.getBBox();x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.width);y1=Math.max(y1,b.y+b.height)}catch(e){}});
    if(x1>0){
      var w=Math.min(W,Math.max(x1-x0+90,430)),h=Math.min(H,Math.max(y1-y0+60,w*0.56));
      var x=Math.max(0,Math.min(W-w,(x0+x1)/2-w/2)),y=Math.max(0,Math.min(H-h,(y0+y1)/2-h/2));
      if(w>=W*0.92){x=0;w=W}
      vb=[x,y,w,h].map(function(v){return v.toFixed(0)}).join(' ');
    }
  }
  if(state.z&&state.root.clientWidth<600)vb=state.z.join(' ');
  state.svg.setAttribute('viewBox',vb);
}
window.EdPanel={mount:mount,show:show,mark:function(g,c){g.classList.add(c)}};
})();
