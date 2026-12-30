/* Spielfiguren: ein durchgehender Körper über einem Skelett (SkinnedMesh), dadurch weiche Knie, Ellbogen und Schultern.
   Geometrie in Metern, Füße bei y = 0, Blick nach +z. Knochen: siehe BN. Danach skaliert auf Spielgröße. */
const BN=['hips','spine','chest','head','tail','lh','lk','lf','rh','rk','rf','ls','le','rs','re'],BI=Object.fromEntries(BN.map((n,i)=>[n,i]));
const HS=[0,1,2,3,4,5,6],HC=1.436;/* Frisur je Figur; Höhe der Kopfmitte */
/* Kopfform: Richtung d (Einheitsvektor) auf Oberfläche */
const headP=(d,o=0)=>{const t=Math.max(0,-d[1]),f=d[2]>0;let x=d[0]*(.0865+o),y=d[1]*(.116+o),z=d[2]*((f?.096:.104)+o);x*=1-.34*Math.pow(t,1.7);if(f){z*=1-.06*t;z+=.012*t*t}else z*=1-.42*Math.pow(t,1.2);if(f&&d[1]>.1)z-=.01*(d[1]-.1);return[x,HC+y,z-.002]};
class Body{
constructor(){this.p=[];this.u=[];this.c=[];this.si=[];this.sw=[];this.ix=[];this.nr=[]}
/* Gitter aus Reihen von oben nach unten. fn(i, j) liefert {p, u, c, w} */
grid(rows,seg,fn){const b0=this.p.length/3,P=[],n0=this.ix.length;for(let i=0;i<rows;i++)for(let j=0;j<=seg;j++){const v=fn(i,j/seg);P.push(v.p);this.p.push(...v.p);this.u.push(...(v.u||[.75,.02]));this.c.push(v.c.r,v.c.g,v.c.b);const w=v.w;for(let k=0;k<4;k++){this.si.push(w[k]?BI[w[k][0]]:0);this.sw.push(w[k]?w[k][1]:0)}}
for(let i=0;i<rows-1;i++)for(let j=0;j<seg;j++){const a=b0+i*(seg+1)+j,b=a+1,c=a+seg+1,d=c+1;this.ix.push(a,c,b,b,c,d)}
/* Normalen, gleiche Punkte (Naht, Pole) gemittelt */
const N=new Map,key=p=>p.map(v=>Math.round(v*1e4)).join();for(let t=n0;t<this.ix.length;t+=3){const[a,b,c]=[0,1,2].map(k=>P[this.ix[t+k]-b0]),e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];for(const q of[a,b,c]){const k=key(q),m=N.get(k)||[0,0,0];m[0]+=n[0];m[1]+=n[1];m[2]+=n[2];N.set(k,m)}}
for(const q of P){const m=N.get(key(q)),l=Math.hypot(...m)||1;this.nr.push(m[0]/l,m[1]/l,m[2]/l)}}
/* Schlauch aus Querschnitten [y, rx, rz, Gewichte, Farbe?, x?, z?] */
tube(S,seg,c,o={}){this.grid(S.length,seg,(i,a)=>{const s=S[i],t=a*Math.PI*2,e=o.sq||1,cs=Math.cos(t),sn=Math.sin(t),q=v=>Math.sign(v)*Math.pow(Math.abs(v),e);return{p:[(o.x||0)+(s[5]||0)+q(cs)*s[1],s[0],(o.z||0)+(s[6]||0)-q(sn)*s[2]],c:s[4]||c,w:s[3],u:o.uv&&o.uv(a,s[0])}})}
/* Ellipsoid mit Verformung */
blob(c0,r,c,w,rows=9,seg=12,f){this.grid(rows,seg,(i,a)=>{const th=i/(rows-1)*Math.PI,t=a*Math.PI*2;let p=[c0[0]+r[0]*Math.sin(th)*Math.cos(t),c0[1]+r[1]*Math.cos(th),c0[2]-r[2]*Math.sin(th)*Math.sin(t)],q=c;if(f)[p,q]=f(p,c);return{p,c:q,w}})}
geo(){const T=THREE,g=new T.BufferGeometry,F=(n,a,k)=>g.setAttribute(n,new T.Float32BufferAttribute(a,k));F('position',this.p,3);F('normal',this.nr,3);F('uv',this.u,2);F('color',this.c,3);g.setAttribute('skinIndex',new T.Uint16BufferAttribute(this.si,4));F('skinWeight',this.sw,4);g.setIndex(this.ix);g.boundingSphere=new T.Sphere(new T.Vector3(0,.8,0),1.9);return g}}
Object.assign(World.prototype,{
/* Trikot links, Gesicht rechts, weißer Streifen unten rechts für alles Einfarbige */
skinTex(n,kit,i){const sk=SKIN[i%7],hr=HAIR[i%7],st=HS[i%7],dark=[3,5].includes(i%7);return this.tex(1024,512,c=>{c.fillStyle='#fff';c.fillRect(512,440,512,72);
c.save();c.beginPath();c.rect(0,0,512,512);c.clip();c.fillStyle=kit.shirt;c.fillRect(0,0,512,512);
/* Seitenstreifen, Kragen, Falten */c.fillStyle=kit.num;c.globalAlpha=.9;for(const x of[0,256,512])c.fillRect(x-7,60,14,452);c.globalAlpha=1;c.fillRect(0,0,512,22);
let s=n*31+i*17+3;const R=()=>(s=(s*16807+11)%2147483647)/2147483647;c.filter='blur(5px)';for(let k=0;k<26;k++){const x=R()*512,y=150+R()*340,l=30+R()*70,a=(R()-.5)*1.1;c.strokeStyle=k&1?'rgba(0,0,0,.13)':'rgba(255,255,255,.10)';c.lineWidth=5+R()*7;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+a*40,y+l/2,x+a*60,y+l);c.stroke()}c.filter='none';
const g=c.createLinearGradient(0,380,0,512);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.16)');c.fillStyle=g;c.fillRect(0,380,512,132);
c.textAlign='center';const tx=(x,y,z)=>{c.save();c.translate(x,y);c.scale(.64,1);c.font=`800 ${z}px "Saira Condensed",Arial`;c.lineWidth=z*.05;c.lineJoin='round';c.strokeStyle='rgba(0,0,0,.28)';c.strokeText(n,0,0);c.fillStyle=kit.num;c.fillText(n,0,0);c.restore()};tx(128,300,226);tx(384,236,104);
c.save();c.translate(432,128);c.beginPath();c.moveTo(-11,-14);c.lineTo(11,-14);c.lineTo(11,4);c.quadraticCurveTo(9,14,0,19);c.quadraticCurveTo(-9,14,-11,4);c.closePath();c.fillStyle=kit.num;c.fill();c.fillStyle=kit.shirt;c.fillRect(-6,-9,12,4);c.beginPath();c.arc(0,4,5,0,7);c.fill();c.restore();c.restore();
/* Kopf: u = 0,75 ist vorne, y 0 Scheitel, 440 Hals */
c.save();c.beginPath();c.rect(512,0,512,440);c.clip();c.fillStyle=sk;c.fillRect(512,0,512,440);const X=896,Y=222;const soft=(x,y,rx,ry,col)=>{c.save();c.translate(x,y);c.scale(rx,ry);const q=c.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,col);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(-1,-1,2,2);c.restore()};
for(const e of[-1,1]){soft(X+e*34,Y+44,24,24,dark?'rgba(150,50,30,.22)':'rgba(225,85,70,.30)');soft(X+e*31,Y-2,24,17,'rgba(70,30,15,.26)')}soft(X,Y+46,15,8,'rgba(80,30,15,.35)');soft(X,Y+116,56,24,'rgba(60,25,10,.22)');
for(const e of[-1,1]){const x=X+e*31,y=Y;c.save();c.beginPath();c.ellipse(x,y,14.5,8.8,0,0,7);c.clip();c.fillStyle='#fbf8f3';c.fillRect(x-20,y-14,40,28);c.fillStyle=['#5a3a1e','#3f6f9e','#3a2414','#2a180d','#4b6b3f','#24150c','#4a7d8c'][i%7];c.beginPath();c.arc(x,y,7.6,0,7);c.fill();c.fillStyle='#0d0907';c.beginPath();c.arc(x,y,3.7,0,7);c.fill();c.fillStyle='rgba(0,0,0,.22)';c.fillRect(x-20,y-10,40,4.5);c.fillStyle='#fff';c.beginPath();c.arc(x+2.6,y-2.8,1.9,0,7);c.fill();c.restore();
c.strokeStyle='#2a1810';c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.ellipse(x,y+1,15,10,0,Math.PI*1.06,Math.PI*1.94);c.stroke();c.strokeStyle=hr;c.lineWidth=5;c.globalAlpha=.85;c.beginPath();c.moveTo(x-e*13,y-24);c.quadraticCurveTo(x+e*3,y-31,x+e*17,y-21);c.stroke();c.globalAlpha=1}
/* Mund: leichtes Lächeln */c.strokeStyle=dark?'#4a1f16':'#9c4038';c.lineWidth=3;c.beginPath();c.moveTo(X-20,Y+71);c.quadraticCurveTo(X,Y+87,X+20,Y+71);c.stroke();c.strokeStyle=dark?'rgba(150,75,60,.8)':'rgba(214,110,100,.75)';c.lineWidth=5;c.beginPath();c.moveTo(X-11,Y+84);c.quadraticCurveTo(X,Y+89,X+11,Y+84);c.stroke();
if(i%7==6||i%7==1){c.fillStyle='rgba(150,80,40,.4)';for(let k=0;k<22;k++){c.beginPath();c.arc(X+(k&1?1:-1)*(12+R()*30),Y+24+R()*20,1.3,0,7);c.fill()}}c.restore()})},
kid(n,kit,i){const T=THREE,C=c=>new T.Color(c).convertSRGBToLinear(),B=new Body,sk=C(SKIN[i%7]),hr=C(HAIR[i%7]),sh=C(kit.shirt),nu=C(kit.num),sc=C(kit.shorts),so=C(kit.socks),WH=C('#fff'),style=HS[i%7],gl=!!kit.glove;
const mix=(a,b,t)=>t<=0?[[a,1]]:t>=1?[[b,1]]:[[a,1-t],[b,t]];
/* Hals */B.tube([[1.40,.043,.045,[['head',1]],,0,-.008],[1.35,.042,.045,mix('chest','head',.6),,0,-.007],[1.30,.045,.047,[['chest',1]],,0,-.006],[1.255,.062,.056,[['chest',1]],,0,-.004],[1.23,.08,.06,[['chest',1]]]],14,sk);
/* Kopf und Ohren, Nase */
const R=26,Q=30,dir=(i,a)=>{const th=i/(R-1)*Math.PI,t=a*Math.PI*2;return[Math.sin(th)*Math.cos(t),Math.cos(th),-Math.sin(th)*Math.sin(t)]},HW=[['head',1]];
B.grid(R,Q,(i,a)=>({p:headP(dir(i,a)),c:WH,w:HW,u:[.5+a*.5,1-i/(R-1)*440/512]}));
for(const e of[-1,1])B.blob([e*.0865,HC-.008,-.006],[.012,.028,.018],sk,HW,7,8);B.blob([0,HC-.021,.095],[.0125,.0135,.0135],sk,HW,7,9,(p,c)=>[p,c]);B.blob([0,HC-.004,.0915],[.0075,.026,.0095],sk,HW,7,8);
/* Haare: zweite Hülle, taucht am Haaransatz in den Kopf ein */
const nz=(d,f)=>Math.sin(d[0]*f+1.3)*Math.sin(d[1]*f*1.1+.4)*Math.sin(d[2]*f+2.1),hl=d=>{const f=d[2],s=Math.abs(d[0]);let h=f>0?lerp(.02,.52,Math.min(1,f*1.25)):lerp(.02,-.56,Math.min(1,-f*1.4));if(style==1)h-=f>0?.16*f*(1+d[0]*1.4):0;if(style==4)h=f>.1?lerp(-.75,.4,cl((f-.1)*2.3,0,1)):-.86;if(style==3)h-=.05;return h};
const th=[.013,.021,.012,.034,.022,.0055,.02][style];B.grid(R,Q,(i,a)=>{const d=dir(i,a),k=(d[1]-hl(d))*.13;let o=Math.min(k,th);if(o>0){if(style==3)o+=nz(d,24)*.010;if(style==6)o+=Math.max(0,d[1])*(.010+nz(d,30)*.016);if(style==1)o+=nz(d,14)*.004;if(style==4&&d[1]<0)o+=-d[1]*.022;if(style==0)o+=nz(d,17)*.003}const v=.9+.22*Math.abs(Math.sin(a*40+i*.3))*(style==5?.3:1),p=headP(d,Math.max(o,-.014));if(style==4&&d[1]<-.2&&d[2]<.25)p[1]-=(-d[1]-.2)*.03;return{p,c:hr.clone().multiplyScalar(v),w:HW}});
if(style==2){B.blob([0,HC+.03,-.108],[.02,.02,.016],nu,HW,6,8);B.tube([[HC+.045,.012,.012,HW,,0,-.112],[HC+.04,.026,.024,mix('head','tail',.5),,0,-.135],[HC-.01,.031,.029,[['tail',1]],,0,-.148],[HC-.08,.025,.023,[['tail',1]],,0,-.15],[HC-.14,.013,.012,[['tail',1]],,0,-.146],[HC-.165,.002,.002,[['tail',1]],,0,-.143]],9,hr)}
/* Trikot mit Saum über der Hose */
const uv=(a,y)=>[a*.5,cl((y-.69)/.59,.003,.997)],sp=y=>y<.8?mix('hips','spine',(y-.69)/.11):mix('spine','chest',(y-.86)/.2);
B.tube([[1.282,.052,.05],[1.28,.060,.057],[1.265,.074,.064],[1.25,.112,.074],[1.232,.150,.084],[1.205,.172,.094],[1.15,.172,.104],[1.08,.163,.107],[1.0,.152,.104],[.92,.144,.102],[.84,.144,.105],[.77,.155,.115],[.71,.168,.126],[.69,.171,.128],[.70,.14,.10]].map(s=>[s[0],s[1],s[2],sp(s[0]),WH]),24,WH,{uv,sq:.86});
/* Hose */B.tube([[.83,.125,.088,[['hips',1]]],[.76,.138,.098,[['hips',1]]],[.70,.142,.102,[['hips',1]]],[.655,.125,.098,[['hips',1]]],[.63,.05,.06,[['hips',1]]]],18,sc);
for(const e of[1,-1]){const q=e>0?'l':'r',H=q+'h',K=q+'k',FT=q+'f',S=q+'s',E=q+'e',x=e*.08;
B.tube([[.765,.045,.06,[['hips',1]]],[.72,.066,.088,mix('hips',H,.35)],[.67,.080,.100,mix('hips',H,.7)],[.60,.089,.104,[[H,1]]],[.52,.092,.101,[[H,1]]],[.488,.092,.1,[[H,1]],nu],[.476,.092,.1,[[H,1]],nu],[.482,.07,.078,[[H,1]]]],14,sc,{x});
/* Bein: Oberschenkel, Knie, Wade */const kw=y=>mix(K,H,(y-.32)/.1);B.tube([[.70,.066,.072,[[H,1]]],[.58,.066,.072,[[H,1]]],[.50,.059,.065,[[H,1]]],[.44,.052,.057,[[H,1]]],[.405,.049,.054,kw(.405),,0,.003],[.375,.048,.053,kw(.375),,0,.006],[.345,.046,.049,kw(.345),,0,.003],[.31,.046,.048,kw(.31)]],14,sk,{x});
B.tube([[.322,.044,.047,kw(.322)],[.328,.053,.056,kw(.328),nu],[.308,.053,.057,kw(.31),nu],[.306,.052,.057,kw(.31)],[.26,.053,.060,[[K,1]],,0,-.009],[.21,.050,.056,[[K,1]],,0,-.010],[.15,.040,.044,[[K,1]],,0,-.007],[.10,.033,.037,mix(FT,K,.7),,0,-.004],[.065,.034,.040,mix(FT,K,.3)],[.035,.034,.045,[[FT,1]]]],14,so,{x});
const bc=C(['#14171a','#f25c1f','#f4f4f4','#1fb6d9','#d6ff3a','#e8328c','#14171a'][i%7]),sl=C(i%7==2?'#c8412f':'#eceff1');B.blob([x,.04,.042],[.040,.046,.112],bc,[[FT,1]],10,14,(p,c)=>{const t=cl((p[2]+.02)/.17,0,1);p[1]=.04+(p[1]-.04)*(1-.42*t);if(p[1]<.013)p[1]=.002;p[0]=x+(p[0]-x)*(1+.12*Math.sin(t*3))-e*.006*t;return[p,p[1]<.016?sl:c]});
/* Arm: Ärmel, Oberarm, Unterarm, Hand */const ax=e*.176,ew=y=>mix(E,S,(y-.935)/.09);
B.tube([[1.238,.012,.020,[['chest',1]],,-e*.040],[1.230,.034,.040,mix('chest',S,.4),,-e*.026],[1.208,.047,.054,mix('chest',S,.7),,-e*.010],[1.165,.054,.062,[[S,1]]],[1.10,.060,.067,[[S,1]],,e*.003],[1.055,.066,.071,[[S,1]],nu,e*.004],[1.04,.066,.071,[[S,1]],nu,e*.004],[1.046,.047,.05,[[S,1]]]],14,sh,{x:ax});
const gz=gl?1.32:1,hc=gl?C('#f6f6f4'):sk;B.tube([[1.16,.040,.043,[[S,1]]],[1.07,.040,.044,[[S,1]]],[1.02,.036,.039,ew(1.02)],[.98,.034,.037,ew(.98)],[.945,.035,.038,ew(.945)],[.90,.035,.037,[[E,1]]],[.84,.028,.030,[[E,1]]],[.79,.022,.025,[[E,1]]],[.77,.021,.025,[[E,1]]]],12,sk,{x:ax});
B.tube([[.795,.020*gz,.022*gz,[[E,1]]],[.788,.024*gz,.027*gz,[[E,1]]],[.76,.019*gz,.034*gz,[[E,1]]],[.728,.019*gz,.039*gz,[[E,1]],,0,.002],[.70,.017*gz,.036*gz,[[E,1]],,-e*.004,.003],[.675,.014*gz,.030*gz,[[E,1]],,-e*.010,.004],[.655-(gz-1)*.03,.008*gz,.018*gz,[[E,1]],,-e*.015,.004],[.65-(gz-1)*.03,.001,.001,[[E,1]],,-e*.016,.004]],10,hc,{x:ax,z:.002});
B.tube([[.772,.010*gz,.012*gz,[[E,1]],,0,.022*gz],[.75,.011*gz,.012*gz,[[E,1]],,-e*.003,.038*gz],[.722,.009*gz,.010*gz,[[E,1]],,-e*.007,.046*gz],[.706,.001,.001,[[E,1]],,-e*.008,.047*gz]],7,hc,{x:ax})}
/* Skelett */
const g=new T.Group,b=new T.Group,bo=(p,x,y,z=0)=>{const j=new T.Bone;j.position.set(x,y,z);p.add(j);return j},hips=bo(b,0,.74),spine=bo(hips,0,.05),chest=bo(spine,0,.2),head=bo(chest,0,.36),tail=bo(head,0,HC+.04-1.35,-.115),leg=x=>{const h=bo(hips,x,-.04),k=bo(h,0,-.33),f=bo(k,0,-.305);return{h,k,f}},arm=x=>{const s=bo(chest,x,.215),e=bo(s,0,-.225);return{s,e}},L=[leg(.08),leg(-.08)],A=[arm(.176),arm(-.176)];
const m=new T.SkinnedMesh(B.geo(),new T.MeshStandardMaterial({map:this.skinTex(n,kit,i),vertexColors:true,skinning:true,roughness:.8}));m.castShadow=true;g.add(b);b.add(m);g.updateMatrixWorld(true);m.bind(new T.Skeleton([hips,spine,chest,head,tail,L[0].h,L[0].k,L[0].f,L[1].h,L[1].k,L[1].f,A[0].s,A[0].e,A[1].s,A[1].e]));
const z=(this.full?1.5:1.85)*[1,.965,.98,1.03,.95,1.02,.99][i%7],w=[1,.96,.95,1.03,.97,1.05,1][i%7];b.scale.set(z*w,z,z*w);this.s.add(g);
const p={g,b,hips,spine,chest,head,tail,L,A,z,gl,v:i%3,ph:Math.random()*6,bt:Math.random()*20,sp:0,ac:0,fw:1,lt:0,py:0,face:Math.PI,kickT:0,diveT:0,dive:0,cheer:0,lunge:0,jump:0,fall:0,roll:0,to:m};this.players.push(p);return p},
drop(p){this.s.remove(p.g);p.to.geometry.dispose();p.to.material.dispose();p.to.skeleton.dispose();this.players=this.players.filter(q=>q!=p)},
/* Bewegung aus Geschwindigkeit und Blickrichtung. Schrittlänge folgt dem Tempo, der Standfuß bleibt am Boden */
pose(p,x,y,vx,vy,dt,fx,fy){this.at(p.g,x,y);const s=Math.hypot(vx,vy),o=p.sp,PI=Math.PI,wrap=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;p.sp=damp(p.sp,s,12,dt);if(dt>.001)p.ac=damp(p.ac,cl((p.sp-o)/dt,-14,14),7,dt);
const f=fx!=null?Math.atan2(fx,fy):s>.5?Math.atan2(vx,vy):p.face,turn=wrap(f-p.face)*(1-Math.exp(-11*dt));p.face+=turn;p.g.rotation.y=p.face;const S=p.sp,mv=cl(S/1.2,0,1),run=cl((S-1.8)/3.6,0,1);p.roll=damp(p.roll,cl(-turn/Math.max(dt,.001)*.05*S/6,-.3,.3),7,dt);
const an=s>.3?Math.atan2(vx,vy)-p.face:0;p.fw=damp(p.fw,Math.cos(an),10,dt);p.lt=damp(p.lt,Math.sin(an),10,dt);
const A=mv*(.3+.085*Math.min(S,6.5)),cyc=.635*p.z*p.g.scale.x*Math.max(A,.02)*(5.85-.75*run);p.ph+=dt*2*PI*S/Math.max(cyc,.12);p.bt+=dt;const a=p.ph,id=1-mv,sway=Math.sin(p.bt*.55)*id,br=Math.sin(p.bt*1.9)*(.012+.01*id),rdy=p.gl?id:0;
const set=(o,x,v,k=30)=>{o.rotation[x]=damp(o.rotation[x],v,k,dt)},sm=(t,a,b)=>{t=cl((t-a)/(b-a),0,1);return t*t*(3-2*t)},kick=p.kickT>0?cl(1-p.kickT/.34,0,1):-1,ch=p.cheer>0,hz=sway*.045+Math.cos(a)*.045*mv;let drop=-9;
for(let i=0;i<2;i++){const q=a+i*PI,l=p.L[i],m=p.A[i],sd=i?-1:1,sw=Math.sin(q),c=Math.cos(q);
let hip=-(A*sw*p.fw+run*.16+mv*.05)-rdy*.5-.04*id,kn=.08+mv*(.12+(.7+1.1*run)*Math.pow(Math.max(0,Math.cos(q+.45)),1.25))+rdy*.75+id*(.04+.1*Math.max(0,sway*sd)),hs=sd*(.035+rdy*.16)+A*.55*sw*p.lt-hz,pit=mv*(Math.max(0,-sw-.25)*(.7+.5*run)-.22*Math.max(0,sw-.4));
let sh=A*sw*.95*p.fw+run*.12-rdy*.55+br,el=-(.2+mv*.28+run*.95+.25*mv*Math.max(0,-sw)+rdy*.6),out=.1+run*.06+rdy*.42,tw=-.35*run-.15*mv;
if(kick>=0){if(i){hip=lerp(lerp(.15,.8,sm(kick,0,.32)),-1.25,sm(kick,.32,.78));kn=lerp(lerp(.5,1.65,sm(kick,0,.3)),.12,sm(kick,.34,.6));pit=.7;sh=.65;out=.45;el=-.5}else{hip=-.12;kn=.28;pit=0;sh=lerp(.3,-1.0,sm(kick,.2,.7));out=.75;el=-.45}tw=0}
if(p.lunge>0){hip=i?-1.4:.35;kn=i?.12:1.75;pit=i?-.5:.8;out=.95;sh=i?.5:-.2;el=-.45;tw=0;hs=sd*.12}
if(ch){tw=0;if(p.v==0){sh=-2.75;out=.28;el=-.25}else if(p.v==1){sh=i?-2.6+Math.sin(p.bt*13)*.35:-.3;el=i?-.7:-1.2;out=i?.15:.3}else{sh=-.15;out=1.45;el=-.08}if(S<1&&p.v<2){hip=-.2;kn=.42}}
if(p.diveT>0){sh=-2.95;el=-.1;out=.1;hip=i?-.25:.3;kn=i?.6:.35;pit=.8;tw=0}
if(p.fall>0){hip=i?.1:-.35;kn=i?.4:.9;sh=-2.1;el=-.7;pit=.8}
if(p.jump>0){kn=.95;hip=i?.15:-.25;pit=.8;out=.75;sh=-.3;el=-1}
const k=kick>=0?42:30;set(l.h,'x',hip,k);set(l.k,'x',kn,k);set(l.h,'z',p.lunge>0?hs:hs,16);const hx=l.h.rotation.x+p.hips.rotation.x,kx=l.k.rotation.x;set(l.f,'x',cl(pit-hx-kx,-.5,.85),26);set(m.s,'x',sh,24);set(m.s,'z',sd*out,18);set(m.s,'y',sd*tw,14);set(m.e,'x',el,22);
const fp=hx+kx+l.f.rotation.x;drop=Math.max(drop,.33*Math.cos(hx)+.305*Math.cos(hx+kx)+.1*Math.max(0,Math.sin(fp)))}
/* Rumpf: Becken und Schultern drehen gegeneinander, Vorlage beim Antritt, Rücklage beim Bremsen */
const lean=.03+run*.13+cl(p.ac*.022,-.2,.2)*p.fw+rdy*.3+(p.lunge>0?.12:0)+(kick>=0?lerp(-.12,.25,sm(kick,.3,.8)):0)+(p.jump>0?(p.jump>.28?-.32:.5):0)+(ch?-.1:0);
set(p.hips,'x',lean*.35,16);set(p.spine,'x',lean*.45+br,18);set(p.chest,'x',lean*.4,p.jump>0?30:18);const sn=Math.sin(a)*A,ky=kick>=0?lerp(-.45,.5,sm(kick,.25,.75)):null;set(p.hips,'y',ky!=null?-ky*.5:-sn*.24,20);set(p.spine,'y',sn*.2,20);set(p.chest,'y',ky??sn*.34,20);set(p.hips,'z',hz,14);set(p.spine,'z',-hz*.8,14);set(p.chest,'z',-hz*.3,14);
/* Kopf schaut zum Ball */const F=this.fo;let hy=0,hd=0;if(F&&!ch&&p.fall<=0){const dx=F.x-x,dy=F.y-y,d=Math.hypot(dx,dy);if(d>.3){const w=wrap(Math.atan2(dx,dy)-p.face);if(Math.abs(w)<2.3)hy=cl(w,-1.15,1.15);hd=cl((p.z*1.2-(F.z||0))/d,-.5,.5)*Math.cos(cl(w,-1.4,1.4))*.75}}
set(p.head,'y',hy-p.chest.rotation.y-p.spine.rotation.y-p.hips.rotation.y,7);set(p.head,'x',p.jump>0?(p.jump>.28?-.35:.4):hd-lean*.95,p.jump>0?30:10);set(p.tail,'x',.12+run*.55+Math.abs(Math.cos(a))*run*.3,9);set(p.tail,'z',Math.sin(a)*.35*mv,10);
/* Höhe: tiefster Fuß steht auf dem Boden, dazu Flugphase, Sprung, Hechten */
const lie=p.diveT>0||p.fall>.25,hop=p.jump>0?Math.sin(Math.min(1,p.jump/.55)*PI)*.62:0,fly=run*.075*Math.max(0,Math.abs(Math.sin(a))-.45)/.55,up=ch&&S<1&&p.v<2?Math.abs(Math.sin(p.bt*7))*.32:0,air=hop+up+(p.diveT>.25?.35:0)+(p.fall>.25?.16:0),gd=lie?0:(drop-.635)*p.z+fly;
p.air=damp(p.air||0,air,18,dt);p.py=damp(p.py,gd,lie?14:34,dt);p.b.position.y=p.air+p.py;p.b.rotation.z=damp(p.b.rotation.z,p.diveT>0?p.dive*1.35:p.roll,p.diveT>0?11:8,dt);p.b.rotation.x=damp(p.b.rotation.x,p.fall>.25?1.35:0,p.fall>0?10:6,dt);
p.kickT-=dt;p.diveT-=dt;p.lunge-=dt;p.cheer-=dt;p.jump-=dt;p.fall-=dt}});
