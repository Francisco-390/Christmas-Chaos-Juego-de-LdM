// Geometría, equipo y señales musicales. El sustituto de Web Audio valida parámetros.
function checkArena(ok,what){if(!ok)throw Error(what);}
start(0);
game.intro=0;
update(1/120);
const stageTest=game.arena, playerTest=game.p;
const ledge=stageTest.floor[0];
Object.assign(playerTest,{x:ledge.x,y:ledge.y+2,vy:350,vx:0});
stageTest.land(playerTest,1/120);
checkArena(playerTest.deck===ledge.key,'Aterrizaje');
const xBefore=playerTest.x;
stageTest.update(1/120);
checkArena(playerTest.x!==xBefore && playerTest.y===ledge.y,'Transporte');
playerTest.vy=-315;
stageTest.land(playerTest,1/120);
checkArena(playerTest.deck===null && playerTest.y<ledge.y,'Salto');
for(const x of [190,1050]){
  stageTest.body(x,500,200,7,32);
  checkArena(stageTest.vulnerable({x,y:415,r:5})&&!stageTest.vulnerable({x:1280-x,y:415,r:5}),'Posición móvil');
  checkArena(stageTest.danger.x===x && stageTest.danger.y===463,'Contacto móvil');
}
const shotTest=stageTest.prop(70,'p1',150,450,25);
stageTest.clearShots();
checkArena(shotTest.spent && stageTest.floor.length,'Limpieza del especial');
let notes=0;
const audioTest=(v,t)=>checkArena(Number.isFinite(v+t)&&v>0&&t>=0,'Nota fuera de rango');
const paramTest={setValueAtTime:audioTest,exponentialRampToValueAtTime:audioTest};
ac={currentTime:0,createGain:()=>({gain:paramTest,connect(){}}),
  createOscillator:()=>({frequency:paramTest,connect(){},start(){notes++},stop(){}})};
muted=false;musicVol=sfxVol=.5;
profile.masks=[0,1,2,3,4];
for(let i=0;i<6;i++){
  if(i===5)launch('secret');else start(i);
  game.intro=0;update(1/120);
  for(let f=1;f<=(i===5?3:4);f++){
    game.boss.phase=f;
    const before=notes;
    for(let n=0;n<16;n++){musicTimer=0;music(.016);}
    checkArena(notes>before,'Compás vacío');
  }
  for(let n=0;n<8;n++)for(let k=0;k<3;k++)cueSound({id:i,n,g:game},k);
}
console.log('OK plataformas, cuerpo móvil, especial y audio simulado',notes);
