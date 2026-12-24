// Makes one card with a short video for each service in data.js.
// A click goes to the form and picks that service there (see js/form.js).
// makeElement() comes from js/work.js.

document.getElementById("services-note").textContent = site.servicesNote;
const serviceList = document.getElementById("service-list");

// Plays a video only while it is on the screen, so the page stays fast.
const playWhenSeen = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.play().catch(() => {}); // not allowed to play: the picture stays
    else target.pause();
  });
});

site.services.forEach((service) => {
  const video = document.createElement("video");
  video.src = service.video;
  video.poster = service.image; // shows until the video plays
  video.width = 800;
  video.height = 520;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "none";
  video.ariaHidden = "true"; // only decoration: the name and the line say it all
  if (!wantsLessMotion) playWhenSeen.observe(video);

  const picture = makeElement("div", "service-picture");
  picture.append(video);

  const link = makeElement("a", "service");
  link.href = "#contact";
  link.append(
    picture,
    makeElement("h3", "", service.name),
    makeElement("p", "", service.line),
    makeElement("span", "service-ask", "Ask for this")
  );
  link.addEventListener("click", () => pickService(service.name));

  const item = document.createElement("li");
  item.append(link);
  serviceList.append(item);
});
