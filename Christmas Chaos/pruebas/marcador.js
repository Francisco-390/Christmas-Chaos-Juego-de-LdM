// Comprueba el contenido visible, sin depender de un reloj del navegador.
function expectHud(test,label) { if (!test) throw Error(label); }
let cases = 0;
profile.masks = [0,1,2,3,4];
for (const dif of ['easy','normal','hard']) {
  $('arcDifficulty').value = $('difficulty').value = dif;
  for(let i=0;i<6;i++) {
    if (i===5) launch('secret'); else start(i);
    const g=game, b=g.boss;
    const name=i===5?'Don Tic Tac':levels[i].boss;
    draw();
    expectHud($('slate').textContent.includes(name) && !$('slate').hidden,'Entrada '+name);
    expectHud($('health').textContent===String(difficulties[dif].health),'Vidas '+dif);
    g.intro=0;
    for(let n=1;n<=(dif==='hard' && i!==5?4:3);n++) {
      b.phase=n;
      b.secret=n===4;
      b.hp=b.max*.5;
      g.called=g.elapsed;
      g.call='Ataque de prueba';
      draw();
      expectHud($('hp').style.width==='50%' && $('slate').hidden, 'Barra');
      expectHud($('call').textContent===g.call,'Aviso simultáneo');
      if(n>1) expectHud(!$('cueTitle').hidden && $('cueTitle').textContent.includes(name),'Cambio de fase');
      g.elapsed+=1.6;
      draw();
      expectHud($('cueTitle').hidden && !$('call').textContent,'Caducidad');
      cases++;
    }
    g.p.charge=100;
    g.p.weapon='Canela';
    draw();
    expectHud(!$('switchNote').hidden && $('switchNote').textContent==='Canela','Arma');
    g.p.aurora=true;
    draw();
    expectHud($('switchNote').textContent==='Aurora','Especial');
    togglePause();
    expectHud($('weapon').textContent==='Canela' && $('power').textContent.includes('100 %'),'Inventario');
    togglePause();
    g.elapsed+=1.1;
    draw();
    expectHud($('switchNote').hidden,'Ocultar arma');
  }
}
for(const mode of ['path','flight','tutorial','mini']){
  if(mode==='mini')beginMini();else side(mode);
  draw();
  expectHud($('track').dataset.marks===(mode==='flight'?'half':'none'),'Marcas '+mode);
  expectHud($('energy').hidden===(mode==='mini'),'Cartas '+mode);
}
console.log('OK marcador ·',cases,'estados de jefe y cuatro modalidades');
