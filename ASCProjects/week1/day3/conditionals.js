let userGuess = process.argv[2];
let answer = 5;
let score = 0;

if (userGuess == answer) {
    console.log("Correct!");
    score += 5; // Adds 5 to variable 'score'.
}

else if (userGuess < answer) {
    console.log("Too low.");
    score -= 1;
}

else {
    console.log("Too high!");
    score -= 1;
}

console.log("Final Score:", score);