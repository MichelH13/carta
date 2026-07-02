(() => {
  const envelope = document.getElementById('envelope');
  const envelopeWrap = document.getElementById('envelopeWrap');
  const sealBtn = document.getElementById('sealBtn');
  const letterWrap = document.getElementById('letterWrap');
  const replayBtn = document.getElementById('replayBtn');

  function openLetter(){
    envelope.classList.add('open');
    setTimeout(() => {
      envelopeWrap.classList.add('hidden');
      letterWrap.classList.add('visible');
      letterWrap.setAttribute('aria-hidden', 'false');
    }, 650);
  }

  function closeLetter(){
    letterWrap.classList.remove('visible');
    letterWrap.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      envelope.classList.remove('open');
      envelopeWrap.classList.remove('hidden');
    }, 400);
  }

  sealBtn.addEventListener('click', openLetter);
  replayBtn.addEventListener('click', closeLetter);

  /* ================= Floating hearts background ================= */
  const canvas = document.getElementById('hearts-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, hearts = [];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function drawHeart(x, y, size, alpha, hue){
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 24, size / 24);
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(0, 2, -6, -6, -12, -2);
    ctx.bezierCurveTo(-18, 2, -14, 10, 0, 20);
    ctx.bezierCurveTo(14, 10, 18, 2, 12, -2);
    ctx.bezierCurveTo(6, -6, 0, 2, 0, 6);
    ctx.closePath();
    ctx.fillStyle = `hsla(${hue}, 70%, 78%, ${alpha})`;
    ctx.fill();
    ctx.restore();
  }

  function spawnHeart(){
    return {
      x: Math.random() * w,
      y: h + 40,
      size: 10 + Math.random() * 22,
      speed: 0.4 + Math.random() * 1.1,
      drift: (Math.random() - 0.5) * 0.6,
      wobble: Math.random() * Math.PI * 2,
      alpha: 0.15 + Math.random() * 0.35,
      hue: 330 + Math.random() * 25
    };
  }

  const HEART_COUNT = reduceMotion ? 0 : (window.innerWidth < 600 ? 16 : 26);
  for (let i = 0; i < HEART_COUNT; i++){
    const heart = spawnHeart();
    heart.y = Math.random() * h;
    hearts.push(heart);
  }

  function tick(){
    ctx.clearRect(0, 0, w, h);
    hearts.forEach(heart => {
      heart.y -= heart.speed;
      heart.wobble += 0.02;
      heart.x += Math.sin(heart.wobble) * heart.drift;
      drawHeart(heart.x, heart.y, heart.size, heart.alpha, heart.hue);
      if (heart.y < -40){
        Object.assign(heart, spawnHeart());
      }
    });
    if (!reduceMotion){
      requestAnimationFrame(tick);
    }
  }
  if (!reduceMotion){
    requestAnimationFrame(tick);
  }

  /* Burst of hearts when the letter opens */
  function burst(){
    if (reduceMotion) return;
    for (let i = 0; i < 14; i++){
      const heart = spawnHeart();
      heart.x = w / 2 + (Math.random() - 0.5) * 200;
      heart.y = h * 0.55;
      heart.speed = 1.5 + Math.random() * 2;
      heart.alpha = 0.5 + Math.random() * 0.4;
      hearts.push(heart);
    }
    // trim to avoid unbounded growth
    if (hearts.length > 80){
      hearts = hearts.slice(hearts.length - 60);
    }
  }
  sealBtn.addEventListener('click', burst);
})();
