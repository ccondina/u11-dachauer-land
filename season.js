/* Saison, Positionsweg und Trainingsplaner: Inhalte und Rechenregeln ohne Darstellung */
/* sty: dep tiefer(+)/höher(-) ohne Ball, wid Breite mit Ball, press zweiter Anläufer, ctr Tempo nach Ballgewinn, wing über außen, pas Passneigung */
const PLAN={
breit:{n:'Breit spielen',t:'Flügel ganz nach außen, das Feld groß machen.',sty:{wid:1.12}},
kurz:{n:'Nah zusammen, kurze Pässe',t:'Immer zwei Anspielstationen in der Nähe.',sty:{near:.08}},
hoch:{n:'Früh anlaufen',t:'Zu zweit Druck machen, sobald der Gegner den Ball hat.',sty:{dep:-2,press:1}},
sicher:{n:'Hinten absichern',t:'Tiefer stehen, Mitte dicht, dann schnell nach vorne.',sty:{dep:3,ctr:1}}};
const CLUB=[
{n:'SC Eisenriegel',k:4,st:1.0,rf:'2-3-1',sty:{dep:2,eng:.55,v:1.12,g:.2,z:2},a:'Stehen tief und machen die Mitte zu. Vorne sind sie selten.',best:'breit',why:'Wer tief und eng steht, kann nicht gleichzeitig außen sein. Breite zieht den Riegel auseinander.'},
{n:'FC Blitzstart',k:2,st:1.15,rf:'2-3-1',sty:{dep:1,ctr:1,v:1.1,g:.14,z:1.7},a:'Warten ab. Verlierst du den Ball, sprinten sofort alle los.',best:'sicher',why:'Konter brauchen freien Raum. Wer absichert, nimmt ihnen genau den.'},
{n:'TSV Wilde Jagd',k:1,st:1.2,rf:'2-3-1',sty:{dep:-2,press:1,v:1.12,g:.16,z:1.6},a:'Laufen zu zweit an und lassen dir kaum Zeit am Ball.',best:'kurz',why:'Wer jagt, lässt hinter sich Platz. Mit zwei nahen Anspielstationen spielst du dich frei.'},
{n:'SpVgg Flügelflitzer',k:3,st:1.1,rf:'2-3-1',sty:{wid:1.15,wing:1,v:1.1,g:.12,z:1.4},a:'Kommen fast immer über außen und ziehen dann nach innen.',best:'sicher',why:'Steht die Mitte dicht, müssen sie außen bleiben. Von dort ist der Schuss schwer.'},
{n:'1. FC Kurzpass',k:0,st:1.25,rf:'2-3-1',sty:{wid:.95,pas:.8,v:1.1,g:.1,z:1.3},a:'Passen viel und geduldig, brauchen dafür aber Zeit.',best:'hoch',why:'Früher Druck nimmt ihnen die Zeit, die sie zum Passen brauchen.'}];
/* Spielplan: 6 Teams, Hin- und Rückrunde = 10 Spieltage. Team 0 ist das eigene. */
const FIX=(()=>{const r=[],a=[0,1,2,3,4,5];for(let d=0;d<5;d++){const g=[];for(let i=0;i<3;i++){const x=a[i],y=a[5-i];g.push((d+i)%2?[y,x]:[x,y])}r.push(g);a.splice(1,0,a.pop())}return[...r,...r.map(g=>g.map(([x,y])=>[y,x]))]})();
const sOpp=d=>{const g=FIX[d].find(g=>g.includes(0));return{i:(g[0]||g[1])-1,home:g[0]==0}};
const sGoals=(m,r=Math.random)=>{let l=Math.exp(-m),k=0,p=r();while(p>l&&k<9){k++;p*=r()}return k};
const sNew=lvl=>({lvl,day:0,res:[]});
/* Eigenes Ergebnis eintragen, die anderen Spiele des Tages auslosen */
const sPlay=(s,me,op,r=Math.random)=>{s.res.push(FIX[s.day].map(([x,y])=>x==0?[0,y,me,op]:y==0?[x,0,op,me]:[x,y,sGoals(1.9*CLUB[x-1].st/CLUB[y-1].st+.2,r),sGoals(1.9*CLUB[y-1].st/CLUB[x-1].st,r)]));s.day++};
const sTab=s=>{const T=Array.from({length:6},(_,i)=>({i,sp:0,g:0,k:0,p:0}));for(const d of s.res)for(const[x,y,a,b]of d){const X=T[x],Y=T[y];X.sp++;Y.sp++;X.g+=a;X.k+=b;Y.g+=b;Y.k+=a;if(a>b)X.p+=3;else if(b>a)Y.p+=3;else{X.p++;Y.p++}}return T.sort((a,b)=>b.p-a.p||(b.g-b.k)-(a.g-a.k)||b.g-a.g||a.i-b.i)};

