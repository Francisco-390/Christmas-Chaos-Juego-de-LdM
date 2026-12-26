'use strict';
const cascabel={
  tip:'La cinta te arrastra. Salta sobre los paquetes y engranajes.',
  stage(a,t,p){
    a.belt=(p===2?1:-1)*57*a.speed;
    for(let i=0;i<3;i++)a.deck(i,((1600+i*510+325+t*a.belt/a.speed)%1530+1530)%1530-120,505,174,'solid');
    if(p>1)for(let i=0;i<2;i++)a.deck(4+i,405+i*466,410+48*Math.cos(t+i*3),114,'gear','p14',t*120);
  },
  moves:[
    ['Mandíbula','Salta cuando cierre',3,(a,t)=>{
      a.frame='solo';
      if(t<0)return;
      const pulse=Math.abs(Math.cos(t*Math.PI*2));
      a.prop(0,'fx2',a.home+a.dir*364*t,577-18*pulse,27,0,78+37*pulse);
    }],
    ['Cascanueces','Separa las mitades',3.6,(a,t)=>{
      if(t<0)return;
      const x=a.home+a.dir*450;
      if(t<1.2)a.prop(0,'p11',blend(a.home,x,t/1.2),425-180*arch(t/1.2),33,t*290);
      else for(let j of [-1,1])a.prop(j+3,'p11',x+j*284*(t-1.2),581-156*Math.abs(Math.cos((t-1.2)*2.8)),19,t*270*j);
    }],
    ['Cambio de guardia','Pasa entre las filas',3.8,(a,t)=>{
      if(t<0)return;
      for(let i=0;i<3+a.count;i++){
        const x=a.home+a.dir*(392*t-i*174);
        a.prop(i,'p12',x,579-(i%2?115:0)-8*Math.abs(Math.sin(9*t)),20,0,76);
      }
    }],
    ['Último expreso','Sube a un paquete o salta',2.8,(a,t)=>{
      if(t<0)return;
      const x=a.home+a.dir*1750*unit(t/2.5);
      a.body(x,610,175,15,46,46*a.dir);a.wide=1.22;
      for(let j=1;j<=2;j++)a.prop(j,'deck2',x-a.dir*(j*115+30),580,22,0,122);
    }],
    ['Prensa de latón','Mira los huecos',3.25,(a,t)=>{
      for(let i=0;i<5;i++){
        const u=t-.29*(i%3),x=i*239+136;
        if(u<0)a.warn(x,530,i+10);
        else a.prop(i,'p14',x,114+417*Math.pow(Math.sin(Math.PI*unit(u/2.55)),4),58,u*300,140);
      }
    }],
    ['Redoble','Salta al tercer golpe',3.2,(a,t)=>{
      if(t<0)return;
      for(let i=0;i<3;i++){
        const v=t-.72*i;
        if(v>=0){
          a.strike(i,.72*i,()=>tone(252+i*85,.13,sfxVol*.12));
          a.prop(i,'p14',a.home+a.dir*(578*v+26*Math.sin(9*v)),i===2?580:506,22,v*530);
        }
      }
    }],
    ['Carga de cuerda','Esquiva el puño que baja',3.1,(a,t)=>{
      if(t<0)return;
      a.stepTo(t/3.1,276,184);
      a.prop(0,'p14',a.b.x+100*a.dir,a.b.y-36,35,t*730,94);
    }],
    ['Chimenea','Evita los residuos',3.8,(a,t)=>{
      if(t<0)return;
      a.frame=15;
      for(let i=0;i<5+a.count;i++){
        const v=t-.31*i;
        if(v>=0)a.prop(i,'p11',a.home+a.dir*v*(123+i*81),298-211*v+305*v*v,16,v*460);
      }
    }]
  ]
};
