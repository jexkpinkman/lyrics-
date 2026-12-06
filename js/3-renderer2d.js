/* renderer2d.js - Kanvas 2D: gambar baris, IDE penuh, chrome terminal/editor */
/* ===== efek isi layar: caret flare, ghost text Copilot, popup IntelliSense, outro terminal dive ===== */
var CF={n:0,i:-1,t:-9,pv:0,pt:0},WL=null,WP=[],IKC=['#b180d7','#75beff','#ee9d28','#b5cea8'],IKD=['method','variable','property','const'];
function outroK(t){if(!L.length)return 0;var le=L[L.length-1].e,dd=typeof dur=='number'?dur:1e9,e=Math.max(le+.4,Math.min(le+1.2,dd-1.9)),k=(t-e)/1.8;return k<0?0:k>1?1:k}
function outroFade(t){var fa=Math.max(0,(outroK(t)-.55)/.45);if(fa>0){s.save();s.fillStyle='#000';s.globalAlpha=fa*fa*(3-2*fa);s.fillRect(-M,0,SW,H);s.restore()}}
function flare(cx,cy,t,hc,z){var dt=t-CF.t;if(dt<0||dt>.6)return;var a=Math.exp(-dt*10),R=120*z,k,an,r,g=s.createRadialGradient(cx,cy,0,cx,cy,R);g.addColorStop(0,hc);g.addColorStop(1,'rgba(0,0,0,0)');
  s.save();s.globalCompositeOperation='lighter';s.globalAlpha=.5*a;s.fillStyle=g;s.fillRect(cx-R,cy-R,2*R,2*R);s.globalAlpha=a*.85;s.fillStyle=hc;
  for(k=0;k<5;k++){an=CF.n*2.4+k*1.26;r=(16+(1-a)*80*(.6+.2*((k*7)%3)))*z;s.fillRect(cx+Math.cos(an)*r,cy+Math.sin(an)*r*.8,5*z,5*z)}s.restore()}
function ghost(o,n,x,y,cw){var f=o.fin;if(!f||n>=f.length)return;var str=f.slice(n,n+30).map(function(z){return z.ch}).join('');if(!str.trim())return;
  s.save();s.globalAlpha=.3;s.fillStyle='#9da5b4';s.fillText(str,x,y);var bx=x+str.length*cw+16;s.globalAlpha=.55;s.strokeStyle='#6e7681';s.lineWidth=2;s.strokeRect(bx,y-18,64,36);s.font='600 22px '+FONT;s.fillStyle='#9da5b4';s.fillText('Tab',bx+10,y);s.restore()}
