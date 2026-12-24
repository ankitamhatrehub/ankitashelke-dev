// Makes one open/close card for each job in data.js.
// makeElement() comes from js/work.js.

const jobList = document.getElementById("job-cards");

// The company name. It is a link only when data.js has a website.
function makeCompanyName(job) {
  const heading = makeElement("h3", "job-company");

  if (job.website) {
    const link = makeElement("a", "", job.company);
    link.href = job.website;
    link.target = "_blank"; // open in a new tab
    link.rel = "noopener";
    link.setAttribute("aria-label", job.company + " website (opens in a new tab)");
    heading.append(link);
  } else {
    heading.textContent = job.company;
  }

  return heading;
}

// <details> and <summary> give us open/close without any extra code.
function makeJobDetails(job) {
  const summary = document.createElement("summary");
  summary.textContent = job.role;

  const points = makeElement("ul", "job-points");
  job.points.forEach((point) => points.append(makeElement("li", "", point)));

  const details = document.createElement("details");
  details.append(summary, points);
  return details;
}

site.jobs.forEach((job, index) => {
  const details = makeJobDetails(job);
  details.open = index === 0; // only the newest job starts open

  const head = makeElement("div", "job-head");
  head.append(makeCompanyName(job), makeElement("p", "job-dates", job.dates));

  const card = makeElement("article", "job-card");
  card.append(head, details);
  jobList.append(card);
});

// Education
if (site.education.length > 0) {
  site.education.forEach((item) => {
    const row = document.createElement("li");
    row.append(makeElement("strong", "", item.degree), item.place);
    document.getElementById("education-list").append(row);
  });
  document.getElementById("education").hidden = false;
}
