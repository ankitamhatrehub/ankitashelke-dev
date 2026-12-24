// Small things that all the animations share.

// True when the user turned animations off on their phone or laptop.
const wantsLessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// True when there is a real mouse. Phones do not have one.
const hasMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

// Where the mouse is now. It starts far away from the page.
const mouse = { x: -9999, y: -9999 };

if (hasMouse) {
  document.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  });
}
