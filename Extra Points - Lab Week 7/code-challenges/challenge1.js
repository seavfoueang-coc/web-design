function challenge1(width, height) {
  if (width <= 0 || height <= 0) {
    return "";
  }

  let rectangleString = "";

  for (let row = 0; row < height; row++) {
    rectangleString += "*".repeat(width);

    if (row < height - 1) {
      rectangleString += "\n";
    }
  }

  return rectangleString;
}

console.log(challenge1(3, 4));
