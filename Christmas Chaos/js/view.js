'use strict';

// La física conserva coordenadas de 1280 × 720. Una escala adapta toda la escena.

function fit() {
  $('world').style.setProperty('--zoom', Math.min(innerWidth / 1280, innerHeight / 720));
}
window.addEventListener('resize', fit);
fit();

function el(kind, parent, tag = 'div') {
  const node = document.createElement(tag);
  node.className = kind;
  parent.append(node);
  return node;
}

function place(e, x, y) {
  e.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
}

function bg(e, key) {
  e.style.backgroundImage = 'url("assets/' + key + '.webp")';
}

function say(id, value) {
  if ($(id).textContent !== value) $(id).textContent = value;
}

function poseFor(p, pose, t) {
  p.pose = pose;
  p.poseTime = t;
}

function gStop(t) {
  if (!reduce) game.stop = t;
}

function spark(x, y, color, n) {
  if (reduce || screen !== 'play') return;
  let v = el(n === 1 ? 'dust' : n > 30 ? 'spark big' : 'spark', $('effects'));
  place(v, x, y);
  v.style.color = color;
  v.onanimationend = () => v.remove();
}

function impact(h) {
  if (reduce) return;
  let v = el('impact', $('effects'));
  place(v, h.x, h.y);
  bg(v, h.kind === 'bauble' ? 'atrezzo6' : h.clock ? 'reloj3' : h.picture || 'p' + h.art);
  tone(176+h.art*11,.09,sfxVol*.042,'triangle',64);
  v.style.setProperty('--extent', 1.5 + h.art % 5 * .24);
  v.style.setProperty('--spin', h.art * 37 + 'deg');
  v.onanimationend = () => v.remove();
}

function resetView() {
  for (const id of ['objects', 'effects','troupe','scenery']) $(id).replaceChildren();
  $('enemy').className = 'enter';
  $('enemy').hidden = false;
  $('world').className = profile.contrast ? 'contrast' : '';
  $('backdrop').style.backgroundImage = 'url(assets/' + levels[level].bg + '.webp)';
  $('game').style.setProperty('--accent', levels[level].color);
  $('bossArt').dataset.form = '';
  $('scenery').className=''; $('scenery').dataset.set='';
  $('slate').hidden = false;
  draw();
}

function state(p, g) {
  if (g.over) return g.won ? 'win' : 'lose';
  if (p.stun) return 'hurt';
  if (g.mode === 'flight') return p.shootCD ? 'shoot' : 'idle';
  if (p.dash) return 'dash';
  if (p.poseTime && ['special','parry'].includes(p.pose)) return p.pose;
  if (p.aim && !p.duck) return p.aim < -1 ? 'up' : 'diagonal';
  if (p.y < GROUND - .2 && !(p===g.partner ? p.grounded : g.grounded)) return p.shootCD ? 'airshot' : p.vy < 0 ? 'jump' : 'fall';
  if (p.poseTime && !(p.duck && ['start','turn'].includes(p.pose))) return p.pose;
  if (p.duck) return p.vx ? 'crawl' : p.recoil ? 'lowshot' : 'crouch';
  // Mantener la zancada al disparar. El fogonazo se activa por separado.
  return p.vx ? 'run' : p.shootCD ? 'shoot' : 'idle';
}
// Se conserva cada nodo hasta que el objeto abandona el nivel.

