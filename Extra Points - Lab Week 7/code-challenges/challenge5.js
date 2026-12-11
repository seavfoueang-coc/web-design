function challenge5(text) {
  const trimmedText = text.trim();

  if (trimmedText === "") {
    return 0;
  }

  return trimmedText.split(/\s+/).length;
}

console.log(challenge5("hello world"));
console.log(challenge5("this is the best day"));
console.log(challenge5("a bb ccc ddddddd e"));
