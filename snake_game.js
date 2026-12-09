const ORAL_SNAKE_BANK = [
  { mode:'oral', prompt:'Q1 Name: "Mi chiamo..."', it:'Mi chiamo Charlie', speak:'Mi chiamo Charlie', hint:'Q1 (1 pt): state your name' },
  { mode:'oral', prompt:'Q1 Feeling: "so-so"', it:'Cos\u00ec cos\u00ec', speak:'Cos\u00ec cos\u00ec', hint:'Q1 (1 pt): feeling / emotion' },
  { mode:'oral', prompt:'Q1 Origin: "I am from Chicago"', it:'Sono di Chicago', speak:'Sono di Chicago', hint:'Q1 (1 pt): origin' },
  { mode:'oral', prompt:'Q2: "I am tall, good, calm. I am American."', it:'Sono alto, bravo e calmo. Sono americano.', speak:'Sono alto, bravo e calmo. Sono americano.', hint:'Q2 (3 pts): verb + 3 adjectives + nationality' },
  { mode:'oral', prompt:'Q3 (8:00 AM morning greeting)', it:'Buongiorno', speak:'Buongiorno', hint:'Q3: 7:00\u201311:00 AM \u2192 Buongiorno' },
  { mode:'oral', prompt:'Q3 (7:15 PM evening greeting)', it:'Buonasera', speak:'Buonasera', hint:'Q3: 6:00\u20139:00 PM \u2192 Buonasera' },
  { mode:'oral', prompt:'Q3 (11:30 PM / Midnight)', it:'Buonanotte', speak:'Buonanotte', hint:'Q3: late night / midnight \u2192 Buonanotte' },
  { mode:'oral', prompt:'Q4 Singular ("There is a book")', it:"C'\u00e8 un libro", speak:"C'\u00e8 un libro", hint:"Q4 (1.5 pts): c'\u00e8 + singular" },
  { mode:'oral', prompt:'Q4 Plural ("There are the books")', it:'Ci sono i libri', speak:'Ci sono i libri', hint:'Q4 (1.5 pts): ci sono + plural' },
  { mode:'oral', prompt:'Q5 Essere: "we are"', it:'noi siamo', speak:'noi siamo', hint:'Q5: teacher says IT \u2192 you say EN' },
  { mode:'oral', prompt:'Q5 Essere: "you all are"', it:'voi siete', speak:'voi siete', hint:'Q5: teacher says IT \u2192 you say EN' },
  { mode:'oral', prompt:'Q5 Essere: "they are"', it:'loro sono', speak:'loro sono', hint:'Q5: teacher says IT \u2192 you say EN' },
  { mode:'oral', prompt:'Q6 Spell C \u00b7 H \u00b7 A', it:'ci, acca, a', speak:'ci, acca, a', hint:'Q6 (2 pts): Italian letter names' },
  { mode:'oral', prompt:'Q6 Last 4 paired: 87 \u00b7 85', it:'ottantasette, ottantacinque', speak:'ottantasette, ottantacinque', hint:'Q6 (2 pts): 87 and 85 in Italian' },
  { mode:'oral', prompt:'Q7 Passage: "Oggi \u00e8 luned\u00ec e vado..."', it:'con la mia famiglia', speak:'con la mia famiglia', hint:'Q7 (6 pts): watch soft gl in famiglia' },
  { mode:'oral', prompt:'Q7 Passage: "...il foglio di carta e..."', it:"l'orologio del professore", speak:"l'orologio del professore", hint:"Q7 (6 pts): smooth elision on l'orologio" }
];

