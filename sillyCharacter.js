let characterName = "Captain Pickle";
let age = 25;
let isSuperhero = true;
let favoriteFood = "pizza";

function updateDescription() {
  const heroStatus = isSuperhero ? "a superhero" : "not a superhero";
  const description = `Meet ${characterName}, a ${age}-year-old who loves ${favoriteFood}. They are ${heroStatus}.`;
  document.getElementById("characterDescription").innerText = description;
}

updateDescription();