const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

window.addEventListener("resize", () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
});

const palette = [
  "#7DF9FF",
  "#4D9FFF",
  "#8A2BE2",
  "#C77DFF",
  "#FF4FD8"
];

let particles = [];
let mouse = { x: null, y: null };

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = Math.random() * 2 + 1.5;
    this.color = palette[Math.floor(Math.random() * palette.length)];
    this.life = 140;

    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 2.5 + 0.5;

    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
  }

  update() {
    if (mouse.x) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      this.vx += dx * 0.0003;
      this.vy += dy * 0.0003;
    }

    this.x += this.vx;
    this.y += this.vy;

    this.vx *= 0.985;
    this.vy *= 0.985;

    this.life--;
  }

  draw() {
    ctx.save();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 18;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function spawnBurst(x, y) {
  for (let i = 0; i < 60; i++) {
    particles.push(new Particle(x, y));
  }
}

canvas.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

canvas.addEventListener("click", (e) => {
  spawnBurst(e.clientX, e.clientY);
});

function animate() {
  ctx.fillStyle = "rgba(5, 5, 25, 0.18)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.update();
    p.draw();
    if (p.life <= 0) particles.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

animate();
