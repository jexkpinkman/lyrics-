(function(){
var $=function(i){return document.getElementById(i)};
var W=1080,H=1920,cv=$('c'),x=cv.getContext('2d');
var sc=document.createElement('canvas');sc.width=W;sc.height=H;var s=sc.getContext('2d');
var sm=document.createElement('canvas');sm.width=W/6;sm.height=H/6;var m=sm.getContext('2d');
var FONT='ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace',FS=94,LH=164,GUT=135;
var PAL={id:'#ff9f1c',fn:'#2bb8ff',p:'#f5c518',str:'#ff5c5c',arg:'#2ee6a6',kw:'#b97aff',err:'#ff2d55',bad:'#ff2d55',cm:'#6b7a8c','':'#e8ecf1'};
var PALS={
  neon:{},
  hijau:{id:'#39ff7a',fn:'#b6ff3b',p:'#9be7a8',str:'#2ee6a6',arg:'#7cf0b0',kw:'#00d46a'},
  merah:{id:'#ff6b4a',fn:'#ffb03a',p:'#ffd27a',str:'#ff8fa3',arg:'#ff9f7a',kw:'#ff4d4d'},
  ungu:{id:'#c792ea',fn:'#ff9cf0',p:'#f5c518',str:'#82e0c8',arg:'#a98bff',kw:'#7c6cff'}
};
var BASEP=Object.assign({},PAL);
var RED=/^(die|died|dies|dead|death|cry|cries|sin|sins|mistakes|tortured|crawl|sadness|sad|pain|kill|hurt|hate|blood|lonely|call|declined|slow|leak|mati|sedih|luka|sakit|benci|tangis)$/;
var EM={sedih:'😢',sad:'😢',sadness:'😢',mati:'💀',die:'💀',died:'💀',dies:'💀',dead:'💀',death:'💀',malam:'🌙',night:'🌙',cry:'😭',cries:'😭',tangis:'😭',love:'❤️',cinta:'❤️',hujan:'🌧️',rain:'🌧️',dark:'🌑',gelap:'🌑',lonely:'🥀',alone:'🥀',sepi:'🥀',christmas:'🎄',blood:'🩸',darah:'🩸',fire:'🔥',api:'🔥',hate:'💢',benci:'💢',star:'⭐',bintang:'⭐',whisper:'🤫',kopi:'☕',heart:'💔',luka:'🩹',pain:'💔',sakit:'💔',hurt:'💔',sin:'😈',call:'📞'};
var LANGS={js:['JavaScript','js','// ','.','#f1e05a','node'],py:['Python','py','# ','.','#4b8bbe','python3'],java:['Java','java','// ','.','#b07219','java'],php:['PHP','php','// ','->','#8892bf','php'],rs:['Rust','rs','// ','::','#dea584','rustc'],lua:['Lua','lua','-- ','.','#51a0cf','lua'],sh:['Shell','sh','# ','.','#89e051','bash'],ts:['TypeScript','ts','// ','.','#3178c6','npx tsx'],cpp:['C++','cpp','// ','::','#f34b7d','./a.out'],c:['C','c','// ','->','#a8b9cc','./a.out'],cs:['C#','cs','// ','.','#178600','dotnet run'],go:['Go','go','// ','.','#00add8','go run'],kt:['Kotlin','kt','// ','.','#a97bff','kotlin'],swift:['Swift','swift','// ','.','#f05138','swift'],rb:['Ruby','rb','# ','.','#cc342d','ruby'],dart:['Dart','dart','// ','.','#00b4ab','dart run']};
function B(st,bg,bar,ac,sb,tt,pr){return {st:st,bg:bg,bar:bar,ac:ac,sb:sb,tt:tt,pr:pr,hl:'rgba(255,255,255,.06)',ln:'rgba(255,255,255,.15)'}}
var BGS={black:B('c','#000','#0a0b0d'),vsc:B('v','#0b0d12','#13161f','#007acc','#007acc'),mono:B('v','#1a1b16','#141510','#a6e22e','#3e3d32'),drac:B('v','#191a21','#13141a','#bd93f9','#6272a4'),nord:B('v','#1d2129','#161920','#88c0d0','#5e81ac'),tok:B('v','#11121a','#0c0d14','#7aa2f7','#3d59a1'),cat:B('v','#141420','#0e0e18','#cba6f7','#6c7086'),one:B('v','#181a1f','#121418','#61afef','#2c313a'),gruv:B('v','#1a1a1a','#121314','#fabd2f','#504945'),ij:B('v','#1c1c1c','#2b2d30','#4a88c7','#3c3f41'),gh:B('c','#080b10','#12161f'),term:B('t','#050505','#141414'),vps:B('p','#070a0e','#12161f'),ps:B('t','#011838','#082957',0,0,'Windows PowerShell','PS C:\\Users\\dev>'),termux:B('t','#000','#141414',0,0,'Termux','~ $'),retro:B('t','#001200','#002200',0,0,'tty1','user@retro:~$')};
var LX={
  js:{d:'const ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Error(',')'],p:['console.log(',')'],ar:['[',']'],fn:['export function {n}() {','}']},
  ts:{d:'const ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Error(',')'],p:['console.log(',')'],ar:['[',']'],fn:['export function {n}() {','}']},
  py:{d:'',a:' = ',s:'',i:['if ',': ',''],t:['raise Exception(',')'],p:['print(',')'],ar:['[',']'],fn:['def {n}():','']},
  java:{d:'var ',a:' = ',s:';',i:['if (',') ',''],t:['throw new RuntimeException(',')'],p:['System.out.println(',')'],ar:['List.of(',')'],fn:['public void {n}() {','}']},
  cs:{d:'var ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Exception(',')'],p:['Console.WriteLine(',')'],ar:['new[] { ',' }'],fn:['public void {n}() {','}']},
  go:{d:'',a:' := ',s:'',i:['if ',' { ',' }'],t:['panic(',')'],p:['fmt.Println(',')'],ar:['[]string{','}'],fn:['func {n}() {','}']},
  rs:{d:'let ',a:' = ',s:';',i:['if ',' { ',' }'],t:['panic!(',')'],p:['println!(',')'],ar:['vec![',']'],fn:['pub fn {n}() {','}']},
  kt:{d:'val ',a:' = ',s:'',i:['if (',') ',''],t:['throw Exception(',')'],p:['println(',')'],ar:['listOf(',')'],fn:['fun {n}() {','}']},
  swift:{d:'let ',a:' = ',s:'',i:['if ',' { ',' }'],t:['fatalError(',')'],p:['print(',')'],ar:['[',']'],fn:['func {n}() {','}']},
  rb:{d:'',a:' = ',s:'',i:['if ',' then ',' end'],t:['raise ',''],p:['puts ',''],ar:['[',']'],fn:['def {n}','end']},
  lua:{d:'local ',a:' = ',s:'',i:['if ',' then ',' end'],t:['error(',')'],p:['print(',')'],ar:['{','}'],fn:['function {n}()','end']},
  sh:{d:'',a:'=',s:'',i:['[ ',' ] && ',''],t:['exit 1 # ',''],p:['echo ',''],ar:['(',')'],fn:['{n}() {','}']},
  php:{d:'',a:' = ',s:';',i:['if (',') ',''],t:['throw new Exception(',')'],p:['echo ',''],ar:['[',']'],fn:['function {n}() {','}']},
  dart:{d:'final ',a:' = ',s:';',i:['if (',') ',''],t:['throw Exception(',')'],p:['print(',')'],ar:['[',']'],fn:['void {n}() {','}']},
  cpp:{d:'auto ',a:' = ',s:';',i:['if (',') ',''],t:['throw std::runtime_error(',')'],p:['std::cout << ',' << std::endl'],ar:['{','}'],fn:['void {n}() {','}']},
  c:{d:'auto ',a:' = ',s:';',i:['if (',') ',''],t:['abort(',')'],p:['printf(',')'],ar:['{','}'],fn:['void {n}() {','}']}
};
var CAMEL={js:1,ts:1,java:1,cs:1,kt:1,swift:1,dart:1,go:1,php:1};
var RES={};'if else elif for while do in is not and or as with class def fn func function let var val const new return throw try catch case switch break continue import from true false null none nil end then fun when match type use pass del global lambda yield async await self this super void int char long float double bool string static final public private package default enum struct union goto auto register extern typedef template except finally raise assert print echo unset list array'.split(' ').forEach(function(w){RES[w]=1});