function words(){if(WL!==L){WL=L;var m={},a=[];L.forEach(function(o){if(!o.fin)return;var r=o.fin.map(function(z){return z.ch}).join('').match(/[A-Za-z_$][\w$]{2,}/g)||[];r.forEach(function(w){if(!m[w]){m[w]=1;a.push(w)}})});WP=a}return WP}
function popup(o,n,cx,fy,F,t,ET){var pm=o.fin.slice(0,n).map(function(z){return z.ch}).join('').match(/[A-Za-z_$][\w$]*$/),pre=pm?pm[0]:'',lp=pre.toLowerCase(),lst=pre.length>=2?words().filter(function(w){return w!=pre&&w.toLowerCase().indexOf(lp)==0}).slice(0,5):[];
  if(!lst.length){CF.pv=0;return}if(!CF.pv)CF.pt=t;CF.pv=1;
  var rh=Math.round(F*.9),lw=0,h=lst.length*rh+16,w,x,y,below,p,e;lst.forEach(function(q){lw=Math.max(lw,q.length)});w=Math.min(640,Math.max(380,lw*F*.44+230));x=Math.min(cx,W-w-30);below=ET-fy>h+F+40;y=below?fy+F*.62:fy-F*.62-h;
  p=Math.max(0,Math.min(1,(t-CF.pt)/.14));e=1-Math.pow(1-p,3);s.save();s.globalAlpha=e;s.translate(0,(below?-1:1)*(1-e)*16);
  s.shadowColor='rgba(0,0,0,.6)';s.shadowBlur=30;s.fillStyle='#252526';s.fillRect(x,y,w,h);s.shadowBlur=0;s.strokeStyle='#454545';s.lineWidth=2;s.strokeRect(x,y,w,h);
  lst.forEach(function(wd,k){var ry=y+8+k*rh,pw;if(!k){s.fillStyle='#04395e';s.fillRect(x+3,ry,w-6,rh)}
    s.fillStyle=IKC[k%4];s.fillRect(x+16,ry+rh/2-11,22,22);s.font='500 '+Math.round(F*.72)+'px '+FONT;s.textAlign='left';
    s.fillStyle='#4fc1ff';s.fillText(wd.slice(0,pre.length),x+54,ry+rh/2);pw=s.measureText(wd.slice(0,pre.length)).width;s.fillStyle='#d4d4d4';s.fillText(wd.slice(pre.length),x+54+pw,ry+rh/2);
    s.fillStyle='#8b949e';s.font='500 '+Math.round(F*.5)+'px '+FONT;s.textAlign='right';s.fillText(IKD[k%4],x+w-18,ry+rh/2);s.textAlign='left'});
  s.restore()}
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
function ideCfg(){IDE={p:$('ip').value,e:$('ii').value,t2:$('it2').value,h:$('ih').value.split('\n'),f:$('ie').value.split('\n').filter(function(l){return l.trim()}).map(function(l){return l.trim()=='unity.ts'?l.replace('unity.ts',FN):l}),m:$('itm').value.split('\n'),cl:(LX[LGK]||LX.js).fn[1]}}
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
  if(cy2>=CT&&cy2<=ET){num(cr,false);s.font='500 '+F+'px '+FONT;s.fillStyle='#ffd700';if(IDE.cl)s.fillText(IDE.cl,EX,cy2)}
  var fy=rowY(idx>=0?hn+idx:hn-1);FX=EX+60;FY=fy;
  if(info){var o2=L[idx],cx=EX+info.col*info.cw,typing=!info.done&&t>=o2.s,on=typing||Math.floor(t*2.2)%2==0,hc=['#ffd24a','#ff7aa8','#7cf0ff','#9dff8a'][Math.floor(t*1.5)%4];
    CURLN=hn+idx+1;CURCOL=info.col+1;FX=cx+6;
    if(info.typed!=CF.n||idx!=CF.i){CF.n=info.typed;CF.i=idx;CF.t=t}
    if(typing)ghost(o2,info.typed,cx+8,fy,info.cw);
    if(on){s.fillStyle=hc;s.shadowColor=hc;s.shadowBlur=20;s.fillRect(cx+2,fy-F*.58,6,F*1.16);s.shadowBlur=0}
    flare(cx+4,fy,t,hc,1);if(typing)popup(o2,info.typed,cx,fy,F,t,ET);else CF.pv=0}
  s.restore();
  var okk=outroK(t),oe=okk*okk*(3-2*okk);if(oe>0){FX+=(SB+520-FX)*oe;FY+=(ET+TPH*.4-FY)*oe}
  var ty=ET;s.fillStyle=th.bg;s.fillRect(SB,ty,SW,TPH);s.fillStyle='#3c3c3c';s.fillRect(SB,ty,SW,2);
  var tx=SB+24;s.font='500 24px '+FONT;
  ['Problems','Output','Debug Console','Terminal','Ports','Playwright'].forEach(function(n){var w=s.measureText(n).width,a2=n=='Terminal';
    s.fillStyle=a2?'#fff':'#9da5b4';s.fillText(n,tx,ty+36);if(a2){s.fillStyle=th.ac||'#007acc';s.fillRect(tx,ty+58,w,3)}tx+=w+36});
  s.font='500 28px '+FONT;
  IDE.m.slice(0,Math.floor((TPH-110)/40)).forEach(function(l,k){var q2=l.trim();s.fillStyle=q2[0]=='✓'?'#3fb950':q2[0]=='▲'?'#c792ea':'#cccccc';s.fillText(l,SB+30,ty+104+k*40)});
  if(okk>0){var ex2='$ exit 0'.slice(0,Math.ceil(Math.min(1,okk*2.2)*8)),nm=Math.min(IDE.m.length,Math.floor((TPH-110)/40)),ey=Math.min(ty+104+nm*40,ty+TPH-30);s.font='500 28px '+FONT;s.fillStyle='#3fb950';s.fillText(ex2,SB+30,ey);if(okk<1&&Math.floor(t*2.2)%2==0)s.fillRect(SB+30+ex2.length*s.measureText('M').width+4,ey-16,12,32)}
  s.fillStyle=th.sb||'#007acc';s.fillRect(-M,H-SBH,SW,SBH);s.font='500 28px '+FONT;s.fillStyle='#fff';
  s.fillText('main   0 errors',24,H-SBH/2);s.textAlign='right';s.fillText('Ln '+CURLN+', Col '+CURCOL+'   '+LG[0],W-24,H-SBH/2);s.textAlign='left';
  var fa=Math.max(0,(okk-.55)/.45);if(fa>0){s.fillStyle='#000';s.globalAlpha=fa*fa*(3-2*fa);s.fillRect(-M,0,SW,H)}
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
    var hc=['#ffd24a','#ff7aa8','#7cf0ff','#9dff8a'][Math.floor(t*1.5)%4];if(info.typed!=CF.n||idx!=CF.i){CF.n=info.typed;CF.i=idx;CF.t=t}
    if(typing)ghost(o2,info.typed,cx+16,cy,info.cw);
    if(on){s.fillStyle=hc;s.shadowColor=hc;s.shadowBlur=36;s.fillRect(cx+4,cy-FS*.58,12,FS*1.16);s.shadowBlur=0}
    flare(cx+10,cy,t,hc,1.8);
    if(done&&o2.red){var bx=camX+gx+info.end*info.cw+cw*.8+(o2.emo?FS*1.2*(o2.en||1):0),bw=(o2.red.length+3)*cw*.42+60;s.fillStyle='rgba(255,45,85,.22)';s.strokeStyle=PAL.err;s.lineWidth=3;s.beginPath();s.roundRect?s.roundRect(bx,cy-38,bw,76,10):s.rect(bx,cy-38,bw,76);s.fill();s.stroke();s.fillStyle='#ff6a86';s.font='600 40px '+FONT;s.fillText('\u2298 '+o2.red,bx+20,cy+2);s.font='600 '+FS+'px '+FONT}}if(GLOK)drawChrome(th,s);outroFade(t)}
function drawChrome(th,x){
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
