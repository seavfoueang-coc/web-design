const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];
const cardContainer = document.querySelector(".container");
const createButton = document.getElementById("create");

function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

function createCard() {
  const color = randomColor();
  const card = document.createElement("article");
  const description = document.createElement("p");
  const footer = document.createElement("div");
  const removeButton = document.createElement("button");

  card.className = "card";
  card.style.backgroundColor = color;
  card.style.color = ["white", "yellow", "pink", "orange"].includes(color) ? "#172033" : "white";
  description.textContent = `A ${color} card`;
  footer.className = "card-footer";
  removeButton.type = "button";
  removeButton.textContent = "Remove card";
  removeButton.addEventListener("click", () => card.remove());

  footer.append(removeButton);
  card.append(description, footer);
  cardContainer.append(card);
}

createButton.addEventListener("click", createCard);
