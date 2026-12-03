/* recorder.js - Rekam langsung (MediaRecorder) dan render MP4 (WebCodecs + mp4-muxer) */
var recCancel=false,recHid=false,recT0=0,recErr='',wl=null;
function stopRec(){recOn=false;if(rec&&rec.state!='inactive'){try{rec.stop()}catch(e){}}}
function pickMime(fps){
  var v=fps>=60?'avc1.64002A':'avc1.640028';
  var c=['video/mp4;codecs='+v+',mp4a.40.2','video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
  return c.filter(function(q){return MediaRecorder.isTypeSupported(q)})[0]||''}
function wlOn(){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wl=l}).catch(function(){})}catch(e){}}
function wlOff(){try{if(wl){wl.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',function(){if(recOn&&document.hidden)recHid=true});
function startRec(){
  if(!window.MediaRecorder){msg('Browser ini tidak mendukung MediaRecorder.');return}
  if(recOn)return;
  var fps=$('fps').value=='hd60'?60:30,hasAu=!!(audio&&dest);
  var rdy=hasAu?actx.resume():Promise.resolve();
  rdy.catch(function(){}).then(function(){
    if(hasAu&&actx.state!='running'){msg('Audio diblokir oleh browser. Ketuk layar sekali, lalu tekan Rekam Langsung kembali.');return}
    var st=cv.captureStream(fps);
    if(hasAu)dest.stream.getAudioTracks().forEach(function(a){st.addTrack(a)});
    var mt=pickMime(fps),opt={videoBitsPerSecond:fps>=60?12e6:8e6,audioBitsPerSecond:192000};
    if(mt)opt.mimeType=mt;
    chunks=[];recCancel=false;recHid=false;recErr='';
    try{rec=new MediaRecorder(st,opt)}catch(e){msg('Gagal membuat perekam: '+e.message);return}
    rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
    rec.onerror=function(e){recErr=(e.error&&(e.error.name+' '+(e.error.message||'')))||'error encoder';stopRec()};
    rec.onstop=function(){
      wlOff();recOn=false;
      if(recCancel){msg('');return}
      var el=(performance.now()-recT0)/1000,mime=rec.mimeType||mt||'video/webm',ext=mime.indexOf('mp4')>-1?'mp4':'webm';
      var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(chunks,{type:mime}));a.download='code-lyric.'+ext;a.click();
      var info='Rekaman selesai: '+el.toFixed(1)+' dtk, .'+ext+(hasAu?'':', tanpa audio (pilih berkas audio terlebih dahulu)');
      if(recErr||el<dur-1)info+='. Rekaman terpotong'+(recErr?' ('+recErr+')':'')+'. Coba gunakan 30 fps dan tutup aplikasi lain';
      else if(recHid)info+='. Layar sempat berpindah aplikasi atau tab; periksa hasil rekaman.';
      msg(info);setTimeout(function(){msg('')},9000)};
    recOn=true;recT0=performance.now();restart();rec.start(1000);wlOn();
    msg('Sedang merekam'+(hasAu?'':' (tanpa audio)')+'... jangan berpindah aplikasi hingga selesai.')})}
var ENV=null,rendering=false,renderCancel=false;
function analyze(pcm,fps,N){
  var sr=pcm.sampleRate,d=pcm.getChannelData(0),n=d.length,a=Math.exp(-6.2832*160/sr),y1=0,y2=0,hop=sr/fps,w=Math.floor(hop*2),e=new Float32Array(N+2),k,i;
  var lo=new Float32Array(n);for(i=0;i<n;i++){y1=a*y1+(1-a)*d[i];y2=a*y2+(1-a)*y1;lo[i]=y2}
  for(k=0;k<N+2;k++){var s0=Math.floor(k*hop),t1=Math.min(n,s0+w),sum=0;for(i=s0;i<t1;i++)sum+=lo[i]*lo[i];e[k]=t1>s0?Math.sqrt(sum/(t1-s0)):0}
  var srt=Array.prototype.slice.call(e).sort(function(p,q){return p-q}),p95=srt[Math.floor(srt.length*.95)]||1e-6;
  var kk=new Float32Array(N+2),avg=0,kv=0,lk=-99;
  for(k=0;k<N+2;k++){var bn=Math.min(1.2,e[k]/p95);avg+=(bn-avg)*Math.min(1,1.2/fps);kv=Math.max(0,kv-4/fps);if(bn>.35&&bn>avg*1.3&&(k-lk)/fps>.22){kv=1;lk=k}kk[k]=kv}
  return{n:N+2,kick:kk}}
function saveBlob(b,ext){var a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download='code-lyric.'+ext;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u)},4000)}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function renderMp4(){if(rendering){renderCancel=true;msg('Membatalkan render...');return}msg('Menyiapkan render...');renderCore().catch(function(e){rendering=false;document.body.classList.remove('rendering');setRenderUI(false);setSS(1);msg('Render error: '+(e&&e.message||e));if(!run){run=true;last=performance.now();t0=last;requestAnimationFrame(loop)}})}
async function renderCore(){
  if(rendering){msg('Render masih berlangsung...');return}
  if(recOn||!run)return;
  if(!window.Mp4Muxer){msg('Pustaka mp4-muxer gagal dimuat (cek koneksi internet). Muat ulang halaman atau gunakan Rekam Langsung.');return}
  if(!window.VideoEncoder||!window.VideoFrame){msg('Render MP4 belum didukung browser ini. Gunakan Chrome atau fitur Rekam Langsung.');return}
  var q=$('fps').value,f=$('au').files[0],pcm=null,ch=0,sr=0,ac='aac',err=null,FPS=30,VW=1080,VH=1920,BR=12e6,VC='avc1.640032',N=0;
  try{
    if(f){var AC=window.AudioContext||window.webkitAudioContext,dc=new AC({sampleRate:48000});pcm=await dc.decodeAudioData(await f.arrayBuffer());ch=Math.min(2,pcm.numberOfChannels);sr=pcm.sampleRate;
      var sa=await AudioEncoder.isConfigSupported({codec:'mp4a.40.2',sampleRate:sr,numberOfChannels:ch,bitrate:128000});
      if(!sa.supported){var so=await AudioEncoder.isConfigSupported({codec:'opus',sampleRate:sr,numberOfChannels:ch,bitrate:128000});if(so.supported)ac='opus';else pcm=null}}
    var ld=q=='hd60'?[[1080,1920,60,18e6],[1080,1920,30,12e6],[720,1280,30,6e6]]:q=='sd30'?[[720,1280,30,6e6]]:[[1080,1920,30,12e6],[720,1280,30,6e6]],ok=false;
    for(var li=0;li<ld.length&&!ok;li++){var tt=ld[li],cdc=tt[0]>1280?'avc1.640032':'avc1.64001f',sv=await VideoEncoder.isConfigSupported({codec:cdc,width:tt[0],height:tt[1],bitrate:tt[3],framerate:tt[2]});if(sv.supported){ok=true;VW=tt[0];VH=tt[1];FPS=tt[2];BR=tt[3];VC=cdc}}
    if(!ok){msg('Encoder video tidak tersedia di perangkat ini. Gunakan fitur Rekam Langsung.');return}
    N=Math.ceil((dur+.5)*FPS);ENV=pcm?analyze(pcm,FPS,N):null;
  }catch(e){msg('Gagal menyiapkan render ('+(e&&e.message||e)+'). Gunakan fitur Rekam Langsung.');return}
  var mo={target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:VW,height:VH},fastStart:'in-memory'};if(pcm)mo.audio={codec:ac,numberOfChannels:ch,sampleRate:sr};
  var mx=new Mp4Muxer.Muxer(mo),ve=new VideoEncoder({output:function(c,m){mx.addVideoChunk(c,m)},error:function(e){err=e}});
  ve.configure({codec:VC,width:VW,height:VH,bitrate:BR,framerate:FPS});
  var ae=null;if(pcm){ae=new AudioEncoder({output:function(c,m){mx.addAudioChunk(c,m)},error:function(e){err=e}});ae.configure({codec:ac=='aac'?'mp4a.40.2':'opus',sampleRate:sr,numberOfChannels:ch,bitrate:128000})}
  rendering=true;renderCancel=false;document.body.classList.add('rendering');setRenderUI(true);run=false;if(audio)audio.pause();
  if(GLOK)setSS(VW>1000?(navigator.deviceMemory>=8?2:navigator.deviceMemory<=4?1:1.5):1);
  var oc=null,ox=null;if(VW!=W){oc=document.createElement('canvas');oc.width=VW;oc.height=VH;ox=oc.getContext('2d');ox.imageSmoothingQuality='high'}
  cur=0;camX=60;CS.lz=0;CS.y=0;CS.p=0;CS.r=0;CS.w=0;CS.v={};CS.wb=null;CS.tx=W*.4;CS.ty=H*.42;gl=0;
  var bp=+$('bpm').value||90,okr=true;
  try{
    if(pcm){var tot=Math.min(pcm.length,Math.floor((dur+.5)*sr));for(var s0=0;s0<tot;s0+=sr){var n=Math.min(sr,tot-s0),buf=new Float32Array(n*ch);for(var c=0;c<ch;c++)buf.set(pcm.getChannelData(c).subarray(s0,s0+n),c*n);var ad=new AudioData({format:'f32-planar',sampleRate:sr,numberOfFrames:n,numberOfChannels:ch,timestamp:Math.round(s0/sr*1e6),data:buf});ae.encode(ad);ad.close()}}
    for(var k=0;k<N&&!err&&!renderCancel;k++){
      var t=k/FPS;beat=ENV?Math.min(1,ENV.kick[Math.min(ENV.n-1,k)]*.9):Math.pow(1-((t*bp/60)%1),3);
      scene(t+OFS,1/FPS,BG);compose(t+OFS,1/FPS,BG);
      if(ox)ox.drawImage(cv,0,0,VW,VH);
      var vf=new VideoFrame(oc||cv,{timestamp:Math.round(k*1e6/FPS),duration:Math.round(1e6/FPS)});
      ve.encode(vf,{keyFrame:k%(FPS*2)==0});vf.close();
      while(ve.encodeQueueSize>8)await wait(5);
      if(k%10==0){msg('Merender '+Math.round(k/N*100)+'% ('+VW+'x'+VH+', '+FPS+' fps). Jangan menutup atau berpindah layar.');await wait(0)}}
    if(renderCancel)throw new Error('dibatalkan');await ve.flush();if(ae)await ae.flush();if(err)throw err;mx.finalize();
  }catch(e){okr=false;msg(renderCancel?'Render dibatalkan.':'Render gagal ('+(e&&e.message||e)+'). Coba kualitas 1080p 30 fps atau gunakan Rekam Langsung.')}
  rendering=false;document.body.classList.remove('rendering');setRenderUI(false);setSS(1);ENV=null;
  if(okr){saveBlob(new Blob([mx.target.buffer],{type:'video/mp4'}),'mp4');msg('Selesai. Video MP4 '+VW+'x'+VH+' berhasil diunduh.');setTimeout(function(){msg('')},7000)}
  if(document.body.classList.contains('play')){cur=0;camX=60;paused=false;pauseAt=0;run=true;last=performance.now();t0=last;if(audio){audio.currentTime=0;var pp=audio.play();if(pp&&pp.catch)pp.catch(function(){})}requestAnimationFrame(loop)}}
