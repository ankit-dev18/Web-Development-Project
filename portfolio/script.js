// Button message
document.getElementById('hello').onclick = () => {
  document.getElementById('msg').textContent = 'Hello! Thanks for visiting my portfolio.';
};

// Typing animation
const words = ['B.Tech CSE student', 'Web developer in progress', 'Video editor and designer'];
let w = 0, i = 0, step = 1;
function type() {
  document.getElementById('type').textContent = words[w].slice(0, i);
  if (i === words[w].length) step = -1;
  if (i === 0 && step === -1) { step = 1; w = (w + 1) % words.length; }
  i += step;
  setTimeout(type, i > words[w].length - 1 ? 1200 : 80);
}
type();

// Moving constellation background
const c = document.getElementById('stars'), g = c.getContext('2d');
function size() { c.width = innerWidth; c.height = innerHeight; }
size(); onresize = size;
const dots = Array.from({ length: 60 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, dx: Math.random() - 0.5, dy: Math.random() - 0.5 }));
function draw() {
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = '#3ee6d0';
  dots.forEach((d, n) => {
    d.x = (d.x + d.dx + c.width) % c.width;
    d.y = (d.y + d.dy + c.height) % c.height;
    g.fillRect(d.x, d.y, 2, 2);
    dots.slice(n + 1).forEach(e => {
      if (Math.hypot(d.x - e.x, d.y - e.y) < 100) {
        g.strokeStyle = '#8b7cff55';
        g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(e.x, e.y); g.stroke();
      }
    });
  });
  requestAnimationFrame(draw);
}
draw();
