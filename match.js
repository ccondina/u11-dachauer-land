/* Spielsimulation, unabhängig von der Darstellung. Feld 35 x 55 m, eigenes Tor bei y=55, Angriff nach oben. */
const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),rnd=Math.random;
/* Ideale Stellung je nach Ball und Phase: gilt für Taktiktafel, Mitspieler und die Zone im Modus „Feste Position“ */
const spot=(h,b,m)=>{if(h[0]=='TW')return{x:17.5+(b.x-17.5)*.18,y:m=='ball'&&b.y<35?49:52.8};
if(m=='grund')return{x:h[1],y:h[2]};const w=m=='gegen'?.7:1.14;let x=17.5+(h[1]-17.5)*w,y;
if(m=='gegen'){x=lerp(x,b.x,.3);y=h[2]+(b.y-27.5)*.45+3}else y=h[2]+(b.y-27.5)*.5-4;
return{x:cl(x,2,33),y:cl(y,5,50)}};
const gdx=(p,up)=>up?p.y:55-p.y;
const NR=[1,2,3,7,8,11,9],QT=75;
class Match{
/* o: form, lvl, lock (Platz im System oder null), demo, tut, skill(k), on(art,text) */
constructor(o){Object.assign(this,o);this.P=[];this.q=1;this.t=QT;this.s=[0,0];this.st={pass:0,ok:0,shot:0,win:0,lost:0,pos:0,posn:0};this.cool=0;this.stam=1;this.in={x:0,y:0,sprint:false};this.charge=0;this.fl=null;this.stop=0;
for(const c of['b','r'])F[c=='b'?this.form:this.rf||'2-3-1'].p.forEach((h,i)=>this.P.push({c,i,h,n:NR[i],x:17.5,y:27.5,px:17.5,py:27.5,vx:0,vy:0,cd:0,safe:0,held:0,think:rnd(),fx:0,fy:c=='b'?-1:1,ev:[]}));if(this.hall)for(const p of this.P){if(p.i==2||p.i==4)p.off=true;if(p.i==1)p.h=['IV',17.5,42,'IV']}this.per=this.hall?2:4;this.rul=!this.demo&&!this.tut&&!this.prac;
this.b={x:17.5,y:27.5,z:0,px:17.5,py:27.5,pz:0,vx:0,vy:0,vz:0,own:null,last:null};this.kick('b')}
mates(c){return this.P.filter(p=>p.c==c&&!p.off)}
sk(k){return this.demo?0:this.skill(k)}
setForm(f){if(this.hall)return;this.form=f;for(const p of this.P)if(p.c=='b')p.h=F[f].p[p.i]}
get mine(){return this.lock!=null?this.P[this.lock]:null}
kick(c){this.fp=null;for(const p of this.P){const h=p.h;let x=h[1],y=h[0]=='TW'?52.8:Math.max(30.5,h[2]);if(h[0]=='ST')y=c==p.c?29:33.5;if(p.c=='r'){x=35-x;y=55-y}Object.assign(p,{x,y,px:x,py:y,vx:0,vy:0,cd:0,safe:0,fx:0,fy:p.c=='b'?-1:1})}
const s=this.mates(c).find(p=>p.h[0]=='ST');s.x=s.px=17.5;s.y=s.py=27.5+(c=='b'?.8:-.8);this.b.last=null;this.give(s);s.safe=1.2;Object.assign(this.b,{x:17.5,y:27.5,z:0,px:17.5,py:27.5,pz:0,vz:0});this.on('whistle')}
give(p){const b=this.b,f=this.fl;p.wl=0;if(b.last&&b.last!=p.c&&!this.demo){if(p.c=='b')this.st.win++;else this.st.lost++}if(f&&f.c=='b'&&p.c=='b'&&f.from!=p&&!f.shot)this.st.ok++;
b.own=p;b.last=p.c;this.fl=null;p.think=.3+rnd()*.25;p.held=0;if(p.c=='b'&&this.lock==null)this.ctrl=p}
fire(p,x,y,v,to,shot,vz=0){const b=this.b,d=Math.hypot(x-b.x,y-b.y)||1;b.vx=(x-b.x)/d*v;b.vy=(y-b.y)/d*v;b.vz=vz;b.own=null;b.last=p.c;p.cd=.45;p.fx=b.vx/v;p.fy=b.vy/v;p.ev.push('kick');this.fl={c:p.c,from:p,to,shot,tried:new Set,t:0};if(p.c=='b'&&to&&this.lock==null)this.ctrl=to;this.on('kick',v)}
open(p,m){let o=9;for(const q of this.P)if(q.c!=p.c&&!q.off){const dx=m.x-p.x,dy=m.y-p.y,k=cl(((q.x-p.x)*dx+(q.y-p.y)*dy)/(dx*dx+dy*dy||1),0,1);if(k>.08)o=Math.min(o,Math.hypot(p.x+dx*k-q.x,p.y+dy*k-q.y))}return o}
best(p,dir){if(this.fp&&this.fp.k=='ecke')return this.mates(p.c).filter(q=>q!=p&&q.h[0]!='TW').sort((x,y)=>D(x,p)-D(y,p))[0];let r=null,bs=-1e9;for(const m of this.mates(p.c)){if(m==p)continue;const d=D(p,m);if(d<3)continue;const f=p.c=='b'?p.y-m.y:m.y-p.y;let s=Math.min(this.open(p,m),4)*3+f*.25-Math.abs(d-11)*.18-(m.h[0]=='TW'?5:0);if(dir)s+=((m.x-p.x)*dir.x+(m.y-p.y)*dir.y)/d*10;if(m==this.aim)s+=1;if(m==this.mine&&!this.demo)s+=2;if(s>bs){bs=s;r=m}}return r}
pass(p,m){if(!m)return;const d=D(p,m),v=cl(10.5+d*.62,12,25),t=d/v*1.1,up=p.c=='b'?-1:1,e=(this.duo?1:p.c=='b'?1-this.sk('pass')*.15:1.1)*d*.035;if(p.c=='b'||this.duo)this.st.pass++;this.fire(p,cl(m.x+m.vx*t+(rnd()-.5)*2*e,1,34),cl(m.y+m.vy*t+up*.4+(rnd()-.5)*2*e,1,54),v,m,0,d>17?2.4:0)}
/* Schuss: Kraft 0..1, dir lenkt in die Ecke */
shoot(p,pw=.55,dir){const up=p.c=='b',gy=up?0:55,d=Math.hypot(17.5-p.x,gy-p.y);if(up?p.y>27.5:p.y<27.5){if((up||this.duo)&&!this.demo)this.on('say','Tore zählen nur aus der gegnerischen Hälfte');return}
const k=this.P.find(q=>q.c!=p.c&&q.h[0]=='TW');let sd=k.x>17.5?-1:1;if(dir&&Math.abs(dir.x)>.35)sd=Math.sign(dir.x);if(up||this.duo)this.st.shot++;const fk=this.fk||this.fp&&this.fp.k=='frei',elf=this.fp&&this.fp.k=='elf',v=fk?(pw>.3?12+pw*6:15):17+pw*11,e=d*(up||this.duo?.085*(1-this.sk('schuss')*.11)+pw*pw*.05:.12+.03*(1-this.lvl)),x=17.5+sd*1.8+(rnd()+rnd()-1)*e*(this.duo&&this.help==p.c?.9:1.5),t=d/v,z=.25+pw*pw*1.75+(rnd()-.5)*.09*d*pw;this.fire(p,x,gy,v,null,1,fk&&pw>.3?(.3+pw*1.9)/t+4.9*t:Math.max(0,z/Math.max(t,.2)+4.9*t*.8));this.fl.x=x;if(elf)this.fl.elf=1}
/* Hoher Ball: landet nach T Sekunden bei (x, y) */
loft(p,x,y,to){const b=this.b,d=Math.hypot(x-b.x,y-b.y),T=cl(.8+d*.028,.95,1.55),e=d*.04;if(p.c=='b'||this.duo)this.st.pass++;x=cl(x+(rnd()-.5)*2*e,1.5,33.5);y=cl(y+(rnd()-.5)*2*e,1.5,53.5);this.fire(p,x,y,Math.hypot(x-b.x,y-b.y)/T,to,0,4.9*T);/* at: Punkt, an dem der Ball auf Kopfhöhe herunterkommt */const th=(T+Math.sqrt(Math.max(0,T*T-1.3)))/2,q=th/T;Object.assign(this.fl,{hi:1,at:{x:lerp(b.x,x,q),y:lerp(b.y,y,q)},T:th})}
/* Ziel für den hohen Ball: Passweg egal, Platz am Ziel zählt. Vom Flügel wird es eine Flanke vors Tor */
lob(p,dir){const up=p.c=='b',Y=q=>up?q.y:55-q.y,cr=Y(p)<18&&Math.abs(p.x-17.5)>7,Z=q=>this.fp&&this.fp.k=='ecke'&&this.fp.pos.get(q)||q;let r=null,bs=-1e9;for(const o of this.mates(p.c)){if(o==p||o.h[0]=='TW')continue;const m=Z(o),d=D(p,m);if(d<6||d>34)continue;const n=Math.min(6,...this.P.filter(q=>q.c!=p.c&&!q.off&&q.h[0]!='TW').map(q=>D(q,m)));let s=n*1.1+(Y(p)-Y(m))*.22-Math.abs(d-17)*.12;if(cr)s+=Y(m)<15&&Math.abs(m.x-17.5)<8?9:0;if(dir)s+=((m.x-p.x)*dir.x+(m.y-p.y)*dir.y)/d*(cr?4:11);if(o==this.mine&&!this.demo)s+=2;if(s>bs){bs=s;r=o}}
if(!r)return this.pass(p,this.best(p,dir));if(cr&&Y(Z(r))<18){const y=cl(Y(Z(r))-1.5,5.8,9.5);return this.loft(p,17.5+(Z(r).x-17.5)*.7+(p.x<17.5?1.5:-1.5),up?y:55-y,r)}this.loft(p,cl(r.x+r.vx*.7,2,33),cl(r.y+r.vy*.7+(up?-1:1),2,53),r)}
/* Kopfball- und Luftduell, einmal je hohem Ball, sobald er herunterkommt */
air(){const b=this.b,f=this.fl;if(!f||!f.hi||f.hd||f.t<f.T-.05)return false;if(b.z<.8){f.hd=1;return false}const K=this.P.find(q=>q.c!=f.c&&!q.off&&q.h[0]=='TW');if(K&&D(K,b)<2.3&&rnd()<.55){f.hd=1;K.ev.push('head');this.on('say','Der Torwart fängt die Flanke');this.give(K);return true}
const L=this.P.filter(q=>!q.off&&q.h[0]!='TW'&&q!=f.from&&D(q,f.at)<1.9);if(!L.length)return false;f.hd=1;const p=L.map(q=>[rnd()-D(q,f.at)*.25+(q==f.hw?.15:0),q]).sort((x,y)=>y[0]-x[0])[0][1],up=p.c=='b',gd=Math.hypot(p.x-17.5,up?p.y:55-p.y),og=up?55-p.y:p.y,hu=!this.demo&&(p==this.ctrl&&up&&!this.sw||p==this.seat(p.c).ctrl&&(up||this.duo));p.ev.push('head');
if(gd<13&&(!this.prac||this.d.big)&&(hu?f.hw==p:p.c==f.c&&rnd()<.7)){const s=this.seat(p.c),k=this.P.find(q=>q.c!=p.c&&q.h[0]=='TW'),sd=hu&&s.dir&&Math.abs(s.dir.x)>.35?Math.sign(s.dir.x):k&&k.x>17.5?-1:1,x=17.5+sd*1.7+(rnd()+rnd()-1)*(1+gd*.26),gy=up?0:55,v=14.5,t=Math.hypot(x-b.x,gy-b.y)/v;if(up||this.duo)s.st.shot++;this.fire(p,x,gy,v,null,1,(.3+rnd()*1.1-b.z)/Math.max(t,.2)+4.9*t);this.fl.x=x;this.fl.kopf=1;this.on('say','Kopfball!');return true}
if(p.c!=f.c&&og<15&&!hu&&!this.prac){const s=p.x<17.5?-1:1;this.fire(p,cl(p.x+s*8,.5,34.5),p.y+(up?-9:9),11,null,0,2.5);return true}
this.give(p);return true}
seat(){return this}
/* ---- Ruhender Ball ---- */
/* k: ecke, frei, elf. c führt aus. Alle Aufstellungen sind für einen Angriff nach oben beschrieben */
dead(k,c,x,y,who){const up=c=='b',w=(X,Y)=>up?{x:X,y:Y}:{x:35-X,y:55-Y},l=w(x,y),b=this.b,T=this.mates(c),O=this.mates(up?'r':'b'),tw=L=>L.find(q=>q.h[0]=='TW'),f=L=>L.filter(q=>q.h[0]!='TW'),s=l.x<17.5?-1:1,pos=new Map,m=this.mine;for(const q of this.P)q.wl=0;
const p=who||(up&&m&&m.h[0]!='TW'&&!this.demo?m:k=='elf'?f(T).find(q=>q.h[0]=='ST'):f(T).sort((a,e)=>D(a,{x,y})-D(e,{x,y}))[0]),A=f(T).filter(q=>q!=p).sort((a,e)=>a.h[2]-e.h[2]),V=f(O).sort((a,e)=>e.h[2]-a.h[2]),put=(L,Z)=>L.forEach((q,i)=>pos.set(q,w(...Z[Math.min(i,Z.length-1)])));
pos.set(tw(T),w(17.5,46));pos.set(tw(O),w(17.5,1.2));
if(k=='ecke'){put(A,[[17.5+s,5.5],[17.5-s*4,7.5],[17.5,12],[17.5+s*11,6],[17.5,31]]);put(V,[[17.5+s*.6,4.2],[17.5-s*3.4,6.2],[17.5,10.4],[17.5+s*7,7.5],[14,14],[17.5,27]])}
else if(k=='elf'){if(!this.so)[...A,...V].forEach((q,i)=>pos.set(q,w(4+i*2.7,14.5+i%2*1.5)))}
else{for(const q of A){const z=spot(q.h,l,'ball');pos.set(q,w(z.x,z.y))}const n=l.y<17?3:l.y<24?2:0,L=Math.hypot(17.5-l.x,l.y)||1,ux=(17.5-l.x)/L,uy=-l.y/L,W=[...V].sort((a,e)=>D(a,{x,y})-D(e,{x,y})).slice(0,n);for(const q of V){const i=W.indexOf(q);if(i>=0){const o=(i-(n-1)/2)*.8;q.wl=1;pos.set(q,w(l.x+ux*5-uy*o,l.y+uy*5+ux*o));continue}let z=spot(q.h,{x:35-l.x,y:55-l.y},'gegen');z={x:35-z.x,y:55-z.y};const d=Math.hypot(z.x-l.x,z.y-l.y);if(d<5.5){z.x+=(z.x-l.x)/(d||1)*(5.5-d);z.y=z.y-(5.5-d)}pos.set(q,w(cl(z.x,1,34),cl(z.y,2,53)))}}
const h=k=='ecke'?w(l.x+s*.35,l.y-.5):w(l.x,l.y+.6);Object.assign(p,{x:h.x,y:h.y,px:h.x,py:h.y,vx:0,vy:0,cd:0,burst:0,tk:0});Object.assign(b,{x,y,z:0,px:x,py:y,pz:0,vx:0,vy:0,vz:0,own:p,last:c});this.fl=null;this.seat(c).ctrl=p;this.fp={k,c,p,x,y,n:0,w:1.4+rnd()*.8,pos};this.on('whistle')}
/* Mensch am Ball bei diesem Team? */
hum(c,p){return!this.demo&&(c=='b'?this.lock==null||p==this.mine:!!this.duo)}
still(dt){const F=this.fp,b=this.b,p=F.p,c=F.c,o=c=='b'?'r':'b',K=this.P.find(q=>q.c==o&&q.h[0]=='TW');F.n+=dt;if(!this.demo){if(this.lock!=null)this.ctrl=this.mine;else if(c=='b')this.ctrl=p;else if(F.k=='elf')this.ctrl=K;else if(!this.ctrl||this.ctrl.h[0]=='TW')this.ctrl=this.mates('b').filter(q=>q.h[0]!='TW').sort((x,y)=>D(x,b)-D(y,b))[0]}
this.head(dt);if(b.own!=p)return;const s=this.seat(c),hu=this.hum(c,p);for(const q of this.P){q.cd-=dt;q.safe-=dt;q.tk-=dt;q.burst=0;if(q.off)continue;if(q==p){q.vx=q.vy=0;/* Der Computer verrät beim Strafstoß meist die Ecke, Menschen verraten im Duell nichts */if(!hu&&F.k=='elf'&&!F.sd){F.sd=rnd()<.5?-1:1;F.lk=rnd()<[.95,.8,.65][this.lvl]?F.sd:-F.sd}const g=hu&&s.dir&&!(this.duo&&F.k=='elf')?s.dir:F.lk&&F.n>F.w-.9?{x:F.lk*.8,y:c=='b'?-1:1}:{x:17.5-b.x,y:(c=='b'?0:55)-b.y},n=Math.hypot(g.x,g.y)||1;q.fx=g.x/n;q.fy=g.y/n;q.lk=0;continue}const z=F.pos.get(q);if(z)this.go(q,z.x,z.y,10.5,dt);else this.go(q,q.x,q.y,1,dt)}
b.x=F.x;b.y=F.y;b.z=0;if(!hu&&F.n>F.w&&(F.n>3.5||this.mates(c).every(q=>{const z=F.pos.get(q);return!z||Math.hypot(q.x-z.x,q.y-z.y)<3||q.h[0]=='TW'}))||F.n>10)this.take(p,F)}
take(p,F){const gd=Math.hypot(p.x-17.5,F.c=='b'?p.y:55-p.y);if(F.k=='elf')return this.shoot(p,.25+rnd()*.35,{x:F.sd||(rnd()<.5?-1:1),y:0});if(F.k=='ecke')return rnd()<.8?this.lob(p):this.pass(p,this.best(p));if(gd<20)return this.shoot(p,.5+rnd()*.22);rnd()<.45?this.lob(p):this.pass(p,this.best(p))}
foul(q,p){const up=p.c=='b',y=up?p.y:55-p.y,elf=y<9&&p.x>7.5&&p.x<27.5,me=q==this.ctrl&&!this.demo&&!this.duo;q.burst=0;q.cd=1;p.ev.push('fall');if(q.c=='b'||this.duo)this.seat(q.c).st.foul=(this.seat(q.c).st.foul||0)+1;this.on('foul',me);this.on('say',elf?'Foul im Strafraum: Strafstoß!':me?'Foul! Von hinten geht nicht':'Foul! Freistoß');if(elf)this.dead('elf',p.c,17.5,up?8:47);else this.dead('frei',p.c,cl(p.x,1.5,33.5),cl(p.y,2,53))}
/* ---- Elfmeterschießen ---- */
shootout(){this.so={s:[0,0],k:[[],[]],c:'b',w:1};this.fp=this.fl=null;this.stop=0;this.b.own=null;this.stam=1;this.t=0;let i=0;for(const p of this.P){if(p.off)continue;const tw=p.h[0]=='TW',x=tw?17.5:9+i++*1.7,y=tw?(p.c=='b'?53.8:1.2):27.5;Object.assign(p,{x,y,px:x,py:y,vx:0,vy:0,tk:0,burst:0,cd:0,wl:0})}}
soTick(dt){const S=this.so,b=this.b;if(this.fp){if(b.own!=this.fp.p)this.fp=null;else return this.still(dt)}
if(S.w>0){S.w-=dt;this.head(dt);for(const p of this.P)if(!p.off)this.go(p,p.x,p.h[0]=='TW'?p.c=='b'?53.8:1.2:27.5,3,dt);this.fly(dt,1);if(S.w<=0){if(S.end){if(!S.over){S.over=1;this.on('sodone')}return}const i=S.c=='b'?0:1,L=this.mates(S.c).filter(p=>p.h[0]!='TW').reverse(),p=L[S.k[i].length%L.length],m=this.mine;for(const q of this.P)if(q.h[0]!='TW'&&!q.off&&Math.abs(q.y-27.5)>1){q.y=q.py=27.5;q.vx=q.vy=0}this.dead('elf',S.c,17.5,S.c=='b'?8:47,p);const K=this.P.find(q=>q.c!=S.c&&q.h[0]=='TW');K.x=K.px=17.5}return}
this.head(dt);for(const c of['b','r'])for(const p of this.mates(c)){p.cd-=dt;if(p.h[0]=='TW')this.keep(p,c,dt);else this.go(p,p.x,p.y,1,dt)}this.fly(dt);if(this.so.w<=0&&(!this.fl||this.fl.t>2.2))this.soEnd(0)}
soEnd(g){const S=this.so,i=S.c=='b'?0:1;if(S.w>0||S.end)return;S.k[i].push(g);S.s[i]+=g;this.b.own=null;this.fl=null;const[a,e]=S.s,na=S.k[0].length,ne=S.k[1].length,ra=Math.max(0,5-na),re=Math.max(0,5-ne);S.end=na>=5&&ne>=5?na==ne&&a!=e:a>e+re||e>a+ra;S.w=S.end?2.2:1.7;S.c=i?'b':'r';this.on('so',[i,g])}
/* Torwart: Stellungsspiel, Hechten, Strafstoß */
keep(p,c,dt){const b=this.b,f=this.fl;let x=17.5+(b.x-17.5)*.16,y=c=='b'?52.8:2.2;if(f&&f.elf&&f.c!=c){if(!f.dv&&f.t>.1){f.dv=1;const s=this.seat(c),h=!this.demo&&(c=='b'?this.lock==null||p==this.mine:this.duo),u=Math.sign(f.x-17.5),g=h?s.dir&&Math.abs(s.dir.x)>.3?Math.sign(s.dir.x):0:rnd()<[.4,.5,.58][this.lvl]?u:-u;p.dx=17.5+g*1.7;if(g){p.ev.push('dive'+g);p.dash=.6}}p.dash-=dt;return this.go(p,f.dv?p.dx:p.x,p.y,p.dash>0?8.5:1,dt,1)}
if(b.y>42&&c=='b'||b.y<13&&c=='r'){const gy=c=='b'?55:0,d=Math.hypot(b.x-17.5,b.y-gy)||1,r=Math.min(3.2,d*.4);x=17.5+(b.x-17.5)/d*r;y=gy+(b.y-gy)/d*r;y=c=='b'?Math.min(y,53.9):Math.max(y,1.1)}
if(f&&f.shot&&f.c!=c){x=cl(f.x,15,20);y=p.y;if(!f.dv&&Math.abs(b.y-p.y)<6.5){f.dv=1;const dx=f.x-p.x;if(Math.abs(dx)>.75&&Math.abs(dx)<3.4){p.ev.push('dive'+(dx>0?1:-1));p.dash=.45}}}
p.dash-=dt;this.go(p,x,y,p.dash>0?6:c=='b'||this.duo?3.6+this.sk('tor')*.3:[2.9,3.5,4.1][this.lvl],dt,p.dash>0)}
/* Zuspiel erlaufen: hohe Bälle am Landepunkt, flache auf dem Weg */
meet(p){const b=this.b,f=this.fl;if(f.hi&&f.t<f.T&&!f.hd)return f.at;const s=Math.hypot(b.vx,b.vy)||1,t=Math.max(0,((p.x-b.x)*b.vx+(p.y-b.y)*b.vy)/s/s);return{x:b.x+b.vx*t,y:b.y+b.vy*t}}
/* ---- Aktionen des Kindes ---- */
btnPassDown(){const o=this.b.own;if(this.stop>0||this.fp&&this.fp.n<.45)return;if(o&&o==this.ctrl&&!this.tut&&(!this.prac||this.d.hi)&&!(this.fp&&this.fp.k=='elf'))this.ph=.001;else this.btnPass()}
btnPassUp(){if(this.ph){this.ph=0;this.btnPass()}}
btnLob(){const o=this.b.own;if(this.stop<=0&&o&&o==this.ctrl)this.lob(o,this.dir)}
btnPass(){const o=this.b.own;if(this.stop>0||this.fp&&(this.fp.n<.45||this.fp.k=='elf'))return;if(o&&o==this.ctrl)this.pass(o,this.aim||this.best(o,this.dir));else if(this.lock!=null){if(o&&o.c=='b'&&D(o,this.mine)>2.5)this.pass(o,this.mine)}
else if(!this.fl||this.fl.c!=(this.tc||'b')){const a=this.mates(this.tc||'b').filter(q=>q!=this.ctrl&&q.h[0]!='TW').sort((x,y)=>D(x,this.b)-D(y,this.b));if(a[0]){this.ctrl=a[0];this.cool=1.3}}}
btnShotDown(){const f=this.fl;if(this.fp&&(this.fp.n<.45||this.fp.p!=this.ctrl))return;if(this.b.own&&this.b.own==this.ctrl){if(this.fp&&this.fp.k=='ecke')return this.btnLob();this.charge=.001}else if(f&&f.hi&&!f.hd&&this.ctrl&&f.c==this.ctrl.c)f.hw=this.ctrl;else this.tackle()}
btnShotUp(){const o=this.b.own;if(this.charge&&o&&o==this.ctrl)this.shoot(o,cl(this.charge,0,1),this.dir);this.charge=0}
tackle(){const p=this.ctrl;if(!p||p.tk>0||this.stop>0||p.h[0]=='TW')return;const b=this.b,d=D(p,b)||1;p.tk=1.3;p.fd=0;p.burst=.26;p.bx=(b.x-p.x)/d;p.by=(b.y-p.y)/d;p.ev.push('lunge')}
tapPass(pt){const o=this.b.own;if(!o||o!=this.ctrl||this.fp&&(this.fp.n<.45||this.fp.k=='elf'&&pt.y>=2.5))return;if(pt.y<2.5&&Math.abs(pt.x-17.5)<5)return this.shoot(o,.55,{x:pt.x-17.5});const m=this.mates('b').filter(q=>q!=o).sort((a,b)=>D(a,pt)-D(b,pt))[0];if(m&&D(m,pt)<5)this.pass(o,m)}
/* ---- Bewegung mit Trägheit ---- */
go(p,x,y,sp,dt,snap){const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy),k=d<.12?0:Math.min(sp,d*(snap?9:3.4))/d;let ax=dx*k-p.vx,ay=dy*k-p.vy;const a=Math.hypot(ax,ay),mx=(snap?30:17)*dt;if(a>mx){ax*=mx/a;ay*=mx/a}p.vx+=ax;p.vy+=ay;p.x=cl(p.x+p.vx*dt,.3,34.7);p.y=cl(p.y+p.vy*dt,.5,54.5);const s=Math.hypot(p.vx,p.vy);if(s>.7){const t=1-Math.exp(-14*dt);p.fx=lerp(p.fx,p.vx/s,t);p.fy=lerp(p.fy,p.vy/s,t);p.lk=0}else p.lk=1}
restart(c,x,y,t){const a=this.mates(c),p=y==null?a.find(q=>q.h[0]=='TW'):a.filter(q=>q.h[0]!='TW').sort((m,n)=>Math.hypot(m.x-x,m.y-y)-Math.hypot(n.x-x,n.y-y))[0];if(y!=null){p.x=p.px=cl(x,.6,34.4);p.y=p.py=cl(y,1,54);p.vx=p.vy=0}for(const q of this.P)if(q.c!=c&&D(q,p)<4&&q.h[0]!='TW'){q.x=q.px=cl(q.x+(q.x<17.5?4:-4),1,34);q.cd=.8}this.give(p);Object.assign(this.b,{x:p.x,y:p.y,z:0,px:p.x,py:p.y,pz:0,vx:0,vy:0,vz:0});p.safe=1.1;this.on('say',t);this.on('whistle')}
/* Entscheidung eines computergesteuerten Ballführers */
brain(p,dt){const up=p.c=='b',Y=up?this.my:this.sty,lv=up?1:this.lvl,F=up?-1:1;p.think-=dt;if(p.think<0){p.think=.4;const press=Math.min(...this.P.filter(q=>q.c!=p.c&&!q.off).map(q=>D(q,p))),gd=Math.hypot(17.5-p.x,(up?0:55)-p.y);
if(p.h[0]=='TW'){if(p.held>1){this.pass(p,this.best(p));return}}else if(this.tut){}else if((this.rul||this.demo)&&(up?p.y:55-p.y)<15&&Math.abs(p.x-17.5)>8&&rnd()<[.25,.4,.5][lv]){this.lob(p);return}else if(this.rul&&!this.hall&&press<3&&rnd()<.1){this.lob(p);return}else if(gd<[10,13,16][lv]&&rnd()<.6){this.shoot(p,.35+rnd()*.3);if(!this.b.own)return}else if(press<2.6+(Y&&Y.pas||0)&&rnd()<[.35,.55,.75][lv]||(up&&p.held>2.2)){const m=this.best(p);if(m){this.pass(p,m);return}}}
if(p.h[0]=='TW')return this.go(p,p.x,p.y,1,dt);const n=this.P.filter(q=>q.c!=p.c&&!q.off).sort((x,y)=>D(x,p)-D(y,p))[0],av=n&&D(n,p)<4.5?(p.x>=n.x?3.5:-3.5):0;this.go(p,cl((Y&&Y.wing&&gdx(p,up)>15?(p.x<17.5?4:31):17.5+(p.x-17.5)*.75)+av,2,33),cl(p.y+F*5,2,53),(up?5.2:[4.7,5.3,5.9][lv])*(this.tut?.45:.88),dt)}
tick(dt){const b=this.b,o=b.own;for(const p of this.P){p.px=p.x;p.py=p.y}b.px=b.x;b.py=b.y;b.pz=b.z;if(this.so)return this.soTick(dt);if(this.fp&&this.stop<=0){if(b.own!=this.fp.p)this.fp=null;else return this.still(dt)}
if(this.stop>0){this.stop-=dt;for(const p of this.P)this.go(p,p.x+p.vx*.2,p.y+p.vy*.2,2,dt);this.fly(dt,1);if(this.stop<=0){if(this.tut)this.on('tutgoal');this.kick(this.next)}return}
if(!this.tut)this.t-=dt;this.cool-=dt;const side=o?o.c:(this.fl?this.fl.c:b.last);
if(this.demo)this.ctrl=null;else if(this.lock!=null)this.ctrl=this.mine;else if(o&&o.c=='b')this.ctrl=o;else if(this.cool<0&&!(this.fl&&this.fl.c=='b'&&this.fl.to)){const n=this.mates('b').filter(q=>q.h[0]!='TW').sort((x,y)=>D(x,b)-D(y,b))[0];if(!this.ctrl||this.ctrl.off||this.ctrl.h[0]=='TW'||D(n,b)+1.8<D(this.ctrl,b)){this.ctrl=n;this.cool=.5}}
this.head(dt);const me=this.ctrl;
/* Stellungsspiel messen und Zone anzeigen */
if(this.lock!=null&&me){this.zone=spot(me.h,b,side=='r'?'gegen':'ball');if(o!=me){this.st.posn+=dt;const near=side=='r'&&this.mates('b').filter(q=>q.h[0]!='TW').sort((x,y)=>D(x,b)-D(y,b))[0]==me;if(D(me,this.zone)<4.6||near||(this.fl&&this.fl.to==me))this.st.pos+=dt}}
const rs=this.duo?5.6:[4.7,5.3,5.9][this.lvl]*(this.fit?.93:1)*(this.sty&&this.sty.v||1)*(this.adj?1+.12*this.adj:1);if(side!=this.sd){this.sd=side;this.gt=0}this.gt+=dt;
for(const c of this.duo&&this.half?['r','b']:['b','r']){const flip=c=='r',att=side==c,B=flip?{x:35-b.x,y:55-b.y}:b,Y=c=='b'?this.my:this.sty,sp=(c=='b'?this.fit?6:5.6:rs)*(this.duo?this.hf(c):1)*(Y&&Y.ctr&&att&&this.gt<4?1.14:1),T=this.mates(c),hb=this.fl&&this.fl.hi&&!this.fl.hd?this.fl.at:b,chase=T.filter(p=>p.h[0]!='TW'&&!(p==me&&this.lock!=null)).sort((x,y)=>D(x,hb)-D(y,hb));
for(const p of T){p.cd-=dt;p.safe-=dt;p.tk-=dt;p.burst-=dt;const f=this.fl;
if(p==o)p.held+=dt;
if(p.burst>0){this.go(p,p.x+p.bx*4,p.y+p.by*4,8.6,dt,1);continue}
if((p==me||p==this.me2)&&!this.demo&&this.human(p,dt))continue;
if(p==o){this.brain(p,dt);if(b.own!=o)return;continue}
if(f&&f.to==p){const z=this.meet(p);this.go(p,z.x,z.y,6.4,dt);continue}
if(p.h[0]=='TW'){this.keep(p,c,dt);continue}
let q=spot(p.h,B,att?'ball':'gegen');if(Y){if(att){if(Y.wid)q.x=17.5+(q.x-17.5)*Y.wid;if(Y.near){q.x=lerp(q.x,B.x,Y.near);q.y=lerp(q.y,B.y,Y.near)}if(Y.ctr&&this.gt<4)q.y-=5}else{if(Y.dep)q.y=cl(q.y+Y.dep,5,50);if(Y.eng)q.x=lerp(q.x,17.5+(B.x-17.5)*.5,Y.eng)}}if(flip)q={x:35-q.x,y:55-q.y};
if((!o&&!f&&p==chase[0])||(!att&&p==chase[0]&&!(o&&o.h[0]=='TW'))){this.go(p,hb.x,hb.y+(o||hb!=b?(c=='b'?.5:-.5):0),c=='b'||this.duo?sp*.85:sp,dt);continue}
if(!att&&p==chase[1]&&o&&Y&&Y.press&&o.h[0]!='TW'){this.go(p,b.x+(b.x>17.5?-1.2:1.2),b.y+(c=='b'?-.8:.8),sp*.92,dt);continue}
if(!att&&p==chase[1]&&o){const gy=c=='b'?55:0;q={x:lerp(b.x,17.5,.3),y:lerp(b.y,gy,.25)}}
/* Ball außen am Strafraum: Mitte besetzen */if(att&&o&&this.rul&&p.h[0]!='AV'&&p.h[0]!='IV'){const oy=c=='b'?o.y:55-o.y;if(oy<17&&Math.abs(o.x-17.5)>7.5){const s=o.x<17.5?-1:1,z=p.h[0]=='ST'?[17.5+s*1.5,7]:p.h[0]=='FL'?[17.5-s*4.5,8.5]:[17.5,13.5];q={x:z[0],y:c=='b'?z[1]:55-z[1]}}}
if(att)for(const e of this.P)if(e.c!=c&&!e.off){const d=D(e,p);if(d<3.5){q.x+=(p.x-e.x)/(d||1)*2.2;q.y+=(p.y-e.y)/(d||1)*1.5}}
this.go(p,cl(q.x,1.5,33.5),cl(q.y,3,52),sp*.9,dt)}}
this.sep();if(b.own)this.carry(dt);else this.fly(dt);
if(this.t<=0&&this.stop<=0){this.t=0;this.on('quarter')}}
fly(dt,dead){const b=this.b,f=this.fl;if(b.own)return;this.phys(dt);
if(dead){/* Ball zappelt im Netz */if(b.y<-.9||b.y>55.9){b.vy*=.6;b.vx*=.8;b.y=cl(b.y,-1.15,56.15)}b.x=cl(b.x,15.2,19.8);return}
const v=Math.hypot(b.vx,b.vy);if(f)f.t+=dt;if(v<3&&f&&!f.shot)this.fl=null;
if(b.y<0||b.y>55){const c=b.y<0?'b':'r',ax=Math.abs(b.x-17.5);if(ax<2.44&&b.z<1.9&&f){if(this.so)return this.soEnd(1);this.s[c=='b'?0:1]++;this.stop=2.6;this.next=c=='b'?'r':'b';for(const p of this.P)if(p.c==c)p.ev.push('cheer');this.on('goal',c);return}
if(f&&f.shot&&!f.post&&(Math.abs(ax-2.5)<.16&&b.z<2||ax<2.5&&Math.abs(b.z-2)<.13)){f.post=1;b.y=c=='b'?.05:54.95;b.vy*=-.5;b.vx+=(rnd()-.5)*5;this.fl=null;this.on('post');this.on('say','Aluminium!');if(this.so)this.soEnd(0);return}
if(this.so)return this.soEnd(0);if(this.hall){b.y=c=='b'?.05:54.95;b.vy*=-.7;b.vx*=.9;if(f){f.shot=0;f.to=null;f.elf=0}this.on('post');return}const l=b.last,ov=f&&f.shot&&(f.c=='b'||this.duo)&&!this.demo;if(l==c)this.restart(c=='b'?'r':'b',0,null,ov?(b.z>1.9?'Drüber! Etwas weniger Kraft':'Knapp vorbei!'):'Der Torwart hat den Ball');else if(this.rul){this.on('say','Ecke!');this.dead('ecke',c,b.x<17.5?.4:34.6,c=='b'?.4:54.6)}else this.restart(c,b.x<17.5?1:34,c=='b'?1.2:53.8,'Eckball');return}
if(b.x<0||b.x>35){if(this.hall||this.so){b.x=cl(b.x,.05,34.95);b.vx*=-.78;if(f)f.to=null;this.on('kick',9);return}this.restart(b.last=='b'?'r':'b',b.x,b.y,'Seitenaus: Ball vom Boden ins Spiel');return}
if(!this.air())this.capture(v)}
head(dt){const b=this.b,o=b.own,me=this.ctrl,l=this.l=Math.hypot(this.in.x,this.in.y);this.dir=l>.15?{x:this.in.x/l,y:this.in.y/l}:null;this.aim=me&&o==me?this.best(me,this.dir):null;
if(this.ph){if(o!=me)this.ph=0;else if((this.ph+=dt)>.26){this.ph=0;this.btnLob()}}if(this.charge)this.charge=o==me?Math.min(1,this.charge+dt/.75):0;
const spr=this.in.sprint&&this.dir&&this.stam>.03;this.stam=cl(this.stam+(spr?-dt*.3:dt*.14),0,1);this.spr=spr;}
human(p,dt){const b=this.b,o=b.own,f=this.fl;if(f&&f.to==p&&!f.shot){/* Zuspiel wird automatisch angenommen */const z=this.meet(p);this.go(p,z.x,z.y,6.6,dt,1);return true}
if(this.dir){const s=(o==p?5.6+this.sk('drib')*.14+(this.spr?1:0):6.1+(this.spr?1.4:0))*Math.min(1,this.l*1.15)*(p.tk>.6?.6:1)*(this.duo?this.hf(p.c):1);this.go(p,p.x+this.dir.x*3,p.y+this.dir.y*3,s,dt,1);return true}
if(p==o){this.go(p,p.x,p.y,1,dt);if(p.h[0]=='TW'&&p.held>5)this.pass(p,this.best(p));return true}
if(this.lock!=null&&p.h[0]!='TW'){this.go(p,p.x,p.y,1,dt);return true}return false}
sep(){/* Figuren schieben sich auseinander */
for(let i=0;i<this.P.length;i++)for(let j=i+1;j<this.P.length;j++){const p=this.P[i],q=this.P[j];if(p.off||q.off)continue;const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d<.85&&d>.001){const k=(.85-d)/2/d;p.x-=dx*k;p.y-=dy*k;q.x+=dx*k;q.y+=dy*k}}}
carry(dt){const b=this.b,me=this.ctrl,spr=this.spr,p=b.own,s=Math.hypot(p.vx,p.vy);p.dt=(p.dt||0)+dt*s*1.35;const r=.62+Math.abs(Math.sin(p.dt))*.1*s*((p==me&&spr)||(this.duo&&p==this.me2&&this.R.spr)?1.5:.85),n=Math.hypot(p.fx,p.fy)||1,k=1-Math.exp(-17*dt);b.x=lerp(b.x,p.x+p.fx/n*r,k);b.y=lerp(b.y,p.y+p.fy/n*r,k);b.z=Math.max(0,b.z-3*dt);b.vz=0;
if(p.h[0]!='TW'&&p.safe<0)for(const q of this.Q||this.P)if(q.c!=p.c&&!q.off&&q.cd<0&&Math.min(D(q,p),D(q,b))<1.35){let k=this.duo?(1.5+(q==me||q==this.me2?.7:0))*(this.seat(p.c).spr&&p==this.seat(p.c).ctrl?1.4:1)*this.hf(q.c)**5/this.hf(p.c)**4:q.c=='b'?1.5+this.sk('zwei')*.25+(q==me?.7:0):[.7,1.2,1.8][this.lvl]*(this.sty&&this.sty.z||1)*(this.adj?Math.exp(.47*this.adj):1)*(1-this.sk('drib')*.07)*(p==me&&spr?1.4:1);const bh=this.rul&&(p.fx*(q.x-p.x)+p.fy*(q.y-p.y))/(D(p,q)||1)<(q.burst>0?-.45:-.2);if(q.burst>0){k=9;if(bh&&!q.fd&&D(q,p)<1.3){q.fd=1;if(rnd()<.6){this.foul(q,p);return}}}k*=(q.c=='b'?this.eB:this.eR)||1;if(this.fit)k*=q.c=='b'?1.3:.6;if(rnd()<k*dt){if(bh&&q.burst<=0&&!(q==me||q==this.me2)&&rnd()<(q.c=='r'?.5:.16)){q.ev.push('lunge');this.foul(q,p);return}p.cd=.9;this.give(q);q.safe=.6;this.on('kick',10);if(q.c=='b'&&!this.demo&&!this.duo)this.on('say',q==me?'Stark! Ball erobert':'Ball erobert');break}}}
phys(dt){const b=this.b,f=this.fl;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(b.z>0)b.vz-=9.8*dt;if(b.z<=0){b.z=0;if(b.vz<-1.2){b.vz*=-.48;b.vx*=.86;b.vy*=.86}else b.vz=0;const k=Math.exp(-(f&&f.shot?.35:.62)*dt);b.vx*=k;b.vy*=k}}
capture(v){const b=this.b,f=this.fl;for(const p of this.Q||this.P){if(p.cd>0||p.off)continue;const d=D(p,b),tw=p.h[0]=='TW';if(b.z>(tw?2.3:p.wl?1.2:1.5)||f&&f.hi&&!f.hd&&f.t<f.T*.6)continue;if(f&&f.to==p?d<1.2:tw&&f&&f.shot&&f.c!=p.c?d<1.7:d<1){if(f&&f.c!=p.c&&v>8){if(f.tried.has(p))continue;f.tried.add(p);const k=tw&&f.elf?.62:p.wl&&f.shot?.93:tw?(p.c=='b'||this.duo?.62+this.sk('tor')*.05:[.5,.62,.74][this.lvl]+(this.sty&&this.sty.g||0)+(this.adj||0)*.12)-(this.tut?.45:0)-(v>25?.12:0)+(this.duo&&this.help==p.c?.15:0)+(f.kopf?.06:0):f.shot?.3:(p.c=='r'&&!this.duo?[.4,.55,.7][this.lvl]-this.sk('sicht')*.05:.6);if(rnd()>k)continue;if(tw&&f.shot&&!this.demo){this.on('say',p.c=='b'||this.duo?'Gehalten!':'Der Torwart hält');this.on('save')}/* harte Schüsse nur abwehren: Ball geht zur Seite */if(f.shot&&!this.prac&&!this.so&&(tw?v>19&&rnd()<.25:1)){const s=b.x<p.x?-1:1;b.last=p.c;p.cd=.6;b.vx=s*(tw?9+rnd()*5:5+rnd()*5);b.vy=tw?(p.c=='b'?1:-1)*(3+rnd()*5):-b.vy*.3;if(tw){b.x=p.x+s*Math.max(.5,2.7-Math.abs(p.x-17.5));b.y=p.y}b.vz=1.5;this.fl={c:p.c,from:p,to:null,tried:new Set([p]),t:0};return}}this.give(p);if(this.so&&tw)this.soEnd(0);break}}}}
