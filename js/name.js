// The big name: letters grow when the mouse comes near.
// Without a mouse, a slow wave moves through the letters.

const nameBox = document.getElementById("hero-name");
const letters = [];

// Split the name into words, and each word into letters.
nameBox.textContent = "";
nameBox.setAttribute("aria-label", site.name); // screen readers read the full name

site.name.split(" ").forEach((word) => {
  const wordBox = document.createElement("span");
  wordBox.className = "name-word";
  wordBox.setAttribute("aria-hidden", "true");

  [...word].forEach((character) => {
    const letter = document.createElement("span");
    letter.className = "name-letter";
    letter.textContent = character;
    letter.style.animationDelay = letters.length * 0.05 + "s";
    wordBox.append(letter);
    letters.push({ element: letter, size: 0 });
  });

  nameBox.append(wordBox);
});

function moveLetters(time) {
  const nameIsVisible = window.scrollY < window.innerHeight;

  if (nameIsVisible) {
    // First measure every letter, then change them. This keeps it fast.
    const boxes = letters.map((letter) => letter.element.getBoundingClientRect());

    letters.forEach((letter, index) => {
      const box = boxes[index];
      const distance = Math.hypot(mouse.x - (box.left + box.width / 2), mouse.y - (box.top + box.height / 2));
      const nearMouse = Math.max(0, 1 - distance / 260);
      const wave = 0.6 * Math.max(0, Math.sin(time / 1100 - index * 0.45)) ** 4;

      // Move a small step towards the new size, so it feels smooth.
      const target = Math.max(nearMouse, wave);
      letter.size += (target - letter.size) * 0.1;

      const weight = 560 + 240 * letter.size;
      const width = 100 + 25 * letter.size;
      letter.element.style.fontVariationSettings = `"wght" ${weight.toFixed(0)}, "wdth" ${width.toFixed(1)}`;
    });
  }

  requestAnimationFrame(moveLetters);
}

if (!wantsLessMotion) requestAnimationFrame(moveLetters);
