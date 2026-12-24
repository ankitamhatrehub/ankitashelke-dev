// Makes one small list for each skill group in data.js.
// makeElement() comes from js/work.js.

const skillGroups = document.getElementById("skill-groups");

site.skills.forEach((skill) => {
  const list = document.createElement("ul");
  skill.items.forEach((item) => list.append(makeElement("li", "", item)));

  const group = makeElement("div", "skill-group");
  group.append(makeElement("h3", "", skill.group), list);
  skillGroups.append(group);
});
