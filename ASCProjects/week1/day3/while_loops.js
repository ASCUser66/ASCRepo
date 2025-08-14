let num = Number(process.argv[2]);

while (num < 999) {
    console.log(num, "Hello.");
    num++;
    
    if (num == 11){
        break;
    }
}

console.log("Loop over!");