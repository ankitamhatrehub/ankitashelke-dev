// Makes one panel for each skill group in data.js.
// makeElement() comes from js/work.js.

const skillGroups = document.getElementById("skill-groups");

// Small line drawings. The name must match "icon" in data.js.
const icons = {
  phone: "M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5zM10.5 18.5h3",
  server: "M4 4h16v6.5H4zM4 13.5h16V20H4zM7.5 7.25h.01M7.5 16.75h.01M11 7.25h5.5M11 16.75h5.5",
  spark: "M11 4l1.9 5.1L18 11l-5.1 1.9L11 18l-1.9-5.1L4 11l5.1-1.9zM18.5 15.5v5M16 18h5",
  rocket: "M12 2.5c3.2 2.4 4.5 5.6 4.5 9l-2 4.5h-5l-2-4.5c0-3.4 1.3-6.6 4.5-9zM12 9.5h.01M7.5 12L5 15v3.5l4-2M16.5 12l2.5 3v3.5l-4-2M12 18.5v3",
};

function makeIcon(name) {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  line.setAttribute("d", icons[name]);
  icon.append(line);
  return icon;
}

site.skills.forEach((skill) => {
  const title = makeElement("div", "skill-title");
  if (icons[skill.icon]) title.append(makeIcon(skill.icon));
  title.append(makeElement("h3", "", skill.group));

  const list = document.createElement("ul");
  skill.items.forEach((item) => list.append(makeElement("li", "", item)));

  const group = makeElement("div", "skill-group");
  group.append(title, list);
  skillGroups.append(group);
});
