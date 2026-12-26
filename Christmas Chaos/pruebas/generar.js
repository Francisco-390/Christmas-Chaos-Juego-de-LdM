// Graba entradas reales sin tocar la salud ni emplear escudos.
// Para regenerar las rutas, ejecutar node pruebas/probar.cjs generar > js/rutas.tmp
profile.masks=[0,1,2,3,4];
const recorded={};
let seed=1707;
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
for(const dif of ['easy','normal','hard']){
 $('arcDifficulty').value=dif;
 for(let i=0;i<6;i++)for(let phase=1;phase<=(dif==='hard'&&i<5?4:3);phase++)for(let n=0;n<8;n++){
  $('clockTrial').checked=i===5;
  $('actPractice').value=String(phase);
  $('pattern').value=String(n);
  const key=[dif,i,phase,n];
  for(let trial=0;trial<180;trial++){
    launch('train',i===5?2:i);
    game.intro=0;
    let path='',dir=0;
    for(let k=0;k<85&&!game.hits;k++){
      const p=game.p;
      let code=0;
      if(trial===1)code=4;
      if(trial>1 && trial<10){
        if(k===11+trial*2 || k===22+trial*2)code=8;
      }else if(trial>=10){
        if(k%4===0)dir=random()<.35?0:random()<.58?2:1;
        code=dir;
        if(random()<.18)code|=8;
      }
      path+=code.toString(16);
      for(let j=0;j<12;j++){
        inputDemo(code.toString(16),j===0);update(1/120);pressed.clear();
      }
      if(game.boss.sequence && !game.arena.move)break;
    }
    if(!game.hits && !game.arena.move && game.boss.sequence){
      recorded[key]=path;break;
    }
  }
  if(!recorded[key])console.log('// FALLO '+key);
 }
}
console.log('const exampleRoutes='+JSON.stringify(recorded)+';');
