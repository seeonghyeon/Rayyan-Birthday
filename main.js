(() => {
  const $ = id => document.getElementById(id);
  const scene = $('cake'), candle = $('candle'), wishBtn = $('wishBtn'),
    line = $('line'), hint = $('hint'), musicBtn = $('music'), page2 = $('wish');
  let state = 'idle', musicChosen = false;

  history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  document.body.classList.add('locked');

  function setMusic(on) {
    const playing = on ? Music.start() : (Music.stop(), false);
    musicBtn.setAttribute('aria-pressed', playing);
    musicBtn.setAttribute('aria-label', playing ? 'Matikan musik' : 'Nyalakan musik');
  }
  musicBtn.addEventListener('click', () => { musicChosen = true; setMusic(!Music.isPlaying()); });

  function say(text) {
    line.style.opacity = 0;
    setTimeout(() => { line.textContent = text; line.style.opacity = 1; }, 600);
  }

  wishBtn.addEventListener('click', () => {
    if (state !== 'idle') return;
    state = 'wishing';
    if (!musicChosen) setMusic(true);
    wishBtn.style.opacity = 0;
    say('A little wish, a little magic...');
    setTimeout(() => {
      wishBtn.hidden = true;
      state = 'ready';
      scene.classList.add('ready');
      hint.textContent = 'Sekarang, ketuk lilinnya untuk meniup apinya.';
      hint.hidden = false;
      candle.setAttribute('role', 'button');
      candle.setAttribute('tabindex', '0');
      candle.setAttribute('aria-label', 'Tiup lilin');
      candle.removeAttribute('aria-disabled');
    }, 1800);
  });

  function add(tag, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    $('fx').appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  function blow() {
    if (state !== 'ready') return;
    state = 'done';
    scene.classList.replace('ready', 'out');
    candle.removeAttribute('tabindex');
    candle.setAttribute('aria-disabled', 'true');
    hint.hidden = true;
    [0, .5, 1].forEach(d => add('path', { class: 'smoke', style: `animation-delay:${d}s`,
      d: 'M300 190c-14-18 16-28 0-48s10-30 2-46' }));
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2, r = 40 + Math.random() * 55;
      add('circle', { class: 'spark', cx: 300, cy: 175, r: 2 + Math.random() * 3,
        style: `--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px` });
    }
    say('Your wish is now somewhere in the universe. ♡');
    setTimeout(() => {
      page2.hidden = false;
      document.body.classList.remove('locked');
      observe();
      hint.textContent = 'Gulir ke bawah ↓';
      hint.hidden = false;
    }, 2000);
  }
  candle.addEventListener('click', blow);
  candle.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); blow(); }
  });

  // Pecah teks per kata; tanda baca tetap menempel
  const words = [];
  document.querySelectorAll('.reveal').forEach(p => {
    const parts = p.textContent.trim().split(' ');
    p.textContent = '';
    parts.forEach(w => {
      const span = document.createElement('span');
      span.textContent = w;
      p.append(span, ' ');
      words.push(span);
    });
  });
  function reveal() {
    words.forEach((w, i) => setTimeout(() => w.classList.add('on'), 400 + i * 190));
  }
  function observe() {
    if (!('IntersectionObserver' in window)) return reveal();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); reveal(); }
    }, { threshold: .35 });
    io.observe(page2);
  }
})();
