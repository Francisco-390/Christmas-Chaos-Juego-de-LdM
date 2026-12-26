// Cada ruta contiene únicamente movimiento, salto y agachado. Se ensaya en el motor real.
profile.masks=[0,1,2,3,4];
let clean=0;
for(const dif of ['easy','normal','hard']){
 $('arcDifficulty').value=dif;
 for(let i=0;i<6;i++)for(let phase=1;phase<=(dif==='hard'&&i<5?4:3);phase++)for(let n=0;n<8;n++){
  const key=[dif,i,phase,n];
  $('clockTrial').checked=i===5;
  $('actPractice').value=String(phase);
  $('pattern').value=String(n);
  $('rival').value=String(i%5);
  $('example').onclick();
  const g=game;
  if(!g.demo) throw Error('Sin ejemplo '+key);
  while(g.demo.i<g.demo.path.length*12){
    demoStep(g,.05);
    if(!Number.isFinite(g.p.y+g.p.x+g.boss.x+g.boss.y))throw Error('Posición inválida '+key);
  }
  draw();
  if(g.hits || g.boss.sequence!==1 || g.arena.move || g.arena.items.size ||
     g.boss.pattern!==n || g.arena.id!==i || g.arena.phase!==phase || g.p.inv || g.fired)throw Error('Revisar '+key);
  demoStep(g,.05);
  if(game===g || game.demo || game.event!=='train'||game.drill!==n)throw Error('Relevo '+key);
  clean++;
 }
}
if(clean!==472)throw Error('Cobertura incompleta');
console.log('OK',clean,'rutas sin daño en ataques aislados');
