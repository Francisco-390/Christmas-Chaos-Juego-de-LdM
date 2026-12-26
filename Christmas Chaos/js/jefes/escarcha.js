'use strict';
const escarcha={
  tip:'Salta a los témpanos antes de que pase la bola.',
  stage(a,t,p){
    if(p>=2){a.g.ice=1;for(let i=1;i<=3;i++)a.gap(320*i,68+8*p);}
    for(let i=0;i<3;i++){
      const x=306+i*325+Math.sin(t*1.5+i*2)*48;
      a.deck(i,x,504+16*Math.sin(t+i),172,i===1&&p>=2?'fall':'ice');
    }
    if(p>=3)a.g.push=52*Math.sin(t*.8);
  },
  moves:[
    ['Alud','Salta o sube al hielo',2.45,(a,t)=>{
      if(t<0)return;
      const u=unit(t/2.35);
      a.body(a.cross(u),610,143,13,51);
      a.centreSpin=true;a.turn=a.dir*u*1080;
    },4],
    ['Tres patinadores','Salta al paso de los tres',3.65,(a,t)=>{
      if(t<0)return;
      a.body(a.cross(t/2.5),610,122,Math.floor(t*7)%4,32);
      for(let j=1;j<=2;j++){
        const u=(t-.51*j)/2.5;
        if(u>0&&u<1)a.prop(j,'snowman',a.cross(u),560+8*Math.sin(t*9),26,0,105);
      }
    }],
    ['Chistera','Agáchate en la vuelta',3.3,(a,t)=>{
      if(t<0)return;
      const u=t/3.3;
      a.prop(1,'p1',a.home+a.dir*995*Math.sin(Math.PI*u),531-112*Math.max(0,Math.sin(TAU*u)),17,t*490,70);
      a.b.y-=50*arch(u);
    }],
    ['Deshielo','Huye del charco',2.5,(a,t)=>{
      a.prop(1,'atrezzo4',a.target,602,0,0,166);
      if(t<0)return;
      const u=unit(t/.82);
      a.b.x=blend(a.home,a.target,u);
      a.height*=1-.96*Math.sin(u*Math.PI);a.hidden=a.height<58;
      a.frame=u<1?'solo':-1;
      if(t>.8&&t<1.38)a.prop(2,'atrezzo9',a.target,585-230*arch((t-.8)/.58),35,0,112);
    }],
    ['Erizo polar','Aléjate del aterrizaje',2.7,(a,t)=>{
      a.warn(a.target);
      if(t<0)return;
      const u=unit(t/1.5);
      a.body(blend(a.home,a.target,u),610-322*arch(u),240,u<1?14:15,u>.94&&t<1.88?64:0);
      if(t>1.5)for(const d of [-1,1])a.prop(d,'fx0',a.target+d*(t-1.5)*500,582,18,d*t*460);
    },4],
    ['Aire helado','Camina contra el viento',3.55,(a,t)=>{
      if(t<0)return;
      a.g.push=a.dir*166;
      for(let j=0;j<2+a.count;j++){
        const u=(t-.72*j)/2.3;
        if(u>=0&&u<1)a.prop(j,'p3',a.home+a.dir*1250*u, j%2?481:581,22,10*Math.sin(t*11),90);
      }
    }],
    ['Agujas del lago','Busca la grieta libre',3.25,(a,t)=>{
      for(let j=0;j<7+a.count;j++){
        const x=55+j*145,u=t-j*.19;
        if(u<0)a.warn(x,550,j+20);
        else if(u<.95)a.prop(j,'atrezzo9',x,610-190*arch(u/.95),23,0,84);
      }
    }],
    ['Salto del glaciar','Pasa por debajo',2.8,(a,t)=>{
      if(t<0)return;
      a.stepTo(t/2.8,242,304);
      if(t>.5&&t<2.34)for(let j=0;j<4;j++){
        const u=t-.5-j*.38;
        if(u>0)a.prop(j,'p4',a.cross((.5+j*.38)/2.8),290+570*u*u,19);
      }
    },4]
  ]
};
