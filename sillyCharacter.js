let characterName = "Captain Pickle";
let age = 25;
let isSuperhero = true;
let favoriteFood = "pizza";

function updateDescription() {
  const heroStatus = isSuperhero ? "a superhero" : "not a superhero";
  const description = `Meet ${characterName}, a ${age}-year-old who loves ${favoriteFood}. They are ${heroStatus}.`;
  document.getElementById("characterDescription").innerText = description;
}

function generateRandomCharacter() {
  const names = ["Captain Waffles", "Sir Pickle", "Lady Banana"];
  const foods = ["tacos", "sushi", "waffles"];

  characterName = names[Math.floor(Math.random() * names.length)];
  age = Math.floor(Math.random() * 80) + 5;
  favoriteFood = foods[Math.floor(Math.random() * foods.length)];
  isSuperhero = Math.random() > 0.5;

  updateDescription();
}

function increaseAge() {
  age++;
  updateDescription();
}

function decreaseAge() {
  if (age > 0) {
    age--;
  }
  updateDescription();
}

function updateCharacter() {
  const newName = document.querySelector("#nameInput").value;
  const newAge = parseInt(document.querySelector("#ageInput").value);

  if (newName) {
    characterName = newName;
  }

  if (!isNaN(newAge)) {
    age = newAge;
  }

  updateDescription();
}

document.querySelector("#generateButton").addEventListener("click", generateRandomCharacter);
document.querySelector("#increaseAgeButton").addEventListener("click", increaseAge);
document.querySelector("#decreaseAgeButton").addEventListener("click", decreaseAge);
document.querySelector("#updateButton").addEventListener("click", updateCharacter);

updateDescription();