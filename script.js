// Virtual Dog Park script: adoption, care, growth and saved progress for one virtual dog.

const MAX_HAPPINESS = 100;
const MIN_HAPPINESS = 0;
// Saved progress lives in this browser's localStorage under this one key (not in GitHub or any account)
const STORAGE_KEY = "virtualDogParkPetV1";
const PICTURES = {
  "Beagle": "assets/beagle.svg",
  "Golden Retriever": "assets/golden-retriever.svg",
  "Poodle": "assets/poodle.svg",
};

let pet = null; // holds the adopted dog, or null before adoption

// Grab the page elements we need once, so the functions below can use them
const form = document.getElementById("adopt-form");
const nameInput = document.getElementById("dog-name");
const breedSelect = document.getElementById("breed-select");
const message = document.getElementById("name-message");
const petPanel = document.getElementById("pet-panel");

// One shared growth rule: Day 1 Puppy, Days 2-3 Young Dog, Day 4+ Adult Dog
function stageFor(day) {
  if (day <= 1) return "Puppy";
  if (day <= 3) return "Young Dog";
  return "Adult Dog";
}

// Save the current dog so a page refresh can bring it back
function savePet() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pet));
}

// Load a saved dog, or return null if nothing valid is saved
function loadPet() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return null;
  try {
    const data = JSON.parse(saved);
    if (typeof data.name === "string" && PICTURES[data.breed] &&
        Number.isInteger(data.day) && Number.isInteger(data.happiness)) {
      return data;
    }
  } catch (error) {
    // Broken saved data is ignored; the visitor simply sees the adoption form
  }
  return null;
}

// Show the dog's details. textContent keeps the name as plain text, so "<b>" is shown, not run as HTML.
function showPet() {
  const stage = stageFor(pet.day);
  document.getElementById("pet-name").textContent = pet.name;
  document.getElementById("pet-breed").textContent = pet.breed;
  document.getElementById("pet-day").textContent = pet.day;
  document.getElementById("pet-stage").textContent = stage;
  document.getElementById("pet-happiness").textContent = pet.happiness;
  const picture = document.getElementById("pet-picture");
  picture.src = PICTURES[pet.breed];
  picture.alt = "Illustration of " + pet.breed + " at the " + stage + " stage";
  petPanel.classList.remove("stage-puppy", "stage-young", "stage-adult");
  petPanel.classList.add(stage === "Puppy" ? "stage-puppy" : stage === "Young Dog" ? "stage-young" : "stage-adult");
  form.hidden = true;
  petPanel.hidden = false;
}

// Go back to the empty adoption form
function showForm() {
  petPanel.hidden = true;
  form.hidden = false;
  nameInput.value = "";
  message.textContent = "";
}

// Check the name and create a new dog on Day 1 with happiness 50
function adopt(event) {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (name === "") {
    message.textContent = "Please enter a name for your dog.";
    return;
  }
  if (name.length > 20) {
    message.textContent = "The name can be at most 20 characters.";
    return;
  }
  message.textContent = "";
  pet = { name: name, breed: breedSelect.value, day: 1, happiness: 50 };
  savePet();
  showPet();
}

// Feed and Play share one rule: +10 happiness, never above 100
function addHappiness() {
  pet.happiness = Math.min(pet.happiness + 10, MAX_HAPPINESS);
  savePet();
  showPet();
}

// Next Day: +1 day and -5 happiness, never below 0
function nextDay() {
  pet.day += 1;
  pet.happiness = Math.max(pet.happiness - 5, MIN_HAPPINESS);
  savePet();
  showPet();
}

// Start Over: ask first; only delete the saved dog if the visitor confirms
function startOver() {
  if (!confirm("Start over? Your dog and its saved progress will be deleted.")) {
    return; // Cancel keeps the dog
  }
  localStorage.removeItem(STORAGE_KEY);
  pet = null;
  showForm();
}

form.addEventListener("submit", adopt);
document.getElementById("feed-button").addEventListener("click", addHappiness);
document.getElementById("play-button").addEventListener("click", addHappiness);
document.getElementById("next-day-button").addEventListener("click", nextDay);
document.getElementById("start-over-button").addEventListener("click", startOver);

// When the page opens, bring back a saved dog if there is one
pet = loadPet();
if (pet) {
  showPet();
}
