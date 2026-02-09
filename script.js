const canvas = document.getElementById('heart-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createHeart() {
  return {
    x: Math.random() * canvas.width,
    y: -20,
    size: Math.random() * 20 + 10,
    speed: Math.random() * 1 + 0.5,
    opacity: Math.random()
  };
}

function drawHeart(h) {
  ctx.beginPath();
  ctx.moveTo(h.x, h.y);
  ctx.bezierCurveTo(h.x + h.size / 2, h.y - h.size / 2, h.x + h.size * 1.5, h.y + h.size / 3, h.x, h.y + h.size);
  ctx.bezierCurveTo(h.x - h.size * 1.5, h.y + h.size / 3, h.x - h.size / 2, h.y - h.size / 2, h.x, h.y);
  ctx.fillStyle = `rgba(255, 0, 100, ${h.opacity})`;
  ctx.fill();
}

let hearts = [];
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (Math.random() < 0.05) hearts.push(createHeart());
  hearts.forEach((h, i) => {
    h.y += h.speed;
    drawHeart(h);
    if (h.y > canvas.height) hearts.splice(i, 1);
  });
  requestAnimationFrame(animate);
}
animate();

function playMusic() {
  const audio = document.getElementById("bg-music");
  audio.play();
}
