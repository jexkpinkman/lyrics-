/* ui.js - Event handler tombol, jeda/seek, impor LRC/SRT, penyimpanan pengaturan, tab dan modal */
$('go').onclick=start;
$('bk').onclick=function(){run=false;if(recOn){recCancel=true;stopRec()}recOn=false;if(audio)audio.pause();wlOff();document.body.classList.remove('play')};
$('rs').onclick=restart;
$('rec').onclick=renderMp4;$('rec2').onclick=startRec;

/* ===== Jeda, seek, dan kunci UI saat render ===== */
function setPauseUI(){var b=$('pz');if(b)b.querySelector('span').textContent=paused?'Lanjut':'Jeda'}
function setRenderUI(on){$('rec').querySelector('span').textContent=on?'Batalkan render':'Render dan unduh'}
function togglePause(){
  if(!run||rendering||recOn)return;
  if(paused){paused=false;if(audio)audio.play();else t0=performance.now()-pauseAt*1000}
  else{paused=true;if(audio)audio.pause();else pauseAt=(performance.now()-t0)/1000}
  setPauseUI()}
$('pz').onclick=togglePause;
(function(){var sk=$('sk');
  sk.addEventListener('pointerdown',function(){seeking=true});
  ['pointerup','pointercancel','change'].forEach(function(e){sk.addEventListener(e,function(){seeking=false})});
  sk.addEventListener('input',function(){if(recOn||rendering)return;var t=sk.value/1000*dur;if(audio)audio.currentTime=t;else{pauseAt=t;t0=performance.now()-t*1000}});
  document.addEventListener('keydown',function(e){
    if(e.code!=='Space'||!document.body.classList.contains('play'))return;
    var tg=e.target&&e.target.tagName;if(tg==='BUTTON'||tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
    e.preventDefault();togglePause()})})();

/* ===== Impor lirik bertimestamp (.lrc / .srt) ===== */
(function(){
  function sec(a,b,c){return(+a)*60+(+b)+(c?+('0.'+c):0)}
  function parse(txt,name){
    txt=txt.replace(/^\uFEFF/,'').replace(/\r/g,'');var E=[];
    if(/-->/.test(txt)||/\.srt$/i.test(name)){
      txt.split(/\n\s*\n/).forEach(function(b){var ls=b.trim().split('\n'),i=0;
        while(i<ls.length&&ls[i].indexOf('-->')<0)i++;if(i>=ls.length)return;
        var m=ls[i].match(/(?:(\d+):)?(\d+):(\d+)[,.](\d+)\s*-->\s*(?:(\d+):)?(\d+):(\d+)[,.](\d+)/);if(!m)return;
        E.push({s:(+(m[1]||0))*3600+sec(m[2],m[3],m[4]),e:(+(m[5]||0))*3600+sec(m[6],m[7],m[8]),t:ls.slice(i+1).join(' ').replace(/<[^>]+>/g,'').trim()})})}
    else{
      txt.split('\n').forEach(function(l){var st=[],r=/\[(\d+):(\d+)(?:[.:](\d+))?\]/g,x,end=0;
        while(x=r.exec(l)){st.push(sec(x[1],x[2],x[3]));end=r.lastIndex}
        if(!st.length)return;var t=l.slice(end).trim();st.forEach(function(s){E.push({s:s,e:0,t:t})})});
      E.sort(function(a,b){return a.s-b.s})}
    return E}
  function apply(txt,name){
      var E=parse(txt,name),out=[],T=[];
      if(!E.length){$('terr').textContent='Format tidak dikenali. Pakai .lrc ([mm:ss.xx]teks) atau .srt.';return}
      $('terr').textContent='';
      E.forEach(function(o,i){var nx=E[i+1],e=o.e>o.s?o.e:(nx?nx.s-.05:o.s+4);o.e=Math.max(o.s+.25,Math.min(e,o.s+10));
        if(!o.t){if(out.length&&out[out.length-1]!=='')out.push('');return}
        out.push(o.t);T.push({s:o.s,e:o.e})});
      $('ly').value=out.join('\n').trim();TAPS=T;TAPREL=false;
      $('tst').textContent='Lirik bertimestamp dimuat: '+T.length+' baris';
      $('ly').dispatchEvent(new Event('change',{bubbles:true}))}
  $('lrc').onchange=function(){var f=this.files[0];if(!f)return;f.text().then(function(t){apply(t,f.name)}).catch(function(){$('terr').textContent='Gagal membaca berkas.'})};
  /* tempel teks LRC langsung ke kotak lirik: otomatis terdeteksi */
  $('ly').addEventListener('paste',function(e){var t=(e.clipboardData||window.clipboardData).getData('text'),n=(t.match(/^\s*\[\d+:\d+(?:[.:]\d+)?\]/gm)||[]).length;if(n>=2){e.preventDefault();apply(t,'paste.lrc')}});
})();

/* ===== Header IDE mengikuti bahasa, simpan/muat pengaturan ===== */
(function(){
  var ihDirty=false,KEY='clv.v1',tm=0,TS=$('ih').value,
  IDS=['ly','mode','lg','fn','bgs','th','sty','str','fxg','emo','lnum','emoc','redw','cs','cam','cd','ang','zm','bpm','wm','fps','ip','ii','it2','ih','ie','itm'],
  IMP={py:'from timing import sync_chorus',java:'import static lib.Timing.syncChorus;',cs:'using Lib.Timing;',go:'import "unity/timing"',rs:'use crate::timing::sync_chorus;',kt:'import lib.timing.syncChorus',swift:'import Timing',rb:"require_relative 'timing'",lua:'local timing = require("timing")',php:'use Lib\\Timing;',cpp:'#include "timing.h"',c:'#include "timing.h"',dart:"import 'package:app/timing.dart';",sh:'source ./timing.sh'};
  function head(k){
    if(k==='ts'||k==='js')return TS;
    var X=LX[k]||LX.js;
    return LANGS[k][2]+'Chorus vocal progression - synced to beat\n'+(IMP[k]?IMP[k]+'\n\n':'\n')+X.fn[0].replace('{n}','unity')}
  $('ih').addEventListener('input',function(){ihDirty=true});
  $('lg').addEventListener('change',function(){if(!ihDirty)$('ih').value=head($('lg').value)});
  function save(){try{var o={_d:ihDirty};IDS.forEach(function(i){var e=$(i);o[i]=e.type==='checkbox'?e.checked:e.value});localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
  function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(!o)return;
    IDS.forEach(function(i){var e=$(i);if(!(i in o))return;if(e.type==='checkbox')e.checked=!!o[i];else e.value=o[i]});ihDirty=!!o._d}catch(e){}}
  load();
  ['input','change'].forEach(function(ev){document.addEventListener(ev,function(){clearTimeout(tm);tm=setTimeout(save,400)})});
})();

/* ===== Tab pengaturan dan modal tutorial ===== */
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.tab')),panes=[].slice.call(document.querySelectorAll('.pane'));
  function show(i){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k==i?'true':'false')});panes.forEach(function(p,k){p.hidden=k!=i})}
  tabs.forEach(function(t,i){t.onclick=function(){show(i);var w=$('form');if(w&&w.getBoundingClientRect().top<0)w.scrollIntoView({block:'start'})}});
  var m=$('tutM'),last=null;
  function open(){last=document.activeElement;m.hidden=false;$('tutOk').focus()}
  function close(){m.hidden=true;if(last&&last.focus)last.focus()}
  ['tutBtn','tutBtn2'].forEach(function(id){$(id).onclick=open});
  ['tutX','tutOk'].forEach(function(id){$(id).onclick=close});
  m.addEventListener('click',function(e){if(e.target===m)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)close()});
})();
