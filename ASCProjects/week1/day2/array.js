let mixArray = ["McDonalds", 7.4, true, [0, 1, 5]];
console.log("Length of mixArray:", mixArray.length);

mixArray[2] = "Replacement String";
console.log(mixArray);

mixArray.push("New Element");
console.log("Length of mixArray:", mixArray.length);
console.log(mixArray);

mixArray.pop();
console.log("Length of mixArray:", mixArray.length);
console.log(mixArray);

mixArray.reverse();
console.log(mixArray);

mixArray.reverse();
let selectedElement = mixArray[3][1];
console.log(selectedElement);