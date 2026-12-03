/* player.js - Pemutar: loop, audio, konfigurasi, Tap sync */
var paused=false,pauseAt=0,seeking=false,TAPREL=false;
/* Klip dari tengah lagu: timestamp LRC dihitung dari lagu asli, audio klip mulai dari 0. Geser semua timing sebesar 'Klip dimulai di'. */
function clipStart(){var v=($('cs').value||'').trim(),m=v.match(/^(\d+):(\d+(?:\.\d+)?)$/);return m?(+m[1])*60+(+m[2]):(parseFloat(v)||0)}
function clipLyrics(){
  var cs=clipStart(),txt=$('ly').value;if(!cs||!TAPS||TAPREL)return {txt:txt,taps:TAPS};
  var out=[],T=[],i=0;
  txt.split('\n').forEach(function(l){
    if(!l.trim()){if(out.length&&out[out.length-1]!=='')out.push('');return}
    var q=TAPS[i++];if(!q||q.e-cs<=.05)return;
    out.push(l);T.push({s:Math.max(0,q.s-cs),e:q.e-cs})});
  return {txt:out.join('\n').trim(),taps:T}}
function loop(now){
  if(!run)return;requestAnimationFrame(loop);
  var dt=Math.min(.12,(now-last)/1000);last=now;
  var t=audio?audio.currentTime:(paused?pauseAt:(now-t0)/1000);
  if(an){an.getByteFrequencyData(adat);var b=0;for(var i=1;i<7;i++)b+=adat[i];b/=6;if(b>bavg*1.2&&b>90)beat=1;bavg+=(b-bavg)*.08}
  else{var bp=+$('bpm').value||90;beat=Math.pow(1-((t*bp/60)%1),3)}
  beat*=an?.9:1;
  scene(t+OFS,dt,BG);compose(t+OFS,dt,BG);
  if(!seeking){var sk=$('sk');if(sk&&dur)sk.value=Math.min(1000,t/dur*1000)}
  if(t>=dur+.8||(audio&&audio.ended)){if(recOn)stopRec();else restart()}}
function restart(){cur=0;camX=60;t0=performance.now();paused=false;pauseAt=0;setPauseUI();if(audio){audio.currentTime=0;var pp=audio.play();if(pp&&pp.catch)pp.catch(function(){})}}
function msg(t){var e=$('msg');e.textContent=t;e.style.display=t?'block':'none'}
function loadAudio(cb){
  var f=$('au').files[0];
  if(audio){audio.pause();audio=null}
  if(!f){an=null;dest=null;dur=Math.max(12,$('ly').value.split('\n').filter(Boolean).length*2.4);if(TAPS&&TAPS.length)dur=Math.max(dur,TAPS[TAPS.length-1].e-(TAPREL?0:clipStart())+1);cb();return}
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);audio=new Audio(url);
  audio.onloadedmetadata=function(){dur=audio.duration;
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    src=actx.createMediaElementSource(audio);an=actx.createAnalyser();an.fftSize=512;adat=new Uint8Array(an.frequencyBinCount);dest=actx.createMediaStreamDestination();
    src.connect(an);an.connect(actx.destination);an.connect(dest);actx.resume();cb()}}
function cfg(){
  LGK=$('lg').value;LG=LANGS[LGK];FN=$('fn').value.trim()||('main.'+LG[1]);BG=BGS[$('bgs').value];STY=$('sty').value;
  MODE=$('mode').value;CD=+$('cd').value;STR=$('str').checked&&MODE!='p'&&BG.st!='i';GL=$('fxg').checked;EMO=$('emo').checked;LN=$('lnum').checked||BG.st=='n';
  var thv=$('th').value;if(thv=='auto')thv=AUTO[$('bgs').value]||'neon';Object.assign(PAL,BASEP,PALS[thv]);EMC={};
  $('emoc').value.split(',').forEach(function(p){var q=p.split('=');if(q.length==2&&q[0].trim()&&q[1].trim())EMC[q[0].trim().toLowerCase()]=q[1].trim()});RED.cus={};$('redw').value.split(',').forEach(function(w){w=w.trim().toLowerCase();if(w)RED.cus[w]=1});ideCfg()}
