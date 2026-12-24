// Fades cards, skill groups, services, reviews and contact in, once, when the user scrolls to it.

if (!wantsLessMotion) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("fade");
      entry.target.classList.remove("waiting");
      watcher.unobserve(entry.target);
    });
  });

  document.querySelectorAll(".app-card, .job-card, .skill-group, #service-list li, .review, #contact-card").forEach((element) => {
    element.classList.add("waiting");
    watcher.observe(element);
  });
}
