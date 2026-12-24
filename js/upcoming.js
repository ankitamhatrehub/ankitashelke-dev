// Shows the apps that are coming soon, from data.js.
// makeElement() comes from js/work.js.

if (site.upcoming.length > 0) {
  document.getElementById("upcoming-note").textContent = site.upcomingNote;

  site.upcoming.forEach((app) => {
    const row = document.createElement("li");
    row.append(makeElement("strong", "", app.name), app.line);
    document.getElementById("upcoming-list").append(row);
  });

  document.getElementById("upcoming").hidden = false;
}