/* Hallenturnier: 8 Teams, Gruppe A mit dem eigenen Team 0, dann Halbfinale und Platzierungen */
const TCLUB=[...CLUB.map((c,i)=>({n:c.n,k:c.k,st:c.st,sty:i})),{n:'SV Bandenblitz',k:2,st:1.15,sty:1},{n:'VfB Hallenkicker',k:4,st:1.05,sty:4}];
const TFIX=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
const tNew=(lvl,r=Math.random)=>({lvl,day:0,o:[0,1,2,3,4,5,6].map(i=>[r(),i]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]),res:[],ko:[],pl:0});
const tClub=(t,i)=>TCLUB[t.o[i-1]],tSim=(t,x,y,r)=>[x,y,sGoals(1.9*tClub(t,x).st/tClub(t,y).st,r),sGoals(1.9*tClub(t,y).st/tClub(t,x).st,r)];
/* g 0: Teams 0 bis 3, g 1: Teams 4 bis 7 */
const tTab=(t,g)=>{const T=[0,1,2,3].map(i=>({i:i+g*4,g:0,k:0,p:0}));for(const[x,y,a,b]of t.res){if(x>>2!=g)continue;const X=T[x&3],Y=T[y&3];X.g+=a;X.k+=b;Y.g+=b;Y.k+=a;a>b?X.p+=3:b>a?Y.p+=3:(X.p++,Y.p++)}return T.sort((a,b)=>b.p-a.p||(b.g-b.k)-(a.g-a.k)||b.g-a.g||a.i-b.i)};
const tNext=t=>{if(t.pl)return null;if(t.day<3)return{op:TFIX[t.day][0][1],n:`Gruppenspiel ${t.day+1} von 3`};const me=tTab(t,0).findIndex(x=>!x.i),B=tTab(t,1);if(t.day==3)return me<2?{op:B[1-me].i,n:'Halbfinale',ko:1}:{op:B[me].i,n:`Spiel um Platz ${me==2?5:7}`,ko:1};return{op:t.ko[1],n:t.ko[0]?'Finale':'Spiel um Platz 3',ko:1}};
/* Ergebnis eintragen. pen: 1 Elfmeterschießen gewonnen, -1 verloren */
const tPlay=(t,a,b,pen=0,r=Math.random)=>{const N=tNext(t),win=a>b||a==b&&pen>0;if(t.day<3){t.res.push([0,N.op,a,b]);const[x,y]=TFIX[t.day][1];t.res.push(tSim(t,x,y,r));for(const[p,q]of TFIX[t.day])t.res.push(tSim(t,p+4,q+4,r))}else if(t.day==3){const me=tTab(t,0).findIndex(x=>!x.i);if(me>1)t.pl=(me==2?5:7)+(win?0:1);else{const A=tTab(t,0),B=tTab(t,1),x=A[1-me].i,y=B[me].i,g=tSim(t,x,y,r),xw=g[2]>g[3]||g[2]==g[3]&&r()<.5;t.ko=[win?1:0,win==xw?x:y]}}else t.pl=(t.ko[0]?1:3)+(win?0:1);t.day++};

/* Fremden Turnierstand nur übernehmen, wenn er vollständig zum Spielplan passt */
const tClean=t=>{const N=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;if(!t||typeof t!='object'||!N(t.lvl,0,3)||!N(t.day,0,5)||!N(t.pl,0,8)||![t.o,t.res,t.ko].every(Array.isArray)||t.o.length!=7||!t.o.every(v=>N(v,0,6))||new Set(t.o).size!=7||t.res.length!=Math.min(3,t.day)*4)return null;
const X=TFIX.flatMap(([a,b])=>[a,b,a.map(v=>v+4),b.map(v=>v+4)]);if(!t.res.every((r,i)=>Array.isArray(r)&&r.length==4&&r[0]==X[i][0]&&r[1]==X[i][1]&&N(r[2],0,99)&&N(r[3],0,99)))return null;if(t.ko.length?t.day<4||t.ko.length!=2||!N(t.ko[0],0,1)||!N(t.ko[1],1,7):t.day==4&&!t.pl||t.day==5)return null;if(t.pl?t.day<4:t.day>4)return null;return{lvl:t.lvl,day:t.day,o:[...t.o],res:t.res.map(r=>[...r]),ko:[...t.ko],pl:t.pl}};

/* Positionsweg: Übungen je Position, Quizfragen q, danach ein Match auf der Position */
const WAY={TW:{d:['torwart','raus','aufbau'],q:4},AV:{d:['stellen','aufbau','jaeger'],q:4},IV:{d:['aufbau','jaeger','verlagern'],q:3},ZM:{d:['rondo','passtore','verlagern'],q:4},FL:{d:['eins','slalom','flanke'],q:4},ST:{d:['doppel','abschirm','strafstoss'],q:4}};
const WSTAR=2,WPOS=.6;

