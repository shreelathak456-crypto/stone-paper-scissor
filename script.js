let userScore = localStorage.getItem("userScore") || 0;
let computerScore = localStorage.getItem("computerScore") || 0;

document.getElementById("user-score").innerText = userScore;
document.getElementById("computer-score").innerText = computerScore;

function playGame(userChoice) {
  const choices = ["stone", "paper", "scissor"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  let message = "";

  if (userChoice === computerChoice) {
    message = "Draw!";
  } else if (
    (userChoice === "stone" && computerChoice === "scissor") ||
    (userChoice === "paper" && computerChoice === "stone") ||
    (userChoice === "scissor" && computerChoice === "paper")
  ) {
    message = "You Win 🏆🎉";
    userScore++;
    localStorage.setItem("userScore", userScore);
  } else {
    message = "Computer Wins 😢";
    computerScore++;
    localStorage.setItem("computerScore", computerScore);
  }

  document.getElementById("user-score").innerText = userScore;
  document.getElementById("computer-score").innerText = computerScore;
  document.getElementById("result").innerText =
    `You chose ${userChoice}, Computer chose ${computerChoice}. ${message}`;
}

function openRules() {
  document.getElementById("rules").style.display = "block";
}

function closeRules() {
  document.getElementById("rules").style.display = "none";
}
if (message.includes("You Win")) {
  document.getElementById("result").innerText =
    `You chose ${userChoice}, Computer chose ${computerChoice}. You Win! 🏆`;

  const celeb = document.getElementById("celebration");
  celeb.style.display = "block";
  setTimeout(() => { celeb.style.display = "none"; }, 1000);
}

