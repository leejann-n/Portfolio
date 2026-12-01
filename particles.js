/* 배경: 떠다니는 점과 점을 잇는 선 */
(() => {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const LINK_DIST = 130;   // 점끼리 선이 연결되는 거리
  const MOUSE_DIST = 170;  // 마우스와 선이 연결되는 거리
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = { x: null, y: null };

  let width = 0;
  let height = 0;
  let dots = [];
  let frameId = null;

  const random = (min, max) => min + Math.random() * (max - min);

  function createDot() {
    return {
      x: random(0, width),
      y: random(0, height),
      vx: random(-0.28, 0.28),
      vy: random(-0.28, 0.28),
      r: random(1, 2.6),
      phase: random(0, Math.PI * 2), // 반짝임 시작 위치
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const oldWidth = width;
    const oldHeight = height;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 화면 크기에 맞춰 점 개수 조절
    const count = Math.min(120, Math.round((width * height) / 12000));
    dots.forEach((d) => {
      d.x *= width / (oldWidth || width);
      d.y *= height / (oldHeight || height);
    });
    while (dots.length < count) dots.push(createDot());
    dots.length = count;
  }

  function line(a, b, dist, max, strength) {
    ctx.strokeStyle = `rgba(130, 155, 200, ${(1 - dist / max) * strength})`;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;

    for (let i = 0; i < dots.length; i++) {
      const a = dots[i];
      for (let j = i + 1; j < dots.length; j++) {
        const dist = Math.hypot(a.x - dots[j].x, a.y - dots[j].y);
        if (dist < LINK_DIST) line(a, dots[j], dist, LINK_DIST, 0.12);
      }
      if (mouse.x !== null) {
        const dist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dist < MOUSE_DIST) line(a, mouse, dist, MOUSE_DIST, 0.22);
      }

      const twinkle = 0.24 + 0.14 * Math.sin(time / 700 + a.phase);
      ctx.fillStyle = `rgba(110, 145, 210, ${twinkle})`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function animate(time) {
    for (const d of dots) {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > width) d.vx *= -1;
      if (d.y < 0 || d.y > height) d.vy *= -1;
      d.x = Math.max(0, Math.min(width, d.x));
      d.y = Math.max(0, Math.min(height, d.y));
    }
    draw(time);
    frameId = requestAnimationFrame(animate);
  }

  // '동작 줄이기' 설정 시에는 정지 화면만 표시
  function start() {
    cancelAnimationFrame(frameId);
    if (reduceMotion.matches) draw(0);
    else frameId = requestAnimationFrame(animate);
  }

  window.addEventListener("resize", () => {
    resize();
    if (reduceMotion.matches) draw(0);
  });
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduceMotion.matches) return;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  document.documentElement.addEventListener("pointerleave", () => {
    mouse.x = mouse.y = null;
  });
  reduceMotion.addEventListener("change", start);

  resize();
  start();
})();
