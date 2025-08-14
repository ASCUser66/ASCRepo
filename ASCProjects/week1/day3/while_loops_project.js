// 1a
// let start = 100;
// while(start > -1){
//     console.log(start);
//     start--;
// }

// 1b
// let start = Number(process.argv[2])
// while(start > -1){
//      console.log(start);
//      start--;
//  }

// 2 Q5
// let num = 0;

// while (num < 10) {
//    console.log("Little Donald Drumpf");
//    num++;
// }

// 3a
// let start = 0
// while(start == 0){
//     let num1 = Math.floor(Math.random() * 11);
//     let num2 = Math.floor(Math.random() * 11);
//     console.log("1st random number: ", num1, "   2nd random number: ", num2);
//     if(num1 == num2){
//         console.log("Same random numbers! End Loop.");
//         break;
//     }
// }

// 3b
let start = 0
let tries = 0
while(start == 0){
    tries++;
    let num1 = Math.floor(Math.random() * 11);
    let num2 = Math.floor(Math.random() * 11);
    console.log("1st random number: ", num1, "   2nd random number: ", num2);
    if(num1 == num2){
        console.log("Same random numbers on try #", tries, "! End Loop.");
        break;
    }
}