function drawObjects(g) {
  const root = $('objects'),
    seen = new Set();
  function item(obj, cls, asset, x = obj.x, y = obj.y, size = 50) {
    let e = obj.node;
    if (!e) {
      e = obj.node = el('obj', root);
      el('', e, 'i');
    }
    seen.add(e);
    place(e, x, y);
    if (e.dataset.kind !== cls + asset) {
      e.dataset.kind = cls + asset;
      e.className = 'obj ' + cls;
      e.style.setProperty('--size', size + 'px');
      if (asset) bg(e.firstChild, asset);
    }
    return e;
  }
  if (g.mode === 'flight' && !g.won) item(g.boss, 'flying', 'imp', g.boss.x, g.boss.y, 285);
  if (g.mode === 'path') {
    for (let a of g.logs) item(a, 'log', 'log', a.x - g.scroll, a.y + 28, 201);
    for (let a of g.imps) if (a.hp) item(a, 'imp', 'imp', a.x - g.scroll, a.y, 97);
  }
  if (g.puddle) item(g.puddle,'pool','atrezzo4',g.puddle.x,GROUND-7,165);
  if (g.branch) item(g.branch, 'log', 'log', g.branch.x, g.branch.y + 28, 225);
  for (let h of g.hazards) item(h, 'threat t' + h.art + (h.kind === 'returnable' ? ' rose' : ''), h.clock ? 'reloj3' : h.picture || 'p' + h.art, h.x, h.y, h.r * 2.35);
  for (let s of g.shots) item(s, s.star ? 'starShot' : s.parcel ? 'parcel' : s.seek ? 'comet' : s.spread ? 'shot spread' : 'shot', s.star ? 'p8' : s.parcel ? 'p17' : s.seek ? 'p8' : 'atrezzo3', s.x, s.y, s.star ? 49 : s.parcel ? 58 : s.seek ? 28 : 17);
  for (let a of g.bells) item(a, 'sweet', 'pink', a.x, a.y, 74);
  for (let a of g.locks || []) {
    let e = item(a, 'lock ' + (a.hp ? 'closed' : 'open'), a.hp ? 'cage' : 'p8', a.x, a.y, a.hp ? 110 : 52);
    e.dataset.hits = '●'.repeat(a.hp);
  }
  for (let m of g.marks) {
    let e = item(m, 'warn ' + (m.lane ? 'lane' : m.aim ? 'aim' : m.bounce ? 'bounce' : 'column'), '', m.lane ? g.mini ? 630 : 455 : m.aim ? m.tx : m.x, m.lane ? m.y : m.aim ? m.ty : m.bounce ? 580 : 360);
    e.dataset.hint = m.lane ? (m.dir === 1 ? '▶ ' : '◀ ') + (m.high ? 'AGÁCHATE' : 'SALTA') : m.aim ? '✛' : m.up ? '▲' : '▼';
    e.style.setProperty('--fill', 1 - m.t / m.duration);
  }
  for (let e of Array.from(root.children)) if (!seen.has(e)) e.remove();
}

function draw() {
  if (!game) return;
  const g = game,
    p = g.p,
    b = g.boss,
    l = levels[level],
    hero = $('player'),
    foe = $('enemy'),
    art = $('bossArt');
  place(hero, p.x, p.y);
  $('world').classList.toggle('work', !!g.mini);
  $('world').classList.toggle('skyRide', g.mode === 'flight');
  $('world').style.setProperty('--parallax', reduce ? '0px' : -.11 * ((g.scroll || 0) + p.x) + 'px');
  hero.style.setProperty('--face', p.face);
  hero.className = (p.shield ? 'shield ' : p.inv ? 'immune ' : '') + (p.spread ? 'gun ' : '') + (g.wave ? 'wave' : '');
  if (p.recoil > .055) hero.className += ' firing';
  if (p.vy && !g.grounded) hero.className += ' footAir';
  let cls = 'ginger ' + state(p, g);
  if ($('pose').className !== cls) $('pose').className = cls;
  $('stage').classList.toggle('shake', !reduce && g.shake > 0);
  $('backdrop').style.setProperty('--drift', reduce ? '0px' : (490 - p.x) * .04 + 'px');
  $('stage').classList.toggle('icy', g.ice > 0);
  foe.hidden = !!(g.mini || g.mode);
  $('stage').classList.toggle('flight', g.mode === 'flight');
  $('stage').classList.toggle('platform', g.mode === 'path');
  $('stage').classList.toggle('dark', g.dark > 0 && !reduce);
  if(inArena(g)) drawArena(g);
  else {
    $('backdrop').style.filter='';
    $('stage').classList.remove('abyss');
  }
  drawObjects(g);
  drawClub(g);
  drawHud(g);
}

// Contador opcional con el tiempo real de requestAnimationFrame.
let meterStart = 0,
  meterCount = 0;
$('fpsToggle').onchange = () => {
  $('performanceMeter').hidden = !$('fpsToggle').checked;
  meterStart = 0;
  meterCount = 0;
};

function meter(now) {
  if ($('performanceMeter').hidden) return;
  if (!meterStart) meterStart = now;
  meterCount++;
  if (now - meterStart >= 1000) {
    say('performanceMeter', Math.round(1000 * meterCount / (now - meterStart)) + ' FPS');
    meterStart = now;
    meterCount = 0;
  }
}


