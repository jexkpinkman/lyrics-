(function(){
var $=function(i){return document.getElementById(i)};
var W=1080,H=1920,cv=$('c'),x=cv.getContext('2d');
var sc=document.createElement('canvas');sc.width=W;sc.height=H;var s=sc.getContext('2d');
var sm=document.createElement('canvas');sm.width=W/8;sm.height=H/8;var m=sm.getContext('2d');
var FONT='ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace',FS=96,LH=170,GUT=130;
var PAL={id:'#2bb8ff',fn:'#ff9f1c',p:'#f5c518',str:'#2ee6a6',arg:'#a98bff',kw:'#3b9cff',err:'#ff2d55',bad:'#ff2d55',cm:'#6b7a8c','':'#e8ecf1'};
var PALS={neon:{},hijau:{id:'#39ff7a',fn:'#b6ff3b',p:'#9be7a8',str:'#2ee6a6',arg:'#7cf0b0',kw:'#00d46a'},merah:{id:'#ff6b4a',fn:'#ffb03a',p:'#ffd27a',str:'#ff8fa3',arg:'#ff9f7a',kw:'#ff4d4d'},ungu:{id:'#c792ea',fn:'#ff9cf0',p:'#f5c518',str:'#82e0c8',arg:'#a98bff',kw:'#7c6cff'}};
var BASEP=Object.assign({},PAL);
var RED=/^(die|died|dies|dead|death|cry|cries|sin|sins|mistakes|tortured|crawl|sadness|sad|pain|kill|hurt|hate|blood|lonely|call|mati|sedih|luka|sakit|benci|tangis)$/;
var EM={sedih:'😢',sad:'😢',sadness:'😢',mati:'💀',die:'💀',died:'💀',dies:'💀',dead:'💀',death:'💀',malam:'🌙',night:'🌙',cry:'😭',cries:'😭',tangis:'😭',love:'❤️',cinta:'❤️',hujan:'🌧️',rain:'🌧️',dark:'🌑',gelap:'🌑',lonely:'🥀',alone:'🥀',sepi:'🥀',christmas:'🎄',blood:'🩸',darah:'🩸',fire:'🔥',api:'🔥',hate:'💢',benci:'💢',star:'⭐',bintang:'⭐',whisper:'🤫',kopi:'☕',heart:'💔',luka:'🩹',pain:'💔',sakit:'💔',hurt:'💔',sin:'😈',call:'📞'};
var LANGS={js:['JavaScript','js','// ','.','#f1e05a','node'],py:['Python','py','# ','.','#4b8bbe','python3'],java:['Java','java','// ','.','#b07219','java'],php:['PHP','php','// ','->','#8892bf','php'],rs:['Rust','rs','// ','::','#dea584','rustc'],lua:['Lua','lua','-- ','.','#51a0cf','lua'],sh:['Shell','sh','# ','.','#89e051','bash'],ts:['TypeScript','ts','// ','.','#3178c6','ts-node'],cpp:['C++','cpp','// ','::','#f34b7d','./a.out'],c:['C','c','// ','->','#a8b9cc','./a.out'],cs:['C#','cs','// ','.','#178600','dotnet run'],go:['Go','go','// ','.','#00add8','go run'],kt:['Kotlin','kt','// ','.','#a97bff','kotlin'],swift:['Swift','swift','// ','.','#f05138','swift'],rb:['Ruby','rb','# ','.','#cc342d','ruby'],dart:['Dart','dart','// ','.','#00b4ab','dart run']};
function B(st,bg,bar,ac,sb,tt,pr){return {st:st,bg:bg,bar:bar,ac:ac,sb:sb,tt:tt,pr:pr,hl:'rgba(255,255,255,.05)',ln:'rgba(255,255,255,.13)'}}
var BGS={black:B('c','#000','#0a0b0d'),vsc:B('v','#1e1e1e','#252526','#007acc','#007acc'),mono:B('v','#272822','#1e1f1c','#a6e22e','#3e3d32'),drac:B('v','#282a36','#21222c','#bd93f9','#6272a4'),nord:B('v','#2e3440','#3b4252','#88c0d0','#5e81ac'),tok:B('v','#1a1b26','#16161e','#7aa2f7','#3d59a1'),cat:B('v','#1e1e2e','#181825','#cba6f7','#6c7086'),one:B('v','#282c34','#21252b','#61afef','#2c313a'),gruv:B('v','#282828','#1d2021','#fabd2f','#504945'),ij:B('v','#2b2b2b','#3c3f41','#4a88c7','#3c3f41'),gh:B('c','#0d1117','#161b22'),term:B('t','#0c0c0c','#1f1f1f'),vps:B('p','#0b0f14','#161b22'),ps:B('t','#012456','#0b3a7a',0,0,'Windows PowerShell','PS C:\\Users\\jexk>'),termux:B('t','#000','#1a1a1a',0,0,'Termux','~ $'),retro:B('t','#001a00','#002a00',0,0,'tty1','user@retro:~$')};
var LX={js:{d:'const ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Error(',')'],p:['console.log(',')'],ar:['[',']'],fn:['function {n}() {','}']},ts:{d:'const ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Error(',')'],p:['console.log(',')'],ar:['[',']'],fn:['function {n}(): void {','}']},py:{d:'',a:' = ',s:'',i:['if ',': ',''],t:['raise Exception(',')'],p:['print(',')'],ar:['[',']'],fn:['def {n}():','']},java:{d:'var ',a:' = ',s:';',i:['if (',') ',''],t:['throw new RuntimeException(',')'],p:['System.out.println(',')'],ar:['List.of(',')'],fn:['void {n}() {','}']},cs:{d:'var ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Exception(',')'],p:['Console.WriteLine(',')'],ar:['new[] { ',' }'],fn:['void {n}() {','}']},go:{d:'',a:' := ',s:'',i:['if ',' { ',' }'],t:['panic(',')'],p:['fmt.Println(',')'],ar:['[]string{','}'],fn:['func {n}() {','}']},rs:{d:'let ',a:' = ',s:';',i:['if ',' { ',' }'],t:['panic!(',')'],p:['println!(',')'],ar:['vec![',']'],fn:['fn {n}() {','}']},kt:{d:'val ',a:' = ',s:'',i:['if (',') ',''],t:['throw Exception(',')'],p:['println(',')'],ar:['listOf(',')'],fn:['fun {n}() {','}']},swift:{d:'let ',a:' = ',s:'',i:['if ',' { ',' }'],t:['fatalError(',')'],p:['print(',')'],ar:['[',']'],fn:['func {n}() {','}']},rb:{d:'',a:' = ',s:'',i:['if ',' then ',' end'],t:['raise ',''],p:['puts ',''],ar:['[',']'],fn:['def {n}','end']},lua:{d:'local ',a:' = ',s:'',i:['if ',' then ',' end'],t:['error(',')'],p:['print(',')'],ar:['{','}'],fn:['function {n}()','end']},sh:{d:'',a:'=',s:'',i:['[ ',' ] && ',''],t:['exit 1 # ',''],p:['echo ',''],ar:['(',')'],fn:['{n}() {','}']},php:{d:'',a:' = ',s:';',i:['if (',') ',''],t:['throw new Exception(',')'],p:['echo ',''],ar:['[',']'],fn:['function {n}() {','}']},dart:{d:'final ',a:' = ',s:';',i:['if (',') ',''],t:['throw Exception(',')'],p:['print(',')'],ar:['[',']'],fn:['void {n}() {','}']},cpp:{d:'auto ',a:' = ',s:';',i:['if (',') ',''],t:['throw std::runtime_error(',')'],p:['std::cout << ',' << std::endl'],ar:['{','}'],fn:['void {n}() {','}']},c:{d:'int ',a:' = ',s:';',i:['if (',') ',''],t:['abort(',')'],p:['printf(',')'],ar:['{','}'],fn:['void {n}() {','}']}};
var CAMEL={js:1,ts:1,java:1,cs:1,kt:1,swift:1,dart:1,go:1,php:1};
var RES={};'if else elif for while do in is not and or as with class def fn func function let var val const new return throw try catch case switch break continue import from true false null none nil end then fun when match type use pass del global lambda yield async await self this super void int char long float double bool string static final public private package default enum struct union goto auto register extern typedef template except finally raise assert print echo unset list array'.split(' ').forEach(function(w){RES[w]=1});
var LGK='js',LG=LANGS.js,FN='jack.js',BG=BGS.vsc,STY='n',STR=true,GL=true,EMO=true,LN=false,EMC={},OFS=0,gl=0,CURLN=1,CURCOL=1;
var TAPS=null,L=[],dur=60,audio=null,actx=null,an=null,adat=null,dest=null,src=null,url=null,run=false,t0=0,last=0,cur=0,camX=60,beat=0,bavg=0,rec=null,chunks=[],recOn=false;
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
  var q=l,red=ws.filter(function(w){return RED.test(w)})[0],tp=red?4:(/\?\s*$/.test(l)?2:[0,1,3,2][i%4]);
  if(tp==0&&V.length){a(iv(V[V.length-1]),'id');a(LG[3],'p');a(sn(ws.slice(0,2)),'fn');a('(','p');str(q);a(')','p')}
  else if(tp==0||tp==1){var n=sn(ws.slice(0,2));a(X.d,'kw');a(iv(n),'id');a(X.a,'p');str(q);V.push(n);if(V.length>4)V.shift()}
  else if(tp==3){a(X.d,'kw');a(iv(sn([ws[0],'list'])),'id');a(X.a,'p');a(X.ar[0],'p');str(q);a(X.ar[1],'p')}
  else if(tp==2){a(X.p[0],'fn');str(q);a(X.p[1],'p')}
  else{a(X.i[0],'kw');a(iv(sn(['is',red])),'arg');a(X.i[1],'p');a(X.t[0],'kw');str(q);a(X.t[1],'p');a(X.i[2],'p')}
  if(X.s)a(X.s,'p');return T}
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
function emoOf(ws){var i,w;for(i=0;i<ws.length;i++)if(EMC[ws[i]])return EMC[ws[i]];for(i=0;i<ws.length;i++)if(EM[ws[i]])return EM[ws[i]];return ''}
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
function drawLine(o,y,al,t,active,full){
  var tt=o.d*.72,fr=(t-o.s)/tt,done=full||fr>=1,S,q=STY=='c'?.04:0,n=0;
  if(done)S=o.fin;else{while(n<o.st.length&&o.cum[n]<=fr+q)n++;S=n?replay(o,n):[]}
  var oldFont=s.font,fit=Math.min(1,(W-190)/Math.max(1,(o.n+o.ind*2)*FS*.60));
  s.font='600 '+Math.max(34,Math.floor(FS*fit))+'px '+FONT;
  var cw=s.measureText('M').width,X0=camX+(LN?GUT:0),c0=o.ind*2,i=0,j,cc,str,xx,a,fade=STY=='c'&&!done;
  while(i<S.length){
    j=i+1;if(!fade)while(j<S.length&&S[j].col==S[i].col)j++;
    str=S.slice(i,j).map(function(z){return z.ch}).join('');cc=PAL[S[i].col]||PAL[''];xx=X0+(c0+i)*cw;
    a=al*(fade?Math.max(0,Math.min(1,(fr+q-o.cum[i])/.08)):1);
    if(active&&gl>0){s.globalAlpha=a*.55;s.fillStyle=PAL.err;s.fillText(str,xx-10*gl,y);s.fillStyle='#35d6ff';s.fillText(str,xx+10*gl,y)}
    s.globalAlpha=a;s.fillStyle=cc;if(active){s.shadowColor=cc;s.shadowBlur=28}
    s.fillText(str,xx,y);s.shadowBlur=0;
    if(S[i].col=='err'){s.strokeStyle=PAL.err;s.lineWidth=5;s.beginPath();var yy=y+FS*.5,w=str.length*cw,jj;s.moveTo(xx,yy);for(jj=0;jj<w;jj+=14)s.lineTo(xx+jj+7,yy+(jj/14%2?0:8));s.stroke()}
    i=j}
  s.globalAlpha=1;
  var ex=X0+(c0+S.length)*cw;
  if(o.emo&&t>=o.s+tt){var pp=Math.min(1,(t-o.s-tt)/.25),f0=s.font;s.globalAlpha=al*pp;s.font=Math.round(FS*(.5+.5*pp))+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';s.fillText(o.emo,ex+cw,y);s.font=f0;s.globalAlpha=1}
  s.font=oldFont;return {typed:S.length,col:c0+S.length,cw:cw,end:c0+S.length,done:done,fit:fit}}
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
    var camTarget=info.fit<.999?60:Math.min(70,W*.6-info.col*info.cw-gx);camX+=(camTarget-camX)*Math.min(1,dt*7);
    var cx=camX+gx+info.col*info.cw,typing=!done&&t>=o2.s,on=typing||Math.floor(t*2.2)%2==0;
    if(on){var hc=['#ffd24a','#ff7aa8','#7cf0ff','#9dff8a'][Math.floor(t*1.5)%4];s.fillStyle=hc;s.shadowColor=hc;s.shadowBlur=36;s.fillRect(cx+4,cy-FS*.58,12,FS*1.16);s.shadowBlur=0}
    if(done&&o2.red){var bx=camX+gx+info.end*info.cw+cw*.8+(o2.emo?FS*1.2:0),bw=(o2.red.length+3)*cw*.42+60;s.fillStyle='rgba(255,45,85,.22)';s.strokeStyle=PAL.err;s.lineWidth=3;s.beginPath();s.roundRect?s.roundRect(bx,cy-38,bw,76,10):s.rect(bx,cy-38,bw,76);s.fill();s.stroke();s.fillStyle='#ff6a86';s.font='600 40px '+FONT;s.fillText('\u2298 '+o2.red,bx+20,cy+2);s.font='600 '+FS+'px '+FONT}}}
