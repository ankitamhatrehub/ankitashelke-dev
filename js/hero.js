// Fills the menu and the hero with the text from data.js.

document.getElementById("hero-name").textContent = site.name;
document.getElementById("hero-line").textContent = site.line;

// Menu: one numbered link for each section.
const menuList = document.getElementById("menu-list");

site.menu.forEach((item, index) => {
  const link = document.createElement("a");
  link.href = "#" + item.id;
  link.textContent = item.label;

  const number = document.createElement("span");
  number.className = "menu-number";
  number.textContent = index + 1;
  link.prepend(number);

  const row = document.createElement("li");
  row.append(link);
  menuList.append(row);
});

// Show the resume button only when data.js has a file name.
if (site.resume) {
  const resumeButton = document.getElementById("resume-button");
  resumeButton.href = site.resume;
  resumeButton.hidden = false;
}
