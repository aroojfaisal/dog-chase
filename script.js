prompt(
  "A R E   Y O U   R E A D Y?🤭🤭    INSTRUCTIONS:  1)-Press SPACE to jump   2)-Press R key to start again"
);

let dino = document.querySelector(".dino");
let count = 0;
let gameOver = document.querySelector(".gameOver");
let increaser = document.querySelector(".score");
let obstacle = document.querySelector(".obstacle");
let body = document.body;
let gameRunning = true;
let jumpSound = new Audio("jump.mp3");
let dogSound = new Audio("dog.mp3");

document.onkeydown = function (e) {
  console.log(e);
  if (!gameRunning) return; // prevent jumping after game over

  if (e.keyCode == 32 || e.key == "arrowUP") {
    dino.classList.add("animateDino");
    jumpSound.play();
    setTimeout(() => {
      dino.classList.remove("animateDino");
    }, 700);
  }
};

let collisionCheck = setInterval(() => {
  if (!gameRunning) return;

  let dx = parseInt(window.getComputedStyle(dino).getPropertyValue("left"));
  let dy = parseInt(window.getComputedStyle(dino).getPropertyValue("top"));

  let ox = parseInt(window.getComputedStyle(obstacle).getPropertyValue("left"));
  let oy = parseInt(window.getComputedStyle(obstacle).getPropertyValue("top"));

  let offsetX = Math.abs(dx - ox);
  let offsetY = Math.abs(dy - oy);
  console.log(offsetX, offsetY);

  if (offsetX < 128 && offsetY < 49) {
    gameRunning = false;
    dogSound.play();
    gameOver.classList.remove("gayab");
    obstacle.classList.remove("obstacleAni");
  }
}, 200);

document.addEventListener("keyup", (e) => {
  if (e.keyCode == 82 || e.key == "r") {
    gameRunning = true;

    gameOver.classList.add("gayab");
    obstacle.classList.add("obstacleAni");
  }
});
window.addEventListener("keyup", (e) => {
  if (e.keyCode == 32) {
    count += 2;
    increaser.innerHTML = count;
  } else if (e.keyCode == 82 || e.key == "r") {
    count = 0;
    increaser.innerHTML = count;
  }
});