function start(){
  if(!$('ly').value.trim()){$('terr').textContent='Lirik masih kosong. Tempel lirik terlebih dahulu.';return}$('terr').textContent='';
  cfg();try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}
  loadAudio(function(){var cl=clipLyrics(),TS0=TAPS;if(cl.taps&&!cl.taps.length){$('terr').textContent='Tidak ada lirik pada bagian klip ini. Cek kolom "Klip dimulai di".';return}TAPS=cl.taps;L=build(cl.txt,.6,dur);TAPS=TS0;if(BG.st=='i')L.forEach(function(o){o.ind=1});document.body.classList.add('play');paused=false;pauseAt=0;run=true;cur=0;camX=60;OFS=0;t0=performance.now();last=t0;if(audio)audio.play();requestAnimationFrame(loop)})}
var tp=null;
function startTap(){
  if(!$('au').files[0]){$('terr').textContent='Pilih berkas audio terlebih dahulu untuk menggunakan Sinkronisasi Tap.';return}
  var ls=$('ly').value.split('\n').map(function(l){return l.trim()}).filter(Boolean);
  if(!ls.length){$('terr').textContent='Lirik masih kosong. Tempel lirik terlebih dahulu.';return}
  $('terr').textContent='';try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}
  loadAudio(function(){
    tp={ls:ls,i:0,taps:[],down:false,ts:0};audio.playbackRate=.75;
    $('tapui').style.display='flex';tapShow();audio.play()})}
function tapShow(){
  $('tapn').textContent=(tp.i+1)+' / '+tp.ls.length;$('tapx').textContent=tp.ls[tp.i]||'';$('tapnext').textContent=tp.ls[tp.i+1]||'(baris terakhir)'}
function tapEnd(){if(audio){audio.pause();audio.playbackRate=1}$('tapui').style.display='none';tp=null}
$('tapui').addEventListener('pointerdown',function(e){
  if(!tp||tp.down||e.target.tagName=='BUTTON')return;tp.down=true;tp.ts=audio.currentTime});
function tapUp(e){
  if(!tp||!tp.down)return;tp.down=false;var n=audio.currentTime;
  tp.taps[tp.i]={s:tp.ts,e:Math.max(tp.ts+.25,n)};tp.i++;
  if(tp.i>=tp.ls.length){TAPS=tp.taps;TAPREL=true;$('tst').textContent='Sinkronisasi tersimpan ('+TAPS.length+' baris)';tapEnd();start();return}
  tapShow()}
$('tapui').addEventListener('pointerup',tapUp);
$('tapui').addEventListener('pointercancel',tapUp);
$('tapundo').onclick=function(){if(!tp)return;tp.i=Math.max(0,tp.i-1);tp.taps.length=tp.i;tp.down=false;audio.currentTime=Math.max(0,(tp.i>0?tp.taps[tp.i-1].e:0)-.5);tapShow()};
$('tapcancel').onclick=tapEnd;
$('tap').onclick=startTap;
$('ly').addEventListener('input',function(){TAPS=null;$('tst').textContent=''});
$('lg').onchange=function(){var v=$('fn').value.trim();if(v)$('fn').value=v.replace(/\.[^.]*$/,'')+'.'+LANGS[$('lg').value][1]};
function nudge(d){OFS+=d;msg('Lirik '+(OFS>=0?'+':'')+OFS.toFixed(2)+' detik (+ = lebih awal)');clearTimeout(nudge.h);nudge.h=setTimeout(function(){if(!recOn)msg('')},1500)}
$('lp').onclick=function(){nudge(.1)};
$('lm').onclick=function(){nudge(-.1)};
