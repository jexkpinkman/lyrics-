(function(){
var $=function(i){return document.getElementById(i)};
var W=1080,H=1920,cv=$('c'),x=cv.getContext('2d');
var sc=document.createElement('canvas');sc.width=W;sc.height=H;var s=sc.getContext('2d');
var sm=document.createElement('canvas');sm.width=W/8;sm.height=H/8;var m=sm.getContext('2d');
var FONT='ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace',FS=96,LH=170,GUT=130;
var PAL={id:'#2bb8ff',fn:'#ff9f1c',p:'#f5c518',str:'#2ee6a6',arg:'#a98bff',kw:'#3b9cff',err:'#ff2d55',bad:'#ff2d55',cm:'#6b7a8c','':'#e8ecf1'};
var PALS={neon:{},hijau:{id:'#39ff7a',fn:'#b6ff3b',p:'#9be7a8',str:'#2ee6a6',arg:'#7cf0b0',kw:'#00d46a'},merah:{id:'#ff6b4a',fn:'#ffb03a',p:'#ffd27a',str:'#ff8fa3',arg:'#ff9f7a',kw:'#ff4d4d'},ungu:{id:'#c792ea',fn:'#ff9cf0',p:'#f5c518',str:'#82e0c8',arg:'#a98bff',kw:'#7c6cff'}};
var BASEP=Object.assign({},PAL);
var RED=/^(die|died|dies|dead|death|cry|cries|sin|sins|mistakes|tortured|crawl|sadness|sad|pain|kill|killing|hurt|hate|blood|lonely|call|mati|sedih|luka|sakit|benci|tangis|permanent|passed|out|december|remember)$/;
var EM={
// emosi / sedih
sedih:'😢',sad:'😢',sadness:'😢',cry:'😭',cries:'😭',tangis:'😭',lonely:'🥀',alone:'🥀',sepi:'🥀',
pain:'💔',sakit:'💔',hurt:'💔',heart:'💔',luka:'🩹',hate:'💢',benci:'💢',
// mati / gelap
mati:'💀',die:'💀',died:'💀',dies:'💀',dead:'💀',death:'💀',dark:'🌑',gelap:'🌑',
// musim / waktu — JANGAN pakai 📅 (kalender Unicode selalu July 17)
malam:'🌙',night:'🌙',tonight:'🌃',december:'🗓️',christmas:'🎄',long:'⏳',
// aksi / benda dari lirik
permanent:'🔒',killing:'🗡️',kill:'🗡️',hope:'🙏',ballroom:'💃',floor:'🪵',
perfect:'✨',house:'🏠',rose:'🌹',doors:'🚪',remember:'🧠',wish:'🌠',
known:'💡',less:'➖',more:'➕',passed:'😵',out:'💤',last:'🔚',
thing:'🧩',never:'🚫',red:'🔴',blood:'🩸',darah:'🩸',
// lain
love:'❤️',cinta:'❤️',hujan:'🌧️',rain:'🌧️',fire:'🔥',api:'🔥',
star:'⭐',bintang:'⭐',whisper:'🤫',kopi:'☕',sin:'😈',call:'📞'
};
var LANGS={js:['JavaScript','js','// ','.','#f1e05a','node'],py:['Python','py','# ','.','#4b8bbe','python3'],java:['Java','java','// ','.','#b07219','java'],php:['PHP','php','// ','->','#8892bf','php'],rs:['Rust','rs','// ','::','#dea584','rustc'],lua:['Lua','lua','-- ','.','#51a0cf','lua'],sh:['Shell','sh','# ','.','#89e051','bash'],ts:['TypeScript','ts','// ','.','#3178c6','ts-node'],cpp:['C++','cpp','// ','::','#f34b7d','./a.out'],c:['C','c','// ','->','#a8b9cc','./a.out'],cs:['C#','cs','// ','.','#178600','dotnet run'],go:['Go','go','// ','.','#00add8','go run'],kt:['Kotlin','kt','// ','.','#a97bff','kotlin'],swift:['Swift','swift','// ','.','#f05138','swift'],rb:['Ruby','rb','# ','.','#cc342d','ruby'],dart:['Dart','dart','// ','.','#00b4ab','dart run']};
function B(st,bg,bar,ac,sb,tt,pr){return {st:st,bg:bg,bar:bar,ac:ac,sb:sb,tt:tt,pr:pr,hl:'rgba(255,255,255,.05)',ln:'rgba(255,255,255,.13)'}}
var BGS={black:B('c','#000','#0a0b0d'),vsc:B('v','#1e1e1e','#252526','#007acc','#007acc'),mono:B('v','#272822','#1e1f1c','#a6e22e','#3e3d32'),drac:B('v','#282a36','#21222c','#bd93f9','#6272a4'),nord:B('v','#2e3440','#3b4252','#88c0d0','#5e81ac'),tok:B('v','#1a1b26','#16161e','#7aa2f7','#3d59a1'),cat:B('v','#1e1e2e','#181825','#cba6f7','#6c7086'),one:B('v','#282c34','#21252b','#61afef','#2c313a'),gruv:B('v','#282828','#1d2021','#fabd2f','#504945'),ij:B('v','#2b2b2b','#3c3f41','#4a88c7','#3c3f41'),gh:B('c','#0d1117','#161b22'),term:B('t','#0c0c0c','#1f1f1f'),vps:B('p','#0b0f14','#161b22'),ps:B('t','#012456','#0b3a7a',0,0,'Windows PowerShell','PS C:\\Users\\jexk>'),termux:B('t','#000','#1a1a1a',0,0,'Termux','~ $'),retro:B('t','#001a00','#002a00',0,0,'tty1','user@retro:~$')};
var LX={js:{d:'const ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Error(',')'],p:['console.log(',')'],ar:['[',']'],fn:['function {n}() {','}']},ts:{d:'const ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Error(',')'],p:['console.log(',')'],ar:['[',']'],fn:['function {n}(): void {','}']},py:{d:'',a:' = ',s:'',i:['if ',': ',''],t:['raise Exception(',')'],p:['print(',')'],ar:['[',']'],fn:['def {n}():','']},java:{d:'var ',a:' = ',s:';',i:['if (',') ',''],t:['throw new RuntimeException(',')'],p:['System.out.println(',')'],ar:['List.of(',')'],fn:['void {n}() {','}']},cs:{d:'var ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Exception(',')'],p:['Console.WriteLine(',')'],ar:['new[] { ',' }'],fn:['void {n}() {','}']},go:{d:'',a:' := ',s:'',i:['if ',' { ',' }'],t:['panic(',')'],p:['fmt.Println(',')'],ar:['[]string{','}'],fn:['func {n}() {','}']},rs:{d:'let ',a:' = ',s:';',i:['if ',' { ',' }'],t:['panic!(',')'],p:['println!(',')'],ar:['vec![',']'],fn:['fn {n}() {','}']},kt:{d:'val ',a:' = ',s:'',i:['if (',') ',''],t:['throw Exception(',')'],p:['println(',')'],ar:['listOf(',')'],fn:['fun {n}() {','}']},swift:{d:'let ',a:' = ',s:'',i:['if ',' { ',' }'],t:['fatalError(',')'],p:['print(',')'],ar:['[',']'],fn:['func {n}() {','}']},rb:{d:'',a:' = ',s:'',i:['if ',' then ',' end'],t:['raise ',''],p:['puts ',''],ar:['[',']'],fn:['def {n}','end']},lua:{d:'local ',a:' = ',s:'',i:['if ',' then ',' end'],t:['error(',')'],p:['print(',')'],ar:['{','}'],fn:['function {n}()','end']},sh:{d:'',a:'=',s:'',i:['[ ',' ] && ',''],t:['exit 1 # ',''],p:['echo ',''],ar:['(',')'],fn:['{n}() {','}']},php:{d:'',a:' = ',s:';',i:['if (',') ',''],t:['throw new Exception(',')'],p:['echo ',''],ar:['[',']'],fn:['function {n}() {','}']},dart:{d:'final ',a:' = ',s:';',i:['if (',') ',''],t:['throw Exception(',')'],p:['print(',')'],ar:['[',']'],fn:['void {n}() {','}']},cpp:{d:'auto ',a:' = ',s:';',i:['if (',') ',''],t:['throw std::runtime_error(',')'],p:['std::cout << ',' << std::endl'],ar:['{','}'],fn:['void {n}() {','}']},c:{d:'int ',a:' = ',s:';',i:['if (',') ',''],t:['abort(',')'],p:['printf(',')'],ar:['{','}'],fn:['void {n}() {','}']}};
var CAMEL={js:1,ts:1,java:1,cs:1,kt:1,swift:1,dart:1,go:1,php:1};
var RES={};'if else elif for while do in is not and or as with class def fn func function let var val const new return throw try catch case switch break continue import from true false null none nil end then fun when match type use pass del global lambda yield async await self this super void int char long float double bool string static final public private package default enum struct union goto auto register extern typedef template except finally raise assert print echo unset list array'.split(' ').forEach(function(w){RES[w]=1});
var LGK='js',LG=LANGS.js,FN='jack.js',BG=BGS.vsc,STY='n',STR=true,GL=true,EMO=true,LN=false,CM='chain',EMC={},OFS=0,gl=0,CURLN=1,CURCOL=1;
var TAPS=null,L=[],dur=60,audio=null,actx=null,an=null,adat=null,dest=null,src=null,url=null,run=false,t0=0,last=0,cur=0,camX=W*0.12,beat=0,bavg=0,rec=null,chunks=[],recOn=false,recCv=null,recX=null,recW=0,recH=0,recScale=1,lightRec=false,rendering=false,lastBlob=null,lastExt='mp4';
function nm(w){w=w.filter(Boolean);if(!w.length)return 'x';return CAMEL[LGK]?w[0]+w.slice(1).map(function(q){return q.charAt(0).toUpperCase()+q.slice(1)}).join(''):w.join('_')}
function sn(w){var q=nm(w);return RES[q.toLowerCase()]?nm(['my'].concat(w)):q}
function iv(q){return (LGK=='php'?'$':'')+q}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function nb(c,r){var rows='qwertyuiop asdfghjkl zxcvbnm',i=rows.indexOf(c.toLowerCase()),d=r()<.5?-1:1,n=rows[i+d];return n&&n!=' '?n:'asdfghjkl'[Math.floor(r()*9)]}
function words(l){return l.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]}
function tok(l,i,r,V){
  var X=LX[LGK],T=[];function a(t,k){T.push([t,k])}
  if(l[0]=='('){a(LG[2],'kw');a(l.replace(/[()]/g,''),'cm');return T}
  var ws=words(l);if(!ws.length){a(LG[2]+l,'cm');return T}
  function str(t){a('"','str');a(t,'str');a('"','str')}
  var q=l.replace(/"/g,"'"),red=ws.filter(function(w){return RED.test(w)})[0];
  var isCamel=!!CAMEL[LGK],sep=LG[3];

  // Mode "full": classic code with const / if / console.log
  if(CM==='full'){
    var tp=red?4:(/\?\s*$/.test(l)?2:[0,1,3,2][i%4]);
    if(tp==0&&V.length){a(iv(V[V.length-1]),'id');a(sep,'p');a(sn(ws.slice(0,2)),'fn');a('(','p');str(q);a(')','p')}
    else if(tp==0||tp==1){var n=sn(ws.slice(0,Math.min(3,ws.length)));a(X.d,'kw');a(iv(n),'id');a(X.a,'p');str(q);V.push(n);if(V.length>5)V.shift()}
    else if(tp==3){a(X.d,'kw');a(iv(sn([ws[0],'list'])),'id');a(X.a,'p');a(X.ar[0],'p');ws.slice(0,3).forEach(function(w,j){if(j)a(', ','p');str(w)});a(X.ar[1],'p')}
    else if(tp==2){a(X.p[0],'fn');str(q);a(X.p[1],'p')}
    else{a(X.i[0],'kw');a(iv(sn(['is',red||ws[0]])),'arg');a(X.i[1],'p');a(X.t[0],'kw');str(q);a(X.t[1],'p');a(X.i[2],'p')}
    if(X.s)a(X.s,'p');
    return T;
  }

  // Mode "chain" (default): lyric reads as method chain — like the example video
  if(isCamel&&ws.length>=1){
    a(sn([ws[0]]),'id');
    var used=1;
    while(used<ws.length){
      a(sep,'p');
      var left=ws.length-used;
      if(left===1){
        a(sn([ws[used]]),'fn');a('(','p');
        if(red)str(red);
        a(')','p');used++;
      } else if(left===2){
        a(sn([ws[used]]),'fn');a('(','p');a(sn([ws[used+1]]),'arg');a(')','p');used+=2;
      } else {
        var take=(left>3&&r()<0.45)?2:1;
        a(sn(ws.slice(used,used+take)),'fn');a('(','p');
        if(take===1&&used+1<ws.length&&r()<0.35){a(sn([ws[used+1]]),'arg');used+=2}
        else used+=take;
        a(')','p');
      }
      if(used>=ws.length)break;
      if(r()<0.12)break;
    }
  } else {
    var n=sn(ws.slice(0,Math.min(3,ws.length)));
    a(X.d,'kw');a(iv(n),'id');a(X.a,'p');str(q);
  }
  if(X.s)a(X.s,'p');
  return T;
}

function flat(T){var F=[],C=[];T.forEach(function(t){var st=F.length,i,mm,re=/[\p{L}\p{N}]+/gu;for(i=0;i<t[0].length;i++){F.push(t[0][i]);C.push(t[1])}
  if(t[1]=='str')while(mm=re.exec(t[0]))if(RED.test(mm[0].toLowerCase()))for(i=0;i<mm[0].length;i++)C[st+mm.index+i]='err'});return {F:F,C:C}}
function script(F,C,r){
  var st=[],P=STY=='g'?.14:STY=='n'?.045:0,i,j;
  for(i=0;i<F.length;i++){var ch=F[i];
    if(P&&i>2&&/[a-z]/i.test(ch)&&r()<P){
      var kx=r()<.4&&i+1<F.length?1:0,wr=[nb(ch,r)];if(kx)wr.push(F[i+1]);
      wr.forEach(function(c){st.push({a:'+',c:c,k:'bad',w:1})});st.push({a:'p',w:3.2});
      for(j=0;j<wr.length;j++)st.push({a:'-',w:.8});
      for(j=0;j<=kx;j++)st.push({a:'+',c:F[i+j],k:C[i+j],w:1});
      i+=kx;continue}
    if(STY=='g'&&r()<.05)st.push({a:'+',c:'#@%&*?/'[Math.floor(r()*7)],k:'bad',w:1},{a:'p',w:1},{a:'-',w:.7});
    st.push({a:'+',c:ch,k:C[i],w:1})}
  return st}
function replay(o,n){var S=[],k,z;for(k=0;k<n;k++){z=o.st[k];if(z.a=='+')S.push({ch:z.c,col:z.k});else if(z.a=='-')S.pop()}return S}
function emoOf(ws){var i,w,best='',blen=0;for(i=0;i<ws.length;i++){w=ws[i];if(EMC[w])return EMC[w]}for(i=0;i<ws.length;i++){w=ws[i];if(EM[w]&&w.length>=blen){best=EM[w];blen=w.length}}return best}
function build(txt,start,total){
  var X=LX[LGK],out=[],first=true,sec=0,li=0,V=[],open=false,r=rng(7);
  function push(T,ind,w,l,raw){var f=flat(T),o={ind:ind,w:w,li:l,red:'',emo:''},tt=0,c=0;
    o.fin=f.F.map(function(ch,i){return {ch:ch,col:f.C[i]}});o.n=f.F.length;o.st=script(f.F,f.C,r);
    o.st.forEach(function(z){tt+=z.w});o.cum=o.st.map(function(z){return (c+=z.w)/tt});
    if(raw){var ws=words(raw);o.red=ws.filter(function(q){return RED.test(q)})[0]||'';if(EMO)o.emo=emoOf(ws)}
    o.ln=out.length+1;out.push(o)}
  function close(){if(STR&&open&&X.fn[1]){push([[X.fn[1],'kw']],0,.4);out[out.length-1].cl=1}open=false}
  txt.split('\n').forEach(function(rw){var l=rw.trim();
    if(!l){close();first=true;sec++;V=[];return}
    if(STR&&first){var p=X.fn[0].split('{n}');push([[p[0],'kw'],[sn(['part',String(sec+1)]),'fn'],[p[1],'p']],0,.5);open=true}
    first=false;push(tok(l,li,r,V),STR?1:0,1,li++,l)});
  close();
  var sum=0;out.forEach(function(o){o.d=o.w*(o.n+10);sum+=o.d});
  var k=Math.max(.28,(total-start-1.5)/sum),t=start;out.forEach(function(o){o.s=t;o.d*=k;o.e=t+o.d;t=o.e});
  if(TAPS&&TAPS.length==li){
    out.forEach(function(o){if(o.li!==undefined){var q=TAPS[o.li];o.s=q.s;o.e=q.e;o.d=Math.max(.2,q.e-q.s)}});
    out.forEach(function(o,i){if(o.li===undefined){var n=out[i+1],p=out[i-1];
      if(o.cl&&p){o.s=p.e+.02;o.e=o.s+.4}else if(n){o.s=Math.max(0,n.s-.7);o.e=Math.max(o.s+.1,n.s-.05)}
      o.d=o.e-o.s}});
    out.forEach(function(o,i){if(i){var p=out[i-1];o.s=Math.max(o.s,p.s+.01);o.e=Math.max(o.e,o.s+.1);o.d=o.e-o.s}})}
  return out}
function drawLine(o,y,al,t,active,full){
  var tt=o.d*.72,fr=(t-o.s)/tt,done=full||fr>=1,S,q=STY=='c'?.04:0,n=0;
  if(done)S=o.fin;else{while(n<o.st.length&&o.cum[n]<=fr+q)n++;S=n?replay(o,n):[]}
  var cw=s.measureText('M').width,X0=camX+(LN?GUT:0),c0=o.ind*2,i=0,j,cc,str,xx,a,fade=STY=='c'&&!done;
  while(i<S.length){
    j=i+1;if(!fade)while(j<S.length&&S[j].col==S[i].col)j++;
    str=S.slice(i,j).map(function(z){return z.ch}).join('');cc=PAL[S[i].col]||PAL[''];xx=X0+(c0+i)*cw;
    a=al*(fade?Math.max(0,Math.min(1,(fr+q-o.cum[i])/.08)):1);
    if(active&&gl>0){s.globalAlpha=a*.55;s.fillStyle=PAL.err;s.fillText(str,xx-10*gl,y);s.fillStyle='#35d6ff';s.fillText(str,xx+10*gl,y)}
    s.globalAlpha=a;s.fillStyle=cc;if(active){s.shadowColor=cc;s.shadowBlur=28}
    s.fillText(str,xx,y);s.shadowBlur=0;
    if(S[i].col=='err'){s.strokeStyle=PAL.err;s.lineWidth=6;s.globalAlpha=a;s.beginPath();var yy=y+FS*.42,w=str.length*cw;s.moveTo(xx,yy);s.lineTo(xx+w,yy);s.stroke();s.lineWidth=3;s.beginPath();s.moveTo(xx,yy+8);s.lineTo(xx+w,yy+8);s.stroke()}
    i=j}
  s.globalAlpha=1;
  var ex=X0+(c0+S.length)*cw;
  if(o.emo&&t>=o.s+tt){var pp=Math.min(1,(t-o.s-tt)/.25),f0=s.font;s.globalAlpha=al*pp;s.font=Math.round(FS*(.5+.5*pp))+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';s.fillText(o.emo,ex+cw,y);s.font=f0;s.globalAlpha=1}
  return {typed:S.length,col:c0+S.length,cw:cw,end:c0+S.length,done:done}}
function scene(t,dt,th){
  s.fillStyle=th.bg;s.fillRect(0,0,W,H);s.font='600 '+FS+'px '+FONT;s.textBaseline='middle';s.textAlign='left';
  var idx=-1,i;for(i=0;i<L.length;i++)if(t>=L[i].s)idx=i;
  gl=0;if(GL&&idx>=0&&L[idx].red){var dg=t-(L[idx].s+L[idx].d*.72);if(dg>=0&&dg<.6)gl=1-dg/.6}
  var tgt=Math.max(0,idx);cur+=(tgt-cur)*Math.min(1,dt*9);
  var cy=H*.42;
  s.fillStyle=th.hl;s.fillRect(0,cy-LH/2,W,LH);s.fillStyle=th.ln;s.fillRect(0,cy-LH/2,W,2);s.fillRect(0,cy+LH/2-2,W,2);
  var info=null,cw=s.measureText('M').width;
  if(idx>=0){var o=L[idx],full=t>=o.e;
    var y0=cy+LH/2;s.save();s.translate(0,2*y0);s.scale(1,-1);drawLine(o,cy,.22,t,false,full);s.restore();
    var g=s.createLinearGradient(0,y0,0,y0+LH*1.3);g.addColorStop(0,'rgba(0,0,0,0.35)');g.addColorStop(1,th.bg);s.fillStyle=g;s.fillRect(0,y0+3,W,LH*1.6)}
  for(i=0;i<=idx;i++){var yy=cy+(i-cur)*LH;if(Math.abs(yy-cy)>H*.62)continue;
    var d=Math.abs(i-cur),al=i==idx?1:Math.max(.14,.75-d*.2),r=drawLine(L[i],yy,al,t,i==idx,t>=L[i].e||i<idx);if(i==idx)info=r;
    if(LN){s.globalAlpha=al;s.fillStyle=th.bg;s.fillRect(0,yy-LH/2,GUT-8,LH);if(i==idx){s.fillStyle=th.hl;s.fillRect(0,yy-LH/2,GUT-8,LH)}
      s.fillStyle=i==idx?'#b8c2cf':'#5b6573';s.font='600 44px '+FONT;s.textAlign='right';s.fillText(String(L[i].ln),GUT-34,yy);s.textAlign='left';s.font='600 '+FS+'px '+FONT;s.globalAlpha=1}}
  if(info){var o2=L[idx],done=info.done,gx=LN?GUT:0;CURLN=o2.ln;CURCOL=info.col+1;
    camX+=(Math.min(W*0.22, Math.max(40, W*0.55-info.col*info.cw-(LN?GUT:0)))-camX)*Math.min(1,dt*6);
    var cx=camX+gx+info.col*info.cw,typing=!done&&t>=o2.s,on=typing||Math.floor(t*2.2)%2==0;
    if(on){var hc=['#ffd24a','#ff7aa8','#7cf0ff','#9dff8a'][Math.floor(t*1.5)%4];s.fillStyle=hc;s.shadowColor=hc;s.shadowBlur=36;s.fillRect(cx+4,cy-FS*.58,12,FS*1.16);s.shadowBlur=0}
    if(done&&o2.red){var bx=camX+gx+info.end*info.cw+cw*.8+(o2.emo?FS*1.2:0),bw=(o2.red.length+3)*cw*.42+60;s.fillStyle='rgba(255,45,85,.22)';s.strokeStyle=PAL.err;s.lineWidth=3;s.beginPath();s.roundRect?s.roundRect(bx,cy-38,bw,76,10):s.rect(bx,cy-38,bw,76);s.fill();s.stroke();s.fillStyle='#ff6a86';s.font='600 40px '+FONT;s.fillText('\u2298 '+o2.red,bx+20,cy+2);s.font='600 '+FS+'px '+FONT}}}
function chrome(th){
  var st=th.st;x.save();x.textBaseline='middle';x.textAlign='left';
  if(st=='v'){
    // VS Code style: tab bar + status bar with theme colors
    x.fillStyle=th.bar;x.fillRect(0,0,W,104);
    var tabW=Math.max(380,FN.length*22+140);
    x.fillStyle=th.bg;x.fillRect(8,10,tabW,86);
    x.fillStyle=th.ac;x.fillRect(8,10,tabW,4);
    x.fillStyle=LG[4];x.beginPath();x.arc(48,58,11,0,7);x.fill();
    x.fillStyle='#cccccc';x.font='500 34px '+FONT;x.fillText(FN,72,60);
    // status bar
    x.fillStyle=th.sb||th.ac;x.fillRect(0,H-68,W,68);
    x.fillStyle='#ffffff';x.font='500 28px '+FONT;
    x.fillText(LG[0]+'  ·  UTF-8',20,H-32);
    x.textAlign='right';x.fillText('Ln '+CURLN+', Col '+CURCOL,W-24,H-32);x.textAlign='left';
  } else if(st=='t'||st=='p'){
    // Terminal / VPS window chrome
    x.fillStyle=th.bar||'#1a1a1a';x.fillRect(0,0,W,92);
    ['#ff5f56','#ffbd2e','#27c93f'].forEach(function(c,i){x.fillStyle=c;x.beginPath();x.arc(44+i*42,46,12,0,7);x.fill()});
    x.fillStyle='#c8ccd2';x.font='500 30px '+FONT;x.textAlign='center';
    x.fillText(th.tt||(st=='p'?'root@vps: ~':'user@host: ~'),W/2,48);x.textAlign='left';
    // prompt line under title bar
    x.fillStyle=th.bg;x.fillRect(0,92,W,70);
    x.fillStyle=st=='p'?'#5af78e':'#8fe388';x.font='600 36px '+FONT;
    x.fillText((th.pr||(st=='p'?'root@vps:~#':'$'))+' '+LG[5]+' '+FN,24,132);
  } else if(st=='c'){
    // plain / github / black: no chrome UI, only optional thin top line
    if(th.bar && th.bar!=='#000' && th.bar!=='#0a0b0d'){
      x.fillStyle=th.bar;x.fillRect(0,0,W,6);
    }
  }
  x.restore()}
function compose(t,dt,th){
  var cm=+$('cam').value,zb=+$('zm').value;
  if(lightRec){cm*=0.55;zb*=0.7;}
  x.fillStyle='#000';x.fillRect(0,0,W,H);
  // smoother + slightly more cinematic movement like the example video
  // Stronger 3D-like perspective + floating camera (closer to example video)
  // Balanced 3D: orbit left-right + pitch, not stuck on one side
  var zoom=1+.06*beat*zb + .015*Math.sin(t*.5);
  var tilt=cm*(.38+.16*Math.sin(t*.52)+.07*Math.sin(t*1.05)); // vertical perspective
  var rot=cm*.04*Math.sin(t*.35)+cm*.02*Math.sin(t*.9); // roll
  var yaw=cm*.12*Math.sin(t*.28)+cm*.05*Math.sin(t*.67); // left-RIGHT sweep
  var ax=H*.42 + cm*10*Math.sin(t*.2);
  x.save();
  x.translate(W/2,ax);
  x.rotate(rot);
  x.scale(zoom*(1+Math.abs(yaw)*.04), zoom);
  x.translate(-W/2 + yaw*W*0.08, -ax); // shift with yaw so both sides show
  for(var y=0;y<H;y+=3){
    var p=(y-ax)/H;
    var k=1+tilt*p*(1.02+.06*Math.sin(t*.45));
    var gx=gl>0&&((y>>5)*7+Math.floor(t*28))%6==0?((y>>5)%2?1:-1)*gl*48:0;
    var dx=yaw*p*W*0.35 + cm*4*Math.sin(t*.55+p*1.8);
    x.drawImage(sc,0,y,W,3, W/2-W*k/2+dx+gx, y-p*tilt*5, W*k, 4);
  }
  x.restore();
  if(!lightRec){m.clearRect(0,0,sm.width,sm.height);m.drawImage(cv,0,0,sm.width,sm.height);
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.7;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(sm,0,0,W,H);x.restore();}
  // Vignette: skip / light for plain black so it stays truly black; stronger for editor themes
  if(th.st==='c' && (th.bg==='#000' || th.bg==='#0a0b0d' || th.bg==='#0d1117')){
    // hitam polos / github: hanya sedikit soft edge biar teks nggak nempel tepi
    var g=x.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.12,'rgba(0,0,0,0)');
    g.addColorStop(.88,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.4)');
    x.fillStyle=g;x.fillRect(0,0,W,H);
  } else {
    var g=x.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(.22,'rgba(0,0,0,0)');
    g.addColorStop(.82,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.7)');
    x.fillStyle=g;x.fillRect(0,0,W,H);
    var v=x.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.8);
    v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');
    x.fillStyle=v;x.fillRect(0,0,W,H);
  }
  chrome(th);
  var wm=$('wm').value;if(wm){x.font='600 34px '+FONT;x.fillStyle='rgba(255,255,255,.35)';x.textAlign='right';x.fillText(wm,W-40,H-(th.st=='v'?100:50));x.textAlign='left'}}