// Cada elemento visual se coloca a partir de las coordenadas del simulador.
function drawArena(g){
  const a=g.arena, b=g.boss, id=a?.id??(g.clockTrial||g.event==='secret'?5:level);
  const foe=$('enemy'), art=$('bossArt'), scene=$('scenery'), root=$('troupe');
  const phase=a?.phase||b.phase;
  const h=a?.height||290, dir=a?.dir||-1;
  const intro=g.intro>0;
  let frame=a?.frame??-1;
  if(!a || intro)frame=Math.floor(g.intro*9)%4;
  if(b.dead)frame=11;
  else if(b.flash>0 && a && !a.danger && !(a.morph>0) && frame===-1 && g.elapsed-g.punch<.055)frame=10;
  foe.className='mobileBoss'+(b.dead?' curtainExit':'');
  foe.style.transformOrigin=a?.centreSpin?'50% 50%':'50% 100%';
  foe.style.width=h*(a?.wide||1)+'px';
  foe.style.height=h+'px';
  const enter=reduce?0:unit((g.intro-.68)/1.12);
  foe.style.transform='translate3d('+(b.x+enter*455)+'px,'+b.y+'px,0) translate(-50%,-100%) rotate('+(a?.turn||0)+'deg) scaleX('+(-dir)+')';
  foe.style.opacity=a?.hidden&&!b.dead?'0':'1';
  foe.classList.toggle('weakSpot',!!a?.open&&!b.dead);
  foe.classList.toggle('risk',!!a?.danger);
  art.classList.toggle('flash',b.flash>0&&!reduce);
  art.classList.toggle('respira',!reduce && frame===-1 && !a?.danger && !b.dead);
  const pic=frame==='solo'?'solo'+id:frame>=0?'act'+id:id===5?(phase>=3?'solo5':'reloj'+(phase-1)):
    phase===1?levels[id].sprite:'b'+id+'-'+Math.min(3,phase);
  if(art.dataset.pose!==pic+':'+frame){
    bg(art,pic);art.dataset.pose=pic+':'+frame;
    art.style.backgroundSize=frame>=0?'400% 400%':'contain';
    art.style.backgroundPosition=frame>=0?(frame%4*100/3)+'% '+(Math.floor(frame/4)*100/3)+'%':'center bottom';
  }
  const key=id+'-'+phase+'-'+g.event;
  if(scene.dataset.set!==key){
    scene.dataset.set=key;
    const set=phase===2?'mid'+id:phase>2||id===5?'set'+id:g.event==='mirror'?['castle','village','sky','factory','theatre'][level]:levels[level].bg;
    bg($('backdrop'),set);
    $('backdrop').style.filter=phase>=3?'saturate(1.28) brightness(.77)':'brightness(.91)';
    scene.className='house house'+id+' act'+phase;
  }
  if(!a)return;
  scene.style.setProperty('--beltTime',330/(57*a.speed)+'s');
  const seen=new Set();
  function piece(owner,box,cls,image,x,y,w,height,angle=0){
    let node=owner.node;
    if(!node)node=owner.node=el(cls,box);else if(node.parentNode!==box && !Array.from(box.children).includes(node))box.append(node);
    seen.add(node);
    if(node.className!==cls)node.className=cls;
    if(image && node.dataset.pic!==image){bg(node,image);node.dataset.pic=image;}
    node.style.width=w+'px';node.style.height=height+'px';
    node.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) translate(-50%,-50%) rotate('+angle+'deg)';
  }
  if(a.gaps.length){
    a.islands=a.islands||[{}, {}, {}, {}];
    for(let i=0;i<4;i++){
      const width=320-a.gaps[0][1];
      piece(a.islands[i],scene,'island','deck'+a.id,160+i*320,636,width,62);
    }
  }
  for(const d of a.floor) {
    if(d.disabled)continue;
    const height=d.kind==='gear'?d.w:d.w*(id===3?.25:.2);
    piece(d,scene,'ledge '+d.kind+(d.weak?' cracking':''),d.pic,d.x,d.y+height*(d.kind==='hand'?.21:.44),d.w,height,d.rotation);
  }
  if(!b.dead)for(const o of a.items.values()){
    if(o.spent || !o.size)continue;
    piece(o,root,'prop '+o.tag+(o.r?' live':''),o.pic,o.x,o.y,o.size,o.size,o.spin);
  }
  if(g.boxes){
    a.debug=a.debug||{};
    const trace=(k,x,y,w,h,cls='red')=>piece(a.debug[k]||(a.debug[k]={}),root,'trace '+cls,'',x,y,w,h);
    if(!a.hidden&&!a.morph)piece(a.debug.boss||(a.debug.boss={}),root,'trace green','',
        b.x+Math.sin(a.turn*Math.PI/180)*h*.42*(a.centreSpin?0:1),
        b.y-(a.centreSpin?1:Math.cos(a.turn*Math.PI/180))*h*.42,h*.58*a.wide,h*.82,a.centreSpin?0:a.turn);
    if(a.danger)trace('body',a.danger.x,a.danger.y,a.danger.r*2,a.danger.r*2);
    for(const o of a.items.values())if(o.r&&!o.spent)trace('h'+o.key,o.x,o.y,2*o.r,2*o.r);
    for(const d of a.floor)if(!d.disabled)piece(a.debug['d'+d.key]||(a.debug['d'+d.key]={}),root,'trace green','',d.x,d.y,d.w,4,d.kind==='hand'?d.rotation:0);
  }
  for(const box of [scene,root])for(const node of Array.from(box.children))if(!seen.has(node)){
    node.remove();
  }
}
