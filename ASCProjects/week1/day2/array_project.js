// let scores = [85, 93, 65, 65, 92, 81, 93];
// let total = scores[0] + scores[1] + scores[2] + scores[3] + scores[4] + scores[5] + scores[6]
// let average = total / scores.length;

// console.log("Average:", average);

// ------------------------------------------------------------------------------

// ------------------------------------------------------

let myArray = ['a', 'b', 'c', 'd'];

// TF #1
// console.log("Before:", myArray)

// myArray.reverse();

// console.log("After:", myArray)

// TF #2
// let myArray2 = [1, 2];
// console.log("Before:", myArray);

// let final = myArray.concat(myArray2);

// console.log("After:", final);

// TF #3
// console.log("Before:", myArray);
// myArray.pop();
// console.log("After:", myArray);

// TF #4
// console.log("Before:", myArray);
// myArray.splice(3, 1, "e");
// console.log("After:", myArray);

// TF #5
console.log("Before:", myArray);
myArray.reverse();
myArray.splice(0, 1, "f", "e");
console.log("After:", myArray)