/* Zu zweit: Beide Teams werden von Menschen gespielt. Blau nutzt die Felder aus Match (ctrl, in, charge ...),
   Rot hat dieselben Felder in R. as('r', ...) tauscht sie für einen Aufruf, damit beide denselben Code benutzen. */
const DUK=['ctrl','in','dir','l','aim','charge','stam','spr','cool','tc','st','ph'],DUT=90;
class Duel extends Match{
/* help: null, 'b' oder 'r', dieses Team bekommt Hilfe */
constructor(o){super({form:'2-3-1',lvl:1,lock:null,skill:()=>0,duo:true,help:null,...o});this.t=DUT;this.QA=[this.P,[...this.P].reverse()]}
/* Schon der Anstoß im Konstruktor von Match braucht R */
get R(){return this._R||(this._R={ctrl:null,in:{x:0,y:0,sprint:false},dir:null,l:0,aim:null,charge:0,stam:1,spr:false,cool:0,tc:'r',ph:0,st:{pass:0,ok:0,shot:0,win:0,lost:0,pos:0,posn:0}})}
as(c,fn){if(c=='b'||this.sw)return fn();const R=this.R,sw=()=>{for(const k of DUK){const v=this[k];this[k]=R[k];R[k]=v}};this.sw=true;sw();try{return fn()}finally{sw();this.sw=false}}
seat(c){return(c=='b')!=!!this.sw?this:this.R}
give(p){const b=this.b,f=this.fl,l=b.last,mine=f&&f.c==p.c&&f.from!=p&&!f.shot,st=c=>this.seat(c).st;
if(l&&l!=p.c){st(p.c).win++;st(l).lost++}if(mine)st(p.c).ok++;b.own=p;b.last=p.c;this.fl=null;p.think=.3;p.held=0;this.seat(p.c).ctrl=p}
fire(p,x,y,v,to,shot,vz){const s=this.seat(p.c),k=this.ctrl;super.fire(p,x,y,v,to,shot,vz);this.ctrl=k;if(to)s.ctrl=to}
/* Wer steuert wen: Ballführer, sonst der nächste Feldspieler */
head(dt){const b=this.b;this.half=!this.half;this.Q=this.QA[+this.half];super.head(dt);this.as('r',()=>{const o=b.own,f=this.fl;this.cool-=dt;const F=this.fp;if(F&&F.k=='elf'&&F.c=='b')this.ctrl=this.mates('r').find(q=>q.h[0]=='TW');else if(o&&o.c=='r')this.ctrl=o;else if(this.cool<0&&!(f&&f.c=='r'&&f.to)){const n=this.mates('r').filter(q=>q.h[0]!='TW').sort((x,y)=>D(x,b)-D(y,b))[0];if(!this.ctrl||this.ctrl.h[0]=='TW'||D(n,b)+1.8<D(this.ctrl,b)){this.ctrl=n;this.cool=.5}}super.head(dt)});this.me2=this.R.ctrl}
human(p,dt){return this.as(p.c,()=>super.human(p,dt))}
hf(c){return this.help==c?1.13:1}
/* ---- Eingaben je Spieler, i = 0 oder 1 ---- */
put(i,x,y,sprint){const n=i?this.R.in:this.in;n.x=x;n.y=y;n.sprint=!!sprint}
act(i,k){return this.as(i?'r':'b',()=>this[k]())}
has(i){const s=i?this.R:this;return!!this.b.own&&this.b.own==s.ctrl}
}
