'use strict';
// Coordenadas del escenario en píxeles. La posición del jefe es el centro de sus pies.
const TAU=Math.PI*2;
const unit=x=>clamp(x,0,1);
const blend=(a,b,t)=>a+(b-a)*unit(t);
const arch=t=>4*unit(t)*(1-unit(t));
const inside=(p,x,y,r)=>Math.hypot(Math.max(0,Math.abs(p.x-x)-18),
  Math.max(0,p.y-(p.duck?51:76)-y,y-p.y+5))<r;

class Arena {
  constructor(g) {
    this.g=g;
    this.b=g.boss;
    this.id=g.event==='secret'||g.clockTrial?5:level;
    this.book=signatures[this.id];
    this.players=g.partner?[g.p,g.partner]:[g.p];
    this.floor=[];
    this.items=new Map();
    this.time=0;this.morph=0;
    this.age=0;
    this.phase=this.b.phase;
    this.wait=this.b.attackTimer;
    this.home=1015;
    this.dir=-1;
    this.speed=g.d.speed;
    this.hard=g.dif==='hard';
    this.base();
  }
  base(){
    this.height=[292,326,310,300,330,268][this.id]+(this.phase-1)*12;
    this.wide=1;
    this.frame=-1;
    this.turn=0;
    this.hidden=false;
    this.danger=false;
    this.wind=0;
    this.g.push=0;
    this.g.dark=0;
    this.g.ice=0;
    this.b.y=GROUND;
    this.b.x=this.home;
    this.gaps=[];this.centreSpin=false;
    this.belt=0;
  }
  // Las plataformas conservan su identidad para transportar al jugador y romperse al pisar.
  deck(key,x,y,w,kind='solid',pic='deck'+this.id,rotation=0){
    let d=this.previous.find(o=>o.key===key);
    if(!d) d={key,x,y,age:0};
    d.oldSlope=d.slope||0;
    d.slope=kind==='hand'?Math.tan(rotation*Math.PI/180):0;
    d.oldY=d.y;
    d.oldX=d.x;
    d.age+=this.dt*this.speed;
    if(d.broken>0){
      d.broken-=this.dt*this.speed;
      if(d.broken<=0){d.pressed=0;d.age=0;}
    }
    if(d.pressed>0 && !(d.broken>0)){
      d.pressed+=this.dt*this.speed;
      if(kind==='fall') y+=Math.max(0,d.pressed-.48)**2*610;
      if(d.pressed>(kind==='fall'?1.08:1.04))d.broken=1.6;
    }
    const fading=kind==='blink' && d.age%4>2.65;
    d.disabled=d.broken>0 || fading;
    d.weak=d.pressed>0 || (kind==='blink' && d.age%4>2.05);
    Object.assign(d,{x,y,w,kind,pic,rotation});
    this.floor.push(d);
    return d;
  }
  gap(x,w){this.gaps.push([x,w]);}
  // Un objeto conserva su dibujo y su centro físico durante toda su vida.
  prop(key,pic,x,y,r=0,spin=0,size=r*2.35,tag=''){
    let o=this.items.get(key);
    if(!o){o={key};this.items.set(key,o);}
    Object.assign(o,{x,y,r,pic,spin,size,tag,stamp:this.age});
    return o;
  }
  warn(x,y=553,key='spot'){
    this.prop(key,'atrezzo3',x,y,0,0,54,'target');
  }
  body(x,y,h,frame,r,offset=0){
    this.b.x=x;this.b.y=y;this.height=h;this.frame=frame;
    if(r) this.danger={x:x+offset,y:y-r-5,r};
  }
  cross(u){return blend(this.home,1280-this.home,u);}
  stepTo(u,h=295,leap=0){
    this.body(this.cross(u),GROUND-arch(u)*leap,h,
      leap?(u<.22?5:u<.84?6:7):Math.floor(u*12)%4,0);
  }
  strike(key,at,callback){
    if(this.t>=at && !this.fired.has(key)){this.fired.add(key);callback();}
  }
  begin(n){
    const g=this.g,b=this.b;
    b.pattern=n;b.sequence++;
    this.n=n;this.move=this.book.moves[n];this.fired=new Set();
    this.target=g.p.x;
    this.targetY=g.p.y-39;
    this.dir=this.home>640?-1:1;
    this.t=-(g.dif==='easy'?1.08:g.dif==='normal'?.92:.82)*this.speed;
    this.count=(this.phase>=2?1:0)+(this.hard?1:0);
    this.fresh=true;
    g.call=this.move[0]+' · '+this.move[1];g.called=g.elapsed;
    if(b.sequence%2===1)g.bells.push({x:clamp(g.p.x+110,115,1160),y:GROUND-157,life:5});
    cueSound(this,0);
  }
  // Un ciclo no empieza hasta que termine la recuperación del anterior.
  update(dt){
    const g=this.g,b=this.b;
    this.dt=dt;this.age+=dt;this.time+=dt*this.speed;
    const px=b.x,py=b.y;
    this.base();this.previous=this.floor;this.floor=[];
    if(g.event==='train') b.hp=b.max;
    const next=g.event==='train'?b.phase:b.secret?4:b.hp/b.max>(this.id===5?.66:.65)?1:b.hp/b.max>(this.id===5?.33:.32)?2:3;
    if(next!==this.phase){
      this.morphX=px;this.morphY=py;this.phase=b.phase=next;this.morph=1.18;this.move=null;this.wait=.32;
      this.home=clamp(px,175,1105);this.home=this.home<640?215:1065;
      this.dir=this.home<640?1:-1;this.cycle=0;
      g.bells=[];g.shake=.13;g.toastTime=0;
      fx('bell');cueSound(this,2);
    }
    this.book.stage(this,this.time,this.phase);
    if(this.phase===4 && this.id<5 && this.morph<=0)this.g.push+=42*Math.sin(this.time*1.6);
    this.open=false;
    if(this.morph>0){
      this.morph=Math.max(0,this.morph-dt);
      const k=1-this.morph/1.18;
      this.frame=next===2?12+Math.min(1,Math.floor(k*2)):Math.min(15,13+Math.floor(k*3));
      this.b.x=blend(this.morphX,this.home,k);
      this.b.y=blend(this.morphY,GROUND,k)-arch(k)*64;
      this.height*=.84+.16*k;
      this.hidden=false;
    }else if(!this.move){
      this.wait-=dt;
      if(this.wait<=0){
        const index=this.cycle||0;
        const order=this.book.order||[0,1,2,3,4,5,6,7];
        const n=g.event==='train'?g.drill:order[(index+[0,0,3,6,7][this.phase])%8];
        this.cycle=index+1;this.begin(n);
      }else this.open=true;
    }
    if(this.move){
      this.t+=dt*this.speed;
      const t=this.t, end=this.move[2];
      if(t<0){
        this.frame=this.move[4]??8;
        this.b.x=this.home-this.dir*18*Math.sin(Math.PI*unit(-t));
      }
      if(t<end){
        // El gesto acompaña al proyectil. Los desplazamientos de cada jefe lo sustituyen.
        if(t>=0){
          this.frame=t<.21?9:t<.43?7:-1;
          this.b.x+=this.dir*(12+this.n*2)*arch(t/.46);
        }
        this.strike('go',0,()=>cueSound(this,1));
        this.move[3](this,t);
      }else{
        this.strike('end',end,()=>{
          this.home=this.bLast<640?215:1065;
          this.dir=this.home<640?1:-1;
          this.fromX=this.bLast;
          this.fromY=this.lastY;
          cueSound(this,2);
        });
        this.b.x=blend(this.fromX,this.home,(t-end)/.46);
        this.b.y=blend(this.fromY,GROUND,(t-end)/.46);
        this.open=true;
        this.frame=t-end<.26?7:-1;
        if(t>end+.68){this.move=null;this.wait=.64*g.d.delay;}
      }
    }
    if(this.morph>0 && this.phase>1 && this.id<5 && this.phase!==4) {
      // La rotura del suelo no daña durante la transformación.
      for(const player of this.players)if(player.y>=GROUND-1 &&
          this.gaps.some(([x,w])=>Math.abs(player.x-x)<w/2)){
        player.x+=player.x%320>160?-3:3;
      }
    }
    this.bLast=b.x;this.lastY=b.y;
    for(const [key,o] of this.items)if(o.stamp!==this.age)this.items.delete(key);
    if(g.event==='mirror' && g.elapsed%7<2)g.dark=1;
    for(const p of this.players){
      const d=this.floor.find(o=>o.key===p.deck && !o.disabled);
      if(d && p.vy>=0 && Math.abs(d.x-d.oldX)<50){
        p.x+=d.x-d.oldX;p.y=Math.min(GROUND,d.y+(p.x-d.x)*d.slope);
      }else{p.deck=null;p.grounded=false;}
      if(p===g.p)g.grounded=p.grounded;
    }
  }
  land(p,dt){
    const prev=p.y,held=p.deck;
    p.x=clamp(p.x+dt*(p.vx+this.g.push+(prev>=GROUND-.1?this.belt:0)),38,1242);
    p.vy+=1750*dt;
    p.y+=p.vy*dt;
    p.grounded=false;p.deck=null;
    const gap=!(this.morph>0) && this.gaps.some(([x,w])=>Math.abs(p.x-x)<w/2-9);
    let top=gap?Infinity:GROUND, best;
    if(p.vy>=0)for(const d of this.floor){
      const surface=d.y+(p.x-d.x)*d.slope;
      const lastSurface=d.oldY+(p.x-d.oldX)*d.oldSlope;
      if(!d.disabled && Math.abs(p.x-d.x)<d.w/2+5 && (held===d.key||prev<=lastSurface+2) && (p.y>=surface||held===d.key) && surface<top){
        top=surface;best=d;
      }
    }
    if(p.y>=top && prev<=GROUND+3 && p.vy>=0){
      if(p.vy>250){poseFor(p,'land',.12);burst(p.x,top,'#ffeecc',7);}
      p.y=top;p.vy=0;p.grounded=true;
      if(best){
        p.deck=best.key;
        if(['fall','break'].includes(best.kind)&&!best.pressed)best.pressed=.001;
      }
    }
    if(p.y>GROUND+75){
      hurt();
      p.x=[160,480,800,1120].sort((a,b)=>Math.abs(a-p.x)-Math.abs(b-p.x))[0];
      p.y=GROUND-28;p.vy=0;p.deck=null;
    }
    if(p===this.g.p)this.g.grounded=p.grounded;
  }
  // El especial despeja proyectiles presentes. Conserva cuerpos, plataformas y barridos unidos al decorado.
  clearShots(){
    for(const o of this.items.values()){
      if(o.r && o.size && !o.spent && /^(p[0-9]+|fx[0-5]|reloj3|atrezzo(5|6|9|10|11))$/.test(o.pic)){
        o.spent=true;
        impact({...o,picture:"fx"+(6+this.id),art:this.id*5});
      }
    }
  }
  collisions(){
    const g=this.g;
    for(const p of this.players){
      if(this.danger && inside(p,this.danger.x,this.danger.y,this.danger.r)){
        if(!this.g.p.inv)impact({...this.danger,art:this.id*5,picture:'fx'+(6+this.id)});
        hurt();
      }
      for(const h of this.items.values()){
        if(!h.r || h.spent)continue;
        if(h.tag==='return'){
          const s=g.shots.find(s=>s.life>0 && Math.hypot(h.x-s.x,h.y-s.y)<h.r+16);
          if(s){
            h.spent=true;s.life=0;
            g.shots.push({x:h.x,y:h.y,vx:0,vy:0,r:16,life:2,damage:14,parcel:true,seek:true});
            fx('bell');continue;
          }
        }
        if(inside(p,h.x,h.y,h.r)){
          hurt();
          if(!h.hit){impact({...h,picture:'fx'+(6+this.id),art:this.id*5+this.n});h.hit=true;}
        }
      }
    }
  }
  vulnerable(s){
    if(this.hidden || this.morph>0)return false;
    const angle=this.centreSpin?0:-this.turn*Math.PI/180;
    const rx=s.x-this.b.x, ry=s.y-this.b.y;
    const dx=Math.abs(rx*Math.cos(angle)-ry*Math.sin(angle));
    const dy=-rx*Math.sin(angle)-ry*Math.cos(angle);
    return dx<this.height*.29*this.wide+s.r && dy>7-s.r && dy<this.height*.84+s.r;
  }
}
function inArena(g){return !g.mode&&!g.mini;}
function arenaStep(g,dt){
  if(!g.arena)g.arena=new Arena(g);
  g.arena.update(dt);
}

// Firma de tres sonidos por ataque, con alturas y timbres específicos del jefe.
function cueSound(a,part){
  const f=[202,260,134,310,88,442][a.id]*2**((a.n||0)/12);
  const voice=['sine','triangle','square','triangle','sawtooth','sine'][a.id];
  if(part===0){
    tone(f,.21,sfxVol*.078,voice,f*1.35);
    tone(f*1.5,.16,sfxVol*.055,voice,f*1.6,.19);
  }else if(part===1){
    tone(f*.69,.28,sfxVol*.09,voice,f*.27);
    tone(94,.15,sfxVol*.09,'sine',39);
    if(!reduce)a.g.shake=.045;
  }else tone(f*1.52,.23,sfxVol*.046,'triangle',f*.88);
}