function loop(now){
  if(!run)return;requestAnimationFrame(loop);
  var dt=Math.min(.05,(now-last)/1000);last=now;
  var t=audio?audio.currentTime:(now-t0)/1000;
  if(an){an.getByteFrequencyData(adat);var b=0;for(var i=1;i<7;i++)b+=adat[i];b/=6;if(b>bavg*1.2&&b>90)beat=1;bavg+=(b-bavg)*.08}
  else{var bp=+$('bpm').value||90;beat=Math.pow(1-((t*bp/60)%1),3)}
  beat*=an?.9:1;
  scene(t+OFS,dt,BG);compose(t+OFS,dt,BG);
  if(recOn&&recCv&&recX){
    recX.imageSmoothingEnabled=true;recX.imageSmoothingQuality='high';
    recX.drawImage(cv,0,0,W,H,0,0,recW,recH);
    var elp=(performance.now()-recT0)/1000;
    if(Math.floor(elp*2)%2===0){ // update roughly every 0.5s without spamming
      var left=Math.max(0,dur-elp);
      msg('Merekam... '+elp.toFixed(0)+' / '+dur.toFixed(0)+' dtk  ('+recW+'x'+recH+')  sisa ~'+left.toFixed(0)+'s');
    }
  }
  if(recOn){
    // Saat merekam: pakai waktu wall-clock, jangan andalkan audio.ended (sering glitch di HP)
    var elapsed=(performance.now()-recT0)/1000;
    if(elapsed>=dur+1.0){stopRec()}
  } else if(t>=dur+.8||(audio&&audio.ended)){restart()}}
