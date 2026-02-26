const prompt = require("prompt-sync")();

let squad = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
  { id: 3, name: "Le Van C", goals: 0, position: "DF" },
  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
  { id: 5, name: "Dang Van E", goals: 0, position: "GK" }
];

function showSquad() {
  console.log("=> DANH SÁCH:");
  squad.forEach(function(player) {
    console.log(
      "Mã " + player.id +
      " - " + player.name +
      " (" + player.position + "): " +
      player.goals + " bàn"
    );
  });
}

function addPlayer() {
  const name = prompt("Nhập tên: ");
  const goals = Number(prompt("Nhập số bàn thắng: "));
  const position = prompt("Nhập vị trí: ");

  const newPlayer = {
    id: squad.length + 1,
    name: name,
    goals: goals,
    position: position
  };

  squad.push(newPlayer);
  console.log("=> Đã thêm cầu thủ.");
}

function findPlayer() {
  const id = Number(prompt("Nhập ID cần tìm: "));

  const player = squad.find(function(p) {
    return p.id === id;
  });

  if (player) {
    console.log(player);
  } else {
    console.log("Không tìm thấy.");
  }
}

function updateGoals() {
  const id = Number(prompt("Nhập ID cầu thủ vừa ghi bàn: "));

  const player = squad.find(function(p) {
    return p.id === id;
  });

  if (player) {
    player.goals += 1;
    console.log("=> Đã cập nhật: " + player.name + " hiện có " + player.goals + " bàn.");
  } else {
    console.log("Không tìm thấy.");
  }
}

function deletePlayer() {
  const id = Number(prompt("Nhập ID cầu thủ cần xóa: "));

  const index = squad.findIndex(function(p) {
    return p.id === id;
  });

  if (index !== -1) {
    squad.splice(index, 1);
    console.log("=> Đã xóa cầu thủ.");
  } else {
    console.log("Không tìm thấy.");
  }
}

function showMenu() {
  console.log("\n--- FOOTBALL MANAGER PRO ---");
  console.log("1. Xem đội hình");
  console.log("2. Thêm cầu thủ");
  console.log("3. Tìm kiếm (theo ID)");
  console.log("4. Cập nhật bàn thắng");
  console.log("5. Xóa cầu thủ");
  console.log("0. Thoát");
}

let choice;

do {
  showMenu();
  choice = prompt("Bạn chọn: ");

  switch (choice) {
    case "1":
      showSquad();
      break;
    case "2":
      addPlayer();
      break;
    case "3":
      findPlayer();
      break;
    case "4":
      updateGoals();
      break;
    case "5":
      deletePlayer();
      break;
    case "0":
      console.log("Thoát chương trình.");
      break;
    default:
      console.log("Lựa chọn không hợp lệ.");
  }
} while (choice !== "0");