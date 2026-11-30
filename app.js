(function(){
var $=function(i){return document.getElementById(i)};
var W=1080,H=1920,cv=$('c'),x=cv.getContext('2d');
var sc=document.createElement('canvas');sc.width=W;sc.height=H;var s=sc.getContext('2d');
var sm=document.createElement('canvas');sm.width=W/8;sm.height=H/8;var m=sm.getContext('2d');
var FONT='ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace',FS=96,LH=170;
var PAL={id:'#2bb8ff',fn:'#ff9f1c',p:'#f5c518',str:'#2ee6a6',arg:'#a98bff',kw:'#3b9cff',err:'#ff2d55',cm:'#6b7a8c','':'#e8ecf1'};
var RED=/^(die|died|dies|dead|death|cry|cries|sin|sins|pain|kill|hurt|hate|blood|lonely|call|mati|sedih|luka|sakit|benci|tangis)$/;
var TH={black:{bg:'#000',hl:'#0b1016',ln:'#1b2530'},vsc:{bg:'#1e1e1e',hl:'#2a2d2e',ln:'#3c3f40'},drac:{bg:'#282a36',hl:'#343746',ln:'#4a4d63'}};
var TAPS=null,L=[],dur=60,audio=null,actx=null,an=null,adat=null,dest=null,src=null,url=null,run=false,t0=0,last=0,cur=0,camX=60,beat=0,bavg=0,rec=null,chunks=[],recOn=false;
function camel(a){a=a.filter(Boolean);if(!a.length)return 'it';return a[0]+a.slice(1).map(function(w){return w[0].toUpperCase()+w.slice(1)}).join('')}
function chunk(ws,n){var o=[],k=Math.max(1,Math.ceil(ws.length/n));for(var i=0;i<ws.length;i+=k)o.push(ws.slice(i,i+k));return o}
function tok(l,i){
  if(l[0]=='(')return [['// ','cm'],[l.replace(/[()]/g,''),'cm']];
  var ws=(l.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]);if(!ws.length)return [['// '+l,'cm']];
  var red=ws.filter(function(w){return RED.test(w)})[0],c=chunk(ws,3),a=c[0]||[],b=c[1]||[],d=c[2]||[],T;
  var tp=i%3;
  if(tp==0)T=[[camel(a),'id'],['.','p'],[camel(b.length?b:['of']),'fn'],['(','p'],[camel(d.length?d:['you']),'arg'],[')','p'],[';','p']];
  else if(tp==1)T=[['const ','kw'],[camel(a),'id'],[' = ','p'],[camel(b.length?b:['say']),'fn'],['(','p'],['"'+(d.concat(b).join(' ')||l)+'"','str'],[')','p'],[';','p']];
  else T=[[camel(a),'id'],['.','p'],[camel(b.length?b:['of']),'fn'],['(','p'],[camel(d.length?d:['you']),'arg'],[')','p'],['.','p'],['then','fn'],['(','p'],[')','p']];
  if(red){T.splice(T.length-1,0,['.','p'],[red,'err'])}
  return T}
function build(txt,start,total){
  var out=[],first=true,sec=0,li=0;
  txt.split('\n').forEach(function(r){var l=r.trim();
    if(!l){first=true;sec++;return}
    if(first){out.push({t:[['function ','kw'],[camel(['part',String(sec+1)]),'fn'],['() {','p']],ind:0,w:.5});first=false}
    var T=tok(l,out.length);out.push({t:T,ind:1,w:1,li:li++,red:T.some(function(q){return q[1]=='err'})&&T.filter(function(q){return q[1]=='err'})[0][0]})});
  var sum=0;out.forEach(function(o){o.n=o.t.reduce(function(a,q){return a+q[0].length},0);o.d=o.w*(o.n+6);sum+=o.d});
  var k=(total-start-1.2)/sum,t=start;out.forEach(function(o){o.s=t;o.d*=k;o.e=t+o.d;t=o.e});
  if(TAPS&&TAPS.length==li){out.forEach(function(o){if(o.li!==undefined){var q=TAPS[o.li];o.s=q.s;o.e=q.e;o.d=Math.max(.2,q.e-q.s)}});
    out.forEach(function(o,i){if(o.li===undefined&&out[i+1]){var n=out[i+1];o.s=Math.max(0,n.s-.7);o.e=Math.max(o.s+.1,n.s-.05);o.d=o.e-o.s}})}
  return out}
function text(ctx,str,X,Y,cw){ctx.fillText(str,X,Y)}
function drawLine(o,y,al,t,active,full,th){
  var typed=full?o.n:Math.max(0,Math.min(o.n,Math.floor((t-o.s)/(o.d*.72)*o.n)));
  var col=o.ind*2,X0=camX,n=typed,cw=s.measureText('M').width,i,j,tk;
  s.globalAlpha=al;
  for(i=0;i<o.t.length&&n>0;i++){tk=o.t[i];var str=tk[0].slice(0,n);n-=str.length;
    s.fillStyle=PAL[tk[1]];if(active){s.shadowColor=PAL[tk[1]];s.shadowBlur=28}else s.shadowBlur=0;
    s.fillText(str,X0+col*cw,y);
    if(tk[1]=='err'&&!tk.sq){s.shadowBlur=0;s.strokeStyle=PAL.err;s.lineWidth=5;s.beginPath();var yy=y+FS*.5,xx=X0+col*cw,w=str.length*cw;s.moveTo(xx,yy);for(j=0;j<w;j+=14)s.lineTo(xx+j+7,yy+(j/14%2?0:8));s.stroke()}
    col+=str.length}
  s.shadowBlur=0;s.globalAlpha=1;return {typed:typed,col:o.ind*2+typed,cw:cw,end:col}}
function scene(t,dt,th){
  s.fillStyle=th.bg;s.fillRect(0,0,W,H);s.font='600 '+FS+'px '+FONT;s.textBaseline='middle';
  var idx=-1,i;for(i=0;i<L.length;i++)if(t>=L[i].s)idx=i;
  var tgt=Math.max(0,idx);cur+=(tgt-cur)*Math.min(1,dt*9);
  var cy=H*.42;
  s.fillStyle=th.hl;s.fillRect(0,cy-LH/2,W,LH);s.fillStyle=th.ln;s.fillRect(0,cy-LH/2,W,2);s.fillRect(0,cy+LH/2-2,W,2);
  var info=null,cw=s.measureText('M').width;
  if(idx>=0){var o=L[idx],full=t>=o.e;
    var y0=cy+LH/2;s.save();s.translate(0,2*y0);s.scale(1,-1);drawLine(o,cy,.22,t,false,full,th);s.restore();
    var g=s.createLinearGradient(0,y0,0,y0+LH*1.3);g.addColorStop(0,'rgba(0,0,0,0.35)');g.addColorStop(1,th.bg);s.fillStyle=g;s.fillRect(0,y0+3,W,LH*1.6);
    s.fillStyle=th.hl;s.globalAlpha=.0;s.globalAlpha=1}
  for(i=0;i<=idx;i++){var yy=cy+(i-cur)*LH;if(Math.abs(yy-cy)>H*.62)continue;
    var d=Math.abs(i-cur),al=i==idx?1:Math.max(.14,.75-d*.2),r=drawLine(L[i],yy,al,t,i==idx,t>=L[i].e||i<idx,th);if(i==idx)info=r}
  if(info){var o2=L[idx],done=info.typed>=o2.n;
    camX+=(Math.min(70,W*.6-info.col*info.cw)-camX)*Math.min(1,dt*7);
    var cx=camX+info.col*info.cw,typing=!done&&t>=o2.s,on=typing||Math.floor(t*2.2)%2==0;
    if(on){var hc=['#ffd24a','#ff7aa8','#7cf0ff','#9dff8a'][Math.floor(t*1.5)%4];s.fillStyle=hc;s.shadowColor=hc;s.shadowBlur=36;s.fillRect(cx+4,cy-FS*.58,12,FS*1.16);s.shadowBlur=0}
    if(done&&o2.red){var bx=camX+info.end*info.cw+cw*.8,bw=(o2.red.length+3)*cw*.42+60;s.fillStyle='rgba(255,45,85,.22)';s.strokeStyle=PAL.err;s.lineWidth=3;s.beginPath();s.roundRect?s.roundRect(bx,cy-38,bw,76,10):s.rect(bx,cy-38,bw,76);s.fill();s.stroke();s.fillStyle='#ff6a86';s.font='600 40px '+FONT;s.fillText('\u2298 '+o2.red,bx+20,cy+2);s.font='600 '+FS+'px '+FONT}}}
function compose(t,dt,th){
  var cm=+$('cam').value,zb=+$('zm').value;
  x.fillStyle='#000';x.fillRect(0,0,W,H);
  var zoom=1+.06*beat*zb,tilt=cm*(.3+.12*Math.sin(t*.7)),rot=cm*.045*Math.sin(t*.45),sk=cm*.1*Math.sin(t*.33+1),ax=H*.42;
  x.save();x.translate(W/2,ax);x.rotate(rot);x.scale(zoom,zoom);x.translate(-W/2,-ax);
  for(var y=0;y<H;y+=4){var p=(y-ax)/H,k=1+tilt*p;x.drawImage(sc,0,y,W,4,W/2-W*k/2+sk*p*W,y,W*k,5)}
  x.restore();
  m.clearRect(0,0,sm.width,sm.height);m.drawImage(cv,0,0,sm.width,sm.height);
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.7;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(sm,0,0,W,H);x.restore();
  var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(.28,'rgba(0,0,0,0)');g.addColorStop(.8,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.8)');x.fillStyle=g;x.fillRect(0,0,W,H);
  var v=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.65)');x.fillStyle=v;x.fillRect(0,0,W,H);
  var wm=$('wm').value;if(wm){x.font='600 34px '+FONT;x.fillStyle='rgba(255,255,255,.35)';x.textAlign='right';x.fillText(wm,W-40,H-50);x.textAlign='left'}}
