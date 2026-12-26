'use strict';
const resorte={
  tip:'El corazón del trile indica la caja segura. Dispara a los regalos rosas.',
  stage(a,t,p){
    for(let i=0;i<3;i++)a.deck(i,235+i*385,505-35*Math.sin(2*t+i*3),158,i===1?'fall':p>1?'blink':'solid');
    if(p>=3)a.deck(5,620+225*Math.sin(t),385,152,'break');
  },
  moves:[
    ['Caja saltarina','Aléjate del sello',3.3,(a,t)=>{
      a.warn(a.target);
      if(t<0)return;
      const u=unit(t/1.53);
      a.body(blend(a.home,a.target,u),610-300*arch(u),248,u<.2?5:u<.87?6:7,u>.93&&t<1.86?56:0);
      if(t>1.86){
        const back=unit((t-1.86)/1.44);
        a.body(blend(a.target,a.home,back),610-227*arch(back),223,back<.85?6:7,0);
      }
    },4],
    ['Trile','El corazón marca el refugio',3.5,(a,t)=>{
      a.hidden=true;
      for(let i=0;i<3;i++){
        const u=unit(t/1.86),x=640+(i-1)*380*Math.cos(u*Math.PI*3), y=502-84*Math.sin(Math.PI*u)*(i+1);
        const safe=i===a.b.sequence%3;
        a.prop(i,'p16',x,y,0,0,138);
        if(safe)a.prop(5,'vida',x,y-96,0,0,62);
        else if(t>1.86)for(let k=-1;k<=1;k++)a.prop(9+3*i+k,'p17',x+k*95,573-198*arch((t-1.86)/1.35),36,t*145,86);
      }
    }],
    ['Muelle de derecha','Agáchate y espera',3.1,(a,t)=>{
      if(t<0)return;
      a.frame=9;
      const u=Math.sin(Math.PI*t/3.1);
      for(let i=1;i<=6;i++)a.prop(i,'p15',a.home+a.dir*156*i*u,516-18*Math.sin(t*7+i),18,0,i===6?82:54);
    }],
    ['Malabares','Corre entre los botes',3.8,(a,t)=>{
      a.frame='solo';
      if(t<0)return;
      for(let i=0;i<3+a.count;i++){
        const u=t-i*.39;
        if(u>=0)a.prop(i,'fx3',a.home+a.dir*288*u,579-249*Math.abs(Math.cos(u*2.35)),23,u*170);
      }
    }],
    ['Desde el telar','Corre cuando caiga la cuerda',3.2,(a,t)=>{
      a.warn(a.target);
      if(t<0)return;
      const u=unit(t/.82),v=unit((t-1.15)/.56);
      a.body(blend(a.home,a.target,u),610-597*(u-v*v),246,v>.9?7:6,v>.91&&t<1.94?68:0);
      if(v===1)for(let k of [-1,1])a.prop(10+k,'fx3',a.target+k*(t-1.71)*378,574,22,t*226);
    },4],
    ['Mecha de regalos','Sigue las cajas abiertas',3.6,(a,t)=>{
      for(let i=0;i<6;i++){
        const u=t-.38*i,x=a.dir===1?101+i*210:1179-i*210;
        if(u<0)a.prop(i,'p16',x,573,0,0,73);
        else if(u<1.3)a.prop(i,'p17',x,573-286*arch(u/1.3),30,200*u);
      }
    }],
    ['Correo de vuelta','Dispara al regalo rosa',3.7,(a,t)=>{
      if(t<0)return;
      for(let j=0;j<3;j++){
        const u=t-j*.94;
        if(u>=0)a.prop(j,'atrezzo10',a.home+a.dir*445*u,563+13*Math.sin(u*4),25,0,78,'return');
      }
    }],
    ['Bis de campanas','Mira cómo se cruzan',3.3,(a,t)=>{
      if(t<0)return;
      for(let i=0;i<4;i++){
        const u=t*2.22+i*1.57;
        a.prop(i,'p19',640+443*Math.sin(u),380+179*Math.sin(u*2),25,25*Math.cos(u));
      }
    }]
  ]
};
