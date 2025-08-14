// Generates random # between 0 (incl) and 1 (excl).
let randDecimal = Math.random();
console.log('Random Decimal:', randDecimal);

// Generates random # between 0 (incl) and 5 (excl).
let randNum = randDecimal * 101;
console.log('Random Number:', randNum);

// Math.floor() always rounds **DOWN**!!!
// Math.ceil() always rounds **UP**!!!
let randInt = Math.floor(randNum);
console.log('Random Integer:', randInt);