function chrome(th){
  var st=th.st;x.save();x.textBaseline='middle';x.textAlign='left';
  if(st=='v'){x.fillStyle=th.bar;x.fillRect(0,0,W,100);x.fillStyle=th.bg;x.fillRect(0,12,Math.max(420,FN.length*22+120),88);x.fillStyle=th.ac;x.fillRect(0,12,Math.max(420,FN.length*22+120),5);
    x.fillStyle=LG[4];x.beginPath();x.arc(44,58,12,0,7);x.fill();x.fillStyle='#d4d4d4';x.font='500 36px '+FONT;x.fillText(FN,72,58);
    x.fillStyle=th.sb;x.fillRect(0,H-72,W,72);x.fillStyle='#fff';x.font='500 30px '+FONT;x.fillText('main   0 errors',24,H-36);x.textAlign='right';x.fillText('Ln '+CURLN+', Col '+CURCOL+'   '+LG[0],W-24,H-36)}
  else if(st=='t'||st=='p'){x.fillStyle=th.bar;x.fillRect(0,0,W,96);['#ff5f56','#ffbd2e','#27c93f'].forEach(function(c,i){x.fillStyle=c;x.beginPath();x.arc(48+i*44,48,13,0,7);x.fill()});
    x.fillStyle='#c8ccd2';x.font='500 32px '+FONT;x.textAlign='center';x.fillText(th.tt||(st=='p'?'root@vps: ~':'user@host: ~'),W/2,48);
    x.textAlign='left';x.fillStyle='#8fe388';x.font='600 38px '+FONT;x.fillText((th.pr||(st=='p'?'root@vps:~#':'$'))+' '+LG[5]+' '+FN,28,150)}
  x.restore()}
