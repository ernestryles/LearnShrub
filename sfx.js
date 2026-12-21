/* Tiny synthesized sound effects (Web Audio). No audio files. */
(function(){
var ctx=null,muted=false;
function ac(){
  if(!ctx){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{ctx=new C()}catch(e){return null}}
  if(ctx.state==='suspended'){try{ctx.resume()}catch(e){}}
  return ctx;
}
function tone(f,t0,dur,type,vol,f2){
  var c=ac();if(!c)return;
  var t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);
  if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+0.05);
}
var S={
  right:function(){tone(659,0,.14,'triangle',.22);tone(988,.09,.28,'triangle',.22)},
  wrong:function(){tone(230,0,.2,'sawtooth',.09,150);tone(170,.15,.3,'sawtooth',.09,105)},
  pop:function(){tone(520,0,.08,'sine',.14,820)},
  done:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.11,.22,'triangle',.2)});tone(1047,.46,.6,'triangle',.16);tone(784,.46,.6,'triangle',.12);tone(659,.46,.6,'triangle',.1)}
};
window.SFX={
  play:function(n){if(muted||!S[n])return;try{S[n]()}catch(e){}},
  setMuted:function(m){muted=!!m},
  isMuted:function(){return muted}
};
})();