function restart(){cur=0;camX=Math.round(W*0.15);t0=performance.now();if(audio){audio.currentTime=0;var pp=audio.play();if(pp&&pp.catch)pp.catch(function(){})}}
function msg(t){var e=$('msg');e.textContent=t;e.style.display=t?'block':'none'}
function loadAudio(cb){
  var f=$('au').files[0];
  if(audio){audio.pause();audio=null}
  if(!f){an=null;dest=null;var lines=$('ly').value.split('\n').filter(function(l){return l.trim()});var chars=lines.join('').length;dur=Math.max(14, lines.length*2.8 + chars*0.045);cb();return}
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);audio=new Audio(url);
  audio.onloadedmetadata=function(){dur=audio.duration;
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    src=actx.createMediaElementSource(audio);an=actx.createAnalyser();an.fftSize=512;adat=new Uint8Array(an.frequencyBinCount);dest=actx.createMediaStreamDestination();
    src.connect(an);an.connect(actx.destination);an.connect(dest);actx.resume();cb()}}
function cfg(){
  LGK=$('lg').value;LG=LANGS[LGK];FN=$('fn').value.trim()||('main.'+LG[1]);BG=BGS[$('bgs').value];STY=$('sty').value;
  STR=$('str').checked;GL=$('fxg').checked;EMO=$('emo').checked;LN=$('lnum').checked;CM=($('cm')&&$('cm').value)||'chain';
  Object.assign(PAL,BASEP,PALS[$('th').value]);EMC={};
  $('emoc').value.split(',').forEach(function(p){var q=p.split('=');if(q.length==2&&q[0].trim()&&q[1].trim())EMC[q[0].trim().toLowerCase()]=q[1].trim()})}
