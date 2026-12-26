'use strict';
// Todos los avisos usan segundos de juego. Pausar también detiene su caducidad.
function pauseHud(g) {
  const p = g.p;
  say('weapon', p.weapon);
  say('power', g.mini ? 'No disponible' :
    (p.aurora ? 'Aurora' : 'Azúcar') + ' · ' + Math.floor(p.charge) + ' %');
  say('dash', p.dashCD > 0 ? (Math.ceil(p.dashCD * 10) / 10).toFixed(1) + ' s' : 'Listo');
  say('points', g.score.toLocaleString('es-ES'));
  say('elapsed', (g.priorTime + g.elapsed).toFixed(1) + ' s');
}

function drawHud(g) {
  const p = g.p, b = g.boss;
  const task = g.mini || g.mode === 'tutorial' || g.mode === 'path';
  const title = g.event === 'secret' || g.clockTrial ? 'Don Tic Tac' :
    g.mini ? 'Fábrica de canela' : g.mode ? g.title : levels[level].boss;
  const phase = b.secret ? 4 : b.phase;
  const label = title + (task ? '' : phase === 4 ? ' · Medianoche' : ' · Fase ' + phase);
  const ui = g.hud || (g.hud = {until:0, change:0});
  const health = $('health'), energy = $('energy'), track = $('track');
  if (ui.hp !== p.hp || ui.max !== p.maxhp) {
    ui.hp = p.hp;
    ui.max = p.maxhp;
    say('health',String(Math.max(0,p.hp)));
    health.setAttribute('aria-label', p.hp + ' de ' + p.maxhp + ' vidas');
    health.classList.toggle('last',p.hp === 1);
  }
  energy.hidden = !!g.mini;
  if (ui.charge !== p.charge || ui.aurora !== p.aurora) {
    ui.charge = p.charge;
    energy.setAttribute('aria-valuenow',String(Math.floor(p.charge)));
    energy.setAttribute('aria-label', p.aurora ? 'Aurora' : 'Azúcar');
    energy.classList.toggle('ready',p.charge >= 100);
    energy.classList.toggle('aurora',!!p.aurora);
    for (let i=0;i<5;i++) {
      const fill = clamp(p.charge*5-i*100,0,100);
      const card = $('pip'+i);
      card.style.setProperty('--fill',fill+'%');
      card.classList.toggle('full',fill>=100);
    }
  }
  const ratio = clamp(g.mode==='path' ? g.far/11 : g.mode==='tutorial' ?
    g.step/6 : g.mini ? g.stars/7 : b.hp/b.max,0,1);
  if (ui.label !== label) {
    if (ui.label && g.intro<=0 && !task) ui.until = g.elapsed + 1.15;
    ui.label = label;
    track.setAttribute('aria-label', task ? 'Progreso' : 'Vida del rival');
    track.dataset.marks = task || phase===4 ? 'none' :
      g.mode==='flight' ? 'half' : g.event==='secret'||g.clockTrial ? 'clock' : 'duel';
    say('cueTitle',label);
  }
  if (ui.ratio !== ratio) {
    ui.ratio = ratio;
    $('hp').style.width = (ratio*100)+'%';
    track.setAttribute('aria-valuenow',String(Math.round(ratio*100)));
  }
  const entering = g.intro>0;
  // En el primer fotograma real ya conocemos la duración de un reintento.
  if (screen==='play' && ui.opening === undefined && g.intro < 1.8 && !paused) {
    ui.opening = g.intro;
    if (g.intro<1) $('game').classList.add('quickEntry');
  }
  $('cueTitle').hidden = entering || !!g.over || g.elapsed>=ui.until;
  $('hud').classList.toggle('hasTitle',!$('cueTitle').hidden);
  if (ui.weapon && (ui.weapon !== p.weapon || !!ui.aurora !== !!p.aurora)) {
    say('switchNote',ui.weapon !== p.weapon ? p.weapon : p.aurora ? 'Aurora' : 'Azúcar');
    ui.change = g.elapsed + .95;
  }
  ui.weapon = p.weapon;
  ui.aurora = p.aurora;
  $('switchNote').hidden = g.elapsed>=ui.change || entering || !!g.over;
  // El aviso de ataque conserva su espacio aunque coincida con un cambio de fase.
  const quote = ['«¡Te vas a quedar de piedra!»','«¿Vienes a por la estrella?»',
    '«¡A mi señal, soldados!»','«¿Qué caja eliges, galleta?»','«Tu luz se apaga aquí.»'];
  const toast = g.toastTime && !/^(FASE|IV|¡Medianoche)/.test(g.toast) ? g.toast : '';
  say('call',g.over ? '' : entering ? (g.intro>.62 && !g.event && !g.mode && !g.mini ? quote[level] : '') :
    g.tip || (g.elapsed-g.called<1.38 && g.call) || toast || '');
  $('slate').hidden = !(entering || g.over>0);
  say('slate',g.over ? (g.won?'¡Telón y aplausos!':'¡Vaya, migas!') :
    g.intro<.62 && ui.opening>1 ? '¡A luchar!' : label);
}
