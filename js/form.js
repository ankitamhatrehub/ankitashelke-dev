// The contact form.
// With a formUrl in data.js, the message is sent to my email by a form service.
// Without it, the visitor's own email app opens with the message ready.
// makeElement() comes from js/work.js.

const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const sendButton = document.getElementById("form-send");
const choiceBox = document.getElementById("form-services");

// One choice for each service. More than one can be picked.
site.services.forEach((service) => {
  const box = document.createElement("input");
  box.type = "checkbox";
  box.name = "service";
  box.value = service.name;

  const choice = makeElement("label", "choice");
  choice.append(box, makeElement("span", "", service.name));
  choiceBox.append(choice);
});

// js/services.js uses this when someone clicks a service.
function pickService(name) {
  choiceBox.querySelectorAll("input").forEach((box) => {
    if (box.value === name) box.checked = true;
  });
}

// Reads what the visitor wrote.
function readForm() {
  const data = new FormData(form);
  return {
    name: data.get("name").trim(),
    email: data.get("email").trim(),
    services: data.getAll("service").join(", ") || "Not picked",
    message: data.get("message").trim(),
  };
}

function openEmailApp(answers) {
  const subject = "Project enquiry from " + answers.name;
  const body = `${answers.message}\n\nNeeds: ${answers.services}\nName: ${answers.name}\nEmail: ${answers.email}`;
  location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function sendToService(answers) {
  const response = await fetch(site.contact.formUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    // _subject is the title of the email that I get. _url tells FormSubmit which form this is.
    body: JSON.stringify({
      ...answers,
      _subject: "Project enquiry from " + answers.name,
      _url: site.contact.formPage,
    }),
  });
  const result = await response.json();
  if (!response.ok || String(result.success) === "false") throw new Error("The form was not sent");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (form.elements.trap.value) return; // only spam robots fill this hidden box

  const answers = readForm();

  if (!site.contact.formUrl) {
    openEmailApp(answers);
    formStatus.textContent = "Your email app should open with the message ready. Press send there. If it does not open, write to " + site.contact.email + ".";
    return;
  }

  sendButton.disabled = true;
  sendButton.textContent = "Sending";
  try {
    await sendToService(answers);
    form.reset();
    formStatus.textContent = "Message sent. I will reply to " + answers.email + ".";
  } catch {
    formStatus.textContent = "The message was not sent. Please write to " + site.contact.email + ".";
  }
  sendButton.disabled = false;
  sendButton.textContent = "Send message";
});
