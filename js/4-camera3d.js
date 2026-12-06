/* camera3d.js - Kamera sinematik: shader WebGL2, direktur kamera IDE, komposisi frame */
var GLOK=false,c3,g3,gp3,gu={},FX=W*.4,FY=H*.42,CS={lz:0,y:0,p:0,r:0,w:0,tx:W*.4,ty:H*.42,fx:W*.4,fy:H*.42};
var GVS='#version 300 es\nvoid main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}';
var GFS=['#version 300 es','precision highp float;','uniform sampler2D T;uniform vec3 P,F,R,U,ac,bgc;uniform vec2 tn,wh,fc,rs,mv;uniform float D,tm,bt,gk,ca,ox,dk,bl;out vec4 o;',
'float h(float n){return fract(sin(n*91.345)*47453.5453);}',
'float ins(vec2 p){return step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);}',
'vec3 tx(vec2 p,float l){return mix(bgc,texture(T,p,l).rgb,ins(p));}',
'vec3 tl(vec2 p,float l){return mix(bgc,textureLod(T,p,l).rgb,ins(p));}',
'void main(){vec2 q=gl_FragCoord.xy/rs*2.-1.;vec3 d=normalize(F+q.x*tn.x*R+q.y*tn.y*U);',
'vec3 col=vec3(.006,.008,.014)+ac*.08*exp(-dot(q,q)*1.6)*(.8+.6*bt);float t=-P.z/d.z;float cx0=wh.x*.5-ox,KC=.31/wh.x;for(int i=0;i<3;i++){float dx=P.x+d.x*t-cx0;t=(dx*dx*KC-P.z)/d.z;}',
'if(t>0.){vec3 hp=P+d*t;vec2 uv=vec2((hp.x+ox)/wh.x,-hp.y/wh.y);float dep=t*dot(d,F),ps=t*2.*tn.y/rs.y;vec3 nn=normalize(vec3(-2.*KC*(hp.x-cx0),0.,1.));',
'float sl=floor(gl_FragCoord.y/32.)+floor(tm*30.);if(gk>0.&&h(sl)>.8)uv.x+=(h(sl+7.)-.5)*.06*gk*1080./wh.x;',
'float coc=clamp((abs(dep-D)/D*18.+abs(uv.y-fc.y)*7.)*bl,0.,8.);vec2 su=ps/wh;float lb=log2(1.+coc*.6);vec3 s=vec3(0.);',
'for(int i=0;i<12;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/12.)*coc;vec2 p=uv+vec2(cos(a),sin(a))*r*su+mv*(float(i)/11.-.5);vec3 c=tx(p,lb);',
'if(ca>.0005){vec2 k=(uv-.5)*ca;c.r=tx(p+k,lb).r;c.b=tx(p-k,lb).b;}s+=c;}s/=12.;',
'vec3 b=tl(uv,6.);for(int i=0;i<6;i++){float a=float(i)*1.0472;b+=tl(uv+vec2(cos(a),sin(a))*su*36.,4.5);}b/=7.;',
's+=max(b-.19,0.)*(1.+.3*bt)*1.2;vec3 rf=reflect(d,nn);s+=(ac*.5+.5)*(.05*pow(max(dot(rf,normalize(vec3(-.4,.55,.75))),0.),7.)+.02*pow(max(dot(rf,normalize(vec3(.6,-.2,.7))),0.),12.))*dk;s=mix(s,bgc,smoothstep(0.,.02,max(max(-uv.x,uv.x-1.),max(-uv.y,uv.y-1.))));s=mix(s,bgc,1.-smoothstep(0.,.06,min(uv.x,1.-uv.x)));float eo=max(max(-uv.x,uv.x-1.),max(-uv.y,uv.y-1.));s+=ac*(.1*exp(-max(eo,0.)*9.)*smoothstep(-.004,.004,eo)+.22*exp(-abs(eo)*170.))*(.55+.45*bt)*dk;float ry=max(uv.y-1.,0.);s+=(tl(vec2(uv.x,1.-ry),3.+ry*10.)-bgc)*.3*exp(-ry*10.)*step(.0001,ry)*ins(vec2(uv.x,.5));s+=ac*.07*exp(-ry*6.)*(1.-exp(-ry*60.))*smoothstep(-.1,.2,min(uv.x,1.-uv.x))*step(.0001,ry);',
's*=mix(1.,(.62+.6*exp(-pow(length(vec2((uv.x-fc.x)*wh.x/1080.*1.2,(uv.y-fc.y)*.7))*1.8,2.)))*(1.-clamp((dep-D)/D*.6,0.,.55)),dk);',
'col=s;}',
'col*=1.-.5*dk*dot(q*.75,q*.75);col+=(h(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+tm)-.5)*.012;o=vec4(col,1.);}'].join('\n');
function initGL(){try{
  c3=document.createElement('canvas');c3.width=W;c3.height=H;g3=c3.getContext('webgl2',{antialias:false,alpha:false});if(!g3)return false;
  var mk=function(ty,src){var q=g3.createShader(ty);g3.shaderSource(q,src);g3.compileShader(q);if(!g3.getShaderParameter(q,g3.COMPILE_STATUS))throw new Error(g3.getShaderInfoLog(q));return q};
  gp3=g3.createProgram();g3.attachShader(gp3,mk(g3.VERTEX_SHADER,GVS));g3.attachShader(gp3,mk(g3.FRAGMENT_SHADER,GFS));g3.linkProgram(gp3);
  if(!g3.getProgramParameter(gp3,g3.LINK_STATUS))throw new Error(g3.getProgramInfoLog(gp3));
  g3.useProgram(gp3);'T P F R U ac bgc tn wh fc rs D tm bt gk ca ox dk bl mv'.split(' ').forEach(function(n){gu[n]=g3.getUniformLocation(gp3,n)});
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
  else{sdamp('lz',Math.log(sh.z),1.9,dt);sdamp('y',sh.y*am,1.9,dt);sdamp('p',sh.p*am,1.9,dt);sdamp('r',sh.r*am,1.9,dt)} /* pegas teredam kritis: gerak mulai/berhenti halus, tanpa lonjakan kecepatan */
  if(ide){if(CS.fxs==null||t<.08)CS.fxs=FX;CS.fxs+=(FX-CS.fxs)*(1-Math.exp(-dt*7));CS.fx=CS.fxs;CS.fy=FY} /* fokus kursor diperhalus supaya kamera tidak patah tiap huruf */else{sdamp('fx',FX,4.5,dt);sdamp('fy',FY,4.5,dt)}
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
  if(ide){sdamp('tx',wx,Math.abs(wx-CS.tx)>vw*.5?3.4:4.6,dt);sdamp('ty',wy,4,dt)}else{sdamp('tx',wx,4.2,dt);sdamp('ty',wy,4.2,dt)}
  var ty=ide?IDEFOV:Math.tan(17*Math.PI/180),tnx=ty*W/H,D=ide?H/(2*ty*zo):3140/zo,d2r=Math.PI/180,sw=ide?.4:1;
  if(ide){var zq=1+.3*4*sj.w*(1-sj.w);ty*=zq;tnx*=zq;D/=zq}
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
    if(ex||ey){var g2=Math.min(1,dt*5),mx=vw*.02,my=vh*.02,dx=Math.max(-mx,Math.min(mx,ex*q[2]*tnx*g2)),dy=Math.max(-my,Math.min(my,ey*q[2]*ty*g2));CS.tx+=dx;CS.ty-=dy;C=cam()}}
  g3.bindTexture(g3.TEXTURE_2D,g3.getParameter(g3.TEXTURE_BINDING_2D));
  g3.texImage2D(g3.TEXTURE_2D,0,g3.RGBA,g3.RGBA,g3.UNSIGNED_BYTE,sc);g3.generateMipmap(g3.TEXTURE_2D);
  g3.uniform3fv(gu.P,C.P);g3.uniform3fv(gu.F,C.f);g3.uniform3fv(gu.R,C.r);g3.uniform3fv(gu.U,C.u);g3.uniform3fv(gu.ac,hx(PAL.id));g3.uniform3fv(gu.bgc,hx(th.bg));
  g3.uniform2f(gu.tn,tnx,ty);g3.uniform2f(gu.wh,SW,H);g3.uniform2f(gu.fc,(FX+M)/SW,FY/H);g3.uniform1f(gu.ox,M);g3.uniform2f(gu.rs,W,H);
  g3.uniform1f(gu.D,D);g3.uniform1f(gu.tm,t%100);g3.uniform1f(gu.bt,Math.min(1,beat*zb));g3.uniform1f(gu.gk,gl);g3.uniform1f(gu.ca,.003*gl);g3.uniform1f(gu.dk,ide?.3:1);g3.uniform1f(gu.bl,ide?.4:1);
  var mvx=(CS.tx-(CS.px==null?CS.tx:CS.px))/SW,mvy=(CS.ty-(CS.py==null?CS.ty:CS.py))/H,ml=Math.hypot(mvx,mvy),vl=ml/Math.max(dt,.001),mf=Math.max(0,Math.min(1,(vl-.35)/.85));CS.px=CS.tx;CS.py=CS.ty;CS.mf=(CS.mf||0)+(mf-(CS.mf||0))*.2;
  var mk=ml>1e-9?Math.min(vl/120,.006)*CS.mf/ml:0;g3.uniform2f(gu.mv,mvx*mk,mvy*mk); /* smear = kecepatan kamera (uv/dtk) x shutter 1/120 dtk, maks ~15px: hanya terasa saat whip cepat */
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
  drawChrome(th,x);
  var wm=$('wm').value;if(wm){x.font='600 34px '+FONT;x.fillStyle='rgba(255,255,255,.35)';x.textAlign='right';x.fillText(wm,W-40,H-(th.st=='v'?100:50));x.textAlign='left'}}
GLOK=initGL();