function start(){
  cfg();try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}
  loadAudio(function(){L=build($('ly').value,.6,dur);document.body.classList.add('play');run=true;cur=0;camX=Math.round(W*0.15);OFS=0;t0=performance.now();last=t0;if(audio)audio.play();requestAnimationFrame(loop)})}
var tp=null;
function startTap(){
  if(!$('au').files[0]){$('terr').textContent='Pilih file audio dulu buat Tap sinkron.';return}
  var ls=$('ly').value.split('\n').map(function(l){return l.trim()}).filter(Boolean);
  if(!ls.length){$('terr').textContent='Lirik masih kosong.';return}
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
  if(tp.i>=tp.ls.length){TAPS=tp.taps;$('tst').textContent='Sinkron tersimpan ('+TAPS.length+' baris)';tapEnd();start();return}
  tapShow()}
$('tapui').addEventListener('pointerup',tapUp);
$('tapui').addEventListener('pointercancel',tapUp);
$('tapundo').onclick=function(){if(!tp)return;tp.i=Math.max(0,tp.i-1);tp.taps.length=tp.i;tp.down=false;audio.currentTime=Math.max(0,(tp.i>0?tp.taps[tp.i-1].e:0)-.5);tapShow()};
$('tapcancel').onclick=tapEnd;
$('tap').onclick=startTap;
$('ly').addEventListener('input',function(){TAPS=null;$('tst').textContent=''});
$('lg').onchange=function(){$('fn').value=$('fn').value.replace(/\.[^.]*$/,'')+'.'+LANGS[$('lg').value][1]};
function nudge(d){OFS+=d;msg('Lirik '+(OFS>=0?'+':'')+OFS.toFixed(2)+' detik (+ = lebih awal)');clearTimeout(nudge.h);nudge.h=setTimeout(function(){if(!recOn)msg('')},1500)}
$('lp').onclick=function(){nudge(.1)};
$('lm').onclick=function(){nudge(-.1)};
var recCancel=false,recHid=false,recT0=0,recErr='',wl=null;
function stopRec(){if(rec&&rec.state=='recording'){try{rec.requestData()}catch(e){}}recOn=false;if(rec&&rec.state!='inactive'){try{rec.stop()}catch(e){}}}
function pickMime(fps,preferMp4){
  // MP4 first when possible → bisa diputar di galeri HP. WebM sering "ga bisa play".
  var mp4=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1.4D401E,mp4a.40.2',
           'video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1.42001E,mp4a.40.2','video/mp4'];
  var webm=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
  var c = preferMp4!==false ? mp4.concat(webm) : webm.concat(mp4);
  return c.filter(function(q){return MediaRecorder.isTypeSupported(q)})[0]||''}
