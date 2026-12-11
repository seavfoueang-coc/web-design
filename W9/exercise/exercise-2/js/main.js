function getRandomHexColor() {
  const digits = "0123456789ABCDEF";
  let color = "#";

  for (let index = 0; index < 6; index++) {
    color += digits[Math.floor(Math.random() * digits.length)];
  }

  return color;
}

const colorLabel = document.getElementById("result-color");
const randomColorButton = document.getElementById("random-color");

randomColorButton.addEventListener("click", () => {
  const color = getRandomHexColor();
  document.body.style.backgroundColor = color;
  colorLabel.textContent = color;
});
