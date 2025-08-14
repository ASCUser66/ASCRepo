// function combineStrings(pt1, pt2){
//     let combinedStrings = pt1 + pt2;
//     return combinedStrings;
// }


// let s1 = combineStrings("ABC", "DEF");
// let s2 = combineStrings("poke", "mon");
// let s3 = combineStrings("friend", "ship");
// let s4 = combineStrings("1", "2");


// console.log(s1);
// console.log(s2);
// console.log(s3);
// console.log(s4);

// ------------------------------------

// function checkAnswer(num1, num2, operator, answer) {
//     let realSolution;
//     let checked;
//     if (operator == "+") {
//         realSolution = num1 + num2;
//         if (realSolution == answer) {
//             checked = true  
//         }
//         else {
//             checked = false
//         }
//     }

//     if (operator != "+") {
//         realSolution = num1 - num2;
//         if (realSolution == answer) {
//             checked = true  
//         }
//         else {
//             checked = false
//         }
//     }

//     return checked;
// }

// let b1 = checkAnswer(3, 5, "+", 8);
// let b2 = checkAnswer(9, 8, "+", 15);
// let b3 = checkAnswer(5, 4, "-", 1);
// let b4 = checkAnswer(0, 1, "-", -2);


// console.log(b1);
// console.log(b2);
// console.log(b3);
// console.log(b4);

//--------------------------------------------------

function oddNumberCatcher (array) {
    for(let i = 0; i < array.length; i++) {
        if (array[i] % 2 == 1) {
            return i;
        }
    }
    return -1;
}

let i1 = oddNumberCatcher([8, 22, 10, 15, 2, 50, 28]);
let i2 = oddNumberCatcher([1, 2, 3, 4, 5]);
let i3 = oddNumberCatcher([2, 2, 2, 2, 2, 2, 2, 2]);
let i4 = oddNumberCatcher([]);


console.log(i1);
console.log(i2);
console.log(i3);
console.log(i4);