function wlOn(){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wl=l}).catch(function(){})}catch(e){}}
function wlOff(){try{if(wl){wl.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',function(){if(recOn&&document.hidden)recHid=true});
function startRec(){
  if(!window.MediaRecorder){msg('Browser ini nggak support MediaRecorder');return}
  if(recOn)return;
  var fps=+$('fps').value||30;
  var res=($('res')&&$('res').value)||'720';
  // 60fps hanya aman di resolusi rendah; 1080 panjang → 30fps
  if(res==='1080' && dur>18) fps=30;
  else if(res==='720' && dur>50 && fps>30) fps=30;
  var hasAu=!!(audio&&dest);
  var rdy=hasAu?actx.resume():Promise.resolve();
  rdy.catch(function(){}).then(function(){
    if(hasAu&&actx.state!='running'){msg('Suara diblokir browser. Tap layar sekali lalu klik rekam lagi.');return}

    // Dedicated recording canvas at chosen resolution – this is the key fix
    // Main canvas stays 1080 for live preview, we scale down only for the encoder
    recScale = res==='1080'?1 : res==='540'?0.5 : 0.667;
    recW = Math.round(W*recScale/2)*2; // even
    recH = Math.round(H*recScale/2)*2;
    recCv = document.createElement('canvas');
    recCv.width = recW; recCv.height = recH;
    recX = recCv.getContext('2d');
    lightRec = true; // skip heavy bloom while recording

    var st = recCv.captureStream(fps);
    if(hasAu)dest.stream.getAudioTracks().forEach(function(a){st.addTrack(a)});

    var mt=pickMime(fps,true); // prefer mp4 for gallery
    // Bitrate scaled to resolution – keep it conservative
    var vbr = res==='1080' ? (dur>40?3.2e6:4.2e6) : res==='540' ? 1.8e6 : (dur>40?2.5e6:3.2e6);
    if(fps>=60) vbr = Math.min(vbr*1.3, 5e6);
    var opt={videoBitsPerSecond:vbr, audioBitsPerSecond:128000};
    if(mt)opt.mimeType=mt;

    chunks=[];recCancel=false;recHid=false;recErr='';
    try{rec=new MediaRecorder(st,opt)}catch(e){msg('Gagal bikin recorder: '+e.message);lightRec=false;return}
    rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
    rec.onerror=function(e){recErr=(e.error&&(e.error.name+' '+(e.error.message||'')))||'error encoder';stopRec()};
    rec.onstop=function(){
      wlOff();recOn=false;lightRec=false;
      if(recCancel){msg('');return}
      try{if(rec&&rec.requestData)rec.requestData()}catch(e){}
      var el=(performance.now()-recT0)/1000,mime=rec.mimeType||mt||'video/webm',ext=mime.indexOf('mp4')>-1?'mp4':'webm';
      if(!chunks.length){msg('Rekaman kosong. Coba resolusi 720p/540p + 30fps + tutup app lain.');return}
      var blob=new Blob(chunks,{type:mime});
      var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='code-lyric-'+res+'p.'+ext;a.click();
      var info='Selesai: '+el.toFixed(1)+'/'+dur.toFixed(0)+' dtk · '+recW+'x'+recH+' · .'+ext+(hasAu?'':', tanpa audio');
      if(ext==='webm')info+='. Format WebM — di beberapa HP galeri nggak bisa play. Buka pakai Chrome/VLC, atau pilih lagi (beberapa device dapat MP4).';
      if(recErr||el<dur-2)info+=' KEPOTONG'+(recErr?' ('+recErr+')':'')+'. Coba 540p + 30fps + Chrome + jangan pindah tab.';
      else if(recHid)info+=' (sempat pindah app)';
      else if(ext==='mp4')info+=' ✓ full, siap galeri';
      else info+=' ✓ full';
      msg(info);setTimeout(function(){msg('')},14000)};
    recOn=true;recT0=performance.now();restart();
    rec.start(200); // even smaller timeslice
    wlOn();
    msg('Merekam '+recW+'x'+recH+' @'+fps+'fps'+(hasAu?'':' (tanpa audio)')+'... JANGAN pindah app')})}
$('go').onclick=start;
$('bk').onclick=function(){run=false;if(recOn){recCancel=true;stopRec()}recOn=false;rendering=false;if(audio)audio.pause();wlOff();document.body.classList.remove('play')};
$('rs').onclick=restart;

function dlBlob(blob,ext){
  var a=document.createElement('a'),u=URL.createObjectURL(blob);
  a.href=u;a.download='Jexk-lyrics.'+ext;document.body.appendChild(a);a.click();
  setTimeout(function(){a.remove();URL.revokeObjectURL(u)},5000);
  msg('Video diunduh (. '+ext+'). Cek folder Download / Galeri.');
}

async function renderMp4(){
  if(rendering||recOn||!run){msg(!run?'Tekan Mulai dulu':'Render sedang jalan');return}
  // True offline encode — NOT MediaRecorder
  if(!window.Mp4Muxer||!window.VideoEncoder||!window.VideoFrame){
    msg('Browser ini belum support VideoEncoder. Fallback ke rekam...');
    startRec();return;
  }
  var FPS=30,VW=W,VH=H,BR=12e6,CD='avc1.64001f',err=null,Q=($('qual')&&$('qual').value)||'hd30';
  var ladder=Q==='hd60'?[[1080,1920,60,18e6],[1080,1920,30,12e6],[720,1280,30,6e6]]:
             Q==='hd30'?[[1080,1920,30,12e6],[720,1280,30,6e6]]:
                        [[720,1280,30,6e6]];
  var ok=false;
  try{
    for(var li=0;li<ladder.length&&!ok;li++){
      var tt=ladder[li],cdc=tt[0]>=1080?'avc1.640028':'avc1.64001f';
      var sv=await VideoEncoder.isConfigSupported({codec:cdc,width:tt[0],height:tt[1],bitrate:tt[3],framerate:tt[2]});
      if(sv.supported){ok=true;VW=tt[0];VH=tt[1];FPS=tt[2];BR=tt[3];CD=cdc}
    }
  }catch(e){ok=false}
  if(!ok){msg('VideoEncoder tidak support di device ini. Fallback rekam...');startRec();return}

  rendering=true;run=false; // pause live loop
  if(audio)try{audio.pause()}catch(e){}
  var N=Math.ceil(dur*FPS);
  var mo={target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:VW,height:VH},fastStart:'in-memory'};
  var mx=new Mp4Muxer.Muxer(mo);
  var ve=new VideoEncoder({output:function(c,m){mx.addVideoChunk(c,m)},error:function(e){err=e}});
  ve.configure({codec:CD,width:VW,height:VH,bitrate:BR,framerate:FPS});

  var oc=null,ox=null;
  if(VW!==W||VH!==H){oc=document.createElement('canvas');oc.width=VW;oc.height=VH;ox=oc.getContext('2d');ox.imageSmoothingEnabled=true;ox.imageSmoothingQuality='high'}

  msg('Merender '+VW+'p '+FPS+'fps · 0%... JANGAN pindah tab');
  var bp=+$('bpm').value||90;
  var savedBeat=beat;
  try{
    for(var k=0;k<N&&!err;k++){
      var t=k/FPS;
      // offline beat from BPM (no analyser)
      beat=Math.pow(1-((t*bp/60)%1),3)*0.85;
      scene(t+OFS,1/FPS,BG);
      compose(t+OFS,1/FPS,BG);
      if(ox){ox.drawImage(cv,0,0,W,H,0,0,VW,VH)}
      var vf=new VideoFrame(oc||cv,{timestamp:Math.round(k*1e6/FPS),duration:Math.round(1e6/FPS)});
      ve.encode(vf,{keyFrame:(k%(FPS*2)===0)});
      vf.close();
      while(ve.encodeQueueSize>10)await new Promise(function(r){setTimeout(r,4)});
      if(k%Math.max(1,Math.floor(FPS/2))===0){
        msg('Merender '+VW+'p '+FPS+'fps · '+Math.round(k/N*100)+'%... JANGAN pindah tab');
        await new Promise(function(r){setTimeout(r,0)});
      }
    }
    await ve.flush();
    if(err)throw err;
    mx.finalize();
    lastBlob=new Blob([mx.target.buffer],{type:'video/mp4'});
    lastExt='mp4';
    if($('dl2'))$('dl2').style.display='';
    if($('dl'))$('dl').textContent='Render ulang';
    dlBlob(lastBlob,'mp4');
    msg('Selesai ✓ MP4 full '+VW+'p '+FPS+'fps · '+dur.toFixed(0)+' dtk');
  }catch(e){
    console.error(e);
    msg('Render gagal: '+(e&&e.message||e)+'. Coba 720p atau Chrome terbaru.');
  }
  beat=savedBeat;
  rendering=false;run=true;last=performance.now();t0=performance.now()-((audio&&audio.currentTime)||0)*1000;
  if(audio)try{audio.currentTime=0;audio.play()}catch(e){}
  requestAnimationFrame(loop);
}

if($('dl'))$('dl').onclick=renderMp4;
if($('dl2'))$('dl2').onclick=function(){if(lastBlob)dlBlob(lastBlob,lastExt)};
// keep old rec as hidden fallback if button still exists
if($('rec'))$('rec').onclick=startRec;
})();