var LGK='ts',LG=LANGS.ts,FN='riandotnet.ts',BG=BGS.vsc,STY='n',LMODE='hybrid',STR=true,GL=true,EMO=false,LN=true,REFL=true,EMC={},OFS=0,gl=0,CURLN=1,CURCOL=1;
var TAPS=null,L=[],dur=60,audio=null,actx=null,an=null,adat=null,dest=null,src=null,url=null,run=false,t0=0,last=0,cur=0,camX=110,camY=0,camScale=1,camTilt=0,camRot=0,camSkew=0,beat=0,bavg=0,rec=null,chunks=[],recOn=false;
var audioEl=null;

function nm(w){
  w=w.filter(Boolean);
  if(!w.length)return 'x';
  if(CAMEL[LGK]){
    return w[0].toLowerCase()+w.slice(1).map(function(q){return q.charAt(0).toUpperCase()+q.slice(1).toLowerCase()}).join('');
  }
  return w.map(function(q){return q.toLowerCase()}).join('_');
}
function sn(w){var q=nm(w);return RES[q.toLowerCase()]?nm(['my'].concat(w)):q}
function iv(q){return (LGK=='php'?'$':'')+q}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function nb(c,r){var rows='qwertyuiop asdfghjkl zxcvbnm',i=rows.indexOf(c.toLowerCase()),d=r()<.5?-1:1,n=rows[i+d];return n&&n!=' '?n:'asdfghjkl'[Math.floor(r()*9)]}

