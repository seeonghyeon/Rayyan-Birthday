(() => {
  const rand = (a, b) => a + Math.random() * (b - a);
  const colors = ['#fff', '#ffe49a', '#ffc1d6'];
  document.querySelectorAll('.stars').forEach(box => {
    for (let i = 0; i < Number(box.dataset.count); i++) {
      const s = document.createElement('span');
      s.textContent = i % 6 === 0 ? '✦' : i % 5 === 0 ? '+' : '•';
      s.style.cssText = `left:${rand(2, 97)}%;top:${rand(1, 96)}%;color:${colors[i % 3]};font-size:${rand(7, 17)}px;animation-delay:-${rand(0, 4)}s`;
      box.appendChild(s);
    }
  });
  const layer = document.getElementById('shooting');
  (function shoot() {
    setTimeout(() => {
      if (!document.hidden && window.scrollY < window.innerHeight / 2) {
        const s = document.createElement('i');
        s.style.left = rand(-5, 70) + '%';
        s.style.top = rand(3, 35) + '%';
        s.addEventListener('animationend', () => s.remove());
        layer.appendChild(s);
      }
      shoot();
    }, rand(2500, 7000));
  })();
})();
