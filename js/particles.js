// Adds small floating dots behind the hero.
// The movement itself is in css/hero.css.

const particleBox = document.getElementById("particles");
const particleCount = 28;

// Gives a random number between min and max.
function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

for (let i = 0; i < particleCount; i++) {
  const dot = document.createElement("span");
  const size = randomBetween(2, 5);

  dot.style.width = size + "px";
  dot.style.height = size + "px";
  dot.style.left = randomBetween(0, 100) + "%";
  dot.style.top = randomBetween(0, 100) + "%";
  dot.style.opacity = randomBetween(0.25, 0.8);

  // A negative delay starts each dot at a different point of its movement.
  dot.style.animationDuration = randomBetween(14, 28) + "s";
  dot.style.animationDelay = -randomBetween(0, 28) + "s";

  particleBox.append(dot);
}
