const player = {
  name: "Messi",
  position: "Forward",
  age: 36,
  goals: 25,
  assists: 15,
};

const showPlayerInfo = (player) => {
  const total = player.goals + player.assists;

  console.log(`
Tên: ${player.name}
Vị trí: ${player.position}
Tuổi: ${player.age}
Bàn thắng mùa này: ${player.goals}
Kiến tạo mùa này: ${player.assists}
Tổng đóng góp: ${total}
  `);
};

showPlayerInfo(player);