// Character content preserved from the supplied characterjava.js.
const characters = {
    oclock: {
      name: "O'clock", power: "6.5M",
      personality: "A serious,stern and orderly character",
    description: "Time Walker",
        story: "O'clock was nothing but intangible until a certain race messed with forces that they should not have and this changed the universe drastically giving life to which it did not.",
    image: "image/bell.png", role: "REALM DOSSIER / 001"
  },
  iris: {
    name: "Iris", power: "7.0M",
      personality: "bubbly,sadistic and conniving character",
    description: "Moving Space",
    story: "Iris was a dying sun whose destiny was a white hole but some mysterious forces changed her nature morphing into a sentient black hole.Always found fighting grandfather.",
    image: "image/black.png", role: "REALM DOSSIER / 002"
  }
};

const el = id => document.getElementById(id);
function selectCharacter(key) {
  const character = characters[key];
  if (!character) return;
  const image = el("main-character-image");
  image.classList.add("changing");
  window.setTimeout(() => {
    el("name").textContent = character.name;
    el("power").textContent = character.power;
    el("personality").textContent = character.personality;
    el("description").textContent = character.description;
    el("story").textContent = character.story;
    el("character-role").textContent = character.role;
    el("entity-number").textContent = character.number;
    image.src = character.image;
    image.alt = character.name + " character artwork";
    image.classList.remove("changing");
  }, 150);
  document.querySelectorAll(".selector-button").forEach(button => {
    const selected = button.dataset.character === key;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}
document.querySelectorAll(".selector-button").forEach(button =>
  button.addEventListener("click", () => selectCharacter(button.dataset.character))
);

// Visitor form
const visitorForm = el("visitorForm");
visitorForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = el("visitorName").value.trim();
  const age = Number(el("visitorAge").value);
  const favouriteCharacter = el("favouriteCharacter").value;
  const wantsUpdates = el("wantsUpdates").checked;
  const response = el("form-response");
  if (!name || !Number.isFinite(age) || age <= 0) {
    response.textContent = "Please enter a valid age.";
    return;
  }
  let message = "Welcome to The Hidden Realm, " + name + "! ";
  message += "Your favourite character is " + favouriteCharacter + ".";
  message += wantsUpdates
    ? " You have requested character updates!"
    : " You have not requested updates.";
  response.textContent = message;
  visitorForm.reset();
});
selectCharacter("oclock");
