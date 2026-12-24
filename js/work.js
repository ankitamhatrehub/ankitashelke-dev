// Makes one card for each app in data.js.

const cardList = document.getElementById("app-cards");

// Small helper: makes an element with a class and some text.
function makeElement(tag, className, text = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// Left side of the card: screenshots, or the first letter of the app.
function makePicture(app) {
  const picture = makeElement("div", "app-picture");

  app.images.forEach((path) => {
    const image = document.createElement("img");
    image.loading = "lazy"; // load only when the user scrolls near it
    image.src = path;
    image.alt = "Screenshot of the " + app.name + " app";
    picture.append(image);
  });

  if (app.images.length === 0) {
    const letter = makeElement("span", "app-letter", app.name[0]);
    letter.setAttribute("aria-hidden", "true");
    picture.append(letter);
  }

  return picture;
}

// Right side of the card: name, text, tags and store buttons.
function makeText(app) {
  const text = makeElement("div", "app-text");
  text.append(
    makeElement("h3", "", app.name),
    makeElement("p", "app-line", app.line),
    makeElement("p", "app-built", app.built)
  );

  const tags = makeElement("ul", "app-tags");
  app.tags.forEach((tag) => tags.append(makeElement("li", "", tag)));
  text.append(tags);

  if (app.status) text.append(makeElement("p", "app-status", app.status));

  // No links means no buttons.
  if (app.links.length > 0) {
    const links = makeElement("div", "app-links");
    app.links.forEach((item) => {
      const button = makeElement("a", "button", item.label);
      button.href = item.url;
      button.target = "_blank"; // open in a new tab
      button.rel = "noopener";
      button.setAttribute("aria-label", app.name + ": " + item.label + " (opens in a new tab)");
      links.append(button);
    });
    text.append(links);
  }

  return text;
}

site.apps.forEach((app) => {
  const card = makeElement("article", "app-card");
  card.append(makePicture(app), makeText(app));
  cardList.append(card);
});
