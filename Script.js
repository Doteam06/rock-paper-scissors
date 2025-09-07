getComputerChoice = function(){
    let choices = ["rock","paper","scissors"] ;
    return choices[Math.floor(Math.random() * 3)];
}


getHumanChoice = function() {
    let choices = ["rock","paper","scissors"] ;
    let choice =  prompt("Write your choice between (Rock, Paper and Scissors): ")
    while (!choices.includes(choice)){
        choice =  prompt("Write a correct choice between (Rock, Paper and Scissors): ")
        choice = choice.toLowerCase()
    }
    return choice
}


playRound = function(humanChoice, computerChoice){
    let next=0; let humanNumber=0; let computerNumber=0;
    let Options = {"rock": 1, "scissors": 2, "paper" : 3};

    humanNumber = Options[humanChoice]; computerNumber = Options[computerChoice];
    humanNumber == 3 ? next=1 : next=humanNumber+1

    if (humanNumber == computerNumber) return `Tie!, ${humanChoice} dont beat ${computerChoice}.`;
    if (next == computerNumber) {
        humanScore++;
        return `You WON!, ${humanChoice} beat ${computerChoice}.`;
    }
    else {
        computerScore++
        return `You LOSE!, ${computerChoice} beat ${humanChoice}.`;
    } 
}


let humanScore = 0; computerScore = 0;
for (let i=0;i<5; i++){ 
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    console.log(playRound(humanSelection,computerSelection));
}


console.log(`SCORE!!: \nHuman: ${humanScore}\nComputer: ${computerScore}`)






