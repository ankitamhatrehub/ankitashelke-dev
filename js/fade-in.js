// Fades cards, skill groups and reviews in, once, when the user scrolls to it.

const wantsLessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!wantsLessMotion) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("fade");
      entry.target.classList.remove("waiting");
      watcher.unobserve(entry.target);
    });
  });

  document.querySelectorAll(".app-card, .job-card, .skill-group, .review").forEach((element) => {
    element.classList.add("waiting");
    watcher.observe(element);
  });
}