function loop(now){
  if(!run)return;requestAnimationFrame(loop);
  var dt=Math.min(.05,(now-last)/1000);last=now;
  var t=audio?audio.currentTime:(now-t0)/1000;
  if(an){an.getByteFrequencyData(adat);var b=0;for(var i=1;i<7;i++)b+=adat[i];b/=6;if(b>bavg*1.2&&b>90)beat=1;bavg+=(b-bavg)*.08}
  else{var bp=+$('bpm').value||90;beat=Math.pow(1-((t*bp/60)%1),3)}
  beat*=an?.9:1;
  scene(t,dt,TH[$('th').value]);compose(t,dt,TH[$('th').value]);
  if(t>=dur+.8||(audio&&audio.ended)){if(recOn)stopRec();else restart()}}
function restart(){cur=0;camX=60;t0=performance.now();if(audio){audio.currentTime=0;audio.play()}}
function msg(t){var e=$('msg');e.textContent=t;e.style.display=t?'block':'none'}
function loadAudio(cb){
  var f=$('au').files[0];
  if(audio){audio.pause();audio=null}
  if(!f){an=null;dest=null;dur=Math.max(12,$('ly').value.split('\n').filter(Boolean).length*2.4);cb();return}
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);audio=new Audio(url);
  audio.onloadedmetadata=function(){dur=audio.duration;
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    src=actx.createMediaElementSource(audio);an=actx.createAnalyser();an.fftSize=512;adat=new Uint8Array(an.frequencyBinCount);dest=actx.createMediaStreamDestination();
    src.connect(an);an.connect(actx.destination);an.connect(dest);actx.resume();cb()}}
