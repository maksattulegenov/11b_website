const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let flakes = [];

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const targetCount = Math.min(150, Math.floor((width * height) / 9000));
  flakes = Array.from({ length: targetCount }, createFlake);
}

function createFlake(randomY = true) {
  const depth = Math.random();
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20,
    r: 0.7 + depth * 2.8,
    speed: 0.35 + depth * 1.25,
    drift: -0.25 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.35 + depth * 0.55
  };
}

function draw(time) {
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < flakes.length; i++) {
    const flake = flakes[i];
    flake.y += flake.speed;
    flake.x += flake.drift + Math.sin(time * 0.001 + flake.phase) * 0.18;

    if (flake.y > height + 20 || flake.x > width + 20 || flake.x < -20) {
      flakes[i] = createFlake(false);
    }

    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
    ctx.fill();
  }

  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
requestAnimationFrame(draw);
