function transformToObjects(listOfNumbers) {
  return listOfNumbers.map((number) => ({ val: number }));
}

console.log(JSON.stringify(transformToObjects([1, 2, 3])));
console.log(JSON.stringify(transformToObjects([44])));
console.log(JSON.stringify(transformToObjects([])));
