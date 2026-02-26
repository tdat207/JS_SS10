const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35
};

function addPerformanceScore(player) {
  if (player.matchesPlayed === 0) {
    console.log("matchesPlayed không hợp lệ");
    return;
  }

  const total = player.goals + player.assists;
  const performance = total / player.matchesPlayed;
  const rounded = Number(performance.toFixed(2));

  player.performancePerMatch = rounded;

  if (rounded >= 1) {
    player.isKeyPlayer = true;
  } else {
    player.isKeyPlayer = false;
  }

  console.log(player);
}

addPerformanceScore(player);