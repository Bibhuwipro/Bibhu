let score = 0;
const box = document.getElementById("box");
const scoreDisplay = document.getElementById("score");

box.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = score;

  // Move the box to a random position
  const x = Math.floor(Math.random() * 400);
  const y = Math.floor(Math.random() * 400);
  box.style.left = x + "px";
  box.style.top = y + "px";
});
