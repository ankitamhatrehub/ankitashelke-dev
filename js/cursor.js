// The mouse pointer: a small dot, with a ring that follows just behind it.
// The look is in css/cursor.css. Phones do not get it.

if (hasMouse) {
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  document.body.append(ring, dot);

  document.addEventListener("mousemove", () => {
    const place = mouse.x + "px " + mouse.y + "px";
    dot.style.translate = place;
    ring.style.translate = place;
    document.body.classList.add("cursor-on");
  });

  // The dot grows on anything you can click.
  document.addEventListener("mouseover", (event) => {
    const onLink = event.target.closest("a, button, summary, .choice") !== null;
    document.body.classList.toggle("cursor-on-link", onLink);
  });

  // Hide it when the mouse leaves the page.
  document.documentElement.addEventListener("mouseleave", () => {
    document.body.classList.remove("cursor-on");
  });

  // A soft light inside the card that the mouse is on.
  document.querySelectorAll(".app-card, .job-card, .skill-group").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--light-x", event.clientX - box.left + "px");
      card.style.setProperty("--light-y", event.clientY - box.top + "px");
    });
  });
}