const SNAKE_BANK = [
  { mode:'essere', prompt:'I am', it:'io sono', speak:'io sono', hint:'Essere: 1st person singular' },
  { mode:'essere', prompt:'you are (informal)', it:'tu sei', speak:'tu sei', hint:'Essere: 2nd person singular' },
  { mode:'essere', prompt:'he / she is', it:'lui / lei \u00e8', speak:'lui \u00e8, lei \u00e8', hint:'Essere: 3rd person singular' },
  { mode:'essere', prompt:'we are', it:'noi siamo', speak:'noi siamo', hint:'Essere: 1st person plural' },
  { mode:'essere', prompt:'you all are', it:'voi siete', speak:'voi siete', hint:'Essere: 2nd person plural' },
  { mode:'essere', prompt:'they are', it:'loro sono', speak:'loro sono', hint:'Essere: 3rd person plural' },
  { mode:'numbers', prompt:'1:00 PM ("It is 1:00")', it:"\u00c8 l'una", speak:"\u00c8 l'una", hint:"Singular hour uses \u00c8 + l'una" },
  { mode:'numbers', prompt:'1:15 PM ("quarter past 1")', it:"\u00c8 l'una e un quarto", speak:"\u00c8 l'una e un quarto", hint:'e un quarto = :15' },
  { mode:'numbers', prompt:'7:45 AM ("quarter to 8")', it:'Sono le otto meno un quarto', speak:'Sono le otto meno un quarto', hint:'meno un quarto = :45 before 8' },
  { mode:'numbers', prompt:'21 (compound rule)', it:'ventuno', speak:'ventuno', hint:'Drop -i from venti before uno' },
  { mode:'numbers', prompt:'38 (compound rule)', it:'trentotto', speak:'trentotto', hint:'Drop -a from trenta before otto' },
  { mode:'classroom', prompt:'the backpack (m)', it:'lo zaino', speak:'lo zaino', hint:'Starts with z \u2192 lo zaino' },
  { mode:'classroom', prompt:'the student (m)', it:'lo studente', speak:'lo studente', hint:'Starts with st- \u2192 lo studente' },
  { mode:'classroom', prompt:'the book', it:'il libro', speak:'il libro', hint:'Plural: i libri' },
  { mode:'classroom', prompt:'the pen', it:'la penna', speak:'la penna', hint:'Plural: le penne' },
  { mode:'classroom', prompt:'the desk', it:'il banco', speak:'il banco', hint:'Plural: i banchi' },
  { mode:'classroom', prompt:'nice (m)', it:'simpatico', speak:'simpatico', hint:'Opposite: antipatico' },
  { mode:'classroom', prompt:'big', it:'grande', speak:'grande', hint:'Opposite: piccolo' }
];

const SN_GRID = 12;
const SN_CELL = 40;
let snCanvas, snCtx, snSnake = [], snDir = {x:1,y:0}, snNextDir = {x:1,y:0};
let snFoods = [], snTarget = null, snScore = 0, snStreak = 0, snBest = 0;
let snTimer = null, snPaused = false, snGameOver = false, snTouchStart = null;

try { snBest = parseInt(localStorage.getItem('italian_snake_best') || '0', 10) || 0; } catch(e) {}

function getModePool() {
  const sel = document.getElementById('sn-mode');
  const m = sel ? sel.value : 'oral';
  if (m === 'oral') return ORAL_SNAKE_BANK;
  const pool = m === 'all' ? [...ORAL_SNAKE_BANK, ...SNAKE_BANK] : SNAKE_BANK.filter(item => item.mode === m);
  return pool.length ? pool : ORAL_SNAKE_BANK;
}

function speakSnakePrompt() {
  if (!snTarget) return;
  const sel = document.getElementById('sn-mode');
  if (sel && sel.value === 'essere') {
    speak(snTarget.speak, 0.85);
  } else {
    speak(snTarget.it, 0.85);
  }
}

function pickSnakeRound() {
  const pool = getModePool();
  snTarget = pool[Math.floor(Math.random() * pool.length)];
  const promptEl = document.getElementById('sn-prompt');
  const subEl = document.getElementById('sn-sub');
  if (promptEl) promptEl.textContent = snTarget.prompt;
  if (subEl) subEl.textContent = '';

  const occupied = new Set(snSnake.map(s => s.x + ',' + s.y));
  const freeCells = [];
  for (let y = 0; y < SN_GRID; y++) {
    for (let x = 0; x < SN_GRID; x++) {
      if (!occupied.has(x + ',' + y)) freeCells.push({x, y});
    }
  }
  freeCells.sort(() => Math.random() - 0.5);

  const distractors = pool.filter(x => x.it !== snTarget.it).sort(() => Math.random() - 0.5).slice(0, 2);
  const choices = [snTarget, ...distractors].sort(() => Math.random() - 0.5);

  snFoods = choices.map((ch, i) => {
    const cell = freeCells[i] || {x: (i * 3) % SN_GRID, y: 2};
    return { x: cell.x, y: cell.y, label: ch.it, isTarget: ch.it === snTarget.it, hint: ch.hint };
  });
}