function compose(t,dt,th){
  var cm=+$('cam').value,zb=+$('zm').value,ax=H*.42;
  var driftX=(Math.sin(t*.19)*34+Math.sin(t*.071)*22)*cm;
  var driftY=(Math.cos(t*.16)*24+Math.sin(t*.09)*14)*cm;
  var roll=cm*(.012*Math.sin(t*.13)+.005*Math.sin(t*.31));
  var zoom=1.035+.018*Math.sin(t*.11)+.045*beat*zb;
  x.fillStyle='#020306';x.fillRect(0,0,W,H);

  var bg=x.createRadialGradient(W*.5,H*.48,80,W*.5,H*.48,H*.82);
  bg.addColorStop(0,'#11151c');bg.addColorStop(.55,'#05070b');bg.addColorStop(1,'#000');
  x.fillStyle=bg;x.fillRect(0,0,W,H);

  function panel(sy,sh,dx,dy,dw,dh,angle,alpha,blur,shear){
    x.save();x.translate(dx+dw/2+driftX*.75,dy+dh/2+driftY*.7);
    x.rotate(angle+roll*.45);x.transform(1,shear*cm,-shear*.42*cm,1,0,0);
    x.globalAlpha=alpha;x.globalCompositeOperation='screen';
    if(blur)x.filter='blur('+blur+'px)';
    x.drawImage(sc,0,sy,W,sh,-dw/2,-dh/2,dw,dh);
    x.restore();x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='source-over';
  }

  /* Background code panes: enlarged, tilted and deliberately out of focus. */
  panel(Math.max(0,ax-LH*1.75),LH*3.25,-245,55,1570,720,-.145,.36,4,.075);
  panel(Math.min(H-LH*3.2,ax-LH*.15),LH*3.2,-205,1190,1510,690,.115,.30,3,.065);
  panel(Math.max(0,ax-LH*2.8),LH*2.5,570,690,920,470,.19,.15,7,.10);

  /* Main editor floats above the background with a slow camera move. */
  x.save();x.translate(W/2+driftX*.28,H/2+driftY*.28);x.rotate(roll);
  x.transform(1,.025*cm,-.035*cm,1,0,0);x.scale(zoom,zoom);
  x.globalAlpha=.86;x.globalCompositeOperation='screen';
  x.drawImage(sc,-W/2,-H/2,W,H);x.restore();

  /* Close-up of the active lyric line, acting as the foreground camera pass. */
  x.save();x.translate(W/2+driftX*.55,H*.43+driftY*.55);
  x.rotate(-.018*Math.sin(t*.17)*cm);x.transform(1,.035*cm,-.025*cm,1,0,0);
  x.globalCompositeOperation='screen';x.globalAlpha=.74;
  x.drawImage(sc,0,Math.max(0,ax-LH*1.15),W,Math.min(H, LH*2.45),-W*.10,-285,W*1.20,570);
  x.globalCompositeOperation='lighter';x.globalAlpha=.16;x.filter='blur(13px)';
  x.drawImage(sc,0,Math.max(0,ax-LH*1.15),W,Math.min(H,LH*2.45),-W*.10,-285,W*1.20,570);
  x.restore();x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='source-over';

  var g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'rgba(0,0,0,.76)');g.addColorStop(.22,'rgba(0,0,0,.05)');
  g.addColorStop(.78,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(0,0,0,.78)');
  x.fillStyle=g;x.fillRect(0,0,W,H);
  var v=x.createRadialGradient(W/2,H/2,H*.28,W/2,H/2,H*.78);
  v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.62)');
  x.fillStyle=v;x.fillRect(0,0,W,H);
  chrome(th);
  var wm=$('wm').value;
  if(wm){x.font='600 34px '+FONT;x.fillStyle='rgba(255,255,255,.35)';x.textAlign='right';x.fillText(wm,W-40,H-(th.st=='v'?100:50));x.textAlign='left'}
}
function loop(now){
  if(!run)return;requestAnimationFrame(loop);
  var dt=Math.min(.05,(now-last)/1000);last=now;
  var t=audio?audio.currentTime:(now-t0)/1000;
  if(recOn&&now-recLastMsg>900){recLastMsg=now;msg('Render '+Math.min(99,Math.floor(t/Math.max(1,dur)*100))+'% — jangan pindah aplikasi');}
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
  STR=$('str').checked;GL=$('fxg').checked;EMO=$('emo').checked;LN=$('lnum').checked;
  Object.assign(PAL,BASEP,PALS[$('th').value]);EMC={};
  $('emoc').value.split(',').forEach(function(p){var q=p.split('=');if(q.length==2&&q[0].trim()&&q[1].trim())EMC[q[0].trim().toLowerCase()]=q[1].trim()})}
