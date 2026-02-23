function getComputerChoice(max){
return Math.floor(Math.random() * max);
}

console.log(getComputerChoice(3));

function getHumanChoice(){
    window.prompt("Enter your move");
}

console.log(getHumanChoice);