/* Trainingsplaner: g ideale Gruppengröße, min kleinste sinnvolle, h Hütchen, b Bälle, t Minitore je Feld */
const GRP={tore:[8,3,14,8,0],rondo:[5,4,4,1,0],aufbau:[6,5,4,2,2],eins:[4,2,4,2,2],doppel:[7,4,4,6,0],zwei1:[7,4,4,5,0],stellen:[5,3,4,3,0],drei:[6,4,4,2,4],torwart:[4,3,2,6,2],slalom:[5,2,14,5,0],abschirm:[2,2,4,1,0],passtore:[3,3,10,1,0],verlagern:[7,6,6,2,0],flanke:[8,5,3,6,0],strafstoss:[5,3,1,5,0],konter:[6,4,4,2,2],jaeger:[5,4,4,1,0],raus:[4,3,2,5,0],hochpass:[6,4,4,2,0],kopfball:[7,4,2,4,0],ecke:[8,6,0,4,0],freistoss:[5,4,2,4,0]};
const split=(n,k)=>{const[g,min]=GRP[k],f=Math.max(1,Math.min(Math.round(n/g),Math.floor(n/min)));const a=Array.from({length:f},(_,i)=>Math.floor(n/f)+(i<n%f?1:0));return a};
const finale=n=>n>=14?'7 gegen 7':n>=12?'6 gegen 6':n>=10?'5 gegen 5':n>=8?'4 gegen 4':n>=6?'3 gegen 3':n>=4?'2 gegen 2':'1 gegen 1';
/* Baut eine Einheit [Titel, Text, Blöcke]. foc: Schwerpunkt oder 'mix' */
const mkUnit=(n,min,foc,r=Math.random)=>{const mixd=a=>a.map(v=>[r(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]),ok=k=>n>=GRP[k][1];
const warm=mixd(['tore','slalom','abschirm','passtore','rondo'].filter(ok)),fin=Math.round(min*.28/5)*5,pause=min>=60?2:0,wu=min>=75?15:10,rest=min-fin-pause-wu,c=rest>=34?2:1;
const pool=foc=='mix'?mixd(Object.keys(DR).filter(ok)):[...mixd(Object.keys(DR).filter(k=>DR[k].s==foc&&ok(k))),...mixd(Object.keys(DR).filter(k=>DR[k].s!=foc&&ok(k)&&(foc=='tor'?DR[k].s=='schuss':DR[k].s=='zwei'||DR[k].s=='pass')))];
const w=warm.find(k=>foc!='mix'&&DR[k].s==foc)||warm[0]||'tore',used=[w],main=[];for(const k of pool){if(main.length>=c)break;if(used.includes(k)||foc=='mix'&&main.some(m=>DR[m].s==DR[k].s))continue;used.push(k);main.push(k)}
const b=[[w,wu]];main.forEach((k,i)=>{b.push([k,Math.floor(rest/main.length)+(i<rest%main.length?1:0)]);if(!i&&pause)b.push(['',pause,'Trinkpause'])});
const T={pass:'Tor nach drei Pässen zählt doppelt',drib:'Tor nach einem gewonnenen 1 gegen 1 zählt doppelt',schuss:'jeder Schuss aufs Tor gibt einen Punkt, jedes Tor drei',zwei:'Tor direkt nach Ballgewinn zählt doppelt',tor:'Angriff, der beim Torwart beginnt, zählt doppelt',mix:'freies Spiel, alle Positionen einmal wechseln'};
b.push(['',fin,`Abschlussspiel ${finale(n)}${n%2?' mit einem neutralen Spieler':''}: ${T[foc]}`]);return['Euer Plan',`${n} Kinder, ${min} Minuten, Schwerpunkt ${foc=='mix'?'gemischt':SK[foc]}.`,b]};
const unitText=(u,n)=>`${u[1]}\n\n`+u[2].map(([k,m,t])=>{if(!k)return`${m} Min.  ${t}`;const d=DR[k],a=split(n,k);return`${m} Min.  ${d.n}\nGruppen: ${a.length} ${a.length>1?'Felder':'Feld'} mit ${[...new Set(a)].join(' oder ')} Kindern. Feld: ${d.f}.\n${d.ab}\nDarauf achten: ${d.c.join('; ')}.\nLeichter: ${d.l}. Schwerer: ${d.h}.`}).join('\n\n');
const stuff=(u,n)=>{const m=[0,0,0];for(const[k]of u[2])if(k){const f=split(n,k).length,g=GRP[k];[g[2],g[3],g[4]].forEach((v,i)=>m[i]=Math.max(m[i],v*f))}m[1]=Math.max(m[1],Math.ceil(n/2));return m};
