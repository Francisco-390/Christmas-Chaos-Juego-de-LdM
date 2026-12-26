// Combates completos con entradas de jugador. Se permite reintentar y usar Aurora.
profile.masks=[0,1,2,3,4];
unlocked=true;earn('flight');earn('path');
function fight(i,trial){
  const g=game;
  keys.clear();
  keys.add('KeyU');keys.add('KeyJ');
  let seed=trial*33+i+13;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  let move=0;
  let phases=new Set();
  for(let k=0;k<1100&&!g.over;k++){
    const p=g.p,b=g.boss,a=g.arena;
    phases.add(b.phase);
    keys.delete('KeyA');keys.delete('KeyS');keys.delete('KeyD');
    if(a){
      if(!p.aurora)pressed.add('KeyO');
      if(p.charge>=100&&!p.inv)pressed.add('KeyL');
      const close=Math.abs(b.x-p.x)<302 && b.y>480;
      const gun=close?'Canela':trial%3===0?'Cometa':'Menta';
      if(p.weapon!==gun)pressed.add('KeyI');
      if(k%5===0)move=rand();
      const towards=p.x<b.x?'KeyD':'KeyA';
      if(trial%4===0){
        if(!close && Math.abs(b.x-p.x)>235) keys.add(towards);
      }else if(trial%4!==1 && move<.59)keys.add(move<.32?towards:move<.46?'KeyA':'KeyD');
      const risk=[...a.items.values(),a.danger].filter(o=>o&&o.r&&!o.spent && Math.abs(o.x-p.x)<o.r+116 && p.y>o.y-18 && o.y>p.y-110);
      if(risk.length && risk.every(o=>o.y+o.r<p.y-53))keys.add('KeyS');
      else if(risk.length || a.gaps.some(([x,w])=>Math.abs(p.x-x)<w/2+68 && (p.x-x)*p.vx<0) || rand()<.045)pressed.add('Space');
    }
    for(let j=0;j<10&&!g.over;j++){update(1/120);pressed.clear();}
  }
  return g.won?[g.elapsed.toFixed(1),g.hits,Array.from(phases).join('/')]:null;
}
for(const dif of ['easy','normal','hard'])for(let i=0;i<6;i++){
  $('arcDifficulty').value=$('difficulty').value=dif;
  let result;
  for(let attempt=0;attempt<70&&!result;attempt++){
    if(i===5)launch('secret');else start(i);
    result=fight(i,attempt);
    if(result)console.log(dif,i,attempt+1,...result);
  }
  if(!result)throw Error('Sin victoria '+dif+' '+i);
}