// Ambil kata-kata dengan dukungan tanda petik (don't -> dont) agar lirik tidak terpotong aneh
function words(l){
  var clean=l.replace(/['’]/g,'');
  return clean.match(/[\p{L}\p{N}]+/gu)||[];
}

// Konverter lirik menjadi baris kode UTUH (semua kata lirik masuk 100%, tidak ada yang dibuang)
function tok(l,i,r,V){
  var X=LX[LGK],T=[];
  function a(t,k){T.push([t,k])}
  if(l[0]=='(' && l[l.length-1]==')'){a(LG[2],'kw');a(l.slice(1,-1),'cm');return T}
  var ws=words(l);
  if(!ws.length){a(LG[2]+l,'cm');return T}
  function str(t){a('"','str');a(t,'str');a('"','str')}
  var q=l.replace(/"/g,"'");
  var red=ws.filter(function(w){return RED.test(w.toLowerCase())})[0];

  // Mode Literal: semua lirik ditulis lengkap dalam string pemanggilan/deklarasi
  if(LMODE=='literal'){
    var tp=red?3:(i%3);
    if(tp==0){
      var varName=sn(ws.slice(0,2));
      a(X.d,'kw');a(iv(varName),'id');a(X.a,'p');str(q);
    }else if(tp==1){
      a(X.p[0],'fn');str(q);a(X.p[1],'p');
    }else{
      a(X.i[0],'kw');a(iv(sn(['check',ws[0]])),'arg');a(X.i[1],'p');a(X.t[0],'kw');str(q);a(X.t[1],'p');a(X.i[2],'p');
    }
    if(X.s)a(X.s,'p');
    return T;
  }

  // Mode Hybrid Cinematic (seperti video referensi: objek.method(argumen) dengan SEMUA kata lirik masuk!)
  var dot=LG[3];
  if(ws.length===1){
    a(iv(sn(ws)),'fn');a('()','p');
  }else if(ws.length===2){
    a(iv(sn([ws[0]])),'id');a(dot,'p');a(sn([ws[1]]),'fn');a('()','p');
  }else if(ws.length===3){
    a(iv(sn([ws[0]])),'id');a(dot,'p');a(sn([ws[1]]),'fn');a('(','p');
    if(red && RED.test(ws[2].toLowerCase())) str(ws[2]);
    else a(sn([ws[2]]),'arg');
    a(')','p');
  }else if(ws.length<=5){
    // Contoh: "just one ticket out of your heavy gaze" -> bagi proporsional semua kata masuk
    var mid=Math.ceil(ws.length/2);
    a(iv(sn([ws[0]])),'id');a(dot,'p');a(sn(ws.slice(1,mid)),'fn');a('(','p');
    a(sn(ws.slice(mid)),'arg');a(')','p');
  }else{
    // Baris panjang (6+ kata): pecah menjadi chained method call agar SEMUA kata tampil tanpa terpotong!
    // Contoh: "i want one ticket off of your carousel" -> i.want(oneTicket).offOf(yourCarousel);
    var p1=Math.max(2,Math.floor(ws.length*0.45));
    var p2=Math.max(p1+1,Math.floor(ws.length*0.72));
    a(iv(sn([ws[0]])),'id');
    a(dot,'p');
    a(sn([ws[1]]),'fn');
    a('(','p');
    a(sn(ws.slice(2,p1)),'arg');
    a(')','p');
    a(dot,'p');
    a(sn(ws.slice(p1,p2)),'fn');
    a('(','p');
    a(sn(ws.slice(p2)),'arg');
    a(')','p');
  }
  if(X.s)a(X.s,'p');
  return T;
}

function flat(T){
  var F=[],C=[];
  T.forEach(function(t){
    var st=F.length,i,mm,re=/[\p{L}\p{N}]+/gu;
    for(i=0;i<t[0].length;i++){F.push(t[0][i]);C.push(t[1])}
    if(t[1]=='str' || t[1]=='fn' || t[1]=='arg'){
      while(mm=re.exec(t[0])){
        if(RED.test(mm[0].toLowerCase())){
          for(i=0;i<mm[0].length;i++)C[st+mm.index+i]='err';
        }
      }
    }
  });
  return {F:F,C:C};
}

function script(F,C,r){
  var st=[],P=STY=='g'?.13:STY=='n'?.035:0,i,j;
  for(i=0;i<F.length;i++){
    var ch=F[i];
    if(P&&i>2&&/[a-z]/i.test(ch)&&r()<P){
      var kx=r()<.35&&i+1<F.length?1:0,wr=[nb(ch,r)];
      if(kx)wr.push(F[i+1]);
      wr.forEach(function(c){st.push({a:'+',c:c,k:'bad',w:1})});
      st.push({a:'p',w:2.6});
      for(j=0;j<wr.length;j++)st.push({a:'-',w:.75});
      for(j=0;j<=kx;j++)st.push({a:'+',c:F[i+j],k:C[i+j],w:1});
      i+=kx;continue;
    }
    if(STY=='g'&&r()<.04)st.push({a:'+',c:'#@%&*?/'[Math.floor(r()*7)],k:'bad',w:1},{a:'p',w:.9},{a:'-',w:.6});
    st.push({a:'+',c:ch,k:C[i],w:1});
  }
  return st;
}

function replay(o,n){var S=[],k,z;for(k=0;k<n;k++){z=o.st[k];if(z.a=='+')S.push({ch:z.c,col:z.k});else if(z.a=='-')S.pop()}return S}
function emoOf(ws){var i,w;for(i=0;i<ws.length;i++){w=ws[i].toLowerCase();if(EMC[w])return EMC[w]}for(i=0;i<ws.length;i++){w=ws[i].toLowerCase();if(EM[w])return EM[w]}return ''}

function build(txt,start,total){
  var X=LX[LGK],out=[],first=true,sec=0,li=0,V=[],open=false,r=rng(7);
  var rawLines=txt.split('\n');
  // Ambil baris pertama non-kosong sebagai nama fungsi utama jika struktur aktif
  var firstNonEmpty=rawLines.map(function(s){return s.trim()}).filter(Boolean)[0]||'main';
  var titleWords=words(firstNonEmpty).slice(0,2);

  function push(T,ind,w,l,raw){
    var f=flat(T),o={ind:ind,w:w,li:l,red:'',emo:'',badge:''},tt=0,c=0;
    o.fin=f.F.map(function(ch,i){return {ch:ch,col:f.C[i]}});
    o.n=f.F.length;
    o.st=script(f.F,f.C,r);
    o.st.forEach(function(z){tt+=z.w});
    o.cum=o.st.map(function(z){return (c+=z.w)/tt});
    if(raw){
      var ws=words(raw);
      var hit=ws.filter(function(q){return RED.test(q.toLowerCase())})[0]||'';
      o.red=hit;
      if(hit){
        o.badge = hit.toLowerCase()==='call' ? 'call declined' : ('warn: '+hit.toLowerCase()+' detected');
      }
      if(EMO)o.emo=emoOf(ws);
    }
    o.ln=out.length+1;
    out.push(o);
  }
  function close(){if(STR&&open&&X.fn[1]){push([[X.fn[1],'kw']],0,.4);out[out.length-1].cl=1}open=false}

  rawLines.forEach(function(rw){
    var l=rw.trim();
    if(!l){close();first=true;sec++;V=[];return}
    if(STR&&first){
      var fnName = sec===0 ? sn(titleWords) : sn(['part',String(sec+1)]);
      var p=X.fn[0].split('{n}');
      push([[p[0],'kw'],[fnName,'fn'],[p[1],'p']],0,.55);
      open=true;
    }
    first=false;
    push(tok(l,li,r,V),STR?1:0,1,li++,l);
  });
  close();

  var sum=0;out.forEach(function(o){o.d=o.w*(o.n+5);sum+=o.d});
  var usable=Math.max(2, total-start-0.6);
  var k=usable/Math.max(1,sum),t=start;
  out.forEach(function(o){o.s=t;o.d*=k;o.e=t+o.d;t=o.e});

  if(TAPS&&TAPS.length==li){
    out.forEach(function(o){if(o.li!==undefined){var q=TAPS[o.li];o.s=q.s;o.e=q.e;o.d=Math.max(.2,q.e-q.s)}});
    out.forEach(function(o,i){if(o.li===undefined){var n=out[i+1],p=out[i-1];
      if(o.cl&&p){o.s=p.e+.02;o.e=o.s+.4}else if(n){o.s=Math.max(0,n.s-.7);o.e=Math.max(o.s+.1,n.s-.05)}
      o.d=o.e-o.s}});
    out.forEach(function(o,i){if(i){var p=out[i-1];o.s=Math.max(o.s,p.s+.01);o.e=Math.max(o.e,o.s+.1);o.d=o.e-o.s}});
  }
  return out;
}

function drawLine(o,y,al,t,active,full,isReflection){
  var tt=o.d*.74,fr=(t-o.s)/Math.max(.05,tt),done=full||fr>=1,S,q=STY=='c'?.04:0,n=0;
  if(done)S=o.fin;else{while(n<o.st.length&&o.cum[n]<=fr+q)n++;S=n?replay(o,n):[]}
  var cw=s.measureText('M').width,X0=camX+(LN?GUT:0),c0=o.ind*2,i=0,j,cc,str,xx,a,fade=STY=='c'&&!done;
  while(i<S.length){
    j=i+1;if(!fade)while(j<S.length&&S[j].col==S[i].col)j++;
    str=S.slice(i,j).map(function(z){return z.ch}).join('');
    cc=PAL[S[i].col]||PAL[''];
    xx=X0+(c0+i)*cw;
    a=al*(fade?Math.max(0,Math.min(1,(fr+q-o.cum[i])/.08)):1);
    if(active&&gl>0&&!isReflection){
      s.globalAlpha=a*.65;
      s.fillStyle=PAL.err;s.fillText(str,xx-11*gl,y);
      s.fillStyle='#35d6ff';s.fillText(str,xx+11*gl,y);
    }
    s.globalAlpha=a;
    s.fillStyle=cc;
    if(active && !isReflection){
      s.shadowColor=cc;
      s.shadowBlur=32;
    }else if(!isReflection){
      s.shadowColor=cc;
      s.shadowBlur=10;
    }
    s.fillText(str,xx,y);
    s.shadowBlur=0;
    if(S[i].col=='err' && !isReflection){
      s.strokeStyle=PAL.err;s.lineWidth=5;s.beginPath();
      var yy=y+FS*.5,w=str.length*cw,jj;
      s.moveTo(xx,yy);
      for(jj=0;jj<w;jj+=14)s.lineTo(xx+jj+7,yy+(jj/14%2?0:8));
      s.stroke();
    }
    i=j;
  }
  s.globalAlpha=1;
  var ex=X0+(c0+S.length)*cw;
  if(o.emo&&t>=o.s+tt&&!isReflection){
    var pp=Math.min(1,(t-o.s-tt)/.25),f0=s.font;
    s.globalAlpha=al*pp;
    s.font=Math.round(FS*(.5+.5*pp))+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    s.fillText(o.emo,ex+cw*.7,y);
    s.font=f0;s.globalAlpha=1;
  }
  return {typed:S.length,col:c0+S.length,cw:cw,end:c0+S.length,done:done};
}

function scene(t,dt,th){
  s.fillStyle=th.bg;s.fillRect(0,0,W,H);
  s.font='600 '+FS+'px '+FONT;s.textBaseline='middle';s.textAlign='left';
  var idx=-1,i;
  for(i=0;i<L.length;i++)if(t>=L[i].s)idx=i;
  gl=0;
  if(GL&&idx>=0&&L[idx].red){
    var dg=t-(L[idx].s+L[idx].d*.72);
    if(dg>=0&&dg<.65)gl=1-dg/.65;
  }
  var tgt=Math.max(0,idx);
  // Smooth exponential damping untuk scroll baris
  cur+=(tgt-cur)*(1-Math.exp(-dt*7.5));
  var cy=H*.44;

  // Highlight baris aktif dengan glow halus seperti monitor gelap
  var hlGrad=s.createLinearGradient(0,cy-LH/2,W,cy+LH/2);
  hlGrad.addColorStop(0,'rgba(255,255,255,0.03)');
  hlGrad.addColorStop(0.5,'rgba(255,255,255,0.07)');
  hlGrad.addColorStop(1,'rgba(255,255,255,0.02)');
  s.fillStyle=hlGrad;
  s.fillRect(0,cy-LH/2,W,LH);
  s.fillStyle=th.ln;
  s.fillRect(0,cy-LH/2,W,2);
  s.fillRect(0,cy+LH/2-2,W,2);

  var info=null,cw=s.measureText('M').width;

  // Efek pantulan kaca bawah (mirror reflection seperti di video referensi)
  if(REFL && idx>=0){
    var oRef=L[idx],fullRef=t>=oRef.e;
    var y0=cy+LH/2+4;
    s.save();
    s.translate(0,2*y0);
    s.scale(1,-0.88);
    drawLine(oRef,cy,.26,t,false,fullRef,true);
    s.restore();
    var g=s.createLinearGradient(0,y0,0,y0+LH*1.25);
    g.addColorStop(0,'rgba(0,0,0,0.25)');
    g.addColorStop(0.75,th.bg);
    g.addColorStop(1,th.bg);
    s.fillStyle=g;
    s.fillRect(0,y0,W,LH*1.4);
  }

  for(i=0;i<=idx;i++){
    var yy=cy+(i-cur)*LH;
    if(Math.abs(yy-cy)>H*.65)continue;
    var d=Math.abs(i-cur);
    var al=i==idx?1:Math.max(.12,.82-d*.22);
    var r=drawLine(L[i],yy,al,t,i==idx,t>=L[i].e||i<idx,false);
    if(i==idx)info=r;
    if(LN){
      s.globalAlpha=al;
      s.fillStyle=th.bg;
      s.fillRect(0,yy-LH/2,GUT-10,LH);
      if(i==idx){s.fillStyle=th.hl;s.fillRect(0,yy-LH/2,GUT-10,LH)}
      s.fillStyle=i==idx?'#d0d7e2':'#4e5766';
      s.font='600 42px '+FONT;
      s.textAlign='right';
      s.fillText(String(L[i].ln).padStart(2,'0'),GUT-30,yy);
      s.textAlign='left';
      s.font='600 '+FS+'px '+FONT;
      s.globalAlpha=1;
    }
  }

  if(info){
    var o2=L[idx],done=info.done,gx=LN?GUT:0;
    CURLN=o2.ln;CURCOL=info.col+1;
    // Camera X mengikuti ujung ketikan dengan smooth damping agar kursor selalu di zona tengah layar
    var targetCamX = Math.min(80, W*0.64 - info.col*info.cw - gx);
    camX += (targetCamX - camX) * (1 - Math.exp(-dt*6.5));
    var cx=camX+gx+info.col*info.cw;
    var typing=!done&&t>=o2.s,on=typing||Math.floor(t*2.2)%2==0;
    if(on){
      var hc=['#39ff9c','#ff6b8b','#5ce1ff','#ffd166'][Math.floor(t*1.4)%4];
      s.fillStyle=hc;s.shadowColor=hc;s.shadowBlur=40;
      s.fillRect(cx+6,cy-FS*.56,14,FS*1.12);
      s.shadowBlur=0;
    }
    if(done&&o2.badge){
      var bx=camX+gx+info.end*info.cw+cw*.7+(o2.emo?FS*1.2:0);
      var btxt='\u2298 '+o2.badge;
      s.font='600 38px '+FONT;
      var bw=s.measureText(btxt).width+44;
      s.fillStyle='rgba(255,45,85,.22)';
      s.strokeStyle=PAL.err;
      s.lineWidth=3;
      s.beginPath();
      if(s.roundRect)s.roundRect(bx,cy-36,bw,72,10);else s.rect(bx,cy-36,bw,72);
      s.fill();s.stroke();
      s.fillStyle='#ff5c7c';
      s.fillText(btxt,bx+22,cy+2);
      s.font='600 '+FS+'px '+FONT;
    }
  }
}

function chrome(th){
  var st=th.st;x.save();x.textBaseline='middle';x.textAlign='left';
  if(st=='v'){
    x.fillStyle=th.bar;x.fillRect(0,0,W,96);
    var tabW=Math.max(400,FN.length*22+120);
    x.fillStyle=th.bg;x.fillRect(0,10,tabW,86);
    x.fillStyle=th.ac;x.fillRect(0,10,tabW,5);
    x.fillStyle=LG[4];x.font='700 26px '+FONT;x.fillText(LG[1].toUpperCase(),32,56);
    x.fillStyle='#d4d4d4';x.font='500 34px '+FONT;x.fillText(FN,86,56);
    x.fillStyle=th.sb;x.fillRect(0,H-68,W,68);
    x.fillStyle='#fff';x.font='500 28px '+FONT;
    x.fillText('main*   0 errors',24,H-34);
    x.textAlign='right';
    x.fillText('Ln '+CURLN+', Col '+CURCOL+'   '+LG[0],W-24,H-34);
  }else if(st=='t'||st=='p'){
    x.fillStyle=th.bar;x.fillRect(0,0,W,92);
    ['#ff5f56','#ffbd2e','#27c93f'].forEach(function(c,i){x.fillStyle=c;x.beginPath();x.arc(48+i*44,46,13,0,7);x.fill()});
    x.fillStyle='#c8ccd2';x.font='500 32px '+FONT;x.textAlign='center';x.fillText(th.tt||(st=='p'?'root@vps: ~':'user@host: ~'),W/2,46);
    x.textAlign='left';x.fillStyle='#8fe388';x.font='600 36px '+FONT;x.fillText((th.pr||(st=='p'?'root@vps:~#':'$'))+' '+LG[5]+' '+FN,28,144);
  }
  x.restore();
}

function compose(t,dt,th){
  var cm=+$('cam').value,zb=+$('zm').value;
  x.fillStyle='#000';x.fillRect(0,0,W,H);

  // Smooth cinematic 3D macro camera movement (seperti rekaman kamera HP miring close-up ke layar)
  var damp=1-Math.exp(-dt*5.5);
  var targetScale = (cm>0 ? 1.12 : 1.0) + 0.055*beat*zb + (cm>0 ? 0.035*Math.sin(t*0.55) : 0);
  var targetTilt  = cm * (0.34 + 0.10*Math.sin(t*0.65));
  var targetRot   = cm * (-0.065 + 0.045*Math.sin(t*0.42));
  var targetSkew  = cm * (0.11 * Math.sin(t*0.35 + 0.8));
  var targetCamY  = cm * (28 * Math.cos(t*0.5));

  camScale += (targetScale - camScale) * damp;
  camTilt  += (targetTilt  - camTilt)  * damp;
  camRot   += (targetRot   - camRot)   * damp;
  camSkew  += (targetSkew  - camSkew)  * damp;
  camY     += (targetCamY  - camY)     * damp;

  var ax=H*.44;
  x.save();
  x.translate(W/2, ax + camY);
  x.rotate(camRot);
  x.scale(camScale, camScale);
  x.translate(-W/2, -ax);

  // Perspective scanline warp 3D untuk efek layar lengkung / kamera close-up
  for(var y=0;y<H;y+=4){
    var p=(y-ax)/H;
    var k=1+camTilt*p;
    var gx=gl>0&&((y>>5)*7+Math.floor(t*30))%6==0?((y>>5)%2?1:-1)*gl*48:0;
    x.drawImage(sc,0,y,W,4,W/2-W*k/2+camSkew*p*W+gx,y,W*k,5);
  }
  x.restore();

  // Bloom / halation glow dari teks terang monitor
  m.clearRect(0,0,sm.width,sm.height);
  m.drawImage(cv,0,0,sm.width,sm.height);
  x.save();
  x.globalCompositeOperation='lighter';
  x.globalAlpha=.75;
  x.imageSmoothingEnabled=true;
  x.imageSmoothingQuality='high';
  x.drawImage(sm,0,0,W,H);
  x.restore();

  // Depth-of-Field (DOF) vignette atas & bawah seperti lensa makro f/1.8
  var g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'rgba(0,0,0,0.95)');
  g.addColorStop(0.24,'rgba(0,0,0,0.35)');
  g.addColorStop(0.36,'rgba(0,0,0,0)');
  g.addColorStop(0.62,'rgba(0,0,0,0)');
  g.addColorStop(0.78,'rgba(0,0,0,0.55)');
  g.addColorStop(1,'rgba(0,0,0,0.96)');
  x.fillStyle=g;x.fillRect(0,0,W,H);

  var v=x.createRadialGradient(W/2,ax,H*.18,W/2,ax,H*.72);
  v.addColorStop(0,'rgba(0,0,0,0)');
  v.addColorStop(1,'rgba(0,0,0,0.72)');
  x.fillStyle=v;x.fillRect(0,0,W,H);

  if(cm===0)chrome(th);
  var wm=$('wm').value;
  if(wm){x.font='600 32px '+FONT;x.fillStyle='rgba(255,255,255,.32)';x.textAlign='right';x.fillText(wm,W-40,H-50);x.textAlign='left'}
}

function getCurrentTime(now){
  if(audioEl && !audioEl.paused){
    return audioEl.currentTime;
  }
  return (now - t0) / 1000;
}

function loop(now){
  if(!run)return;
  requestAnimationFrame(loop);
  var dt=Math.min(.05,Math.max(.001,(now-last)/1000));
  last=now;
  var t=getCurrentTime(now);

  if(an){
    an.getByteFrequencyData(adat);
    var b=0;for(var i=1;i<7;i++)b+=adat[i];b/=6;
    if(b>bavg*1.18&&b>85)beat=1;
    bavg+=(b-bavg)*.08;
  }else{
    var bp=+$('bpm').value||90;
    beat=Math.pow(1-((t*bp/60)%1),3);
  }
  beat*=0.88;

  scene(t+OFS,dt,BG);
  compose(t+OFS,dt,BG);

  if(recOn){
    var pct=Math.min(100,Math.round((t/Math.max(1,dur))*100));
    $('recText').textContent='Merender '+t.toFixed(1)+'s / '+dur.toFixed(1)+'s ('+pct+'%)';
  }

  var finished = (audioEl && audioEl.ended) || (t >= dur + 0.5);
  if(finished){
    if(recOn)stopRec();
    else restart();
  }
}

function restart(){
  cur=0;camX=110;camY=0;t0=performance.now();last=t0;
  if(audioEl){
    audioEl.currentTime=0;
    var pp=audioEl.play();
    if(pp&&pp.catch)pp.catch(function(){});
  }
}

function msg(t){var e=$('msg');e.textContent=t;e.style.display=t?'block':'none'}

// Gunakan HTMLAudioElement yang konsisten agar durasi & stream audio stabil tidak putus di 4 detik
function loadAudio(cb){
  var f=$('au').files[0];
  if(audioEl){
    audioEl.pause();
    audioEl.removeAttribute('src');
    audioEl.load();
    audioEl=null;
  }
  if(!f){
    an=null;dest=null;
    var linesCount=Math.max(1,$('ly').value.split('\n').filter(Boolean).length);
    dur=Math.max(10, linesCount*2.8);
    cb();
    return;
  }
  if(url)URL.revokeObjectURL(url);
  url=URL.createObjectURL(f);
  audioEl=new Audio();
  audioEl.crossOrigin='anonymous';
  audioEl.preload='auto';
  audioEl.src=url;
  audioEl.onloadedmetadata=function(){
    dur=(isFinite(audioEl.duration)&&audioEl.duration>0)?audioEl.duration:30;
    try{
      actx=actx||new (window.AudioContext||window.webkitAudioContext)();
      src=actx.createMediaElementSource(audioEl);
      an=actx.createAnalyser();an.fftSize=512;adat=new Uint8Array(an.frequencyBinCount);
      dest=actx.createMediaStreamDestination();
      src.connect(an);
      an.connect(actx.destination);
      an.connect(dest);
      if(actx.state==='suspended')actx.resume();
    }catch(e){}
    cb();
  };
}

function cfg(){
  LGK=$('lg').value;LG=LANGS[LGK];FN=$('fn').value.trim()||('main.'+LG[1]);BG=BGS[$('bgs').value];STY=$('sty').value;
  LMODE=$('lyrMode').value;
  STR=$('str').checked;GL=$('fxg').checked;EMO=$('emo').checked;LN=$('lnum').checked;REFL=$('refl').checked;
  Object.assign(PAL,BASEP,PALS[$('th').value]);EMC={};
  $('emoc').value.split(',').forEach(function(p){var q=p.split('=');if(q.length==2&&q[0].trim()&&q[1].trim())EMC[q[0].trim().toLowerCase()]=q[1].trim()});
  var qVal=$('fps').value;
  if(qVal==='720'){W=720;H=1280;FS=64;LH=112;GUT=92}
  else{W=1080;H=1920;FS=94;LH=164;GUT=135}
  cv.width=W;cv.height=H;sc.width=W;sc.height=H;sm.width=Math.round(W/6);sm.height=Math.round(H/6);
}

function start(){
  cfg();
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume()}catch(e){}
  loadAudio(function(){
    L=build($('ly').value,.6,dur);
    document.body.classList.add('play');
    run=true;cur=0;camX=110;camY=0;OFS=0;t0=performance.now();last=t0;
    if(audioEl)audioEl.play();
    requestAnimationFrame(loop);
  });
}

var tp=null;
function startTap(){
  if(!$('au').files[0]){$('terr').textContent='Pilih file audio dulu buat Tap sinkron.';return}
  var ls=$('ly').value.split('\n').map(function(l){return l.trim()}).filter(Boolean);
  if(!ls.length){$('terr').textContent='Lirik masih kosong.';return}
  $('terr').textContent='';
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume()}catch(e){}
  loadAudio(function(){
    tp={ls:ls,i:0,taps:[],down:false,ts:0};
    audioEl.playbackRate=.75;
    $('tapui').style.display='flex';tapShow();audioEl.play();
  });
}
function tapShow(){
  $('tapn').textContent=(tp.i+1)+' / '+tp.ls.length;$('tapx').textContent=tp.ls[tp.i]||'';$('tapnext').textContent=tp.ls[tp.i+1]||'(baris terakhir)'}