function start(){
  loadAudio(function(){L=build($('ly').value,.6,dur);document.body.classList.add('play');run=true;cur=0;camX=60;t0=performance.now();last=t0;if(audio)audio.play();requestAnimationFrame(loop)})}
var tp=null;
function startTap(){
  if(!$('au').files[0]){$('terr').textContent='Pilih file audio dulu buat Tap sinkron.';return}
  var ls=$('ly').value.split('\n').map(function(l){return l.trim()}).filter(Boolean);
  if(!ls.length){$('terr').textContent='Lirik masih kosong.';return}
  $('terr').textContent='';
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
  if(tp.i>=tp.ls.length){TAPS=tp.taps;$('tst').textContent='Sinkron tersimpan ('+TAPS.length+' baris)';tapEnd();start();return}
  tapShow()}
$('tapui').addEventListener('pointerup',tapUp);
$('tapui').addEventListener('pointercancel',tapUp);
$('tapundo').onclick=function(){if(!tp)return;tp.i=Math.max(0,tp.i-1);tp.taps.length=tp.i;tp.down=false;audio.currentTime=Math.max(0,(tp.i>0?tp.taps[tp.i-1].e:0)-.5);tapShow()};
$('tapcancel').onclick=tapEnd;
$('tap').onclick=startTap;
$('ly').addEventListener('input',function(){TAPS=null;$('tst').textContent=''});
function stopRec(){recOn=false;if(rec&&rec.state!='inactive')rec.stop()}
function startRec(){
  if(!window.MediaRecorder){msg('Browser ini nggak support MediaRecorder');return}
  var st=cv.captureStream(+$('fps').value);if(dest)dest.stream.getAudioTracks().forEach(function(a){st.addTrack(a)});
  var mt=['video/mp4;codecs=avc1','video/webm;codecs=vp9,opus','video/webm'].filter(function(q){return MediaRecorder.isTypeSupported(q)})[0]||'';
  chunks=[];rec=new MediaRecorder(st,mt?{mimeType:mt,videoBitsPerSecond:14e6}:{videoBitsPerSecond:14e6});
  rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
  rec.onstop=function(){var ext=(rec.mimeType||'').indexOf('mp4')>-1?'mp4':'webm',a=document.createElement('a');a.href=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));a.download='code-lyric.'+ext;a.click();msg('Selesai, file terunduh');setTimeout(function(){msg('')},3000)};
  recOn=true;restart();rec.start(500);msg('Merekam... biarin sampai selesai')}
$('go').onclick=start;
$('bk').onclick=function(){run=false;recOn=false;if(audio)audio.pause();document.body.classList.remove('play')};
$('rs').onclick=restart;
$('rec').onclick=startRec;
})();
