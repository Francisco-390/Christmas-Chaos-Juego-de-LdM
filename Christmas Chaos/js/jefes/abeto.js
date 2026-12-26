'use strict';
const abeto={
  tip:'Las ramas ceden al pisarlas. Salta antes de que tiemblen.',
  stage(a,t,p){
    for(let i=0;i<p+1&&i<4;i++){
      const x=205+i*287+45*Math.sin(t+i);
      a.deck(i,x,496-i%2*92,155+48*Math.cos(t*.8+i),i===0?'solid':'break');
    }
    if(p>=3)a.deck(8,640,332+24*Math.sin(t),167,'blink');
  },
  moves:[
    ['Raíces en marcha','Salta por encima de las botas',3.3,(a,t)=>{
      if(t<0)return;
      a.stepTo(t/3.3,287);
      const x=a.b.x+a.dir*64;
      a.prop(0,'p7',x,579-10*Math.sin(13*t),27,0,81);
      a.floor[0].x+=a.dir*70*arch(t/3.3);
    }],
    ['Comba de luces','Dos saltos con ritmo',3.45,(a,t)=>{
      if(t<0)return;
      a.frame='solo';
      for(let i=0;i<2;i++){
        const u=(t-i*1.72)/1.72;
        if(u>=0 && u<1)for(let k=0;k<4;k++)
          a.prop(4*i+k,'atrezzo5',a.home+a.dir*(1320*u-k*28),585-15*Math.sin(3*u+k*.25),18,0,68);
      }
    }],
    ['Adornos explosivos','Sal del punto de rebote',3.3,(a,t)=>{
      a.warn(a.target);
      if(t<0)return;
      if(t<1.5)a.prop(0,'p5',blend(a.home,a.target,t/1.5),blend(408,584,t/1.5)-245*arch(t/1.5),26,t*160);
      else{
        a.strike('pop',1.5,()=>fx('bell'));
        for(let i=-2;i<=2;i++){
          const v=t-1.5;
          a.prop(i+5,'atrezzo6',a.target+v*i*168,580-v*(485-80*Math.abs(i))+460*v*v,13,220*v,42);
        }
      }
    }],
    ['Estrella circular','Esquiva la órbita',3.6,(a,t)=>{
      if(t<0)return;
      const angle=Math.PI*2*t/3.6;
      a.prop(0,'p8',640-a.dir*455*Math.cos(angle),405+162*Math.sin(angle),37,780*t,102);
    }],
    ['Leñador','Salta la copa al caer',2.9,(a,t)=>{
      if(t<0)return;
      const k=unit((t-.3)/.72)-unit((t-1.9)/.95);
      a.turn=a.dir*85*k;a.height=420;
      for(let i=1;i<=5;i++)a.prop(i,'p9',a.home+a.dir*74*i*Math.sin(k*1.48),578-i*74*Math.cos(k*1.48),22,k*120);
    },8],
    ['Semillero','No pises las piñas',3.6,(a,t)=>{
      for(let i=0;i<4+a.count;i++){
        const x=112+200*i,u=t-i*.19;
        if(u<0)a.warn(x,570,i+6);
        else if(u<1)a.prop(i,'p9',x,138+436*u*u,18,310*u);
        else a.prop(i,'p7',x,590-97*arch((u-1)/2.4),25,0,85);
      }
    }],
    ['Guirnalda','Corre bajo la curva',3.15,(a,t)=>{
      if(t<0)return;
      for(let i=0;i<9;i++){
        const x=90+138*i;
        a.prop(i,'atrezzo5',x,302+249*Math.sin(t*2.35+i*.44),18,Math.cos(i*.44+t*2.35)*30,106);
      }
    }],
    ['Resina ardiente','Busca la rama alta',3.5,(a,t)=>{
      if(t<0)return;
      a.b.y-=110*arch(t/3.5);
      for(let i=0;i<3+a.count;i++){
        const v=t-i*.47;
        if(v>0)a.prop(i,'fx1',a.home+a.dir*335*v,580-100*Math.abs(Math.sin(v*4))/(1+v),20,360*v);
      }
    },4]
  ]
};
