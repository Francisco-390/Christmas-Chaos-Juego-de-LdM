'use strict';
const reloj={
  tip:'Las agujas de latón te sostienen. Las rojas hacen daño.',
  stage(a,t,p){
    a.belt=36*Math.cos(t*.75);
    for(let j=0;j<p+1;j++){
      const u=t*(j%2?.58:-.58)+j*2.2;
      a.deck(j,640+350*Math.cos(u),472+82*Math.sin(u),211,'hand','deck5',14*Math.sin(u));
    }
  },
  moves:[
    ['Segundero','Salta la aguja roja',3.66,(a,t)=>{
      if(t<0)return;
      const angle=Math.PI*(.03+t/3.82);
      const x=640+Math.cos(angle)*240,y=93+Math.sin(angle)*240;
      a.prop(0,'deck5',x,y,0,angle*57.296,521,'needle');
      for(let i=0;i<12;i++)a.prop(i+1,'reloj3',640+Math.cos(angle)*(40+i*41),93+Math.sin(angle)*(40+i*41),19,0,0);
    }],
    ['A destiempo','Espera la aceleración',3.65,(a,t)=>{
      if(t<0)return;
      for(let i=0;i<3;i++){
        const u=t-.62*i;
        if(u>=0)a.prop(i,'fx5',a.home+a.dir*388*(u-Math.sin(u*TAU)/TAU),i===1?505:578,20,360*u);
      }
    }],
    ['Rebobinado','La trayectoria se invierte',3.8,(a,t)=>{
      if(t<0)return;
      const u=1-Math.abs(t/1.9-1);
      for(let j=0;j<2;j++)a.prop(j,'reloj3',a.home+a.dir*(1000*u-128*j),570-131*Math.sin(u*5+j)**2,18,900*u);
      a.b.y-=arch(u)*134;
    }],
    ['Péndulo','Sal del centro',3.75,(a,t)=>{
      if(t<0)return;
      const q=1.1*Math.cos(t*2.56);
      for(let j=1;j<=7;j++)a.prop(j,j===7?'p14':'atrezzo8',640+75*j*Math.sin(q),29+75*j*Math.cos(q),j===7?48:0,-q*57,j===7?112:70);
    }],
    ['Hora congelada','Aléjate de los relojes',3.4,(a,t)=>{
      if(t<0)return;
      for(let j=0;j<6;j++){
        const u=t<.86?t:Math.max(.86,t-.96);
        a.prop(j,'reloj3',106+j*210+57*Math.sin(u*4),140+u*195,24,290*u);
      }
    }],
    ['Eco del pasado','No vuelvas sobre tus pasos',3.85,(a,t)=>{
      if(t<0)return;
      for(let j=0;j<6;j++){
        const v=t-j*.36;
        a.strike(j,j*.36,()=>{a['echo'+j]=[a.g.p.x,a.g.p.y-42];});
        if(v>=0&&v<1.5){
          const [x,y]=a['echo'+j];
          a.prop(j,v<.98?'reloj3':'ginger',x,y,v<.98?0:27,0,v<.98?47:96,v<.98?'target':'echo');
        }
      }
    }],
    ['Campanada','Cruza al tocar la alarma',3.2,(a,t)=>{
      if(t<0)return;
      a.stepTo(t/3.2,228,209);
      for(const d of [-1,1])a.prop(d,'p19',640+d*(515-321*t),578-80*Math.abs(Math.sin(t*3)),23,t*160);
    }],
    ['Las doce','Busca el minuto vacío',4,(a,t)=>{
      if(t<0)return;
      for(let j=0;j<12;j++){
        const q=j*TAU/12+unit(t/2)*.73;
        const r=468-311*unit(t/3.35);
        a.prop(j,'reloj3',640+r*Math.cos(q),339+r*.59*Math.sin(q),19,t*180);
      }
    }]
  ]
};
