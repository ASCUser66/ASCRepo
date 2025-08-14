// Part 2:
let numGen = Math.floor(Math.random() * 101)
let numGuess = Number(process.argv[2])

console.log("Your guess:", numGuess)
console.log("Random number generated:", numGen)

if (numGuess == numGen) {
    console.log("Your guess is CORRECT!!");
}

if (numGuess < numGen) {
    console.log("Your guess is too LOW.");
}

if  (numGuess > numGen) { 
    console.log("Your guess is too HIGH.");
}





// Part 3:

// let userInput = process.argv[2]
// let score = 0

// console.log("Initial Score:", score)

// if (userInput == "A") {  
//     score--;
//     console.log("Wrong answer.. :C");
// }

// else if (userInput == "B") {  
//     score--;
//     console.log("Wrong answer.. :C");
// }

// else if (userInput == "C") { 
//     score+= 5;
//     console.log("CORRECT, YAY!!!!");
// }

// else if (userInput == "D") { 
//     score-= 50;
//     console.log("ABYSMAL.");
// }

// else if (userInput == "I.KNOW.THE.SECRET") { 
//     score+= 1000000;
//     console.log("Albert Einstein..???");
// }

// else if (!userInput) { 
//     console.log("Type something...");
// }

// else {
//     console.log("Invalid.");
// }

// console.log("Final Score:", score);