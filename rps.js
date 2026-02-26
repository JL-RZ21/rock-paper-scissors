function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

function getHumanChoice() {
    let choice = window.prompt("Enter rock, paper or scissors");
    return choice ? choice.toLowerCase() : ""; 
}

let humanScore = 0;                                                             
let computerScore = 0;

function playRound(human, computer) {
    if (human === computer) {
        console.log(`It's a tie! Both chose ${human}`);
    } else if (
        (human === "rock" && computer === "scissors") ||
        (human === "paper" && computer === "rock") ||
        (human === "scissors" && computer === "paper")
    ) {
        humanScore++; 
        console.log(`Round Win! ${human} beats ${computer}`);
    } else {
        computerScore++; 
        console.log(`Round Loss! ${computer} beats ${human}`);
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        console.log(`--- Round ${i + 1} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
        console.log(`Score: Me ${humanScore} - Computer ${computerScore}`);
    }

    if (humanScore > computerScore) {
        console.log("GAME OVER: You are the  winner!");
    } else if (computerScore > humanScore) {
        console.log("GAME OVER: The machines won");
    } else {
        console.log("GAME OVER: It's a tie!");
    }
}

playGame();