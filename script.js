const car = document.getElementById("car");
const gameArea = document.getElementById("gameArea");
const scoreBoard = document.getElementById("scoreBoard");
const restartBtn = document.getElementById("restartBtn");

let carLeft = 180;
let gameOver = false;
let speed = 3;
let obstacles = [];
let score = 0;

// tạo nhiều chướng ngại vật
function createObstacles(num) {
  for (let i = 0; i < num; i++) {
    let obs = document.createElement("div");
    obs.classList.add("obstacle");
    obs.style.left = Math.floor(Math.random() * 10) * 40 + "px";
    obs.style.top = -(i * 200) + "px"; // cách nhau 200px
    gameArea.appendChild(obs);
    obstacles.push(obs);
  }
}

function resetGame() {
  // reset biến
  carLeft = 180;
  car.style.left = carLeft + "px";
  gameOver = false;
  speed = 3;
  score = 0;

  // xóa obstacle cũ
  obstacles.forEach(obs => obs.remove());
  obstacles = [];

  // tạo mới
  createObstacles(3);

  restartBtn.style.display = "none";
  gameLoop();
}

createObstacles(3); // tạo 3 chướng ngại vật

// di chuyển xe
document.addEventListener("keydown", e => {
  if (gameOver) return;

  if (e.key === "ArrowLeft" && carLeft > 0) {
    carLeft -= 40;
    car.style.left = carLeft + "px";
  }
  if (e.key === "ArrowRight" && carLeft < gameArea.clientWidth - car.clientWidth) {
    carLeft += 40;
    car.style.left = carLeft + "px";
  }
});

// hàm loop game
function gameLoop() {
  if (gameOver) return;

  obstacles.forEach(obs => {
    let obsTop = parseInt(window.getComputedStyle(obs).getPropertyValue("top"));

    if (obsTop >= 600) {
      obs.style.top = "-100px";
      obs.style.left = Math.floor(Math.random() * 10) * 40 + "px";
      speed += 0.05; // tăng tốc dần
    } else {
      obs.style.top = obsTop + speed + "px";
    }

    // kiểm tra va chạm
    let carRect = car.getBoundingClientRect();
    let obsRect = obs.getBoundingClientRect();

    if (
      carRect.left < obsRect.right &&
      carRect.right > obsRect.left &&
      carRect.top < obsRect.bottom &&
      carRect.bottom > obsRect.top
    ) {
      gameOver = true;
      alert("💥 Bạn đâm phải Bitcoin rồi!\n🏆 Điểm của bạn: " + score);
      restartBtn.style.display = "inline-block";
    }
  });

  // tăng điểm
  score++;
  scoreBoard.innerText = "Score: " + score;

  requestAnimationFrame(gameLoop);
}

restartBtn.addEventListener("click", resetGame);

gameLoop();
