(function(){
var $=function(i){return document.getElementById(i)};
var W=1080,H=1920,M=700,SW=W+2*M,cv=$('c'),x=cv.getContext('2d');
var sc=document.createElement('canvas');sc.width=SW;sc.height=H;var s=sc.getContext('2d');
var sm=document.createElement('canvas');sm.width=W/8;sm.height=H/8;var m=sm.getContext('2d');
var FONT='ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace',FS=96,LH=170,GUT=130;
var PAL={id:'#2bb8ff',fn:'#ff9f1c',p:'#f5c518',str:'#2ee6a6',arg:'#a98bff',kw:'#3b9cff',err:'#ff2d55',bad:'#ff2d55',cm:'#6b7a8c',pl:'#e8ecf1',op:'#f5c518','':'#e8ecf1'};
var PALS={neon:{},hijau:{op:'#9be7a8',id:'#39ff7a',fn:'#b6ff3b',p:'#9be7a8',str:'#2ee6a6',arg:'#7cf0b0',kw:'#00d46a'},merah:{op:'#ffd27a',id:'#ff6b4a',fn:'#ffb03a',p:'#ffd27a',str:'#ff8fa3',arg:'#ff9f7a',kw:'#ff4d4d'},ungu:{op:'#f5c518',id:'#c792ea',fn:'#ff9cf0',p:'#f5c518',str:'#82e0c8',arg:'#a98bff',kw:'#7c6cff'}};

function Q(kw,id,fn,str,arg,p,op,cm){return {kw:kw,id:id,fn:fn,str:str,arg:arg,p:p,op:op,cm:cm,pl:id}}
Object.assign(PALS,{
dark:Q('#569cd6','#9cdcfe','#dcdcaa','#ce9178','#4ec9b0','#d4d4d4','#d4d4d4','#6a9955'),
monokai:Q('#f92672','#f8f8f2','#a6e22e','#e6db74','#fd971f','#f8f8f2','#f92672','#75715e'),
dracula:Q('#ff79c6','#f8f8f2','#50fa7b','#f1fa8c','#ffb86c','#f8f8f2','#ff79c6','#6272a4'),
nord:Q('#81a1c1','#d8dee9','#88c0d0','#a3be8c','#ebcb8b','#eceff4','#81a1c1','#616e88'),
tokyo:Q('#bb9af7','#c0caf5','#7aa2f7','#9ece6a','#ff9e64','#89ddff','#89ddff','#565f89'),
catppuccin:Q('#cba6f7','#cdd6f4','#89b4fa','#a6e3a1','#fab387','#9399b2','#89dceb','#6c7086'),
onedark:Q('#c678dd','#e06c75','#61afef','#98c379','#d19a66','#abb2bf','#56b6c2','#5c6370'),
gruvbox:Q('#fb4934','#ebdbb2','#fabd2f','#b8bb26','#fe8019','#a89984','#8ec07c','#928374'),
darcula:Q('#cc7832','#a9b7c6','#ffc66d','#6a8759','#9876aa','#a9b7c6','#cc7832','#808080'),
github:Q('#ff7b72','#c9d1d9','#d2a8ff','#a5d6ff','#ffa657','#c9d1d9','#ff7b72','#8b949e'),
solarized:Q('#859900','#268bd2','#b58900','#2aa198','#cb4b16','#93a1a1','#859900','#586e75'),
ocean:Q('#c792ea','#eeffff','#82aaff','#c3e88d','#f78c6c','#89ddff','#89ddff','#546e7a'),
synthwave:Q('#ff7edb','#ffffff','#36f9f6','#ff8b39','#fede5d','#b6b1b1','#f97e72','#848bbd'),
cyber:Q('#00e5ff','#e0f7ff','#7df9ff','#b9fbc0','#a0c4ff','#cdeaf3','#00e5ff','#4a7c8c'),
sunset:Q('#ff9e3b','#ffd9a0','#ff6b6b','#ffd166','#ef476f','#f4e1c1','#ff9e3b','#8d7b68'),
sakura:Q('#ff5fa2','#ffd1e8','#ff9ad5','#b8f2e6','#c9a7ff','#f5e1ee','#ff5fa2','#8a7a88'),
pelangi:Q('#ff4d6d','#4dd8ff','#ffd23f','#6bff95','#c77dff','#ffffff','#ff9e3b','#7a8a9c'),
putih:Q('#ffffff','#e6e6e6','#ffffff','#bdbdbd','#d0d0d0','#9a9a9a','#9a9a9a','#666666')});
var AUTO={ide:'dark',vsc:'dark',mono:'monokai',drac:'dracula',nord:'nord',tok:'tokyo',cat:'catppuccin',one:'onedark',gruv:'gruvbox',ij:'darcula',gh:'github',vps:'hijau',term:'hijau',ubun:'sunset',nano:'dark',ps:'cyber',termux:'hijau',retro:'hijau'};
var BASEP=Object.assign({},PAL);
var RED=/^(die|died|dies|dead|death|cry|cries|sin|sins|mistakes|tortured|crawl|sadness|sad|pain|kill|killing|killed|alone|broken|lost|tears|bleed|bleeding|goodbye|ghost|grave|hell|hurt|hate|blood|lonely|call|mati|sedih|luka|sakit|benci|tangis)$/;
var EM={sedih:'😢',sad:'😢',sadness:'😢',mati:'💀',die:'💀',died:'💀',dies:'💀',dead:'💀',death:'💀',malam:'🌙',night:'🌙',cry:'😭',cries:'😭',tangis:'😭',love:'❤️',cinta:'❤️',hujan:'🌧️',rain:'🌧️',dark:'🌑',gelap:'🌑',lonely:'🥀',alone:'🥀',sepi:'🥀',christmas:'🎄',blood:'🩸',darah:'🩸',fire:'🔥',api:'🔥',hate:'💢',benci:'💢',star:'⭐',bintang:'⭐',whisper:'🤫',kopi:'☕',heart:'💔',luka:'🩹',pain:'💔',sakit:'💔',hurt:'💔',sin:'😈',call:'📞'};
var LANGS={js:['JavaScript','js','// ','.','#f1e05a','node'],py:['Python','py','# ','.','#4b8bbe','python3'],java:['Java','java','// ','.','#b07219','java'],php:['PHP','php','// ','->','#8892bf','php'],rs:['Rust','rs','// ','::','#dea584','rustc'],lua:['Lua','lua','-- ','.','#51a0cf','lua'],sh:['Shell','sh','# ','.','#89e051','bash'],ts:['TypeScript','ts','// ','.','#3178c6','ts-node'],cpp:['C++','cpp','// ','::','#f34b7d','./a.out'],c:['C','c','// ','->','#a8b9cc','./a.out'],cs:['C#','cs','// ','.','#178600','dotnet run'],go:['Go','go','// ','.','#00add8','go run'],kt:['Kotlin','kt','// ','.','#a97bff','kotlin'],swift:['Swift','swift','// ','.','#f05138','swift'],rb:['Ruby','rb','# ','.','#cc342d','ruby'],dart:['Dart','dart','// ','.','#00b4ab','dart run']};
function B(st,bg,bar,ac,sb,tt,pr){return {st:st,bg:bg,bar:bar,ac:ac,sb:sb,tt:tt,pr:pr,hl:'rgba(255,255,255,.05)',ln:'rgba(255,255,255,.13)'}}
var BGS={ide:B('i','#1e1e1e','#252526','#007acc','#007acc'),black:B('c','#000','#0a0b0d'),vsc:B('v','#1e1e1e','#252526','#007acc','#007acc'),mono:B('v','#272822','#1e1f1c','#a6e22e','#3e3d32'),drac:B('v','#282a36','#21222c','#bd93f9','#6272a4'),nord:B('v','#2e3440','#3b4252','#88c0d0','#5e81ac'),tok:B('v','#1a1b26','#16161e','#7aa2f7','#3d59a1'),cat:B('v','#1e1e2e','#181825','#cba6f7','#6c7086'),one:B('v','#282c34','#21252b','#61afef','#2c313a'),gruv:B('v','#282828','#1d2021','#fabd2f','#504945'),ij:B('v','#2b2b2b','#3c3f41','#4a88c7','#3c3f41'),gh:B('c','#0d1117','#161b22'),term:B('t','#0c0c0c','#1f1f1f'),ubun:B('t','#300a24','#2c001e',0,0,'jexk@ubuntu: ~','jexk@ubuntu:~$'),nano:B('n','#0c0c0c','#d4d4d4'),vps:B('p','#0b0f14','#161b22'),ps:B('t','#012456','#0b3a7a',0,0,'Windows PowerShell','PS C:\\Users\\jexk>'),termux:B('t','#000','#1a1a1a',0,0,'Termux','~ $'),retro:B('t','#001a00','#002a00',0,0,'tty1','user@retro:~$')};
var LX={js:{d:'const ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Error(',')'],p:['console.log(',')'],ar:['[',']'],fn:['function {n}() {','}']},ts:{d:'const ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Error(',')'],p:['console.log(',')'],ar:['[',']'],fn:['function {n}(): void {','}']},py:{d:'',a:' = ',s:'',i:['if ',': ',''],t:['raise Exception(',')'],p:['print(',')'],ar:['[',']'],fn:['def {n}():','']},java:{d:'var ',a:' = ',s:';',i:['if (',') ',''],t:['throw new RuntimeException(',')'],p:['System.out.println(',')'],ar:['List.of(',')'],fn:['void {n}() {','}']},cs:{d:'var ',a:' = ',s:';',i:['if (',') ',''],t:['throw new Exception(',')'],p:['Console.WriteLine(',')'],ar:['new[] { ',' }'],fn:['void {n}() {','}']},go:{d:'',a:' := ',s:'',i:['if ',' { ',' }'],t:['panic(',')'],p:['fmt.Println(',')'],ar:['[]string{','}'],fn:['func {n}() {','}']},rs:{d:'let ',a:' = ',s:';',i:['if ',' { ',' }'],t:['panic!(',')'],p:['println!(',')'],ar:['vec![',']'],fn:['fn {n}() {','}']},kt:{d:'val ',a:' = ',s:'',i:['if (',') ',''],t:['throw Exception(',')'],p:['println(',')'],ar:['listOf(',')'],fn:['fun {n}() {','}']},swift:{d:'let ',a:' = ',s:'',i:['if ',' { ',' }'],t:['fatalError(',')'],p:['print(',')'],ar:['[',']'],fn:['func {n}() {','}']},rb:{d:'',a:' = ',s:'',i:['if ',' then ',' end'],t:['raise ',''],p:['puts ',''],ar:['[',']'],fn:['def {n}','end']},lua:{d:'local ',a:' = ',s:'',i:['if ',' then ',' end'],t:['error(',')'],p:['print(',')'],ar:['{','}'],fn:['function {n}()','end']},sh:{d:'',a:'=',s:'',i:['[ ',' ] && ',''],t:['exit 1 # ',''],p:['echo ',''],ar:['(',')'],fn:['{n}() {','}']},php:{d:'',a:' = ',s:';',i:['if (',') ',''],t:['throw new Exception(',')'],p:['echo ',''],ar:['[',']'],fn:['function {n}() {','}']},dart:{d:'final ',a:' = ',s:';',i:['if (',') ',''],t:['throw Exception(',')'],p:['print(',')'],ar:['[',']'],fn:['void {n}() {','}']},cpp:{d:'auto ',a:' = ',s:';',i:['if (',') ',''],t:['throw std::runtime_error(',')'],p:['std::cout << ',' << std::endl'],ar:['{','}'],fn:['void {n}() {','}']},c:{d:'int ',a:' = ',s:';',i:['if (',') ',''],t:['abort(',')'],p:['printf(',')'],ar:['{','}'],fn:['void {n}() {','}']}};
var CAMEL={js:1,ts:1,java:1,cs:1,kt:1,swift:1,dart:1,go:1,php:1};
var RES={};'if else elif for while do in is not and or as with class def fn func function let var val const new return throw try catch case switch break continue import from true false null none nil end then fun when match type use pass del global lambda yield async await self this super void int char long float double bool string static final public private package default enum struct union goto auto register extern typedef template except finally raise assert print echo unset list array'.split(' ').forEach(function(w){RES[w]=1});
var LGK='js',LG=LANGS.js,FN='main.js',BG=BGS.vsc,STY='n',MODE='k',CD=.78,STR=true,GL=true,EMO=true,LN=false,EMC={},OFS=0,gl=0,CURLN=1,CURCOL=1;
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
    var sp=LG[3],g=[],u=0,kd=r(),nn,h,pre,pa;
    while(u<ws.length){nn=(ws.length-u>2&&r()<.35)?2:1;g.push(ws.slice(u,u+nn));u+=nn}
    function ch(list){list.forEach(function(x,j){if(j)a(sp,'op');a(j?nm(x):iv(nm(x)),j?'arg':'id')})}
    if(g.length==1)a(iv(nm(g[0])),'id');
    else if(kd<.4)ch(g);
    else if(kd<.7){h=Math.ceil(g.length/2);ch(g.slice(0,h));a(' = ','op');ch(g.slice(h))}
    else{pa=g[g.length-1];pre=g.slice(0,-1);
      if(pre.length==1)a(nm(pre[0]),'fn');
      else{ch(pre.slice(0,-1));a(sp,'op');a(nm(pre[pre.length-1]),'fn')}
      a('(','p');a(iv(nm(pa)),'arg');a(')','p')}
    if(X.s)a(X.s,'p');return T}
  if(tp==0&&V.length){a(iv(V[V.length-1]),'id');a(LG[3],'op');a(sn(ws.slice(0,2)),'fn');a('(','p');str(q);a(')','p')}
  else if(tp==0||tp==1){var n=sn(ws.slice(0,2));a(X.d,'kw');a(iv(n),'id');a(X.a,'op');str(q);V.push(n);if(V.length>4)V.shift()}
  else if(tp==3){a(X.d,'kw');a(iv(sn([ws[0],'list'])),'id');a(X.a,'op');a(X.ar[0],'p');ws.slice(0,3).forEach(function(w,j){if(j)a(', ','p');str(w)});a(X.ar[1],'p')}
  else if(tp==2){a(X.p[0],'fn');str(q);a(X.p[1],'p')}
  else{a(X.i[0],'kw');a(iv(sn(['is',red])),'arg');a(X.i[1],'p');a(X.t[0],'kw');str(q);a(X.t[1],'p');a(X.i[2],'p')}
  if(X.s)a(X.s,'p');return T}
