// Virtual Dog Park script: adoption and care for one virtual dog.

const MAX_HAPPINESS = 100;
let pet = null; // holds the adopted dog, or null before adoption

// Grab the page elements we need once, so the functions below can use them
const form = document.getElementById("adopt-form");
const nameInput = document.getElementById("dog-name");
const breedSelect = document.getElementById("breed-select");
const message = document.getElementById("name-message");
const petPanel = document.getElementById("pet-panel");

// Show the dog's details. textContent keeps the name as plain text, so "<b>" is shown, not run as HTML.
function showPet() {
  document.getElementById("pet-name").textContent = pet.name;
  document.getElementById("pet-breed").textContent = pet.breed;
  document.getElementById("pet-day").textContent = pet.day;
  document.getElementById("pet-stage").textContent = "Puppy";
  document.getElementById("pet-happiness").textContent = pet.happiness;
  form.hidden = true;
  petPanel.hidden = false;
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
  showPet();
}

// Feed and Play share one rule: +10 happiness, never above 100
function addHappiness() {
  pet.happiness = Math.min(pet.happiness + 10, MAX_HAPPINESS);
  showPet();
}

form.addEventListener("submit", adopt);
document.getElementById("feed-button").addEventListener("click", addHappiness);
document.getElementById("play-button").addEventListener("click", addHappiness);
