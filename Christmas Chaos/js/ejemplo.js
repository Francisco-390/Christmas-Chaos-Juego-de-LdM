'use strict';
// Códigos de entrada cada 100 ms. La demostración reproduce la física a 120 Hz.
function inputDemo(code,first){
  const k=parseInt(code,16);
  keys.clear();pressed.clear();
  if(k&1)keys.add('KeyA');
  if(k&2)keys.add('KeyD');
  if(k&4)keys.add('KeyS');
  if(k&8 && first)pressed.add('Space');
}
function demoStep(g,dt){
  const d=g.demo;
  d.left+=dt*60;
  while(d.left>=1){
    d.left--;
    if(d.i>=d.path.length*12){
      launch('train',level);
      game.toast='¡Te toca!';
      game.toastTime=1.1;
      return;
    }
    const mask=d.path[Math.floor(d.i/12)];
    inputDemo(mask,d.i%12===0);
    const k=parseInt(mask,16);
    g.tip='Ejemplo · '+([(k&1?'Izquierda':k&2?'Derecha':''),k&4?'Abajo':'',k&8?'Salta':''].filter(Boolean).join(' + ')||'Espera');
    update(1/120);
    keys.clear();pressed.clear();
    d.i++;
  }
}
$('example').onclick=()=>{
  launch('train');
  const g=game;
  const path=exampleRoutes[[g.dif,g.clockTrial?5:level,g.boss.phase,g.drill]];
  if(path){g.intro=0;g.demo={path,i:0,left:0};}
};
