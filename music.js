// Happy Birthday (domain publik), piano lembut sintetis dengan Web Audio API
window.Music = (() => {
  let ctx, master, timer, playing = false;
  const BEAT = 0.82;
  const melody = [ // [nada MIDI, ketukan]
    [67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],
    [67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],
    [67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,2],
    [77,.75],[77,.25],[76,1],[72,1],[74,1],[72,3]
  ];
  const bass = [[1,48],[4,43],[7,43],[10,48],[13,48],[16,41],[19,48],[22,43],[23,48]]; // [ketukan, nada]

  function note(midi, at, length, volume) {
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    [[1, 1], [2, .25], [3, .08]].forEach(([h, v]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f * h;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(volume * v, at + .02);
      g.gain.exponentialRampToValueAtTime(0.0001, at + length + 1.2);
      o.connect(g).connect(master);
      o.start(at);
      o.stop(at + length + 1.3);
    });
  }
  function loop() {
    const start = ctx.currentTime + .1;
    let t = 0;
    melody.forEach(([m, b]) => { note(m, start + t * BEAT, b * BEAT, .18); t += b; });
    bass.forEach(([b, m]) => [m, m + 7, m + 12].forEach((n, i) =>
      note(n, start + (b + i * .25) * BEAT, 2 * BEAT, .05)));
    timer = setTimeout(loop, (t + 3) * BEAT * 1000);
  }
  function start() {
    if (playing) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    ctx.resume();
    master = ctx.createGain();
    master.gain.value = .55;
    const delay = ctx.createDelay(), echo = ctx.createGain();
    delay.delayTime.value = .33;
    echo.gain.value = .28;
    master.connect(ctx.destination);
    master.connect(delay).connect(echo).connect(delay);
    echo.connect(ctx.destination);
    playing = true;
    loop();
    return true;
  }
  function stop() {
    if (!playing) return;
    clearTimeout(timer);
    ctx.close();
    playing = false;
  }
  document.addEventListener('visibilitychange', () => {
    if (playing) document.hidden ? ctx.suspend() : ctx.resume();
  });
  return { start, stop, isPlaying: () => playing };
})();