function updateSnakeHud() {
  const sc = document.getElementById('sn-score');
  const bs = document.getElementById('sn-best');
  const st = document.getElementById('sn-streak');
  if (sc) sc.textContent = snScore;
  if (bs) bs.textContent = snBest;
  if (st) st.textContent = snStreak;
}

function resetSnakeGame() {
  if (snTimer) { clearInterval(snTimer); snTimer = null; }
  snSnake = [{x: 5, y: 6}, {x: 4, y: 6}, {x: 3, y: 6}];
  snDir = {x: 1, y: 0};
  snNextDir = {x: 1, y: 0};
  snScore = 0;
  snStreak = 0;
  snPaused = false;
  snGameOver = false;
  const pBtn = document.getElementById('sn-pause-btn');
  if (pBtn) pBtn.textContent = '\u23f8 Pause';
  pickSnakeRound();
  updateSnakeHud();
  drawSnake();
}

function startOrRestartSnake() {
  resetSnakeGame();
  snTimer = setInterval(stepSnake, 210);
}

function togglePauseSnake() {
  if (snGameOver) return;
  snPaused = !snPaused;
  const pBtn = document.getElementById('sn-pause-btn');
  if (pBtn) pBtn.textContent = snPaused ? '\u25b6 Resume' : '\u23f8 Pause';
}

function setSnakeDir(dx, dy) {
  if (dx === -snDir.x && dy === -snDir.y) return;
  snNextDir = {x: dx, y: dy};
}

function stepSnake() {
  if (snPaused || snGameOver) return;
  snDir = snNextDir;
  const head = snSnake[0];
  const nx = head.x + snDir.x;
  const ny = head.y + snDir.y;

  const hitWall = nx < 0 || nx >= SN_GRID || ny < 0 || ny >= SN_GRID;
  const hitSelf = snSnake.some(seg => seg.x === nx && seg.y === ny);
  if (hitWall || hitSelf) {
    snGameOver = true;
    clearInterval(snTimer);
    snTimer = null;
    const subEl = document.getElementById('sn-sub');
    if (subEl) subEl.textContent = 'Crash! Answer: ' + (snTarget ? snTarget.it : '') + ' \u2014 Tap Start / Restart';
    drawSnake();
    return;
  }

  const eatenIdx = snFoods.findIndex(f => f.x === nx && f.y === ny);
  const newHead = {x: nx, y: ny};

  if (eatenIdx !== -1) {
    const eaten = snFoods[eatenIdx];
    if (eaten.isTarget) {
      snStreak++;
      snScore += 10 + Math.min(20, (snStreak - 1) * 5);
      if (snScore > snBest) {
        snBest = snScore;
        try { localStorage.setItem('italian_snake_best', String(snBest)); } catch(e) {}
      }
      const subEl = document.getElementById('sn-sub');
      if (subEl) subEl.textContent = '\u2713 ' + eaten.label;
      speak(eaten.label, 0.9);
      snSnake.unshift(newHead);
      updateSnakeHud();
      pickSnakeRound();
    } else {
      snStreak = 0;
      snScore = Math.max(0, snScore - 5);
      const subEl = document.getElementById('sn-sub');
      if (subEl) subEl.textContent = '\u2717 "' + eaten.label + '" \u2014 ' + (snTarget ? snTarget.it + ' (' + snTarget.hint + ')' : '');
      snSnake.unshift(newHead);
      snSnake.pop();
      updateSnakeHud();
      pickSnakeRound();
    }
  } else {
    snSnake.unshift(newHead);
    snSnake.pop();
  }
  drawSnake();
}