function flat(T){var F=[],C=[];T.forEach(function(t){var st=F.length,i,mm,re=/[\p{L}\p{N}]+/gu;for(i=0;i<t[0].length;i++){F.push(t[0][i]);C.push(t[1])}
  if(t[1]=='str'||t[1]=='pl'||(MODE=='k'&&(t[1]=='fn'||t[1]=='id'||t[1]=='arg')))while(mm=re.exec(t[0]))if(RED.test(mm[0].toLowerCase()))for(i=0;i<mm[0].length;i++)C[st+mm.index+i]='err'});return {F:F,C:C}}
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
function fold(w){
  w=w.normalize('NFC');
  if(/^[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}]+$/u.test(w)){
    w=w.replace(/ı/g,'i').replace(/ß/g,'ss').replace(/ø/g,'o').replace(/æ/g,'ae').replace(/œ/g,'oe').replace(/ł/g,'l').replace(/ς/g,'σ');
    w=w.normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  return w}
function wordsE(l){return l.toLowerCase().replace(/['’]/g,'').match(/[\p{L}\p{N}\p{M}]+/gu)||[]}
var PF=[['meng',''],['meng','k'],['meny','s'],['men',''],['men','t'],['mem',''],['mem','p'],['me',''],['ber',''],['ter',''],['di',''],['ke',''],['se',''],['pe',''],['per','']];
function stems(w){
  var f=fold(w),o=[f],b,c,i,k;
  function add(q){if(q.length>2&&o.indexOf(q)<0)o.push(q)}
  b=f.replace(/(ing|ed|es|s|ly|er|est)$/,'');add(b);
  add(f.replace(/ing$/,'e'));add(f.replace(/ed$/,'e'));add(f.replace(/ies$/,'y'));
  if(/(.)\1$/.test(b))add(b.slice(0,-1));
  b=f.replace(/(nya|kan|lah|kah|ku|mu|an|i)$/,'');add(b);
  [f,b].forEach(function(z){PF.forEach(function(p){if(z.indexOf(p[0])==0&&z.length>p[0].length+2){c=p[1]+z.slice(p[0].length);add(c);add(c.replace(/(nya|kan|lah|kah|ku|mu|an|i)$/,''))}})});
  return o}
var EMT='😢|3|sad sadness sorrow sorrows grief grieving cry cries cried crying tear tears weep weeping sob sobbing sedih kesedihan tangis menangis nangis sendu duka pilu nelangsa lara triste tristeza tristes llorar lloro lloras llorando lagrima lagrimas pleurer pleure pleurs larme larmes chagrin tristesse chorar choro chora chorando traurig trauer weinen weint trane tranen piangere piango pianto lacrima lacrime tristezza aglamak gozyasi uzgun huzun luha lungkot malungkot iyak udaas dukh aansu ansu kanashii kanashimi namida setsunai seulpeum seulpeo nunmul hozn 悲しい 悲しみ 涙 泣 切ない 悲伤 悲傷 悲哀 眼泪 眼淚 流泪 哭 슬픔 슬프 슬퍼 눈물 грусть грустн печал слез плач плак حزن حزين دموع بكاء ابكي दुख उदास आँसू आंसू रोना เศร้า น้ำตา ร้องไห้ λυπη δακρυ κλαμα;🥀|3|vermisse vermisst lonely alone loneliness lonesome solitude fade fading faded wither lost miss missing rindu kangen sepi sendiri kesepian sunyi hampa solo soledad solitario solitaria extranar extrano seul seule manque manquer sozinho sozinha solidao saudade saudades allein einsam einsamkeit vermissen solitaire solitudine yalniz yalnizlik yalnizim sendirian akela tanha tanhai hitori sabishii sabishi kodoku 孤独 寂しい 寂しさ 独り 一人 孤单 孤獨 寂寞 외로 쓸쓸 혼자 одинок тоска скуч وحيد وحدة اشتاق अकेला तन्हा तन्हाई เหงา โดดเดี่ยว μονος μοναξια;💔|3|heartbreak heartbroken broken break breaks breaking hurt hurts hurting goodbye bye farewell pain painful ache aching patah sakit perih pedih terluka berpisah pisah perpisahan putus dolor duele dolorido adios roto rota despedida adieu douleur souffrir souffre brise dor doeres adeus magoa schmerz schmerzen abschied gebrochen dolore addio spezzato soffrire ayrilik aci elveda kirik kirildi masakit paalam dard alvida judai tut toota tuta itai itami wakare sayonara 痛い 痛み 痛 さよなら 別れ 痛苦 伤心 傷心 心碎 心痛 再见 再見 離別 分手 아픔 아프 이별 안녕히 боль больно прощай прощан расстав разбит ألم وداع فراق दर्द अलविदा जुदाई เจ็บ ลาก่อน เสียใจ πονος αντιο;💔|3.5|broken_heart heart_break patah_hati corazon_roto coeur_brise cuore_spezzato coracao_partido herz_gebrochen fall_apart falling_apart;💔|2|leave left leaving pergi tinggalkan meninggalkan ditinggal ditinggalkan dejar dejame quitter partir deixar verlassen lassen lasciare;💀|3|die dies died dying dead death deadly kill kills killing killed murder grave graveyard skull bones mati mampus bunuh membunuh kematian maut mayat kuburan hantu morir muero muerto muerta muerte matar mato tumba fantasma mort mourir morte tuer tombe fantome morrer morto sterben tot tod toten toeten grab morire uccidere ölmek olmek olum oldur mezar hayalet patay kamatayan libingan multo shinu shinda korosu yurei 死 殺 墓 幽霊 骷髅 死亡 杀 墳 鬼 죽 살인 무덤 유령 смерт умер умир убить убий могил призрак موت مات قتل قبر शैतान_भूत मौत मरना कब्र भूत ตาย ความตาย ฆ่า ผี θανατο πεθαν;🩸|3|blood bleed bleeding bled wound wounds scar scars bruise knife cut cuts razor darah berdarah luka lukanya sangre sangrar herida cicatriz cuchillo sang saigner blessure cicatrice couteau sangue ferida faca blut bluten wunde narbe messer ferita coltello kanamak yara bicak dugo sugat khoon khun zakhm ghav kizu chimamire 血 傷 傷口 刀 疤 伤 伤口 傷疤 피 상처 흉터 칼 кровь крови кров рана шрам нож دم جرح ندبة سكين खून घाव ज़ख्म चाकू เลือด แผล มีด αιμα πληγη;😈|2|sin sins sinful devil demon demons hell hellfire evil wicked dosa setan iblis neraka jahat jahanam pecado pecados diablo demonio infierno malo maldad peche diable enfer mauvais diabo inferno sunde teufel damon holle bose peccato diavolo demone cattivo gunah seytan cehennem kotu kasalanan demonyo impyerno shaitan jahannam narak burai gunaah akuma jigoku 悪魔 地獄 悪 罪 恶魔 惡魔 地狱 罪孽 邪恶 악마 지옥 죄 грех дьявол демон зло شيطان جحيم خطيئة पाप शैतान नरक ปีศาจ นรก บาป διαβολο κολαση αμαρτια;😇|2|angel angels heaven heavens holy saint paradise pure innocent surga malaikat suci ilahi cielo ange paradis anjo ceu paraiso santo engel himmel heilig paradies angelo paradiso melek cennet kutsal anghel paraiso banal farishta jannat swarg pavitra tenshi tengoku 天使 天国 天堂 천사 천국 ангел небес святой ملاك جنة فردوس देवदूत स्वर्ग पवित्र นางฟ้า สวรรค์ αγγελος παραδεισος;🤞|1.2|hope hopes hoping hoped hopeful harap harapan berharap mengharap semoga esperar esperanza espero espoir esperer espere esperanca hoffnung hoffen hoffe speranza sperare umit umut asha pagasa umaasa ummid umeed kibou 希望 期待 희망 надежд надеюсь أمل आशा उम्मीद ความหวัง ελπιδα;🙏|1.2|pray prayer prays praying god lord blessed bless amen jesus allah tuhan doa berdoa memohon sholat shalat dios senor rezar orar oracion dieu seigneur prier priere deus senhor gott herr beten gebet dio signore pregare preghiera tanri dua rab diyos panginoon dasal prarthana bhagwan khuda ishwar kamisama inori 神 祈り 祈 上帝 祈祷 祷告 하나님 기도 бог господ молитв الله ربي دعاء صلاة भगवान ईश्वर प्रार्थना दुआ พระเจ้า อธิษฐาน θεος προσευχη thank thanks thankful grateful terima_kasih makasih gracias merci obrigado danke grazie tesekkur salamat shukriya dhanyavaad arigatou 感謝 ありがとう 谢谢 謝謝 感谢 감사 고마 спасибо благодар شكرا ممتن धन्यवाद शुक्रिया ขอบคุณ ευχαριστω;🌠|1.2|wish wishes wished wishing dream dreams dreaming dreamer mimpi bermimpi impian cita deseo deseos desear sueno suenos sonar reve reves rever envie desejo sonho sonhos sonhar wunsch wunsche traum traume traumen desiderio sogno sogni sognare dilek hayal ruya pangarap panaginip hiling sapna sapne khwab khwahish yume negai 夢 願い 願 梦 梦想 夢想 愿望 願望 꿈 소원 мечт желан حلم أحلام امنية अरमान सपना सपने ฝัน ความฝัน ονειρο ευχη;💭|1.5|remember remembers remembered remembering memory memories forget forgot forgotten forgetting think thought thoughts thinking mind imagine ingat ingatan kenangan kenang lupa melupakan lupakan pikir pikiran memikirkan mengenang recordar recuerdo recuerdos recuerdas olvidar olvido pensar pienso pensamiento memoria souvenir souvenirs rappeler oublier oublie penser pense pensee lembrar lembranca lembrancas esquecer esqueci erinnern erinnerung erinnerungen vergessen vergiss denken gedanken ricordare ricordo ricordi dimenticare pensare pensiero hatirla hatira unut unutmak dusun dusunce naalala alaala kalimutan isip yaad bhool bhulna sochna soch omoidasu omoide wasureru kangaeru 思い出 記憶 忘れ 思う 考え 回忆 回憶 记忆 忘记 忘記 想起 思念 기억 추억 잊 생각 помн вспомин память забы мысл думаю ذكرى تذكر ذاكرة نسي أفكر याद भूल ख्याल จำ ความทรงจำ ลืม คิด θυμαμαι μνημη ξεχνω;🌙|2|night nights tonight midnight moon moonlight moonlit evening malam bulan purnama semalam tengah_malam noche noches esta_noche luna medianoche nuit nuits ce_soir lune minuit noite noites lua meia_noite nacht nachte heute_nacht mond mitternacht notte stanotte mezzanotte gece mehtap gabi buwan hatinggabi raat chaand chand yoru tsuki 夜 今夜 月光 夜晚 晚上 月亮 밤 오늘밤 달빛 ночь ночн луна ليل الليلة قمر ليلة रात चाँद चांद चंद्रमा คืน กลางคืน พระจันทร์ νυχτα φεγγαρι σεληνη;❄️|2|december winter snow cold freeze freezing frozen ice icy chill frost snowflake desember musim_dingin salju dingin beku embun diciembre invierno nieve frio helado hielo decembre hiver neige froid glace gelo dezembro inverno neve gelado dezember schnee kalt eis dicembre freddo ghiaccio aralik kar soguk buz taglamig niyebe lamig yelo sardi baraf thand fuyu yuki kori samui 冬 雪 氷 寒い 寒 冰 冷 寒冷 十二月 겨울 얼음 춥 추워 зим снег мороз холод лед ديسمبر شتاء ثلج برد جليد सर्दी बर्फ ठंड ठंडा หนาว หิมะ น้ำแข็ง χειμωνας χιονι κρυο παγος;🎄|2|christmas xmas noel natal navidad weihnachten natale pasko クリスマス 圣诞 聖誕 크리스마스 рождество χριστουγεννα คริสต์มาส क्रिसमस;🎅|2|santa claus sinterklaas;💃|2|ballroom dance dancing dancer dances danced waltz tango salsa disco dansa menari tari joget bailar baile bailando danser danse danca dancar danza tanz tanzen ballare ballo dans sayaw sumayaw naach nachna odoru dansu 踊り 踊る ダンス 舞 跳舞 舞蹈 춤 танц رقص راقص नाच नृत्य เต้น รำ χορος;🏠|2.5|house houses home homes room rooms apartment rumah pulang kamar kos casa hogar cuarto habitacion maison chambre foyer lar quarto zuhause haus heim zimmer wohnung camera ev oda eve bahay tahanan kuwarto ghar kamra uchi heya 家 部屋 房子 房間 房间 家园 집 방 дом домой комнат منزل بيت غرفة घर कमरा บ้าน ห้อง σπιτι δωματιο;🟫|1|floor floors ground lantai tanah suelo piso sol_ boden fussboden pavimento pavimenti zemin sahig farsh yuka 床 地板 바닥 пол земля أرضية फ़र्श พื้น δαπεδο;🚪|3.5|door doors gate gates pintu gerbang puerta puertas porte portes porta portas tur tore kapi darwaza darwaja tobira 扉 ドア 門 门 门口 문을 문이 дверь двер ворота باب بوابة दरवाज़ा दरवाजा ประตู πορτα;🌹|3|rose roses mawar rosa rosas gulab 薔薇 バラ 玫瑰 장미 роз وردة गुलाब กุหลาบ τριανταφυλλο;🌸|2|flower flowers petal petals bloom blooming bouquet blossom garden bunga kembang taman melati flor flores jardin fleur fleurs fiore fiori giardino blume blumen garten cicek bulaklak hardin phool phul hana sakura 花 桜 花束 花朵 花园 꽃 벚꽃 цвет сад زهرة زهور حديقة फूल बगीचा ดอกไม้ λουλουδι;❤️|2|love loved loves loving lover lovers heart hearts cinta mencintai sayang sayangku kasih kekasih hati amor amo amar quiero querer corazon corazones te_amo coeur amour aimer aime taime jaime lamour amore amare ti_amo cuore coracao coracoes liebe lieben liebling herz herzen ich_liebe sevgi seviyorum kalp kalbim yurek pag-ibig puso minamahal pyaar pyar mohabbat ishq dil dilbar 愛 好き 恋 愛してる 心 爱 爱情 恋爱 喜欢 愛情 戀愛 사랑 좋아 마음 любов любл сердц любим حب أحبك عشق قلب प्यार प्रेम मोहब्बत इश्क़ दिल รัก หัวใจ αγαπη αγαπω καρδια;❤️|1|red merah rojo rouge vermelho rot rosso kirmizi pula lal;💕|2|baby babe sweetheart honey darling crush adore adorable querida querido mi_amor cheri mon_amour amore_mio tesoro schatz bebek meri_jaan jaan jaanu 恋人 彼氏 彼女 愛しい 宝贝 寶貝 亲爱的 親愛的 달링 자기야 милый любимый дорогой حبيبي حبيبتي عزيزي प्रिय ที่รัก αγαπημενη;😘|2|kiss kisses kissing kissed cium ciuman mencium beso besos baiser embrasser bacio baci baciare beijo beijos beijar kuss kusse kussen opucuk halik hinalikan chumma chumban kisu キス 接吻 亲吻 親吻 吻 입맞춤 키스 поцелу целов قبلة تقبيل चुंबन किस จูบ φιλι;🤗|2|hug hugs hugging embrace cuddle pelukan peluk memeluk abrazo abrazar abrazos calin etreindre abraco abracar umarmung umarmen abbraccio abbracciare kucak yakap gale lagana hagu dakishimeru 抱擁 抱きしめ ハグ 拥抱 擁抱 抱 포옹 안아 объят обним عناق حضن गले_लगाना आलिंगन กอด αγκαλια;🫂|2|friend friends sahabat teman kawan amigo amiga amigos ami amie amis freund freunde amico amica arkadas dost kaibigan yaar tomodachi 友達 友 朋友 친구 друг подруга صديق أصدقاء दोस्त मित्र เพื่อน φιλος;👪|1|mother father mom dad mama papa family brother sister son daughter child children ibu ayah bapak keluarga kakak adik anak saudara madre padre familia hermano hermana hijo hija famille frere soeur fils fille enfant mae pai irmao irma filho filha crianca mutter vater familie bruder schwester sohn tochter kind famiglia fratello sorella figlio figlia bambino anne baba aile kardes ina ama pamilya kapatid nanay tatay maa baap pita parivar bhai behen beta beti okaasan otousan kazoku 母 父 家族 兄 姉 弟 妹 息子 娘 子供 妈妈 爸爸 家人 兄弟 姐妹 儿子 女儿 孩子 엄마 아빠 가족 아들 мама папа мать отец семь сестр дочь أمي أبي عائلة माँ पिता परिवार भाई बहन बेटा बेटी बच्चा แม่ พ่อ ครอบครัว ลูก μητερα πατερας οικογενεια;✨|1|perfect beautiful pretty gorgeous shine shining shines magic magical sparkle glitter glow glowing sempurna indah cantik bersinar bercahaya ajaib perfecto perfecta hermoso hermosa bonito bonita precioso brillar brillo magia parfait belle beau beaute briller magie brillant perfeito linda lindo brilhar brilho magico perfekt schon hubsch schonheit glanzen scheinen perfetto bello bella bellissima brillare guzel mukemmel parlamak sihir maganda ganda kumikinang mahika sundar khoobsurat chamak jaadu kirei utsukushii kagayaku mahou 綺麗 美しい 輝く 魔法 完璧 キラキラ 完美 美丽 美麗 闪耀 閃耀 아름 예쁘 반짝 마법 완벽 прекрасн красив сия волшеб идеальн جميل جمال سحر ساحر مثالي सुंदर चमक जादू สวย เวทมนตร์ ωραιο ομορφη μαγεια;⏳|1|long last time forever never permanent permanently always eternity eternal ending waiting wait tomorrow yesterday lama selamanya abadi waktu menunggu tunggu nunggu tiempo siempre nunca eterno largo temps toujours jamais eternel attendre longtemps tempo sempre zeit immer nie ewig warten lange mai aspettare zaman sonsuz bekle ilang oras palagi walang_hanggan samay hamesha kabhi intezaar jikan eien itsumo matsu 永遠 時間 いつも 待つ 永远 时间 等待 永恒 영원 시간 항상 기다 вечн всегда никогда время ждать ابدا دائما الوقت انتظار ابدي हमेशा कभी इंतज़ार समय เวลา ตลอดไป αιωνιο παντα ποτε;😵|3|passed_out pingsan pusing mareado mareo desmayado desmayarse etourdi evanoui desmaiar ohnmacht schwindelig svenire stordito bayilmak himatay hilo behosh chakkar kizetsu memai 気絶 目眩 晕 昏倒 暈 기절 어지 обморок головокруж اغماء دوخة बेहोश चक्कर เป็นลม เวียนหัว;😵|2|faint fainted dizzy;😵|1|passed;🥃|2|whiskey whisky wine beer vodka drink drinks drinking drank drunk alcohol booze champagne cocktail tequila rum gin mabuk minum minuman miras bir anggur vino cerveza beber borracho borracha vin biere boire ivre ivresse boisson vinho cerveja bebado bebida wein bier trinken betrunken alkohol schnaps birra bere ubriaco ubriaca sarap sarhos alak sharab daaru peena nasha nashe nomu yoi 酒 飲む 酔 ビール ワイン 喝酒 醉 啤酒 红酒 紅酒 술 맥주 와인 취해 취한 вино пив водк пьян مشروب خمر نبيذ ثمل شراب शराब दारू नशा เหล้า เบียร์ เมา οινος μπυρα;🚬|1|smoke smoking smoked cigarette cigarettes cigar rokok merokok asap cigarro cigarrillo humo fumar fumee fumer fumaca fumo rauch rauchen zigarette sigaretta fumare sigara duman tabako yosi usok sigarilyo dhuaan sigaret 煙 タバコ 煙草 烟 香烟 香煙 抽烟 담배 연기 сигарет дым курит دخان سيجارة सिगरेट บุหรี่ ควัน;🔥|2|fire burn burns burning burned flame flames blaze inferno hot heat api bakar terbakar membakar membara panas nyala fuego fuegos quemar quema llama llamas ardiente feu feux bruler brule flamme flammes chaud fogo queimar queima chama quente feuer brennen brennt heiss hitze fuoco bruciare brucia fiamma caldo ates yanmak alev sicak apoy sunog init aag jalna jalta honoo moeru atsui 火 炎 燃える 熱い 火焰 燃烧 燃燒 熱 불 뜨거 огон пламя горит жар نار حريق اشتعال حار आग जलना गर्मी ไฟ ร้อน ไหม้ φωτια;⚡|1|lightning thunder storm thunderstorm electric electricity shock petir guntur badai listrik kilat rayo trueno tormenta electricidad relampago eclair tonnerre orage tempete electricite trovao tempestade blitz donner gewitter sturm fulmine tuono tempesta yildirim firtina kidlat kulog bagyo bijli toofan kaminari arashi denki 雷 稲妻 嵐 電気 雷电 闪电 暴风雨 暴風雨 번개 천둥 폭풍 гроз молни буря шторм رعد برق عاصفة बिजली तूफ़ान तूफान ฟ้าผ่า พายุ ฟ้าร้อง αστραπη βροντη θυελλα;🌧️|2|rain rainy raining rained drizzle hujan gerimis hujannya lluvia llover llueve pluie pleuvoir chuva chover regen regnen pioggia piovere yagmur ulan umulan baarish barish ame 雨 雨水 下雨 雨天 비가 빗물 비오 дожд ливн مطر امطار बारिश बरसात ฝน βροχη;☀️|1|sun sunny sunrise sunset sunshine summer matahari surya terik cerah mentari musim_panas sol soleil verano ete verao sonne sommer sole estate gunes yaz araw suraj dhoop garmi taiyou natsu 太陽 夏 日光 太阳 阳光 陽光 夏天 해 햇살 여름 태양 солнц лето شمس صيف सूरज धूप ดวงอาทิตย์ แดด ฤดูร้อน ηλιος καλοκαιρι;🌅|1|morning dawn pagi subuh fajar mentari_pagi hari_baru manana amanecer madrugada matin aube aurore manha amanhecer aurora morgen morgens sonnenaufgang mattina alba sabah safak umaga subah savera bhor ohayou 朝 朝日 夜明け 早晨 早上 清晨 黎明 아침 새벽 утро рассвет утром صباح فجر شروق सुबह सवेरा भोर เช้า รุ่งอรุณ πρωι αυγη;⭐|1|star stars starry bintang estrella estrellas etoile etoiles estrela estrelas stern sterne stelle stella yildiz bituin tara sitare hoshi 星 星星 별 звезд نجمة نجوم तारा सितारे ดาว αστερι;☁️|1|sky cloud clouds cloudy langit awan mendung nube nubes nublado ciel nuage nuages nuvem nuvens himmel wolke wolken nuvola nuvole gokyuzu bulut ulap aasman badal sora kumo 空 天空 雲 云 云朵 雲朵 하늘 구름 небо облак سماء غيوم سحاب आसमान बादल ท้องฟ้า เมฆ ουρανος συννεφο;🌊|1|ocean sea wave waves tide drown drowning sink sinking swim lake river water laut samudra ombak gelombang lautan tenggelam mar oceano ola olas mer ocean vague vagues noyer onda ondas afogar meer ozean welle wellen ertrinken mare annegare deniz okyanus dalga dagat karagatan alon umi nami 海 波 溺れる 海洋 大海 海浪 溺水 바다 파도 моря море волн океан بحر موج محيط غرق समुद्र लहर सागर ทะเล คลื่น มหาสมุทร θαλασσα κυμα;🌲|1|tree trees forest wood woods mountain mountains hill field grass pohon hutan gunung bukit rumput padang arbol bosque montana monte campo hierba arbre foret montagne colline herbe arvore floresta montanha colina grama baum wald berg gebirge hugel wiese gras albero foresta montagna collina erba agac orman tepe bundok burol damo ped jungle pahad ghaas 木 森 山 丘 草 树 樹 森林 山脉 草地 나무 숲 산 언덕 풀 дерев лесу лесом лесн горы гора холм трав شجرة غابة جبل عشب पेड़ जंगल पहाड़ घास ต้นไม้ ป่า ภูเขา หญ้า δεντρο δασος βουνο;🍂|1|autumn leaves leaf withered musim_gugur daun gugur otono hojas hoja automne feuilles feuille outono folhas folha herbst blatter laub autunno foglie foglia sonbahar yaprak yapraklar dahon patjhad pattey pattiyan momiji happa 秋 紅葉 落ち葉 秋天 落叶 落葉 가을 낙엽 осень листья خريف أوراق ورقة पतझड़ पत्ते ใบไม้ ฤดูใบไม้ร่วง φθινοπωρο φυλλα;🌈|1|rainbow pelangi arcoiris regenbogen arcobaleno niji 虹 彩虹 무지개 радуг इंद्रधनुष รุ้ง;🌍|1|world earth planet universe dunia bumi alam_semesta mundo tierra planeta universo monde terre univers terra welt erde universum mondo dunya daigdig sansar duniya prithvi sekai chikyuu 世界 地球 宇宙 세계 지구 우주 земля вселенная планета عالم أرض كون الدنيا दुनिया धरती ब्रह्मांड โลก จักรวาล κοσμος;🎤|1|sing sings singing sang song songs voice voices singer lyrics nyanyi bernyanyi menyanyi lagu suara penyanyi cantar canta cancion canciones voz cantante chanter chanson voix chanteur cancao cancoes cantor singen lied lieder stimme sanger cantare canzone voce sarki sesi sarkici kanta awit boses gaana awaaz gayak utau uta koe 歌 歌う 声 歌手 唱 歌曲 声音 聲音 노래 목소리 가수 песн пою голос певец أغنية غناء صوت مغني गाना गीत आवाज़ आवाज เพลง ร้องเพลง เสียง τραγουδι φωνη;🎵|1|music melody tune tunes rhythm beat beats guitar piano violin drum drums musik melodi irama gitar musica melodia ritmo guitarra musique melodie rythme guitare violao melodie rhythmus gitarre muzik ritim gitar tugtog himig sangeet dhun ongaku merodi 音楽 メロディ リズム ギター 音乐 音樂 旋律 节奏 節奏 吉他 음악 멜로디 리듬 기타 музык мелоди ритм гитар موسيقى لحن إيقاع غيتار संगीत धुन ताल ดนตรี ทำนอง จังหวะ μουσικη μελωδια;🎶|1|oh ooh ohh oooh ooo ah aah ahh woah whoa woo yeah yea nana lala hey ay ayy uh uhh mm mmm hmm doo hoo;🎉|2|birthday party celebrate celebration cumpleanos fiesta fete anniversaire festa aniversario geburtstag feier compleanno kaarawan pesta ulang_tahun selamat_ulang_tahun 誕生日 パーティー 祝う 生日 派对 派對 庆祝 慶祝 생일 파티 축하 день_рождения праздник вечеринка عيد_ميلاد حفلة احتفال जन्मदिन पार्टी วันเกิด ปาร์ตี้ γενεθλια;🎁|2|gift gifts present presents hadiah kado regalo cadeau presente geschenk hediye handog tohfa upahar プレゼント 礼物 禮物 선물 подарок هدية उपहार तोहफ़ा ของขวัญ δωρο;👁️|1|eyes eye gaze stare mata matamu ojos ojo mirada yeux oeil regard olhos olho augen auge blick occhi occhio goz gozler tingin aankhen aankh nazar 目 眼 眼睛 눈동자 시선 глаз взгляд عيون عين نظرة आँखें आँख नज़र ตา ดวงตา ματια;🤝|1|hand hands hold holding touch fingers tangan genggam menggenggam sentuh mano manos tocar sostener main mains toucher tenir mao maos segurar hande halten beruhrung ruhren mani toccare tenere eller tutmak dokunmak kamay hawak hawakan haath haathon chhuna pakadna yubi 手 握る 触れる 手指 握 触摸 觸摸 손 잡 만지 рук держ يد يدين لمس हाथ छूना ฝ่ามือ มือ จับ χερι;😊|1|smile smiles smiling happy happiness joy joyful cheerful glad senyum tersenyum bahagia senang gembira riang ceria sonrisa sonreir feliz felicidad alegria contento sourire heureux joie bonheur sorriso sorrir felicidade lacheln glucklich gluck freude frohlich felice felicita gioia sorridere gulumse mutlu mutluluk sevinc ngiti masaya tuwa muskaan khush khushi hansi muskurana egao ureshii shiawase tanoshii 笑顔 笑う 嬉しい 幸せ 楽しい 微笑 开心 開心 快乐 快樂 幸福 高兴 高興 웃 행복 기쁨 즐거 улыб счасть радост весел ابتسامة سعيد سعادة فرح ابتسم मुस्कान खुश खुशी हंसी ยิ้ม สุข มีความสุข ดีใจ χαμογελο χαρα ευτυχια;😂|1|laugh laughs laughing laughter funny joke jokes haha lol tawa tertawa ketawa lucu candaan risa reir reirse gracioso chiste rire rigole drole blague riso rir engracado piada lachen lacht lustig witz ridere divertente scherzo gulmek komik espri halakhak hasna haso hansna hasi warau owarai waraigoe 笑 笑い 大笑い 爆笑 哈哈 搞笑 웃음 웃겨 하하 смех смею смешн ضحك ضحكة مضحك हँसी हंसना मज़ाक หัวเราะ ตลก γελιο;💢|2|hate hated hating hatred angry anger mad rage furious scream screaming yell shout benci kebencian marah murka amarah teriak berteriak enojado enfadado ira odio odiar gritar rabia furia colere haine crier furieux fureur raiva odiar furioso wut wutend hass hassen schreien zorn arrabbiato rabbia odiare gridare kizgin ofke nefret bagirmak galit poot sigaw naraz nafrat chillana ikari okoru nikumu sakebu 怒り 怒る 憎しみ 憎い 叫ぶ 生气 生氣 愤怒 恨 仇恨 尖叫 화 분노 증오 미워 злой злость гнев ярость ненавиж крик غضب غاضب كره حقد صراخ गुस्सा क्रोध नफ़रत चीखना โกรธ เกลียด ตะโกน θυμος μισος;😱|2|fear afraid scared terror terrified panic fright scary nightmare monster takut ketakutan ngeri panik teror seram mimpi_buruk miedo asustado pesadilla monstruo peur effroi cauchemar monstre medo assustado pesadelo monstro angst furcht schrecken albtraum paura spavento incubo mostro korku korkmak kabus canavar takot kinatatakutan halimaw bhay darna dara ofuku kowai kyoufu akumu kaibutsu 怖い 恐怖 悪夢 怪物 恐惧 恐懼 害怕 噩梦 惡夢 怪兽 怪獸 두려움 무서 공포 악몽 괴물 страх боязн ужас кошмар монстр خوف مخيف رعب كابوس وحش डर भय राक्षस กลัว ความกลัว ฝันร้าย อสูร φοβος τρομος εφιαλτης;💥|2|mistake mistakes crash crashed explode explosion bomb boom shatter shattered smash collapse ruin ruined destroy destroyed destruction break_down kesalahan salah hancur ledakan meledak bom runtuh rusak merusak hancurkan error errores equivocado equivocacion explotar romper destruir destruccion bomba ruina erreur erreurs exploser detruire erro erros explodir explosao destruicao fehler explodieren zerstoren zerstort errore errori esplodere esplosione distruggere rovina hata hatalar patlamak patlama yikmak yikim pagkakamali sumabog pagsabog sirain galti galtiyaan dhamaka tabaah barbad bakuhatsu machigai hakai 間違い 爆発 破壊 失敗 错误 錯誤 爆炸 破坏 破壞 毁灭 毀滅 실수 폭발 파괴 ошибк взрыв разрушен крушение خطأ انفجار دمار تدمير غلطي धमाका गलती तबाह विस्फोट ผิดพลาด ระเบิด ทำลาย λαθος εκρηξη καταστροφη;🧱|1|wall walls brick bricks barrier fence dinding tembok pagar muro pared muros paredes mur murs parede paredes mauer wand wande mauern mura parete duvar duvarlar dingding kabe 壁 塀 墙 牆 墙壁 围墙 벽 стена стены جدار حائط سور दीवार ผนัง กำแพง τοιχος;⛓️|1|chain chains prison trapped cage rantai penjara terjebak sangkar cadena cadenas prision jaula atrapado chaine prisonnier corrente prisao gaiola preso kette gefangnis kafig catena prigione gabbia zincir hapis kafes kadena bilangguan kulungan zanjeer qaid pinjra kusari rouya 牢獄 檻 囚 锁链 鎖鏈 监狱 監獄 笼子 籠子 감옥 쇠사슬 цепь тюрьма клетка سلسلة سجن قفص जंजीर जेल पिंजरा โซ่ คุก กรง αλυσιδα φυλακη;🔑|1|key keys lock locked unlock kunci gembok llave llaves cerradura clef serrure chave fechadura schlussel schloss chiave serratura anahtar kilit susi kandado chaabi taala kagi 鍵 鎖 钥匙 鑰匙 锁 열쇠 자물쇠 ключ замок مفتاح قفل चाबी ताला กุญแจ κλειδι;🕯️|1|candle candles light lights lamp lantern lilin cahaya lampu terang lentera pelita vela velas luz luces lampara bougie lumiere lumieres lampe luzes lampada licht lichter kerze luce candela lume mum isik lamba kandila ilaw diya roshni batti deepak raushni rousoku akari hikari 光 灯 ろうそく 灯り 蠟燭 蜡烛 光芒 燈 灯光 빛 불빛 촛불 свет свеч лампа ضوء نور شمعة مصباح रोशनी दीया मोमबत्ती แสง เทียน ตะเกียง φως κερι;🫥|1|empty nothing numb hollow void blank emptiness kosong hampa mati_rasa nada vacio vacia hueco vide rien creux vazio leer nichts leere taub vuoto niente vuota bos bosluk walang_laman kuch_nahi khaali khali shunya sunn nani munashii karappo kuuhaku 空虚 空っぽ 無 虚無 空虛 虚无 빈 공허 텅 пуст ничего пустота فراغ فارغ لا_شيء خواء खाली शून्य ख़ालीपन ว่างเปล่า ความว่างเปล่า κενο τιποτα;🎭|1|pretend mask masks fake lie lies liar lying actor drama theater theatre pura-pura topeng bohong dusta pembohong sandiwara fingir finjo mascara mentira mentiras mentiroso mentir engano farce mensonge mensonges menteur masque faire_semblant lugen lugner maske tun_als_ob finta maschera bugia bugie bugiardo fingere yalan yalanci nagkukunwari maskara kasinungalingan sinungaling jhooth jhoot naqab dikhawa kamen shibai 嘘 仮面 演技 偽り 谎言 謊言 面具 假装 假裝 演戏 거짓말 가면 위선 ложь лжец маска притвор كذب قناع كذاب تمثيل झूठ नकाब मुखौटा नाटक โกหก หน้ากาก ψεμα μασκα;🏃|1|run runs running ran escape escaping flee chase runaway lari berlari kabur melarikan pelarian pergi_jauh correr corro huir escapar huida escapada fuir courir fuite echapper fugir fuga laufen rennen fliehen flucht weglaufen entkommen correre fuggire scappare kacmak kaci kosmak tumakbo tumakas takas daudna bhaagna bhag bhaag palayan hashiru nigeru nige 走る 逃げる 逃走 逃げ 跑 跑步 逃跑 逃 달리 도망 달려 бежать побег убежать сбежал هرب يهرب جري ركض भागना दौड़ना भाग भागो วิ่ง หนี หลบหนี τρεξιμο φυγη;🚗|1|car cars drive driving drove road roads highway street streets mobil kendaraan jalan jalanan kebut coche carro conducir manejar camino carretera calle voiture conduire route rue dirigir estrada rua auto fahren strasse macchina guidare strada araba surmek yol sokak kotse magmaneho daan kalsada gaadi gadi sadak rasta kuruma doro michi 車 汽车 汽車 开车 開車 公路 道路 운전 도로 машин дорог улиц ехать سيارة طريق شارع قيادة गाड़ी सड़क रास्ता รถ ถนน ขับรถ αυτοκινητο δρομος;✈️|1|plane airplane aircraft fly flying flew flight airport wings wing pesawat terbang bandara penerbangan sayap avion volar vuelo aeropuerto alas voler vol aeroport ailes aviao voar voo aeroporto asas flugzeug fliegen flug flughafen flugel aereo volare volo ali ucak ucmak ucus havaalani kanat eroplano lumipad lipad paliparan pakpak jahaz udna udaan pankh hikouki tobu tsubasa 飛行機 飛ぶ 空港 翼 飞机 飛機 飞 飛 机场 機場 翅膀 비행기 날다 날아 공항 날개 самолет летать полет طائرة طيران يطير مطار جناح उड़ना उड़ान पंख เครื่องบิน บิน ปีก αεροπλανο πετω;🐦|1|bird birds burung merpati paloma pajaro pajaros ave aves oiseau oiseaux passaro passaros vogel uccello uccelli kus kuslar ibon pakshi chidiya panchi tori 鳥 小鳥 鸟 小鸟 새 птиц طائر عصفور طيور पक्षी चिड़िया นก πουλι;📞|2|call calls calling phone telephone ring telefon telepon telpon menelepon nelpon hubungi panggil panggilan llamar llamada telefono llamame appeler appel telephone appelle ligar ligacao telefone alo anrufen anruf chiamare chiamata aramak arama tawag telepono fone denwa moshimoshi 電話 电话 打电话 通话 전화 телефон звонок звон اتصال هاتف مكالمة फोन कॉल โทรศัพท์ โทร τηλεφωνο;💌|1|letter letters mail email message messages surat pesan kirim carta cartas mensaje mensajes lettre courrier mensagem brief briefe nachricht lettera messaggio mektup mesaj liham mensahe chitthi patra sandesh tegami meeru 手紙 メッセージ 信 书信 短信 信息 편지 메시지 письм сообщен رسالة خطاب चिट्ठी संदेश จดหมาย ข้อความ γραμμα μηνυμα;🪞|1|mirror mirrors reflection reflect cermin refleksi espejo reflejo miroir reflet espelho reflexo spiegel spiegelbild specchio riflesso ayna yansima salamin aaina darpan kagami 鏡 镜子 鏡子 거울 зеркал مرآة مراة आईना दर्पण กระจก καθρεπτης;💰|1|money gold rich cash dollar dollars coin coins pay paid price expensive wealth poor uang duit emas kaya miskin harga rupiah dinero oro rico pobre dolares moneda argent riche pauvre prix dinheiro ouro geld reich denaro ricco povero altin zengin fakir parasi ginto mayaman mahirap paisa ameer gareeb dhan kane okane お金 金 金持ち 貧乏 金钱 金錢 钱 錢 黄金 有钱 돈 금 부자 가난 деньг золот богат бедн مال ذهب فلوس غني فقير पैसा अमीर गरीब เงิน ทอง รวย จน χρημα χρυσος πλουσιος;👑|1|crown king queen prince princess royal throne kingdom emperor raja ratu mahkota pangeran putri kerajaan takhta rey reina corona principe princesa trono reino roi reine couronne prince princesse trone royaume rei rainha coroa konig konigin krone prinz prinzessin thron regina principessa regno kral kralice sultan reyna korona prinsipe prinsesa rani taj badshah maharaja ouji ouka kingu 王 女王 王子 姫 王冠 国王 皇帝 公主 皇后 왕 여왕 왕자 공주 왕관 король королев корона принц принцесс царь تاج ملك ملكة أمير أميرة عرش राजा रानी राजकुमार ताज सिंहासन กษัตริย์ ราชินี มงกุฎ เจ้าชาย βασιλιας βασιλισσα;👻|2|soul spirit souls jiwa roh arwah alma espiritu esprit espirito seele geist anima spirito ruh ruhum kaluluwa atma aatma rooh tamashii 魂 精神 霊 灵魂 靈魂 영혼 душа дух روح आत्मा रूह วิญญาณ ψυχη;💪|1|strong strength brave courage fight fighting warrior survive survivor kuat kekuatan berani keberanian berjuang pejuang bertahan fuerte fuerza valiente valor luchar lucha guerrero sobrevivir fort force brave combattre lutter guerrier survivre forte forca coragem lutar guerreiro sobreviver stark starke kraft mut kampfen krieger uberleben forza coraggio combattere guerriero sopravvivere guclu guc cesaret savas dovus lakas matapang lumaban mandirigma balwan taqat himmat ladna yoddha takkar tsuyoi yuuki tatakau senshi 強い 勇気 戦う 戦士 强大 勇敢 战斗 戰鬥 战士 力量 힘 강한 용기 싸우 전사 сильн смел воин قوي قوة شجاع شجاعة محارب قتال मजबूत ताकत हिम्मत लड़ना योद्धा เข้มแข็ง แข็งแรง กล้าหาญ ต่อสู้ นักรบ δυνατος δυναμη θαρρος;🛌|1|sleep sleeping slept asleep bed tired exhausted insomnia rest tidur tidurlah ranjang kasur ngantuk lelah capek begadang insomnia dormir duermo dormido cama cansado cansada fatiga descansar dormindo dormiu schlafen schlaf bett mude dormire sonno letto stanco uyumak uyku yatak yorgun matulog tulog kama pagod neend bistar thaka neru nemui nemuri 眠る 寝る ベッド 眠い 疲れ 睡觉 睡覺 睡眠 床 疲惫 疲憊 累 잠 침대 피곤 спать спит постель устал усталост نوم نام سرير تعبان متعب नींद बिस्तर थका นอน หลับ เตียง เหนื่อย ύπνος κρεβατι κουρασμενος;🕊️|1|peace free freedom freed release let_go calm quiet silent silence peaceful damai bebas kebebasan merdeka tenang hening diam paz libre libertad calma silencio paix liberte calme liberdade ruhe frieden freiheit frei stille pace liberta libero silenzio huzur ozgur ozgurluk sessiz kapayapaan malaya tahimik shanti azaad aazadi khamosh chup heiwa jiyuu shizuka chinmoku 平和 自由 静か 沈黙 和平 安静 寂静 沉默 평화 자유 고요 침묵 свобод тишин покой سلام حرية هدوء صمت शांति आज़ादी खामोशी चुप สันติ อิสระ เงียบ ειρηνη ελευθερια;🤔|1|why maybe perhaps wonder wondering question questions confused doubt tanya bertanya pertanyaan mungkin bingung ragu heran apakah mengapa kenapa preguntar pregunta quizas tal_vez duda confundido pourquoi peut-etre doute porque talvez duvida duvidar warum vielleicht frage zweifel perche forse dubbio belki sorgu supheli bakit siguro tanong shayad sawal shak 疑問 多分 疑い 迷い 疑问 也许 也許 疑惑 迷茫 의문 아마 의심 혼란 может вопрос сомнен почему ربما سؤال شك لماذا शायद सवाल शक क्यों อาจจะ คำถาม สงสัย γιατι ισως;🥺|1|please beg begging plead stay tolong mohon kumohon jangan_pergi por_favor ruego quedate bitte bleib lutfen pakiusap onegai お願い 拜托 請 부탁 пожалуйста останься رجاء من_فضلك कृपया रुको กรุณา;☕|1|coffee tea kopi teh cafe cafes cafecito cha chai kahve cay 茶 咖啡 コーヒー 커피 кофе чай قهوة شاي कॉफी चाय กาแฟ ชา καφες τσαι;🍽️|1|food eat eating ate hungry dinner lunch breakfast makan makanan lapar nasi roti comida comer hambre cena almuerzo desayuno nourriture manger faim diner dejeuner fome jantar almoco essen hunger abendessen fruhstuck cibo mangiare fame pranzo yemek kain gutom pagkain khana bhookh tabemono taberu 食べ 食事 お腹 食物 吃饭 吃飯 饿 餓 吃 먹 밥 배고 еда есть голод обед ужин طعام أكل جوع غداء عشاء खाना भूख भोजन กิน อาหาร หิว φαγητο πεινα;🏙️|1|city town kota desa ciudad pueblo ville cidade stadt citta sehir lungsod shehar machi toshi 都市 街 城市 城鎮 도시 город مدينة शहर เมือง πολη;🦸|3|hero heroes heroic superhero champion brave pahlawan jagoan heroi heroe held heros eroe kahraman bayani hiro ヒーロー 英雄 영웅 герой بطل नायक วีรบุรุษ ฮีโร่ ηρωας;🎤|2|sing singing sang sung singer vocal vocals nyanyi menyanyi bernyanyi penyanyi cantar canto cantas cantando chanter chante cantante singen singt sanger cantare cantante sarki sarkici kumanta gaana 歌う 歌手 唱 唱歌 노래하 가수 петь пою певец يغني غناء गाना_गाना गाता ร้องเพลง ร้อง τραγουδω;🎵|1|song songs music melody tune lagu musik nada lirik cancion canciones musica chanson lied lieder musik canzone sarki kanta awit gana 歌 歌曲 曲 노래 песня песен أغنية अगना गीत เพลง τραγουδι;👨|1|man men guy gentleman male dude pria laki lelaki cowok hombre homme homem mann uomo adam lalaki aadmi 男 男人 男性 남자 мужчина человек رجل आदमी ผู้ชาย ανδρας;👦|1|boy boys lad kid kids child children son sons bocah anak nino chico garcon enfant menino junge kind ragazzo bambino cocuk oglan bata bachcha 少年 男孩 男の子 소년 мальчик ребенок ولد طفل लड़का เด็กชาย αγορι;🚶|3|carry_on carrying_on keep_going go_on move_on press_on lanjut terus_maju teruskan sigue_adelante continuer continuez weitermachen avanti devam ilerle ituloy chalte_raho 前進 続ける 继续 계속 продолжай продолжать استمر जारी_रखो ไปต่อ συνεχιζω;🥁|1|march marches marching marched parade band drum drums trumpet marsh berbaris baris pawai barisan marcha marchar desfile marcher defile marsch marschieren sfilata yuruyus martsa 行進 进军 行军 행진 марш шествие مسيرة परेड เดินขบวน παρελαση;💭|4|memory memories remember remembered remembering recall recollection mind kenangan ingatan memori mengingat ingat teringat recuerdo recuerdos recordar recordo souvenir souvenirs memoire memoria lembrar gedachtnis erinnerung erinnern ricordo ricordi ricordare hatira anilar alaala yaad smriti 思い出 記憶 记忆 回忆 기억 추억 память воспоминание помню ذكرى ذاكرة याद स्मृति ความทรงจำ จำ μνημη;🏳️|2|defeat defeated defeats surrender yield giveup quit kalah dikalahkan menyerah kekalahan derrota derrotado vencido rendirse defaite vaincu abandonner niederlage besiegt aufgeben sconfitta sconfitto sconfitti yenilgi yenildi teslim talo suko haar 負け 敗北 失败 失敗 패배 поражение сдаться هزيمة हार พ่ายแพ้ ήττα;😩|2|weary tired exhausted tiring exhausting fatigue worn lelah capek letih lemas jenuh cansado agotado fatigue fatigue fatigue muede mude stanco stanchi yorgun pagod thakna थका 疲れ つかれ 疲劳 累了 피곤 устал усталый уставший متعب تعب थका เหนื่อย κουρασμενος;🖤|3|widow widows widower janda duda viuda viudo veuve viuvo witwe vedova dul balo vidhwa 未亡人 寡婦 寡妇 과부 вдова أرملة विधवा หญิงม่าย χηρα;🙏|1|believe believes believed believing faith pray prayer percaya yakin keyakinan iman doa berdoa creer fe oracion croire foi priere crer glauben glaube gebet credere fede inanmak dua maniwala bharosa 信じる 信仰 相信 祈り 믿 기도 верить вера молитва يؤمن إيمان صلاة विश्वास प्रार्थना เชื่อ ศรัทธา πιστευω;😒|3|dont_care dont_give whatever cuek bodo_amat masa_bodoh no_importa me_da_igual je_men_fous egal mir_egal non_mi_importa umrumda boeh bahala parwah_nahi 気にしない 无所谓 無所謂 상관없 плевать все_равно مش_مهتم परवाह_नहीं ไม่แคร์;💗|1|care cares caring peduli perhatian cuidado cuidar soin sorgen cura umursamak alaga dekhbhal 気遣い 关心 關心 돌봄 забота اهتمام ดูแล;👻|2|gone ghost ghosts spirit phantom hantu arwah pergi hilang menghilang fantasma fantome geist spettro hayalet multo bhoot 幽霊 幽灵 幽靈 유령 призрак شبح भूत ผี φαντασμα;🖤|1|black hitam negro noir schwarz nero siyah itim kaala 黒 黑 검정 черный أسود काला ดำ μαυρο',EM2={},NL=[];
EMT.split(';').forEach(function(g){var p=g.split('|');p[2].split(' ').forEach(function(w){w=fold(w);if(w&&!(EM2[w]&&EM2[w][1]>=+p[1]))EM2[w]=[p[0],+p[1]]})});
Object.keys(EM2).forEach(function(k){if(/[^a-z_]/.test(k))NL.push([k,EM2[k][0],EM2[k][1]])});
function emoOf(ws){
  var i,j,e,st,f,m={},r=[],sk={},k;
  for(i=0;i<ws.length;i++)if(EMC[ws[i]])return EMC[ws[i]];
  function add(em,w,p){if(!m[em])m[em]=[em,w,p];else if(w>m[em][1])m[em][1]=w}
  for(i=0;i+1<ws.length;i++){e=EM2[fold(ws[i])+'_'+fold(ws[i+1])];if(e){add(e[0],e[1]+.5,i*1e4);sk[i]=sk[i+1]=1}}
  for(i=0;i<ws.length;i++){if(sk[i])continue;
    st=stems(ws[i]);
    for(j=0;j<st.length;j++){e=EM2[st[j]]||(EM[st[j]]?[EM[st[j]],2]:null);if(e){add(e[0],e[1],i*1e4);break}}
    f=st[0];if(/[^a-z]/.test(f))NL.forEach(function(n){var x=f.indexOf(n[0]);if(x>-1)add(n[1],n[2],i*1e4+x)})}
  for(k in m)r.push(m[k]);
  if(!r.length)return '';
  r.sort(function(a,b){return b[1]-a[1]||a[2]-b[2]});
  return r[0][0]}
function build(txt,start,total){
  var X=LX[LGK],out=[],first=true,sec=0,li=0,V=[],open=false,r=rng(7),nb=0;
  function push(T,ind,w,l,raw){var f=flat(T),o={ind:ind,w:w,li:l,red:'',emo:''},tt=0,c=0;
    o.fin=f.F.map(function(ch,i){return {ch:ch,col:f.C[i]}});o.n=f.F.length;o.st=script(f.F,f.C,r);
    o.st.forEach(function(z){tt+=z.w});o.cum=o.st.map(function(z){return (c+=z.w)/tt});
    if(raw){var ws=words(raw);o.red=ws.filter(function(q){return RED.test(q)})[0]||'';if(EMO){o.emo=emoOf(wordsE(raw))||(/\?\s*$/.test(raw)?'🤔':'');o.en=Array.from(o.emo.replace(/\uFE0F/g,'')).length}}
    o.ln=out.length+1;out.push(o)}
  function close(){if(STR&&open&&X.fn[1]){push([[X.fn[1],'p']],0,.4);out[out.length-1].cl=1}open=false}
  txt.split('\n').forEach(function(rw){var l=rw.trim();
    if(!l){close();first=true;sec++;V=[];nb=1;return}
    if(STR&&first){var p=X.fn[0].split('{n}');push([[p[0],'kw'],[sn(['part',String(sec+1)]),'fn'],[p[1],'p']],0,.5);open=true}
    first=false;push(tok(l,li,r,V),STR?1:0,1,li++,l);out[out.length-1].sb=nb;nb=0});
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
  return {typed:S.length,col:c0+S.length,cw:cw,end:c0+S.length,done:done}}
function setSS(v){sc.width=Math.round(SW*v);sc.height=Math.round(H*v)}

var IDE={h:[''],f:[],m:[],p:'',e:'',t2:''};
function ideCfg(){IDE={p:$('ip').value,e:$('ii').value,t2:$('it2').value,h:$('ih').value.split('\n'),f:$('ie').value.split('\n').filter(function(l){return l.trim()}),m:$('itm').value.split('\n')}}
function hl(l){var T=[],m,re=/("[^"]*"|'[^']*')|\b(import|export|from|function|const|let|var|return|default|async|await|if|else|new)\b|([A-Za-z_$][\w$]*)(?=\()|([\w$]+|\s+|.)/g;
  if(/^\s*\/\//.test(l))return [[l,'cm']];
  while(m=re.exec(l))T.push([m[0],m[1]?'str':m[2]?'kw':m[3]?'fn':'pl']);return T}
function sceneIDE(t,dt,th){
  var F=44,LH2=66,SB=250,TT=70,BC=190,CT=204,TPH=500,SBH=64,fs0=FS,ln0=LN,i,idx=-1,info=null;
  FS=F;for(i=0;i<L.length;i++)if(t>=L[i].s)idx=i;
  gl=0;if(GL&&idx>=0&&L[idx].red){var dg=t-(L[idx].s+L[idx].d*.72);if(dg>=0&&dg<.6)gl=1-dg/.6}
  cur+=(Math.max(0,idx)-cur)*Math.min(1,dt*9);
  var hn=IDE.h.length,ET=H-SBH-TPH,cap=Math.floor((ET-CT)/LH2),top=Math.max(0,Math.round(cur)+hn+3-cap),EX=SB+110;
  function rowY(r){return CT+(r-top+.5)*LH2}
  function num(r,on){s.font='500 28px '+FONT;s.textAlign='right';s.fillStyle=on?'#c6c6c6':'#6e7681';s.fillText(String(r+1),SB+80,rowY(r));s.textAlign='left'}
  s.textBaseline='middle';s.textAlign='left';
  s.fillStyle=th.bg;s.fillRect(-M,0,SW,H);
  s.fillStyle='#2b2b2b';s.fillRect(-M,0,SW,TT);
  ['#ff5f56','#ffbd2e','#27c93f'].forEach(function(c,k){s.fillStyle=c;s.beginPath();s.arc(40+k*40,TT/2,11,0,7);s.fill()});
  s.font='500 26px '+FONT;s.textAlign='center';s.fillStyle='#9da5b4';s.fillText(IDE.p+' - '+IDE.e+'  '+FN,W/2+SB/2,TT/2);s.textAlign='left';
  var tw=Math.max(300,FN.length*17+110);
  s.fillStyle=th.bar;s.fillRect(SB,TT,SW,BC-TT-50);s.fillStyle=th.bg;s.fillRect(SB,TT,tw,BC-TT-50);s.fillStyle=th.ac||'#007acc';s.fillRect(SB,TT,tw,4);
  s.fillStyle=LG[4];s.beginPath();s.arc(SB+28,TT+38,10,0,7);s.fill();
  s.font='500 28px '+FONT;s.fillStyle='#e6e6e6';s.fillText(FN,SB+50,TT+38);
  s.font='500 26px '+FONT;s.fillStyle='#9da5b4';s.fillText(IDE.t2,SB+tw+24,TT+38);
  s.font='500 24px '+FONT;s.fillStyle='#8b949e';s.fillText('src > app > studio > '+FN,SB+24,BC-25);
  s.fillStyle=th.bar;s.fillRect(-M,TT,M+SB,H-TT-SBH);
  /* explorer gaya VS Code: font UI, indent 16px, panah folder, ikon file berwarna, teks dipotong (...) kalau kepanjangan */
  var UI='-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif',RH=34,fx0=TT+74,FC={ts:'#3178c6',tsx:'#3178c6',js:'#e5c07b',jsx:'#e5c07b',json:'#cbcb41',css:'#8a6bd1',html:'#e34c26',md:'#519aba',py:'#4b8bbe',java:'#e76f00',php:'#8892bf',rs:'#dea584',go:'#00add8',sh:'#89e051'};
  s.save();s.beginPath();s.rect(0,TT,SB,H-TT-SBH);s.clip();
  s.font='500 20px '+UI;s.fillStyle='#bbbbbb';s.fillText('EXPLORER',20,TT+32);
  s.fillStyle='#bbbbbb';s.fillText('\u2026',SB-30,TT+32);
  IDE.f.slice(0,Math.floor((H-SBH-fx0-20)/RH)).forEach(function(f,k){
    var lv=Math.floor(f.match(/^ */)[0].length/2),nm2=f.trim(),fo=/\/$/.test(nm2),nmx=nm2.replace(/\/$/,''),y=fx0+k*RH,bx=12+lv*16,tx2=bx+18,ext=(nmx.split('.').pop()||'').toLowerCase(),act=nmx==FN,mxc=Math.floor((SB-8-tx2)/10.2);
    if(act){s.fillStyle='rgba(255,255,255,.1)';s.fillRect(0,y-RH/2,SB,RH)}
    if(fo){s.fillStyle='#c5c5c5';s.beginPath();s.moveTo(bx+2,y-3);s.lineTo(bx+12,y-3);s.lineTo(bx+7,y+4);s.closePath();s.fill()}
    else{s.fillStyle=FC[ext]||'#8b949e';s.beginPath();s.arc(bx+7,y,5,0,7);s.fill()}
    s.font='400 20px '+UI;s.fillStyle=act?'#ffffff':'#cccccc';
    s.fillText(nmx.length>mxc?nmx.slice(0,Math.max(1,mxc-1))+'\u2026':nmx,tx2,y)});
  s.restore();
  if(idx>=0){s.fillStyle=th.hl;s.fillRect(SB,rowY(hn+idx)-LH2/2,SW,LH2)}
  s.save();s.beginPath();s.rect(SB,BC,SW,ET-BC);s.clip();
  s.font='500 '+F+'px '+FONT;
  IDE.h.forEach(function(l,r){var y=rowY(r),x0=EX;if(y<CT||y>ET)return;num(r,false);s.font='500 '+F+'px '+FONT;
    hl(l).forEach(function(z){s.fillStyle=PAL[z[1]]||PAL[''];s.fillText(z[0],x0,y);x0+=s.measureText(z[0]).width})});
  camX=EX;LN=false;
  for(i=0;i<=idx;i++){var r=hn+i,y=rowY(r);if(y<CT||y>ET)continue;num(r,i==idx);s.font='500 '+F+'px '+FONT;
    var q=drawLine(L[i],y,1,t,i==idx,t>=L[i].e||i<idx);if(i==idx)info=q}
  LN=ln0;
  var cr=hn+L.length,cy2=rowY(cr);
  if(cy2>=CT&&cy2<=ET){num(cr,false);s.font='500 '+F+'px '+FONT;s.fillStyle='#ffd700';s.fillText('}',EX,cy2)}
  var fy=rowY(idx>=0?hn+idx:hn-1);FX=EX+60;FY=fy;
  if(info){var o2=L[idx],cx=EX+info.col*info.cw,typing=!info.done&&t>=o2.s,on=typing||Math.floor(t*2.2)%2==0,hc=['#ffd24a','#ff7aa8','#7cf0ff','#9dff8a'][Math.floor(t*1.5)%4];
    CURLN=hn+idx+1;CURCOL=info.col+1;FX=cx+6;
    if(on){s.fillStyle=hc;s.shadowColor=hc;s.shadowBlur=20;s.fillRect(cx+2,fy-F*.58,6,F*1.16);s.shadowBlur=0}}
  s.restore();
  var ty=ET;s.fillStyle=th.bg;s.fillRect(SB,ty,SW,TPH);s.fillStyle='#3c3c3c';s.fillRect(SB,ty,SW,2);
  var tx=SB+24;s.font='500 24px '+FONT;
  ['Problems','Output','Debug Console','Terminal','Ports','Playwright'].forEach(function(n){var w=s.measureText(n).width,a2=n=='Terminal';
    s.fillStyle=a2?'#fff':'#9da5b4';s.fillText(n,tx,ty+36);if(a2){s.fillStyle=th.ac||'#007acc';s.fillRect(tx,ty+58,w,3)}tx+=w+36});
  s.font='500 28px '+FONT;
  IDE.m.slice(0,Math.floor((TPH-110)/40)).forEach(function(l,k){var q2=l.trim();s.fillStyle=q2[0]=='✓'?'#3fb950':q2[0]=='▲'?'#c792ea':'#cccccc';s.fillText(l,SB+30,ty+104+k*40)});
  s.fillStyle=th.sb||'#007acc';s.fillRect(-M,H-SBH,SW,SBH);s.font='500 28px '+FONT;s.fillStyle='#fff';
  s.fillText('main   0 errors',24,H-SBH/2);s.textAlign='right';s.fillText('Ln '+CURLN+', Col '+CURCOL+'   '+LG[0],W-24,H-SBH/2);s.textAlign='left';
  s.globalAlpha=1;s.shadowBlur=0;FS=fs0}
function scene(t,dt,th){
  var ssf=sc.width/SW;s.setTransform(ssf,0,0,ssf,M*ssf,0);
  s.fillStyle=th.bg;s.fillRect(-M,0,SW,H);s.font='600 '+FS+'px '+FONT;s.textBaseline='middle';s.textAlign='left';
  if(th.st=='i')return sceneIDE(t,dt,th);
  var idx=-1,i;for(i=0;i<L.length;i++)if(t>=L[i].s)idx=i;
  gl=0;if(GL&&idx>=0&&L[idx].red){var dg=t-(L[idx].s+L[idx].d*.72);if(dg>=0&&dg<.6)gl=1-dg/.6}
  var tgt=Math.max(0,idx);cur+=(tgt-cur)*Math.min(1,dt*9);
  var cy=H*.42;
  s.fillStyle=th.hl;s.fillRect(-M,cy-LH/2,SW,LH);s.fillStyle=th.ln;s.fillRect(-M,cy-LH/2,SW,2);s.fillRect(-M,cy+LH/2-2,SW,2);
  var info=null,cw=s.measureText('M').width;
  if(idx>=0){var o=L[idx],full=t>=o.e;
    var y0=cy+LH/2;s.save();s.translate(0,2*y0);s.scale(1,-1);drawLine(o,cy,.22,t,false,full);s.restore();
    var g=s.createLinearGradient(0,y0,0,y0+LH*1.3);g.addColorStop(0,'rgba(0,0,0,0.35)');g.addColorStop(1,th.bg);s.fillStyle=g;s.fillRect(-M,y0+3,SW,LH*1.6)}
  for(i=0;i<=idx;i++){var yy=cy+(i-cur)*LH;if(Math.abs(yy-cy)>H*.62)continue;
    var d=Math.abs(i-cur),al=i==idx?1:Math.max(.14,.75-d*.2),r=drawLine(L[i],yy,al,t,i==idx,t>=L[i].e||i<idx);if(i==idx)info=r;
    if(LN){s.globalAlpha=al;s.fillStyle=th.bg;s.fillRect(0,yy-LH/2,GUT-8,LH);if(i==idx){s.fillStyle=th.hl;s.fillRect(0,yy-LH/2,GUT-8,LH)}
      s.fillStyle=i==idx?'#b8c2cf':'#5b6573';s.font='600 44px '+FONT;s.textAlign='right';s.fillText(String(L[i].ln),GUT-34,yy);s.textAlign='left';s.font='600 '+FS+'px '+FONT;s.globalAlpha=1}}
  if(info){var o2=L[idx],done=info.done,gx=LN?GUT:0;CURLN=o2.ln;CURCOL=info.col+1;
    camX+=(Math.min(70,W*.6-info.col*info.cw-gx)-camX)*Math.min(1,dt*(GLOK?3:7));
    var cx=camX+gx+info.col*info.cw,fxx=(FX=cx+6,FY=cy),typing=!done&&t>=o2.s,on=typing||Math.floor(t*2.2)%2==0;
    if(on){var hc=['#ffd24a','#ff7aa8','#7cf0ff','#9dff8a'][Math.floor(t*1.5)%4];s.fillStyle=hc;s.shadowColor=hc;s.shadowBlur=36;s.fillRect(cx+4,cy-FS*.58,12,FS*1.16);s.shadowBlur=0}
    if(done&&o2.red){var bx=camX+gx+info.end*info.cw+cw*.8+(o2.emo?FS*1.2*(o2.en||1):0),bw=(o2.red.length+3)*cw*.42+60;s.fillStyle='rgba(255,45,85,.22)';s.strokeStyle=PAL.err;s.lineWidth=3;s.beginPath();s.roundRect?s.roundRect(bx,cy-38,bw,76,10):s.rect(bx,cy-38,bw,76);s.fill();s.stroke();s.fillStyle='#ff6a86';s.font='600 40px '+FONT;s.fillText('\u2298 '+o2.red,bx+20,cy+2);s.font='600 '+FS+'px '+FONT}}if(GLOK)chrome(th,s)}
function chrome(th,x){
  var st=th.st;x.save();x.textBaseline='middle';x.textAlign='left';
  if(st=='v'){x.fillStyle=th.bar;x.fillRect(-M,0,SW,100);x.fillStyle=th.bg;x.fillRect(0,12,Math.max(420,FN.length*22+120),88);x.fillStyle=th.ac;x.fillRect(0,12,Math.max(420,FN.length*22+120),5);
    x.fillStyle=LG[4];x.beginPath();x.arc(44,58,12,0,7);x.fill();x.fillStyle='#d4d4d4';x.font='500 36px '+FONT;x.fillText(FN,72,58);
    x.fillStyle=th.sb;x.fillRect(-M,H-72,SW,72);x.fillStyle='#fff';x.font='500 30px '+FONT;x.fillText('main   0 errors',24,H-36);x.textAlign='right';x.fillText('Ln '+CURLN+', Col '+CURCOL+'   '+LG[0],W-24,H-36)}
  else if(st=='t'||st=='p'){x.fillStyle=th.bar;x.fillRect(-M,0,SW,96);['#ff5f56','#ffbd2e','#27c93f'].forEach(function(c,i){x.fillStyle=c;x.beginPath();x.arc(48+i*44,48,13,0,7);x.fill()});
    x.fillStyle='#c8ccd2';x.font='500 32px '+FONT;x.textAlign='center';x.fillText(th.tt||(st=='p'?'root@vps: ~':'user@host: ~'),W/2,48);
    x.textAlign='left';x.fillStyle='#8fe388';x.font='600 38px '+FONT;x.fillText((th.pr||(st=='p'?'root@vps:~#':'$'))+' '+LG[5]+' '+FN,28,150)}
  else if(st=='n'){x.fillStyle=th.bar;x.fillRect(-M,0,SW,96);x.fillStyle='#111';x.font='600 34px '+FONT;x.fillText('GNU nano 6.2',32,48);x.textAlign='center';x.fillText(FN,W/2,48);
    x.fillStyle=th.bar;x.font='500 26px '+FONT;x.fillText('[ Read '+L.length+' lines ]',W/2,H-112);x.textAlign='left';
    [['^G','Help'],['^O','Write Out'],['^W','Where Is'],['^X','Exit']].forEach(function(k,i){var x0=24+i*262;x.fillStyle=th.bar;x.fillRect(x0,H-60,50,40);x.fillStyle='#111';x.font='600 24px '+FONT;x.fillText(k[0],x0+7,H-39);x.fillStyle=th.bar;x.font='500 24px '+FONT;x.fillText(k[1],x0+60,H-39)})}
  x.restore()}
var GLOK=false,c3,g3,gp3,gu={},FX=W*.4,FY=H*.42,CS={lz:0,y:0,p:0,r:0,w:0,tx:W*.4,ty:H*.42,fx:W*.4,fy:H*.42};
var GVS='#version 300 es\nvoid main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}';
var GFS=['#version 300 es','precision highp float;','uniform sampler2D T;uniform vec3 P,F,R,U,ac,bgc;uniform vec2 tn,wh,fc,rs;uniform float D,tm,bt,gk,ca,ox,dk,bl;out vec4 o;',
'float h(float n){return fract(sin(n*91.345)*47453.5453);}',
'float ins(vec2 p){return step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);}',
'vec3 tx(vec2 p,float l){return mix(bgc,texture(T,p,l).rgb,ins(p));}',
'vec3 tl(vec2 p,float l){return mix(bgc,textureLod(T,p,l).rgb,ins(p));}',
'void main(){vec2 q=gl_FragCoord.xy/rs*2.-1.;vec3 d=normalize(F+q.x*tn.x*R+q.y*tn.y*U);',
'vec3 col=vec3(.006,.008,.014)+ac*.08*exp(-dot(q,q)*1.6)*(.8+.6*bt);float t=-P.z/d.z;',
'if(t>0.){vec3 hp=P+d*t;vec2 uv=vec2((hp.x+ox)/wh.x,-hp.y/wh.y);float dep=t*dot(d,F),ps=t*2.*tn.y/rs.y;',
'float sl=floor(gl_FragCoord.y/32.)+floor(tm*30.);if(gk>0.&&h(sl)>.8)uv.x+=(h(sl+7.)-.5)*.06*gk*1080./wh.x;',
'float coc=clamp((abs(dep-D)/D*18.+abs(uv.y-fc.y)*7.)*bl,0.,12.);vec2 su=ps/wh;float lb=log2(1.+coc*.6);vec3 s=vec3(0.);',
'for(int i=0;i<12;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/12.)*coc;vec2 p=uv+vec2(cos(a),sin(a))*r*su;vec3 c=tx(p,lb);',
'if(ca>.0005){vec2 k=(uv-.5)*ca;c.r=tx(p+k,lb).r;c.b=tx(p-k,lb).b;}s+=c;}s/=12.;',
'vec3 b=tl(uv,6.);for(int i=0;i<6;i++){float a=float(i)*1.0472;b+=tl(uv+vec2(cos(a),sin(a))*su*36.,4.5);}b/=7.;',
's+=max(b-.19,0.)*(1.+.3*bt)*1.2;s=mix(s,bgc,smoothstep(0.,.02,max(max(-uv.x,uv.x-1.),max(-uv.y,uv.y-1.))));s=mix(s,bgc,1.-smoothstep(0.,.06,min(uv.x,1.-uv.x)));',
's*=mix(1.,(.62+.6*exp(-pow(length(vec2((uv.x-fc.x)*wh.x/1080.*1.2,(uv.y-fc.y)*.7))*1.8,2.)))*(1.-clamp((dep-D)/D*.6,0.,.55)),dk);',
'col=s;}',
'col*=1.-.5*dk*dot(q*.75,q*.75);col+=(h(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+tm)-.5)*.03;o=vec4(col,1.);}'].join('\n');
function initGL(){try{
  c3=document.createElement('canvas');c3.width=W;c3.height=H;g3=c3.getContext('webgl2',{antialias:false,alpha:false});if(!g3)return false;
  var mk=function(ty,src){var q=g3.createShader(ty);g3.shaderSource(q,src);g3.compileShader(q);if(!g3.getShaderParameter(q,g3.COMPILE_STATUS))throw new Error(g3.getShaderInfoLog(q));return q};
  gp3=g3.createProgram();g3.attachShader(gp3,mk(g3.VERTEX_SHADER,GVS));g3.attachShader(gp3,mk(g3.FRAGMENT_SHADER,GFS));g3.linkProgram(gp3);
  if(!g3.getProgramParameter(gp3,g3.LINK_STATUS))throw new Error(g3.getProgramInfoLog(gp3));
  g3.useProgram(gp3);'T P F R U ac bgc tn wh fc rs D tm bt gk ca ox dk bl'.split(' ').forEach(function(n){gu[n]=g3.getUniformLocation(gp3,n)});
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
/* ===== Direktur kamera mode IDE (meniru pola video contoh) =====
   Pola hasil ukur video: close-up miring yang pelan bergeser -> di akhir bait kamera TARIK MUNDUR ke wide miring
   (seluruh IDE terlihat) -> tahan sebentar -> DORONG MASUK ke baris berikutnya. Arah miring bergantian tiap bait
   (pendulum), jadi gerakannya satu lengkung halus, tanpa lompatan. Semua dijadwalkan dari waktu lirik (L), bukan timer. */
var IDEFOV=Math.tan(24*Math.PI/180),IDEX=360,IDP={L:null,z:null};
function ss(x){x=x<0?0:x>1?1:x;return x*x*x*(x*(x*6-15)+10)}
function idePlan(zo){
  var n=L.length,G=[],D=[],c=null,sb=false,i,k;
  for(i=1;i<n;i++)if(L[i].sb){sb=true;break}
  for(i=0;i<n;i++){
    /* bait baru = baris kosong di lirik (kalau ada); kalau tidak ada, tiap 3 baris. Grup minimal ±3 dtk supaya tidak kedip-kedip */
    var ok=c&&(L[i].s-c.s>=3.2);
    if(!c||(ok&&(sb?L[i].sb:c.n>=3))||(ok&&sb&&c.n>=4)){c={s:L[i].s,n:0};G.push(c)}
    c.b=i;c.n++;c.e=L[i].e}
  D.push({P0:-1e9,P1:-1e9,Q0:(zo?G[0].s+1.2:G[0].s-.35),Q1:0,sg:-1});D[0].Q1=D[0].Q0+(zo?1.1:.85);
  for(k=0;k<G.length;k++){var g=G[k],nx=G[k+1],Tn=nx?nx.s:g.e+.3,Pd=Math.max(.6,Math.min(.95,.4*L[g.b].d));
    g.P1=Tn-.55;g.P0=g.P1-Pd;g.B=nx?Tn-.45:1e9;
    D.push({P0:g.P0,P1:g.P1,Q0:nx?Tn-.35:1e9,Q1:nx?Tn+.5:1e9,sg:k%2?-1:1})}
  return {L:L,z:zo,G:G,D:D}}
function ideShot(t,zo){
  if(!L.length)return {z:1,y:0,p:0,r:0,u:.6,v:.58,w:0,sg:1,ws:1};
  if(IDP.L!==L||IDP.z!==zo)IDP=idePlan(zo);
  var G=IDP.G,D=IDP.D,k=0,i,d,w=0,dd=D[0],wi,li=0;
  while(k<G.length-1&&t>=G[k].B)k++;
  for(i=0;i<D.length;i++){d=D[i];if(t<d.P0||t>=d.Q1)continue;
    wi=t<d.P1?ss((t-d.P0)/(d.P1-d.P0)):t<d.Q0?1:1-ss((t-d.Q0)/(d.Q1-d.Q0));
    if(wi>w){w=wi;dd=d}}
  var g=G[k],sg=k%2?-1:1,te=g.B<1e8?g.P1:g.e,pr=Math.max(0,Math.min(1,(t-g.s)/Math.max(.5,te-g.s)));
  for(i=0;i<L.length;i++)if(t>=L[i].s)li=i;
  var lp=Math.max(0,Math.min(1,(t-L[li].s)/Math.max(.3,L[li].d)));
  var V=[[1.42,11,4.5,.60,.60],[1.55,9,2.8,.64,.55],[1.36,12,5.5,.58,.62],[1.50,10,3.6,.62,.57]][k%4];
  var zc=V[0]*(1+.09*pr)*(1+.035*Math.sin(Math.PI*lp)),yc=sg*(V[1]-15*ss(pr)),pc=V[2]+2*Math.sin(Math.PI*pr),rc=sg*(1.2-2.6*pr);
  var zw=zo?.5:.56,yw=-dd.sg*30,pw=10,rw=-dd.sg*4.5;
  return {z:Math.exp(Math.log(zc)*(1-w)+Math.log(zw)*w),y:yc+(yw-yc)*w,p:pc+(pw-pc)*w,r:rc+(rw-rc)*w,u:V[3],v:V[4],w:w,sg:sg,ws:dd.sg}}
function sdamp(key,tg,w,dt){var V=CS.v||(CS.v={}),v=V[key]||0,e=CS[key]-tg,t1=(v+w*e)*dt,ex=1/(1+w*dt+.48*w*w*dt*dt+.235*w*w*w*dt*dt*dt);V[key]=(v-w*t1)*ex;CS[key]=tg+(e+t1)*ex}
function compose3d(t,dt,th){
  var cm=+$('cam').value,zb=+$('zm').value,idx=-1,i;for(i=0;i<L.length;i++)if(t>=L[i].s)idx=i;
  var sh=SH[(Math.floor(Math.max(0,idx)/3)*5)%SH.length],k=1-Math.exp(-dt*1.1),k2=1-Math.exp(-dt*2.6),am=Math.min(cm,1.5);
  var an2=$('ang').value;if(an2=='zo'&&t<3.5)sh={z:.5,y:0,p:0,r:0};else if(an2=='orb')sh={z:1.3,y:34*Math.sin(t*.35),p:10+6*Math.sin(t*.23),r:2*Math.sin(t*.17)};
  var ide=th.st=='i'&&cm&&an2!='orb',sj=null;
  if(ide){sj=ideShot(t,an2=='zo');sh=sj;am=Math.max(.85,Math.min(cm,1.3))}
  if(!cm)sh={z:1.12,y:0,p:0,r:0};
  var kz=ide?1-Math.exp(-dt*4):k;
  if(ide&&t<.08){CS.lz=Math.log(sh.z);CS.y=sh.y*am;CS.p=sh.p*am;CS.r=sh.r*am;CS.v={};CS.snap=1} /* mulai langsung dari wide seperti video, bukan terbang dari zoom default */
  if(ide){sdamp('lz',Math.log(sh.z),6,dt);sdamp('y',sh.y*am,6,dt);sdamp('p',sh.p*am,6,dt);sdamp('r',sh.r*am,6,dt)}
  else{CS.lz+=(Math.log(sh.z)-CS.lz)*kz;CS.y+=(sh.y*am-CS.y)*kz;CS.p+=(sh.p*am-CS.p)*kz;CS.r+=(sh.r*am-CS.r)*kz}
  if(ide){CS.fx=FX;CS.fy=FY}else{CS.fx+=(FX-CS.fx)*k2;CS.fy+=(FY-CS.fy)*k2}
  var zo=Math.exp(CS.lz)*(1+(cm?.03*Math.sin(t*.23):0)+.012*beat*zb)*(ide?CD/.78:CD),hw=Math.min(W/2,W/(2*zo)*1.1),hh=Math.min(H/2,H/(2*zo)*1.1);
  var wx=Math.max(hw,Math.min(W-hw,CS.fx-140)),wy=Math.max(hh,Math.min(H-hh,CS.fy)),k3=k2;if(!cm){wx=W/2;wy=H*.5}
  if(ide){
    var vw=W/zo,vh=H/zo,ob=0;
    /* antisipasi: pas baris selesai diketik, target pelan-pelan geser ke awal baris berikutnya */
    ob=0;if(idx>=0&&idx<L.length-1){var o3=L[idx],hs=o3.s+o3.d*.72;ob=Math.max(0,Math.min(1,(t-hs)/(o3.d*.28)));ob=ob*ob*(3-2*ob)}
    var cxT=CS.fx+(IDEX+60-CS.fx)*ob,cyT=CS.fy+66*ob,lo=cxT+vw*(.5-sj.u-.24),hi=cxT+vw*(.5-sj.u+.24),pb=CS.wb==null?CS.tx:CS.wb;
    var fwx=Math.max(IDEX+vw*.42,Math.max(lo,Math.min(hi,pb))),fwy=cyT+vh*(.5-sj.v);
    /* saat tarik-mundur (w>0) target bergeser halus ke tengah IDE; w=0 = murni ikut kursor */
    wx=fwx+(W*(.5-.05*sj.ws)-fwx)*sj.w;wy=fwy+(H*.5-fwy)*sj.w;
    CS.wb=fwx
    k3=1-Math.exp(-dt*4.5)}
  if(ide&&CS.snap){CS.tx=wx;CS.ty=wy;CS.snap=0}
  if(ide){sdamp('tx',wx,Math.abs(wx-CS.tx)>vw*.5?3.4:4.6,dt);sdamp('ty',wy,4,dt)}else{CS.tx+=(wx-CS.tx)*k3;CS.ty+=(wy-CS.ty)*k3}
  var ty=ide?IDEFOV:Math.tan(17*Math.PI/180),tnx=ty*W/H,D=ide?H/(2*ty*zo):3140/zo,d2r=Math.PI/180,sw=ide?.4:1;
  var yw=(CS.y+(cm?6*cm*sw*Math.sin(t*.21):0))*d2r,pt=(CS.p+(cm?3*cm*sw*Math.sin(t*.17+1):0))*d2r,rl=(CS.r+(cm?1.2*cm*sw*Math.sin(t*.13):0))*d2r;
  function cam(){
    var T=[CS.tx,-CS.ty,0],P=[T[0]+D*Math.sin(yw)*Math.cos(pt),T[1]+D*Math.sin(pt),D*Math.cos(yw)*Math.cos(pt)];
    var f=nrm([T[0]-P[0],T[1]-P[1],T[2]-P[2]]),r=nrm(crs(f,[0,1,0])),u=crs(r,f),c=Math.cos(rl),sn=Math.sin(rl);
    return {P:P,f:f,r:[r[0]*c+u[0]*sn,r[1]*c+u[1]*sn,r[2]*c+u[2]*sn],u:[-r[0]*sn+u[0]*c,-r[1]*sn+u[1]*c,-r[2]*sn+u[2]*c]}}
  function proj(C,px,py){var v=[px-C.P[0],-py-C.P[1],-C.P[2]],z=v[0]*C.f[0]+v[1]*C.f[1]+v[2]*C.f[2];
    return [(v[0]*C.r[0]+v[1]*C.r[1]+v[2]*C.r[2])/(z*tnx),(v[0]*C.u[0]+v[1]*C.u[1]+v[2]*C.u[2])/(z*ty),z]}
  var C=cam();
  if(ide&&sj.w<.02&&ob<.05){ /* pengaman: kursor tidak boleh keluar frame walau kamera lagi miring */
    var q=proj(C,FX,FY),ex=q[0]>.72?q[0]-.72:q[0]<-.72?q[0]+.72:0,ey=q[1]>.78?q[1]-.78:q[1]<-.78?q[1]+.78:0;
    if(ex||ey){var g2=Math.min(1,dt*14),mx=vw*.05,my=vh*.05,dx=Math.max(-mx,Math.min(mx,ex*q[2]*tnx*g2)),dy=Math.max(-my,Math.min(my,ey*q[2]*ty*g2));CS.tx+=dx;CS.ty-=dy;C=cam()}}
  g3.bindTexture(g3.TEXTURE_2D,g3.getParameter(g3.TEXTURE_BINDING_2D));
  g3.texImage2D(g3.TEXTURE_2D,0,g3.RGBA,g3.RGBA,g3.UNSIGNED_BYTE,sc);g3.generateMipmap(g3.TEXTURE_2D);
  g3.uniform3fv(gu.P,C.P);g3.uniform3fv(gu.F,C.f);g3.uniform3fv(gu.R,C.r);g3.uniform3fv(gu.U,C.u);g3.uniform3fv(gu.ac,hx(PAL.id));g3.uniform3fv(gu.bgc,hx(th.bg));
  g3.uniform2f(gu.tn,tnx,ty);g3.uniform2f(gu.wh,SW,H);g3.uniform2f(gu.fc,(FX+M)/SW,FY/H);g3.uniform1f(gu.ox,M);g3.uniform2f(gu.rs,W,H);
  g3.uniform1f(gu.D,D);g3.uniform1f(gu.tm,t%100);g3.uniform1f(gu.bt,Math.min(1,beat*zb));g3.uniform1f(gu.gk,gl);g3.uniform1f(gu.ca,.003*gl);g3.uniform1f(gu.dk,ide?.3:1);g3.uniform1f(gu.bl,ide?.4:1);
  g3.drawArrays(g3.TRIANGLES,0,3);
  x.drawImage(c3,0,0);wmk(th)}
function compose(t,dt,th){if(GLOK)return compose3d(t,dt,th);
  var cm=+$('cam').value,zb=+$('zm').value;
  x.fillStyle='#000';x.fillRect(0,0,W,H);
  var zoom=1+.06*beat*zb,tilt=cm*(.3+.12*Math.sin(t*.7)),rot=cm*.045*Math.sin(t*.45),sk=cm*.1*Math.sin(t*.33+1),ax=H*.42;
  x.save();x.translate(W/2,ax);x.rotate(rot);x.scale(zoom,zoom);x.translate(-W/2,-ax);
  for(var y=0;y<H;y+=4){var p=(y-ax)/H,k=1+tilt*p,gx=gl>0&&((y>>5)*7+Math.floor(t*30))%6==0?((y>>5)%2?1:-1)*gl*50:0;x.drawImage(sc,M,y,W,4,W/2-W*k/2+sk*p*W+gx,y,W*k,5)}
  x.restore();
  m.clearRect(0,0,sm.width,sm.height);m.drawImage(cv,0,0,sm.width,sm.height);
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.7;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(sm,0,0,W,H);x.restore();
  var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(.28,'rgba(0,0,0,0)');g.addColorStop(.8,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.8)');x.fillStyle=g;x.fillRect(0,0,W,H);
  var v=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.65)');x.fillStyle=v;x.fillRect(0,0,W,H);
  chrome(th,x);
  var wm=$('wm').value;if(wm){x.font='600 34px '+FONT;x.fillStyle='rgba(255,255,255,.35)';x.textAlign='right';x.fillText(wm,W-40,H-(th.st=='v'?100:50));x.textAlign='left'}}
function loop(now){
  if(!run)return;requestAnimationFrame(loop);
  var dt=Math.min(.12,(now-last)/1000);last=now;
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
  MODE=$('mode').value;CD=+$('cd').value;STR=$('str').checked&&MODE!='p'&&BG.st!='i';GL=$('fxg').checked;EMO=$('emo').checked;LN=$('lnum').checked||BG.st=='n';
  var thv=$('th').value;if(thv=='auto')thv=AUTO[$('bgs').value]||'neon';Object.assign(PAL,BASEP,PALS[thv]);EMC={};
  $('emoc').value.split(',').forEach(function(p){var q=p.split('=');if(q.length==2&&q[0].trim()&&q[1].trim())EMC[q[0].trim().toLowerCase()]=q[1].trim()});ideCfg()}
function start(){
  if(!$('ly').value.trim()){$('terr').textContent='Lirik masih kosong. Tempel lirik terlebih dahulu.';return}$('terr').textContent='';
  cfg();try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}
  loadAudio(function(){L=build($('ly').value,.6,dur);if(BG.st=='i')L.forEach(function(o){o.ind=1});document.body.classList.add('play');run=true;cur=0;camX=60;OFS=0;t0=performance.now();last=t0;if(audio)audio.play();requestAnimationFrame(loop)})}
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
  if(tp.i>=tp.ls.length){TAPS=tp.taps;$('tst').textContent='Sinkronisasi tersimpan ('+TAPS.length+' baris)';tapEnd();start();return}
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
  if(rendering){msg('Render masih berlangsung...');return}
  if(recOn||!run)return;
  if(!window.Mp4Muxer||!window.VideoEncoder||!window.VideoFrame){msg('Render MP4 belum didukung browser ini. Gunakan Chrome atau fitur Rekam Langsung.');return}
  var q=$('fps').value,f=$('au').files[0],pcm=null,ch=0,sr=0,ac='aac',err=null,FPS=30,VW=1080,VH=1920,BR=12e6,CD='avc1.640032',N=0;
  try{
    if(f){var AC=window.AudioContext||window.webkitAudioContext,dc=new AC({sampleRate:48000});pcm=await dc.decodeAudioData(await f.arrayBuffer());ch=Math.min(2,pcm.numberOfChannels);sr=pcm.sampleRate;
      var sa=await AudioEncoder.isConfigSupported({codec:'mp4a.40.2',sampleRate:sr,numberOfChannels:ch,bitrate:128000});
      if(!sa.supported){var so=await AudioEncoder.isConfigSupported({codec:'opus',sampleRate:sr,numberOfChannels:ch,bitrate:128000});if(so.supported)ac='opus';else pcm=null}}
    var ld=q=='hd60'?[[1080,1920,60,18e6],[1080,1920,30,12e6],[720,1280,30,6e6]]:q=='sd30'?[[720,1280,30,6e6]]:[[1080,1920,30,12e6],[720,1280,30,6e6]],ok=false;
    for(var li=0;li<ld.length&&!ok;li++){var tt=ld[li],cdc=tt[0]>1280?'avc1.640032':'avc1.64001f',sv=await VideoEncoder.isConfigSupported({codec:cdc,width:tt[0],height:tt[1],bitrate:tt[3],framerate:tt[2]});if(sv.supported){ok=true;VW=tt[0];VH=tt[1];FPS=tt[2];BR=tt[3];CD=cdc}}
    if(!ok){msg('Encoder video tidak tersedia di perangkat ini. Gunakan fitur Rekam Langsung.');return}
    N=Math.ceil((dur+.5)*FPS);ENV=pcm?analyze(pcm,FPS,N):null;
  }catch(e){msg('Gagal menyiapkan render ('+(e&&e.message||e)+'). Gunakan fitur Rekam Langsung.');return}
  var mo={target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:VW,height:VH},fastStart:'in-memory'};if(pcm)mo.audio={codec:ac,numberOfChannels:ch,sampleRate:sr};
  var mx=new Mp4Muxer.Muxer(mo),ve=new VideoEncoder({output:function(c,m){mx.addVideoChunk(c,m)},error:function(e){err=e}});
  ve.configure({codec:CD,width:VW,height:VH,bitrate:BR,framerate:FPS});
  var ae=null;if(pcm){ae=new AudioEncoder({output:function(c,m){mx.addAudioChunk(c,m)},error:function(e){err=e}});ae.configure({codec:ac=='aac'?'mp4a.40.2':'opus',sampleRate:sr,numberOfChannels:ch,bitrate:128000})}
  rendering=true;run=false;if(audio)audio.pause();
  if(GLOK)setSS(VW>1000?1.5:1);
  var oc=null,ox=null;if(VW!=W){oc=document.createElement('canvas');oc.width=VW;oc.height=VH;ox=oc.getContext('2d');ox.imageSmoothingQuality='high'}
  cur=0;camX=60;CS.lz=0;CS.y=0;CS.p=0;CS.r=0;CS.w=0;CS.v={};CS.wb=null;CS.tx=W*.4;CS.ty=H*.42;gl=0;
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
      if(k%10==0){msg('Merender '+Math.round(k/N*100)+'% ('+VW+'x'+VH+', '+FPS+' fps). Jangan menutup atau berpindah layar.');await wait(0)}}
    await ve.flush();if(ae)await ae.flush();if(err)throw err;mx.finalize();
  }catch(e){okr=false;msg('Render gagal ('+(e&&e.message||e)+'). Coba kualitas 1080p 30 fps atau gunakan Rekam Langsung.')}
  rendering=false;setSS(1);ENV=null;
  if(okr){saveBlob(new Blob([mx.target.buffer],{type:'video/mp4'}),'mp4');msg('Selesai. Video MP4 '+VW+'x'+VH+' berhasil diunduh.');setTimeout(function(){msg('')},7000)}
  cur=0;camX=60;run=true;last=performance.now();t0=last;if(audio){audio.currentTime=0;var pp=audio.play();if(pp&&pp.catch)pp.catch(function(){})}requestAnimationFrame(loop)}
$('go').onclick=start;
$('bk').onclick=function(){run=false;if(recOn){recCancel=true;stopRec()}recOn=false;if(audio)audio.pause();wlOff();document.body.classList.remove('play')};
$('rs').onclick=restart;
$('rec').onclick=renderMp4;$('rec2').onclick=startRec;
})();
