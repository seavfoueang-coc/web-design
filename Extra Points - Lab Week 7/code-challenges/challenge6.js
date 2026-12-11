function challenge6(votes) {
  if (votes.length === 0) {
    return "There is not vote yet";
  }

  const counts = { A: 0, B: 0, C: 0 };

  for (let i = 0; i < votes.length; i++) {
    if (counts[votes[i]] !== undefined) {
      counts[votes[i]]++;
    }
  }

  const highestCount = Math.max(counts.A, counts.B, counts.C);
  const winners = [];

  for (const candidate of ["A", "B", "C"]) {
    if (counts[candidate] === highestCount) {
      winners.push(candidate);
    }
  }

  if (winners.length === 1) {
    return `${winners[0]} is the winner`;
  }

  return `${winners.join(" and ")} are both winners`;
}

console.log(challenge6(["A", "B", "A", "C", "A"]));
console.log(challenge6(["A", "B", "B", "C", "A"]));
console.log(challenge6([]));