function fillRoundRect(ctx, x, y, w, h, r, fillStyle, strokeStyle) {
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
  } else {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }
  if (fillStyle) { ctx.fillStyle = fillStyle; ctx.fill(); }
  if (strokeStyle) { ctx.strokeStyle = strokeStyle; ctx.lineWidth = 2; ctx.stroke(); }
}

function drawSnake() {
  if (!snCtx) return;
  snCtx.fillStyle = '#0b1220';
  snCtx.fillRect(0, 0, snCanvas.width, snCanvas.height);

  snCtx.strokeStyle = 'rgba(148,163,184,0.08)';
  snCtx.lineWidth = 1;
  for (let i = 1; i < SN_GRID; i++) {
    snCtx.beginPath(); snCtx.moveTo(i * SN_CELL, 0); snCtx.lineTo(i * SN_CELL, snCanvas.height); snCtx.stroke();
    snCtx.beginPath(); snCtx.moveTo(0, i * SN_CELL); snCtx.lineTo(snCanvas.width, i * SN_CELL); snCtx.stroke();
  }

  for (const f of snFoods) {
    const fx = f.x * SN_CELL + 2;
    const fy = f.y * SN_CELL + 2;
    const fw = SN_CELL - 4;
    fillRoundRect(snCtx, fx, fy, fw, fw, 7, '#172554', '#38bdf8');
    snCtx.fillStyle = '#f8fafc';
    snCtx.font = '700 10px system-ui, sans-serif';
    snCtx.textAlign = 'center';
    snCtx.textBaseline = 'middle';
    const txt = f.label.length > 9 ? f.label.slice(0, 8) + '\u2026' : f.label;
    snCtx.fillText(txt, f.x * SN_CELL + SN_CELL / 2, f.y * SN_CELL + SN_CELL / 2);
  }

  snSnake.forEach((seg, idx) => {
    fillRoundRect(snCtx, seg.x * SN_CELL + 3, seg.y * SN_CELL + 3, SN_CELL - 6, SN_CELL - 6, 6, idx === 0 ? '#22c55e' : '#16a34a', null);
  });

  if (snGameOver) {
    snCtx.fillStyle = 'rgba(15,23,42,0.72)';
    snCtx.fillRect(0, 0, snCanvas.width, snCanvas.height);
    snCtx.fillStyle = '#f87171';
    snCtx.font = '800 26px system-ui, sans-serif';
    snCtx.textAlign = 'center';
    snCtx.fillText('GAME OVER', snCanvas.width / 2, snCanvas.height / 2 - 8);
    snCtx.fillStyle = '#f8fafc';
    snCtx.font = '600 14px system-ui, sans-serif';
    snCtx.fillText('Tap Start / Restart to try again', snCanvas.width / 2, snCanvas.height / 2 + 18);
  }
}

function initSnakeGame() {
  snCanvas = document.getElementById('snake-canvas');
  if (!snCanvas) return;
  snCtx = snCanvas.getContext('2d');
  snCanvas.addEventListener('touchstart', e => {
    if (e.touches.length) snTouchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  snCanvas.addEventListener('touchend', e => {
    if (!snTouchStart || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - snTouchStart.x;
    const dy = e.changedTouches[0].clientY - snTouchStart.y;
    if (Math.abs(dx) > 24 || Math.abs(dy) > 24) {
      if (Math.abs(dx) > Math.abs(dy)) setSnakeDir(dx > 0 ? 1 : -1, 0);
      else setSnakeDir(0, dy > 0 ? 1 : -1);
    }
    snTouchStart = null;
  }, { passive: true });
  resetSnakeGame();
}

document.addEventListener('keydown', e => {
  const snakePanel = document.getElementById('snake');
  if (!snakePanel || !snakePanel.classList.contains('active')) return;
  if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); setSnakeDir(0, -1); }
  else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); setSnakeDir(0, 1); }
  else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); setSnakeDir(-1, 0); }
  else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); setSnakeDir(1, 0); }
});

Object.assign(window, {
  resetSnakeGame, startOrRestartSnake, togglePauseSnake, setSnakeDir, speakSnakePrompt, initSnakeGame
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSnakeGame);
} else {
  initSnakeGame();
}
