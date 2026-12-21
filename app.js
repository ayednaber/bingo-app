(() => {
  'use strict';

  /* ---------------- Constants ---------------- */
  const LETTERS = 'BINGO';
  const TOTAL = 75;
  const SETTINGS_KEY = 'bingo.settings.v1';
  const GAME_KEY = 'bingo.game.v1';

  const THEMES = {
    general:   { title: 'Family Bingo Night',  themeColor: '#7c30cf' },
    nye:       { title: "New Year's Eve Bingo", themeColor: '#1d1452' },
    christmas: { title: 'Christmas Bingo',      themeColor: '#0f5a3d' },
  };

  const DEFAULTS = {
    theme: 'general',
    gathering: '',
    suspense: true,
    recent: true,
    recentCount: 7,
    sky: true,
    keys: true,
    pattern: 'line',
  };

  /* Winning patterns. Cells are numbered 0-24, row by row; 12 is the FREE centre. */
  const ROWS = [0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4].map((c) => r * 5 + c));
  const COLS = [0, 1, 2, 3, 4].map((c) => [0, 1, 2, 3, 4].map((r) => r * 5 + c));
  const DIAG_DOWN = [0, 6, 12, 18, 24];
  const DIAG_UP = [20, 16, 12, 8, 4];
  const ROW_NAMES = ['top row', 'second row', 'middle row', 'fourth row', 'bottom row'];
  const lines = {
    row: ROWS.map((cells, r) => ({ cells, label: `the ${ROW_NAMES[r]}` })),
    col: COLS.map((cells, c) => ({ cells, label: `the ${LETTERS[c]} column` })),
    diag: [
      { cells: DIAG_DOWN, label: 'the diagonal from top left to bottom right' },
      { cells: DIAG_UP, label: 'the diagonal from bottom left to top right' },
    ],
  };
  const uniq = (a) => [...new Set(a)];
  const PATTERNS = {
    line: { name: 'Any line', sets: [...lines.row, ...lines.col, ...lines.diag], preview: [...ROWS[1], ...COLS[3]] },
    row:  { name: 'Across', sets: lines.row, preview: ROWS[1] },
    col:  { name: 'Down', sets: lines.col, preview: COLS[1] },
    diag: { name: 'Diagonal', sets: lines.diag, preview: uniq([...DIAG_DOWN, ...DIAG_UP]), previewDim: DIAG_UP },
    x:    { name: 'X', sets: [{ cells: uniq([...DIAG_DOWN, ...DIAG_UP]), label: 'the X' }] },
    l:    { name: 'L', sets: [{ cells: uniq([...COLS[0], ...ROWS[4]]), label: 'the L' }] },
    full: { name: 'Full card', sets: [{ cells: [...Array(25).keys()], label: 'the full card' }] },
  };
  const CARDS = window.BINGO_CARDS || {};
  const cardNumbers = Object.keys(CARDS).map(Number).sort((a, b) => a - b);


  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- Elements ---------------- */
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const el = {
    board: $('board'), ball: $('ball'), ballLetter: $('ball-letter'), ballNumber: $('ball-number'),
    ballShadow: document.querySelector('.ball-shadow'), caption: $('ball-caption'),
    recent: $('recent'), tallyCount: $('tally-count'),
    draw: $('draw'), drawLabel: $('draw-label'), undo: $('undo'), restart: $('restart'),
    gathering: $('gathering'), announcer: $('announcer'), toast: $('toast'),
    settings: $('settings'), form: $('settings-form'), openSettings: $('open-settings'),
    fullscreen: $('fullscreen'),
    confirm: $('confirm'), confirmText: $('confirm-text'),
    recentSub: $('recent-sub'), sky: $('sky'),
    checker: $('checker'), openChecker: $('open-checker'), checkForm: $('check-form'),
    cardInput: $('card-input'), cardHint: $('card-hint'), patterns: $('patterns'),
    verdict: $('verdict'), verdictTitle: $('verdict-title'), verdictText: $('verdict-text'),
    cardGrid: $('card-grid'),
  };

  /* ---------------- State ---------------- */
  const load = (key, fallback) => {
    try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
  };
  const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage off */ } };

  const settings = { ...DEFAULTS, ...load(SETTINGS_KEY, {}) };
  if (!THEMES[settings.theme]) settings.theme = DEFAULTS.theme;
  if (!PATTERNS[settings.pattern]) settings.pattern = DEFAULTS.pattern;
  // Older saves carried voice options; calls are no longer spoken.
  ['voice', 'lang', 'voiceName'].forEach((k) => delete settings[k]);
  const storedGame = load(GAME_KEY, { drawn: [] });
  let drawn = Array.isArray(storedGame.drawn)
    ? storedGame.drawn.filter((n, i, a) => Number.isInteger(n) && n >= 1 && n <= TOTAL && a.indexOf(n) === i)
    : [];
  let busy = false;

  const colOf = (n) => LETTERS[Math.floor((n - 1) / 15)];
  const current = () => drawn[drawn.length - 1];
  const motionOK = () => !reduceMotion.matches;
  const saveGame = () => save(GAME_KEY, { drawn });
  const saveSettings = () => save(SETTINGS_KEY, settings);
  const wait = (ms) => new Promise((r) => setTimeout(r, motionOK() ? ms : 0));

  /* ---------------- Board ---------------- */
  const chips = new Map();
  function buildBoard() {
    el.board.setAttribute('role', 'list');
    const frag = document.createDocumentFragment();
    for (let r = 0; r < 5; r++) {
      const head = document.createElement('div');
      head.className = `mini board-head b-${LETTERS[r]}`;
      head.style.setProperty('--gr', r);
      head.style.setProperty('--gc', 0);
      head.textContent = LETTERS[r];
      head.setAttribute('aria-hidden', 'true');
      frag.appendChild(head);
      for (let c = 1; c <= 15; c++) {
        const n = r * 15 + c;
        const chip = document.createElement('div');
        chip.className = 'chip';
        chip.dataset.col = LETTERS[r];
        chip.style.setProperty('--gr', r);
        chip.style.setProperty('--gc', c);
        chip.style.setProperty('--d', r + c);
        chip.setAttribute('role', 'listitem');
        chip.textContent = n;
        chips.set(n, chip);
        frag.appendChild(chip);
      }
    }
    el.board.appendChild(frag);
  }

  function paintChip(n) {
    const chip = chips.get(n);
    const called = drawn.includes(n);
    chip.classList.toggle('is-called', called);
    chip.classList.toggle('is-current', called && n === current());
    chip.setAttribute('aria-label', `${colOf(n)} ${n}, ${called ? (n === current() ? 'just called' : 'called') : 'not called'}`);
  }
  const paintBoard = () => chips.forEach((_, n) => paintChip(n));

  function animateChip(n, cls) {
    const chip = chips.get(n);
    if (!motionOK()) return;
    chip.classList.remove('pop', 'unpop', 'wave');
    void chip.offsetWidth;
    chip.classList.add(cls);
    chip.addEventListener('animationend', () => chip.classList.remove(cls), { once: true });
  }

  /* ---------------- Ball ---------------- */
  function setBall(n, mode) {
    const b = el.ball;
    b.classList.toggle('is-idle', !n);
    b.dataset.col = n ? colOf(n) : '';
    if (!n) {
      el.ballLetter.textContent = 'BINGO';
      el.ballNumber.textContent = '?';
    } else {
      el.ballLetter.textContent = colOf(n);
      el.ballNumber.textContent = n;
    }
    if (mode === 'tumble') b.dataset.col = colOf(n);
  }

  function dropBall(duration = 900) {
    if (!motionOK()) return Promise.resolve();
    const opts = { duration, easing: 'linear', fill: 'none' };
    el.ballShadow.animate([
      { transform: 'scale(.35)', opacity: 0.2, offset: 0 },
      { transform: 'scale(1.12)', opacity: 1, offset: 0.45 },
      { transform: 'scale(.86)', opacity: 0.75, offset: 0.65 },
      { transform: 'scale(1.04)', opacity: 1, offset: 0.82 },
      { transform: 'scale(1)', opacity: 1, offset: 1 },
    ], opts);
    return el.ball.animate([
      { transform: 'translateY(-125%) rotate(-40deg)', easing: 'cubic-bezier(.55,0,1,.45)', offset: 0 },
      { transform: 'translateY(0) rotate(0deg) scale(1.08, .9)', easing: 'cubic-bezier(.22,1,.36,1)', offset: 0.45 },
      { transform: 'translateY(-13%) scale(.97, 1.03)', easing: 'cubic-bezier(.55,0,1,.45)', offset: 0.65 },
      { transform: 'translateY(0) scale(1.03, .97)', easing: 'cubic-bezier(.22,1,.36,1)', offset: 0.82 },
      { transform: 'none', offset: 1 },
    ], opts).finished;
  }

  function liftBallOut() {
    if (!motionOK()) return Promise.resolve();
    el.ballShadow.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.4)', opacity: 0 }], { duration: 240, easing: 'ease-in', fill: 'forwards' });
    return el.ball.animate([
      { transform: 'none', opacity: 1 },
      { transform: 'translateY(8%) scale(1.04, .94)', opacity: 1, offset: 0.3 },
      { transform: 'translateY(-60%) scale(.7)', opacity: 0 },
    ], { duration: 260, easing: 'cubic-bezier(.55,0,1,.45)', fill: 'forwards' }).finished;
  }

  async function tumble(ms) {
    if (!motionOK() || ms <= 0) return;
    const spin = el.ball.animate([
      { transform: 'rotate(0deg)' }, { transform: 'rotate(-9deg) translateX(-2%)' },
      { transform: 'rotate(8deg) translateX(2%)' }, { transform: 'rotate(0deg)' },
    ], { duration: 260, iterations: Infinity });
    const left = Array.from({ length: TOTAL }, (_, i) => i + 1);
    const end = performance.now() + ms;
    let delay = 55;
    while (performance.now() < end) {
      const n = left[Math.floor(Math.random() * left.length)];
      el.ball.dataset.col = colOf(n);
      el.ballLetter.textContent = colOf(n);
      el.ballNumber.textContent = n;
      await new Promise((r) => setTimeout(r, delay));
      delay = Math.min(150, delay * 1.12);
    }
    spin.cancel();
  }

  function revealPunch() {
    if (!motionOK()) return;
    el.ball.animate([
      { transform: 'scale(1)' }, { transform: 'scale(1.14)', offset: 0.35 }, { transform: 'scale(.97)', offset: 0.7 }, { transform: 'scale(1)' },
    ], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
    el.ball.querySelector('.ball-face').animate([
      { transform: 'scale(.6) rotate(-14deg)', opacity: 0.2 }, { transform: 'scale(1.08) rotate(3deg)', opacity: 1, offset: 0.6 }, { transform: 'none', opacity: 1 },
    ], { duration: 520, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  }

  function wiggle() {
    if (!motionOK()) return;
    el.ball.animate([
      { transform: 'rotate(0)' }, { transform: 'rotate(-6deg) scale(1.03)' }, { transform: 'rotate(5deg) scale(1.03)' }, { transform: 'rotate(-2deg)' }, { transform: 'none' },
    ], { duration: 520, easing: 'ease-out' });
  }

  function flyToChip(n) {
    if (!motionOK()) return Promise.resolve();
    const from = el.ball.getBoundingClientRect();
    const to = chips.get(n).getBoundingClientRect();
    const size = to.width;
    const ghost = document.createElement('div');
    ghost.className = 'orb fly';
    ghost.dataset.col = colOf(n);
    ghost.style.cssText = `width:${size}px;left:${to.left}px;top:${to.top}px;`;
    ghost.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ghost);
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const arc = Math.min(-60, dy * 0.35);
    const anim = ghost.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(.6)`, opacity: 0.95 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 + arc}px) scale(.9)`, opacity: 1, offset: 0.5 },
      { transform: 'none', opacity: 1 },
    ], { duration: 480, easing: 'cubic-bezier(.45,0,.25,1)' });
    return anim.finished.then(() => ghost.remove(), () => ghost.remove());
  }

  /* ---------------- Recent strip ---------------- */
  function orbFor(n) {
    const li = document.createElement('li');
    li.dataset.n = n;
    li.innerHTML = `<div class="orb" data-col="${colOf(n)}"><div class="orb-face"><b>${colOf(n)}</b><span>${n}</span></div></div>`;
    li.setAttribute('aria-label', `${colOf(n)} ${n}`);
    return li;
  }

  function renderRecent(flyFrom) {
    const before = new Map();
    el.recent.querySelectorAll('li[data-n]').forEach((li) => before.set(li.dataset.n, li.getBoundingClientRect()));
    const list = drawn.slice(0, -1).slice(-settings.recentCount).reverse();
    const slots = Array.from({ length: Math.max(0, settings.recentCount - list.length) }, () => {
      const li = document.createElement('li');
      li.className = 'slot';
      li.setAttribute('aria-hidden', 'true');
      return li;
    });
    el.recent.replaceChildren(...list.map(orbFor), ...slots);
    if (!motionOK()) return;
    el.recent.querySelectorAll('li[data-n]').forEach((li, i) => {
      const now = li.getBoundingClientRect();
      const was = before.get(li.dataset.n);
      if (was) {
        const dx = was.left - now.left, dy = was.top - now.top;
        if (dx || dy) li.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
      } else if (i === 0 && flyFrom) {
        const s = flyFrom.width / now.width;
        const dx = flyFrom.left + flyFrom.width / 2 - (now.left + now.width / 2);
        const dy = flyFrom.top + flyFrom.height / 2 - (now.top + now.height / 2);
        li.animate([
          { transform: `translate(${dx}px, ${dy}px) scale(${s})`, opacity: 1 },
          { transform: 'translate(0, -18%) scale(1.08)', offset: 0.75 },
          { transform: 'none' },
        ], { duration: 640, easing: 'cubic-bezier(.22,1,.36,1)' });
      } else {
        li.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.34,1.56,.64,1)' });
      }
    });
  }

  /* ---------------- UI sync ---------------- */
  function syncControls() {
    const count = drawn.length;
    const done = count >= TOTAL;
    el.tallyCount.textContent = count;
    el.undo.disabled = count === 0;
    el.restart.disabled = count === 0;
    el.draw.disabled = done;
    el.drawLabel.textContent = done ? 'All 75 called' : count === 0 ? 'Start game' : 'Draw next ball';
    const keyHint = settings.keys ? ' or Space' : '';
    el.caption.classList.toggle('is-count', count > 0 && !done);
    if (count === 0) el.caption.innerHTML = `Press <strong>Start game</strong>${keyHint} to draw the first ball`;
    else if (done) el.caption.textContent = "That's every ball. Restart for a new game";
    else el.caption.textContent = `Ball ${count} of ${TOTAL}`;
  }

  function showToast(text, ms = 2600) {
    el.toast.textContent = text;
    el.toast.classList.add('show');
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => el.toast.classList.remove('show'), ms);
  }

  /* ---------------- Game actions ---------------- */
  async function draw() {
    if (busy) return;
    if (drawn.length >= TOTAL) { showToast('All 75 balls are called. Restart for a new game.'); return; }
    busy = true;
    el.draw.classList.add('is-busy');

    const left = [];
    for (let n = 1; n <= TOTAL; n++) if (!drawn.includes(n)) left.push(n);
    const n = left[Math.floor(Math.random() * left.length)];
    const prev = current();
    const ballRect = el.ball.getBoundingClientRect();

    drawn.push(n);
    saveGame();
    if (prev) paintChip(prev);

    if (prev) {
      if (settings.recent) renderRecent(ballRect);
      await liftBallOut();
      el.ball.getAnimations().forEach((a) => a.cancel());
      el.ballShadow.getAnimations().forEach((a) => a.cancel());
    }

    if (settings.suspense && motionOK()) {
      el.ball.classList.remove('is-idle');
      setBall(left[0], 'tumble');
      const drop = dropBall(700);
      await tumble(1150);
      await drop;
      setBall(n);
      revealPunch();
    } else {
      setBall(n);
      await dropBall(900);
    }
    burstAtBall(n);
    await flyToChip(n);
    paintChip(n);
    animateChip(n, 'pop');
    el.announcer.textContent = `${colOf(n)} ${n}`;
    syncControls();

    if (drawn.length === TOTAL) {
      celebrate();
      showToast("That's all 75 balls.", 4000);
    }
    el.draw.classList.remove('is-busy');
    busy = false;
  }

  function undo() {
    if (busy || drawn.length === 0) return;
    const n = drawn.pop();
    saveGame();
    paintChip(n);
    animateChip(n, 'unpop');
    const now = current();
    if (now) paintChip(now);
    setBall(now);
    wiggle();
    if (settings.recent) renderRecent(null);
    syncControls();
    el.announcer.textContent = now ? `Took back ${colOf(n)} ${n}. Current ball ${colOf(now)} ${now}` : `Took back ${colOf(n)} ${n}`;
    showToast(`Took back ${colOf(n)} ${n}`);
  }

  function askRestart() {
    if (busy || drawn.length === 0) return;
    el.confirmText.textContent = `This clears all ${drawn.length} called ${drawn.length === 1 ? 'number' : 'numbers'} from the board.`;
    el.confirm.showModal();
  }

  function restart() {
    const was = [...drawn];
    drawn = [];
    saveGame();
    was.forEach((n) => { paintChip(n); animateChip(n, 'wave'); });
    setBall(null);
    if (motionOK()) dropBall(800);
    renderRecent(null);
    syncControls();
    el.announcer.textContent = 'New game. The board is clear.';
    showToast('New game. The board is clear.');
  }

  /* ---------------- Settings ---------------- */
  function applySettings() {
    const theme = THEMES[settings.theme];
    root.dataset.theme = settings.theme;
    document.querySelector('meta[name="theme-color"]').setAttribute('content', theme.themeColor);
    el.gathering.textContent = settings.gathering.trim() || theme.title;
    document.title = settings.gathering.trim() ? `${settings.gathering.trim()} · Bingo` : 'Bingo';
    document.body.classList.toggle('no-recent', !settings.recent);
    document.body.classList.toggle('no-keys', !settings.keys);
    el.recentSub.hidden = !settings.recent;
    sky.setMode(settings.sky && motionOK() ? settings.theme : null);
    syncControls();
  }

  function fillForm() {
    const f = el.form.elements;
    f.theme.value = settings.theme;
    f.gathering.value = settings.gathering;
    f.suspense.checked = settings.suspense;
    f.recent.checked = settings.recent;
    f.recentCount.value = String(settings.recentCount);
    f.sky.checked = settings.sky;
    f.keys.checked = settings.keys;
  }

  el.form.addEventListener('input', (e) => {
    const f = el.form.elements;
    Object.assign(settings, {
      theme: f.theme.value || settings.theme,
      gathering: f.gathering.value.slice(0, 60),
      suspense: f.suspense.checked,
      recent: f.recent.checked,
      recentCount: Number(f.recentCount.value) || 7,
      sky: f.sky.checked,
      keys: f.keys.checked,
    });
    saveSettings();
    if (e.target.name === 'recentCount' || e.target.name === 'recent') renderRecent(null);
    applySettings();
  });

  el.openSettings.addEventListener('click', () => { fillForm(); el.settings.showModal(); });
  el.settings.addEventListener('click', (e) => { if (e.target === el.settings) el.settings.close(); });
  el.confirm.addEventListener('click', (e) => { if (e.target === el.confirm) el.confirm.close('cancel'); });
  el.confirm.addEventListener('close', () => { if (el.confirm.returnValue === 'restart') restart(); el.confirm.returnValue = ''; });

  /* ---------------- Card checker ---------------- */
  const listWords = (items) => items.length < 2 ? items.join('')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
  const ballName = (n) => `${colOf(n)} ${n}`;
  let checkedCard = null;

  function buildPatterns() {
    const frag = document.createDocumentFragment();
    for (const [key, p] of Object.entries(PATTERNS)) {
      const tile = document.createElement('label');
      tile.className = 'pattern-tile';
      const input = document.createElement('input');
      input.type = 'radio'; input.name = 'pattern'; input.value = key;
      const shape = document.createElement('span');
      shape.className = 'pattern-shape';
      shape.setAttribute('aria-hidden', 'true');
      const on = new Set(p.preview || p.sets[0].cells);
      const dim = new Set(p.previewDim || []);
      for (let i = 0; i < 25; i++) {
        const dot = document.createElement('i');
        if (on.has(i)) dot.className = dim.has(i) ? 'on dim' : 'on';
        shape.appendChild(dot);
      }
      const name = document.createElement('span');
      name.className = 'tile-name';
      name.textContent = p.name;
      tile.append(input, shape, name);
      frag.appendChild(tile);
    }
    el.patterns.appendChild(frag);
    el.patterns.addEventListener('change', (e) => {
      if (e.target.name !== 'pattern') return;
      settings.pattern = e.target.value;
      saveSettings();
      if (checkedCard) checkCard(checkedCard, false);
    });
  }

  // Which cells of a card are covered, and how each of the game's shapes stands.
  function judge(card, pattern) {
    const cells = card.flat();
    const marked = cells.map((n, i) => i === 12 || drawn.includes(n));
    const results = PATTERNS[pattern].sets.map((set) => ({
      ...set,
      missing: set.cells.filter((i) => !marked[i]),
    }));
    const wins = results.filter((r) => r.missing.length === 0);
    const closest = results.reduce((a, b) => (b.missing.length < a.missing.length ? b : a));
    return { cells, marked, wins, closest };
  }

  function showEmptyCard(title, text) {
    el.verdict.classList.remove('is-win');
    el.verdict.classList.add('is-empty');
    el.verdictTitle.textContent = title;
    el.verdictText.textContent = text;
    renderCard(Array(25).fill(0), [], new Set(), new Set(), false);
  }

  function checkCard(no, animate = true) {
    const card = CARDS[no];
    el.cardHint.classList.toggle('warn', !card);
    if (!card) {
      checkedCard = null;
      showEmptyCard('No card checked', 'Check the number and try again.');
      el.cardHint.textContent = `There's no card ${no}. The cards go from ${cardNumbers[0]} to ${cardNumbers[cardNumbers.length - 1]}.`;
      el.cardInput.select();
      return;
    }
    checkedCard = no;
    el.cardHint.textContent = `Cards ${cardNumbers[0]} to ${cardNumbers[cardNumbers.length - 1]}. ${drawn.length} ${drawn.length === 1 ? 'ball' : 'balls'} called so far.`;
    const game = PATTERNS[settings.pattern];
    const { cells, marked, wins, closest } = judge(card, settings.pattern);
    const won = wins.length > 0;
    const winCells = new Set(wins.flatMap((w) => w.cells));
    const needed = new Set(won ? [] : closest.missing);

    el.verdict.classList.remove('is-empty');
    el.verdict.classList.toggle('is-win', won);
    if (won) {
      el.verdictTitle.textContent = `Bingo! Card ${no} wins`;
      el.verdictText.textContent = game.sets.length === 1 ? `${game.name} is complete.`
        : wins.length > 2 ? `${game.name}: ${wins.length} lines are complete.`
        : `${game.name}: ${listWords(wins.map((w) => w.label))} ${wins.length === 1 ? 'is' : 'are'} complete.`;
    } else {
      const left = closest.missing.map((i) => ballName(cells[i]));
      el.verdictTitle.textContent = `Card ${no} has not won`;
      el.verdictText.textContent = left.length > 6 ? `${game.name}: still ${left.length} numbers to go.`
        : game.sets.length === 1 ? `${game.name}: still needs ${listWords(left)}.`
        : `${game.name}: closest is ${closest.label}, which still needs ${listWords(left)}.`;
    }
    renderCard(cells, marked, winCells, needed, animate);
    if (animate) el.verdict.scrollIntoView({ block: 'nearest', behavior: motionOK() ? 'smooth' : 'auto' });
  }

  function renderCard(cells, marked, winCells, needed, animate) {
    const frag = document.createDocumentFragment();
    for (const L of LETTERS) {
      const head = document.createElement('span');
      head.className = `mini card-head b-${L}`;
      head.textContent = L;
      head.setAttribute('aria-hidden', 'true');
      frag.appendChild(head);
    }
    cells.forEach((n, i) => {
      const cell = document.createElement('span');
      const col = LETTERS[i % 5];
      cell.className = 'card-cell';
      cell.dataset.col = col;
      cell.setAttribute('role', 'gridcell');
      if (i === 12) {
        cell.classList.add('is-free');
        cell.textContent = 'FREE';
        cell.setAttribute('aria-label', 'Free space');
      } else if (n) {
        cell.textContent = n;
        cell.setAttribute('aria-label', `${col} ${n}, ${marked[i] ? 'called' : 'not called'}`);
      }
      if (marked[i] && i !== 12) cell.classList.add('is-called');
      if (winCells.has(i)) {
        cell.classList.add('is-win');
        if (animate && motionOK()) cell.style.animationDelay = `${[...winCells].indexOf(i) * 45}ms`;
      }
      if (needed.has(i)) cell.classList.add('is-needed');
      frag.appendChild(cell);
    });
    el.cardGrid.replaceChildren(frag);
    el.cardGrid.classList.toggle('animate', animate);
  }

  function openChecker() {
    el.patterns.querySelector(`input[value="${settings.pattern}"]`).checked = true;
    el.cardInput.value = '';
    el.cardHint.classList.remove('warn');
    el.cardHint.textContent = `Cards ${cardNumbers[0]} to ${cardNumbers[cardNumbers.length - 1]}. Type the number printed on the card.`;
    checkedCard = null;
    showEmptyCard('No card checked yet', 'Type the card number and press Check. The card shows up here.');
    el.checker.showModal();
    el.cardInput.focus();
  }

  el.checkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const no = Number(el.cardInput.value.replace(/\D/g, ''));
    if (!no) { el.cardHint.classList.add('warn'); el.cardHint.textContent = 'Type the number printed on the card, like 214.'; el.cardInput.focus(); return; }
    checkCard(no);
    el.cardInput.select();
  });
  el.openChecker.addEventListener('click', openChecker);
  $('close-checker').addEventListener('click', () => el.checker.close());
  $('done-checker').addEventListener('click', () => el.checker.close());
  el.checker.addEventListener('click', (e) => { if (e.target === el.checker) el.checker.close(); });

  /* ---------------- Top bar ---------------- */
  const canFullscreen = !!(root.requestFullscreen || root.webkitRequestFullscreen);
  if (!canFullscreen) el.fullscreen.hidden = true;
  function toggleFullscreen() {
    if (!canFullscreen) return;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (root.requestFullscreen || root.webkitRequestFullscreen).call(root).catch?.(() => {});
  }
  el.fullscreen.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    const on = !!document.fullscreenElement;
    el.fullscreen.querySelector('use').setAttribute('href', on ? '#i-shrink' : '#i-expand');
    el.fullscreen.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen');
  });

  /* ---------------- Buttons and keys ---------------- */
  el.draw.addEventListener('click', draw);
  el.undo.addEventListener('click', undo);
  el.restart.addEventListener('click', askRestart);

  document.addEventListener('keydown', (e) => {
    if (!settings.keys || e.altKey) return;
    if (el.settings.open || el.confirm.open || el.checker.open) return;
    const t = e.target;
    if (t.closest?.('input, select, textarea, [contenteditable="true"]')) return;
    const onButton = t.tagName === 'BUTTON';
    const k = e.key.toLowerCase();

    if ((e.metaKey || e.ctrlKey) && k === 'z') { e.preventDefault(); undo(); return; }
    if (e.metaKey || e.ctrlKey) return;

    if ((k === ' ' || k === 'enter') && !onButton) {
      e.preventDefault();
      el.draw.classList.add('is-pressed');
      setTimeout(() => el.draw.classList.remove('is-pressed'), 140);
      draw();
    } else if (k === 'u' || k === 'backspace') { e.preventDefault(); undo(); }
    else if (k === 'f') toggleFullscreen();
    else if (k === 's' || k === ',') { fillForm(); el.settings.showModal(); }
    else if (k === 'r') askRestart();
    else if (k === 'c') { e.preventDefault(); openChecker(); }
  });

  /* ---------------- Sky: confetti, snow, bubbles, bursts ---------------- */
  const sky = (() => {
    const cv = el.sky;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1, mode = null, ambient = [], bursts = [], raf = 0, last = 0;
    const COLS = { B: '#3cb4ff', I: '#ff5c78', N: '#f3efe8', G: '#3bd98a', O: '#ffab2e' };
    const rnd = (a, b) => a + Math.random() * (b - a);

    // Ambient particles stay off the surfaces people read: the board, the controls and the recent strip.
    const clearTargets = ['.board', '.controls', '.recent-list', '.top-actions'];
    let holes = [];
    function measureHoles() {
      holes = clearTargets.map((sel) => document.querySelector(sel)).filter(Boolean).map((node) => {
        const r = node.getBoundingClientRect();
        const radius = Math.min(parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0, r.height / 2);
        return { x: r.left, y: r.top, w: r.width, h: r.height, radius };
      }).filter((h) => h.w && h.h);
    }

    function resize() {
      measureHoles();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(m, fresh) {
      const y = fresh ? rnd(0, h) : null;
      if (m === 'christmas') return { x: rnd(0, w), y: y ?? -10, r: rnd(1.4, 4.2), vy: rnd(18, 55), sway: rnd(0, 6.28), a: rnd(.45, .95) };
      if (m === 'nye') {
        const c = ['#f6c94c', '#f6c94c', '#ebe6f7', '#ff7ab6', '#7fd1ff'][Math.floor(rnd(0, 5))];
        return { x: rnd(0, w), y: y ?? -14, wd: rnd(5, 10), ht: rnd(8, 15), vy: rnd(24, 52), rot: rnd(0, 6.28), vr: rnd(-2.4, 2.4), sway: rnd(0, 6.28), c, a: rnd(.55, .95) };
      }
      return { x: rnd(0, w), y: y ?? h + 40, r: rnd(6, 34), vy: -rnd(10, 26), sway: rnd(0, 6.28), a: rnd(.06, .16) };
    }

    function setMode(m) {
      if (m === mode) return;
      mode = m;
      const count = m === 'christmas' ? 90 : m === 'nye' ? 60 : m === 'general' ? 26 : 0;
      ambient = Array.from({ length: count }, () => spawn(m, true));
      kick();
    }

    function burst(x, y, colors, count = 22, power = 1) {
      if (!motionOK()) return;
      for (let i = 0; i < count; i++) {
        const ang = rnd(0, Math.PI * 2), sp = rnd(180, 520) * power;
        bursts.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 120 * power, life: 0, ttl: rnd(.7, 1.3), size: rnd(5, 11), rot: rnd(0, 6.28), vr: rnd(-8, 8), c: colors[i % colors.length], shape: i % 3 });
      }
      kick();
    }

    function kick() { if (!raf && (ambient.length || bursts.length)) { last = performance.now(); raf = requestAnimationFrame(frame); } }

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, w, h);
      for (const p of ambient) {
        p.sway += dt * 1.2;
        p.y += p.vy * dt;
        if (mode === 'christmas') {
          p.x += Math.sin(p.sway) * 14 * dt;
          if (p.y > h + 10) Object.assign(p, spawn(mode, false));
          ctx.globalAlpha = p.a; ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        } else if (mode === 'nye') {
          p.x += Math.sin(p.sway) * 18 * dt; p.rot += p.vr * dt;
          if (p.y > h + 20) Object.assign(p, spawn(mode, false));
          ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.scale(1, Math.abs(Math.cos(p.rot * 1.3)) * .9 + .1);
          ctx.fillRect(-p.wd / 2, -p.ht / 2, p.wd, p.ht); ctx.restore();
        } else {
          p.x += Math.sin(p.sway) * 10 * dt;
          if (p.y < -60) Object.assign(p, spawn(mode, false));
          ctx.globalAlpha = p.a; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.stroke();
          ctx.globalAlpha = p.a * .8; ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(p.x - p.r * .35, p.y - p.r * .35, p.r * .18, 0, 6.283); ctx.fill();
        }
      }
      if (ambient.length && holes.length) {
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        ctx.shadowColor = '#000';
        ctx.shadowBlur = 18;
        for (const hole of holes) {
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(hole.x - 4, hole.y - 4, hole.w + 8, hole.h + 8, hole.radius + 4);
          else ctx.rect(hole.x - 4, hole.y - 4, hole.w + 8, hole.h + 8);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
        ctx.globalCompositeOperation = 'source-over';
      }
      bursts = bursts.filter((b) => (b.life += dt) < b.ttl);
      for (const b of bursts) {
        b.vy += 900 * dt; b.vx *= 0.985; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt;
        ctx.globalAlpha = Math.max(0, 1 - (b.life / b.ttl) ** 2);
        ctx.fillStyle = b.c;
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
        if (b.shape === 0) { ctx.beginPath(); ctx.arc(0, 0, b.size / 2, 0, 6.283); ctx.fill(); }
        else if (b.shape === 1) ctx.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2);
        else { star(b.size * .75); }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      if (ambient.length || bursts.length) raf = requestAnimationFrame(frame);
      else { raf = 0; ctx.clearRect(0, 0, w, h); }
    }

    function star(r) {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rr = i % 2 ? r * .45 : r, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fill();
    }

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', measureHoles, { passive: true });
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(measureHoles);
      clearTargets.forEach((sel) => { const node = document.querySelector(sel); if (node) ro.observe(node); });
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else kick();
    });
    resize();
    return { setMode, burst, COLS };
  })();

  function burstAtBall(n) {
    const r = el.ball.getBoundingClientRect();
    sky.burst(r.left + r.width / 2, r.top + r.height / 2, [sky.COLS[colOf(n)], '#ffffff', sky.COLS[colOf(n)]], 20, r.width / 320);
  }

  function celebrate() {
    const colors = Object.values(sky.COLS);
    const r = el.ball.getBoundingClientRect();
    sky.burst(r.left + r.width / 2, r.top + r.height / 2, colors, 80, 1.5);
    setTimeout(() => sky.burst(innerWidth * .2, innerHeight * .4, colors, 50, 1.2), 250);
    setTimeout(() => sky.burst(innerWidth * .8, innerHeight * .4, colors, 50, 1.2), 450);
  }

  reduceMotion.addEventListener?.('change', applySettings);

  /* ---------------- Boot ---------------- */
  buildBoard();
  buildPatterns();
  paintBoard();
  setBall(current() || null);
  renderRecent(null);
  applySettings();
})();