function start(){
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
var recCancel=false,recHid=false,recT0=0,recErr='',recLastMsg=0,wl=null;
function stopRec(){recOn=false;if(rec&&rec.state!='inactive'){try{rec.stop()}catch(e){}}}
function pickMime(fps){
  var c=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4',
    'video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
  return c.filter(function(q){return MediaRecorder.isTypeSupported(q)})[0]||''}

function wlOn(){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wl=l}).catch(function(){})}catch(e){}}
function wlOff(){try{if(wl){wl.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',function(){if(recOn&&document.hidden)recHid=true});
function startRec(){
  if(!window.MediaRecorder){msg('Browser ini nggak support MediaRecorder');return}
  if(recOn)return;
  var fps=+$('fps').value,hasAu=!!(audio&&dest);
  var rdy=hasAu?actx.resume():Promise.resolve();
  rdy.catch(function(){}).then(function(){
    if(hasAu&&actx.state!='running'){msg('Suara diblokir browser. Tap layar sekali lalu klik rekam lagi.');return}
    var st=cv.captureStream(fps);
    if(hasAu)dest.stream.getAudioTracks().forEach(function(a){st.addTrack(a)});
    var mt=pickMime(fps),opt={videoBitsPerSecond:fps>=60?10e6:6e6,audioBitsPerSecond:160000};
    if(mt)opt.mimeType=mt;
    chunks=[];recCancel=false;recHid=false;recErr='';
    try{rec=new MediaRecorder(st,opt)}catch(e){msg('Gagal bikin recorder: '+e.message);return}
    rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
    rec.onerror=function(e){recErr=(e.error&&(e.error.name+' '+(e.error.message||'')))||'error encoder';stopRec()};
    rec.onstop=function(){
      wlOff();recOn=false;
      if(recCancel){msg('');return}
      var el=(performance.now()-recT0)/1000,mime=rec.mimeType||mt||'video/webm',ext=mime.indexOf('mp4')>-1?'mp4':'webm';
      if(!chunks.length){msg('Render gagal: browser tidak mengirim data video. Coba 30 fps dan jangan pindah aplikasi.');return}
      var blob=new Blob(chunks,{type:mime}),a=document.createElement('a'),outUrl=URL.createObjectURL(blob);a.href=outUrl;a.download='code-lyric.'+ext;a.click();setTimeout(function(){URL.revokeObjectURL(outUrl)},60000);
      var info='Selesai: '+el.toFixed(1)+' dtk, .'+ext+(hasAu?'':', TANPA suara (pilih file audio dulu)');
      if(recErr||el<dur-1)info+='. Rekaman kepotong'+(recErr?' ('+recErr+')':'')+', coba 30 fps dan tutup app lain';
      else if(recHid)info+='. Layar sempat pindah app/tab, cek hasilnya';
      msg(info);setTimeout(function(){msg('')},9000)};
    recOn=true;recT0=performance.now();recLastMsg=0;rec.start();restart();wlOn();
    msg('Merekam'+(hasAu?'':' (tanpa audio)')+'... jangan pindah app sampai selesai')})}
$('go').onclick=start;
$('bk').onclick=function(){run=false;if(recOn){recCancel=true;stopRec()}recOn=false;if(audio)audio.pause();wlOff();document.body.classList.remove('play')};
$('rs').onclick=restart;
$('rec').onclick=startRec;
})();
