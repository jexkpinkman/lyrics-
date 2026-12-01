(function(){
var $=function(i){return document.getElementById(i)};
var W=1080,H=1920,cv=$('c'),x=cv.getContext('2d');
var sc=document.createElement('canvas');sc.width=W;sc.height=H;var s=sc.getContext('2d');
var sm=document.createElement('canvas');sm.width=W/8;sm.height=H/8;var m=sm.getContext('2d');
var FONT='ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace',FS=96,LH=170,GUT=130;
var PAL={id:'#2bb8ff',fn:'#ff9f1c',p:'#f5c518',str:'#2ee6a6',arg:'#a98bff',kw:'#3b9cff',err:'#ff2d55',bad:'#ff2d55',cm:'#6b7a8c',pl:'#e8ecf1','':'#e8ecf1'};
var PALS={neon:{},hijau:{id:'#39ff7a',fn:'#b6ff3b',p:'#9be7a8',str:'#2ee6a6',arg:'#7cf0b0',kw:'#00d46a'},merah:{id:'#ff6b4a',fn:'#ffb03a',p:'#ffd27a',str:'#ff8fa3',arg:'#ff9f7a',kw:'#ff4d4d'},ungu:{id:'#c792ea',fn:'#ff9cf0',p:'#f5c518',str:'#82e0c8',arg:'#a98bff',kw:'#7c6cff'}};
var BASEP=Object.assign({},PAL);
var RED=/^(die|died|dies|dead|death|cry|cries|sin|sins|mistakes|tortured|crawl|sadness|sad|pain|kill|killing|killed|alone|broken|lost|tears|bleed|bleeding|goodbye|ghost|grave|hell|hurt|hate|blood|lonely|call|mati|sedih|luka|sakit|benci|tangis)$/;
var EM={sedih:'😢',sad:'😢',sadness:'😢',mati:'💀',die:'💀',died:'💀',dies:'💀',dead:'💀',death:'💀',malam:'🌙',night:'🌙',cry:'😭',cries:'😭',tangis:'😭',love:'❤️',cinta:'❤️',hujan:'🌧️',rain:'🌧️',dark:'🌑',gelap:'🌑',lonely:'🥀',alone:'🥀',sepi:'🥀',christmas:'🎄',blood:'🩸',darah:'🩸',fire:'🔥',api:'🔥',hate:'💢',benci:'💢',star:'⭐',bintang:'⭐',whisper:'🤫',kopi:'☕',heart:'💔',luka:'🩹',pain:'💔',sakit:'💔',hurt:'💔',sin:'😈',call:'📞'};
var LANGS={js:['JavaScript','js','// ','.','#f1e05a','node'],py:['Python','py','# ','.','#4b8bbe','python3'],java:['Java','java','// ','.','#b07219','java'],php:['PHP','php','// ','->','#8892bf','php'],rs:['Rust','rs','// ','::','#dea584','rustc'],lua:['Lua','lua','-- ','.','#51a0cf','lua'],sh:['Shell','sh','# ','.','#89e051','bash'],ts:['TypeScript','ts','// ','.','#3178c6','ts-node'],cpp:['C++','cpp','// ','::','#f34b7d','./a.out'],c:['C','c','// ','->','#a8b9cc','./a.out'],cs:['C#','cs','// ','.','#178600','dotnet run'],go:['Go','go','// ','.','#00add8','go run'],kt:['Kotlin','kt','// ','.','#a97bff','kotlin'],swift:['Swift','swift','// ','.','#f05138','swift'],rb:['Ruby','rb','# ','.','#cc342d','ruby'],dart:['Dart','dart','// ','.','#00b4ab','dart run']};
function B(st,bg,bar,ac,sb,tt,pr){return {st:st,bg:bg,bar:bar,ac:ac,sb:sb,tt:tt,pr:pr,hl:'rgba(255,255,255,.05)',ln:'rgba(255,255,255,.13)'}}
var BGS={black:B('c','#000','#0a0b0d'),vsc:B('v','#1e1e1e','#252526','#007acc','#007acc'),mono:B('v','#272822','#1e1f1c','#a6e22e','#3e3d32'),drac:B('v','#282a36','#21222c','#bd93f9','#6272a4'),nord:B('v','#2e3440','#3b4252','#88c0d0','#5e81ac'),tok:B('v','#1a1b26','#16161e','#7aa2f7','#3d59a1'),cat:B('v','#1e1e2e','#181825','#cba6f7','#6c7086'),one:B('v','#282c34','#21252b','#61afef','#2c313a'),gruv:B('v','#282828','#1d2021','#fabd2f','#504945'),ij:B('v','#2b2b2b','#3c3f41','#4a88c7','#3c3f41'),gh:B('c','#0d1117','#161b22'),term:B('t','#0c0c0c','#1f1f1f'),ubun:B('t','#300a24','#2c001e',0,0,'jexk@ubuntu: ~','jexk@ubuntu:~$'),nano:B('n','#0c0c0c','#d4d4d4'),vps:B('p','#0b0f14','#161b22'),ps:B('t','#012456','#0b3a7a',0,0,'Windows PowerShell','PS C:\\Users\\jexk>'),termux:B('t','#000','#1a1a1a',0,0,'Termux','~ $'),retro:B('t','#001a00','#002a00',0,0,'tty1','user@retro:~$')};
var LX={js:{d:'const ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Error(',')'],p:['console.log(',')'],ar:['[',']'],fn:['function {n}() {','}']},ts:{d:'const ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Error(',')'],p:['console.log(',')'],ar:['[',']'],fn:['function {n}(): void {','}']},py:{d:'',a:' = ',s:'',i:['if ',': ',''],t:['raise Exception(',')'],p:['print(',')'],ar:['[',']'],fn:['def {n}():','']},java:{d:'var ',a:' = ',s:';',i:['if (',') ',''],t:['throw new RuntimeException(',')'],p:['System.out.println(',')'],ar:['List.of(',')'],fn:['void {n}() {','}']},cs:{d:'var ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Exception(',')'],p:['Console.WriteLine(',')'],ar:['new[] { ',' }'],fn:['void {n}() {','}']},go:{d:'',a:' := ',s:'',i:['if ',' { ',' }'],t:['panic(',')'],p:['fmt.Println(',')'],ar:['[]string{','}'],fn:['func {n}() {','}']},rs:{d:'let ',a:' = ',s:';',i:['if ',' { ',' }'],t:['panic!(',')'],p:['println!(',')'],ar:['vec![',']'],fn:['fn {n}() {','}']},kt:{d:'val ',a:' = ',s:'',i:['if (',') ',''],t:['throw Exception(',')'],p:['println(',')'],ar:['listOf(',')'],fn:['fun {n}() {','}']},swift:{d:'let ',a:' = ',s:'',i:['if ',' { ',' }'],t:['fatalError(',')'],p:['print(',')'],ar:['[',']'],fn:['func {n}() {','}']},rb:{d:'',a:' = ',s:'',i:['if ',' then ',' end'],t:['raise ',''],p:['puts ',''],ar:['[',']'],fn:['def {n}','end']},lua:{d:'local ',a:' = ',s:'',i:['if ',' then ',' end'],t:['error(',')'],p:['print(',')'],ar:['{','}'],fn:['function {n}()','end']},sh:{d:'',a:'=',s:'',i:['[ ',' ] && ',''],t:['exit 1 # ',''],p:['echo ',''],ar:['(',')'],fn:['{n}() {','}']},php:{d:'',a:' = ',s:';',i:['if (',') ',''],t:['throw new Exception(',')'],p:['echo ',''],ar:['[',']'],fn:['function {n}() {','}']},dart:{d:'final ',a:' = ',s:';',i:['if (',') ',''],t:['throw Exception(',')'],p:['print(',')'],ar:['[',']'],fn:['void {n}() {','}']},cpp:{d:'auto ',a:' = ',s:';',i:['if (',') ',''],t:['throw std::runtime_error(',')'],p:['std::cout << ',' << std::endl'],ar:['{','}'],fn:['void {n}() {','}']},c:{d:'int ',a:' = ',s:';',i:['if (',') ',''],t:['abort(',')'],p:['printf(',')'],ar:['{','}'],fn:['void {n}() {','}']}};
var CAMEL={js:1,ts:1,java:1,cs:1,kt:1,swift:1,dart:1,go:1,php:1};
var RES={};'if else elif for while do in is not and or as with class def fn func function let var val const new return throw try catch case switch break continue import from true false null none nil end then fun when match type use pass del global lambda yield async await self this super void int char long float double bool string static final public private package default enum struct union goto auto register extern typedef template except finally raise assert print echo unset list array'.split(' ').forEach(function(w){RES[w]=1});
var LGK='js',LG=LANGS.js,FN='jack.js',BG=BGS.vsc,STY='n',MODE='k',CD=.78,MINFS=26,WRAPFS=46,STR=true,GL=true,EMO=true,LN=false,EMC={},OFS=0,gl=0,CURLN=1,CURCOL=1;
var TAPS=null,L=[],dur=60,audio=null,actx=null,an=null,adat=null,dest=null,src=null,url=null,run=false,t0=0,last=0,cur=0,camX=60,beat=0,bavg=0,rec=null,chunks=[],recOn=false;
function nm(w){w=w.filter(Boolean);if(!w.length)return 'x';return CAMEL[LGK]?w[0]+w.slice(1).map(function(q){return q.charAt(0).toUpperCase()+q.slice(1)}).join(''):w.join('_')}
function sn(w){var q=nm(w);return RES[q.toLowerCase()]?nm(['my'].concat(w)):q}
function iv(q){return (LGK=='php'?'$':'')+q}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function nb(c,r){var rows='qwertyuiop asdfghjkl zxcvbnm',i=rows.indexOf(c.toLowerCase()),d=r()<.5?-1:1,n=rows[i+d];return n&&n!=' '?n:'asdfghjkl'[Math.floor(r()*9)]}
function words(l){return l.toLowerCase().replace(/['’]/g,'').match(/[\p{L}\p{N}]+/gu)||[]}
function tok(l,i,r,V){
  var X=LX[LGK],T=[];function a(t,k){T.push([t,k])}
  if(MODE=='p'){a(l,'pl');return T}
  if(l[0]=='('){a(LG[2],'kw');a(l.replace(/[()]/g,''),'cm');return T}
  var ws=words(l);if(!ws.length){a(LG[2]+l,'cm');return T}
  function str(t){a('"','str');a(t,'str');a('"','str')}
  var q=l.replace(/"/g,"'"),red=ws.filter(function(w){return RED.test(w)})[0],tp=red?4:(/\?\s*$/.test(l)?2:[0,1,3,2][i%4]);
  if(MODE=='k'&&LGK!='sh'){
    var sp=LG[3],u=1,lf,tk,nn,mn=CAMEL[LGK]?nm:sn;
    a(iv(sn([ws[0]])),'id');
    while(u<ws.length){
      a(sp,'p');lf=ws.length-u;
      if(lf===1){a(mn([ws[u]]),'fn');a('(','p');if(red)str(red);a(')','p');u++}
      else if(lf===2){a(mn([ws[u]]),'fn');a('(','p');a(iv(sn([ws[u+1]])),'arg');a(')','p');u+=2}
      else{tk=(lf>3&&r()<.45)?2:1;a(mn(ws.slice(u,u+tk)),'fn');a('(','p');if(tk===1&&u+1<ws.length&&r()<.35){a(iv(sn([ws[u+1]])),'arg');u+=2}else u+=tk;a(')','p')}
      if(u>=ws.length)break}
    if(X.s)a(X.s,'p');return T}
  if(tp==0&&V.length){a(iv(V[V.length-1]),'id');a(LG[3],'p');a(sn(ws.slice(0,2)),'fn');a('(','p');str(q);a(')','p')}
  else if(tp==0||tp==1){var n=sn(ws.slice(0,2));a(X.d,'kw');a(iv(n),'id');a(X.a,'p');str(q);V.push(n);if(V.length>4)V.shift()}
  else if(tp==3){a(X.d,'kw');a(iv(sn([ws[0],'list'])),'id');a(X.a,'p');a(X.ar[0],'p');ws.slice(0,3).forEach(function(w,j){if(j)a(', ','p');str(w)});a(X.ar[1],'p')}
  else if(tp==2){a(X.p[0],'fn');str(q);a(X.p[1],'p')}
  else{a(X.i[0],'kw');a(iv(sn(['is',red])),'arg');a(X.i[1],'p');a(X.t[0],'kw');str(q);a(X.t[1],'p');a(X.i[2],'p')}
  if(X.s)a(X.s,'p');return T}
function flat(T){var F=[],C=[];T.forEach(function(t){var st=F.length,i,mm,re=/[\p{L}\p{N}]+/gu;for(i=0;i<t[0].length;i++){F.push(t[0][i]);C.push(t[1])}
  if(t[1]=='str'||t[1]=='pl')while(mm=re.exec(t[0]))if(RED.test(mm[0].toLowerCase()))for(i=0;i<mm[0].length;i++)C[st+mm.index+i]='err'});return {F:F,C:C}}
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
var EMT='😢|3|sad sadness sorrow grief cry cries cried crying tear tears weep sob sedih tangis nangis sendu;🥀|3|lonely alone loneliness lonesome fade fading lost miss missing rindu kangen sepi sendiri;💔|3|heart heartbreak broken break hurt hurts goodbye leave left pain painful sakit patah perih;💀|3|die dies died dying dead death kill killing killed grave ghost mati bunuh;🩸|3|blood bleed bleeding wound scar luka darah;😈|2|sin sins devil demon hell dosa;😇|2|angel heaven holy surga;🙏|2|hope pray prayer god lord blessed tuhan doa harap;🌠|2|wish wishes wishing dream dreams mimpi;💭|2|remember memory memories forget forgot think thought ingat lupa;🌙|1|night tonight midnight moon malam bulan;❄️|2|december winter snow cold freeze frozen ice dingin salju;🎄|2|christmas xmas natal;💃|2|ballroom dance dancing dancer ball waltz;🏠|2|house home room rumah;🚪|2|door doors pintu;🌹|2|rose roses flower flowers bunga mawar;❤️|2|love loved loving red cinta;✨|1|perfect beautiful shine shining magic;⏳|1|long last time forever never permanent always lama;😵|2|passed faint dizzy;🥃|2|whiskey wine beer vodka drink drinks drunk mabuk;🚬|1|smoke smoking cigarette;🔥|2|fire burn burning flame;⚡|1|lightning thunder storm;🌧️|2|rain rainy hujan;☀️|1|sun sunny sunrise;⭐|1|star stars bintang;🌊|1|ocean sea wave waves;🎤|1|sing song voice voices;🎵|1|music melody tune;👁️|1|eyes eye;🤝|1|hand hands;😊|1|smile smiling happy;😂|1|laugh laughing;🚗|1|car drive driving road;✈️|1|plane fly flying;📞|2|call phone;💌|1|letter;🪞|1|mirror;💰|1|money gold rich;👑|1|crown king queen;🕯️|1|candle light;🫥|1|empty nothing numb;🎭|1|pretend mask;🏃|1|run running away;💥|2|mistake mistakes crash explode;🧱|1|wall;🛌|1|sleep sleeping bed;🌅|1|morning better days',EM2={};
EMT.split(';').forEach(function(g){var p=g.split('|');p[2].split(' ').forEach(function(w){if(w&&!(EM2[w]&&EM2[w][1]>=+p[1]))EM2[w]=[p[0],+p[1]]})});
function emoOf(ws){var i,j,b='',bp=0,e,st;for(i=0;i<ws.length;i++)if(EMC[ws[i]])return EMC[ws[i]];
  for(i=0;i<ws.length;i++){st=[ws[i],ws[i].replace(/(ing|ed|es|s)$/,''),ws[i].replace(/ing$/,'e'),ws[i].replace(/ed$/,'e')];
    for(j=0;j<st.length;j++){e=EM2[st[j]]||(EM[st[j]]?[EM[st[j]],2]:null);if(e){if(e[1]>bp){b=e[0];bp=e[1]}break}}}
  return b}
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
  var sum=0;out.forEach(function(o){o.d=o.w*(o.n+6);sum+=o.d});
  var k=Math.max(.2,(total-start-1.2)/sum),t=start;out.forEach(function(o){o.s=t;o.d*=k;o.e=t+o.d;t=o.e});
  if(TAPS&&TAPS.length==li){
    out.forEach(function(o){if(o.li!==undefined){var q=TAPS[o.li];o.s=q.s;o.e=q.e;o.d=Math.max(.2,q.e-q.s)}});
    out.forEach(function(o,i){if(o.li===undefined){var n=out[i+1],p=out[i-1];
      if(o.cl&&p){o.s=p.e+.02;o.e=o.s+.4}else if(n){o.s=Math.max(0,n.s-.7);o.e=Math.max(o.s+.1,n.s-.05)}
      o.d=o.e-o.s}});
    out.forEach(function(o,i){if(i){var p=out[i-1];o.s=Math.max(o.s,p.s+.01);o.e=Math.max(o.e,o.s+.1);o.d=o.e-o.s}})}
  return out}
function splitAt(o){var F=o.fin,n=F.length,sep=LG[3],k,b=0,bm=1e9,m,ok,z,pass;
  for(pass=0;pass<2&&!b;pass++){
    for(k=2;k<n-1;k++){
      if(pass==0){if(!(MODE=='k'&&LGK!='sh'&&F[k-1].ch==')'))continue;ok=true;for(z=0;z<sep.length;z++)if(!F[k+z]||F[k+z].ch!=sep[z])ok=false;if(!ok)continue}
      else if(F[k-1].ch!=' ')continue;
      m=Math.max(k,n-k+2);if(m<bm){bm=m;b=k}}}
  return b}
function drawLine(o,y,al,t,active,full){
  var tt=o.d*.72,fr=(t-o.s)/tt,done=full||fr>=1,S,q=STY=='c'?.04:0,n=0;
  if(done)S=o.fin;else{while(n<o.st.length&&o.cum[n]<=fr+q)n++;S=n?replay(o,n):[]}
  s.font='600 '+FS+'px '+FONT;
  var gx0=LN?GUT:0,c0=o.ind*2,rt=s.measureText('M').width/FS,av=W-150-gx0,tc=c0+o.n,fs=Math.max(MINFS,Math.min(FS,Math.floor(av/(tc*rt)))),sp=0,wr=false,lm,f2;
  if(fs<WRAPFS){if(o.sp===undefined)o.sp=splitAt(o);
    if(o.sp>0){lm=Math.max(o.sp+c0,o.n-o.sp+c0+2);f2=Math.max(MINFS,Math.min(FS,Math.floor(av/(lm*rt))));if(f2>fs){fs=f2;wr=true;sp=o.sp;tc=lm}}}
  s.font='600 '+fs+'px '+FONT;
  var cw=s.measureText('M').width,X0=camX+gx0,i=0,j,cc,str,xx,yl,rw,lim,a,fade=STY=='c'&&!done,ro=wr?fs*.62:0;
  while(i<S.length){
    rw=wr&&i>=sp?1:0;lim=wr&&i<sp?sp:S.length;
    j=i+1;if(!fade)while(j<lim&&S[j].col==S[i].col)j++;
    str=S.slice(i,j).map(function(z){return z.ch}).join('');cc=PAL[S[i].col]||PAL[''];
    xx=X0+(rw?i-sp+c0+2:c0+i)*cw;yl=y+(wr?(rw?ro:-ro):0);
    a=al*(fade?Math.max(0,Math.min(1,(fr+q-o.cum[i])/.08)):1);
    if(active&&gl>0){s.globalAlpha=a*.55;s.fillStyle=PAL.err;s.fillText(str,xx-10*gl,yl);s.fillStyle='#35d6ff';s.fillText(str,xx+10*gl,yl)}
    s.globalAlpha=a;s.fillStyle=cc;if(active){s.shadowColor=cc;s.shadowBlur=28}
    s.fillText(str,xx,yl);s.shadowBlur=0;
    if(S[i].col=='err'){s.strokeStyle=PAL.err;s.lineWidth=5;s.beginPath();var yy=yl+fs*.5,w=str.length*cw,jj;s.moveTo(xx,yy);for(jj=0;jj<w;jj+=14)s.lineTo(xx+jj+7,yy+(jj/14%2?0:8));s.stroke()}
    i=j}
  s.globalAlpha=1;
  var ee=wr&&S.length>=sp?1:0,ec=ee?S.length-sp+c0+2:c0+S.length,ex=X0+ec*cw,ey=y+(wr?(ee?ro:-ro):0);
  if(o.emo&&t>=o.s+tt){var pp=Math.min(1,(t-o.s-tt)/.25),f0=s.font,emx=ex+cw,emy=ey;s.globalAlpha=al*pp;s.font=Math.round(FS*(.5+.5*pp))+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';if(emx+FS*1.1>W-12){emx=W-12-FS*1.1;emy=ey-LH*.55}s.fillText(o.emo,emx,emy);s.font=f0;s.globalAlpha=1}
  s.font='600 '+FS+'px '+FONT;return {fs:fs,w:tc*cw,dy:ey-y,typed:S.length,col:ec,cw:cw,end:ec,done:done}}
function setSS(v){sc.width=Math.round(W*v);sc.height=Math.round(H*v)}
function scene(t,dt,th){
  var ssf=sc.width/W;s.setTransform(ssf,0,0,ssf,0,0);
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
    var ctg=(info.w+gx<=W-80)?70:Math.min(70,W*.6-info.col*info.cw-gx);camX+=(ctg-camX)*Math.min(1,dt*(GLOK?3:7));
    var cx=camX+gx+info.col*info.cw,fxx=(FX=cx+6,FY=cy),typing=!done&&t>=o2.s,on=typing||Math.floor(t*2.2)%2==0;
    if(on){var hc=['#ffd24a','#ff7aa8','#7cf0ff','#9dff8a'][Math.floor(t*1.5)%4];s.fillStyle=hc;s.shadowColor=hc;s.shadowBlur=36;s.fillRect(cx+4,cy+info.dy-info.fs*.58,12,info.fs*1.16);s.shadowBlur=0}
    if(done&&o2.red){var bx=camX+gx+info.end*info.cw+cw*.8+(o2.emo?FS*1.2:0),bw=(o2.red.length+3)*cw*.42+60,by=cy+info.dy;if(bx+bw>W-24){bx=Math.max(24,W-bw-24);by=cy+LH*.58}s.fillStyle='rgba(255,45,85,.22)';s.strokeStyle=PAL.err;s.lineWidth=3;s.beginPath();s.roundRect?s.roundRect(bx,by-38,bw,76,10):s.rect(bx,by-38,bw,76);s.fill();s.stroke();s.fillStyle='#ff6a86';s.font='600 40px '+FONT;s.fillText('\u2298 '+o2.red,bx+20,by+2);s.font='600 '+FS+'px '+FONT}}if(GLOK)chrome(th,s)}
function chrome(th,x){
  var st=th.st;x.save();x.textBaseline='middle';x.textAlign='left';
  if(st=='v'){x.fillStyle=th.bar;x.fillRect(0,0,W,100);x.fillStyle=th.bg;x.fillRect(0,12,Math.max(420,FN.length*22+120),88);x.fillStyle=th.ac;x.fillRect(0,12,Math.max(420,FN.length*22+120),5);
    x.fillStyle=LG[4];x.beginPath();x.arc(44,58,12,0,7);x.fill();x.fillStyle='#d4d4d4';x.font='500 36px '+FONT;x.fillText(FN,72,58);
    x.fillStyle=th.sb;x.fillRect(0,H-72,W,72);x.fillStyle='#fff';x.font='500 30px '+FONT;x.fillText('main   0 errors',24,H-36);x.textAlign='right';x.fillText('Ln '+CURLN+', Col '+CURCOL+'   '+LG[0],W-24,H-36)}
  else if(st=='t'||st=='p'){x.fillStyle=th.bar;x.fillRect(0,0,W,96);['#ff5f56','#ffbd2e','#27c93f'].forEach(function(c,i){x.fillStyle=c;x.beginPath();x.arc(48+i*44,48,13,0,7);x.fill()});
    x.fillStyle='#c8ccd2';x.font='500 32px '+FONT;x.textAlign='center';x.fillText(th.tt||(st=='p'?'root@vps: ~':'user@host: ~'),W/2,48);
    x.textAlign='left';x.fillStyle='#8fe388';x.font='600 38px '+FONT;x.fillText((th.pr||(st=='p'?'root@vps:~#':'$'))+' '+LG[5]+' '+FN,28,150)}
  else if(st=='n'){x.fillStyle=th.bar;x.fillRect(0,0,W,96);x.fillStyle='#111';x.font='600 34px '+FONT;x.fillText('GNU nano 6.2',32,48);x.textAlign='center';x.fillText(FN,W/2,48);
    x.fillStyle=th.bar;x.font='500 26px '+FONT;x.fillText('[ Read '+L.length+' lines ]',W/2,H-112);x.textAlign='left';
    [['^G','Help'],['^O','Write Out'],['^W','Where Is'],['^X','Exit']].forEach(function(k,i){var x0=24+i*262;x.fillStyle=th.bar;x.fillRect(x0,H-60,50,40);x.fillStyle='#111';x.font='600 24px '+FONT;x.fillText(k[0],x0+7,H-39);x.fillStyle=th.bar;x.font='500 24px '+FONT;x.fillText(k[1],x0+60,H-39)})}
  x.restore()}
var GLOK=false,c3,g3,gp3,gu={},FX=W*.4,FY=H*.42,CS={lz:0,y:0,p:0,r:0,w:0,tx:W*.4,ty:H*.42,fx:W*.4,fy:H*.42};
var GVS='#version 300 es\nvoid main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}';
var GFS=['#version 300 es','precision highp float;','uniform sampler2D T;uniform vec3 P,F,R,U,ac,bgc;uniform vec2 tn,wh,fc,rs;uniform float D,tm,bt,gk,ca;out vec4 o;',
'float h(float n){return fract(sin(n*91.345)*47453.5453);}',
'void main(){vec2 q=gl_FragCoord.xy/rs*2.-1.;vec3 d=normalize(F+q.x*tn.x*R+q.y*tn.y*U);',
'vec3 col=vec3(.006,.008,.014)+ac*.08*exp(-dot(q,q)*1.6)*(.8+.6*bt);float t=-P.z/d.z;',
'if(t>0.){vec3 hp=P+d*t;vec2 uv=vec2(hp.x/wh.x,-hp.y/wh.y);float dep=t*dot(d,F),ps=t*2.*tn.y/rs.y;',
'float sl=floor(gl_FragCoord.y/32.)+floor(tm*30.);if(gk>0.&&h(sl)>.8)uv.x+=(h(sl+7.)-.5)*.06*gk;',
'float coc=clamp(abs(dep-D)/D*18.+abs(uv.y-fc.y)*7.,0.,12.);vec2 su=ps/wh;float lb=log2(1.+coc*.6);vec3 s=vec3(0.);',
'for(int i=0;i<12;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/12.)*coc;vec2 p=uv+vec2(cos(a),sin(a))*r*su;vec3 c=texture(T,p,lb).rgb;',
'if(ca>.0005){vec2 k=(uv-.5)*ca;c.r=texture(T,p+k,lb).r;c.b=texture(T,p-k,lb).b;}s+=c;}s/=12.;',
'vec3 b=textureLod(T,uv,6.).rgb;for(int i=0;i<6;i++){float a=float(i)*1.0472;b+=textureLod(T,uv+vec2(cos(a),sin(a))*su*36.,4.5).rgb;}b/=7.;',
's+=max(b-.19,0.)*(1.+.3*bt)*1.2;s=mix(s,bgc,smoothstep(0.,.02,max(-uv.y,uv.y-1.)));',
's*=(.62+.6*exp(-pow(length((uv-fc)*vec2(1.2,.7))*1.8,2.)))*(1.-clamp((dep-D)/D*.6,0.,.55));',
'col=s;}',
'col*=1.-.5*dot(q*.75,q*.75);col+=(h(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+tm)-.5)*.03;o=vec4(col,1.);}'].join('\n');
function initGL(){try{
  c3=document.createElement('canvas');c3.width=W;c3.height=H;g3=c3.getContext('webgl2',{antialias:false,alpha:false});if(!g3)return false;
  var mk=function(ty,src){var q=g3.createShader(ty);g3.shaderSource(q,src);g3.compileShader(q);if(!g3.getShaderParameter(q,g3.COMPILE_STATUS))throw new Error(g3.getShaderInfoLog(q));return q};
  gp3=g3.createProgram();g3.attachShader(gp3,mk(g3.VERTEX_SHADER,GVS));g3.attachShader(gp3,mk(g3.FRAGMENT_SHADER,GFS));g3.linkProgram(gp3);
  if(!g3.getProgramParameter(gp3,g3.LINK_STATUS))throw new Error(g3.getProgramInfoLog(gp3));
  g3.useProgram(gp3);'T P F R U ac bgc tn wh fc rs D tm bt gk ca'.split(' ').forEach(function(n){gu[n]=g3.getUniformLocation(gp3,n)});
  g3.bindTexture(g3.TEXTURE_2D,g3.createTexture());
  g3.texParameteri(g3.TEXTURE_2D,g3.TEXTURE_MIN_FILTER,g3.LINEAR_MIPMAP_LINEAR);g3.texParameteri(g3.TEXTURE_2D,g3.TEXTURE_MAG_FILTER,g3.LINEAR);
  g3.texParameteri(g3.TEXTURE_2D,g3.TEXTURE_WRAP_S,g3.CLAMP_TO_EDGE);g3.texParameteri(g3.TEXTURE_2D,g3.TEXTURE_WRAP_T,g3.CLAMP_TO_EDGE);
  var ex=g3.getExtension('EXT_texture_filter_anisotropic');if(ex)g3.texParameterf(g3.TEXTURE_2D,ex.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,g3.getParameter(ex.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  g3.viewport(0,0,W,H);g3.uniform1i(gu.T,0);return true}catch(e){console.error('GL gagal, pakai mode datar',e);return false}}
var SH=[{z:1.5,y:-24,p:12,r:-5},{z:1.8,y:22,p:8,r:4},{z:1.35,y:-32,p:16,r:-7},{z:1.15,y:28,p:18,r:6},{z:1.9,y:-14,p:6,r:3},{z:1.05,y:-26,p:20,r:-4}];
function nrm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}
function crs(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function hx(c){if(c.length==4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];return[parseInt(c.slice(1,3),16)/255,parseInt(c.slice(3,5),16)/255,parseInt(c.slice(5,7),16)/255]}
function wmk(th){var wm=$('wm').value;if(wm){x.font='600 34px '+FONT;x.fillStyle='rgba(255,255,255,.35)';x.textAlign='right';x.textBaseline='middle';x.fillText(wm,W-40,H-(th.st=='v'?100:50));x.textAlign='left'}}
function compose3d(t,dt,th){
  var cm=+$('cam').value,zb=+$('zm').value,idx=-1,i;for(i=0;i<L.length;i++)if(t>=L[i].s)idx=i;
  var sh=SH[(Math.floor(Math.max(0,idx)/3)*5)%SH.length],k=1-Math.exp(-dt*1.1),k2=1-Math.exp(-dt*2.6),am=Math.min(cm,1.5);
  if(!cm)sh={z:1.12,y:0,p:0,r:0};
  CS.lz+=(Math.log(sh.z)-CS.lz)*k;CS.y+=(sh.y*am-CS.y)*k;CS.p+=(sh.p*am-CS.p)*k;CS.r+=(sh.r*am-CS.r)*k;
  CS.fx+=(FX-CS.fx)*k2;CS.fy+=(FY-CS.fy)*k2;
  var zo=Math.exp(CS.lz)*(1+(cm?.03*Math.sin(t*.23):0)+.012*beat*zb)*CD,hw=Math.min(W/2,W/(2*zo)*1.1),hh=Math.min(H/2,H/(2*zo)*1.1);
  var wx=Math.max(hw,Math.min(W-hw,CS.fx-140)),wy=Math.max(hh,Math.min(H-hh,CS.fy));if(!cm){wx=W/2;wy=H*.5}
  CS.tx+=(wx-CS.tx)*k2;CS.ty+=(wy-CS.ty)*k2;
  var D=3140/zo,d2r=Math.PI/180,yw=(CS.y+(cm?6*cm*Math.sin(t*.21):0))*d2r,pt=(CS.p+(cm?3*cm*Math.sin(t*.17+1):0))*d2r,rl=(CS.r+(cm?1.2*cm*Math.sin(t*.13):0))*d2r;
  var T=[CS.tx,-CS.ty,0],P=[T[0]+D*Math.sin(yw)*Math.cos(pt),T[1]+D*Math.sin(pt),D*Math.cos(yw)*Math.cos(pt)];
  var f=nrm([T[0]-P[0],T[1]-P[1],T[2]-P[2]]),r=nrm(crs(f,[0,1,0])),u=crs(r,f),c=Math.cos(rl),sn=Math.sin(rl);
  var r2=[r[0]*c+u[0]*sn,r[1]*c+u[1]*sn,r[2]*c+u[2]*sn],u2=[-r[0]*sn+u[0]*c,-r[1]*sn+u[1]*c,-r[2]*sn+u[2]*c];
  var ty=Math.tan(17*d2r);
  g3.bindTexture(g3.TEXTURE_2D,g3.getParameter(g3.TEXTURE_BINDING_2D));
  g3.texImage2D(g3.TEXTURE_2D,0,g3.RGBA,g3.RGBA,g3.UNSIGNED_BYTE,sc);g3.generateMipmap(g3.TEXTURE_2D);
  g3.uniform3fv(gu.P,P);g3.uniform3fv(gu.F,f);g3.uniform3fv(gu.R,r2);g3.uniform3fv(gu.U,u2);g3.uniform3fv(gu.ac,hx(PAL.id));g3.uniform3fv(gu.bgc,hx(th.bg));
  g3.uniform2f(gu.tn,ty*W/H,ty);g3.uniform2f(gu.wh,W,H);g3.uniform2f(gu.fc,FX/W,FY/H);g3.uniform2f(gu.rs,W,H);
  g3.uniform1f(gu.D,D);g3.uniform1f(gu.tm,t%100);g3.uniform1f(gu.bt,Math.min(1,beat*zb));g3.uniform1f(gu.gk,gl);g3.uniform1f(gu.ca,.003*gl);
  g3.drawArrays(g3.TRIANGLES,0,3);
  x.drawImage(c3,0,0);wmk(th)}
function compose(t,dt,th){if(GLOK)return compose3d(t,dt,th);
  var cm=+$('cam').value,zb=+$('zm').value;
  x.fillStyle='#000';x.fillRect(0,0,W,H);
  var zoom=1+.06*beat*zb,tilt=cm*(.3+.12*Math.sin(t*.7)),rot=cm*.045*Math.sin(t*.45),sk=cm*.1*Math.sin(t*.33+1),ax=H*.42;
  x.save();x.translate(W/2,ax);x.rotate(rot);x.scale(zoom,zoom);x.translate(-W/2,-ax);
  for(var y=0;y<H;y+=4){var p=(y-ax)/H,k=1+tilt*p,gx=gl>0&&((y>>5)*7+Math.floor(t*30))%6==0?((y>>5)%2?1:-1)*gl*50:0;x.drawImage(sc,0,y,W,4,W/2-W*k/2+sk*p*W+gx,y,W*k,5)}
  x.restore();
  m.clearRect(0,0,sm.width,sm.height);m.drawImage(cv,0,0,sm.width,sm.height);
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.7;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(sm,0,0,W,H);x.restore();
  var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(.28,'rgba(0,0,0,0)');g.addColorStop(.8,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.8)');x.fillStyle=g;x.fillRect(0,0,W,H);
  var v=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.65)');x.fillStyle=v;x.fillRect(0,0,W,H);
  chrome(th,x);
  var wm=$('wm').value;if(wm){x.font='600 34px '+FONT;x.fillStyle='rgba(255,255,255,.35)';x.textAlign='right';x.fillText(wm,W-40,H-(th.st=='v'?100:50));x.textAlign='left'}}
function loop(now){
  if(!run)return;requestAnimationFrame(loop);
  var dt=Math.min(.05,(now-last)/1000);last=now;
  var t=audio?audio.currentTime:(now-t0)/1000;
  if(an){an.getByteFrequencyData(adat);var b=0;for(var i=1;i<7;i++)b+=adat[i];b/=6;if(b>bavg*1.2&&b>90)beat=1;bavg+=(b-bavg)*.08}
  else{var bp=+$('bpm').value||90;beat=Math.pow(1-((t*bp/60)%1),3)}
  beat*=an?.9:1;
  scene(t+OFS,dt,BG);compose(t+OFS,dt,BG);
  if(t>=dur+.8||(audio&&audio.ended)){if(recOn)stopRec();else restart()}}
function restart(){cur=0;camX=60;t0=performance.now();if(audio){audio.currentTime=0;var pp=audio.play();if(pp&&pp.catch)pp.catch(function(){})}}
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
function cfg(){
  LGK=$('lg').value;LG=LANGS[LGK];FN=$('fn').value.trim()||('main.'+LG[1]);BG=BGS[$('bgs').value];STY=$('sty').value;
  MODE=$('mode').value;CD=+$('cd').value;STR=$('str').checked&&MODE!='p';GL=$('fxg').checked;EMO=$('emo').checked;LN=$('lnum').checked||BG.st=='n';
  Object.assign(PAL,BASEP,PALS[$('th').value]);EMC={};
  $('emoc').value.split(',').forEach(function(p){var q=p.split('=');if(q.length==2&&q[0].trim()&&q[1].trim())EMC[q[0].trim().toLowerCase()]=q[1].trim()})}
function start(){
  if(!$('ly').value.trim()){$('terr').textContent='Isi liriknya dulu.';return}$('terr').textContent='';
  cfg();try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}
  loadAudio(function(){L=build($('ly').value,.6,dur);document.body.classList.add('play');run=true;cur=0;camX=60;OFS=0;t0=performance.now();last=t0;if(audio)audio.play();requestAnimationFrame(loop)})}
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
function stopRec(){recOn=false;if(rec&&rec.state!='inactive'){try{rec.stop()}catch(e){}}}
function pickMime(fps){
  var v=fps>=60?'avc1.64002A':'avc1.640028';
  var c=['video/mp4;codecs='+v+',mp4a.40.2','video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
  return c.filter(function(q){return MediaRecorder.isTypeSupported(q)})[0]||''}
function wlOn(){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wl=l}).catch(function(){})}catch(e){}}
function wlOff(){try{if(wl){wl.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',function(){if(recOn&&document.hidden)recHid=true});
function startRec(){
  if(!window.MediaRecorder){msg('Browser ini nggak support MediaRecorder');return}
  if(recOn)return;
  var fps=$('fps').value=='hd60'?60:30,hasAu=!!(audio&&dest);
  var rdy=hasAu?actx.resume():Promise.resolve();
  rdy.catch(function(){}).then(function(){
    if(hasAu&&actx.state!='running'){msg('Suara diblokir browser. Tap layar sekali lalu klik rekam lagi.');return}
    var st=cv.captureStream(fps);
    if(hasAu)dest.stream.getAudioTracks().forEach(function(a){st.addTrack(a)});
    var mt=pickMime(fps),opt={videoBitsPerSecond:fps>=60?12e6:8e6,audioBitsPerSecond:192000};
    if(mt)opt.mimeType=mt;
    chunks=[];recCancel=false;recHid=false;recErr='';
    try{rec=new MediaRecorder(st,opt)}catch(e){msg('Gagal bikin recorder: '+e.message);return}
    rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
    rec.onerror=function(e){recErr=(e.error&&(e.error.name+' '+(e.error.message||'')))||'error encoder';stopRec()};
    rec.onstop=function(){
      wlOff();recOn=false;
      if(recCancel){msg('');return}
      var el=(performance.now()-recT0)/1000,mime=rec.mimeType||mt||'video/webm',ext=mime.indexOf('mp4')>-1?'mp4':'webm';
      var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(chunks,{type:mime}));a.download='code-lyric.'+ext;a.click();
      var info='Selesai: '+el.toFixed(1)+' dtk, .'+ext+(hasAu?'':', TANPA suara (pilih file audio dulu)');
      if(recErr||el<dur-1)info+='. Rekaman kepotong'+(recErr?' ('+recErr+')':'')+', coba 30 fps dan tutup app lain';
      else if(recHid)info+='. Layar sempat pindah app/tab, cek hasilnya';
      msg(info);setTimeout(function(){msg('')},9000)};
    recOn=true;recT0=performance.now();restart();rec.start(1000);wlOn();
    msg('Merekam'+(hasAu?'':' (tanpa audio)')+'... jangan pindah app sampai selesai')})}
GLOK=initGL();
var ENV=null,rendering=false;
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
function renderMp4(){msg('Menyiapkan render...');renderCore().catch(function(e){rendering=false;setSS(1);msg('Render error: '+(e&&e.message||e));if(!run){run=true;last=performance.now();t0=last;requestAnimationFrame(loop)}})}
async function renderCore(){
  if(rendering){msg('Render masih jalan...');return}
  if(recOn||!run)return;
  if(!window.Mp4Muxer||!window.VideoEncoder||!window.VideoFrame){msg('Render MP4 belum didukung browser ini, pakai Rekam live (pakai Chrome).');return}
  var q=$('fps').value,f=$('au').files[0],pcm=null,ch=0,sr=0,ac='aac',err=null,FPS=30,VW=1080,VH=1920,BR=12e6,CD='avc1.640032',N=0;
  try{
    if(f){var AC=window.AudioContext||window.webkitAudioContext,dc=new AC({sampleRate:48000});pcm=await dc.decodeAudioData(await f.arrayBuffer());ch=Math.min(2,pcm.numberOfChannels);sr=pcm.sampleRate;
      var sa=await AudioEncoder.isConfigSupported({codec:'mp4a.40.2',sampleRate:sr,numberOfChannels:ch,bitrate:128000});
      if(!sa.supported){var so=await AudioEncoder.isConfigSupported({codec:'opus',sampleRate:sr,numberOfChannels:ch,bitrate:128000});if(so.supported)ac='opus';else pcm=null}}
    var ld=q=='hd60'?[[1080,1920,60,18e6],[1080,1920,30,12e6],[720,1280,30,6e6]]:q=='sd30'?[[720,1280,30,6e6]]:[[1080,1920,30,12e6],[720,1280,30,6e6]],ok=false;
    for(var li=0;li<ld.length&&!ok;li++){var tt=ld[li],cdc=tt[0]>1280?'avc1.640032':'avc1.64001f',sv=await VideoEncoder.isConfigSupported({codec:cdc,width:tt[0],height:tt[1],bitrate:tt[3],framerate:tt[2]});if(sv.supported){ok=true;VW=tt[0];VH=tt[1];FPS=tt[2];BR=tt[3];CD=cdc}}
    if(!ok){msg('Encoder video nggak tersedia di perangkat ini. Pakai Rekam live.');return}
    N=Math.ceil((dur+.5)*FPS);ENV=pcm?analyze(pcm,FPS,N):null;
  }catch(e){msg('Gagal siapin render ('+(e&&e.message||e)+'). Pakai Rekam live.');return}
  var mo={target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:VW,height:VH},fastStart:'in-memory'};if(pcm)mo.audio={codec:ac,numberOfChannels:ch,sampleRate:sr};
  var mx=new Mp4Muxer.Muxer(mo),ve=new VideoEncoder({output:function(c,m){mx.addVideoChunk(c,m)},error:function(e){err=e}});
  ve.configure({codec:CD,width:VW,height:VH,bitrate:BR,framerate:FPS});
  var ae=null;if(pcm){ae=new AudioEncoder({output:function(c,m){mx.addAudioChunk(c,m)},error:function(e){err=e}});ae.configure({codec:ac=='aac'?'mp4a.40.2':'opus',sampleRate:sr,numberOfChannels:ch,bitrate:128000})}
  rendering=true;run=false;if(audio)audio.pause();
  if(GLOK)setSS(VW>1000?1.5:1);
  var oc=null,ox=null;if(VW!=W){oc=document.createElement('canvas');oc.width=VW;oc.height=VH;ox=oc.getContext('2d');ox.imageSmoothingQuality='high'}
  cur=0;camX=60;CS.lz=0;CS.y=0;CS.p=0;CS.r=0;CS.w=0;CS.tx=W*.4;CS.ty=H*.42;gl=0;
  var bp=+$('bpm').value||90,okr=true;
  try{
    if(pcm){var tot=Math.min(pcm.length,Math.floor((dur+.5)*sr));for(var s0=0;s0<tot;s0+=sr){var n=Math.min(sr,tot-s0),buf=new Float32Array(n*ch);for(var c=0;c<ch;c++)buf.set(pcm.getChannelData(c).subarray(s0,s0+n),c*n);var ad=new AudioData({format:'f32-planar',sampleRate:sr,numberOfFrames:n,numberOfChannels:ch,timestamp:Math.round(s0/sr*1e6),data:buf});ae.encode(ad);ad.close()}}
    for(var k=0;k<N&&!err;k++){
      var t=k/FPS;beat=ENV?Math.min(1,ENV.kick[Math.min(ENV.n-1,k)]*.9):Math.pow(1-((t*bp/60)%1),3);
      scene(t+OFS,1/FPS,BG);compose(t+OFS,1/FPS,BG);
      if(ox)ox.drawImage(cv,0,0,VW,VH);
      var vf=new VideoFrame(oc||cv,{timestamp:Math.round(k*1e6/FPS),duration:Math.round(1e6/FPS)});
      ve.encode(vf,{keyFrame:k%(FPS*2)==0});vf.close();
      while(ve.encodeQueueSize>8)await wait(5);
      if(k%10==0){msg('Merender '+Math.round(k/N*100)+'% ('+VW+'x'+VH+', '+FPS+' fps). Jangan tutup atau pindah layar.');await wait(0)}}
    await ve.flush();if(ae)await ae.flush();if(err)throw err;mx.finalize();
  }catch(e){okr=false;msg('Render gagal ('+(e&&e.message||e)+'). Coba kualitas 1080p 30 fps atau Rekam live.')}
  rendering=false;setSS(1);ENV=null;
  if(okr){saveBlob(new Blob([mx.target.buffer],{type:'video/mp4'}),'mp4');msg('Selesai, video MP4 '+VW+'x'+VH+' sudah diunduh.');setTimeout(function(){msg('')},7000)}
  cur=0;camX=60;run=true;last=performance.now();t0=last;if(audio){audio.currentTime=0;var pp=audio.play();if(pp&&pp.catch)pp.catch(function(){})}requestAnimationFrame(loop)}
$('go').onclick=start;
$('bk').onclick=function(){run=false;if(recOn){recCancel=true;stopRec()}recOn=false;if(audio)audio.pause();wlOff();document.body.classList.remove('play')};
$('rs').onclick=restart;
$('rec').onclick=renderMp4;$('rec2').onclick=startRec;
})();