function tapEnd(){if(audioEl){audioEl.pause();audioEl.playbackRate=1}$('tapui').style.display='none';tp=null}
$('tapui').addEventListener('pointerdown',function(e){
  if(!tp||tp.down||e.target.tagName=='BUTTON')return;tp.down=true;tp.ts=audioEl.currentTime});
function tapUp(e){
  if(!tp||!tp.down)return;tp.down=false;var n=audioEl.currentTime;
  tp.taps[tp.i]={s:tp.ts,e:Math.max(tp.ts+.25,n)};tp.i++;
  if(tp.i>=tp.ls.length){TAPS=tp.taps;$('tst').textContent='Sinkron tersimpan ('+TAPS.length+' baris)';tapEnd();start();return}
  tapShow()}
$('tapui').addEventListener('pointerup',tapUp);
$('tapui').addEventListener('pointercancel',tapUp);
$('tapundo').onclick=function(){if(!tp)return;tp.i=Math.max(0,tp.i-1);tp.taps.length=tp.i;tp.down=false;audioEl.currentTime=Math.max(0,(tp.i>0?tp.taps[tp.i-1].e:0)-.5);tapShow()};
$('tapcancel').onclick=tapEnd;
$('tap').onclick=startTap;
$('ly').addEventListener('input',function(){TAPS=null;$('tst').textContent=''});
$('lg').onchange=function(){$('fn').value=$('fn').value.replace(/\.[^.]*$/,'')+'.'+LANGS[$('lg').value][1]};
function nudge(d){OFS+=d;msg('Lirik '+(OFS>=0?'+':'')+OFS.toFixed(2)+' detik (+ = lebih awal)');clearTimeout(nudge.h);nudge.h=setTimeout(function(){if(!recOn)msg('')},1500)}
$('lp').onclick=function(){nudge(.1)};
$('lm').onclick=function(){nudge(-.1)};

