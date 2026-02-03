const heart = document.getElementById("heart");
const start = document.getElementById("start");
const container = document.getElementById("container");
const textBox = document.getElementById("text");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

/* FORCE canvas size */
function resize() {
  canvas.width = window.innerWidth * 0.55;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const lines = [
  "Hey ❤️",
  "",
  "I just wanted to say…",
  "",
  "You make everything better.",
  "",
  "This is for you."
];

let l = 0, c = 0;

function type() {
  if (l >= lines.length) return;
  if (c < lines[l].length) {
    textBox.innerHTML += lines[l][c++];
    setTimeout(type, 60);
  } else {
    textBox.innerHTML += "\n";
    l++; c = 0;
    setTimeout(type, 400);
  }
}

/* HEART TREE */
const hearts = [];

function drawHeart(x, y, s, col) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-1, -1, -2, 1, 0, 2);
  ctx.bezierCurveTo(2, 1, 1, -1, 0, 0);
  ctx.fillStyle = col;
  ctx.fill();
  ctx.restore();
}

function animateTree() {
  if (hearts.length < 450) {
    hearts.push({
      x: canvas.width / 2 + Math.sin(hearts.length / 20) * 80,
      y: canvas.height - hearts.length * 2,
      s: Math.random() * 3 + 2,
      c: `hsl(${Math.random() * 360},80%,70%)`
    });
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach(h => drawHeart(h.x, h.y, h.s, h.c));
  requestAnimationFrame(animateTree);
}

/* CLICK */
heart.onclick = () => {
  start.style.display = "none";
  container.style.display = "block";
  type();
  animateTree();
};
