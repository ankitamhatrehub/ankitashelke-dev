// Fills the contact section with the text from data.js.
// makeElement() comes from js/work.js.

document.getElementById("contact-heading").textContent = site.contact.heading;

const emailLink = document.getElementById("contact-email");
emailLink.textContent = site.contact.email;
emailLink.href = "mailto:" + site.contact.email;

// Copy button: puts the email on the clipboard and says so for 2 seconds.
const copyButton = document.getElementById("copy-email");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(site.contact.email);
    copyButton.textContent = "Copied";
  } catch {
    copyButton.textContent = "Could not copy";
  }
  setTimeout(() => (copyButton.textContent = "Copy email"), 2000);
});

site.contact.links.forEach((item) => {
  const button = makeElement("a", "button", item.label);
  button.href = item.url;
  button.target = "_blank"; // open in a new tab
  button.rel = "noopener";
  button.setAttribute("aria-label", item.label + " (opens in a new tab)");
  document.getElementById("contact-links").append(button);
});
