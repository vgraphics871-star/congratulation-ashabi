(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // A few gentle ambient sparkles on the welcome page.
  const sparkleField = document.querySelector('.sparkle-field');
  if (sparkleField && !reducedMotion) {
    for (let i = 0; i < 18; i++) {
      const dot = document.createElement('i');
      dot.className = 'ambient-sparkle';
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.animationDelay = `${Math.random() * 5}s`;
      sparkleField.appendChild(dot);
    }
  }

  // Confetti celebration on the final page. Uses canvas for smooth, lightweight rendering.
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas || reducedMotion) return;
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, pieces = [], frame = 0;
  const colors = ['#f2d27d', '#ffffff', '#7ed6a5', '#f19c87', '#b6d9ff', '#f6e7b4'];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function makePiece(fromTop = false) {
    return {
      x: Math.random() * width,
      y: fromTop ? -Math.random() * height : Math.random() * height,
      w: 4 + Math.random() * 5,
      h: 7 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 1.1 + Math.random() * 2.1,
      drift: (Math.random() - .5) * 1.2,
      spin: Math.random() * Math.PI,
      spinSpeed: (Math.random() - .5) * .12
    };
  }
  function init() {
    resize();
    pieces = Array.from({ length: Math.min(115, Math.floor(width / 7)) }, () => makePiece(true));
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    pieces.forEach((p) => {
      p.y += p.speed;
      p.x += p.drift + Math.sin(p.y * .012) * .35;
      p.spin += p.spinSpeed;
      if (p.y > height + 20) Object.assign(p, makePiece(true));
      if (p.x < -15) p.x = width + 10;
      if (p.x > width + 15) p.x = -10;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.spin);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = .85;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame = requestAnimationFrame(draw);
  }
  init();
  draw();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else draw();
  });
})();
