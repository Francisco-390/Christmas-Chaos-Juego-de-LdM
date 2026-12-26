'use strict';
const krampus={
  tip:'El suelo se abre entre las islas. El saco tira hacia el jefe.',
  stage(a,t,p){
    for(let j=1;j<=3;j++)a.gap(j*320,46+18*p);
    for(let i=0;i<3;i++)a.deck(i,320*(i+1)+36*Math.sin(t+i),503+23*Math.sin(t*2+i),139,i===p-1?'blink':'solid');
    if(p>=3){a.height=399;a.deck(5,575+159*Math.cos(t),390,172,'fall');}
  },
  moves:[
    ['Grilletes','Salta los eslabones',3.4,(a,t)=>{
      if(t<0)return;
      for(let i=0;i<7;i++){
        const u=t/3.4;
        a.prop(i,'atrezzo8',a.home+a.dir*(1140*Math.sin(Math.PI*u)-i*29),577-10*Math.sin(i+12*t),18,i*12,60);
      }
    }],
    ['El saco','Resiste la succión',3.6,(a,t)=>{
      if(t<0)return;
      a.g.push=-a.dir*(108+83*Math.sin(t*2)**2);
      for(let i=0;i<4+a.count;i++){
        const u=(t+i*.55)%2.65/2.65;
        a.prop(i,'p21',a.home+a.dir*1070*(1-u*u),550-120*Math.sin(Math.PI*u+i),21,t*150,60);
      }
    }],
    ['Cornamenta','Salta sobre los cuernos',2.45,(a,t)=>{
      if(t<0)return;
      const v=unit(t/2.35);
      const x=v<.76?blend(a.home,a.dir<0?-135:1415,v/.76):
        blend(a.dir<0?1415:-135,a.home,(v-.76)/.24);
      a.body(x,610,142,'solo',36,46*a.dir);
    },4],
    ['Sin luna','Sigue los ojos',3.8,(a,t)=>{
      if(t<0)return;
      a.hidden=true;a.g.dark=1;
      for(let i=0;i<3;i++){
        const u=t-.85*i;
        const x=clamp(a.target+310*Math.sin(i*2.4),96,1184);
        if(u>=0&&u<1.89)a.prop(i,'p23',x,210+350*unit((u-.71)/.74),u>.71?32:0,0,120);
      }
    }],
    ['Garra del abismo','Sal del brillo violeta',3.25,(a,t)=>{
      for(let i=0;i<4+a.count;i++){
        const x=165+190*i,u=t-i*.33;
        if(u<0)a.warn(x,564,i+10);
        else if(u<1.25)a.prop(i,'fx4',x,609-166*arch(u/1.25),32,0,97);
      }
    }],
    ['Las dos puertas','Cruza detrás de los cuernos',3.45,(a,t)=>{
      if(t<0)return;
      const u=(t/1.725)%1,dir=t<1.725?1:-1;
      a.dir=dir;
      a.body(640+dir*(u-.5)*1580,610-arch(u)*240,190,9,47);
    }],
    ['Estrella rota','Cambia de refugio',3.7,(a,t)=>{
      for(let j=0;j<2;j++)for(let i=0;i<8;i++){
        const x=80+160*i,u=t-j*1.89;
        if(Math.abs(x-(j?800:480))<148)continue;
        if(u<0&&u>-1)a.warn(x,487,i+30);
        else if(u>=0&&u<1.44)a.prop(j*8+i,'atrezzo11',x,73+590*u*u,32,220*u,98);
      }
    }],
    ['Eclipse','Busca el centro del anillo',3.65,(a,t)=>{
      if(t<0)return;
      a.height=410;
      for(let i=0;i<9;i++){
        const q=t+i*TAU/9,r=84+137*t;
        a.prop(i,'p24',640+r*Math.cos(q),401+r*.62*Math.sin(q),21,q*57);
      }
    }]
  ]
};
