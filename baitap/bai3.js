const players = [
  { name: "Messi", position: "Forward", age: 36, goals: 25, assists: 15, matches: 34 },
  { name: "Ronaldo", position: "Forward", age: 39, goals: 30, assists: 10, matches: 33 },
  { name: "Neymar", position: "Forward", age: 32, goals: 18, assists: 20, matches: 30 },
  { name: "De Bruyne", position: "Midfielder", age: 33, goals: 8, assists: 25, matches: 35 },
  { name: "Kante", position: "Midfielder", age: 33, goals: 5, assists: 8, matches: 32 },
  { name: "Van Dijk", position: "Defender", age: 33, goals: 4, assists: 2, matches: 34 },
  { name: "Alisson", position: "Goalkeeper", age: 31, goals: 0, assists: 1, matches: 37 }
];

function getFilteredTotalGoals(minGoals, teamPlayers) {
  const filteredPlayers = teamPlayers.filter(function(player) {
    return player.goals >= minGoals;
  });

  let totalGoals = 0;

  for (let i = 0; i < filteredPlayers.length; i++) {
    totalGoals += filteredPlayers[i].goals;
  }

  return totalGoals;
}

console.log(getFilteredTotalGoals(5, players));
console.log(getFilteredTotalGoals(50, players));