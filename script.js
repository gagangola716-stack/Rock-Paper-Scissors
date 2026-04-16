var score = 0;

var scoreValue = document.getElementById("scoreValue");
var pickScreen = document.getElementById("pickScreen");
var resultScreen = document.getElementById("resultScreen");
var playerChoiceBox = document.getElementById("playerChoice");
var computerChoiceBox = document.getElementById("computerChoice");
var roundMessage = document.getElementById("roundMessage");
var roundDetail = document.getElementById("roundDetail");
var playAgainBtn = document.getElementById("playAgainBtn");
var allButtons = document.querySelectorAll(".choice-btn");

var options = ["rock", "paper", "scissors"];

function getIconHtml(choice) {
  if (choice === "rock") {
    return '<span><svg class="choice-icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M18.5 27.8v-9.6c0-2.6 1.8-4.5 4.1-4.5s4.1 1.9 4.1 4.5v9.1h1.6V15.7c0-2.5 1.8-4.5 4.1-4.5s4.1 2 4.1 4.5v11.6h1.5V17.8c0-2.5 1.8-4.5 4.1-4.5s4.1 2 4.1 4.5v12.7h1.5v-8.7c0-2.5 1.8-4.5 4.1-4.5s4.1 2 4.1 4.5v10.8c0 11.4-7.6 19.4-18.8 19.4H30.6c-7.7 0-13.8-4.2-17.1-11.8l-2.2-5.2c-1.1-2.5-.2-5.3 2.2-6.4 2.1-1 4.5-.2 5 1.4Z"/></svg></span>';
  }

  if (choice === "paper") {
    return '<span><svg class="choice-icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M29 8c2.4 0 4 1.8 4 4.4V27h1V10.5c0-2.4 1.7-4.5 4.2-4.5S42 8 42 10.5V27h1V14.5c0-2.4 1.6-4.5 4-4.5s4 2.1 4 4.5V31.8c0 10.8-7.2 18.2-17.2 18.2h-6.1c-6.3 0-11.7-3.4-14.8-9.3l-4.3-8.4c-1.1-2.2-.4-4.8 1.7-6 2-1.1 4.2-.6 5.8 1.1l5 5.3h1V12.4C22 9.8 23.8 8 26 8s3.9 1.8 3.9 4.4V27h1V12.4C30.9 9.8 30.8 8 29 8Z"/></svg></span>';
  }

  return '<span><svg class="choice-icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M18.5 16.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13Zm0 18a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13ZM49 15.4c1.3-1.3 3.4-1.3 4.7 0s1.3 3.4 0 4.7L39.8 34l13.9 13.9c1.3 1.3 1.3 3.4 0 4.7s-3.4 1.3-4.7 0L35.1 38.7l-5.6 5.6c-.8.8-1.7 1.2-2.8 1.2h-2.2c-.8 0-1.4-.6-1.4-1.4V42c0-1 .4-2 1.2-2.8L29.9 34l-5.6-5.6c-.8-.8-1.2-1.8-1.2-2.8v-2.1c0-.8.6-1.4 1.4-1.4h2.2c1 0 2 .4 2.8 1.2l5.6 5.6L49 15.4Z"/></svg></span>';
}

function showChoice(box, choice) {
  box.className = "result-circle";
  box.classList.add("result-" + choice);
  box.innerHTML = getIconHtml(choice);
}

function clearWinnerGlow() {
  playerChoiceBox.classList.remove("winner-glow");
  computerChoiceBox.classList.remove("winner-glow");
}

function getComputerChoice() {
  var randomNumber = Math.floor(Math.random() * options.length);
  return options[randomNumber];
}

function checkWinner(player, computer) {
  if (player === computer) {
    return "draw";
  }

  if (player === "rock" && computer === "scissors") {
    return "win";
  }

  if (player === "paper" && computer === "rock") {
    return "win";
  }

  if (player === "scissors" && computer === "paper") {
    return "win";
  }

  return "lose";
}

function showResultPage() {
  pickScreen.classList.add("d-none");
  resultScreen.classList.remove("d-none");
}

function showPickPage() {
  resultScreen.classList.add("d-none");
  pickScreen.classList.remove("d-none");
}

function updateGame(playerChoice) {
  var computerChoice = getComputerChoice();
  var result = checkWinner(playerChoice, computerChoice);

  clearWinnerGlow();
  showChoice(playerChoiceBox, playerChoice);
  showChoice(computerChoiceBox, computerChoice);

  if (result === "win") {
    score = score + 1;
    roundMessage.textContent = "YOU WIN";
    roundDetail.textContent = playerChoice + " beats " + computerChoice + ".";
    playerChoiceBox.classList.add("winner-glow");
  } else if (result === "lose") {
    if (score > 0) {
      score = score - 1;
    }

    roundMessage.textContent = "YOU LOSE";
    roundDetail.textContent = computerChoice + " beats " + playerChoice + ".";
    computerChoiceBox.classList.add("winner-glow");
  } else {
    roundMessage.textContent = "DRAW";
    roundDetail.textContent = "Both picked " + playerChoice + ".";
  }

  scoreValue.textContent = score;
  showResultPage();
}

for (var i = 0; i < allButtons.length; i++) {
  allButtons[i].addEventListener("click", function () {
    var pickedChoice = this.getAttribute("data-choice");
    updateGame(pickedChoice);
  });
}

playAgainBtn.addEventListener("click", function () {
  clearWinnerGlow();
  playerChoiceBox.className = "result-circle empty-choice";
  computerChoiceBox.className = "result-circle empty-choice";
  playerChoiceBox.innerHTML = "<span>?</span>";
  computerChoiceBox.innerHTML = "<span>?</span>";
  showPickPage();
});
