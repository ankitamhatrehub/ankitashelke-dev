// Soft flowing lines behind the hero, with small lights moving along them.
// The lines bend away from the mouse.

const canvas = document.getElementById("waves");
const pen = canvas.getContext("2d");
const lineCount = 16;
const softMouse = { x: -9999, y: -9999 }; // follows the mouse slowly

// Each light has a line, a speed and a starting place.
const lights = [];
for (let i = 0; i < 14; i++) {
  lights.push({ line: (i * 5) % lineCount, speed: 0.012 + (i % 5) * 0.004, start: i / 14 });
}

// Make the canvas as big as the hero, and sharp on good screens.
function resizeCanvas() {
  const sharpness = Math.min(window.devicePixelRatio, 2);
  canvas.width = canvas.clientWidth * sharpness;
  canvas.height = canvas.clientHeight * sharpness;
  pen.setTransform(sharpness, 0, 0, sharpness, 0, 0);
}

// How high a line is at one point.
function lineHeight(line, x, seconds) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const across = x / width;
  const spread = 0.35 + across * 0.9; // the lines open up on the right side

  let y = height * 0.62 + (line - lineCount / 2) * height * 0.035 * spread;
  y += Math.sin(across * 5 + seconds * 0.35 + line * 0.13) * height * 0.09;
  y += Math.sin(across * 9 - seconds * 0.25 + line * 0.22) * height * 0.035;

  // Push the line away from the mouse.
  const sideways = (x - softMouse.x) / 150;
  const updown = (y - softMouse.y) / 110;
  return y + updown * Math.exp(-sideways * sideways - updown * updown) * 80;
}

function drawWaves(time) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const seconds = time / 1000;
  pen.clearRect(0, 0, width, height);

  // Lines: almost hidden on the left, so the text stays easy to read.
  const colour = pen.createLinearGradient(0, 0, width, 0);
  colour.addColorStop(0, "#a678c410");
  colour.addColorStop(0.55, "#b98ad666");
  colour.addColorStop(1, "#e2b56a80");
  pen.strokeStyle = colour;
  pen.lineWidth = 1;

  for (let line = 0; line < lineCount; line++) {
    pen.beginPath();
    for (let x = 0; x <= width + 12; x += 12) pen.lineTo(x, lineHeight(line, x, seconds));
    pen.stroke();
  }

  // Lights
  lights.forEach((light) => {
    const across = (light.start + seconds * light.speed) % 1;
    const x = across * width;
    pen.globalAlpha = Math.sin(across * Math.PI) * 0.8; // fade in and out at the ends
    pen.fillStyle = "#f6e3bf";
    pen.beginPath();
    pen.arc(x, lineHeight(light.line, x, seconds), 1.8, 0, Math.PI * 2);
    pen.fill();
  });
  pen.globalAlpha = 1;
}

function moveWaves(time) {
  const heroIsVisible = window.scrollY < canvas.clientHeight;
  if (heroIsVisible) {
    softMouse.x += (mouse.x - softMouse.x) * 0.08;
    softMouse.y += (mouse.y + window.scrollY - softMouse.y) * 0.08;
    drawWaves(time);
  }
  requestAnimationFrame(moveWaves);
}

resizeCanvas();
window.addEventListener("resize", () => {
  resizeCanvas();
  if (wantsLessMotion) drawWaves(0);
});

// With animations off, draw the lines once and leave them still.
if (wantsLessMotion) drawWaves(0);
else requestAnimationFrame(moveWaves);
