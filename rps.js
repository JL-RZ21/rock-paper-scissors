let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

function playRound(humanChoice) {
    const computerChoice = getComputerChoice();
    const resultDisplay = document.getElementById("roundResult");
    const pScoreDisplay = document.getElementById("playerScore");
    const cScoreDisplay = document.getElementById("computerScore");
    
    document.getElementById("player").textContent = `You: ${humanChoice}`;
    document.getElementById("computer").textContent = `Computer: ${computerChoice}`;

    if (humanChoice === computerChoice) {
        resultDisplay.textContent = "It's a tie!";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        resultDisplay.textContent = `Round Win! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        resultDisplay.textContent = `Round Loss! ${computerChoice} beats ${humanChoice}`;
    }

   
    pScoreDisplay.textContent = `Your Score: ${humanScore}`;
    cScoreDisplay.textContent = `Computer Score: ${computerScore}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".playButtons button");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            playRound(button.value);
        });
    });
});