/* Spielbare Übungen: nutzen Bewegung, Ball und Steuerung aus dem Match, aber eigenes Feld, eigene Ziele und Punkte.
   b/r: Figuren [Platz im Team, x, y, Rolle]. Platz 0 ist der Torwart. box: Feldgrenzen. g: Minitore [x,y,oben?1:0]. st: Punkte für 1, 2, 3 Sterne. */
const PT=60;
const PR={
tore:{z:'Dribble durch möglichst viele Hütchentore, nie zweimal nacheinander durch dasselbe.',tip:'Ohne Sprint bleibt der Ball enger am Fuß.',box:[2,2,33,26],b:[[6,17.5,16,'ZM']],r:[[6,8,11,'ST'],[5,27,14,'FL']],rn:[0,1,2],gates:[[6,9,6],[16.5,20.5,5],[27,30,8],[6,9,19],[16.5,20.5,12],[26,29,21]],st:[7,12,18]},
rondo:{z:'Spiel den Ball im Viereck, ohne dass Rot ihn bekommt. Jeder angekommene Pass ist ein Punkt, acht am Stück geben zwei extra.',tip:'Zieh in die Richtung, in die du passen willst.',box:[8,3,27,24],b:[[4,17.5,5,'ZM'],[5,25,13.5,'FL'],[6,17.5,22,'ST'],[3,10,13.5,'FL']],r:[[4,17.5,13.5,'ZM'],[5,15,12,'ZM']],rn:[1,1,2],st:[15,28,42]},
aufbau:{z:'Starte beim Torwart und bring den Ball über deine Mitspieler in eines der beiden Minitore.',tip:'Ist eine Seite zu, spiel zurück und über die andere.',box:[2,1,33,27],b:[[0,17.5,25,'TW'],[1,8,20,'AV'],[2,27,20,'AV'],[4,17.5,13,'ZM']],r:[[4,14,13,'ZM'],[6,21,13,'ST']],rn:[1,2,2],g:[[10,2,1],[25,2,1]],st:[2,5,8]},
eins:{z:'Geh am Verteidiger vorbei und triff eines der beiden Minitore.',tip:'Lauf erst auf ein Tor zu und zieh dann schnell zum anderen.',box:[7.5,1,27.5,26],b:[[5,17.5,23,'FL']],r:[[2,17.5,9,'AV']],rn:[1,1,1],g:[[12,2,1],[23,2,1]],st:[2,4,6]},
doppel:{z:'Spiel den Wandspieler an, lauf weiter, bekomm den Ball zurück und schieß. Nur Tore nach Doppelpass zählen.',tip:'Nach dem Pass sofort losrennen.',box:[2,0,33,27],b:[[6,11,22,'ST'],[4,23,14,'ZM']],r:[[0,17.5,2.2,'TW'],[4,9,26,'ZM']],rn:[1,2,2],lock:6,big:1,st:[2,4,6]},
zwei1:{z:'Zu zweit gegen einen Verteidiger und den Torwart. Schieß ein Tor.',tip:'Zieh den Verteidiger auf dich und pass erst dann.',box:[3,0,32,27],b:[[6,12,23,'ST'],[5,24,23,'FL']],r:[[0,17.5,2.2,'TW'],[2,17,11,'AV'],[1,17,21,'AV']],rn:[2,2,3],big:1,st:[2,4,6]},
stellen:{z:'Verteidige das Tor. Punkt, wenn du den Ball eroberst oder den Gegner über die Seitenlinie drängst.',tip:'Bleib zwischen Ball und Tor. Drück „Angreifen“ erst, wenn er nah ist.',box:[8.5,30,26.5,55],b:[[2,17.5,46,'AV']],r:[[5,17.5,35,'FL']],rn:[1,1,1],lock:2,st:[5,9,13]},
drei:{z:'3 gegen 3: Greif die oberen Minitore an und verteidige die unteren.',tip:'Ist ein Tor zugestellt, spiel auf das andere.',box:[2,1,33,26],b:[[3,9,18,'FL'],[4,17.5,19,'ZM'],[5,26,18,'FL']],r:[[3,26,9,'FL'],[4,17.5,8,'ZM'],[5,9,9,'FL']],rn:[3,3,3],g:[[8,2,1],[27,2,1],[8,25,0],[27,25,0]],st:[1,2,4]},
torwart:{z:'Halte die Schüsse. Danach „Abwurf“ auf das Minitor gibt einen Punkt extra.',tip:'Lauf in den hellen Kreis. Ist der Ball weit weg, drück „Hechten“.',box:[1,28,34,55],b:[[0,17.5,53.6,'TW']],r:[[3,10,41,'FL'],[5,25,41,'FL']],rn:[2,2,2],lock:0,g:[[5,37,1],[30,37,1]],st:[12,18,25]},
slalom:{z:'Dribble der Reihe nach durch die Hütchentore. Der helle Kreis zeigt das nächste.',tip:'Vor dem Tor bremsen, danach Vollgas mit Sprint.',box:[1,1,34,27],b:[[6,5.7,24,'ST']],r:[[4,17.5,24,'ZM']],rn:[0,1,1],seq:1,gates:[[4,7.5,20],[10,13.5,14],[16,19.5,8],[22,25.5,14],[28,31.5,20],[22,25.5,5],[10,13.5,5]],st:[9,16,23]},
abschirm:{z:'Behalte den Ball so lange wie möglich. Alle eineinhalb Sekunden in Bewegung gibt es einen Punkt.',tip:'Dreh dich so, dass du zwischen Gegner und Ball bist.',box:[9,4,26,23],b:[[6,17.5,16,'ST']],r:[[4,17.5,8,'ZM'],[5,12,8,'ZM']],rn:[1,1,2],st:[10,18,26]},
passtore:{z:'Pass durch ein Hütchentor zum Mitspieler. Nie zweimal nacheinander durch dasselbe Tor.',tip:'Deine Mitspieler laufen hinter ein Tor. Pass genau dann.',box:[2,1,33,27],b:[[6,9.5,23,'ST'],[4,9.5,13.5,'ZM'],[5,25.5,13.5,'FL']],r:[[4,17.5,9,'ZM'],[5,17.5,18,'ZM']],rn:[0,1,2],gates:[[8,11,9],[24,27,9],[8,11,18],[24,27,18],[16,19,13.5]],st:[6,11,17]},
verlagern:{z:'Bring den Ball von einer Außenzone in die andere. Jeder Seitenwechsel ist ein Punkt.',tip:'Locke die Gegner auf eine Seite, dann schnell über die Mitte.',box:[1,1,34,27],b:[[1,5,18,'AV'],[4,17.5,22,'ZM'],[2,30,18,'AV'],[3,5,8,'FL'],[5,30,8,'FL']],r:[[4,11,16,'ZM'],[6,15,11,'ST'],[5,20,15,'ZM']],rn:[1,2,3],cn:[[9,2],[9,14],[9,25],[26,2],[26,14],[26,25]],st:[5,10,16]},
flanke:{z:'Zieh über den Flügel nach vorne und leg in die Mitte zurück. Nur Tore nach einem Pass von außen zählen.',tip:'Erst tief gehen, dann flach zurücklegen und schießen.',box:[1,0,34,27],b:[[5,28,21,'FL'],[6,15,21,'ST']],r:[[0,17.5,2.2,'TW'],[2,20,11,'AV'],[1,15,10,'AV']],rn:[1,2,3],big:1,cn:[[25,2],[25,7],[25,12]],st:[2,4,6]},
strafstoss:{z:'Der Torwart bewegt sich. Ziel mit dem Joystick auf eine Ecke und schieß im richtigen Moment.',tip:'Kurz halten ist flach und genau, lang halten ist fest und riskant.',box:[1,0,34,27],b:[[6,17.5,9.2,'ST']],r:[[0,17.5,1.4,'TW']],rn:[1,1,1],big:1,cn:[],st:[5,9,13]},
konter:{z:'Erobere den Ball. Danach hast du acht Sekunden für ein Tor auf eines der Minitore.',tip:'Nach dem Ballgewinn sofort den freien Flügel suchen.',box:[1,1,34,27],b:[[4,17.5,19,'ZM'],[3,8,20,'FL'],[5,27,20,'FL']],r:[[6,17.5,11,'ST'],[1,12,7,'AV'],[2,23,7,'AV']],rn:[2,3,3],g:[[10,2,1],[25,2,1]],start:6,st:[2,4,6]},
jaeger:{z:'Vier Gegner passen sich den Ball zu. Fang ihn so oft wie möglich ab.',tip:'Stell dich in den Passweg, statt nur dem Ball hinterherzulaufen.',box:[8,3,27,24],b:[[4,17.5,13.5,'ZM']],r:[[4,17.5,5,'ZM'],[5,25,13.5,'FL'],[6,17.5,22,'ST'],[3,10,13.5,'FL']],rn:[4,4,4],lock:4,start:4,st:[3,6,10]},
raus:{z:'Ein Gegner läuft allein auf dich zu. Komm heraus und hol dir den Ball. Auf „Schwer“ sind es zwei.',tip:'Mit Sprint raus, vor dem Gegner Sprint loslassen und erst hechten, wenn seine Finte vorbei ist.',box:[5,28,30,55],b:[[0,17.5,53.4,'TW']],r:[[6,17.5,34,'ST'],[4,24,33,'ZM']],rn:[1,1,2],lock:0,start:6,cn:[[8,42],[27,42]],st:[4,8,12]},
hochpass:{z:'Spiel den Ball hoch über die rote Kette zu einem Mitspieler dahinter. Flache Pässe zählen nicht.',tip:'Halte „Pass“ gedrückt, dann fliegt der Ball hoch.',box:[1,1,34,27],hi:1,b:[[4,17.5,23,'ZM'],[3,8,8,'FL'],[5,27,8,'FL']],r:[[1,12,15.5,'AV'],[2,23,15.5,'AV'],[4,17.5,10,'ZM']],rn:[2,2,3],cn:[[1.5,13],[11,13],[24,13],[33.5,13]],st:[8,15,22]},
kopfball:{z:'Flanke vom Flügel vors Tor und köpf den Ball hinein. Ein Kopfballtor zählt doppelt.',tip:'„Pass“ halten für die Flanke. Drück „Kopfball“, solange der Ball fliegt.',box:[1,0,34,27],hi:1,big:1,mir:1,b:[[5,29,10,'FL'],[6,18.5,14,'ST'],[3,11,14,'FL']],r:[[0,17.5,2.2,'TW'],[1,17,7,'AV'],[2,13,8.5,'AV']],rn:[1,2,3],cn:[],st:[3,6,10]},
ecke:{z:'Bring die Ecke hoch vors Tor oder spiel sie kurz. Jedes Tor zählt.',tip:'„Kurz“ geht flach zum nächsten Mitspieler, „Flanke“ hoch vors Tor. Dann „Kopfball“ drücken.',box:[-1,0,36,27],hi:1,big:1,mir:1,fz:1,b:[[5,34.5,.6,'FL'],[6,18.5,6.5,'ST'],[3,13,8.5,'FL'],[4,28.5,7,'ZM']],r:[[0,17.5,1.6,'TW'],[1,18,5,'AV'],[2,14,7,'AV'],[4,25.5,8,'ZM']],rn:[2,3,4],cn:[],st:[2,4,6]},
freistoss:{z:'Triff mit dem Freistoß über die Mauer oder an ihr vorbei.',tip:'Lass „Schuss“ bei gut halber Kraft los, dann fliegt der Ball über die Mauer. Der Joystick zielt in eine Ecke.',box:[1,0,34,30],big:1,fz:1,lock:6,b:[[6,17.5,16,'ST']],r:[[0,17.5,2,'TW'],[1,16,10,'AV'],[2,17,10,'AV'],[4,18,10,'ZM']],rn:[3,3,4],cn:[],st:[3,5,8]}};
class Practice extends Match{
constructor(k,lvl,skill,on){super({form:'2-3-1',lvl,lock:PR[k].lock??null,skill,on,prac:k,d:PR[k],eB:{stellen:.24,raus:.22,jaeger:.7,konter:.8}[k]||1,eR:{abschirm:.95,slalom:.5,passtore:.7,flanke:.7,konter:.6,eins:.45,drei:.5,zwei1:.8,tore:.6}[k]||1})}
kick(){const d=this.d;this.t=PT;this.pts=0;this.nx=0;this.ser=0;this.n=0;this.last=-1;for(const p of this.P){p.off=true;p.h=[p.i?'ZM':'TW',17.5,27.5]}
for(const[i,x,y,h]of d.b)Object.assign(this.P[i],{off:false,h:[h,x,y],hx:x,hy:y});d.r.slice(0,d.rn[this.lvl]).forEach(([i,x,y,h])=>Object.assign(this.P[7+i],{off:false,h:[h,x,y],hx:x,hy:y}));this.reset()}
/* Alle zurück auf Anfang, Ball beim Startspieler */
reset(){const d=this.d,k=this.prac;this.mr=d.mir&&this.n++%2;this.fk=k=='freistoss';this.ph=0;for(const p of this.P)if(!p.off){p.wl=0;const hx=this.mr?35-p.hx:p.hx;Object.assign(p,{x:hx,y:p.hy,px:hx,py:p.hy,vx:0,vy:0,cd:0,safe:0,tk:0,burst:0,think:.5,fx:0,fy:p.c=='b'?-1:1})}
this.wing=0;this.won=0;this.hold=0;this.side=0;this.nx=k=='slalom'?0:this.nx;
this.dp=0;this.saved=0;this.zone=null;this.charge=0;this.stop=0;const f=k=='torwart'?this.P[7+[3,5][this.n++%2]]:k=='stellen'?this.P[7+5]:d.start!=null?this.P[7+d.start]:this.P[d.b[0][0]];if(k=='stellen'){f.x=f.px=f.hx+(rnd()-.5)*9;this.wx=rnd()<.5?12:23}
if(k=='raus'){this.stam=1;f.x=f.px=17.5+(rnd()-.5)*14;f.y=f.py=33;this.wx=f.x;f.rd=f.ru=0;const m=this.P[7+4];if(!m.off){m.x=m.px=f.x<17.5?f.x+7:f.x-7;m.y=m.py=32}}if(k=='strafstoss')this.sw=rnd()*6;
if(k=='freistoss'){const x=f.x=f.px=17.5+(rnd()-.5)*13,y=f.y=f.py=14+rnd()*3.5,L=Math.hypot(17.5-x,y),ux=(17.5-x)/L,uy=-y/L,W=this.mates('r').filter(q=>q.h[0]!='TW');W.forEach((q,i)=>{const o=(i-(W.length-1)/2)*.85;q.wl=1;q.x=q.px=x+ux*5-uy*o;q.y=q.py=y+uy*5+ux*o})}
this.b.last=null;this.fl=null;super.give(f);this.fz=d.fz?f:null;f.safe=d.fz?99:.9;Object.assign(this.b,{x:f.x,y:f.y,z:0,px:f.x,py:f.y,pz:0,vx:0,vy:0,vz:0});if(k=='torwart'){this.wait=.9+rnd()*.7;this.tx=17.5+(rnd()<.5?-1:1)*(.6+rnd()*[1.1,1.5,1.8][this.lvl]);}}
end(t,pt,w=1){if(this.stop>0)return;if(pt){this.pts+=pt;this.on('pt',t)}else this.on('miss',t);this.stop=w;this.b.own=null}
labels(m){const f=this.fl;return this.prac=='ecke'&&this.fz&&this.b.own==this.fz?['Kurz','Flanke']:this.prac=='freistoss'?['–',m?'Schuss':'–']:!m&&this.d.big&&f&&f.hi&&f.c=='b'&&!f.hd?['–','Kopfball']:this.prac=='torwart'?[this.b.own==this.ctrl?'Abwurf':'–','Hechten']:this.prac=='raus'?['–','Hechten']:this.prac=='strafstoss'?['–',m?'Schuss':'–']:this.prac=='slalom'||this.prac=='abschirm'?['–','–']:this.lock==2||this.prac=='jaeger'?['–','Angreifen']:m?['Pass','Schuss']:this.prac=='doppel'?['Ball fordern','–']:['Wechseln','Angreifen']}
give(p){const f=this.fl,k=this.prac;super.give(p);if(this.stop>0)return;
if(p.c=='b'){if(k=='rondo'&&f&&f.from!=p&&f.c=='b'){this.pts++;this.ser++;if(this.ser%8==0){this.pts+=2;this.on('pt','Acht am Stück! +2')}else this.on('tick')}
if(k=='doppel'&&p.i==6&&this.dp==1){this.dp=2;this.on('say','Jetzt schießen!')}if(k=='doppel'&&p.i==4)this.dp=1;
if(k=='hochpass'&&f&&f.from!=p&&p.y<14.5)f.hi?this.end('Angekommen!',1,.6):this.end('Flach zählt nicht: Pass halten',0,.8);if(k=='stellen')this.end('Ball erobert!',1);if(k=='jaeger')this.end('Abgefangen!',1,.6);if(k=='raus')p.y<52.6?this.end('Stark gehalten!',1):this.end('Gehalten! Punkte gibt es nur, wenn du herauskommst',0,1.4);if(k=='konter'&&!this.won){this.won=8;this.on('say','Jetzt schnell!')}
if(k=='passtore'&&f&&f.from!=p&&f.gate!=null){if(f.gate!=this.last){this.last=f.gate;this.pts++;this.on('pt','Durchs Tor! '+this.pts)}else this.on('say','Nimm ein anderes Tor')}
if(k=='verlagern'&&this.side!==undefined){const s=p.x<9.5?-1:p.x>25.5?1:0;if(s&&this.side&&s!=this.side){this.pts++;this.on('pt','Seite gewechselt!')}if(s)this.side=s}if(k=='torwart'){this.pts++;this.saved=1;this.wait=2.4;this.on('pt','Gehalten!')}}
else if(!['drei','stellen','torwart','jaeger','raus'].includes(k)){this.ser=0;this.end(p.h[0]=='TW'?'Der Torwart hält':k=='freistoss'?'Die Mauer war im Weg':'Ball verloren',0)}}
btnPass(){if(this.stop>0)return;const o=this.b.own;if(this.prac=='torwart'){if(o==this.ctrl){const g=this.d.g[this.b.x>17.5?1:0],s=this.b;this.fire(o,g[0],g[1]-.5,24,null,0,3.4);this.fl.thr=1}return}if(this.lock==2||['jaeger','raus','strafstoss','slalom','abschirm','freistoss'].includes(this.prac))return;super.btnPass()}
pass(p,m){if(this.prac=='flanke'&&p.c=='b')this.wing=(p.x>24.5||p.x<10.5)&&p.y<14?1:0;super.pass(p,m)}
btnShotDown(){if(this.prac=='slalom'||this.prac=='abschirm')return;if(this.prac=='torwart'||this.prac=='raus')return this.hecht();if(this.prac=='ecke'&&this.fz&&this.b.own==this.fz&&this.fz==this.ctrl)return this.stop>0?0:this.btnLob();super.btnShotDown()}
hecht(){const p=this.ctrl;if(!p||p.tk>0||this.b.own==p)return;const s=this.dir&&Math.abs(this.dir.x)>.2?Math.sign(this.dir.x):Math.sign((this.fl&&this.prac=='torwart'?this.tx:this.b.x+this.b.vx*.15)-p.x)||1;p.tk=1;p.dvg=.55;p.ok=D(p,this.b)<2&&Math.hypot(p.vx,p.vy)<4.9&&!(this.b.own&&this.b.own.rd>.12);p.burst=.3;p.bx=s;p.by=0;p.ev.push('dive'+s)}
shoot(p,pw=.55,dir){const G=this.d.g;if(!G||this.prac=='torwart')return super.shoot(p,pw,dir);
const up=p.c=='b'?1:0,t=G.filter(g=>g[2]==up).sort((a,b)=>{const f=g=>Math.hypot(g[0]-p.x,g[1]-p.y)-(dir?((g[0]-p.x)*dir.x+(g[1]-p.y)*dir.y)*.8:0);return f(a)-f(b)})[0],d=Math.hypot(t[0]-p.x,t[1]-p.y),e=d*(up?.055*(1-this.sk('schuss')*.11)+pw*pw*.05:.07);this.fire(p,t[0]+(rnd()+rnd()-1)*e*1.5,t[1]-(up?.3:-.3),14+pw*9,null,0,pw>.75?2.6:0);this.fl.shot=0}
tapPass(pt){const o=this.b.own;if(o&&o==this.ctrl){const g=(this.d.g||[]).find(g=>g[2]&&Math.hypot(g[0]-pt.x,g[1]-pt.y)<2.2);if(g&&this.prac!='torwart')return this.shoot(o,.5,{x:(g[0]-o.x)/D(o,{x:g[0],y:g[1]}),y:(g[1]-o.y)/D(o,{x:g[0],y:g[1]})})}super.tapPass(pt)}
tick(dt){const b=this.b,k=this.prac,d=this.d;for(const p of this.P){p.px=p.x;p.py=p.y}b.px=b.x;b.py=b.y;b.pz=b.z;this.t-=dt;
if(this.t<=0&&!this.over){this.over=1;this.t=0;this.on('done');return}
if(this.stop>0){this.stop-=dt;for(const p of this.P)if(!p.off)this.go(p,p.x+p.vx*.2,p.y+p.vy*.2,2,dt);this.phys(dt);/* Ball rollt außerhalb des Übungsfelds schnell aus */if(b.x<d.box[0]-1||b.x>d.box[2]+1||b.y<d.box[1]-1||b.y>d.box[3]+1){const q=Math.exp(-7*dt);b.vx*=q;b.vy*=q}if(d.big&&b.y<-.9){b.y=Math.max(b.y,-1.15);b.vy*=.5;b.x=cl(b.x,15.2,19.8)}if(this.stop<=0){this.stop=0;this.reset()}return}
let o=b.own;if(this.lock!=null)this.ctrl=this.mine;else if(o&&o.c=='b')this.ctrl=o;else if(!(this.fl&&this.fl.c=='b'&&this.fl.to)){this.cool-=dt;const n=this.mates('b').filter(q=>q.h[0]!='TW').sort((x,y)=>D(x,b)-D(y,b))[0];if(n&&this.cool<0&&(!this.ctrl||this.ctrl.off||this.ctrl.h[0]=='TW'||D(n,b)+1.5<D(this.ctrl,b))){this.ctrl=n;this.cool=.5}}
this.head(dt);const me=this.ctrl;
for(const p of this.P){if(p.off)continue;p.cd-=dt;p.safe-=dt;p.tk-=dt;p.burst-=dt;p.dvg-=dt;if(p==o)p.held+=dt;
if(p.burst>0){this.go(p,p.x+p.bx*4,p.y+p.by*4,8.6,dt,1);continue}
if(k=='torwart'&&p==me){const s=this.l>.15&&this.b.own!=p?4.6+this.sk('tor')*.2:0;this.go(p,p.x+(this.in.x)*3,p.y+(this.in.y)*3,s||.5,dt,1);p.x=cl(p.x,14.2,20.8);p.y=cl(p.y,51.5,54.3);p.fx=0;p.fy=-1;p.lk=1;continue}
if(k=='raus'&&p==me){this.go(p,p.x+this.in.x*3,p.y+this.in.y*3,(this.l>.15?(this.spr?6.3:4.3)+this.sk('tor')*.1:.4)*(p.tk>0&&p.dvg<=0?.4:1),dt,1);p.x=cl(p.x,7,28);p.y=cl(p.y,36,54.3);const n=D(p,b)||1;p.fx=(b.x-p.x)/n;p.fy=(b.y-p.y)/n;p.lk=1;continue}
if(p==this.fz&&p==b.own){this.go(p,p.x,p.y,.5,dt);const g=this.dir||{x:17.5-p.x,y:-p.y-.1},n=Math.hypot(g.x,g.y);p.fx=g.x/n;p.fy=g.y/n;p.lk=0;continue}
if(k=='strafstoss'&&p==me){this.go(p,p.x,p.y,.5,dt);p.fx=0;p.fy=-1;continue}
if(p==me&&this.human(p,dt))continue;this.ai(p,dt);if(b.own!=o&&o){o=b.own;if(this.stop>0)return}}
for(const p of this.P)if(!p.off&&p==me&&p!=b.own&&p.h[0]!='TW'){p.x=cl(p.x,d.box[0]-1,d.box[2]+1);p.y=cl(p.y,Math.max(.6,d.box[1]-1),Math.min(54.4,d.box[3]+1))}
if(k=='raus'){const q=me;this.eB=q.burst>0?(q.ok?.3:.05):Math.hypot(q.vx,q.vy)<4.9?.45:.08}
this.sep();if(b.own)this.carry(dt);else this.fly(dt);if(this.stop>0)return;this.rules(dt)}
/* ---- Mitspieler und Gegner ---- */
ai(p,dt){const b=this.b,o=b.own,f=this.fl,k=this.prac,B=this.d.box,blue=p.c=='b',rs=[4.1,4.9,5.6][this.lvl];
if(f&&f.to==p){const z=this.meet(p);return this.go(p,z.x,z.y,6.4,dt)}
const std=k=='ecke'||k=='kopfball',HX=this.mr?35-p.hx:p.hx,fly=f&&f.hi&&!f.hd?f.at:null;if(p.wl)return this.go(p,p.x,p.y,1,dt);
if(p.h[0]=='TW'){if(blue)return this.go(p,p.hx,p.hy,3,dt);if(k=='strafstoss'&&!f){this.sw+=dt*[1.7,2.3,3][this.lvl];return this.go(p,17.5+Math.sin(this.sw)*1.5,1.4,4,dt)}let x=17.5+(b.x-17.5)/(Math.hypot(b.x-17.5,b.y)||1)*2,y=2;if(f&&f.shot){x=cl(f.x,15,20);if(!f.dv&&b.y<8.5){f.dv=1;const dx=f.x-p.x;if(Math.abs(dx)>.75&&Math.abs(dx)<3.4){p.ev.push('dive'+(dx>0?1:-1));p.dash=.45}}}p.dash-=dt;return this.go(p,x,y,p.dash>0?5.6:[2.6,3.2,3.9][this.lvl],dt,p.dash>0)}
const near=(c,q)=>this.mates(c).filter(m=>m.h[0]!='TW'&&m!=q).sort((x,y)=>D(x,p)-D(y,p))[0];
if(p==o){/* Ballführer Rot, oder Wandspieler */
if(blue){if(k=='doppel'&&p.held>.22)this.pass(p,this.P[6]);return this.go(p,p.x,p.y,1,dt)}
if(k=='torwart'){this.go(p,p.x+(this.wait<.35?(17.5-p.x)*.2:0),p.y+(this.wait<.35?3:0),3.2,dt);if((this.wait-=dt)<0){const pw=[.08,.32,.62][this.lvl]+rnd()*.12,v=15+pw*11,h=Math.hypot(this.tx-b.x,55-b.y)/v;this.fire(p,this.tx,55,v,null,1,Math.max(0,(.3+rnd()*[.5,1,1.4][this.lvl])/h+4.9*h*.8));this.fl.x=this.tx}return}
if(k=='stellen'){p.think-=dt;const n=this.ctrl,gd=Math.hypot(17.5-p.x,55-p.y);if(p.think<0){p.think=[1.1,.8,.6][this.lvl]*(.7+rnd()*.6);if(D(n,p)<4.5)this.wx=cl(p.x+(p.x>=n.x?1:-1)*(3+rnd()*4)*(rnd()<.25?-1:1),7.5,27.5);else this.wx=17.5+(rnd()-.5)*8;if(gd<8.5&&(Math.abs(n.x-p.x)>.8||n.y<p.y)){this.fire(p,17.5+(rnd()-.5)*3.6,55,19,null,1,.8);return}}return this.go(p,gd<6?17.5:this.wx,p.y+3.4,rs*.86,dt)}
if(k=='jaeger'){p.think-=dt;this.go(p,p.x,p.y,1,dt);if(p.held>[1.35,1.15,.98][this.lvl]*(.8+rnd()*.4)){const m=this.mates('r').filter(q=>q!=p&&q!=p.fr).sort((x,y)=>this.open(p,y)+rnd()*1.6-this.open(p,x)-rnd()*1.6)[0];if(m){m.fr=rnd()<.5?p:null;this.pass(p,m)}}return}
if(k=='konter')return this.go(p,lerp(p.x,17.5+Math.sin(this.t)*5,.4),p.y+3,rs*.6,dt);
if(k=='raus'){const n=this.ctrl,L=this.lvl,gd=Math.hypot(17.5-p.x,55-p.y),nd=D(n,p),act=(p.think-=dt)<0;
/* zu frueh gehechtet: aussen vorbei */
if(n.tk>0&&n.dvg<.35&&nd<4&&nd>1&&p.rd<0){p.rd=.6;this.wx=p.x+(p.x>n.x?1:-1)*3.5}p.rd=(p.rd||0)-dt;
/* Torwart stuermt im Sprint heran: sofort lupfen oder vorbeilegen */
{const run=(n.vx*(p.x-n.x)+n.vy*(p.y-n.y))/(nd||1);if(nd>6.5)p.ru=0;if(!p.ru&&nd<5.8&&nd>2&&run>4.8){p.ru=1;if(rnd()<[.55,.7,.8][L]){if(gd>7&&n.y<52&&rnd()<.6){const T=1.3,x=17.5+(rnd()-.5)*2.4;this.fire(p,x,55,Math.hypot(x-b.x,55-b.y)/T,null,1,4.9*T+.6/T);this.fl.lob=1;return}p.rd=.8;this.wx=p.x+(p.x>24?-4:p.x<11?4:p.x>n.x?4:-4)}}}
if(act&&p.held>.5){p.think=[.36,.3,.2][L];const m=this.mates('r').find(q=>q!=p);
if(m&&nd<5&&gd<17&&D(m,n)>3.2&&rnd()<.4){this.pass(p,m);return}
/* wie weit steht der Torwart neben der Schusslinie? */
const gap=x=>{const dx=x-b.x,dy=55-b.y,l=Math.hypot(dx,dy);return Math.abs((n.x-b.x)*dy-(n.y-b.y)*dx)/l},c=[15.5,19.5].sort((a,z)=>gap(z)-gap(a))[0],run=(n.vx*(p.x-n.x)+n.vy*(p.y-n.y))/(nd||1);
if(gd<[12,13,15][L]&&nd>1.6&&gap(c)>[1.4,1.25,1.1][L]&&rnd()<[.4,.6,.75][L]){this.fire(p,c+(rnd()-.5)*[1.5,1.2,.9][L],55,[16,19,22][L],null,1,1);return}
if(nd<3.6&&p.rd<0&&rnd()<(run>4.8?[.7,.85,.95]:[.2,.45,.65])[L]){p.rd=.5;this.wx=p.x+(rnd()<.75==p.x>n.x?1:-1)*3.6}else if(p.rd<0)this.wx=lerp(p.x,17.5,.45)}
return this.go(p,cl(this.wx,8,27),p.y+(p.rd>0?2:3.5),rs*(p.rd>0?1.12:nd<4&&n.y>p.y?.72:.95),dt)}
/* drei: auf ein unteres Tor */
p.think-=dt;const n=near('b'),g=this.d.g.filter(g=>!g[2]).sort((a,c)=>Math.hypot(a[0]-p.x,a[1]-p.y)-Math.hypot(c[0]-p.x,c[1]-p.y))[0],gd=Math.hypot(g[0]-p.x,g[1]-p.y);if(p.think<0){p.think=.4;if(gd<[4.5,6,8][this.lvl]&&rnd()<.65){this.shoot(p,.35);return}if(n&&D(n,p)<2.6&&rnd()<[.35,.5,.7][this.lvl]){const m=this.best(p);if(m){this.pass(p,m);return}}}const av=n&&D(n,p)<4?(p.x>=n.x?3:-3):0;return this.go(p,cl(lerp(p.x,g[0],.5)+av,3,32),p.y+4,rs*.88,dt)}
if(k=='raus'){const q=o||p;return this.go(p,cl(q.x+(q.x<17.5?6.5:-6.5),9,26),cl(q.y-.6,30,50),rs*1.05,dt)}
const own=o?o.c:f?f.c:b.last;
if(k=='jaeger'){const h=Math.abs(p.hx-17.5)<1,e=this.ctrl,s=o&&this.open(o,p)<2?2.6:0;return this.go(p,p.hx+(h?(e.x>17.5?-1:1)*s:0),p.hy+(h?0:(e.y>13.5?-1:1)*s),rs*.8,dt)}
/* freier Ball: von jedem Team geht der Nächste hin */
if((std||k=='hochpass')&&!o&&!f&&b.z<1&&this.mates(p.c).filter(q=>q.h[0]!='TW'&&q!=this.ctrl).sort((x,y)=>D(x,b)-D(y,b))[0]==p)return this.go(p,b.x,b.y,rs*.9,dt);
if(blue&&k=='hochpass')return this.go(p,p.i==4?17.5:HX+Math.sin(this.t*.8+p.i*2)*3.5,p.hy,4.5,dt);
if(blue&&std){if(k=='ecke'&&this.fz&&o==this.fz)return this.go(p,HX+Math.sin(this.t*2+p.i)*.8,p.hy,3,dt);const s=b.x<17.5?-1:1;return this.go(p,p.i==6?17.5+s*1.5:17.5-s*4,p.i==6?7:p.i==4?12:8.5,b.y<14?5.8:2,dt)}
if(!blue&&(std||k=='hochpass')&&p.h[0]!='TW'){const M=(a,t)=>[...a].sort((x,y)=>D(x,t)-D(y,t))[0],R=this.mates('r').filter(q=>q.h[0]!='TW');if(fly&&f.c=='b'){if(M(R,fly)==p)return this.go(p,fly.x,fly.y-.5,rs*[.8,.95,1.1][this.lvl],dt)}
if(k=='hochpass'){if(o&&o.c=='b'&&(o.held>[4,3,2.2][this.lvl]||o.y<15)&&M(R,b)==p)return this.go(p,b.x,b.y,rs*.9,dt);return this.go(p,lerp(p.hx,b.x,.3),p.hy,rs*.7,dt)}
if(o&&o!=this.fz&&M(R,b)==p)return this.go(p,b.x,b.y-.3,rs*(k=='kopfball'&&b.y<13&&Math.abs(b.x-17.5)>7?.45:.9),dt);const m=M(this.mates('b').filter(q=>q!=o),{x:HX,y:p.hy});return this.go(p,m?lerp(HX,m.x,.6):HX,m?Math.max(2.5,lerp(p.hy,m.y-1,.6)):p.hy,rs*.75,dt)}
if(blue&&k=='verlagern'){const e=near('r'),mid=p.i==4,s=o&&this.open(o,p)<2.4?3:0;return this.go(p,mid?cl(b.x,13,22):p.hx,mid?(b.y>14?p.hy:15)+(s?1.5:0):p.hy+(e&&e.y>p.hy?-1:1)*s,5.2,dt)}
if(blue&&k=='passtore'){const G=this.d.gates,m=this.mates('b').filter(q=>q!=o&&q!=this.ctrl).indexOf(p),S=G.map((g,i)=>[i,Math.hypot((g[0]+g[1])/2-b.x,g[2]-b.y)]).filter(a=>a[0]!=this.last).sort((x,y)=>x[1]-y[1]),g=G[S[Math.max(0,m)%S.length][0]],cx=(g[0]+g[1])/2,sy=b.y>g[2]?-1:1,dy=Math.max(1.5,Math.abs(b.y-g[2])),dx=(cx-b.x)/dy*3.4;return this.go(p,cl(cx+cl(dx,-5,5),3,32),cl(g[2]+sy*3.4,2,26),5.6,dt)}
if(blue&&k=='flanke'){const wide=b.x>17.5;if(p.i==(o?o.i:-1))return;const y=b.y<13?cl(b.y+3.5,8,12):b.y+1;return this.go(p,b.y<13?17.5+(wide?-1:1):cl(35-b.x,9,26),y,6,dt)}
if(blue&&k=='konter'&&this.won){const l=p.hx<13?6:p.hx>22?29:17.5;return this.go(p,l,cl(b.y-4.5,4,20),5.9,dt)}
if(blue&&k=='konter')return this.go(p,lerp(p.hx,b.x,.35),Math.max(p.hy-2,b.y+2.5),4.6,dt);
if(blue){if(k=='doppel')return this.go(p,p.hx,p.hy,3,dt);
if(k=='rondo'){/* an der eigenen Seite entlang freilaufen */const e=near('r'),h=Math.abs(p.hx-17.5)<1;let x=p.hx,y=p.hy;if(e&&o){const s=this.open(o,p)<2.4?3.6:0;if(h)x+=(e.x>17.5?-1:1)*s;else y+=(e.y>13.5?-1:1)*s}return this.go(p,x,y,5,dt)}
if(own=='b'||k=='zwei1'||k=='aufbau'){let x=p.hx,y=b.y+(p.hy-(k=='aufbau'?21:19))*.8-(k=='drei'?3.5:k=='zwei1'?1.5:2);if(k=='zwei1')x=b.x>17.5?9.5:25.5;else if(k=='aufbau'&&p.h[0]=='ZM')x=17.5+(b.x<17.5?-2.5:2.5);const e=near('r');if(e&&D(e,p)<3.4){x+=(p.x-e.x)/(D(e,p)||1)*2.4;y+=(p.y-e.y)/(D(e,p)||1)*1.6}return this.go(p,cl(x,B[0]+1,B[2]-1),cl(y,k=='zwei1'?4:3.5,B[3]-1.5),5.4,dt)}
const c=this.mates('b').filter(q=>q!=this.ctrl).sort((x,y)=>D(x,b)-D(y,b))[0];if(c==p)return this.go(p,lerp(b.x,17.5,.2),b.y+3.2,5.2,dt);return this.go(p,lerp(p.hx,b.x,.4),cl(b.y+5,4,24),5,dt)}
/* Rot ohne Ball */
if(own=='r'&&k=='drei')return this.go(p,cl(p.hx+(p.x-b.x)*.1,4,31),cl(b.y+3.5,3,23),rs*.85,dt);
const ch=this.mates('r').filter(q=>q.h[0]!='TW').sort((x,y)=>D(x,b)-D(y,b)),slow={slalom:.66,abschirm:.95,passtore:.8,verlagern:1,flanke:.84,konter:.84,tore:.6,rondo:1.12,eins:.74,aufbau:1,zwei1:.88,doppel:.86,drei:.84}[k]||.9;
if(k=='zwei1'&&ch[0]==p&&o){/* zwischen Ball und Tor bleiben */const q=D(p,b)<4.5||b.y<11?{x:b.x,y:b.y-.4}:{x:lerp(b.x,17.5,.35),y:b.y-5};return this.go(p,q.x,Math.max(3,q.y),rs*slow,dt)}
if(k=='eins'&&D(p,b)>3.2&&b.y>7)return this.go(p,lerp(b.x,17.5,.25),cl(b.y-3,4,14),rs*slow,dt);
if(k=='flanke'&&!(ch[0]==p&&(D(p,b)<6||b.y<12)))return this.go(p,lerp(17.5,b.x,.3)+(p.i-1.5)*2,cl(b.y-5,5,12),rs*.85,dt);
if(ch[0]==p)return this.go(p,b.x,b.y,rs*slow,dt);if(k=='verlagern'||k=='passtore')return this.go(p,lerp(p.hx,b.x,.55),lerp(p.hy,b.y,.5),rs*.75,dt);
if(k=='tore')return this.go(p,p.hx+Math.sin(this.t*.8)*6,p.hy,3,dt);if(k=='rondo')return this.go(p,lerp(b.x,17.5,.6),lerp(b.y,13.5,.6),rs*.7,dt);
if(k=='aufbau'||k=='konter'){const g=b.x<17.5?10:25;return this.go(p,lerp(g,b.x,.3),cl(b.y*.35+1,3.2,9),rs*1.05,dt)}return this.go(p,lerp(17.5,b.x,.35)+(p.i-4)*2.5,cl(b.y-5,3.5,16),rs*.8,dt)}
/* ---- Regeln, Punkte ---- */
fly(dt){const b=this.b,f=this.fl,x0=b.x,y0=b.y;this.phys(dt);if(f)f.t+=dt;const v=Math.hypot(b.vx,b.vy),k=this.prac;if(v<3&&f&&!f.shot&&!f.thr)this.fl=null;
for(const[gx,gy,up]of this.d.g||[]){if((up?y0>=gy&&b.y<gy:y0<=gy&&b.y>gy)&&b.z<1.25){const x=lerp(x0,b.x,(gy-y0)/((b.y-y0)||1));if(Math.abs(x-gx)<1.25){b.vx*=.2;b.vy*=.25;if(k=='torwart'){if(f&&f.thr)this.end('Treffer! +1',1,.8);return}this.end(up?'Tor!':'Gegentor',up?1:0,1.2);return}}}
if(this.d.big&&b.y<0){const a=Math.abs(b.x-17.5);if(a<2.44&&b.z<1.95){if(k=='doppel'&&this.dp!=2)this.end('Erst den Doppelpass spielen',0,1.4);else if(k=='flanke'&&!this.wing)this.end('Erst von außen zurücklegen',0,1.4);else k=='kopfball'&&f&&f.kopf?this.end('Kopfballtor! +2',2,1.5):this.end('Tor!',1,1.5)}else{this.on('post');this.end(b.z>1.95&&a<2.6?'Drüber! Weniger Kraft':'Knapp vorbei',0)}return}
if(k=='passtore'&&f)this.d.gates.forEach(([a,c,y],i)=>{if((y0-y)*(b.y-y)<0){const x=lerp(x0,b.x,(y-y0)/(b.y-y0));if(x>a-.1&&x<c+.1)f.gate=i}});
if(k=='raus'&&b.y>55){const a=Math.abs(b.x-17.5);if(a<2.44&&b.z<1.95)this.end(f&&f.lob?'Überlupft! Früher abbremsen':'Gegentor',0,1.2);else this.end(this.ctrl.y<52.6?'Vorbei! Gut gestört':'Vorbei',this.ctrl.y<52.6?1:0);return}
if(k=='stellen'&&b.y>55){this.end(Math.abs(b.x-17.5)<2.44?'Gegentor':'Vorbei! Gut gestört',Math.abs(b.x-17.5)<2.44?0:1);return}
if(k=='torwart'&&!this.saved&&b.y>55){this.end(Math.abs(b.x-17.5)<2.5&&b.z<2?'Drin':'Vorbei',0,.8);return}
if(k=='torwart'){const p=this.ctrl,d=D(p,b);if(f&&f.shot&&!this.saved&&b.z<2.3&&d<(p.dvg>0?1.75:1.05)&&(d<1||rnd()<.85||f.tried.has(p)==false&&f.tried.add(p)&&rnd()<.7))this.give(p);return}
if(f&&f.lob&&f.t<.8)return;if(!this.air())this.capture(v)}
rules(dt){const b=this.b,B=this.d.box,k=this.prac,o=b.own;
if(k=='slalom'){const[a,c,y]=this.d.gates[this.nx];this.zone={x:(a+c)/2,y};this.zr=.5;if(o&&(b.py-y)*(b.y-y)<=0&&b.py!=b.y&&b.x>a&&b.x<c){this.nx=(this.nx+1)%this.d.gates.length;this.pts++;this.on('pt','Tor '+this.pts)}}
if(k=='abschirm'&&o){if(this.l>.15)this.hold+=dt;if(this.hold>1.5){this.hold-=1.5;this.pts++;this.on('tick')}}
if(k=='konter'){if(this.won&&(this.won-=dt)<=0){this.end('Zu langsam, die acht Sekunden sind um',0,1.2);return}if(!this.won&&b.y>25){this.end('Rot ist durch',0);return}}
if(k=='raus'&&o&&o.c=='r'&&this.ctrl.dvg>0&&D(this.ctrl,b)<(this.ctrl.ok?1.3:.6)){this.give(this.ctrl);return}
if(k=='tore'&&o){this.d.gates.forEach(([x0,x1,y],i)=>{if((b.py-y)*(b.y-y)<=0&&b.py!=b.y&&b.x>x0&&b.x<x1){if(i==this.last)return;this.last=i;this.pts++;this.on('pt','Tor '+this.pts)}})}
if(k=='torwart'){if(this.saved&&o&&(this.wait-=dt)<0){this.end('Weiter geht’s',0,.3)}if(this.saved&&!o&&this.fl==null)this.end('',0,.3);if(this.saved&&!o&&this.fl&&this.fl.t>2.2)this.end('',0,.3);this.zone=!this.saved&&this.lvl<2&&(this.fl||this.wait<(this.lvl?.0:.5))?{x:this.tx,y:53.6}:null;this.zr=.28;return}
if(k=='doppel'&&!o&&!this.fl&&Math.hypot(b.vx,b.vy)<1.2&&this.dp==0&&this.mates('b').every(p=>D(p,b)>4))this.end('Neuer Versuch',0,.4);
if(b.x<B[0]||b.x>B[2]||b.y<B[1]-(this.d.g||this.d.big?1.5:0)||b.y>B[3]){if(k=='stellen'||k=='raus'){if(b.y<55)this.end('Ins Aus gedrängt!',1);return}
if(k=='drei'){const c=b.last=='b'?'r':'b';b.x=cl(b.x,3,32);b.y=cl(b.y,3.5,23.5);const n=this.mates(c).sort((x,y)=>D(x,b)-D(y,b))[0];n.x=n.px=b.x;n.y=n.py=b.y;for(const q of this.mates(c=='b'?'r':'b'))if(D(q,n)<4){q.x=q.px=cl(q.x+(q.x<17.5?4:-4),3,32);q.cd=.8}this.fl=null;b.last=null;this.give(n);n.safe=1;this.on('say','Aus: Ball für '+(c=='b'?'euch':'Rot'));return}
this.ser=0;this.end('Im Aus',0,.8)}}}