// FIX UTAMA RENDER & UNDUH FULL DURASI (mengatasi masalah cuma dapat 4 detik!)
var recCancel=false,recHid=false,recT0=0,recErr='',wl=null,keepAlive=null;
function stopRec(){
  recOn=false;
  $('recBanner').style.display='none';
  if(keepAlive){clearInterval(keepAlive);keepAlive=null}
  if(rec&&rec.state!='inactive'){try{rec.stop()}catch(e){}}
}
function pickMime(){
  // Prioritaskan WebM VP8/VP9 terlebih dahulu karena encoder MP4 MediaRecorder di HP sering crash di detik ke-4 saat resolusi 1080x1920!
  var c=[
    'video/webm;codecs=vp8,opus',
    'video/webm;codecs=vp9,opus',
    'video/webm',
    'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
    'video/mp4'
  ];
  return c.filter(function(q){return MediaRecorder.isTypeSupported(q)})[0]||'';
}
function wlOn(){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wl=l}).catch(function(){})}catch(e){}}
function wlOff(){try{if(wl){wl.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',function(){if(recOn&&document.hidden)recHid=true});

function startRec(){
  if(!window.MediaRecorder){msg('Browser ini nggak support MediaRecorder');return}
  if(recOn)return;
  var qVal=$('fps').value;
  var fps=(qVal==='60')?60:30;
  var hasAu=!!(audioEl&&dest);
  var rdy=(hasAu&&actx)?actx.resume():Promise.resolve();

  rdy.catch(function(){}).then(function(){
    if(hasAu&&actx&&actx.state!='running'){msg('Suara diblokir browser. Tap layar sekali lalu klik Render lagi.');return}

    // Gunakan auto-captureStream(fps) + keep-alive pulse agar frame tetap mengalir penuh walau tidak ada gerakan
    var st=cv.captureStream(fps);
    if(hasAu){
      dest.stream.getAudioTracks().forEach(function(a){st.addTrack(a)});
    }
    var mt=pickMime();
    // Bitrate optimal (5 Mbps untuk 30fps, 8 Mbps untuk 60fps) supaya buffer encoder HP tidak overflow di detik ke-4
    var bps=(qVal==='60')?8000000:(qVal==='720'?3500000:5500000);
    var opt={videoBitsPerSecond:bps,audioBitsPerSecond:128000};
    if(mt)opt.mimeType=mt;

    chunks=[];recCancel=false;recHid=false;recErr='';
    try{
      rec=new MediaRecorder(st,opt);
    }catch(e){
      // Fallback tanpa options jika browser menolak bitrate/codec
      try{rec=new MediaRecorder(st)}catch(e2){msg('Gagal bikin recorder: '+e2.message);return}
    }

    rec.ondataavailable=function(e){
      if(e.data&&e.data.size>0)chunks.push(e.data);
    };
    rec.onerror=function(e){
      recErr=(e.error&&(e.error.name+' '+(e.error.message||'')))||'error encoder';
      stopRec();
    };
    rec.onstop=function(){
      wlOff();recOn=false;
      $('recBanner').style.display='none';
      if(keepAlive){clearInterval(keepAlive);keepAlive=null}
      if(recCancel){msg('');return}
      var el=(performance.now()-recT0)/1000;
      var mime=rec.mimeType||mt||'video/webm';
      var ext=mime.indexOf('mp4')>-1?'mp4':'webm';
      var blob=new Blob(chunks,{type:mime});
      var a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download='code-lyric-full.'+ext;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      var info='Selesai: '+el.toFixed(1)+' detik (Full), format .'+ext+(hasAu?' + audio':' (tanpa audio)');
      if(recErr)info+=' | Catatan: '+recErr;
      else if(recHid)info+=' | Layar sempat pindah tab, cek hasil videonya';
      msg(info);
      setTimeout(function(){msg('')},10000);
    };

    recOn=true;
    recT0=performance.now();
    restart();
    // Gunakan timeslice 250ms agar chunk ditulis berkala ke memori dan tidak menumpuk lalu terpotong di 4 detik
    rec.start(250);
    wlOn();
    $('recBanner').style.display='flex';
    $('recText').textContent='Merender 0.0s / '+dur.toFixed(1)+'s (0%)';
    msg('Sedang merender penuh ('+dur.toFixed(1)+' detik)... Jangan tutup/pindah aplikasi.');

    // Keep-alive: pastikan browser tidak menghentikan stream video saat transisi frame
    keepAlive=setInterval(function(){
      if(!recOn)return;
      try{if(rec&&rec.state==='recording')rec.requestData()}catch(e){}
    },1000);
  });
}

$('stopNow').onclick=function(){if(recOn)stopRec()};
$('go').onclick=start;
$('bk').onclick=function(){run=false;if(recOn){recCancel=true;stopRec()}recOn=false;if(audioEl)audioEl.pause();wlOff();document.body.classList.remove('play')};
$('rs').onclick=restart;
$('rec').onclick=startRec;
})();
