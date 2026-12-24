// Makes one row for each service in data.js.
// A click goes to the form and picks that service there (see js/form.js).
// makeElement() comes from js/work.js.

document.getElementById("services-note").textContent = site.servicesNote;
const serviceList = document.getElementById("service-list");

site.services.forEach((service) => {
  const link = makeElement("a", "service");
  link.href = "#contact";
  link.append(
    makeElement("h3", "", service.name),
    makeElement("p", "", service.line),
    makeElement("span", "service-ask", "Ask for this")
  );
  link.addEventListener("click", () => pickService(service.name));

  const row = document.createElement("li");
  row.append(link);
  serviceList.append(row);
});
